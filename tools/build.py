#!/usr/bin/env python3
"""Builds every page of the site from the data below, so all pages share one
header, one card, one project template. Run from the repo root:

    python3 tools/build.py

Edit the text here, not in the generated .html files (they are overwritten).
"""
from pathlib import Path
import hashlib

ROOT = Path(__file__).resolve().parent.parent


def v(rel):
    """Image address with a short content fingerprint, so a replaced image is never served from an old cache."""
    return f"{rel}?v={hashlib.md5((ROOT / rel).read_bytes()).hexdigest()[:8]}"

EMAIL = "dilafazan@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/dianalafazan/"
BEHANCE = "https://www.behance.net/dilafazan"
CV_BRAND = "assets/Diana-Lafazan-CV-Brand-Designer.pdf"
CV_UX = "assets/Diana-Lafazan-CV-UX-UI-Designer.pdf"

# ── Projects ────────────────────────────────────────────────────────────────
# slides: (alt text) for each assets/img/projects/<slug>/NN.webp, in order.
# cover: the card image (a .webp twin is shown on the page; the .jpg is the link preview).
PROJECTS = {
    "automotor": dict(
        title="Automotor",
        card_tag="Website · 2025",
        card_line="Nine vehicle brands, and a site that used to have no menu.",
        cover="card-automotor.jpg",
        eyebrow="Website · Framer build · live",
        h1="Automotor had nine vehicle brands on its site and no menu.",
        lede="The old site for Paraguay’s multi-brand vehicle group was a full-screen carousel, with no way to book a service or find a branch. I worked out who actually visits (buyers, owners and authorized workshops), took two questions about the structure back to the client, then designed the site in Figma and built it in Framer.",
        decision="Buyers click “¡Quiero el mío!” (I want mine), owners “Soy cliente” (I’m a customer) and workshops “Talleres.” The two logins stay separate, so nobody has to say who they are first. I still maintain the site.",
        results=[("13,000", "visitors a month on the site I designed and built"),
                 ("#2", "the quote page is the most visited page after home"),
                 ("21", "branch pages in four cities, all from one template")],
        compare=dict(before="before.webp", after="after.webp", ratio="758/474",
                     before_tag="Before · 2022", after_tag="After · 2025",
                     before_alt="Before, 2022: a full-screen brand carousel with no visible menu",
                     after_alt="After, 2025: navigation by intent, with service booking and the phone number in the header",
                     before_cap="Before: a full-screen brand carousel. No menu, no way to book a service or find a branch.",
                     after_cap="After: a menu named by what people came to do, with booking and the phone in every header."),
        hide_slides={3},
        facts=[("Client", "Automotor Paraguay (Grupo BOGA)"), ("Year", "2025"),
               ("Role", "Sole designer: research, IA, UI, Framer build"), ("Scope", "9 brands · 21 branch pages · 4 cities")],
        live=("automotor.com.py", "https://automotor.com.py"),
        behance="https://www.behance.net/gallery/232098707/Automotor-Paraguay-Multi-Brand-Dealership-Platform",
        slides=["The redesigned Automotor site on desktop and phone",
                "The brief: one site for nine brands and three kinds of visitor",
                "Before: the 2022 brand carousel with no visible menu",
                "Research: who arrives at automotor.com.py and what they came to do",
                "The audience map that reorganized the site",
                "Navigation named by intent",
                "Branch pages with three sets of opening hours",
                "The branch page system: 21 pages, four cities"],
    ),
    "showtime": dict(
        title="Showtime Boxing",
        card_tag="Campaign · 2023",
        card_line="Countdowns, live-stream slates and result cards for a pay-per-view fight.",
        cover="card-showtime.jpg",
        eyebrow="Campaign & broadcast · Malka Media",
        h1="A month of graphics leading up to Spence Jr vs Crawford.",
        lede="On July 29, 2023, two unbeaten champions fought for the undisputed welterweight title on Showtime pay-per-view. I was a senior designer on the team of three at Malka Media, and we had to make the fight feel closer every week.",
        decision="We built templates for the countdowns, fighter stats, slates and result cards. Win and loss versions were ready before fight night, so all that was left to do live was drop in a photo.",
        facts=[("Client", "Showtime PPV & Premier Boxing Champions, via Malka Media"), ("Year", "2023"),
               ("Role", "Senior designer, in a design team of three at Malka Media"), ("Scope", "Countdown, live-stream slates and fight-week social")],
        live=None,
        behance="https://www.behance.net/gallery/255116029/Spence-Jr-vs-Crawford-Showtime-PPV-Campaign",
        slides=["Spence Jr vs Crawford key art",
                "The brief: two unbeaten champions, one undisputed title",
                "Fight-week countdown",
                "The campaign system across formats",
                "Live-stream slates",
                "Stream graphics on the night"],
    ),
    "america-coffee": dict(
        title="America Coffee Co.",
        card_tag="Packaging · 2024",
        card_line="New bags for 8 blends and 14 single origins.",
        cover="card-america.jpg",
        eyebrow="Rebrand & packaging · in production",
        h1="22 coffees, 44 SKUs, and only 22 labels to design.",
        lede="America Coffee Co., a U.S. brand, needed a rebrand that would cover everything it sells: 8 blends and 14 single origins, each in whole bean and ground. I made the blends dark and the single origins cream, so you can tell them apart quickly.",
        decision="Whole bean and ground use the same design with one line of text changed, which is how 22 designs cover 44 SKUs. Pods and 5 lb bags came later and fit the same rules.",
        facts=[("Client", "America Coffee Co."), ("Year", "2024"),
               ("Role", "Sole designer: identity, label system, production files"), ("Scope", "22 coffees × 2 formats = 44 SKUs")],
        live=None,
        behance="https://www.behance.net/gallery/197494519/America-Coffee-Company",
        slides=["The America Coffee line, blends and single origins side by side",
                "The brief",
                "One label, built from fixed and variable parts",
                "Dark for the 8 blends, cream for the 14 single origins",
                "The format is one line of text, so 22 designs cover 44 SKUs",
                "Pods and 5 lb bags, with no new rules",
                "The full line"],
    ),
    "empedril": dict(
        title="Empedril",
        card_tag="Website · 2024",
        card_line="A website for a family group that’s farmed the same land since 1971.",
        cover="card-empedril.jpg",
        eyebrow="Website · Framer build · live since February 2024",
        h1="The family comes first on this site, then its four businesses.",
        lede="Empedril started farming this land in Paraguay in 1971, and the group now covers agriculture, livestock, real estate and finance. It was coming across as a conglomerate, so I start the site with the family and its history.",
        decision="The photos are of the company’s own fields. The site is basically saying “this land is ours,” so I didn’t want any generated images in it.",
        facts=[("Client", "Empedril (J3 group)"), ("Launched", "February 2024"),
               ("Role", "Sole designer: art direction, IA, UI, photo direction, Framer build"), ("Scope", "Corporate site · 4 business lines")],
        live=("empedril.com.py", "https://empedril.com.py"),
        behance="https://www.behance.net/gallery/232097089/Empedril-Corporate-Site-for-a-Family-Agro-Group",
        slides=["The Empedril site on desktop and phone",
                "The brief: one family, four business lines",
                "Leading with the family and its history",
                "Photography of the company’s own land"],
    ),
    "ueno": dict(
        title="ueno Bank · Llegó ueno",
        card_tag="App campaign · 2022",
        card_line="Showing people who work for themselves what a bank app does for them.",
        cover="card-ueno.jpg",
        eyebrow="App campaign · in-house team",
        h1="A bank campaign with a gardener, a cook and a DJ.",
        lede="ueno is a digital bank in Paraguay, and this campaign was for people who work for themselves. As a senior designer on the in-house team, I did the key visuals, app screen mockups and social pieces.",
        decision="Each person gets a line about their own work and one thing ueno sorts out on the phone. The message always sits in the brand circle, and all three share one offer, a pre-approved loan.",
        facts=[("Client", "ueno Bank, Paraguay"), ("Campaign", "“Llegó ueno”"),
               ("Role", "Senior designer, in-house team"), ("Scope", "Key visuals, app screen mockups, social")],
        live=None,
        behance="https://www.behance.net/gallery/151566793/ueno-Bank-Llego-ueno-Campaign",
        slides=["Llegó ueno: three key visuals for ueno’s app campaign",
                "The brief: show people who work for themselves what the app does for them",
                "One system, three people: how every piece is built",
                "Key visual: the gardener",
                "Key visual: the cook",
                "Key visual: the DJ",
                "The ueno card, shown in the app"],
    ),
    "stephen-a-smith": dict(
        title="The Stephen A. Smith Show",
        card_tag="Broadcast · 2023",
        card_line="Thumbnails, name plates and social graphics for a weekly show.",
        cover="card-sas.jpg",
        eyebrow="Weekly series design · Malka Media",
        h1="New guests every week on The Stephen A. Smith Show.",
        lede="Malka Media produced this sports and culture show for YouTube and podcast. I was a senior designer on their team and did the thumbnails, on-screen name plates and social assets across a season. There was a new episode every week, and each thumbnail had to make someone scrolling want to watch.",
        decision="I did twelve episodes in a row from one master file. The purple background and the show logo stay put, and the guest cutouts get rebuilt every week.",
        facts=[("Client", "The Stephen A. Smith Show, via Malka Media"), ("Year", "2023"),
               ("Role", "Senior designer, as part of Malka Media’s design team"), ("Scope", "Weekly thumbnails, podcast art, name plates")],
        live=None,
        behance="https://www.behance.net/gallery/255116809/The-Stephen-A-Smith-Show-Weekly-Series-Design",
        onair=[("onair-interview.webp", "The Stephen A. Smith Show on air: Stephen A. Smith and Jesse Palmer side by side, with the show logo and name bars"),
               ("onair-open.webp", "The Stephen A. Smith Show open on air")],
        onair_caption="The interview layout and show open on air, designed as part of Malka Media’s design team.",
        slides=["The Stephen A. Smith Show thumbnails",
                "The system: one master file",
                "Special episodes",
                "The channel view",
                "Square social assets",
                "On-screen name plates"],
    ),
    # Zicron: a web app redesign, a website redesign and an iOS concept. Diana asked (2026-12-03) not to say
    # "self-initiated"; keep wording that never claims Zicron was a client. Patient data is fictional.
    "zicron-workspace": dict(
        title="Zicron Workspace",
        card_tag="Web app · 2026",
        card_line="A medical-records web app, redesigned so every finding opens the page it came from.",
        cover="card-zicron-workspace.jpg",
        eyebrow="Web app redesign · 2026",
        h1="The hearing date was in light gray, halfway down the page.",
        lede="Attorneys and nurse consultants use this web app to review medical records and check where each finding came from. In the coded version I started from, one case had 18 links in the side navigation, the footnotes had no page numbers, and the date that drives all the work was set at 2.54:1 contrast.",
        decision="The content barely changed. In my version the hearing is a countdown in the header and the 18 links are eight tabs. Click the page number on a finding and the source opens with the cited line marked.",
        results=[("18 → 8", "links in the case side menu became eight tabs"),
                 ("2.54:1", "contrast of the hearing date before. Now it’s a countdown in the header"),
                 ("1 click", "from any finding to the cited line in its source")],
        facts=[("Type", "Redesign of an existing web app"), ("Year", "2026"),
               ("Role", "Product designer: audit, IA, UI, responsive"), ("Scope", "Claims list, case overview, timeline, source viewer")],
        live=None,
        behance="https://www.behance.net/gallery/258992233/Zicron-Medical-Record-Review-Workspace",
        slides=["Zicron Workspace on a desk display: a web app for reviewing medical records",
                "What Zicron Workspace is, and what the redesign changed",
                "Click the page. See the proof.",
                "The problem: the case screen I started from, with four issues marked",
                "The redesigned case overview: hearing countdown, gaps, line of care, score and source",
                "Before and after, the same case on the same day",
                "Checking a finding: one click to the cited page",
                "The timeline and the claims list",
                "The timeline on desktop, and the same case on a phone"],
    ),
    "zicron-website": dict(
        title="Zicron website",
        card_tag="Website · 2026",
        card_line="An audit and redesign of a site with three prices for the same package.",
        cover="card-zicron-website.jpg",
        eyebrow="Website redesign · 2026",
        h1="The same package had a different price on three pages.",
        lede="Zicron turns medical records into chronologies for legal teams, with every finding tied to its page. You couldn’t easily tell from its marketing site. I audited 25 public pages and logged 54 findings, 20 of them high severity. There were four visual styles, and you could only reach 7 of about 25 routes from home.",
        decision="In my redesign, the actual case screen is right under the first sentence on the home page, so buyers see the product before they read about it. The sitemap follows what people buy, and there’s one pricing page that every service page matches.",
        facts=[("Type", "Website redesign"), ("Year", "2026"),
               ("Role", "Product designer: audit, sitemap, UI"), ("Scope", "Home, service pages and pricing, desktop and mobile")],
        live=None,
        behance="https://www.behance.net/gallery/259262377/Zicron-Website-Redesign-for-a-Medical-Records-Service",
        slides=["The redesigned Zicron website on a laptop",
                "What the Zicron website is, and what the redesign changed",
                "One site. One price. One clear next step.",
                "The problem: four visual styles and three prices for one service",
                "The new sitemap, organized around what people buy",
                "The new home page, with the real case screen below the hero",
                "One pricing page, and service pages that share one layout",
                "Before and after: first screen, services and mobile",
                "The home page on a phone"],
    ),
    "zicron-ios": dict(
        title="Zicron on the go",
        card_tag="iOS concept · 2026",
        card_line="A concept for the few things nurse consultants check between meetings.",
        cover="card-zicron-ios.jpg",
        eyebrow="iOS app concept · 2026",
        h1="What does a medical-records app need to do on a phone?",
        lede="Nurse consultants do the real review at a desk, but between meetings they check the same few things on a phone. The coded web app already worked at 390px, but in desk order, so the source page was a long scroll from the finding it proves. This app is a concept, and I haven’t tested it with users yet.",
        decision="I kept it to four jobs: see what’s due, know where a case stands, check a finding against its page, and know what’s missing before a hearing. The page opens in a sheet over the case, with Looks right and Flag near your thumb, or beside the case on a foldable.",
        facts=[("Type", "Concept, not yet tested with users"), ("Year", "2026"),
               ("Role", "Product designer (UX/UI)"), ("Scope", "5 core screens, plus a foldable layout")],
        live=None,
        behance="https://www.behance.net/gallery/259264109/Zicron-iOS-App-Concept-for-Medical-Record-Review",
        slides=["Zicron on the go: medical records, checked between meetings",
                "What the app is for",
                "Check the finding. Not the whole file.",
                "Why a phone app: four jobs the phone does on its own",
                "Two short trips through the app, drawn as structure first",
                "From structure to screen",
                "The Today screen and the case screen",
                "Checking a finding against its source page",
                "The app folded and open on a foldable phone",
                "Between meetings: what’s due today, in one look"],
        # video: plays after slide number `after` (a silent loop; site.js starts it when it scrolls into view).
        video=dict(after=6, src="wireframe-reveal.mp4", poster="wireframe-reveal.jpg",
                   alt="A row of gray wireframes slides past; each one turns into the finished screen as it reaches the phone in the middle"),
    ),
}


