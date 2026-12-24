import unittest
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / ".next/server/pages"
ROUTES = [
    ("index.html", "es", "/"),
    ("en.html", "en", "/en/"),
    *[(f"{lang}/{slug}.html", lang, f"/{lang}/{slug}")
      for lang in ("es", "en")
      for slug in ("mexico-to-usa", "uk-venture", "middle-east", "usa-to-mexico")],
    ("es/nosotros.html", "es", "/es/nosotros"),
    ("en/about-us.html", "en", "/en/about-us"),
]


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
        self.body = {}
        self.searches = 0
        self.language_buttons = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "html":
            self.html = attrs
        if tag == "body":
            self.body = attrs
        if tag == "form" and attrs.get("role") == "search":
            self.searches += 1
        if tag == "button" and "data-language" in attrs:
            self.language_buttons.append(attrs)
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
    def test_global_network_is_localized_and_explains_relationships(self):
        cases = [
            ("es/global-network.html", "NUESTRA RED GLOBAL", "CONTACTO DE LA RED / AFILIACIÓN"),
            ("en/global-network.html", "OUR GLOBAL NETWORK", "NETWORK CONTACT / AFFILIATION"),
        ]
        for route, title, mouj_label in cases:
            with self.subTest(page=route):
                page = (BUILD / route).read_text()
                self.assertIn('id="global-network"', page)
                self.assertIn(title, page)
                self.assertNotIn('global-network__profiles', page)
                self.assertIn("MOUJ SOLUTIONS", page)
                language = "en" if route.startswith("en/") else "es"
                middle_east = (BUILD / language / "middle-east.html").read_text()
                self.assertIn(mouj_label, middle_east)
                self.assertNotIn("contractual partner", middle_east.lower())
                self.assertNotIn("socio contractual", middle_east.lower())
        for landing in ("index.html", "en.html"):
            self.assertNotIn('id="global-network"', (BUILD / landing).read_text())

    def test_global_network_has_no_member_grid_and_header_mark_is_removed(self):
        for route in ("es/global-network.html", "en/global-network.html"):
            page = (BUILD / route).read_text()
            self.assertNotIn('global-network__profiles', page)
        for route in ("index.html", "en.html", "es/nosotros.html", "en/about-us.html"):
            page = PageParser()
            page.feed((BUILD / route).read_text())
            self.assertNotIn('brand__mark', (BUILD / route).read_text())
        self.assertEqual(
            (ROOT / "public/images/our-global-network.jpeg").read_bytes(),
            (ROOT / "Our global network.jpeg").read_bytes(),
        )

    def test_flag_language_switcher_is_labeled_and_marks_current_language(self):
        for route, language in (("index.html", "es"), ("en.html", "en")):
            with self.subTest(page=route):
                content = (BUILD / route).read_text()
                page = PageParser()
                page.feed(content)
                self.assertIn("🇲🇽", content)
                self.assertIn("🇺🇸", content)
                self.assertEqual(
                    [(button["data-language"], button["aria-label"], button["aria-pressed"])
                     for button in page.language_buttons],
                    [("es", "Español", str(language == "es").lower()),
                     ("en", "English", str(language == "en").lower())],
                )

    def test_native_pages_protect_one_header_and_interface(self):
        for route, language, _ in ROUTES:
            path = BUILD / route
            with self.subTest(page=route):
                page = PageParser()
                page.feed(path.read_text())
                self.assertEqual(page.html.get("lang"), language)
                self.assertEqual(page.html.get("translate"), "no")
                self.assertIn("notranslate", page.html.get("class", "").split())
                self.assertEqual(page.google, ["notranslate"])
                self.assertEqual(page.headers, 1)
                self.assertEqual(len(page.brands), 1)
                self.assertEqual(len(page.navigation), 1)
                self.assertEqual(page.searches, 1)
                for element in (page.brands[0], page.navigation[0]):
                    self.assertEqual(element.get("translate"), "no")
                    self.assertIn("notranslate", element.get("class", "").split())

    def test_about_pages_contain_only_their_own_language(self):
        spanish = (BUILD / "es/nosotros.html").read_text()
        english = (BUILD / "en/about-us.html").read_text()
        self.assertIn("Experiencia sobre el terreno.", spanish)
        self.assertNotIn("On-the-ground experience.", spanish)
        self.assertIn("On-the-ground experience.", english)
        self.assertNotIn("Experiencia sobre el terreno.", english)
        self.assertNotIn('class="es"', english)
        self.assertNotIn('class="en"', spanish)

    def test_corridor_navigation_is_localized_and_marks_current_page(self):
        labels = {
            "es": ["MÉXICO ↓ EE.UU.", "REINO UNIDO ↓ VENTURE",
                   "MEDIO ORIENTE", "EE.UU. ↓ MÉXICO"],
            "en": ["MEXICO ↓ USA", "UK ↓ VENTURE", "MIDDLE EAST", "USA ↓ MEXICO"],
        }
        slugs = ["mexico-to-usa", "uk-venture", "middle-east", "usa-to-mexico"]
        for route, language, expected in ROUTES:
            path = BUILD / route
            with self.subTest(page=route):
                page = PageParser()
                page.feed(path.read_text())
                corridors = [link for link in page.links
                             if "nav-corridor" in link["attrs"].get("class", "").split()]
                self.assertEqual([link["text"].strip() for link in corridors], labels[language])
                self.assertEqual([link["attrs"]["href"] for link in corridors],
                                 [f"/{language}/{slug}" for slug in slugs])
                active = [link for link in page.links
                          if link["attrs"].get("aria-current") == "page"]
                self.assertEqual(len(active), 1)
                self.assertEqual(active[0]["attrs"]["href"], expected)

    def test_home_corridor_marquee_uses_localized_routes(self):
        labels = {
            "es": ["México ↔ EE.UU.", "Reino Unido + Venture",
                   "Medio Oriente", "EE.UU. ↔ México"],
            "en": ["Mexico ↔ US", "UK + Venture",
                   "Middle East", "US ↔ Mexico"],
        }
        slugs = ["mexico-to-usa", "uk-venture", "middle-east", "usa-to-mexico"]
        for route, language in (("index.html", "es"), ("en.html", "en")):
            page = (BUILD / route).read_text()
            with self.subTest(page=route):
                self.assertIn('class="corridor-marquee"', page)
                self.assertEqual(page.count('class="corridor-marquee__group"'), 1)
                self.assertEqual([label in page for label in labels[language]], [True] * 4)
                for slug in slugs:
                    self.assertIn(f'href="/{language}/{slug}"', page)

    def test_demo_and_corridor_pricing_have_dedicated_routes(self):
        for route, demo_href, pricing_href in [
            ("index.html", "/demo", "/es/precios"),
            ("en.html", "/en/demo", "/en/pricing"),
        ]:
            page = (BUILD / route).read_text()
            with self.subTest(page=route):
                self.assertIn(f'href="{demo_href}"', page)
                self.assertIn(f'href="{pricing_href}"', page)
                self.assertNotIn('id="demo-nav"', page)
                self.assertNotIn('class="service-card', page)

        for route in ("demo.html", "en/demo.html"):
            page = (BUILD / route).read_text()
            with self.subTest(page=route):
                self.assertIn('id="demo-nav"', page)
                self.assertIn('id="demo-panel"', page)

        for route in ("es/precios.html", "en/pricing.html"):
            page = (BUILD / route).read_text()
            with self.subTest(page=route):
                self.assertIn('role="tablist"', page)
                self.assertIn('role="tabpanel"', page)
        pricing_source = (ROOT / "components/PricingPage.js").read_text()
        for amount in ("$250", "$350", "$1,250", "$1,500", "$4,500"):
            self.assertIn(amount, pricing_source)

        for language in ("es", "en"):
            for slug in ("mexico-to-usa", "uk-venture", "usa-to-mexico"):
                page = (BUILD / language / f"{slug}.html").read_text()
                with self.subTest(page=f"{language}/{slug}"):
                    self.assertNotIn('class="service-card', page)

    def test_route_specific_body_styles_are_preserved(self):
        portal_classes = {
            "mexico-to-usa": "portal--mexico-usa",
            "uk-venture": "portal--uk",
            "middle-east": "portal--middle-east",
            "usa-to-mexico": "portal--usa-mexico",
        }
        for route, _, _ in ROUTES:
            page = PageParser()
            page.feed((BUILD / route).read_text())
            slug = Path(route).stem
            if slug in portal_classes:
                self.assertIn(portal_classes[slug], page.body.get("class", "").split())
            elif slug in ("nosotros", "about-us"):
                self.assertIn("about-page", page.body.get("class", "").split())

    def test_leadership_portraits_match_in_both_languages(self):
        expected = [
            ("/images/jorge-corporate.jpg", "Jorge — Mexico Business Operations & Commercial Network"),
            ("/images/clenat-bw.png", "Clénat — Founder, CAAFRAL LLC"),
        ]
        for routes in (("index.html", "en.html"),
                       ("es/nosotros.html", "en/about-us.html")):
            for route in routes:
                with self.subTest(page=route):
                    page = PageParser()
                    text = (BUILD / route).read_text()
                    page.feed(text)
                    self.assertEqual([(image["src"], image["alt"]) for image in page.images], expected)
                    self.assertNotIn("portrait__label", text)
                    self.assertNotIn("portrait__initial", text)
        for source, _ in expected:
            self.assertTrue((ROOT / "public" / source.lstrip("/")).is_file())

    def test_jorge_portal_uses_the_same_portrait(self):
        for language in ("es", "en"):
            page = PageParser()
            page.feed((BUILD / language / "usa-to-mexico.html").read_text())
            self.assertEqual([image["src"] for image in page.images], ["/images/jorge-corporate.jpg"])

    def test_jorge_portrait_uses_the_supplied_image(self):
        image = ROOT / "public/images/jorge-corporate.jpg"
        self.assertEqual(image.read_bytes(), (ROOT / "Jorge corporate.jpeg").read_bytes())

    def test_promotional_video_is_available_on_both_home_pages(self):
        for route in ("index.html", "en.html"):
            with self.subTest(page=route):
                content = (BUILD / route).read_text()
                self.assertIn('controls=""', content)
                self.assertIn('src="/video/promotional.mp4"', content)
        self.assertEqual(
            (ROOT / "public/video/promotional.mp4").read_bytes(),
            (ROOT / "Video promotional lading page.mp4").read_bytes(),
        )

    def test_farzana_image_is_available_on_both_middle_east_pages(self):
        for language in ("es", "en"):
            with self.subTest(language=language):
                content = (BUILD / language / "middle-east.html").read_text()
                self.assertIn('src="/images/farzana.jpg"', content)
                self.assertIn('alt="Farzana"', content)
        self.assertEqual(
            (ROOT / "public/images/farzana.jpg").read_bytes(),
            (ROOT / "Farzana.jpeg").read_bytes(),
        )


if __name__ == "__main__":
    unittest.main()
