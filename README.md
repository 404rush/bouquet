<div align="center">

# Hi! I'm Arush

**A personal website with one thing on it: a bouquet of flowers drawn from hundreds of thousands of points of light.**

It blooms when you arrive, sways, wilts when ignored, plays its own music and changes its weather on every visit. It celebrates birthdays and festivals, bends in the wind when you wave at your camera, lets you send a bouquet to someone you care about, and has a shared garden where every visitor can leave a flower.

<sub>📘 Prefer short, simple sentences? Read the <a href="README-STE.md">Simplified Technical English version</a> of this README.</sub>

![No dependencies](https://img.shields.io/badge/dependencies-none-2ea44f)
![No build step](https://img.shields.io/badge/build_step-none-2ea44f)
![WebGL](https://img.shields.io/badge/WebGL-1.0-b31b1b)
![Web Audio](https://img.shields.io/badge/music-generated_live-6f42c1)
![Size](https://img.shields.io/badge/main_page-185_KB-0969da)

[**Live site**](https://arushgiri.xyz) · [Features](#features) · [The garden](#the-garden) · [Run it](#run-it-locally) · [How it works](#how-it-works) · [Deploy](#deploy) · [Customise](#customise)

<img src="previews/demo.gif" alt="Demo: the bouquet blooms, a flower shows its meaning, wind scatters the petals, a wrapped gift opens, and Midas mode turns everything gold" width="520">

<sub>12-second demo. There's also an <a href="previews/demo.mp4">MP4 version</a>, and every feature below has its own short clip.</sub>

</div>

---

## Contents

- [Highlights](#highlights)
- [Features](#features)
  - [The bouquet](#the-bouquet)
  - [Playing with it](#playing-with-it)
  - [Wave to blow the flowers](#wave-to-blow-the-flowers)
  - [Butterflies](#butterflies)
  - [Moods and weather](#moods-and-weather)
  - [Special days](#special-days)
  - [Birthday cake](#birthday-cake)
  - [Music](#music)
  - [Send a bouquet](#send-a-bouquet)
  - [Opening a gift](#opening-a-gift)
  - [Postcards](#postcards)
  - [The garden](#the-garden)
  - [Link previews](#link-previews)
  - [Lite version for older devices](#lite-version-for-older-devices)
  - [Secrets](#secrets)
- [Icons and brand](#icons-and-brand)
- [Run it locally](#run-it-locally)
- [URL parameters](#url-parameters)
- [Project structure](#project-structure)
- [Deploy](#deploy)
- [Set up the garden](#set-up-the-garden)
- [Customise](#customise)
- [How it works](#how-it-works)
- [Performance and browser support](#performance-and-browser-support)
- [Accessibility](#accessibility)
- [Privacy](#privacy)
- [Ideas for later](#ideas-for-later)
- [Credits](#credits)

## Highlights

- **16 kinds of flower, all built from maths.** Every petal is a curved surface sampled into points. There are no images, models or textures anywhere.
- **Never the same twice.** Each visit grows a new arrangement under one of twelve moods, from moonlit snowfall to a thunderstorm, with its own weather, light and soundtrack. How hard it rains or blows changes from visit to visit too.
- **Music composed live.** A small synthesiser in the browser writes the music as it plays, and the flowers join in when you touch them.
- **Send a bouquet in a link.** Pick wishes, write a note, and the whole bouquet fits in the URL. It arrives wrapped in paper and opens when tapped.
- **It celebrates.** Fourteen occasions, from Diwali, Eid and Lunar New Year to Raksha Bandhan and Pongal, each with its own sky, flowers and tune. On a birthday there's a cake whose candles you can blow out into your microphone.
- **Wave at it.** Turn on your camera and wave: the wind follows your hand. The hand tracking runs on your own device.
- **Leave your trace.** A separate garden page where every visitor can plant a small flower with a line for the next person to read.
- **One file.** The main page is HTML, CSS, WebGL shaders and Web Audio in about 185 KB, with no framework and no build step. It needs no server. Only the shared garden uses a small one.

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

  <img src="previews/bloom.gif" alt="The bouquet growing: stems rise out of the ribbon, then each flower opens" width="440">

- All stems cross at the ribbon like a real hand-tied bouquet, and faint threads link the whole arrangement.

![Bouquets made with the newer flowers](previews/flowers.jpg)

### Playing with it

<table><tr>
<td><img src="previews/wind.gif" alt="Hovering a peony shows its meaning, then clicks blow gusts of wind through the bouquet" width="420"><br><sub>Hover for meanings, click for wind</sub></td>
<td><img src="previews/water.gif" alt="Wilted flowers get watered and stand back up" width="420"><br><sub>Wilted flowers, watered</sub></td>
</tr></table>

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

### Wave to blow the flowers

<img src="previews/wave.gif" alt="A hand drawn in points of light waves past the bouquet and the flowers bend in the wind it makes" width="420" align="right">

Press **✋ Wave** in the top corner and allow the camera. Your hand appears on the page as a small constellation of points, mirrored like a selfie.

| Do this | What happens |
|---|---|
| Wave quickly | A gust blows the way your hand moves, with a whoosh |
| Hold an open palm still | A steady breeze blows from your hand toward the bouquet |
| Pinch over the gold ribbon and hold | Midas mode, the same as holding the ribbon with a mouse |
| Wave near a butterfly | It flies off |
| Wave at wilted flowers | They get watered |
| Wave at a wrapped gift | It opens |

- **On your device only.** The camera picture is read frame by frame in your browser and never sent anywhere. Nothing is recorded.
- **Loaded only when asked.** The hand-tracking code ([MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) and its hand model, several megabytes) is downloaded only after you press the button, so visitors who never use it never download it.
- **Turns itself off.** Press the button again to stop, or it stops on its own after 20 seconds without a hand in view. The camera light goes off either way.

<br clear="right">

### Butterflies

<img src="previews/butterflies.jpg" alt="Butterflies resting on the flowers" width="420" align="right">

Two or three butterflies live on the page: a monarch, a blue morpho, a lemon yellow and a cabbage white, picked at random each visit.

- They flutter about and land on flowers, slowly opening and closing their wings while they rest.
- They fly off when your cursor comes close or a gust of wind hits them.
- They won't land on wilted flowers.
- In Midas mode they turn gold too.

<br clear="right">

### Moods and weather

Each visit gets one of twelve moods, which sets the sky, the weather, the light on the flowers and the music. Moods that match the visitor's local time come up more often, the same mood never shows twice in a row, and the **↻** button picks another.

The weather is made up, not looked up, so the site never asks where you are. Each visit also varies how strong it is: one rainy visit might bring a light shower and the next a downpour.

<img src="previews/weather.gif" alt="A thunderstorm with lightning and slanting rain, then a windy day with leaves blowing past" width="440">

<details>
<summary>Stills of all twelve moods</summary>
<br>

![The first eight moods](previews/moods.jpg)

![Thunderstorm, windy day, cloudy afternoon and light drizzle](previews/weather.jpg)

</details>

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
| Thunderstorm | Night | Heavy slanting rain, mist, clouds and gusts. Lightning forks across the sky every few seconds with a flash, and thunder rolls in a moment later | Rain |
| Windy day | Day | Strong gusts that bend the whole bouquet, leaves blowing past, a few clouds | Bright |
| Cloudy afternoon | Day | Slow drifting clouds and a light breeze | Dreamy |
| Light drizzle | Dawn | Fine rain, mist and clouds | Rain |

### Special days

On some days the site celebrates. The mood fits the day, the day's flowers join the bouquet, a greeting appears when the page loads, and with music on, a short tune for the day plays every minute or so.

<img src="previews/festivals.gif" alt="Eid with a crescent moon and lanterns, Lunar New Year with red lanterns and fireworks, Makar Sankranti kites, and Navratri garlands" width="440">

<sub>Eid, Lunar New Year, Makar Sankranti and Navratri.</sub>

<details>
<summary>Stills of every special day</summary>
<br>

![Diwali, Holi, Christmas and New Year](previews/days.jpg)

![Birthday, Eid, Lunar New Year, Makar Sankranti, Raksha Bandhan and Navratri](previews/festivals.jpg)

</details>

| Day | When | What happens | Flowers added |
|---|---|---|---|
| Your birthday | Set in the code (see [Customise](#customise)) | Golden hour, confetti, a [cake](#birthday-cake), and your name written in fireworks above the bouquet | Roses, tulips, marigolds |
| New Year | 31 Dec and 1 Jan | Fireworks over a firefly night, and the new year's number written in fireworks | Marigolds |
| Makar Sankranti and Pongal | 13 to 15 Jan | Colourful kites with long tails flying in a spring breeze | Sunflowers, bells of Ireland, marigolds |
| Lunar New Year | The day before and the day itself | Red lanterns, fireworks and pink petals | Roses, marigolds |
| Valentine's Day | 14 Feb | Red petals drifting at golden hour | Roses, tulips |
| Eid al-Fitr | From the day before to the day after | A glowing crescent moon and gold lanterns on a firefly night | Peonies, orchids, lotus |
| Holi | The day before and the day itself | Drifting clouds of colour and pink petals. Clicking a flower throws coloured powder that stays on the petals for a few seconds | Tulips, daisies |
| Raksha Bandhan | The day before and the day itself | The gold ribbon becomes a woven red and gold rakhi thread | Daisies, carnations |
| Navratri | The nine nights before Dussehra | Strings of marigold garlands across the sky and a row of diyas | Marigolds, lotus |
| Dussehra | The tenth day | Marigold garlands and fireworks | Marigolds, gladiolus |
| Diwali | The day before and the day itself | Six glowing diyas with flickering flames and fireworks | Marigolds, lotus |
| Christmas | 24 and 25 Dec | Strings of coloured fairy lights and snowfall | Lilies, baby's breath, eucalyptus |
| Congratulations | Only on sent bouquets | "Congrats!" in fireworks, with confetti | |
| Get well soon | Only on sent bouquets | Soft rays of morning light | |

Diwali, Holi, Eid, Lunar New Year, Raksha Bandhan and Navratri follow lunar calendars, so their dates are listed year by year up to 2030. Sources sometimes differ by a day, which is why most of them run for two days and Eid for three.

### Birthday cake

<img src="previews/birthday.gif" alt="Birthday candles going out one by one, then confetti and the name written in fireworks" width="420" align="right">

On a birthday a small cake made of points sits beside the bouquet, with five candles flickering on top.

- **Tap a candle** to blow it out, with a soft puff.
- **Or press "🎤 Blow out the candles"** and blow into your microphone. The candles go out one by one while you keep blowing. The sound is only measured for loudness in your browser and is never recorded or sent anywhere, and the microphone turns off once all five are out, or after 15 seconds.
- **All out?** Confetti bursts, and the candles quietly relight half a minute later so you can do it again.

<br clear="right">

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
- **Thunder:** a low rumble a moment after each lightning flash.

On special days a short tune for the day joins the music about five seconds after it starts, then again every minute or so. "Happy Birthday", "Jingle Bells" and "Auld Lang Syne" are old enough to be in the public domain. The rest (Diwali, Holi, Eid, Lunar New Year, harvest kites, rakhi, garba, Valentine's, a congratulations fanfare and a get-well lullaby) are short original motifs written for this site.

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
4. Pick an occasion if there is one: a birthday, congratulations, get well soon, or any of the festivals above. The bouquet then arrives with that day's sky, effects and tune, whatever the date, and the greeting says so ("Arush sent you a birthday bouquet"). A birthday bouquet comes with the cake, and writes the recipient's name in fireworks.
5. Press **Grow the bouquet** to see exactly what they'll see. **Rearrange** gives a new arrangement of the same flowers, and **Edit** changes the words.
6. Copy the link, or use **Share** on a phone.

Any combination of wishes makes a full bouquet. Spots without a matching flower are filled from what was picked, or with leaves.

### Opening a gift

<img src="previews/gift.gif" alt="A gift wrapped in paper made of points opens like petals, the bouquet blooms, and the note appears" width="440">

1. **It arrives wrapped.** A bouquet link opens to a paper wrapping made of points, tied with a gold bow, with a tag reading "For Priya" (or whatever name was entered). The paper colour (kraft, blush, ivory or midnight) comes from the bouquet itself.
2. **It waits.** The wrapping bobs gently and gives an impatient little wiggle every few seconds.
3. **Tap to open.** The paper splits into eight panels that open like petals and crumble into dust. The stems grow, the flowers bloom, and "For Priya" reshapes itself into "Hi Priya!" with the note underneath.
4. **Music joins in.** The music starts with a shimmer, unless the visitor switched music off before.

If a link arrives cut short (some apps trim long links), the page says so and grows a fresh bouquet instead of failing quietly. A full stop or bracket that a chat app sticks to the end of the link is ignored.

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

### The garden

<img src="previews/garden.gif" alt="Planting a purple tulip in the garden: it grows out of the grass and its label shows the line left with it" width="440">

The **Leave your trace** button on the main page opens `garden.html`, a meadow at night where every flower was planted by a visitor.

- **Plant one.** Pick one of the fifteen flowers and a colour, add your first name if you like, and choose a line to leave with it, such as "Keep blooming." or "Hello, stranger.". It grows up out of the grass with a small chime.
- **Read the others.** Hover over a flower, or tap it on a phone, to see what it is, who left it, their line and the date.
- **Find yours again.** The browser remembers which flowers you planted, so a **Find my flower** button walks you back to them, and their label says "You".
- **Walk along it.** When there are too many flowers for the screen, drag sideways (or use the arrow keys or a trackpad) to walk along the meadow.

Visitors choose from a fixed list of lines and can only add a first name made of letters, which keeps the garden friendly without anyone needing to read every message. Each visitor can plant three flowers a day, and the garden keeps the latest 500. You can remove any flower yourself (see [Set up the garden](#set-up-the-garden)).

**Before it's connected**, the garden still works: it says so on the page, shows a few flowers clearly marked as examples, and keeps anything planted on that device only. That's also what you'll see when running the site locally.

### Link previews

Links to the site show a picture and title in WhatsApp, iMessage, Instagram, X and Slack.

| The site | A sent bouquet | The garden |
|---|---|---|
| ![Site preview](og.png) | ![Gift preview](og-gift.png) | ![Garden preview](og-garden.png) |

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

<img src="previews/midas.gif" alt="Midas mode: the bouquet spins and turns gold" width="380"> <img src="previews/sail.gif" alt="A little boat made of points sails across the bottom of the page" width="380">

- **Midas mode.** Type ↑ ↑ ↓ ↓ ← → ← → B A, or **press and hold the gold ribbon** for just over a second. A gold ring fills while you hold, and phones buzz.
  - The bouquet spins and bursts, and everything turns gold: flowers, butterflies, the name and the sky.
  - Gold falls like snow and clicks make bigger bursts.
  - Do it again to turn it off.
- **The tip.** After 75 seconds on the page, a note hints at the secret: the Konami code on a computer, holding the ribbon on a phone. A second hint comes at four minutes, and the tips stop for good once Midas mode has been found.
- **The little boat.** Type **rush** anywhere on the page, or tap **Hi!** five times on a phone. A boat made of points sails across a sea of dots, and the bells play a five-note tune: A-R-U-S-H spelled in the French musical cipher, which comes out as A D G E A.
- **A constellation.** On night skies, look up and to the left. A few of the stars are not where chance put them.
- **The gardener.** One flower in the garden is gold. It was the first one planted. Type **rush** in the garden to walk straight to it.
- **View source.** The top of each page has a note, and the main page has a small drawing of flowers.
- **The console.** Open the developer tools on the main page, the garden or the 404 page for a message, and on the main page a flower drawn in text.
- **The gardener's door.** The garden's server answers `/api/garden?hello` with a hello.
- **The maker's mark.** A faint ﹏𓊝﹏ sits in the corner of every page and on every postcard.

<img src="previews/hold.jpg" alt="Holding the gold ribbon" width="360">

</details>

## Icons and brand

![The app icon, the mark and the favicon at tab sizes](previews/brand.png)

- **Favicon and app icons.** A five-petal flower made of dots, in the peony's pinks around a gold centre, so the tab looks like the page. It comes as an SVG for modern browsers, a `.ico` for older ones, an Apple touch icon, and 192 and 512 px icons (plus a maskable one for Android) listed in `site.webmanifest`, so the site can be added to a home screen and opens full screen.
- **The mark.** ﹏𓊝﹏ is a small boat between two waves. The boat is the Egyptian hieroglyph 𓊝, traced into a vector outline, so it shows the same on every device, including the many phones that have no font for hieroglyphs. It's drawn in the corner of every page, on postcards, by the secret boat and in the night sky.
- **404 page.** Broken links land on a single flower drawn from points, drooping on its stem and dropping a petal now and then, with ways back to the bouquet and the garden. Vercel, Netlify and GitHub Pages all show a root `404.html` automatically.

<img src="previews/404.jpg" alt="The 404 page: a drooping flower made of points under the words This page wilted" width="520">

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
| `mood` | `?mood=storm` | Picks a mood: `snow`, `fireflies`, `aurora`, `rain`, `mist`, `breeze`, `golden`, `dawn`, `storm`, `windy`, `cloudy`, `drizzle` |
| `day` | `?day=eid` | Previews a special day: `birthday`, `newyear`, `sankranti`, `lunarny`, `valentine`, `eid`, `holi`, `rakhi`, `navratri`, `dussehra`, `diwali`, `christmas`, `congrats`, `getwell` |
| `sky` | `?sky=night` | Forces the sky colour: `dawn`, `day`, `dusk`, `night` |
| `snow` | `?snow=1` | Snow on (`1`) or off (`0`) |
| `seed` | `?seed=99` | Grows a specific bouquet on the main page |
| `lite` | `?lite=1` | Forces the lite version on (`1`) or off (`0`) |
| `open` | `?open=1#b=…` | Shows a sent bouquet already unwrapped |
| `#b=` | `#b=eyJ2Ijo…` | A sent bouquet (made by the Send button) |

They combine, for example `index.html?day=holi&seed=12`.

The garden has one of its own: `garden.html?admin=YOUR_KEY` turns on remove buttons (see [Set up the garden](#set-up-the-garden)). The key is moved out of the address bar straight away and kept only for that browser tab.

## Project structure

```
.
├── index.html        the main site: markup, styles, flower code, shaders, music
├── garden.html       the shared garden page
├── bouquet.html      share page for sent bouquets (own link preview, then forwards on)
├── 404.html          the "this page wilted" page for broken links
├── api/
│   └── garden.js     the garden's small server function (Vercel + Upstash Redis)
├── package.json      only tells Vercel the function uses modern JavaScript modules
├── .vercelignore     keeps the README clips out of the deployment
├── og.png            link preview for the site, 1200 × 630
├── og-gift.png       link preview for sent bouquets, 1200 × 630
├── og-garden.png     link preview for the garden, 1200 × 630
├── favicon.svg       tab icon (favicon.ico for older browsers)
├── apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png
├── site.webmanifest  name, colours and icons for "add to home screen"
├── mark.svg          the ﹏𓊝﹏ mark as a vector
├── humans.txt        who made the site
├── previews/         screenshots and clips for this README
└── README.md
```

`garden.html` carries its own copy of the flower code from `index.html`, so if you change how a flower is drawn and want the garden to match, copy the change across.

Inside `index.html`, the script reads top to bottom:

1. Maths helpers and the point buffers.
2. Shape makers (`addSurf`, `arcPetal`) and one function per flower.
3. Flower meanings and the bouquet layout (`buildScene`).
4. Sky effects, gift wrap, link encoding and the name in points.
5. The music engine (`Music`).
6. WebGL setup: shaders, moods, special days, interactions, sending, postcards, butterflies, the birthday cake, hand tracking, the secrets, tips, and the render loop.

The mark's outline and the helpers that draw it (`MARK`, `drawMark`, `markPoints`) sit near the top, next to the maths helpers.

## Deploy

It's a static site, so any host works: GitHub Pages, Vercel, Netlify, Cloudflare Pages or a plain web server.

1. Upload everything except the `previews` folder (that's only for this README) to the root of your site.
2. Replace `arushgiri.xyz` with your address in the HTML files, because link previews need full URLs:
   ```bash
   sed -i 's#https://arushgiri.xyz#https://example.com#g' index.html bouquet.html garden.html
   ```
3. Paste the site link and a bouquet link into a chat app to check the previews. Facebook's Sharing Debugger and LinkedIn's Post Inspector can refresh old ones.

Notes:

- `bouquet.html` must sit next to `index.html`.
- "Clean URL" settings are fine, because the bouquet lives after the `#`, which survives redirects.
- On a host other than Vercel, everything works except the shared part of the garden, which stays in its on-this-device mode.

## Set up the garden

The garden needs somewhere to keep the flowers. It uses one small Vercel function (`api/garden.js`) and a free Upstash Redis database. The free tiers are far more than a personal site needs.

1. **Deploy on Vercel.** Import the GitHub repo at [vercel.com/new](https://vercel.com/new). There's no framework and no build command, so the defaults are fine. Vercel serves the pages and turns `api/garden.js` into a function automatically.
2. **Add a database.** In the project, open **Storage**, create an **Upstash for Redis** database (the free plan) and connect it to the project. This adds the connection details as environment variables. The function accepts either naming style, `KV_REST_API_URL` and `KV_REST_API_TOKEN` or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. **Add two more variables** under **Settings → Environment Variables**:

   | Name | Value | What it's for |
   |---|---|---|
   | `ADMIN_KEY` | A long random string you keep private | Lets you remove flowers |
   | `SALT` | Any other random string | Makes the daily planting limit impossible to trace back to an address |

4. **Redeploy** so the function picks up the variables, then open `/garden.html`. The "not connected" note should be gone and the count should read "0 flowers so far".

**Removing a flower:** open `garden.html?admin=YOUR_KEY`, click the flower, and press **Remove this flower** twice.

**Trying it locally:** `npx vercel dev` runs the function on your computer with the same variables (after `npx vercel link` and `npx vercel env pull`). With a plain static server, the garden runs in its on-this-device mode.

| Request | What it does |
|---|---|
| `GET /api/garden` | Returns the latest 500 flowers, newest first |
| `POST /api/garden` | Plants one: `{ "k": "tulip", "c": 3, "n": "Arush", "l": 2 }` (kind, colour, first name, line) |
| `DELETE /api/garden?id=…` | Removes one; needs the `x-admin-key` header |

The function checks every field against the same lists the page uses, accepts names made only of letters (any alphabet), quietly ignores bots that fill a hidden form field, and allows three flowers per visitor per day.

## Customise

| To change | Edit this in `index.html` |
|---|---|
| Celebrate your birthday | Set `const BIRTHDAY = '07-21';` (month and day) |
| Keep the festivals going after 2030 | Add dates to the `DIWALI`, `HOLI`, `EID`, `LUNAR_NY` and `RAKHI` lists as `'YYYY-MM-DD'`, and start and end dates to `NAVRATRI` (the end date is Dussehra) |
| A festival's sky, flowers or tune | The `DAYS` table |
| The occasions offered when sending | `OCCASIONS` and `OCC_PHRASE` |
| What a flower means | The `INFO` table |
| Add or tweak a mood | The `MOODS` list: sky, weather amounts, light tint, petal colour and music |
| The music | `MODES` inside `Music`: tempo, root note, scale, density and chords |
| Which flowers appear by default | `freshBouquet()` |
| When the wilting starts | The 30 second idle check in `update()` |
| When the secret tips appear | `TIPS_AT` (in seconds) |
| The lines visitors can leave in the garden | `LINES` in `garden.html` and `LINES` in `api/garden.js` (a count). Only ever add new lines at the end, because flowers store the line's position in the list |
| Flowers per visitor per day, and how many the garden keeps | `PER_DAY` and `MAX` in `api/garden.js` |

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
    K[Sky layer: stars, snow, rain, leaves, fireworks, diyas, lanterns, moon, kites, garlands, cake] --> C
    W[Gift wrap] --> C
    F[Butterflies] --> C
  end
  C --> P[Page]
  CSS[CSS sky, aurora, mist, clouds, light rays, grain] --> P
  X[2D overlay: lightning, your hand] --> P
  M[Music engine: Web Audio] -.-> P
  H[Camera and hand tracking, only when asked] -.-> X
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

### Sky effects

Everything in the sky is one more batch of points with a type number, drawn by a single shader that knows how each type moves: snow falls and drifts, rain slants with the wind, leaves tumble, lanterns rise and sway, kites tug on their tails, garland beads hang in curves, candle flames flicker. Each effect has a strength that eases toward its target, so moods and special days fade in and out instead of switching.

Lightning is drawn separately on a flat canvas above the bouquet: a jagged path from the top of the sky with a few side forks, a quick white flash over the page, and a delayed thunder sound whose loudness depends on how strong the strike was. Writing in fireworks works by drawing the word into a hidden canvas, sampling its pixels, and sending each spark from a single burst point out to its place in the letters.

### Hand tracking

The **Wave** button loads Google's MediaPipe hand landmarker from a CDN, then reads the camera in the browser. For every new video frame it returns 21 points on the hand. The page then:

1. mirrors them and maps them onto the screen, so moving your hand right moves it right on the page;
2. tracks the palm's speed with a little smoothing, and treats a fast movement as a wave that becomes a gust in the same direction;
3. checks whether all four fingertips are well away from the wrist (an open hand) and the palm is nearly still, which becomes a steady breeze;
4. watches for the thumb and index tips touching over the ribbon, which counts as holding it.

The gestures are kept in their own function that takes plain lists of points, which made it possible to test them with made-up hands instead of a camera.

### The garden

Drawing hundreds of flowers at full detail would be far too many points, so the garden draws each kind of flower once, with the same code as the bouquet, and keeps it as a template. Each template is shuffled, so any slice of it is an even sample of the whole flower. Every visitor's flower is then a copy of a slice, scaled, turned slightly and placed in the meadow. The fewer flowers there are, the bigger the slice, so a small garden is just as detailed as the bouquet and a full one stays fast.

Each flower's spot comes from its id, and older flowers are placed first, so a flower keeps its place as the garden grows. Grass and fireflies are points in the same buffer, and the whole meadow is one draw call. A newly planted flower grows from its stem upward by hiding the points above a height that rises over a few seconds.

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
| Main page | about 185 KB | |
| Garden | up to about 600,000 points, however many flowers are planted | up to about 260,000 |
| Garden page | about 80 KB | |

- **Browsers:** works in current Chrome, Edge, Firefox and Safari, on desktop and mobile.
- **Requirements:** WebGL 1, and the Web Audio API for music.
- **Animation:** pauses its music when the tab is hidden and skips work it doesn't need, such as the wind maths when nothing is blowing.
- **Wave mode:** needs a camera and a browser that can run WebAssembly. Phones manage it, though it works best on a laptop.

<img src="previews/mobile.jpg" alt="The site on a phone during a moonlit snowfall" width="260">

## Accessibility

- **Reduced motion:** respected. The animation slows to a quarter, the bloom and spin are skipped, and background motion stops.
- **Screen readers:** the bouquet has a full text description, the heading is real text behind the point drawing, and every control has a label.
- **Keyboard:** everything works from it. The send form is a proper dialog that closes with Esc, and the space bar pauses the animation.
- **Without WebGL:** if it's missing, the page says so in plain words instead of showing a blank space.
- **Nothing depends on the camera or microphone.** Every gesture has a mouse and touch version: click for wind, hold the ribbon for Midas, tap the candles to blow them out.
- **The garden:** flowers can be read by hovering, tapping or with a screen reader through the live label, the meadow can be walked with the arrow keys, and Esc closes a label.

## Privacy

- **No tracking:** no analytics and no cookies. The main page never talks to a server.
- **No location:** the weather is invented, never looked up, so the site never asks where you are.
- **Camera and microphone:** used only when you press **Wave** or **Blow out the candles**, processed in your browser, never recorded or uploaded, and switched off when you stop.
- **Browser storage:** the site keeps a few small values in your own browser:
  - whether music is on
  - the last mood, so it isn't repeated
  - whether you've found the secret
  - which garden flowers you planted, so you can find them again
- **Sent bouquets:** the words live only inside the link, after the `#`, which browsers never send to a server.
- **The garden:** stores only what's shown on the flower: its kind and colour, the line, the first name if you gave one, and the date. To enforce the daily limit, the server keeps a one-way scrambled code made from your network address, the date and a secret, and deletes it after 24 hours. The address itself is never stored.

## Ideas for later

- **Real weather, by choice:** an optional "use my weather" button (for example with Open-Meteo), keeping the made-up weather as the default.
- **Seasons in the garden:** snow on the meadow in winter, falling leaves in autumn.
- **More festivals:** Onam, Baisakhi, Ganesh Chaturthi and Hanukkah.
- **Garden postcards:** save a picture of your own flower in the meadow.

## Credits

Made by **Arush Giri** ([@404rush](https://github.com/404rush)).

The flower meanings follow common Western, Chinese and Indian traditions. Everything on the page (flowers, sky, butterflies, music and the wrapping) is generated by the code in `index.html`.

Hand tracking uses [MediaPipe](https://github.com/google-ai-edge/mediapipe) by Google (Apache 2.0), loaded from [jsDelivr](https://www.jsdelivr.com/). The boat in the mark is traced from [Noto Sans Egyptian Hieroglyphs](https://fonts.google.com/noto/specimen/Noto+Sans+Egyptian+Hieroglyphs) (SIL Open Font License). The garden is stored with [Upstash](https://upstash.com/) on [Vercel](https://vercel.com/).

© 2026 Arush Giri. The flowers, the music, the garden, the icons and the mark were all made for this site.

<p align="right"><img src="mark.svg" alt="﹏𓊝﹏" width="64"></p>

<!-- ﹏𓊝﹏ made by Arush Giri (rush) · github.com/404rush · if you're reading this, hello -->