# Card titles where the short name differs from the project title.
CARD_TITLE = {"showtime": "Spence Jr vs Crawford", "ueno": "ueno · Llegó ueno", "zicron-ios": "Zicron iOS app"}
# Card text for the Spanish services page.
CARD_ES = {
    "automotor": dict(card_tag="Sitio web · 2025", card_line="Nueve marcas de vehículos, y un sitio que antes no tenía menú."),
    "empedril": dict(card_tag="Sitio web · 2024", card_line="El sitio de un grupo familiar que trabaja la misma tierra desde 1971."),
}
# Clean cover crops (no title baked in), in assets/img/covers/<slug>.webp
COVER_ALT = {
    "automotor": "Automotor website on desktop and phone",
    "empedril": "Empedril website on desktop and phone",
    "showtime": "Spence Jr vs Crawford key art and slates",
    "america-coffee": "America Coffee bags",
    "stephen-a-smith": "The Stephen A. Smith Show thumbnail",
    "ueno": "Three Llegó ueno key visuals",
    "zicron-workspace": "Zicron Workspace on a desk display",
    "zicron-website": "The redesigned Zicron website on a laptop",
    "zicron-ios": "The Zicron app on a foldable phone: closed with a notification, and open with a case beside its source page",
}

# The first project in a chapter runs full width (WIDE): the strongest piece leads.
WIDE = {"zicron-workspace"}
PRODUCT_HOME = ["zicron-workspace", "automotor", "empedril"]
PRODUCT = ["zicron-workspace", "automotor", "empedril", "zicron-website", "zicron-ios"]
BRAND = ["showtime", "america-coffee", "stephen-a-smith", "ueno"]


