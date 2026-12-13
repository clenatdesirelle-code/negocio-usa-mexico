import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / "index.html", *ROOT.glob("es/*/index.html"),
         ROOT / "en/index.html", *ROOT.glob("en/*/index.html")]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.html = {}
        self.google = []
        self.shared_components = []
        self.scripts = []
        self.head_scripts = []
        self.in_head = False
        self.images = []
        self.links = []
        self.resources = []
        self.ids = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "head":
            self.in_head = True
        if tag == "html":
            self.html = attrs
        if tag == "meta" and attrs.get("name") == "google":
            self.google.append(attrs.get("content"))
        if tag == "img" and "portrait-image" in classes:
            self.images.append(attrs)
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        for attribute in ("src", "href"):
            value = attrs.get(attribute)
            if not value or value.startswith(
                ("#", "mailto:", "tel:", "data:", "javascript:", "https://", "http://", "//")
            ):
                continue
            if attribute == "src" or tag == "link":
                self.resources.append(value)
        if tag in ("site-header", "site-footer"):
            self.shared_components.append(tag)
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs["src"])
            if self.in_head:
                self.head_scripts.append(attrs)

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


class LocalizationTests(unittest.TestCase):
    def test_all_twelve_localized_pages_exist(self):
        self.assertEqual(len(PAGES), 12)

    def test_shared_header_is_registered_before_page_content(self):
        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                scripts = [script for script in page.head_scripts
                           if script["src"] == "/js/components.js"]
                self.assertEqual(len(scripts), 1)
                self.assertNotIn("async", scripts[0])
                self.assertNotIn("defer", scripts[0])
                self.assertEqual(page.scripts.count("/js/components.js"), 1)

    def test_demo_renders_before_contact_section(self):
        for route in ("index.html", "en/index.html"):
            with self.subTest(page=route):
                text = (ROOT / route).read_text()
                self.assertLess(text.index('id="demo-panel"'), text.index('src="/js/demo.js"'))
                self.assertLess(text.index('src="/js/demo.js"'), text.index('id="contact"'))
                self.assertEqual(text.count('src="/js/demo.js"'), 1)

    def test_homepages_have_localized_enquiry_forms(self):
        for route, language in (("index.html", "es"), ("en/index.html", "en")):
            with self.subTest(page=route):
                text = (ROOT / route).read_text()
                self.assertIn('data-enquiry-form data-endpoint="/api/enquiries"', text)
                self.assertIn(f'name="language" value="{language}"', text)
                self.assertIn('name="email" type="email"', text)
                self.assertIn('name="message"', text)
                self.assertIn('/js/contact-form.js', text)

    def test_native_pages_protect_one_header_and_interface(self):
        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                language = "en" if path.is_relative_to(ROOT / "en") else "es"
                self.assertEqual(page.html.get("lang"), language)
                self.assertEqual(page.html.get("translate"), "no")
                self.assertIn("notranslate", page.html.get("class", "").split())
                self.assertEqual(page.google, ["notranslate"])
                self.assertEqual(page.shared_components, ["site-header", "site-footer"])
                self.assertIn("/js/components.js", page.scripts)

    def test_local_routes_fragments_and_assets_resolve(self):
        def resolve_route(path):
            candidate = ROOT / path.lstrip("/")
            for option in (candidate, candidate.with_suffix(".html"), candidate / "index.html"):
                if option.is_file():
                    return option
            return None

        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                self.assertEqual(len(page.ids), len(set(page.ids)), "duplicate IDs")

                for resource in page.resources:
                    resource_path = urlsplit(resource).path
                    target = (ROOT / resource_path.lstrip("/") if resource.startswith("/")
                              else (path.parent / resource_path).resolve())
                    self.assertTrue(target.is_file(), f"missing local asset: {resource}")

                for href in page.links:
                    link = urlsplit(href)
                    if link.scheme or link.netloc:
                        continue
                    if not link.path:
                        target = path
                    elif link.path.startswith("/"):
                        target = resolve_route(link.path)
                    else:
                        relative = (path.parent / link.path).resolve().relative_to(ROOT)
                        target = resolve_route("/" + str(relative))
                    self.assertIsNotNone(target, f"broken local link: {href}")

                    if link.fragment:
                        destination = PageParser()
                        destination.feed(target.read_text())
                        self.assertIn(link.fragment, destination.ids,
                                      f"missing fragment target: {href}")

    def test_about_pages_contain_only_their_own_language(self):
        spanish = (ROOT / "es/nosotros/index.html").read_text()
        english = (ROOT / "en/about-us/index.html").read_text()
        self.assertIn("Experiencia sobre el terreno.", spanish)
        self.assertNotIn("On-the-ground experience.", spanish)
        self.assertIn("On-the-ground experience.", english)
        self.assertNotIn("Experiencia sobre el terreno.", english)
        self.assertNotIn('class="es"', english)
        self.assertNotIn('class="en"', spanish)

    def test_shared_navigation_supports_all_localized_corridors(self):
        components = (ROOT / "js/components.js").read_text()
        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                language = page.html["lang"]
                self.assertEqual(page.shared_components.count("site-header"), 1)
                for slug in ("mexico-to-usa", "uk-venture", "middle-east", "usa-to-mexico"):
                    self.assertIn(slug, components)
                expected_label = "MÉXICO" if language == "es" else "MEXICO"
                self.assertIn(expected_label, components)

    def test_commercial_and_partner_links_are_preserved(self):
        readme = (ROOT / "README.md").read_text()
        pages = "\n".join(path.read_text() for path in PAGES)
        components = (ROOT / "js/components.js").read_text()
        for url in (
            "https://buy.stripe.com/8x29AMgWU5x275f6ajg7e05",
            "https://buy.stripe.com/bJe00c6ig9Ni0GRbuDg7e07",
            "https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02",
            "https://buy.stripe.com/8x27sE220bVqexH42bg7e03",
            "https://buy.stripe.com/14A6oAeOM6B6ahr1U3g7e04",
            "https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08",
        ):
            self.assertIn(url, readme)
        for url in (
            "https://wa.me/525531384528",
            "https://www.moujsolutions.com/",
            "https://www.caafral.com/",
            "https://www.linkedin.com/in/clenat-desirelle",
            "https://www.instagram.com/clenatcaafral/",
            "https://venture.community/",
        ):
            self.assertIn(url, pages + components)

    def test_leadership_portraits_match_in_both_languages(self):
        expected = [
            ("/images/jorge-bw.jpg", "Jorge — Mexico Business Operations & Commercial Network"),
            ("/images/clenat-bw.png", "Clénat — Founder, CAAFRAL LLC"),
        ]
        for routes in (("index.html", "en/index.html"),
                       ("es/nosotros/index.html", "en/about-us/index.html")):
            for route in routes:
                with self.subTest(page=route):
                    page = PageParser()
                    text = (ROOT / route).read_text()
                    page.feed(text)
                    self.assertEqual([(image["src"], image["alt"]) for image in page.images], expected)
                    self.assertNotIn("portrait__label", text)
                    self.assertNotIn("portrait__initial", text)
        for source, _ in expected:
            self.assertTrue((ROOT / source.lstrip("/")).is_file())

    def test_jorge_portal_uses_the_same_portrait(self):
        for language in ("es", "en"):
            page = PageParser()
            page.feed((ROOT / language / "usa-to-mexico/index.html").read_text())
            self.assertEqual([image["src"] for image in page.images], ["/images/jorge-bw.jpg"])


if __name__ == "__main__":
    unittest.main()
