"""Build nature-sound-recording-borneo.html from beta-squad.html's frame (head links, nav, footer).
Words from Ande's Borneo proposal (11 Dec 2026), with the client side taken out.
Usage: python3 build_page.py <repo>"""
import json, sys

repo = sys.argv[1]
src = open(f"{repo}/beta-squad.html", encoding="utf-8").read()

URL = "https://schurrsound.com/nature-sound-recording-borneo"
TITLE = "Nature Sound Recording in Borneo&#39;s Rainforest | Schurr Sound"
OGT = "Recording the orangutan&#39;s jungle"
DESC = ("Field recording in Danum Valley, Borneo, for composers, sound libraries and games: "
        "orangutans, gibbons, hornbills, frogs, rain and rivers, in 32-bit float.")
OGD = "Field recording in Borneo&#39;s primary rainforest, for composers, sound libraries and games."
IMG = "https://schurrsound.com/og/nature-sound-recording-borneo.jpg"
HERO_ALT = ("An ambisonic microphone in a fur windshield on a stand, alone in the middle of a blue "
            "footbridge over a rocky rainforest river")

FAQ = [
    ("Where can we record wild orangutans?",
     "In Danum Valley, Sabah, in Malaysian Borneo, where wild orangutans live in primary rainforest. "
     "We stay at the Borneo Rainforest Lodge, about two hours by road from Lahad Datu."),
    ("When do orangutans and gibbons call?",
     "At dawn. Gibbons sing, and orangutans call around 6 to 6:30am, while all is still. "
     "We are in place before first light."),
    ("What do you deliver?",
     "WAV files in 32-bit float, up to 192 kHz, in stereo and ambisonic. Every file on a drive, "
     "with named selects and a log on the day, or the day after."),
    ("Can you record above 20 kHz?",
     "Yes: Sennheiser microphones to 50 kHz, recorded at 192 kHz. The extra top end matters in post: slow a call down or drop it an octave, and it stays crisp instead of going dull. That is how insects, frogs and birds become creature voices and new textures."),
    ("How many days do we need?",
     "Three nights at the lodge gives us three dawns and three nights, so if rain takes one session, "
     "we have others."),
    ("What is included?",
     "My fee and all my recording kit, my flights, room and meals, and our private guide from the lodge. "
     "All in, one invoice."),
    ("Do you only record in Borneo?",
     "No. I record ambiences and sound effects across Southeast Asia."),
]