# ── Shared pieces ───────────────────────────────────────────────────────────
SITE = "https://dianalafazan.com/"
STATUS = '<span class="status"><i aria-hidden="true"></i>Available for full-time roles · Austin, TX <small class="reloc">· Open to relocating to Colorado</small></span>'


def page(title, description, body, pre, path, image="share-product.jpg", lang="en", css=()):
    """path: the page's address under SITE; image: the link-preview picture in assets/img; css: extra stylesheets."""
    extra = "".join(f'\n  <link rel="stylesheet" href="{pre}{v(c)}">' for c in css)
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{SITE}{path}">
  <link rel="icon" href="{pre}favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="{pre}assets/icons/icon-32.png">
  <link rel="apple-touch-icon" href="{pre}assets/icons/icon-180.png">
  <!-- Link previews (LinkedIn, email, WhatsApp, Slack) -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Diana Lafazan">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}">
  <meta property="og:url" content="{SITE}{path}">
  <meta property="og:image" content="{SITE}assets/img/{image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="{pre}{v('assets/css/site.css')}">{extra}
  <script>try {{ var t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; }} catch (e) {{}}</script>
</head>
<body>
<!-- Generated by tools/build.py: edit the text there, not here. -->
<div class="wrap">
{body}
  <footer class="site-footer"><span>© 2026 Diana Lafazan</span><span>Austin, TX</span></footer>
