import unittest
import subprocess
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
        self.brands = []
        self.navigation = []
        self.headers = 0
        self.in_navigation = False
        self.current_link = None
        self.links = []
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
        if tag == "header" and "site-header" in classes:
            self.headers += 1
        if "brand" in classes:
            self.brands.append(attrs)
        if "navlinks" in classes:
            self.navigation.append(attrs)
            self.in_navigation = True
        if self.in_navigation and tag == "a":
            self.current_link = {"attrs": attrs, "text": ""}
            self.links.append(self.current_link)

    def handle_data(self, data):
        if self.current_link is not None:
            self.current_link["text"] += data

    def handle_endtag(self, tag):
        if tag == "a":
            self.current_link = None
        elif tag == "nav":
            self.in_navigation = False


class LocalizationTests(unittest.TestCase):
    def test_generated_headers_are_current(self):
        subprocess.run(["node", "scripts/generate-headers.js", "--check"],
                       cwd=ROOT, check=True)

    def test_demo_and_contact_are_reachable_in_the_current_language(self):
        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                home = "/en/" if page.html["lang"] == "en" else "/"
                links = [link["attrs"]["href"] for link in page.links]
                self.assertIn(home + "#demo", links)
                self.assertIn(home + "#contact", links)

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
                self.assertEqual(page.headers, 1)
                self.assertEqual(len(page.brands), 1)
                self.assertEqual(len(page.navigation), 1)
                for element in (page.brands[0], page.navigation[0]):
                    self.assertEqual(element.get("translate"), "no")
                    self.assertIn("notranslate", element.get("class", "").split())

    def test_about_pages_contain_only_their_own_language(self):
        spanish = (ROOT / "es/nosotros/index.html").read_text()
        english = (ROOT / "en/about-us/index.html").read_text()
        self.assertIn("Experiencia sobre el terreno.", spanish)
        self.assertNotIn("On-the-ground experience.", spanish)
        self.assertIn("On-the-ground experience.", english)
        self.assertNotIn("Experiencia sobre el terreno.", english)
        self.assertNotIn('class="es"', english)
        self.assertNotIn('class="en"', spanish)

    def test_corridor_navigation_is_localized_and_marks_current_page(self):
        labels = {
            "es": ["MÉXICO↓EE.UU.", "REINO UNIDO↓VENTURE",
                   "MEDIO↓ORIENTE", "EE.UU.↓MÉXICO"],
            "en": ["MEXICO↓USA", "UK↓VENTURE", "MIDDLE↓EAST", "USA↓MEXICO"],
        }
        slugs = ["mexico-to-usa", "uk-venture", "middle-east", "usa-to-mexico"]
        for path in PAGES:
            with self.subTest(page=path.relative_to(ROOT)):
                page = PageParser()
                page.feed(path.read_text())
                language = page.html["lang"]
                corridors = [link for link in page.links
                             if "nav-corridor" in link["attrs"].get("class", "").split()]
                self.assertEqual([link["text"].strip() for link in corridors], labels[language])
                self.assertEqual([link["attrs"]["href"] for link in corridors],
                                 [f"/{language}/{slug}" for slug in slugs])
                active = [link for link in page.links
                          if link["attrs"].get("aria-current") == "page"]
                self.assertEqual(len(active), 1)
                expected = ("/" if path == ROOT / "index.html" else
                            "/en/" if path == ROOT / "en/index.html" else
                            "/" + str(path.relative_to(ROOT).parent))
                self.assertEqual(active[0]["attrs"]["href"], expected)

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
