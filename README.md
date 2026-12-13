<div align="center">

# Hi! I'm Arush

**A personal website with one thing on it: a bouquet of flowers drawn from hundreds of thousands of points of light.**

It blooms when you arrive, sways, wilts when ignored, plays its own music, changes its weather on every visit, and lets you send a bouquet to someone you care about.

![No dependencies](https://img.shields.io/badge/dependencies-none-2ea44f)
![No build step](https://img.shields.io/badge/build_step-none-2ea44f)
![WebGL](https://img.shields.io/badge/WebGL-1.0-b31b1b)
![Web Audio](https://img.shields.io/badge/music-generated_live-6f42c1)
![Size](https://img.shields.io/badge/whole_site-146_KB-0969da)

[**Live site**](https://arushgiri.xyz) · [Features](#features) · [Run it](#run-it-locally) · [How it works](#how-it-works) · [Deploy](#deploy) · [Customise](#customise)

<img src="previews/demo.gif" alt="Demo: the bouquet blooms, a flower shows its meaning, wind scatters the petals, a wrapped gift opens, and Midas mode turns everything gold" width="520">

<sub>12-second demo. There's also an <a href="previews/demo.mp4">MP4 version</a>.</sub>

</div>

---

## Contents

- [Highlights](#highlights)
- [Features](#features)
  - [The bouquet](#the-bouquet)
  - [Playing with it](#playing-with-it)
  - [Butterflies](#butterflies)
  - [Moods and weather](#moods-and-weather)
  - [Special days](#special-days)
  - [Music](#music)
  - [Send a bouquet](#send-a-bouquet)
  - [Opening a gift](#opening-a-gift)
  - [Postcards](#postcards)
  - [Link previews](#link-previews)
  - [Lite version for older devices](#lite-version-for-older-devices)
  - [Secrets](#secrets)
- [Run it locally](#run-it-locally)
- [URL parameters](#url-parameters)
- [Project structure](#project-structure)
- [Deploy](#deploy)
- [Customise](#customise)
- [How it works](#how-it-works)
- [Performance and browser support](#performance-and-browser-support)
- [Accessibility](#accessibility)
- [Privacy](#privacy)
- [Ideas for later](#ideas-for-later)
- [Credits](#credits)

## Highlights

- **16 kinds of flower, all built from maths.** Every petal is a curved surface sampled into points. There are no images, models or textures anywhere.
- **Never the same twice.** Each visit grows a new arrangement under one of eight moods, from moonlit snowfall to golden hour, with its own weather, light and soundtrack.
- **Music composed live.** A small synthesiser in the browser writes the music as it plays, and the flowers join in when you touch them.
- **Send a bouquet in a link.** Pick wishes, write a note, and the whole bouquet fits in the URL. It arrives wrapped in paper and opens when tapped.
- **It celebrates.** Fireworks at New Year, diyas at Diwali, colour at Holi, lights at Christmas.
- **One file.** HTML, CSS, WebGL shaders and Web Audio, about 146 KB, with no libraries, no framework, no build step and no server.

<img src="previews/hero.jpg" alt="The bouquet at golden hour with two butterflies resting on it" width="100%">

## Features

### The bouquet

Each flower was chosen for what it means. Hover over one on the site to see its meaning.

| Flower | Meaning | Built from |
|---|---|---|
| Peony | Prosperity, honour and good fortune | Six rings of ruffled, cupped petals around gold stamens |
| Sunflower | Good luck, warmth and loyalty | A seed disc on the golden angle, two rings of pointed petals, green bracts |
| Orchids | Luxury, refinement and abundance | A cascading spray of three blooms with sepals, petals, a three-lobed lip and buds |
| Gladiolus | Strength, integrity and success | Tall spikes of ruffled florets that shrink toward the tip, ending in buds |
| Bells of Ireland | Good luck | Spikes ringed with five-lobed green bells, each holding a tiny white flower |
| Marigold | Auspicious new beginnings | Pom-poms of about 80 frilly petals |
| Eucalyptus | Healing and protection | Sprigs of round, silvery leaves in pairs |
| Rose | Love | Tight rings of smooth petals curling inward |
| Tulip | Joy and cheerful thoughts | Six cupped petals curving inward, in red, yellow, pink or purple |
| Lavender | Calm, devotion and serenity | Bunches of thin stems topped with whorls of tiny buds |
| Carnation | Gratitude and admiration | A ball of frilly, serrated petals on a green tube |
| Lily | Purity, renewal and abundance | Six recurved, spotted petals with long stamens, in the colours of the original lily sketch this site grew from |
| Lotus | Prosperity, purity and blessings | Broad pointed petals, white at the base and pink at the tip, around a golden seed pod |
| Daisies | Friendship, innocence and cheer | Clusters of white rays around golden domes |
| Baby's breath | Everlasting love and purity | Branching twigs ending in clouds of tiny white florets |
| Gold ribbon | Wealth, holding it all together | A band, a two-loop bow and tails with slanted cuts |

**On every visit:**

- Gladiolus, sunflowers, bells of Ireland, peonies and orchids always appear.
- Up to three more flowers join by chance.
- Positions, colours and petal shapes change every time.
- The stems grow out of the ribbon first, and then each flower pops open.
- All stems cross at the ribbon like a real hand-tied bouquet, and faint threads link the whole arrangement.

![Bouquets made with the newer flowers](previews/flowers.jpg)

### Playing with it

![Hover, wind, wilting and watering](previews/interactions.jpg)

| Do this | What happens |
|---|---|
| Hover over a flower (tap on a phone) | It lights up, the rest dims, and a label shows what it means |
| Click the bouquet | A gust of wind bursts the points outward like pollen, and they drift back |
| Drag across it | Wind blows in the direction you drag |
| Move the mouse, or tilt your phone | The bouquet turns gently toward you |
| Leave it alone for 30 seconds | The flowers get thirsty: heads nod, spikes droop, colours fade, and a note asks you to water them |
| Click while they're wilted | A wash of water runs down the bouquet and they recover |
| Hover over or click the name | Its points scatter and settle back |

Clicking very fast can't break it. The wind from overlapping gusts is capped, and sound effects are rate-limited so the music never stutters.

### Butterflies

<img src="previews/butterflies.jpg" alt="Butterflies resting on the flowers" width="420" align="right">

Two or three butterflies live on the page: a monarch, a blue morpho, a lemon yellow and a cabbage white, picked at random each visit.

- They flutter about and land on flowers, slowly opening and closing their wings while they rest.
- They fly off when your cursor comes close or a gust of wind hits them.
- They won't land on wilted flowers.
- In Midas mode they turn gold too.

<br clear="right">

### Moods and weather

Each visit gets one of eight moods, which sets the sky, the weather, the light on the flowers and the music. Moods that match the visitor's local time come up more often, the same mood never shows twice in a row, and the **↻** button picks another.

![The eight moods](previews/moods.jpg)

| Mood | Sky | Weather | Music |
|---|---|---|---|
| Moonlit snowfall | Night | Snow, faint stars (November to February only) | Night |
| Firefly night | Night | Fireflies, stars | Night |
| Northern lights | Night | Aurora, stars | Dreamy |
| Soft rain | Dusk | Rain, mist | Rain |
| Misty morning | Dawn | Mist, a few pink petals | Dreamy |
| Spring breeze | Day | Pink petals, gusts that push the flowers | Bright |
| Golden hour | Dusk | Golden petals, a few fireflies | Warm |
| First light | Dawn | Pale gold petals, fading stars | Bright |

### Special days

On some days the site celebrates. The mood fits the day, the day's flowers join the bouquet, and a greeting appears when the page loads.

![Special days](previews/days.jpg)

| Day | When | What happens |
|---|---|---|
| New Year | 31 Dec and 1 Jan | Fireworks over a firefly night, plus marigolds |
| Christmas | 24 and 25 Dec | Strings of coloured fairy lights, snowfall, lilies, baby's breath and eucalyptus |
| Valentine's Day | 14 Feb | Red petals drifting at golden hour, roses and tulips |
| Diwali | The day before and the day itself | Six glowing diyas with flickering flames, fireworks, marigolds and lotus |
| Holi | The day before and the day itself | Drifting clouds of colour and pink petals. Clicking a flower throws coloured powder that stays on the petals for a few seconds |
| Your birthday | Set in the code (see [Customise](#customise)) | Fireworks at golden hour, roses and tulips |

Diwali and Holi follow the lunar calendar, so their dates are listed year by year up to 2030. Sources sometimes differ by a day, which is why each runs for two days.

### Music

The music isn't a recording. A small synthesiser in the browser composes it as it plays, so there are no audio files and nothing to license.

- **Pad:** warm, detuned waves under a filter that slowly opens and closes.
- **Bass:** a soft sine wave on the root of each chord.
- **Melody:** a bell-like voice that wanders the scale, lands on chord notes on the beat and rests between phrases, so it never repeats exactly.

Each mood has its own key and speed:

| Music | Key | Tempo | Chords |
|---|---|---|---|
| Bright | C major | 84 BPM | Cadd9, G, Am7, Fmaj7 |
| Night | D dorian | 64 BPM | Dm7, G6, B♭maj7, Am7 |
| Dreamy | F lydian | 70 BPM | Fmaj7, G/F, Em7, Am7 |
| Rain | A minor | 68 BPM | Am7, Fmaj7, Cmaj7, G6, with the sound of rain |
| Warm | E♭ major | 76 BPM | E♭maj7, Cm7, A♭maj7, B♭sus4 |

The flowers join in:

- **Hover:** a soft note.
- **Wind:** a whoosh and a few chimes.
- **Watering:** droplets.
- **Midas mode:** a rising shimmer.
- **Wilting:** muffles the whole mix until the flowers are watered.

Browsers only allow sound after a click, so music starts from the **Music** button in the top corner. The site remembers the choice for next time.

### Send a bouquet

![Sending a bouquet](previews/send.jpg)

1. Press **Send someone a bouquet**.
2. Choose what to wish them. Each wish brings its own flowers:

   | Wish | Flowers | Wish | Flowers |
   |---|---|---|---|
   | Good luck | Sunflowers, bells of Ireland | Joy | Tulips |
   | Prosperity | Peonies, orchids | Calm | Lavender |
   | Success | Gladiolus | Thanks | Carnations |
   | New beginnings | Marigolds | Peace | Lilies, baby's breath |
   | Healing | Eucalyptus | Blessings | Lotus |
   | Love | Roses | Friendship | Daisies |

3. Add their name, your name and a note of up to 160 characters if you like.
4. Press **Grow the bouquet** to see exactly what they'll see. **Rearrange** gives a new arrangement of the same flowers, and **Edit** changes the words.
5. Copy the link, or use **Share** on a phone.

Any combination of wishes makes a full bouquet. Spots without a matching flower are filled from what was picked, or with leaves.

### Opening a gift

![A gift arriving wrapped, opening, and opened](previews/gift.jpg)

1. **It arrives wrapped.** A bouquet link opens to a paper wrapping made of points, tied with a gold bow, with a tag reading "For Priya" (or whatever name was entered). The paper colour (kraft, blush, ivory or midnight) comes from the bouquet itself.
2. **It waits.** The wrapping bobs gently and gives an impatient little wiggle every few seconds.
3. **Tap to open.** The paper splits into eight panels that open like petals and crumble into dust. The stems grow, the flowers bloom, and "For Priya" reshapes itself into "Hi Priya!" with the note underneath.
4. **Music joins in.** The music starts with a shimmer, unless the visitor switched music off before.

```mermaid
sequenceDiagram
  participant S as Sender
  participant L as The link
  participant R as Receiver
  S->>S: Picks wishes, names and a note
  S->>L: Bouquet seed, wishes and words packed into the link
  L->>R: Opens bouquet.html (shows a "Someone sent you a bouquet" preview)
  R->>R: Sees the wrapped gift and taps it
  R->>R: Paper opens, the bouquet blooms, the note appears
  R-->>S: "Send one back" (names come pre-filled)
```

### Postcards

<img src="previews/postcard.jpg" alt="A postcard of a sent bouquet" width="300" align="right">

**Save postcard** turns the current bouquet into a 1080 × 1350 image, the right shape for Instagram or WhatsApp. It includes:

- the same sky as the page
- the bouquet, with any butterflies on it
- the heading written in points
- the note and the wishes
- a small maker's mark

On a phone it opens the share menu. On a computer it downloads, for example as `bouquet-for-priya.png`.

<br clear="right">

### Link previews

Links to the site show a picture and title in WhatsApp, iMessage, Instagram, X and Slack.

| The site | A sent bouquet |
|---|---|
| ![Site preview](og.png) | ![Gift preview](og-gift.png) |

Bouquet links go through a tiny page, `bouquet.html`, so they get their own preview without giving away what's inside. Visitors are sent straight on to the bouquet. The page made both preview images itself, with the same code that makes postcards.

### Lite version for older devices

![Full and lite versions](previews/lite.jpg)

On older or low-power devices the site switches to a lighter version that looks almost the same:

- 45% of the points, drawn larger
- no antialiasing, and standard resolution instead of high-DPI
- fewer connecting threads
- no film grain and no blurred glass behind buttons

It turns on straight away for devices with 2 GB of memory or less, two processor cores or fewer, or Data Saver on. On any other device, it turns on automatically if the page runs below about 30 frames per second in its first seconds, without reloading.

### Secrets

<details>
<summary>Spoilers</summary>

<br>

- **Midas mode.** Type ↑ ↑ ↓ ↓ ← → ← → B A, or **press and hold the gold ribbon** for just over a second. A gold ring fills while you hold, and phones buzz.
  - The bouquet spins and bursts, and everything turns gold: flowers, butterflies, the name and the sky.
  - Gold falls like snow and clicks make bigger bursts.
  - Do it again to turn it off.
- **The tip.** After 75 seconds on the page, a note hints at the secret: the Konami code on a computer, holding the ribbon on a phone. A second hint comes at four minutes, and the tips stop for good once Midas mode has been found.
- **View source.** The top of the HTML has a note and a small drawing of flowers.
- **The console.** Open the developer tools for a flower drawn in text and a "you found the back door" message.
- **The maker's mark.** A faint ﹏𓊝﹏ sits in the corner of the page, on postcards and in the code.

<img src="previews/hold.jpg" alt="Holding the gold ribbon" width="360"> <img src="previews/bloom-midas.jpg" alt="Bloom-in and Midas mode" width="480">

</details>

## Run it locally

There's nothing to install or build.

```bash
git clone https://github.com/404rush/bouquet.git
cd bouquet
```

Then either open `index.html` in a browser, or serve the folder (closer to the real site):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Everything works locally except link previews, which need the site to be online.

## URL parameters

Add these to the address to preview a specific state.

| Parameter | Example | What it does |
|---|---|---|
| `mood` | `?mood=rain` | Picks a mood: `snow`, `fireflies`, `aurora`, `rain`, `mist`, `breeze`, `golden`, `dawn` |
| `day` | `?day=diwali` | Previews a special day: `newyear`, `christmas`, `valentine`, `diwali`, `holi`, `birthday` |
| `sky` | `?sky=night` | Forces the sky colour: `dawn`, `day`, `dusk`, `night` |
| `snow` | `?snow=1` | Snow on (`1`) or off (`0`) |
| `seed` | `?seed=99` | Grows a specific bouquet on the main page |
| `lite` | `?lite=1` | Forces the lite version on (`1`) or off (`0`) |
| `open` | `?open=1#b=…` | Shows a sent bouquet already unwrapped |
| `#b=` | `#b=eyJ2Ijo…` | A sent bouquet (made by the Send button) |

They combine, for example `index.html?day=holi&seed=12`.

## Project structure

```
.
├── index.html        the whole site: markup, styles, flower code, shaders, music
├── bouquet.html      share page for sent bouquets (own link preview, then forwards on)
├── og.png            link preview for the site, 1200 × 630
├── og-gift.png       link preview for sent bouquets, 1200 × 630
├── previews/         screenshots and the demo for this README
└── README.md
```

Inside `index.html`, the script reads top to bottom:

1. Maths helpers and the point buffers.
2. Shape makers (`addSurf`, `arcPetal`) and one function per flower.
3. Flower meanings and the bouquet layout (`buildScene`).
4. Sky effects, gift wrap, link encoding and the name in points.
5. The music engine (`Music`).
6. WebGL setup: shaders, moods, special days, interactions, sending, postcards, butterflies, tips, and the render loop.

## Deploy

It's a static site, so any host works: GitHub Pages, Vercel, Netlify, Cloudflare Pages or a plain web server.

1. Upload `index.html`, `bouquet.html`, `og.png` and `og-gift.png` to the root of your site. The `previews` folder is only for this README.
2. Replace `arushgiri.vercel.app` with your address in both HTML files, because link previews need full URLs:
   ```bash
   sed -i 's#https://arushgiri.vercel.app#https://example.com#g' index.html bouquet.html
   ```
3. Paste the site link and a bouquet link into a chat app to check the previews. Facebook's Sharing Debugger and LinkedIn's Post Inspector can refresh old ones.

Notes:

- `bouquet.html` must sit next to `index.html`.
- "Clean URL" settings are fine, because the bouquet lives after the `#`, which survives redirects.

## Customise

| To change | Edit this in `index.html` |
|---|---|
| Celebrate your birthday | Set `const BIRTHDAY = '07-21';` (month and day) |
| Keep Diwali and Holi going after 2030 | Add dates to the `DIWALI` and `HOLI` lists as `'YYYY-MM-DD'` |
| What a flower means | The `INFO` table |
| Add or tweak a mood | The `MOODS` list: sky, weather amounts, light tint, petal colour and music |
| The music | `MODES` inside `Music`: tempo, root note, scale, density and chords |
| Which flowers appear by default | `freshBouquet()` |
| When the wilting starts | The 30 second idle check in `update()` |
| When the secret tips appear | `TIPS_AT` (in seconds) |

## How it works

### The big picture

```mermaid
flowchart LR
  subgraph JS["Built once in JavaScript"]
    A[Flower recipes] --> B[Points: position, colour, flower id]
    S[Seed] --> A
  end
  B --> G[(GPU buffers)]
  subgraph GPU["Every frame on the GPU"]
    G --> V[Vertex shader: sway, bloom, wind, wilt, highlight, gold]
    V --> C[Transparent canvas]
    K[Sky layer: stars, snow, rain, petals, fireworks, diyas, lights] --> C
    W[Gift wrap] --> C
    F[Butterflies] --> C
  end
  C --> P[Page]
  CSS[CSS sky, aurora, mist, glow, grain] --> P
  M[Music engine: Web Audio] -.-> P
```

### Flowers from curved surfaces

Every petal, leaf and bell is a surface `pos(u, v)`, where `u` runs from base to tip and `v` across the width.

1. **Sampling:** the code picks thousands of random `(u, v)` pairs and puts a point at each.
2. **Direction:** it finds which way the surface faces by stepping a tiny amount along it.
3. **Shading:** it shades each point by how much it faces a fixed light. A few random points get extra brightness, which makes the sparkle.

Most petals come from one shape-maker, `arcPetal`. A petal leaves the centre at an angle `tilt` and bends by `curl` along its length, so its midline is an arc:

```
r(u) = r0 + L · (sin(tilt + curl·u) − sin(tilt)) / curl
z(u) = z0 − L · (cos(tilt + curl·u) − cos(tilt)) / curl
```

The width follows `W · L · sin(π · u^we)^wp`, where `we` and `wp` make a petal round (peony) or pointed (sunflower). Cupping, a ruffled edge, a sideways bend and a twist are added on top. Changing those few numbers turns the same function into a peony, a rose, a tulip, a gladiolus, a carnation or a lotus.

Other parts have their own recipes:

- **Sunflower and daisy centres:** seeds on the golden angle (137.5°).
- **Stems:** quadratic Bézier curves.
- **Bells:** surfaces of revolution.
- **Eucalyptus leaves:** cupped discs.
- **Lavender and baby's breath:** small clusters of points.

### Same seed, same bouquet

All randomness comes from one small number generator, so a seed always grows the same bouquet. That's what lets a whole bouquet travel inside a link.

The layout has fixed spots:

- four large heads and three small ones
- four tall spikes at the back
- two side sprays and one cascade
- up to two extra heads and some airy fillers

The chosen wishes decide what fills each spot, and the seed shuffles the order and nudges the positions. New flowers were added in a way that keeps every older link growing exactly the same bouquet as before.

### Animation on the GPU

Once built, the points never change in JavaScript. All movement happens in the vertex shader from a few values sent each frame:

| Effect | How |
|---|---|
| Swaying | Two layers of smooth sine motion keyed to each point's position, so neighbours move together |
| Bloom-in | Stems scale up from the ribbon, then each flower scales out of its centre with a slight overshoot, timed by its id |
| Wind | Eight gust slots (position, direction, strength, start time). Points move away with a soft falloff and settle back; the total push is capped so fast clicking can't tear the bouquet apart |
| Wilting | Each flower's centre and type live in a table on the GPU. Heads nod and sag, spikes bend outward, colours brown |
| Highlight | The hovered flower's id brightens it and dims everything else |
| Midas | Every colour is remapped onto a twinkling gold scale |
| Water | A pale blue band runs down the bouquet |
| Holi powder | Each gust carries a colour that tints nearby points and fades |

The gift wrap and the butterflies have their own small shaders. The wrap panels swing open around hinges at the ribbon. The butterfly wings fold around the body by an angle sent each frame.

### Finding the flower under the cursor

Each flower has a centre and an oval size. The page projects those onto the screen with the same maths as the shader, picks the one under the cursor (preferring flowers nearer the front), and places the label above it.

### The name in points

The heading is drawn into a hidden canvas and sampled every couple of pixels. Each filled pixel becomes a particle on a spring, pushed away by the cursor. When the text changes, the new particles start where the old ones were, so the words reshape themselves.

### The music engine

```mermaid
flowchart LR
  Pad[Pad: detuned saws and a moving filter] --> Mix[Master]
  Bass[Bass: sine] --> Mix
  Mel[Melody: two-operator FM bells] --> Bus
  Bus --> Mix
  Bus --> Rev[Reverb: generated 3.4 s impulse]
  Bus --> Echo[Echo with feedback]
  Echo --> Rev --> Mix
  Rain[Rain noise] --> Mix
  Mix --> LP[Low-pass for wilting] --> Comp[Compressor] --> Out[Speakers]
```

- **Scheduling:** a scheduler books notes 0.7 seconds ahead on the audio clock, so timing stays steady when the page is busy. If the page ever stalls, it skips the missed notes instead of playing them all at once.
- **Limits:** no more than 36 sounds play at once, and effects stop at 20, so the music always has room.
- **Clean-up:** finished sounds disconnect themselves.

### Links, postcards and previews

- **Links:** a sent bouquet is a small JSON object (seed, wishes, to, from, note), encoded as URL-safe base64 after `#b=`. Opening one checks and trims every field and only ever shows the words as plain text.
- **Postcards:** the page briefly resizes the WebGL canvas, draws one frame, copies it, and puts the canvas back before the screen updates. It then paints the sky, the glow and the words around it.
- **Preview images:** `og.png` and `og-gift.png` were made by the same postcard code in a landscape layout.

## Performance and browser support

| | Full | Lite |
|---|---|---|
| Points in a bouquet | about 265,000 to 437,000 | about 120,000 to 200,000 |
| Gift wrap | about 63,000 points | about 35,000 |
| Sky effects | 3,788 points | the same |
| Butterflies | 3 of about 4,200 points | 2 of about 2,300 |
| Time to grow a bouquet | under half a second on a laptop | less |
| Whole site | about 146 KB | |

- **Browsers:** works in current Chrome, Edge, Firefox and Safari, on desktop and mobile.
- **Requirements:** WebGL 1, and the Web Audio API for music.
- **Animation:** pauses its music when the tab is hidden and skips work it doesn't need, such as the wind maths when nothing is blowing.

<img src="previews/mobile.jpg" alt="The site on a phone during a moonlit snowfall" width="260">

## Accessibility

- **Reduced motion:** respected. The animation slows to a quarter, the bloom and spin are skipped, and background motion stops.
- **Screen readers:** the bouquet has a full text description, the heading is real text behind the point drawing, and every control has a label.
- **Keyboard:** everything works from it. The send form is a proper dialog that closes with Esc, and the space bar pauses the animation.
- **Without WebGL:** if it's missing, the page says so in plain words instead of showing a blank space.

## Privacy

- **No tracking:** no analytics, no cookies and no server.
- **Browser storage:** the site keeps three small values in your own browser:
  - whether music is on
  - the last mood, so it isn't repeated
  - whether you've found the secret
- **Sent bouquets:** the words live only inside the link, after the `#`, which browsers never send to a server.

## Ideas for later

- **Real weather:** use the visitor's actual weather (for example from Open-Meteo), keeping the random moods as a fallback.
- **Shared garden guestbook:** each visitor plants a tiny flower that stays on the page (needs a small database).
- **Hand-tracked wind:** let visitors wave at their webcam to blow the flowers, borrowing from Air Strings.
- **More festivals:** Eid, Lunar New Year and Pongal.

## Credits

Made by **Arush Giri** ([@404rush](https://github.com/404rush)).

The flower meanings follow common Western, Chinese and Indian traditions. Everything on the page (flowers, sky, butterflies, music and the wrapping) is generated by the code in `index.html`.

<p align="right"><sub>﹏𓊝﹏</sub></p>