</div>
<script src="{pre}{v('assets/js/site.js')}" defer></script>
</body>
</html>
"""


THEME_ICONS = ('<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'
               '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'
               '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
               '<path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2Z"/></svg>')


def header(home):
    """home: where the name and nav link. On the role pages it is the page itself,
    so a recruiter sent to /brand stays on the brand story."""
    return f"""  <header class="top">
    <a class="mark" href="{home}">Diana Lafazan</a>
    <div class="right">
      <nav aria-label="Main"><a href="{home}#work">Work</a><a href="{home}#about">About</a><a href="{home}#contact">Contact</a><a class="hide-sm" href="/lab/">Lab</a></nav>
      <button class="theme" type="button" aria-label="Switch to dark mode">{THEME_ICONS}</button>
    </div>
  </header>"""


def card(slug, pre, lazy=True, lang="en"):
    p = {**PROJECTS[slug], **(CARD_ES[slug] if lang == "es" else {})}
    title = CARD_TITLE.get(slug, p["title"])
    load = ' loading="lazy"' if lazy else ""
    cls = "work wide" if slug in WIDE else "work"
    return f"""          <a class="{cls}" href="{pre}work/{slug}.html">
            <div class="img"><img src="{pre}{v(f'assets/img/covers/{slug}.webp')}" alt="{COVER_ALT[slug]}"{load}></div>
            <div class="row"><h3>{title}</h3><span>{p["card_tag"]}</span></div>
            <p>{p["card_line"]} <span class="go" aria-hidden="true">→</span></p>
          </a>"""


def group(kind, num, title, intro, slugs, pre, path="", lazy=True, lang="en"):
    cards = "\n".join(card(s, pre, lazy, lang) for s in slugs)
    n = f'<span class="num">{num}</span>' if num else ""
    return f"""      <div class="group {kind}">
        <div class="group-head">
          <div>{n}<h2>{title}</h2></div>
          <p>{intro}</p>
        </div>
        <div class="grid">
{cards}
        </div>{path}
      </div>"""


def path_row(question, links):
    """links: (label, href, external). External links get a quieter underline and open in a new tab."""
    out = []
    for label, href, ext in links:
        attrs = ' download' if href.endswith(".pdf") else ""
        if ext:
            attrs += ' class="out" target="_blank" rel="noopener"'
        out.append(f'<a href="{href}"{attrs}>{label}</a>')
    return f'\n        <div class="path"><span>{question}</span>{"".join(out)}</div>'


def hero(h1, sub, cv, pre):
    return f"""    <section class="hero">
      {STATUS}
      <h1>{h1}</h1>
      <p class="sub">{sub}</p>
      <div class="actions">
        <a class="btn" href="#work">See the work <span aria-hidden="true">↓</span></a>
        <a class="link" href="{pre}{cv}" download>Download CV ↗</a>
      </div>
    </section>"""


def proof(items):
    cells = "\n".join(f"      <div><b>{b}</b><span>{s}</span></div>" for b, s in items)
    return f'    <section class="proof" aria-label="At a glance">\n{cells}\n    </section>'


def how(steps):
    cells = "\n".join(f"      <div><b>0{i}</b><h3>{h}</h3><p>{t}</p></div>" for i, (h, t) in enumerate(steps, 1))
    return f'    <section class="how" aria-label="How I work">\n{cells}\n    </section>'


ABOUT_PARAS = [
    "I’ve designed brands and national campaigns at agencies in Asunción. I was a senior designer at ueno Bank, and later at Malka Media in California, where I worked on a Showtime title fight and a weekly sports show.",
    "Now I design digital products and build websites. I work in English and Spanish.",
]
EDU = ("Master’s in Art Direction, Barcelona H. School of Design, 2021<br>"
       "Industrial Design, Graphic Design specialization, National University of Asunción, 2020<br>"
       "Google UX Design Certificate, started 2025, in progress")


def about(h2, pre):
    paras = "\n".join(f"        <p>{p}</p>" for p in ABOUT_PARAS)
    return f"""    <section class="about" id="about">
      <img src="{pre}assets/img/diana.webp" alt="Diana Lafazan working on a laptop by a window" loading="lazy">
      <div>
        <h2>{h2}</h2>
{paras}
        <p class="edu">{EDU}</p>
      </div>
    </section>"""


def contact(h2, cvs, pre):
    cv_links = "\n".join(f'        <a class="link" href="{pre}{path}" download>{label} ↗</a>' for label, path in cvs)
    return f"""    <section class="contact" id="contact">
      <h2>{h2}</h2>
      <a class="email" href="mailto:{EMAIL}">{EMAIL}</a>
      <div class="links">
{cv_links}
        <a class="link" href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a class="link" href="{BEHANCE}" target="_blank" rel="noopener">Behance ↗</a>
      </div>
      <p class="meta">Austin, TX <small class="reloc">· Open to relocating to Colorado</small> · Hybrid or remote · U.S. permanent resident, no sponsorship needed</p>
    </section>"""


# ── Numbers rows: trust and results first, scope second ──
NUMS_HOME = [("4 sites shipped", "Since 2024. I designed and built all four myself"),
             ("13,000", "Visitors a month on Automotor. The quote page is the most visited after home"),
             ("9+ years", "Working in product, brand, campaign and broadcast design, since 2017"),
             ("2 continents", "I’ve designed for people in South America and the United States")]
NUMS_DIGITAL = [("4 sites shipped", "Since 2024. I designed and built all four myself"),
                ("13,000", "Visitors a month on Automotor. The quote page is the most visited after home"),
                ("21 pages", "Automotor’s branches in four cities, all made from one template"),
                ("9 brands", "Sharing one menu on the Automotor site")]
NUMS_BRAND = [("44 SKUs", "Covered by 22 label designs for America Coffee Co., all in production"),
              ("7 accounts", "At the same time, as part of Malka Media’s design team"),
              ("9+ years", "Working in brand, campaign and broadcast design, since 2017"),
              ("2 continents", "I’ve designed for people in South America and the United States")]

HOW_DIGITAL = [("Find out who’s visiting", "First I work out who comes to the site and what they’re there to do."),
               ("Ask the client early", "I bring up questions about structure before I design any screens, because the answers change the menu."),
               ("Build it too", "I build and launch the client sites I design, so if something doesn’t work once it’s live, that’s on me.")]
HOW_BRAND = [("Read the brand first", "I start from what the brand has already published, and build on that."),
             ("Set up the templates", "They take care of the repetitive work, so I can spend my time on the parts people see."),
             ("Stay through production", "I make the production files and have broadcast templates ready before air. For walls, I measure on site.")]

PRODUCT_INTRO = "Web apps and websites. I did the research and design on all of these, and I also built and launched the client sites."
BRAND_INTRO = "The coffee bags I did on my own. The fight, the weekly show and the bank campaign I did as part of a team."


# ── Pages ───────────────────────────────────────────────────────────────────
def build_home():
    # Product leads (Diana's main target); brand follows as its own chapter.
    # Each chapter ends with a path for that kind of role.
    work = "\n".join([
        '    <section id="work">',
        group("product", "01", "Product &amp; web", PRODUCT_INTRO, PRODUCT_HOME, "",
              path_row("Hiring for a product role?", [("All product work →", "digital/", False), ("AI Lab →", "lab/", False), ("Product CV ↓", CV_UX, False)]), lazy=False),
        group("brand", "02", "Brand &amp; campaign", BRAND_INTRO, BRAND, "",
              path_row("Hiring for a brand role?", [("All brand work →", "brand/", False), ("Brand CV ↓", CV_BRAND, False)])),
        "    </section>",
    ])
    body = "\n".join([
        header("./"),
        "  <main>",
        hero("I design web apps and websites, <em>and I build the websites too.</em>",
             "I’m a product designer with a background in brand and campaigns. I research, design and build, so I can take a project from the first idea to launch.",
             CV_UX, ""),
        work,
        proof(NUMS_HOME),
        how(HOW_DIGITAL),
        about("I came to product design through brand.", ""),
        contact("Have a role or a project in mind? Email me.", [("CV · Product", CV_UX), ("CV · Brand", CV_BRAND)], ""),
        "  </main>",
    ])
    return page("Diana Lafazan · Product Designer",
                "I’m Diana Lafazan, a product designer in Austin, TX. I research, design and build websites, and I have 9+ years of brand and campaign design behind me.",
                body, "", "")


def build_role(kind):
    # Each role page stands on its own: one chapter, its own numbers, CV and contact line.
    pre = "../"
    if kind == "brand":
        h = hero("I design brands, packaging and campaigns, <em>and I’ve done live fight nights too.</em>",
                 "I’ve worked in the U.S. and Latin America, often on jobs with a lot of pieces that have to match, like a pay-per-view campaign in every format or a 44&#8209;SKU coffee line.",
                 CV_BRAND, pre)
        g = group("brand", "", "Brand &amp; campaign", BRAND_INTRO, BRAND, pre, lazy=False,
                  path=path_row("Want to see more?", [("Brand CV ↓", pre + CV_BRAND, False), ("More on Behance ↗", BEHANCE, True)]))
        rest = [proof(NUMS_BRAND), how(HOW_BRAND), about("I’ve worked at agencies, a bank and a media company.", pre),
                contact("Looking for a brand designer? Email me.", [("Download CV", CV_BRAND)], pre)]
        path, image = "brand/", "share-brand.jpg"
        title, desc = "Diana Lafazan · Brand &amp; Graphic Designer", "Brand, packaging, campaign and broadcast work by Diana Lafazan for Showtime, ueno Bank, America Coffee and The Stephen A. Smith Show."
    else:
        h = hero("I find out what people came to do, <em>then design and build the site for it.</em>",
                 "I’m a product designer with a background in brand and campaigns. I research, design and build, so I can take a project from the first idea to launch.",
                 CV_UX, pre)
        also = ('For the same group I also designed and built <a class="out" href="https://carmotor.com.py" target="_blank" rel="noopener">Carmotor ↗</a>, '
                "a site for heavy machinery and trucks where you can get a quote or book a service.")
        g = group("product", "", "Product &amp; web", PRODUCT_INTRO, PRODUCT, pre, lazy=False,
                  path=f'\n        <div class="path"><span>{also}</span><a href="{pre}lab/">AI Lab →</a><a href="{pre}{CV_UX}" download>Product CV ↓</a></div>')
        rest = [proof(NUMS_DIGITAL), how(HOW_DIGITAL), about("I came to product design through brand.", pre),
                contact("Looking for a product designer? Email me.", [("Download CV", CV_UX)], pre)]
        path, image = "digital/", "share-product.jpg"
        title, desc = "Diana Lafazan · Product Designer", "Product and web work by Diana Lafazan, including a redesign of the Zicron medical-records web app and the Automotor and Empedril sites, which she designed and built."
    body = "\n".join([header("./"), "  <main>", h, '    <section id="work">', g, "    </section>", *rest, "  </main>"])
    return page(title, desc, body, pre, path, image)


# ── Freelance services (/services in English, /servicios in Spanish) ─────────
# Diana (2026-12-06): nothing on the recruiter pages links here. She shares these
# links directly with business owners. Prices, timelines and the deposit were
# approved by her on 2026-12-06. Proof uses real client sites only (not Zicron).
SERVICES = {
    "en": dict(
        path="services/", other=("Español", "../servicios/"),
        title="Websites for businesses · Diana Lafazan",
        desc="I’m Diana Lafazan. I design and build websites for small and growing businesses, in English and Spanish, from Austin, TX.",
        nav=("Packages", "Work", "Contact"),
        status="Taking on website projects · Austin, TX &amp; remote",
        h1="I design and build websites <em>for small businesses.</em>",
        sub="A lot of sites look fine, but it’s hard to work out how to call, book or find the place. I start with what your customers come to do, and I design and build the site myself, so you only deal with me. It can be in English, Spanish or both.",
        btns=("See packages", "Email me"),
        pk_head=("Packages", "The price is fixed, and we agree on it in writing before I start."),
        packages=[
            dict(name="Page refresh", price="from $900", time="About 1 week",
                 line="I redesign and rebuild one page that matters, usually the home or booking page.",
                 items=["A short review of your current site", "One page redesigned, desktop and phone", "Built and live on your site",
                        "One round of changes"],
                 fit="For a site that works but doesn’t bring in calls."),
            dict(name="Launch site", price="from $1,800", time="2–3 weeks", featured=True,
                 line="A whole site, 3–5 pages, written around what your customers need to find.",
                 items=["A page plan based on your customers", "Design for desktop and phone", "Built in Framer and put live",
                        "Contact, booking or quote form", "Basic Google setup so people can find you", "Two rounds of changes",
                        "A short video on how to edit it yourself"],
                 fit="For a business with no site, or one you’re embarrassed to share."),
            dict(name="Brand + site", price="from $3,800", time="4–6 weeks",
                 line="A logo and a look that fit the business, and then a site that uses them.",
                 items=["Logo and simple brand system", "Colors, type and a one-page guide", "Social and print starter files",
                        "Everything in the Launch site"],
                 fit="For a new business, or one that has outgrown its look."),
        ],
        care="<strong>Care plan, $150 a month.</strong> I keep the site updated, make small changes when you need them and fix anything that breaks. I do this for the Automotor site, which I built in 2025.",
        work_head=("Sites I’ve designed and built", "Both are live, for real clients, and I still maintain them."),
        how_steps=[("A short call", "It’s free and takes twenty minutes. Tell me about the business and I’ll tell you honestly if I’m the right person for it."),
                   ("A fixed quote", "You get a price and a date in writing before any work starts. You pay half to start and half at launch."),
                   ("Design, then build", "I show you the design before I build it. Once the site is live, it belongs to you, and so do the accounts.")],
        hire_h2="Tell me about your business.",
        meta="Send me your current site, or just tell me what you do. I reply the same day, in English or Spanish. Austin, TX · 9+ years in design · built in Framer, so you can edit it yourself.",
        subject="Website%20project",
    ),
    "es": dict(
        path="servicios/", other=("English", "../services/"),
        title="Sitios web para negocios · Diana Lafazan",
        desc="Soy Diana Lafazan. Diseño y armo sitios web para negocios, en español y en inglés, desde Austin, TX.",
        nav=("Paquetes", "Trabajos", "Contacto"),
        status="Tomando proyectos web · Austin, TX y remoto",
        h1="Diseño y armo sitios web <em>para negocios pequeños.</em>",
        sub="Muchos sitios se ven bien, pero cuesta encontrar cómo llamar, reservar o llegar al lugar. Yo empiezo por lo que tus clientes vienen a hacer, y diseño y armo el sitio yo misma, así que siempre tratas conmigo. Puede estar en español, en inglés o en los dos.",
        btns=("Ver paquetes", "Escríbeme"),
        pk_head=("Paquetes", "El precio es fijo y lo dejamos por escrito antes de empezar."),
        packages=[
            dict(name="Renovar una página", price="desde $900", time="Alrededor de 1 semana",
                 line="Rediseño y vuelvo a armar la página que más importa, casi siempre la de inicio o la de reservas.",
                 items=["Una revisión corta de tu sitio actual", "Una página rediseñada para computadora y celular", "Armada y publicada en tu sitio",
                        "Una ronda de cambios"],
                 fit="Para un sitio que funciona pero no te trae llamadas."),
            dict(name="Sitio completo", price="desde $1,800", time="2–3 semanas", featured=True,
                 line="Un sitio de 3 a 5 páginas, con textos que responden a lo que buscan tus clientes.",
                 items=["Plan de páginas pensado en tus clientes", "Diseño para computadora y celular", "Armado en Framer y publicado",
                        "Formulario de contacto, reservas o cotización", "Configuración básica de Google para que te encuentren", "Dos rondas de cambios",
                        "Un video corto que te muestra cómo editarlo"],
                 fit="Para un negocio sin sitio, o con uno que no te animas a compartir."),
            dict(name="Marca + sitio", price="desde $3,800", time="4–6 semanas",
                 line="Un logo y una imagen que vayan con el negocio, y después un sitio que los use.",
                 items=["Logo y sistema de marca sencillo", "Colores, tipografía y una guía de una página", "Archivos base para redes e impresión",
                        "Todo lo que incluye el Sitio completo"],
                 fit="Para un negocio nuevo, o uno al que su imagen ya le quedó chica."),
        ],
        care="<strong>Plan de mantenimiento, $150 al mes.</strong> Mantengo el sitio al día, hago cambios pequeños cuando los necesites y arreglo lo que falle. Es lo que hago con el sitio de Automotor, que armé en 2025.",
        work_head=("Sitios que diseñé y armé", "Los dos están publicados, son de clientes reales y los sigo manteniendo yo."),
        how_steps=[("Una llamada corta", "Es gratis y dura veinte minutos. Me cuentas del negocio y yo te digo con sinceridad si soy la persona indicada."),
                   ("Un precio fijo", "Te paso un precio y una fecha por escrito antes de empezar. Pagas la mitad al inicio y la otra mitad al publicar."),
                   ("Primero el diseño", "Te muestro el diseño antes de armar el sitio. Una vez publicado, el sitio es tuyo y las cuentas también.")],
        hire_h2="Cuéntame de tu negocio.",
        meta="Mándame tu sitio actual, o cuéntame a qué te dedicas. Respondo el mismo día, en español o en inglés. Austin, TX · más de 9 años en diseño · hecho en Framer, para que puedas editarlo tú.",
        subject="Proyecto%20de%20sitio%20web",
    ),
}


def build_services(lang):
    s = SERVICES[lang]
    pre = "../"
    nav_pk, nav_work, nav_contact = s["nav"]
    mail = f"mailto:{EMAIL}?subject={s['subject']}"
    pkgs = []
    for p in s["packages"]:
        items = "".join(f"<li>{i}</li>" for i in p["items"])
        cls = "pkg featured" if p.get("featured") else "pkg"
        pkgs.append(f"""          <article class="{cls}">
            <h3>{p["name"]}</h3>
            <p class="price">{p["price"]}</p>
            <p class="time">{p["time"]}</p>
            <p class="line">{p["line"]}</p>
            <ul>{items}</ul>
            <p class="fit">{p["fit"]}</p>
          </article>""")
    other_lang = "es" if lang == "en" else "en"
    body = f"""  <header class="top">
    <a class="mark" href="{pre}">Diana Lafazan</a>
    <div class="right">
      <nav aria-label="Main"><a href="#packages">{nav_pk}</a><a class="hide-sm" href="#work">{nav_work}</a><a href="{s["other"][1]}" lang="{other_lang}">{s["other"][0]}</a><a class="hide-sm" href="#contact">{nav_contact}</a></nav>
      <button class="theme" type="button" aria-label="Switch to dark mode">{THEME_ICONS}</button>
    </div>
  </header>
  <main>
    <section class="hero">
      <span class="status"><i aria-hidden="true"></i>{s["status"]}</span>
      <h1>{s["h1"]}</h1>
      <p class="sub">{s["sub"]}</p>
      <div class="actions">
        <a class="btn" href="#packages">{s["btns"][0]} <span aria-hidden="true">↓</span></a>
        <a class="link" href="{mail}">{s["btns"][1]} ↗</a>
      </div>
    </section>
    <section id="packages">
      <div class="group">
        <div class="group-head">
          <div><h2>{s["pk_head"][0]}</h2></div>
          <p>{s["pk_head"][1]}</p>
        </div>
        <div class="pkgs">
{chr(10).join(pkgs)}
        </div>
        <p class="care">{s["care"]}</p>
      </div>
    </section>
    <section id="work" class="services-work">
{group("product", "", s["work_head"][0], s["work_head"][1], ["automotor", "empedril"], pre, lang=lang)}
    </section>
{how(s["how_steps"])}
    <section class="contact" id="contact">
      <h2>{s["hire_h2"]}</h2>
      <a class="email" href="{mail}">{EMAIL}</a>
      <div class="links">
        <a class="link" href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
      </div>
      <p class="meta">{s["meta"]}</p>
    </section>
  </main>"""
    return page(s["title"], s["desc"], body, pre, s["path"], lang=lang)


BACK_SCRIPT = """<script>
  // "Back" returns to whichever page sent the visitor (home, /brand or /digital).
  document.querySelectorAll('[data-back]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (document.referrer && new URL(document.referrer).origin === location.origin) { e.preventDefault(); history.back(); }
    });
  });