def plain(s):
    return (s.replace("&rsquo;", "’").replace("&#39;", "'").replace("&amp;", "&"))

ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "WebPage", "@id": URL + "#webpage", "url": URL,
     "name": "Nature sound recording in Borneo's rainforest", "description": plain(DESC),
     "inLanguage": "en", "primaryImageOfPage": IMG, "author": {"@id": "https://schurrsound.com/#ande"}},
    {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://schurrsound.com/"},
        {"@type": "ListItem", "position": 2, "name": "Nature sound recording in Borneo", "item": URL}]},
    {"@type": "Service", "@id": URL + "#service",
     "name": "Nature sound recording in Borneo",
     "serviceType": "Field recording",
     "description": "Field recording in Borneo's primary rainforest at Danum Valley, Sabah, for composers, "
                    "sound libraries and game audio: orangutans, gibbons, hornbills, frogs, rain and rivers, "
                    "in stereo and ambisonic, 32-bit float.",
     "provider": {"@id": "https://schurrsound.com/#ande"},
     "areaServed": [{"@type": "Place", "name": "Danum Valley, Sabah, Malaysia"},
                    {"@type": "Place", "name": "Borneo"},
                    {"@type": "Place", "name": "Southeast Asia"}],
     "audience": {"@type": "Audience",
                  "audienceType": "Composers, sound designers, sound effects libraries and game audio teams"},
     "image": IMG, "url": URL},
    {"@type": "FAQPage", "@id": URL + "#faq", "mainEntity": [
        {"@type": "Question", "name": plain(q),
         "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]}]}

head = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="{OGT}">
<meta property="og:description" content="{OGD}">
<meta property="og:image" content="{IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{HERO_ALT}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{OGT}">
<meta name="twitter:description" content="{OGD}">
<meta name="twitter:image" content="{IMG}">
<link rel="preload" as="image" href="/img/nature/rainforest-footbridge-ambisonic-mic-1400.jpg" imagesrcset="/img/nature/rainforest-footbridge-ambisonic-mic-1400.jpg 1400w, /img/nature/rainforest-footbridge-ambisonic-mic-2400.jpg 2400w" imagesizes="100vw" media="(min-width:641px)">
<link rel="preload" as="image" href="/img/nature/rainforest-footbridge-ambisonic-mic-tall-800.jpg" imagesrcset="/img/nature/rainforest-footbridge-ambisonic-mic-tall-800.jpg 800w, /img/nature/rainforest-footbridge-ambisonic-mic-tall-1200.jpg 1200w" imagesizes="100vw" media="(max-width:640px)">
'''
i = src.find('<link rel="preconnect"'); j = src.find('<script type="application/ld+json">')
head += src[i:j]
head += ('<script type="application/ld+json">\n' + json.dumps(ld, indent=2, ensure_ascii=False) +
         '\n</script>\n</head>\n<body>\n\n')

nav = src[src.find('<nav>'):src.find('</nav>') + len('</nav>')]
nav = nav.replace('<a href="/nature-sound-recording-borneo">', '<a href="/nature-sound-recording-borneo" aria-current="page">', 1)

PHASES = [
    ("dawn", "5am", "Dawn chorus", "5 to 7am",
     "Gibbons sing; orangutans call around 6 to 6:30am, while all is still."),
    ("canopy", "7am", "Canopy", "7 to 11am",
     "The canopy walkway, about 26 metres up, takes us level with the birds."),
    ("rest", "11am", "Listen back, rest", "11am to 3pm",
     "We listen back to the morning, and rest before the long evening."),
    ("water", "3pm", "Water", "3 to 6pm",
     "River, streams, rain and leaves, in long, clean takes."),
    ("dusk", "6pm", "Dusk", "Around 6pm",
     "Cicadas at 6pm."),
    ("night", "7pm", "Night", "7pm to midnight",
     "Then frogs and insects. Every evening we listen back together; bring your demo."),
    ("over", "Midnight", "Overnight", "Midnight to 5am",
     "Recorders run until morning."),
]
hours = "\n".join(
    f'        <li class="ph-{k}"><p class="when">{when}</p><h3>{nm}</h3><p class="say">{say}</p></li>'
    for (k, tm, nm, when, say) in PHASES)

HOW = [
    ("Near and far", "Shotguns close to calling perches; a parabolic dish for distant calls."),
    ("Quiet to intense", "Long takes that rise and fall, in 32-bit float."),
    ("High frequency", "Sennheiser to 50 kHz."),
    ("Stereo and ambisonic", "An ambisonic microphone as well as stereo, for games and immersive mixes."),
    ("Live", "A headphone feed each, and a listen-back every evening. Bring your demo."),
    ("Home", "Every file on a drive; named selects and a log on the day, or the day after."),
]
how = "\n".join(f'        <li><h3>{h}</h3><p>{p}</p></li>' for h, p in HOW)

PLAN = [
    ("Orangutan calls, birds and frogs",
     "Three dawns and three nights in Danum Valley, where wild orangutans call in primary rainforest."),
    ("The forest itself: wind, trees, leaves and water",
     "Long, clean takes of the river, streams, rain and leaves."),
    ("Sound that swells, from quiet to intense",
     "Long takes that rise and fall, in 32-bit float."),
    ("Composers or producers on the trip",
     "A headphone feed each, and a listen-back every evening."),
    ("Two or three days on location",
     "Three nights at the lodge: the afternoon we arrive, two full days, and the dawn we leave."),
    ("Guide, transport, rooms and meals",
     "All handled: transfers, meals and our private guide from the lodge."),
    ("A budget for the whole package",
     "One engineer, my own kit, no extra crew. All in, one invoice."),
]
plan = "\n".join(f'        <div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in PLAN)

def gfig(name, alt, cap):
    # three even thumbnails; a tap opens the whole picture in the lightbox (Ande 11 Dec 09:28)
    s = f"/img/nature/{name}"
    return (f'    <figure><img src="{s}-800.jpg" data-full="{s}-1200.jpg" '
            f'sizes="(min-width:960px) 300px, 32vw" width="800" height="1000" loading="lazy" alt="{alt}">'
            f'<figcaption>{cap}</figcaption></figure>')

gal = "\n".join([
    gfig("boom-mic-light-through-palms",
         "A boom microphone in a windshield, held up into sunlight streaming through palm fronds",
         "The boom in the light through the palms."),
    gfig("plant-mic-in-tree-bark-v2",
         "A small microphone tucked into a strip of tree bark beside its transmitter in a clear rain bag",
         "A plant mic: a DPA 6061 inside tree bark, its transmitter in a rain bag."),
    gfig("recorder-rain-cover-foggy-jungle-v3",
         "A sound bag under a clear rain cover on the floor of a foggy rainforest, crew beyond",
         "Fog in the rainforest, the recorder under its rain cover."),
])

faq = "\n".join(f'      <details class="fold"><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ)

CEDE_LINKS = '<p class="ns-thanks-links"><a href="https://www.cedeprudente.com/" rel="noopener">Website</a><a href="https://www.instagram.com/cede_prudente_borneo/" rel="noopener">Instagram</a></p>'
main = f"""<main class="ns">
  <header class="ns-hero">
    <picture>
      <source media="(max-width:640px)" srcset="/img/nature/rainforest-footbridge-ambisonic-mic-tall-800.jpg 800w, /img/nature/rainforest-footbridge-ambisonic-mic-tall-1200.jpg 1200w" sizes="100vw" width="1200" height="1500">
      <img src="/img/nature/rainforest-footbridge-ambisonic-mic-1400.jpg" srcset="/img/nature/rainforest-footbridge-ambisonic-mic-1400.jpg 1400w, /img/nature/rainforest-footbridge-ambisonic-mic-2400.jpg 2400w" sizes="100vw" width="2400" height="1000" fetchpriority="high" alt="{HERO_ALT}">
    </picture>
    <p class="ns-cap">My ambisonic mic on a rainforest footbridge.</p>
    <div class="ns-hero-in">
      <p class="ns-for">Nature sound recording in Borneo</p>
      <h1>Recording the orangutan&rsquo;s jungle.</h1>
      <p class="ns-sub">Field recording in Borneo&rsquo;s primary rainforest, for composers, sound libraries and games.</p>
    </div>
  </header>

  <section class="ns-intro">
    <div class="rd prose">
      <p class="standfirst">Borneo Rainforest Lodge, Danum Valley. For the pristine sound your music needs, Danum is the place I&rsquo;d choose.</p>
      <p>Wild orangutans in primary rainforest, far from busy roads and flight paths. It&rsquo;s safe for recorders left out all night, and transfers, meals and our guide are all handled. A small team: you, your composer and me.</p>
      <p>I&rsquo;m Ande Schurr, a production sound mixer based in Singapore. I spent four months recording in jungle and water on <a href="/lord-of-the-flies"><em>Lord of the Flies</em></a> for the BBC and Netflix, and I bring that care into the forest for music, sound libraries and games.</p>
      <p class="ns-cast">In the forest: orangutans, gibbons, rhinoceros hornbills, great argus, red leaf monkeys, cicadas and tree frogs.</p>
    </div>
  </section>

  <section class="ns-brief" aria-labelledby="ns-brief-h">
    <div class="ns-wrap">
      <h2 class="ns-h2" id="ns-brief-h">What you need, how I do it.</h2>
      <dl class="ns-plan">
{plan}
      </dl>
    </div>
  </section>

  <section class="ns-dayband" aria-labelledby="ns-day-h">
    <div class="ns-wrap">
      <h2 class="ns-h2" id="ns-day-h">Three dawns and three nights.</h2>
      <p class="ns-lede">The trip follows the forest&rsquo;s day, and this is what we record at each hour. Three dawns and three nights, so if rain takes one session, we have others.</p>
      <ol class="ns-hours">
{hours}
      </ol>
    </div>
  </section>

  <section class="ns-how" aria-labelledby="ns-how-h">
    <div class="ns-wrap">
      <h2 class="ns-h2" id="ns-how-h">How I record.</h2>
      <ul class="ns-grid">
{how}
      </ul>
    </div>
  </section>

  <section class="ns-listen" aria-labelledby="ns-listen-h">
    <div class="rd prose">
      <h2 class="ns-h2" id="ns-listen-h">Listen.</h2>
      <p>Three recordings from the Langkawi rainforest and mangroves, made on <em>Lord of the Flies</em>. Best with headphones.</p>
      <figure class="listen">
        <figcaption><strong>The dawn chorus.</strong> A bird call at first light, recorded in ambisonics in the rainforest. The director played it on set, just before a take.</figcaption>
        <audio controls preload="none" src="/audio/lotf-bird-call-simon-cue.mp3"></audio>
      </figure>
      <figure class="listen">
        <figcaption><strong>Dedap Cave, overnight.</strong> The hollow echo of the cave, the sea roaring faintly through one entrance, and the laughing birds that sheltered inside.</figcaption>
        <audio controls preload="none" src="/audio/lotf-dedap-cave-overnight-v2.mp3"></audio>
      </figure>
      <figure class="listen">
        <figcaption><strong>Rain on the mangroves, overnight.</strong> After a storm the trees stay loaded with water for hours, and the drops keep falling into wet mud long after the rain has stopped.</figcaption>
        <audio controls preload="none" src="/audio/lotf-rain-on-mangroves-overnight-v2.mp3"></audio>
      </figure>
    </div>
  </section>

  <section class="ns-pack" aria-labelledby="ns-pack-h">
    <div class="ns-wrap">
      <h2 class="ns-h2" id="ns-pack-h">All in, one invoice.</h2>
      <ul class="ns-in">
        <li>My fee and all my recording kit<span>Included</span></li>
        <li>My flights, room and meals<span>Included</span></li>
        <li>Our private guide from the lodge<span>Included</span></li>
      </ul>
    </div>
  </section>

  <section class="ns-proof" aria-labelledby="ns-proof-h">
    <div class="rd prose">
      <h2 class="ns-h2" id="ns-proof-h">Four months of jungle and water.</h2>
      <p>On <a href="/lord-of-the-flies"><em>Lord of the Flies</em></a> (BBC, Netflix), Emmy-nominated for its sound mixing, we recorded through rainforest, rivers, caves and surf for almost four months. <a href="/notes/dialogue-beside-a-waterfall">Hear the waterfall scene</a>, or see <a href="/difficult-locations#jungle">how we worked in the jungle</a>.</p>
      <p>Not only Borneo: I record ambiences and sound effects across Southeast Asia. Tell me what you need.</p>
    </div>
    <div class="ns-gal">
{gal}
    </div>
  </section>

  <section class="ns-thanks" aria-labelledby="ns-thanks-h">
    <div class="ns-wrap">
      <div class="ns-thanks-box">
        <h2 id="ns-thanks-h">With thanks.</h2>
        <p class="ns-thanks-lead">Two generous people showed me this forest. For a bigger project in Borneo, they are who I would call.</p>
        <div class="ns-thanks-two">
          <div>
            <h3>Cede Prudente</h3>
            <p class="ns-thanks-role">Wildlife photographer and producer, Sabah</p>
            <p>Cede has photographed Borneo&rsquo;s wildlife for more than thirty years. He pointed me to Danum Valley and put me in touch with the lodge. For wildlife photography, or for producing and fixing a shoot in Sabah, call Cede.</p>
            {CEDE_LINKS}
          </div>
          <div>
            <h3>Brad Dillon ACS</h3>
            <p class="ns-thanks-role">Director of photography, Most Wanted Pictures</p>
            <p>Brad, a good friend and a cinematographer I work with, introduced me to Cede. For cinematography on a larger nature project, Brad is the one to call.</p>
            <p class="ns-thanks-links"><a href="https://mostwantedpix.tv" rel="noopener">Most Wanted Pictures</a><a href="https://www.linkedin.com/in/braddillonacs/" rel="noopener">LinkedIn</a></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="ns-faq" aria-labelledby="ns-faq-h">
    <div class="rd prose">
      <h2 class="ns-h2" id="ns-faq-h">Questions.</h2>
{faq}
    </div>
  </section>
</main>
"""

tail = src[src.find('<section class="hx-ask"'):]
old_h = '<h2>Let&rsquo;s tick sound off your list.</h2>'
old_p = '<p class="hx-lead">Send me the dates and the location, and let&rsquo;s talk, as much or as little as you like.</p>'
assert old_h in tail and old_p in tail
tail = tail.replace(old_h, '<h2>Let&rsquo;s record the jungle.</h2>', 1)
tail = tail.replace(old_p, '<p class="hx-lead">Tell me what you need to capture, and when. I&rsquo;ll plan the trip around the forest&rsquo;s day.</p>', 1)
mail_old = 'mailto:ande@schurrsound.com?subject=Availability%20check&amp;body=Production%3A%20%0ADates%3A%20%0ALocation%3A%20%0AHow%20many%20people%20speak%20on%20camera%3A%20%0A'
assert mail_old in tail
tail = tail.replace(mail_old, 'mailto:ande@schurrsound.com?subject=Recording%20in%20Borneo&amp;body=What%20we%20need%20to%20record%3A%20%0AWhen%3A%20%0AWho%20travels%3A%20%0A', 1)

out = head + nav + "\n\n" + main + "\n" + tail
open(f"{repo}/nature-sound-recording-borneo.html", "w", encoding="utf-8").write(out)
print(len(out), "chars; title", len(plain(TITLE)), "desc", len(plain(DESC)))
