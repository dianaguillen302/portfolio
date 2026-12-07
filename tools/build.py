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
        card_line="Nine vehicle brands, rebuilt around what each visitor came to do.",
        cover="card-automotor.jpg",
        eyebrow="Website · Framer build · live in production",
        h1="Nine vehicle brands, three audiences, and a site built for none of them.",
        lede="Automotor is Paraguay’s multi-brand vehicle group. Its site was a full-screen brand carousel with no menu: no route to book a service, no way to find a branch. I mapped who actually arrives (buyers, owners and authorized workshops), took two structural questions back to the client, then designed the site in Figma and built it in Framer myself.",
        decision="<strong>The decision I’d defend:</strong> navigation named by intent, not by department (“¡Quiero el mío!”, “Soy cliente”, “Talleres”), with the two logins kept separate so nobody has to identify themselves before the site can help them. I still maintain the site: it now gets 13,000 visitors a month, and the quote page is the most visited after home.",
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
        card_line="A pay-per-view campaign system, from countdown to fight night.",
        cover="card-showtime.jpg",
        eyebrow="Campaign & broadcast · Malka Media",
        h1="Spence Jr vs Crawford: selling a pay-per-view over a month, not a night.",
        lede="July 29, 2023: two unbeaten champions, one undisputed welterweight title, sold on Showtime pay-per-view. Fans had to feel the fight getting closer every week, and every live stream had to look like the same event.",
        decision="<strong>The decision I’d defend:</strong> treat it as a system, not a poster. Countdowns, fighter stats, live-stream slates and result cards in every format, with win and loss versions ready before fight night, so the only live step was dropping in a photo.",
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
        card_line="A label system that lets 22 designs cover 44 SKUs.",
        cover="card-america.jpg",
        eyebrow="Rebrand & packaging · in production",
        h1="22 coffees, 44 SKUs, one system on the shelf.",
        lede="America Coffee Co. is a U.S. coffee brand that needed a rebrand able to carry its whole line: 8 blends and 14 single origins, each sold whole bean and ground. Every bag had to read as one company, and a shopper still had to find their coffee at a glance.",
        decision="<strong>The decision I’d defend:</strong> whole bean and ground differ by a single line of text, so 22 designs cover all 44 SKUs. When the line grew to pods and 5 lb bags, the system took them with no new rules.",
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
        card_line="A 1971 agro group, presented as one family.",
        cover="card-empedril.jpg",
        eyebrow="Website · Framer build · live since February 2024",
        h1="A family agro group that read like four companies.",
        lede="Empedril has farmed the same Paraguayan land since 1971, across agriculture, livestock, real estate and finance. Four business lines and two audiences made it read like a conglomerate with no center. It needed to read as one family.",
        decision="<strong>The decision I’d defend:</strong> real photographs of the company’s own fields, no generated images, because the site’s whole argument is “this land is ours.”",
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
        card_line="Three people who work for themselves, one system, one app.",
        cover="card-ueno.jpg",
        eyebrow="App campaign · in-house team",
        h1="A gardener, a cook and a DJ, and what a bank app does for each of them.",
        lede="Once ueno, a Paraguayan digital bank, was live, the job changed: show people who work for themselves what the app does for them. As a senior designer on the in-house team, I designed the campaign’s key visuals, app screen mockups and social pieces.",
        decision="<strong>The decision I’d defend:</strong> one system for three people. Each gets a line about their own work and one thing ueno sorts out on the phone. The photo carries the person, the brand circle carries the message, and one shared offer, a pre-approved loan, ties all three into one campaign.",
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
        card_line="One weekly package, a new guest cast every episode.",
        cover="card-sas.jpg",
        eyebrow="Weekly series design · Malka Media",
        h1="A new guest cast every week, one lockup that never moves.",
        lede="The Stephen A. Smith Show is a weekly sports and culture show produced by Malka Media for YouTube and podcast. I designed the episodic graphics package across a season: thumbnails, on-screen name plates and social assets. The constraint was cadence and click-through: a new episode every week, and a thumbnail that had to earn the click in a feed.",
        decision="<strong>The decision I’d defend:</strong> twelve consecutive episodes from one master file. The purple field and the show lockup never move; the guest cutouts are rebuilt weekly. Consistency is the product; the variation is the work.",
        facts=[("Client", "The Stephen A. Smith Show, via Malka Media"), ("Year", "2023"),
               ("Role", "Senior designer, as part of Malka Media’s design team"), ("Scope", "Weekly thumbnails, podcast art, name plates")],
        live=None,
        behance="https://www.behance.net/gallery/255116809/The-Stephen-A-Smith-Show-Weekly-Series-Design",
        onair=[("onair-interview.webp", "The Stephen A. Smith Show on air: Stephen A. Smith and Jesse Palmer side by side, with the show logo and name bars"),
               ("onair-open.webp", "The Stephen A. Smith Show open on air")],
        onair_caption="On air: the interview layout and show open, designed as part of Malka Media’s design team.",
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
        card_line="A medical-records web app, reordered around the hearing date and the page behind every finding.",
        cover="card-zicron-workspace.jpg",
        eyebrow="Web app redesign · 2026",
        h1="Everything was on the case screen. Nothing said what mattered.",
        lede="Zicron Workspace is the web app where attorneys and nurse consultants review medical records, see what a case needs and check where every finding came from. I started from the existing coded app: 18 links in the side navigation for a single case, findings cited with footnotes that had no page number, and the hearing date, the one that drives the work, mid-page in light grey at 2.54:1 contrast.",
        decision="<strong>The decision I’d defend:</strong> the content barely changed; the order and the weight did. Eighteen links became eight tabs under the name, the hearing became a countdown in the header, and every finding got a page chip that opens its source with the cited line marked. Checking a finding is now one click.",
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
        card_line="Four visual styles and three prices for one service, rebuilt into one clear site.",
        cover="card-zicron-website.jpg",
        eyebrow="Website redesign · 2026",
        h1="One service, four visual styles and three different prices.",
        lede="Zicron turns medical records into chronologies for legal teams, with every finding tied to its page. Its marketing site didn’t say so clearly. I audited 25 public pages and logged 54 findings, 20 of them high severity. The site used four visual styles, had about 25 routes with only 7 reachable from home, and showed the same package at a different price on three pages.",
        decision="<strong>The decision I’d defend:</strong> show the real product on the home page. Right under a one-sentence hero sits the actual case screen, so a buyer sees what they get before reading about it. Behind it, a sitemap built around what people buy, and one pricing page that every service page matches.",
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
        card_line="A phone companion for the few things nurse consultants check between meetings.",
        cover="card-zicron-ios.jpg",
        eyebrow="iOS app concept · 2026",
        h1="The review happens at a desk. The phone only needs four jobs.",
        lede="Nurse consultants do the real review at a desk, with the full record open. Between meetings they check the same few things on a phone. The coded web app already worked at 390px, but in desk order: actions and tabs before the case, and the source page a long scroll away from the finding it proves. So I asked what a phone should do on its own, and left the rest to the desk.",
        decision="<strong>The decision I’d defend:</strong> four jobs and nothing else up front: see what’s due, know where a case stands, check one finding against its page, and know what’s missing before a hearing. A finding’s page opens in a sheet over the case, with Looks right and Flag at thumb height. On a foldable, the sheet becomes a pane beside the case.",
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
    ),
}