</script>"""


def build_project(slug):
    p = PROJECTS[slug]
    pre = "../"
    facts = "\n".join(f'        <div><span class="label">{k}</span><span>{v}</span></div>' for k, v in p["facts"])
    links = []
    if p["live"]:
        links.append(f'<a class="btn" href="{p["live"][1]}" target="_blank" rel="noopener">Visit {p["live"][0]} ↗</a>')
        links.append(f'<a class="link" href="{p["behance"]}" target="_blank" rel="noopener">Full project on Behance ↗</a>')
    else:
        links.append(f'<a class="btn" href="{p["behance"]}" target="_blank" rel="noopener">Full project on Behance ↗</a>')
    btns = "\n        ".join(links)

    figs = []
    for i, alt in enumerate(p["slides"], 1):
        if i in p.get("hide_slides", ()):
            continue
        figs.append(f'      <img src="{pre}{v(f"assets/img/projects/{slug}/{i:02d}.webp")}" alt="{alt}" loading="{"eager" if i == 1 else "lazy"}">')
        if i == 1 and "onair" in p:
            imgs = "".join(f'<img src="{pre}{v(f"assets/img/projects/{slug}/{f}")}" alt="{alt}" loading="lazy">' for f, alt in p["onair"])
            figs.append(f'      <figure class="onair">{imgs}<figcaption>{p["onair_caption"]}</figcaption></figure>')
        vid = p.get("video")
        if vid and i == vid["after"]:
            d = f"assets/img/projects/{slug}/"
            figs.append(f'      <video src="{pre}{v(d + vid["src"])}" poster="{pre}{v(d + vid["poster"])}" width="1920" height="1080" aria-label="{vid["alt"]}" data-autoplay muted loop playsinline controls preload="none"></video>')
    slides = "\n".join(figs)

    results = ""
    if p.get("results"):
        cells = "".join(f'<div><b>{b}</b><span>{s}</span></div>' for b, s in p["results"])
        results = f'\n      <div class="results">{cells}</div>'
    compare = ""
    c = p.get("compare")
    if c:
        d = f"{pre}assets/img/projects/{slug}/"
        compare = f"""
    <section class="ba" aria-label="Before and after">
      <div class="ba-frame" style="aspect-ratio:{c["ratio"]}">
        <img src="{pre}{v(f'assets/img/projects/{slug}/{c["after"]}')}" alt="{c["after_alt"]}" loading="lazy">
        <img class="before" src="{pre}{v(f'assets/img/projects/{slug}/{c["before"]}')}" alt="{c["before_alt"]}" loading="lazy">
        <span class="ba-tag l">{c["before_tag"]}</span><span class="ba-tag r">{c["after_tag"]}</span>
        <div class="ba-line" aria-hidden="true"></div><div class="ba-knob" aria-hidden="true">↔</div>
        <input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
      </div>
      <p class="ba-cap"><span>{c["before_cap"]}</span><span>{c["after_cap"]}</span></p>
    </section>"""

    body = f"""{header("../")}
  <main>
    <section class="project-head">
      <a class="back" href="../#work" data-back>← Back</a>
      <span class="label">{p["eyebrow"]}</span>
      <h1>{p["h1"]}</h1>{results}
      <p class="lede">{p["lede"]}</p>
      <p class="decision">{p["decision"]}</p>
      <div class="facts">
{facts}
      </div>
      <div class="actions">
        {btns}
      </div>
    </section>{compare}
    <section class="slides" aria-label="Project images">
{slides}
    </section>
    <div class="project-foot">
      <a class="back" href="../#work" data-back>← All work</a>
      <div class="actions">
        {btns}
      </div>
    </div>
  </main>
{BACK_SCRIPT}"""
    return page(f"{p['title']} · Diana Lafazan", p["card_line"], body, pre, f"work/{slug}.html", p["cover"])


# ── Lab (/lab): work Diana directs and builds with AI ───────────────────────
# 2026-12-14: Diana chose to start with the agent pattern library. The scenario,
# customers and data are made up and the assistant is scripted; the page says so.
# Draft copy: Diana to confirm the brief, the calls and the "watch out" notes.
LAB = [
    dict(
        slug="agent-patterns",
        num="01",
        title="Designing AI that does the work",
        tag="AI product design · 9 working patterns · 2026",
        line="Assistants are moving from answering questions to doing tasks: moving appointments, sending messages, giving refunds. These are nine patterns I use to keep people informed and in control. Each one is a working prototype.",
        brief="Show how I’d design an AI assistant that takes actions for a small business, so the owner always knows what it’s doing, can stop or undo it, and can trust it with more over time.",
        note="A concept. The repair shop, customers and data are made up, the assistant’s behavior is scripted, and nothing is actually sent.",
        claude="Built the prototypes from my patterns and notes, then changed them round by round as I tested them. I chose the patterns, wrote the scenarios, decided how each one behaves, and reviewed every state before publishing.",
        list_label="The nine patterns",
        short="Nine patterns that keep people informed and in control when an assistant takes actions for them.",
        calls=["Show every change, and every person it affects, before anything runs.",
               "Say how sure it is in words, “Sure” or “Check this”, never a percentage."],
        cta="Try them",
    ),
    dict(
        slug="overnight",
        num="02",
        title="The morning after",
        tag="AI product design · An assistant that works alone · 2026",
        line="The shop’s assistant works while the shop is closed: it answers customers, books jobs and orders parts. This is the owner’s morning review. She sees what it did, decides what it held back and catches its mistakes, on her laptop or her phone.",
        brief="Design how a small-business owner checks an AI assistant’s night in a few minutes. She should know what it did, decide what it wasn’t allowed to, and find its mistakes, without reading a log.",
        note="A concept, the same made-up repair shop as Lab 01. The night is scripted and nothing is actually sent.",
        claude="Built the review and the phone view from my flows and notes, and changed them round by round as I tested them. I wrote the night, decided what it holds back and how mistakes surface, and reviewed every state.",
        list_label="What’s in it",
        items=["A summary that leads with what needs her", "Three things it held back, each with why", "A mistake it caught itself", "A mistake only she can catch", "The whole night, in order", "The same review on her phone"],
        short="The owner’s morning review of what the assistant did while the shop was closed.",
        calls=["Lead with what needs her, not a log of the night.",
               "Say why it held something back, in her own numbers: “Over your $100 refund limit.”"],
        cta="Try it",
    ),
]
OVERNIGHT_CALLS = [
    ("Lead with what needs her", ["The first thing she reads is how many things need her and how long they take, not a log of the night.",
                                 "Everything else is counted, not listed: 12 messages, 5 bookings, 1 order. The details are one look away."]),
    ("Say why it held back", ["Each held item names the limit it hit, in her own numbers: “Over your $100 refund limit.”",
                              "Every card has a safe choice next to the main one: don’t refund, ask the customer first, I’ll call him myself."]),
    ("Own its doubts", ["When it notices its own mistake, it says so in a separate list, “I might have gotten this wrong”, with a fix ready.",
                        "That list is kept apart from things that need approval, so a doubt never looks like a routine yes-or-no."]),
    ("Make mistakes easy to catch", ["The night reads in order, so related facts sit together. The parts order at 8:05 shows that what it told Kai at 8:52 is wrong.",
                                    "Every message it sent has “Wrong?”. A text can’t be unsent, so it drafts a correction and offers a rule so it doesn’t happen again."]),
    ("Phone first, laptop for the rest", ["The notification says the one number that matters: how many things need her.",
                                         "The phone shows only those. The full night waits for the laptop, and both stay in step."]),
]
OVERNIGHT_WATCH = "If the morning review takes longer than doing the work herself, the assistant isn’t helping. Held items should be rare, and her limits should grow as she trusts it more."

PATTERNS = [
    dict(id="plan", name="Show the plan before acting",
         problem="When an assistant does several things at once, people need to see what it’s about to do while they can still change it.",
         calls=["The plan lists every change and every person it affects before anything runs.",
                "Each step can be turned off. The one thing it can’t decide on is marked, and it asks.",
                "The button says exactly what will happen, with numbers: “Move 6, text 6 customers and block Friday”."],
         watch="Don’t ask for approval on small actions that are easy to undo. If every step needs a click, people stop reading and just click."),
    dict(id="progress", name="Keep people informed on long tasks",
         problem="A task that takes minutes needs to show what’s done, what’s left and what went wrong, without making people sit and watch.",
         calls=["Progress counts real items (“31 of 48 sent”), not a bar that only guesses.",
                "Problems show up as they happen, each with a fix, instead of in a report at the end.",
                "People can leave. The task keeps going in a small tray and says when it’s done."],
         watch="For anything that takes a few seconds, a simple spinner is better. A step-by-step view makes quick tasks feel slow."),
    dict(id="steer", name="Let people stop and steer",
         problem="If the assistant heads in the wrong direction, people should be able to correct it halfway, not wait and redo everything.",
         calls=["Pause is always visible while it works, and it stops after the item in progress, so nothing is left half done.",
                "A correction applies to everything still to come, and it offers to redo the ones already finished.",
                "Items done after the correction are marked, so it’s clear which ones followed it."],
         watch="Pausing should never lose work. If a step can’t be stopped safely, say so before it starts."),
    dict(id="permission", name="Ask before risky actions",
         problem="Looking something up is low risk. Sending money isn’t. The assistant should ask in proportion to what’s at stake.",
         calls=["Actions are sorted into three levels: it just does it, it drafts for review, or it asks first.",
                "The question names the exact amount and person, never “Allow this action?”.",
                "“Don’t ask again” always has a limit, and every rule it creates is listed where it can be changed or removed."],
         watch="Too many questions teach people to say yes without reading. Save them for things that cost money or can’t be undone."),
    dict(id="undo", name="Make it easy to undo",
         problem="People trust an assistant more when they can see what it did and take it back.",
         calls=["Every action goes in a plain list, newest first, written the way a person would say it.",
                "Undo sits next to each action. Things that can’t be undone, like a text already sent, say so and offer the next best thing.",
                "Undoing one action warns about the others that depend on it."],
         watch="An undo that disappears after a few seconds isn’t enough for an assistant that works while you’re away."),
    dict(id="confidence", name="Show how sure it is",
         problem="When the assistant is guessing, people need to know which results to check, without checking everything.",
         calls=["Confidence is in words, “Sure” or “Check this”, with the reason. A number like 72% means little to most people.",
                "The ones to check come first, so the review takes a minute.",
                "The sure ones can be accepted all at once, and any of them can still be opened and changed."],
         watch="If almost everything says “Check this”, the label stops meaning anything. It should only flag real doubt."),
    dict(id="sources", name="Show where answers come from",
         problem="An answer about a customer or an invoice is only useful if people can check it quickly.",
         calls=["Each fact links to the record it came from, and the record opens right next to the answer.",
                "When the records don’t have the answer, it says so and offers to add it, instead of guessing."],
         watch="A list of sources at the end that nobody opens is decoration. Put each source right next to its claim."),
    dict(id="handoff", name="Hand off to a person",
         problem="Some conversations need a person. The handoff should feel like help, not a dead end.",
         calls=["It hands off when the customer asks, when it can’t help, or when the topic needs a person, like a warranty problem.",
                "The customer sees who is taking over and when to expect a reply.",
                "The staff member gets a short summary, so the customer doesn’t have to repeat anything."],
         watch="Never hide the way to reach a person to keep people talking to the assistant. People notice, and they don’t come back."),
    dict(id="memory", name="Let people see what it remembers",
         problem="An assistant that remembers is useful, until it remembers something wrong or something private.",
         calls=["Everything it remembers is in one list, in plain words, with where it learned each thing.",
                "Each memory can be changed or deleted, and memory can be paused.",
                "Personal details mentioned in passing aren’t saved unless someone asks."],
         watch="Don’t surprise people with what it knows. If it’s about to use a memory in a way they didn’t expect, it should say where it came from."),
]
LAB_STEPS = [("I write the brief", "Who it’s for, what it has to do, and what “good” looks like, before any code."),
             ("Claude builds, I direct", "Claude, an AI model, writes most of the code. I review every round and send it back with notes."),
             ("I make the calls", "Flow, states, wording, what to cut. The decisions are listed next to each piece.")]


LAB_ROLES = [  # (part of the work, my share, Claude's share)
    ("The brief: who it’s for and what “good” looks like", "Mine", ""),
    ("Flows, states and the words on screen", "Mine", ""),
    ("The code", "I review every round", "Writes most of it"),
    ("What to cut, and when it’s ready", "Mine", ""),
]


def roles_table():
    none = '<span aria-label="No">–</span>'
    rows = "\n".join(
        f'          <tr><th scope="row">{part}</th><td class="me">{me}</td><td class="ai">{ai or none}</td></tr>'
        for part, me, ai in LAB_ROLES)
    return f"""    <section class="roles" aria-labelledby="how-ai">
      <div class="roles-head">
        <h2 id="how-ai">How I work with AI</h2>
        <p>Claude, an AI model, writes most of the code. The rest is mine, and nothing ships until I’ve reviewed it.</p>
      </div>
      <table class="roles-table">
        <thead><tr><th scope="col">Part of the work</th><th scope="col">Me</th><th scope="col">Claude</th></tr></thead>
        <tbody>
{rows}
        </tbody>
      </table>
    </section>"""


def build_lab():
    pre = "../"
    items = []
    for x in LAB:
        calls = "".join(f"<li>{c}</li>" for c in x["calls"])
        items.append(f"""        <article class="lab-item">
          <a class="lab-cover" href="{x["slug"]}/" tabindex="-1" aria-hidden="true">
            <img src="{pre}{v(f'assets/img/lab/{x["slug"]}.webp')}" alt="" loading="lazy">
          </a>
          <div class="lab-copy">
            <span class="num">Sheet {x["num"]} · 2026</span>
            <h2>{x["title"]}</h2>
            <p class="lab-line">{x["short"]}</p>
            <p class="label">Calls I made</p>
            <ul class="lab-calls">{calls}</ul>
            <div class="actions"><a class="btn" href="{x["slug"]}/">{x["cta"]} <span aria-hidden="true">→</span></a></div>
          </div>
        </article>""")
    body = "\n".join([
        header("../"),
        "  <main>",
        """    <section class="hero">
      <span class="label">Lab</span>
      <h1>Product work I design and build <em>with AI. You can try it.</em></h1>
      <p class="sub">Working prototypes. I write the brief and make the design calls. Claude, an AI model, writes most of the code, and I review everything that ships. The decisions that were mine are listed with each piece.</p>
    </section>""",
        '    <section class="lab-list" id="work">',
        *items,
        "    </section>",
        roles_table(),
        contact("Want to talk about product design and AI? Email me.", [("CV · Product", CV_UX)], pre),
        "  </main>",
    ])
    return page("Lab · Diana Lafazan", "Working product prototypes Diana Lafazan directs and builds with AI. Each one lists the design calls she made.",
                body, pre, "lab/", "share-product.jpg", css=["assets/css/lab.css"])


def build_lab_patterns():
    pre = "../../"
    x = LAB[0]
    index = "".join(f'<li><a href="#{p["id"]}"><b>{i:02d}</b>{p["name"]}</a></li>' for i, p in enumerate(PATTERNS, 1))
    sections = []
    for i, p in enumerate(PATTERNS, 1):
        calls = "".join(f'<li><span class="pin" aria-hidden="true">{k}</span><span>{c}</span></li>' for k, c in enumerate(p["calls"], 1))
        sections.append(f"""    <section class="pt" id="{p["id"]}" aria-labelledby="pt-{p["id"]}">
      <div class="pt-head">
        <span class="num">{i:02d}</span>
        <h2 id="pt-{p["id"]}">{p["name"]}</h2>
        <p>{p["problem"]}</p>
      </div>
      <div class="pt-body">
        <figure class="stage">
          <figcaption class="stage-cap"><b>Prototype</b> Shop Assistant, a made-up product</figcaption>
          <div class="app" data-pattern="{p["id"]}"><noscript><p class="app-nojs">This prototype needs JavaScript to run.</p></noscript></div>
        </figure>
        <aside class="pt-notes">
          <p class="label">Calls I made</p>
          <p class="pin-hint">The numbers match the prototype. Some show up as you use it.</p>
          <ol class="pt-calls">{calls}</ol>
          <p class="label">Watch out</p>
          <p>{p["watch"]}</p>
        </aside>
      </div>
    </section>""")
    body = f"""{header("../../")}
  <main>
    <section class="project-head">
      <a class="back" href="../">← Lab</a>
      <span class="label">Lab {x["num"]} · {x["tag"]}</span>
      <h1>{x["title"]}</h1>
      <p class="lede">{x["line"]}</p>
      <p class="decision">{x["note"]}</p>
      <div class="pt-brief">
        <div><p class="label">My brief</p><p>{x["brief"]}</p></div>
        <div><p class="label">What Claude did</p><p>{x["claude"]}</p></div>
      </div>
      <nav class="pt-index" aria-label="The nine patterns"><ol>{index}</ol></nav>
    </section>
{chr(10).join(sections)}
    <div class="project-foot">
      <a class="back" href="../">← Lab</a>
      <a class="link" href="../{LAB[1]["slug"]}/">Next: {LAB[1]["title"]} →</a>
    </div>
  </main>
