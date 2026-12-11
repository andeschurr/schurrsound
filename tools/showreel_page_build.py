"""Build showreel.html: the reel's own watch page, so Google lists the video (11 Dec 2026).
Frame (head links, nav, contact and footer) from drama-sound-mixer.html; the player block is
copied from the home page so every instance stays the same.
Usage: python3 tools/showreel_page_build.py <repo>"""
import json, re, sys

repo = sys.argv[1]
src = open(f"{repo}/drama-sound-mixer.html", encoding="utf-8").read()
home = open(f"{repo}/index.html", encoding="utf-8").read()

URL = "https://schurrsound.com/showreel"
TITLE = "Showreel: Ande Schurr, Production Sound Mixer | Schurr Sound"
DESC = ("Ande Schurr&#39;s sound showreel: Lord of the Flies (BBC, Netflix), Emmy-nominated "
        "for sound mixing, and Monkey Man (Universal), recorded on location.")
OGD = "Lord of the Flies (BBC, Netflix) and Monkey Man (Universal), recorded on location. Best with headphones."
IMG = "https://schurrsound.com/og/showreel.jpg"
MP4 = "https://schurrsound.com/media/showreel/v1/showreel-540.mp4"

CH = [(0, 9.8, "Dawn chorus"), (9.8, 29.8, "Piggy and the conch"), (29.8, 44.8, "Running through the island"),
      (44.8, 79.2, "Jack punches Piggy"), (79.2, 93.4, "The waterfall scene"),
      (93.4, 110.7, "Boys chanting and drumming"), (110.7, 134.3, "Indian drumming and dialogue"),
      (134.3, 175, "From loud fight to intimate whisper")]

def plain(s):
    return s.replace("&#39;", "'").replace("&rsquo;", "’")

video = {"@type": "VideoObject", "@id": URL + "#video",
         "name": "Ande Schurr, production sound showreel",
         "description": "Production sound recorded on location by Ande Schurr: Lord of the Flies (BBC, Netflix), "
                        "Emmy-nominated for Outstanding Sound Mixing, and Monkey Man (Universal Pictures).",
         "thumbnailUrl": ["https://schurrsound.com/img/showreel/sr-jack-1600.jpg", IMG],
         "uploadDate": "2026-06-01T00:00:00+08:00", "duration": "PT2M55S",
         "contentUrl": MP4, "url": URL, "inLanguage": "en",
         "creator": {"@id": "https://schurrsound.com/#ande"},
         "hasPart": [{"@type": "Clip", "name": n, "startOffset": round(a), "endOffset": round(b),
                      "url": f"{URL}?t={round(a)}"} for a, b, n in CH]}
ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "WebPage", "@id": URL + "#webpage", "url": URL, "name": "Showreel: Ande Schurr, production sound mixer",
     "description": plain(DESC), "inLanguage": "en", "primaryImageOfPage": IMG,
     "mainEntity": {"@id": URL + "#video"}, "author": {"@id": "https://schurrsound.com/#ande"}},
    {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://schurrsound.com/"},
        {"@type": "ListItem", "position": 2, "name": "Showreel", "item": URL}]},
    video]}

head = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="video.other">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="Ande Schurr, production sound showreel">
<meta property="og:description" content="{OGD}">
<meta property="og:image" content="{IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:video" content="{MP4}">
<meta property="og:video:type" content="video/mp4">
<meta property="og:video:width" content="960">
<meta property="og:video:height" content="540">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Ande Schurr, production sound showreel">
<meta name="twitter:description" content="{OGD}">
<meta name="twitter:image" content="{IMG}">
'''
i = src.find('<link rel="preconnect"'); j = src.find('<script type="application/ld+json">')
head += src[i:j]
head += ('<script type="application/ld+json">\n' + json.dumps(ld, indent=2, ensure_ascii=False) +
         '\n</script>\n</head>\n<body class="hx hxp srpage">\n\n')

nav = src[src.find('<nav>'):src.find('</nav>') + len('</nav>')]
nav = nav.replace('<a href="/drama-sound-mixer" aria-current="page">', '<a href="/drama-sound-mixer">', 1)
nav = nav.replace('<li class="more"><a href="/showreel">', '<li class="more"><a href="/showreel" aria-current="page">', 1)

m = re.search(r'<figure class="hero-reel sr" id="reel" data-sr>.*?</figure>', home, re.S)
fig = m.group(0)
fig = fig.replace('<figure class="hero-reel sr" id="reel" data-sr>',
                  '<figure class="hero-reel sr" id="reel" data-sr data-sr-deeplink>', 1)
fig = fig.replace('<video playsinline preload="none" aria-label="Ande Schurr, production sound showreel"></video>',
                  '<video playsinline preload="none" aria-label="Ande Schurr, production sound showreel">'
                  '<source src="/media/showreel/v1/master.m3u8" type="application/vnd.apple.mpegurl">'
                  '<source src="/media/showreel/v1/showreel-540.mp4" type="video/mp4"></video>', 1)
fig = fig.replace('sizes="(min-width:1400px) 1210px, 92vw" width="1600" height="672" alt="" loading="lazy"',
                  'sizes="(min-width:1400px) 1210px, 92vw" width="1600" height="672" alt="" fetchpriority="high"', 1)
assert 'data-sr-deeplink' in fig and '<source' in fig

main = f"""<main>
<section class="hx-reel srp-top" aria-labelledby="srp-h">
  <div class="hx-wrap">
    <h1 id="srp-h">The showreel.</h1>
    <p class="srp-lead">Dialogue recorded on location: <em>Lord of the Flies</em> for the BBC and Netflix, and <em>Monkey Man</em> for Universal. Pick a scene, or press play from the start.</p>
    {fig}
  </div>
</section>

<section class="hx-sec srp-films" aria-labelledby="srp-films-h">
  <div class="hx-wrap">
    <h2 id="srp-films-h">The two films in the reel.</h2>
    <div class="srp-two">
      <div>
        <p class="srp-meta">BBC / Netflix, 2026. Director Marc Munden</p>
        <h3><a href="/lord-of-the-flies"><em>Lord of the Flies</em></a></h3>
        <p class="hx-p">Production sound mixer and head of department, Langkawi, Malaysia. Almost four months of jungle, sea and weather. Emmy nomination, Outstanding Sound Mixing.</p>
      </div>
      <div>
        <p class="srp-meta">Universal Pictures, 2024. Director Dev Patel</p>
        <h3><a href="/monkey-man"><em>Monkey Man</em></a></h3>
        <p class="hx-p">Production sound mixer and head of department, Batam. From tabla and a boxing bag balanced live, to a loud fight and an intimate whisper.</p>
      </div>
    </div>
    <figure class="hx-quote">
      <blockquote>&ldquo;Ande was brilliantly diligent on our adaptation of Lord of the Flies. He was meticulous with radio miking and provided a multitude of rainforest wild tracks recorded on location.&rdquo;</blockquote>
      <figcaption>Marc Munden, Director</figcaption>
    </figure>
    <p class="hx-links"><a href="/notes/dialogue-beside-a-waterfall"><span class="lt">How the waterfall scene was recorded</span><small>Dialogue metres from a waterfall</small></a><a href="/difficult-locations"><span class="lt">Difficult locations</span><small>Where the dialogue was recorded</small></a><a href="/credits"><span class="lt">Credits</span><small>Every production, with trailers</small></a></p>
  </div>
</section>
</main>
"""

tail = src[src.find('<section class="hx-ask"'):]
out = head + nav + "\n\n" + main + "\n" + tail
open(f"{repo}/showreel.html", "w", encoding="utf-8").write(out)
print(len(out), "chars; title", len(plain(TITLE)), "desc", len(plain(DESC)))