# Card titles where the short name differs from the project title.
CARD_TITLE = {"showtime": "Spence Jr vs Crawford", "ueno": "ueno · Llegó ueno", "zicron-ios": "Zicron iOS app"}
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
    "zicron-ios": "The Zicron iOS app concept in a hand, on the Today screen",
}

# The first project in a chapter runs full width (WIDE): the strongest piece leads.
WIDE = {"zicron-workspace"}
PRODUCT_HOME = ["zicron-workspace", "automotor", "empedril"]
PRODUCT = ["zicron-workspace", "automotor", "empedril", "zicron-website", "zicron-ios"]
BRAND = ["showtime", "america-coffee", "stephen-a-smith", "ueno"]


# ── Shared pieces ───────────────────────────────────────────────────────────
SITE = "https://dianalafazan.com/"
STATUS = '<span class="status"><i aria-hidden="true"></i>Available for full-time roles · Austin, TX <small class="reloc">· Open to relocating to Colorado</small></span>'


def page(title, description, body, pre, path, image="share-product.jpg", lang="en"):
    """path: the page's address under SITE; image: the link-preview picture in assets/img."""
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
  <link rel="stylesheet" href="{pre}{v('assets/css/site.css')}">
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
      <nav aria-label="Main"><a href="{home}#work">Work</a><a href="{home}#about">About</a><a href="{home}#contact">Contact</a></nav>
      <button class="theme" type="button" aria-label="Switch to dark mode">{THEME_ICONS}</button>
    </div>
  </header>"""


def card(slug, pre, lazy=True):
    p = PROJECTS[slug]
    title = CARD_TITLE.get(slug, p["title"])
    load = ' loading="lazy"' if lazy else ""
    cls = "work wide" if slug in WIDE else "work"
    return f"""          <a class="{cls}" href="{pre}work/{slug}.html">
            <div class="img"><img src="{pre}{v(f'assets/img/covers/{slug}.webp')}" alt="{COVER_ALT[slug]}"{load}></div>
            <div class="row"><h3>{title}</h3><span>{p["card_tag"]}</span></div>
            <p>{p["card_line"]} <span class="go" aria-hidden="true">→</span></p>
          </a>"""


def group(kind, num, title, intro, slugs, pre, path="", lazy=True):
    cards = "\n".join(card(s, pre, lazy) for s in slugs)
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
    "I started in packaging and 3D, ran brand systems and national campaigns at agencies in Asunción, spent two years as senior designer at ueno Bank, then designed broadcast in California at Malka Media. Now I design and ship digital products end to end.",
    "That path wasn’t a detour: it’s why I work inside real constraints, hold a whole system in view, and make things land fast. In English and Spanish.",
]
EDU = ("Master’s in Art Direction, Barcelona H. School of Design, 2021<br>"
       "Industrial Design, Graphic Design specialization, National University of Asunción, 2020<br>"
       "Google UX Design Certificate, 2025 – in progress")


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
NUMS_HOME = [("4 sites shipped", "Designed, built and maintained for one client group since 2024"),
             ("13,000", "Visitors a month on Automotor; the quote page is the most visited after home"),
             ("9+ years", "Product, brand, campaign and broadcast design, professionally since 2017"),
             ("2 continents", "Designing for audiences in South America and the United States")]
NUMS_DIGITAL = [("4 sites shipped", "Designed, built and maintained for one client group since 2024"),
                ("13,000", "Visitors a month on Automotor; the quote page is the most visited after home"),
                ("21 pages", "From one branch template, across four cities"),
                ("9 brands", "Behind one navigation, organized by what visitors came to do")]
NUMS_BRAND = [("44 SKUs", "From 22 label designs, one system, all in production"),
              ("7 accounts", "At once, as part of Malka Media’s design team"),
              ("9+ years", "Brand, campaign and broadcast design, professionally since 2017"),
              ("2 continents", "Designing for audiences in South America and the United States")]

HOW_DIGITAL = [("Ask who arrives", "Every project starts by mapping who lands here and what they came to do."),
               ("Send the hard questions back", "Structural questions go to the client before any screen exists, because the answers change the navigation."),
               ("Own it to production", "I build and launch what I design, so I’m accountable for how it works in the world, not just in the file.")]
HOW_BRAND = [("Read the brand first", "I work from what the brand has already published, and put the invention into structure and pacing."),
             ("Design the system, then the piece", "Templates and rules do the repetitive work, so the craft goes where it shows."),
             ("Own it to production", "Production files, broadcast templates ready before air, walls measured on site. Accountable for how it looks in the world.")]

PRODUCT_INTRO = "Web apps and sites people use to get something done. Researched and designed by me; the client sites, built and shipped by me too."
BRAND_INTRO = "Identity, packaging and broadcast systems that hold up at volume, on the shelf, on screen and on air."


# ── Pages ───────────────────────────────────────────────────────────────────
def build_home():
    # Product leads (Diana's main target); brand follows as its own chapter.
    # Each chapter ends with a path for that kind of role.
    work = "\n".join([
        '    <section id="work">',
        group("product", "01", "Product &amp; web", PRODUCT_INTRO, PRODUCT_HOME, "",
              path_row("Hiring for a product role?", [("All product work →", "digital/", False), ("Product CV ↓", CV_UX, False)]), lazy=False),
        group("brand", "02", "Brand &amp; campaign", BRAND_INTRO, BRAND, "",
              path_row("Hiring for a brand role?", [("All brand work →", "brand/", False), ("Brand CV ↓", CV_BRAND, False)])),
        "    </section>",
    ])
    body = "\n".join([
        header("./"),
        "  <main>",
        hero("I design products around what people came to do, <em>and ship them myself.</em>",
             "Product designer. Research, structure and interface, then I build it and put it live, with a background in brand and campaign design.",
             CV_UX, ""),
        work,
        proof(NUMS_HOME),
        how(HOW_DIGITAL),
        about("A brand designer’s eye, now pointed at products.", ""),
        contact("Have a product or a brand to get right?", [("CV · Product", CV_UX), ("CV · Brand", CV_BRAND)], ""),
        "  </main>",
    ])
    return page("Diana Lafazan — Product Designer",
                "Diana Lafazan is a product designer in Austin, TX who takes products from the first research question to a live site, backed by 9+ years of brand and campaign design.",
                body, "", "")


def build_role(kind):
    # Each role page stands on its own: one chapter, its own numbers, CV and contact line.
    pre = "../"
    if kind == "brand":
        h = hero("Brands that hold together <em>on the shelf, on screen and on the street.</em>",
                 "Identity, packaging, campaign and broadcast design in the U.S. and Latin America. I do my best work inside a brand, at volume: a pay-per-view campaign in every format, a weekly show with a new guest cast every episode, a 44&#8209;SKU coffee line.",
                 CV_BRAND, pre)
        g = group("brand", "", "Brand &amp; campaign", BRAND_INTRO, BRAND, pre, lazy=False,
                  path=path_row("Want the whole picture?", [("Brand CV ↓", CV_BRAND, False), ("More on Behance ↗", BEHANCE, True)]))
        rest = [proof(NUMS_BRAND), how(HOW_BRAND), about("Inside brands, from the shelf to live TV.", pre),
                contact("Hiring a designer who keeps the brand right at volume?", [("Download CV", CV_BRAND)], pre)]
        path, image = "brand/", "share-brand.jpg"
        title, desc = "Diana Lafazan — Brand &amp; Graphic Designer", "Brand, packaging, campaign and broadcast design by Diana Lafazan: Showtime, ueno Bank, America Coffee, The Stephen A. Smith Show."
    else:
        h = hero("I design products around what people came to do, <em>and ship them myself.</em>",
                 "From the first question (who arrives, and why) to a site people actually use, without handing it off. Four live sites for one client group since 2024, on top of 9+ years of brand and campaign design.",
                 CV_UX, pre)
        also = ('Also for the same group: <a class="out" href="https://carmotor.com.py" target="_blank" rel="noopener">Carmotor ↗</a> '
                "heavy machinery and trucks, with quote and service-booking routes.")
        g = group("product", "", "Product &amp; web", PRODUCT_INTRO, PRODUCT, pre, lazy=False,
                  path=f'\n        <div class="path"><span>{also}</span><a href="{pre}{CV_UX}" download>Product CV ↓</a></div>')
        rest = [proof(NUMS_DIGITAL), how(HOW_DIGITAL), about("A brand designer’s eye, now pointed at products.", pre),
                contact("Hiring a product designer who ships?", [("Download CV", CV_UX)], pre)]
        path, image = "digital/", "share-product.jpg"
        title, desc = "Diana Lafazan — Product Designer", "Product and web design by Diana Lafazan: the Zicron medical-records web app, and the Automotor and Empedril sites she designed and built."
    body = "\n".join([header("./"), "  <main>", h, '    <section id="work">', g, "    </section>", *rest, "  </main>"])
    return page(title, desc, body, pre, path, image)


# ── Freelance services (/services in English, /servicios in Spanish) ─────────
# Diana (2026-12-06): nothing on the recruiter pages links here. She shares these
# links directly with business owners. Prices, timelines and the deposit were
# approved by her on 2026-12-06. Proof uses real client sites only (not Zicron).
SERVICES = {
    "en": dict(
        path="services/", other=("Español", "../servicios/"),
        title="Websites for businesses — Diana Lafazan",
        desc="Websites for small and growing businesses, designed and built by Diana Lafazan in Austin, TX, in English and Spanish.",
        nav=("Packages", "Work", "Contact"),
        status="Taking on website projects · Austin, TX &amp; remote",
        h1="A website your customers can actually use, <em>designed and built by one person.</em>",
        sub="Most small-business sites look fine and still lose the customer: no clear way to call, book or find you. I start with what your customers come to do, design around that, and build the site myself. No agency hand-off, one person answers for all of it. In English, Spanish, or both.",
        btns=("See packages", "Email me"),
        pk_head=("Packages", "Fixed price, agreed in writing before any work starts."),
        packages=[
            dict(name="Page refresh", price="from $900", time="About 1 week",
                 line="One page that matters, usually the home or booking page, redesigned and rebuilt.",
                 items=["A short review of your current site", "One page redesigned, desktop and phone", "Built and live on your site",
                        "One round of changes"],
                 fit="For a site that works but doesn’t bring in calls."),
            dict(name="Launch site", price="from $1,800", time="2–3 weeks", featured=True,
                 line="A complete 3–5 page site, written around what your customers need to find.",
                 items=["Page plan built around your customers", "Design for desktop and phone", "Built in Framer and put live",
                        "Contact, booking or quote form", "Basic Google setup so you can be found", "Two rounds of changes",
                        "A short video on how to edit it yourself"],
                 fit="For a business with no site, or one you’re embarrassed to share."),
            dict(name="Brand + site", price="from $3,800", time="4–6 weeks",
                 line="A logo and look that fit the business, then the site built on them.",
                 items=["Logo and simple brand system", "Colors, type and a one-page guide", "Social and print starter files",
                        "Everything in the Launch site"],
                 fit="For a new business, or one that has outgrown its look."),
        ],
        care="<strong>Care plan, $150 a month.</strong> I keep the site updated, make small changes when you need them and fix anything that breaks. I still maintain the Automotor site I built in 2025.",
        work_head=("Sites I’ve designed and built", "Live sites for real clients, designed, built and still maintained by me."),
        how_steps=[("A short call", "Twenty minutes, free. You tell me about the business and your customers; I tell you honestly whether I’m the right fit."),
                   ("A fixed quote", "One price and one date, in writing, before any work starts. Half to start, half at launch."),
                   ("Designed, built, live", "You see the design before I build it. When it’s live, the site and the accounts are yours, not mine.")],
        hire_h2="Tell me about your business.",
        meta="Send me your current site, or just what you do. I reply the same day, in English or Spanish. Austin, TX · 9+ years in design · built in Framer, editable by you.",
        subject="Website%20project",
    ),
    "es": dict(
        path="servicios/", other=("English", "../services/"),
        title="Sitios web para negocios — Diana Lafazan",
        desc="Sitios web para negocios, diseñados y construidos por Diana Lafazan en Austin, TX, en español e inglés.",
        nav=("Paquetes", "Trabajos", "Contacto"),
        status="Tomando proyectos web · Austin, TX y remoto",
        h1="Un sitio web que tus clientes realmente pueden usar, <em>diseñado y construido por una sola persona.</em>",
        sub="Muchos sitios de negocios se ven bien y aun así pierden al cliente: no hay forma clara de llamar, reservar o encontrarte. Empiezo por lo que tus clientes vienen a hacer, diseño alrededor de eso y construyo el sitio yo misma, sin pasarlo de mano en mano. En español, en inglés o en los dos.",
        btns=("Ver paquetes", "Escríbeme"),
        pk_head=("Paquetes", "Precio fijo, acordado por escrito antes de empezar."),
        packages=[
            dict(name="Renovar una página", price="desde $900", time="Alrededor de 1 semana",
                 line="La página que más importa, normalmente el inicio o la de reservas, rediseñada y reconstruida.",
                 items=["Una revisión corta de tu sitio actual", "Una página rediseñada, en computadora y celular", "Construida y publicada en tu sitio",
                        "Una ronda de cambios"],
                 fit="Para un sitio que funciona pero no trae llamadas."),
            dict(name="Sitio completo", price="desde $1,800", time="2–3 semanas", featured=True,
                 line="Un sitio de 3 a 5 páginas, escrito alrededor de lo que tus clientes necesitan encontrar.",
                 items=["Plan de páginas pensado en tus clientes", "Diseño para computadora y celular", "Construido en Framer y publicado",
                        "Formulario de contacto, reserva o cotización", "Configuración básica de Google para que te encuentren", "Dos rondas de cambios",
                        "Un video corto para que lo edites tú"],
                 fit="Para un negocio sin sitio, o con uno que no te animas a compartir."),
            dict(name="Marca + sitio", price="desde $3,800", time="4–6 semanas",
                 line="Un logo y una imagen a la medida del negocio, y el sitio construido sobre ellos.",
                 items=["Logo y sistema de marca simple", "Colores, tipografía y una guía de una página", "Archivos base para redes e impresión",
                        "Todo lo del Sitio completo"],
                 fit="Para un negocio nuevo, o uno que ya superó su imagen."),
        ],
        care="<strong>Plan de mantenimiento, $150 al mes.</strong> Mantengo el sitio al día, hago cambios pequeños cuando los necesites y arreglo lo que falle. Sigo manteniendo el sitio de Automotor que construí en 2025.",
        work_head=("Sitios que diseñé y construí", "Sitios publicados para clientes reales, diseñados, construidos y mantenidos por mí."),
        how_steps=[("Una llamada corta", "Veinte minutos, gratis. Me cuentas del negocio y de tus clientes; te digo con honestidad si soy la persona indicada."),
                   ("Un precio fijo", "Un precio y una fecha, por escrito, antes de empezar. La mitad al inicio, la mitad al publicar."),
                   ("Diseñado, construido, publicado", "Ves el diseño antes de que lo construya. Cuando está publicado, el sitio y las cuentas son tuyos, no míos.")],
        hire_h2="Cuéntame de tu negocio.",
        meta="Mándame tu sitio actual, o simplemente a qué te dedicas. Respondo el mismo día, en español o en inglés. Austin, TX · más de 9 años en diseño · hecho en Framer, editable por ti.",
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
{group("product", "", s["work_head"][0], s["work_head"][1], ["automotor", "empedril"], pre)}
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
        figs.append(f'      <img src="{pre}{v(f"assets/img/projects/{slug}/{i:02d}.webp")}" alt="{alt}" loading="{"eager" if i == 1 else "lazy"}">')
        if i == 1 and "onair" in p:
            imgs = "".join(f'<img src="{pre}{v(f"assets/img/projects/{slug}/{f}")}" alt="{alt}" loading="lazy">' for f, alt in p["onair"])
            figs.append(f'      <figure class="onair">{imgs}<figcaption>{p["onair_caption"]}</figcaption></figure>')
    slides = "\n".join(figs)

    body = f"""{header("../")}
  <main>
    <section class="project-head">
      <a class="back" href="../#work" data-back>← Back</a>
      <span class="label">{p["eyebrow"]}</span>
      <h1>{p["h1"]}</h1>
      <p class="lede">{p["lede"]}</p>
      <p class="decision">{p["decision"]}</p>
      <div class="facts">
{facts}
      </div>
      <div class="actions">
        {btns}
      </div>
    </section>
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
    return page(f"{p['title']} — Diana Lafazan", p["card_line"], body, pre, f"work/{slug}.html", p["cover"])


def build_404():
    body = f"""{header("/")}
  <main>
    <section class="hero" style="min-height: 56vh;">
      <span class="label">404</span>
      <h1>This page doesn’t exist.</h1>
      <p class="sub">The link may be old or mistyped. Here’s where to find the work:</p>
      <div class="actions">
        <a class="btn" href="/">Home</a>
        <a class="link" href="/digital/">Product &amp; web work</a>
        <a class="link" href="/brand/">Brand work</a>
      </div>
    </section>
  </main>"""
    return page("Page not found — Diana Lafazan", "This page doesn’t exist. See Diana Lafazan’s work instead.", body, "/", "")


REDIRECT = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Work — Diana Lafazan</title>
<meta http-equiv="refresh" content="0; url=../#work"><link rel="canonical" href="../#work"></head>
<body><a href="../#work">Diana Lafazan — work</a></body></html>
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
    }
    for slug in PROJECTS:
        out[f"work/{slug}.html"] = build_project(slug)
    for path, html in out.items():
        f = ROOT / path
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(html, encoding="utf-8")
        print("wrote", path)


if __name__ == "__main__":
    main()