<script src="{pre}{v('assets/js/lab-pins.js')}" defer></script>
<script src="{pre}{v('assets/js/lab-agent-patterns.js')}" defer></script>"""
    return page(f"{x['title']} · Lab · Diana Lafazan", "Nine working prototypes of how Diana Lafazan designs AI assistants that take actions: plans, progress, pausing, permissions, undo, confidence, sources, handoff and memory.",
                body, pre, f"lab/{x['slug']}/", "share-product.jpg", css=["assets/css/lab.css"])


def build_lab_overnight():
    pre = "../../"
    x = LAB[1]
    groups, k = [], 0
    for h, cs in OVERNIGHT_CALLS:
        items = ""
        for c in cs:
            k += 1
            items += f'<li><span class="pin" aria-hidden="true">{k}</span><span>{c}</span></li>'
        groups.append(f"""        <div><p class="label">{h}</p><ol start="{k - len(cs) + 1}">{items}</ol></div>
""")
    calls = "".join(groups)
    body = f"""{header("../../")}
  <main>
    <section class="project-head">
      <a class="back" href="../">← Lab</a>
      <span class="label">Lab {x["num"]} · {x["tag"]}</span>
      <h1>{x["title"]}</h1>
      <p class="lede">{x["line"]}</p>
      <p class="decision">{x["note"]}</p>
      <div class="pt-brief">
        <div><p class="label">My brief</p><p>{x["brief"]}</p></div>
        <div><p class="label">What Claude did</p><p>{x["claude"]}</p></div>
      </div>
    </section>
    <section class="pt" id="review" aria-labelledby="ov-review">
      <div class="pt-head">
        <span class="num">On her laptop</span>
        <h2 id="ov-review">7:02 AM. What happened overnight?</h2>
        <p>Answer the three things it held back, then read through the night. One thing it told a customer is wrong. Can you spot it?</p>
      </div>
      <figure class="stage">
        <figcaption class="stage-cap"><b>Prototype</b> Shop Assistant, a made-up product</figcaption>
        <div class="app ov-desk" data-ov="desk"><noscript><p class="app-nojs">This prototype needs JavaScript to run.</p></noscript></div>
      </figure>
    </section>
    <section class="pt" id="phone" aria-labelledby="ov-phone">
      <div class="ov-phone-row">
        <figure class="stage ov-phone-stage">
          <figcaption class="stage-cap"><b>Prototype</b> Same night, on her phone</figcaption>
          <div class="ov-device"><div class="app ov-phone" data-ov="phone"></div></div>
        </figure>
        <div class="pt-head ov-phone-copy">
          <span class="num">On her phone</span>
          <h2 id="ov-phone">She sees it before she gets to the shop</h2>
          <p>The notification gives her the one number that matters. The phone shows only what needs her, and the laptop keeps the full night. They share the same data: handle something on the phone and the review above shows it.</p>
        </div>
      </div>
    </section>
    <section class="pt" id="calls" aria-labelledby="ov-calls">
      <div class="pt-head ov-calls-head"><h2 id="ov-calls">Calls I made</h2><p class="pin-hint">The numbers match the pins in the prototypes above. Some show up as you use them.</p></div>
      <div class="ov-calls">
{calls}      </div>
      <div class="ov-watch"><p class="label">Watch out</p><p>{OVERNIGHT_WATCH}</p></div>
    </section>
    <div class="project-foot">
      <a class="back" href="../{LAB[0]["slug"]}/">← {LAB[0]["title"]}</a>
      <a class="link" href="../../digital/">See my product work →</a>
    </div>
  </main>
