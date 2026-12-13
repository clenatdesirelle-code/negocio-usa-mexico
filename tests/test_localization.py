import unittest
from html.parser import HTMLParser
from pathlib import Path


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
        self.images = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "html":
            self.html = attrs
        if tag == "meta" and attrs.get("name") == "google":
            self.google.append(attrs.get("content"))
        if tag == "img" and "portrait-image" in classes:
            self.images.append(attrs)
        if tag in ("site-header", "site-footer"):
            self.shared_components.append(tag)
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs["src"])


class LocalizationTests(unittest.TestCase):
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