<script src="{pre}{v('assets/js/lab-pins.js')}" defer></script>
<script src="{pre}{v('assets/js/lab-overnight.js')}" defer></script>"""
    return page(f"{x['title']} · Lab · Diana Lafazan", "A working prototype by Diana Lafazan: how a small-business owner reviews what an AI assistant did overnight, decides what it held back and catches its mistakes.",
                body, pre, f"lab/{x['slug']}/", "share-product.jpg", css=["assets/css/lab.css"])


def build_404():
    body = f"""{header("/")}
  <main>
    <section class="hero" style="min-height: 56vh;">
      <span class="label">404</span>
      <h1>There’s no page here.</h1>
      <p class="sub">The link might be old or have a typo in it. You can still get to my work from here.</p>
      <div class="actions">
        <a class="btn" href="/">Home</a>
        <a class="link" href="/digital/">Product &amp; web work</a>
        <a class="link" href="/brand/">Brand work</a>
      </div>
    </section>
  </main>"""
    return page("Page not found · Diana Lafazan", "This page doesn’t exist, but you can get to Diana Lafazan’s work from here.", body, "/", "")


REDIRECT = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Work · Diana Lafazan</title>
<meta http-equiv="refresh" content="0; url=../#work"><link rel="canonical" href="../#work"></head>
<body><a href="../#work">Diana Lafazan · work</a></body></html>
"""


def main():
    out = {
        "index.html": build_home(),
        "brand/index.html": build_role("brand"),
        "digital/index.html": build_role("digital"),
        "work/index.html": REDIRECT,
        "404.html": build_404(),
        "services/index.html": build_services("en"),
        "servicios/index.html": build_services("es"),
        "lab/agent-patterns/index.html": build_lab_patterns(),
        "lab/overnight/index.html": build_lab_overnight(),
    }
    # The Lab index shows a screenshot of each experiment; build it once the screenshots exist.
    if all((ROOT / f"assets/img/lab/{x['slug']}.webp").exists() for x in LAB):
        out["lab/index.html"] = build_lab()
    for slug in PROJECTS:
        out[f"work/{slug}.html"] = build_project(slug)
    for path, html in out.items():
        f = ROOT / path
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(html, encoding="utf-8")
        print("wrote", path)


if __name__ == "__main__":
    main()
