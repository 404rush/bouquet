<div align="center">

# Hi! I am Arush

**A personal website. The website shows one bouquet of flowers. Hundreds of thousands of points of light make the bouquet.**

<sub>This README is written in ASD-STE100 Simplified Technical English (Issue 9 writing rules).</sub>

<sub>📗 To read the standard version of this README, open <a href="README.md">README.md</a>.</sub>

![No dependencies](https://img.shields.io/badge/dependencies-none-2ea44f)
![No build step](https://img.shields.io/badge/build_step-none-2ea44f)
![WebGL](https://img.shields.io/badge/WebGL-1.0-b31b1b)
![Web Audio](https://img.shields.io/badge/music-generated_live-6f42c1)
![Size](https://img.shields.io/badge/main_page-185_KB-0969da)

[**Live site**](https://arushgiri.xyz) · [Features](#2-features) · [The garden](#212-the-garden) · [Run the site](#4-run-the-site-on-your-computer) · [Deploy](#7-deploy-the-site) · [Customize](#9-customize-the-site)

<img src="previews/demo.gif" alt="Demo: the bouquet opens, a flower shows its meaning, wind moves the petals, a wrapped gift opens, and Midas mode makes all the items gold" width="520">

<sub>The demo is 12 seconds long. An <a href="previews/demo.mp4">MP4 version</a> is also available. Each feature has a short clip in this README.</sub>

</div>

---

## Contents

1. [Summary](#1-summary)
2. [Features](#2-features)
3. [Icons and brand](#3-icons-and-brand)
4. [Run the site on your computer](#4-run-the-site-on-your-computer)
5. [URL parameters](#5-url-parameters)
6. [Project structure](#6-project-structure)
7. [Deploy the site](#7-deploy-the-site)
8. [Set up the garden](#8-set-up-the-garden)
9. [Customize the site](#9-customize-the-site)
10. [How the site works](#10-how-the-site-works)
11. [Performance and browser support](#11-performance-and-browser-support)
12. [Accessibility](#12-accessibility)
13. [Privacy](#13-privacy)
14. [Possible changes in the future](#14-possible-changes-in-the-future)
15. [Credits](#15-credits)

## 1. Summary

The bouquet opens when the page loads. The flowers move in a light wind. If nobody moves the mouse for 30 seconds, the flowers become dry.

The site has these features:

- **16 types of flower.** Mathematical surfaces make each petal. The site does not use images, 3D models or textures.
- **A new bouquet on each visit.** Each visit shows a new arrangement and one of 12 moods. Each mood has its own sky, weather, light and music.
- **Live music.** A small synthesizer in the browser writes the music while it plays. The flowers make sounds when you touch them.
- **Bouquets in a link.** You can send a bouquet to a person. The full bouquet is in the link. The bouquet arrives wrapped in paper.
- **Special days.** The site shows 14 special days, for example Diwali, Eid, Lunar New Year and birthdays. On a birthday, a cake with candles shows.
- **Wave mode.** You can move your hand in front of the camera to make wind. The hand tracking operates only on your device.
- **The garden.** A different page shows a garden. Each visitor can put a small flower in the garden.
- **One file.** The main page is one HTML file of approximately 185 KB. It has no framework and no build step. The main page does not use a server. Only the shared garden uses a small server function.

<img src="previews/hero.jpg" alt="The bouquet at golden hour with two butterflies on it" width="100%">

## 2. Features

### 2.1 The bouquet

Each flower has a meaning. To see the meaning, put the mouse pointer on the flower.

| Flower | Meaning | Parts |
|---|---|---|
| Peony | Prosperity, honor and good fortune | Six rings of cupped petals with gold stamens |
| Sunflower | Good luck, warmth and loyalty | A disc of seeds, two rings of pointed petals and green bracts |
| Orchid | Luxury and abundance | A spray of three flowers with sepals, petals, a lip and buds |
| Gladiolus | Strength, integrity and success | Tall spikes of florets. The florets become smaller near the tip |
| Bells of Ireland | Good luck | Spikes with green bells. Each bell holds a small white flower |
| Marigold | New beginnings | Balls of approximately 80 petals |
| Eucalyptus | Healing and protection | Pairs of round, silver leaves |
| Rose | Love | Tight rings of smooth petals |
| Tulip | Joy | Six cupped petals in red, yellow, pink or purple |
| Lavender | Calm and devotion | Thin stems with small buds at the top |
| Carnation | Gratitude | A ball of petals with serrated edges |
| Lily | Purity and renewal | Six petals with spots and long stamens |
| Lotus | Prosperity and blessings | Wide, pointed petals around a gold seed pod. The petals are white at the base and pink at the tip |
| Daisy | Friendship and cheer | White petals around a gold center |
| Baby's breath | Purity and love that does not end | Thin twigs with clouds of small white flowers |
| Gold ribbon | Wealth | A band, a bow with two loops and two tails |

On each visit, these events occur:

- The bouquet always has gladiolus, sunflowers, bells of Ireland, peonies and orchids.
- The site adds a maximum of three other flowers at random.
- The positions, colors and petal shapes change.
- The stems come out of the ribbon first. Then each flower opens.

  <img src="previews/bloom.gif" alt="The bouquet grows: the stems come out of the ribbon, then each flower opens" width="440">

- All stems cross at the ribbon, as in a hand-tied bouquet. Thin lines connect the flowers.

![Bouquets with the newer flowers](previews/flowers.jpg)

### 2.2 Use the bouquet

<table><tr>
<td><img src="previews/wind.gif" alt="The mouse pointer on a peony shows its meaning. Then clicks send wind through the bouquet" width="420"><br><sub>Meanings and wind</sub></td>
<td><img src="previews/water.gif" alt="Dry flowers receive water and stand up again" width="420"><br><sub>Water for dry flowers</sub></td>
</tr></table>

| Action | Result |
|---|---|
| Put the mouse pointer on a flower. On a phone, tap the flower | The flower becomes bright. The other flowers become dim. A label shows the meaning |
| Click the bouquet | Wind moves the points away. Then the points move back |
| Drag across the bouquet | Wind blows in the direction of the drag |
| Move the mouse, or tilt the phone | The bouquet turns slowly in your direction |
| Do not touch the page for 30 seconds | The flowers become dry. The heads bend down and the colors fade. A note tells you to give water |
| Click the dry flowers | Water flows down the bouquet. The flowers stand up again |
| Put the mouse pointer on the name, or click the name | The points of the name move away. Then they go back |

Many quick clicks do not cause damage. The site sets a limit on the total wind force. The site also sets a limit on the sound effects, so the music does not stop.

### 2.3 Wave mode

<img src="previews/wave.gif" alt="A hand made of points moves near the bouquet. The flowers bend in the wind from the hand" width="420" align="right">

To start wave mode, do the steps that follow:

1. Click **✋ Wave** at the top of the page.
2. Give the browser permission to use the camera.
3. Move your hand in front of the camera.

The page shows your hand as a small group of points. The image is a mirror image.

| Action | Result |
|---|---|
| Move your hand quickly | Wind blows in the direction of your hand. You hear the sound of wind |
| Hold your open hand stationary | A light wind blows from your hand to the bouquet |
| Put your thumb and finger together on the gold ribbon. Hold them there | Midas mode starts |
| Move your hand near a butterfly | The butterfly flies away |
| Move your hand near dry flowers | The flowers receive water |
| Move your hand near a wrapped gift | The gift opens |

- **The camera image stays on your device.** The browser reads each frame. The browser does not send the frames. The site does not record the frames.
- **The site loads the hand tracking code only when necessary.** The code is [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) and a hand model. The size is several megabytes. The browser loads the code only after you click the button.
- **Wave mode stops automatically.** To stop wave mode, click the button again. If the camera does not see a hand for 20 seconds, wave mode stops. The camera light goes off.

<br clear="right">

### 2.4 Butterflies

<img src="previews/butterflies.jpg" alt="Butterflies on the flowers" width="420" align="right">

Two or three butterflies fly on the page. The site selects them at random from four types: monarch, blue morpho, lemon yellow and cabbage white.

- The butterflies land on the flowers. They open and close their wings slowly.
- When the mouse pointer or the wind comes near, the butterflies fly away.
- The butterflies do not land on dry flowers.
- In Midas mode, the butterflies also become gold.

<br clear="right">

### 2.5 Moods and weather

Each visit has one of 12 moods. The mood sets the sky, the weather, the light and the music. The site selects moods that agree with your local time more frequently. The site does not show the same mood two times in sequence. To show a different mood, click **↻**.

The site does not use real weather data. Thus, the site does not ask for your location. The strength of the weather also changes. For example, one visit can have light rain and the next visit can have heavy rain.

<img src="previews/weather.gif" alt="A thunderstorm with lightning and rain. Then a day with strong wind and leaves" width="440">

<details>
<summary>Images of the 12 moods</summary>
<br>

![The first eight moods](previews/moods.jpg)

![Thunderstorm, windy day, cloudy afternoon and light drizzle](previews/weather.jpg)

</details>

| Mood | Sky | Weather | Music |
|---|---|---|---|
| Moonlit snowfall | Night | Snow and dim stars (November to February only) | Night |
| Firefly night | Night | Fireflies and stars | Night |
| Northern lights | Night | Aurora and stars | Dreamy |
| Soft rain | Dusk | Rain and mist | Rain |
| Misty morning | Dawn | Mist and some pink petals | Dreamy |
| Spring breeze | Day | Pink petals and wind that pushes the flowers | Bright |
| Golden hour | Dusk | Gold petals and some fireflies | Warm |
| First light | Dawn | Pale gold petals and stars that fade | Bright |
| Thunderstorm | Night | Heavy rain, mist, clouds and wind. Lightning occurs after some seconds. Thunder follows each lightning flash | Rain |
| Windy day | Day | Strong wind bends the bouquet. Leaves and clouds move across the sky | Bright |
| Cloudy afternoon | Day | Slow clouds and a light wind | Dreamy |
| Light drizzle | Dawn | Light rain, mist and clouds | Rain |

### 2.6 Special days

On some days, the site changes for the occasion:

- The mood agrees with the day.
- The flowers of the day go into the bouquet.
- A message for the day shows when the page loads.
- If the music is on, a short tune for the day plays approximately each minute.

<img src="previews/festivals.gif" alt="Eid with a moon and lanterns, Lunar New Year with red lanterns and fireworks, Makar Sankranti kites, and Navratri garlands" width="440">

<sub>Eid, Lunar New Year, Makar Sankranti and Navratri.</sub>

<details>
<summary>Images of each special day</summary>
<br>

![Diwali, Holi, Christmas and New Year](previews/days.jpg)

![Birthday, Eid, Lunar New Year, Makar Sankranti, Raksha Bandhan and Navratri](previews/festivals.jpg)

</details>

| Day | Dates | Result | Added flowers |
|---|---|---|---|
| Your birthday | Set in the code. Refer to [Customize the site](#9-customize-the-site) | Golden hour, confetti, a [cake](#27-birthday-cake), and your name in fireworks | Roses, tulips, marigolds |
| New Year | 31 December and 1 January | Fireworks at night. The number of the new year shows in fireworks | Marigolds |
| Makar Sankranti and Pongal | 13 to 15 January | Kites with long tails fly in a light wind | Sunflowers, bells of Ireland, marigolds |
| Lunar New Year | The day before and the day | Red lanterns, fireworks and pink petals | Roses, marigolds |
| Valentine's Day | 14 February | Red petals at golden hour | Roses, tulips |
| Eid al-Fitr | From the day before to the day after | A crescent moon and gold lanterns at night | Peonies, orchids, lotus |
| Holi | The day before and the day | Clouds of color and pink petals. A click on a flower puts colored powder on the petals for some seconds | Tulips, daisies |
| Raksha Bandhan | The day before and the day | The gold ribbon changes into a red and gold rakhi thread | Daisies, carnations |
| Navratri | The nine nights before Dussehra | Marigold garlands across the sky and a row of diyas | Marigolds, lotus |
| Dussehra | The tenth day | Marigold garlands and fireworks | Marigolds, gladiolus |
| Diwali | The day before and the day | Six diyas with flames that move, and fireworks | Marigolds, lotus |
| Christmas | 24 and 25 December | Colored lights and snow | Lilies, baby's breath, eucalyptus |
| Congratulations | Sent bouquets only | The word "Congrats!" in fireworks, and confetti | |
| Get well soon | Sent bouquets only | Soft rays of morning light | |

Diwali, Holi, Eid, Lunar New Year, Raksha Bandhan and Navratri use lunar calendars. Thus, the code has a list of dates for each year until 2030. Different sources can give dates with a difference of one day. For this reason, most special days continue for two days. Eid continues for three days.

### 2.7 Birthday cake

<img src="previews/birthday.gif" alt="The candles go out one at a time. Then confetti and the name in fireworks" width="420" align="right">

On a birthday, a small cake made of points shows near the bouquet. The cake has five candles.

To blow out the candles, do one of the steps that follow:

- Tap a candle. The candle goes out with a soft sound.
- Click **🎤 Blow out the candles**. Then blow into the microphone. The candles go out one at a time.

When all the candles are out, confetti shows. After 30 seconds, the candles start to burn again.

The browser measures only the loudness of the sound. The browser does not record or send the sound. The microphone stops when all five candles are out, or after 15 seconds.

<br clear="right">

### 2.8 Music

The site does not use recorded music. A small synthesizer in the browser writes the music while it plays. Thus, the site has no audio files.

The music has three parts:

- **Pad:** Warm, detuned waves under a filter. The filter opens and closes slowly.
- **Bass:** A soft sine wave on the root note of each chord.
- **Melody:** A sound similar to a bell. The melody moves through the scale and stops between phrases. Thus, the melody does not repeat.

Each type of music has its own key and speed:

| Music | Key | Tempo | Chords |
|---|---|---|---|
| Bright | C major | 84 BPM | Cadd9, G, Am7, Fmaj7 |
| Night | D dorian | 64 BPM | Dm7, G6, B♭maj7, Am7 |
| Dreamy | F lydian | 70 BPM | Fmaj7, G/F, Em7, Am7 |
| Rain | A minor | 68 BPM | Am7, Fmaj7, Cmaj7, G6, with the sound of rain |
| Warm | E♭ major | 76 BPM | E♭maj7, Cm7, A♭maj7, B♭sus4 |

The flowers also make sounds:

- **Mouse pointer on a flower:** A soft note.
- **Wind:** The sound of wind and some chimes.
- **Water:** The sound of drops.
- **Midas mode:** A sound that rises.
- **Dry flowers:** The music becomes dull until the flowers receive water.
- **Thunder:** A low sound after each lightning flash.

On special days, a short tune plays approximately 5 seconds after the music starts. Then the tune plays again approximately each minute. "Happy Birthday", "Jingle Bells" and "Auld Lang Syne" are in the public domain. The other tunes are original and were written for this site.

Browsers let a page play sound only after a click. Thus, to start the music, click **Music** at the top of the page. The browser keeps a record of your selection for the next visit.

### 2.9 Send a bouquet

![Send a bouquet](previews/send.jpg)

To send a bouquet, do the steps that follow:

1. Click **Send someone a bouquet**.
2. Select one or more wishes. Each wish adds its own flowers:

   | Wish | Flowers | Wish | Flowers |
   |---|---|---|---|
   | Good luck | Sunflowers, bells of Ireland | Joy | Tulips |
   | Prosperity | Peonies, orchids | Calm | Lavender |
   | Success | Gladiolus | Thanks | Carnations |
   | New beginnings | Marigolds | Peace | Lilies, baby's breath |
   | Healing | Eucalyptus | Blessings | Lotus |
   | Love | Roses | Friendship | Daisies |

3. Type the name of the receiver. This step is optional.
4. Type your name. This step is optional.
5. Type a note of a maximum of 160 characters. This step is optional.
6. If the bouquet is for an occasion, select the occasion.
7. Click **Grow the bouquet**. The page shows the bouquet that the receiver will see.
8. To make a different arrangement of the same flowers, click **Rearrange**.
9. To change the words, click **Edit**.
10. Copy the link. On a phone, you can use **Share**.

If you select an occasion, the bouquet shows the sky, effects and tune of that day on all dates. The message on the page also includes the occasion, for example "Arush sent you a birthday bouquet". A birthday bouquet has the cake, and it shows the name of the receiver in fireworks.

All combinations of wishes make a full bouquet. If a position in the bouquet has no applicable flower, the site uses a selected flower or leaves.

### 2.10 Open a gift

<img src="previews/gift.gif" alt="Paper made of points opens like petals. The bouquet opens and the note shows" width="440">

A bouquet link shows the steps that follow:

1. **The gift arrives wrapped.** Paper made of points covers the bouquet. A gold bow and a label with the text "For Priya" are on the paper. The bouquet sets the color of the paper.
2. **The gift waits.** The paper moves up and down slowly. Each few seconds, it moves from side to side.
3. **Tap the gift to open it.** The paper opens in eight parts, as petals do. Then the parts become dust. The stems grow and the flowers open. The label text changes to "Hi Priya!" and the note shows below it.
4. **The music starts.** The music starts with a soft sound. If the receiver stopped the music before, the music does not start.

Some chat applications cut long links. If the link is not complete, the page shows a message and a new bouquet. The page ignores a period or a bracket at the end of the link.

```mermaid
sequenceDiagram
  participant S as Sender
  participant L as The link
  participant R as Receiver
  S->>S: Selects wishes, names and a note
  S->>L: The link holds the seed, the wishes and the words
  L->>R: bouquet.html opens and shows a preview
  R->>R: Sees the wrapped gift and taps it
  R->>R: The paper opens, the bouquet opens, the note shows
  R-->>S: "Send one back" (the names are already filled in)
```

### 2.11 Postcards

<img src="previews/postcard.jpg" alt="A postcard of a sent bouquet" width="300" align="right">

Click **Save postcard** to make an image of the bouquet. The image is 1080 × 1350 pixels. This shape is correct for Instagram and WhatsApp.

The postcard includes these items:

- the same sky as the page
- the bouquet and the butterflies on it
- the heading in points
- the note and the wishes
- a small maker's mark

On a phone, the share menu opens. On a computer, the file downloads, for example as `bouquet-for-priya.png`.

<br clear="right">

### 2.12 The garden

<img src="previews/garden.gif" alt="A purple tulip goes into the garden. It grows from the grass and its label shows the line of the visitor" width="440">

The **Leave your trace** button on the main page opens `garden.html`. This page shows a field of flowers at night. Visitors put all the flowers in the field.

To put a flower in the garden, do the steps that follow:

1. Click **Plant a flower**.
2. Select one of the 15 flowers.
3. Select a color.
4. Type your first name. This step is optional.
5. Select a line of text, for example "Keep blooming." or "Hello, stranger.".
6. Click **Plant it**. The flower grows from the grass, and you hear a small chime.

To read the flowers of other visitors, put the mouse pointer on a flower. On a phone, tap the flower. The label shows the flower, the name of the visitor, the line of text and the date.

The browser keeps a record of your flowers. To find your flower again, click **Find my flower**. The label of your flower shows "You".

If the garden is wider than the screen, drag the garden to the left or to the right. You can also use the arrow keys or a trackpad.

Visitors select from a fixed list of lines. A first name can contain only letters. Thus, it is not necessary to read each message. Each visitor can put three flowers in the garden each day. The garden keeps the 500 newest flowers. The owner can remove flowers. Refer to [Set up the garden](#8-set-up-the-garden).

If the garden has no connection to the database, the garden continues to operate:

- A note on the page tells you that the garden has no connection.
- Some example flowers show. Each example flower has a label.
- New flowers stay only on your device.

This condition also occurs when you run the site on your computer.

### 2.13 Link previews

When you send a link to the site, chat applications show an image and a title. Examples are WhatsApp, iMessage, Instagram, X and Slack.

| The site | A sent bouquet | The garden |
|---|---|---|
| ![Site preview](og.png) | ![Gift preview](og-gift.png) | ![Garden preview](og-garden.png) |

Bouquet links go through a small page, `bouquet.html`. Thus, each bouquet link has its own preview, and the preview does not show the contents. Then the small page sends the visitor to the bouquet. The postcard code made the preview images.

### 2.14 Lite version for older devices

![Full and lite versions](previews/lite.jpg)

On older devices or devices with low power, the site uses a lighter version. The lighter version looks almost the same as the full version.

The lite version has these changes:

- 45% of the points, with larger points
- no antialiasing, and standard resolution
- fewer connection lines
- no film grain, and no blur behind the buttons

The lite version starts immediately on devices with these conditions:

- 2 GB of memory or less
- two processor cores or fewer
- Data Saver on

On other devices, the lite version starts automatically if the page shows fewer than approximately 30 frames each second. The page does not load again.

### 2.15 Secrets

<details>
<summary>Spoilers</summary>

<br>

<img src="previews/midas.gif" alt="Midas mode: the bouquet turns and becomes gold" width="380"> <img src="previews/sail.gif" alt="A small boat made of points moves across the bottom of the page" width="380">

**Midas mode.** To start Midas mode, do one of the steps that follow:

- Type ↑ ↑ ↓ ↓ ← → ← → B A.
- Push and hold the gold ribbon for more than one second. A gold ring fills while you hold. Phones vibrate.

In Midas mode, the bouquet turns and bursts. All items become gold: the flowers, the butterflies, the name and the sky. Gold falls as snow does. Clicks make larger bursts. To stop Midas mode, do the same step again.

**The tip.** After 75 seconds, a note gives a hint about the secret. On a computer, the note tells you about the Konami code. On a phone, the note tells you to hold the ribbon. A second hint shows after four minutes. After you find Midas mode, the tips stop.

**The small boat.** Type **rush** on the page. On a phone, tap **Hi!** five times. A boat made of points moves across a sea of dots. The bells play five notes: A D G E A. These notes are the name A-R-U-S-H in the French musical cipher.

**A constellation.** Look at the top left of a night sky. Some of the stars are not at random positions.

**The gardener.** One flower in the garden is gold. It is the first flower in the garden. To go to this flower, type **rush** on the garden page.

**View source.** The top of each page has a note. The main page also has a small illustration of flowers.

**The console.** Open the developer tools on the main page, the garden or the 404 page. A message shows. On the main page, a flower made of text also shows.

**The door of the gardener.** The server of the garden sends a message for `/api/garden?hello`.

**The maker's mark.** A dim ﹏𓊝﹏ is in the corner of each page and on each postcard.

<img src="previews/hold.jpg" alt="A hand holds the gold ribbon" width="360">

</details>

## 3. Icons and brand

![The app icon, the mark and the favicon at tab sizes](previews/brand.png)

**Favicon and app icons.** The icon is a flower with five petals. Pink dots make the petals and gold dots make the center. Thus, the browser tab looks the same as the page.

The site has these icon files:

- an SVG icon for modern browsers
- an `.ico` file for older browsers
- an Apple touch icon
- 192 px and 512 px icons, and a maskable icon for Android

The file `site.webmanifest` lists the icons. Thus, you can add the site to the home screen of a phone. The site then opens on the full screen.

**The mark.** ﹏𓊝﹏ is a small boat between two waves. The boat is the Egyptian hieroglyph 𓊝. The code holds the boat as a vector outline. Thus, the mark shows correctly on all devices, also on phones that have no hieroglyph font. The mark shows in the corner of each page, on postcards, on the secret boat and in the night sky.

**404 page.** If a link is broken, the 404 page shows. The page shows one flower made of points. The flower bends down and drops a petal from time to time. Two buttons go back to the bouquet and to the garden. Vercel, Netlify and GitHub Pages show a `404.html` file in the root folder automatically.

<img src="previews/404.jpg" alt="The 404 page: a flower made of points bends down below the words This page wilted" width="520">

## 4. Run the site on your computer

It is not necessary to install or build the site.

1. Clone the repository:

   ```bash
   git clone https://github.com/404rush/bouquet.git
   ```

2. Go into the folder:

   ```bash
   cd bouquet
   ```

3. Open `index.html` in a browser. Alternatively, start a local server:

   ```bash
   python3 -m http.server 8000
   ```

4. If you started a local server, open `http://localhost:8000` in a browser.

All features operate on your computer, except link previews. Link previews operate only when the site is online.

## 5. URL parameters

To show a specified condition, add these parameters to the address.

| Parameter | Example | Result |
|---|---|---|
| `mood` | `?mood=storm` | Sets a mood: `snow`, `fireflies`, `aurora`, `rain`, `mist`, `breeze`, `golden`, `dawn`, `storm`, `windy`, `cloudy`, `drizzle` |
| `day` | `?day=eid` | Shows a special day: `birthday`, `newyear`, `sankranti`, `lunarny`, `valentine`, `eid`, `holi`, `rakhi`, `navratri`, `dussehra`, `diwali`, `christmas`, `congrats`, `getwell` |
| `sky` | `?sky=night` | Sets the sky color: `dawn`, `day`, `dusk`, `night` |
| `snow` | `?snow=1` | Sets snow on (`1`) or off (`0`) |
| `seed` | `?seed=99` | Shows a specified bouquet on the main page |
| `lite` | `?lite=1` | Sets the lite version on (`1`) or off (`0`) |
| `open` | `?open=1#b=…` | Shows a sent bouquet without the paper |
| `#b=` | `#b=eyJ2Ijo…` | Holds a sent bouquet. The Send button makes this value |

You can use more than one parameter, for example `index.html?day=holi&seed=12`.

The garden has one parameter: `garden.html?admin=YOUR_KEY`. This parameter shows the remove buttons. Refer to [Set up the garden](#8-set-up-the-garden). The page removes the key from the address bar immediately. The page keeps the key only for that browser tab.

## 6. Project structure

```
.
├── index.html        the main site: markup, styles, flower code, shaders, music
├── garden.html       the shared garden page
├── bouquet.html      the share page for sent bouquets (link preview, then the bouquet)
├── 404.html          the page for broken links
├── api/
│   └── garden.js     the server function of the garden (Vercel and Upstash Redis)
├── package.json      tells Vercel that the function uses JavaScript modules
├── .vercelignore     keeps the README clips out of the deployment
├── og.png            the link preview for the site, 1200 × 630
├── og-gift.png       the link preview for sent bouquets, 1200 × 630
├── og-garden.png     the link preview for the garden, 1200 × 630
├── favicon.svg       the tab icon (favicon.ico for older browsers)
├── apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png
├── site.webmanifest  the name, colors and icons for the home screen
├── mark.svg          the ﹏𓊝﹏ mark as a vector
├── humans.txt        the name of the person who made the site
├── previews/         the images and clips for this README
└── README.md
```

The file `garden.html` has its own copy of the flower code from `index.html`. If you change the flower code in `index.html`, make the same change in `garden.html`.

The script in `index.html` has these parts, from the top to the bottom:

1. Mathematical functions and the point buffers.
2. Shape functions (`addSurf`, `arcPetal`) and one function for each flower.
3. The flower meanings and the bouquet layout (`buildScene`).
4. Sky effects, the gift paper, the link code and the name in points.
5. The music engine (`Music`).
6. The WebGL setup and the other features: shaders, moods, special days, actions, postcards, butterflies, the cake, hand tracking, secrets, tips and the render loop.

The outline of the mark and its functions (`MARK`, `drawMark`, `markPoints`) are near the top, after the mathematical functions.

## 7. Deploy the site

The site is a static site. Thus, all hosts can serve it, for example GitHub Pages, Vercel, Netlify, Cloudflare Pages or a web server.

To deploy the site, do the steps that follow:

1. Upload all files to the root of your site. Do not upload the `previews` folder. This folder is only for the README.
2. Replace `arushgiri.xyz` with your address in the HTML files. Link previews must have full URLs:

   ```bash
   sed -i 's#https://arushgiri.xyz#https://example.com#g' index.html bouquet.html garden.html
   ```

3. Put the site link and a bouquet link into a chat application.
4. Make sure that the previews show correctly.
5. If an old preview shows, use the Facebook Sharing Debugger or the LinkedIn Post Inspector to update it.

> **Note:** `bouquet.html` must be in the same folder as `index.html`.

> **Note:** "Clean URL" settings do not cause problems. The bouquet data is after the `#` in the link, and redirects keep it.

> **Note:** On hosts other than Vercel, all features operate, except the shared part of the garden. The garden then keeps new flowers only on the device.

## 8. Set up the garden

The garden must have a database for the flowers. It uses one small Vercel function (`api/garden.js`) and an Upstash Redis database. The free plans are sufficient for a personal site.

To set up the garden, do the steps that follow:

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import the GitHub repository. Keep the default settings. The site has no framework and no build command.
3. In the Vercel project, open **Storage**.
4. Create an **Upstash for Redis** database with the free plan.
5. Connect the database to the project. This step adds the connection data as environment variables.
6. Open **Settings → Environment Variables**.
7. Add the variable `ADMIN_KEY`. Use a long random string as the value.
8. Add the variable `SALT`. Use a different random string as the value.
9. Deploy the project again.
10. Open `/garden.html`.
11. Make sure that the note about the connection does not show.
12. Make sure that the counter shows "0 flowers so far".

> **CAUTION:** KEEP THE `ADMIN_KEY` VALUE PRIVATE. A PERSON WITH THIS KEY CAN REMOVE FLOWERS FROM THE GARDEN.

The function accepts two sets of variable names:

- `KV_REST_API_URL` and `KV_REST_API_TOKEN`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`

| Variable | Value | Purpose |
|---|---|---|
| `ADMIN_KEY` | A long random string. Keep it private | Lets you remove flowers |
| `SALT` | A different random string | Prevents a link between the daily limit and the network address of a visitor |

**Remove a flower:**

1. Open `garden.html?admin=YOUR_KEY`.
2. Click the flower.
3. Click **Remove this flower**.
4. Click **Remove this flower** again to confirm.

**Do a test of the garden on your computer:**

1. Run `npx vercel link`.
2. Run `npx vercel env pull`.
3. Run `npx vercel dev`. The function then operates on your computer with the same variables.

With a usual static server, the garden keeps new flowers only on your device.

| Request | Result |
|---|---|
| `GET /api/garden` | Sends the 500 newest flowers. The newest flower is first |
| `POST /api/garden` | Adds one flower: `{ "k": "tulip", "c": 3, "n": "Arush", "l": 2 }` (type, color, first name, line) |
| `DELETE /api/garden?id=…` | Removes one flower. The request must have the `x-admin-key` header |

The function examines each field. It compares the field with the lists that the page uses. It accepts names that contain only letters, in all alphabets. A hidden form field stops most automated programs. Each visitor can add three flowers each day.

## 9. Customize the site

| Change | Edit this item in `index.html` |
|---|---|
| Show your birthday | Set `const BIRTHDAY = '07-21';` (month and day) |
| Show the special days after 2030 | Add dates to the lists `DIWALI`, `HOLI`, `EID`, `LUNAR_NY` and `RAKHI` as `'YYYY-MM-DD'`. Add start and end dates to `NAVRATRI`. The end date is Dussehra |
| The sky, flowers or tune of a special day | The `DAYS` table |
| The occasions in the send form | `OCCASIONS` and `OCC_PHRASE` |
| The meaning of a flower | The `INFO` table |
| Add or change a mood | The `MOODS` list: sky, weather, light, petal color and music |
| The music | `MODES` in `Music`: tempo, root note, scale, density and chords |
| The default flowers | `freshBouquet()` |
| The time before the flowers become dry | The 30 second check in `update()` |
| The time of the secret tips | `TIPS_AT` (in seconds) |
| The lines in the garden | `LINES` in `garden.html`, and the number `LINES` in `api/garden.js`. Add new lines only at the end. Each flower keeps the position of its line in the list |
| The daily limit and the size of the garden | `PER_DAY` and `MAX` in `api/garden.js` |

## 10. How the site works

### 10.1 General view

```mermaid
flowchart LR
  subgraph JS["JavaScript makes these items one time"]
    A[Flower functions] --> B[Points: position, color, flower id]
    S[Seed] --> A
  end
  B --> G[(GPU buffers)]
  subgraph GPU["The GPU does this work for each frame"]
    G --> V[Vertex shader: movement, bloom, wind, dry flowers, highlight, gold]
    V --> C[Transparent canvas]
    K[Sky layer: stars, snow, rain, leaves, fireworks, diyas, lanterns, moon, kites, garlands, cake] --> C
    W[Gift paper] --> C
    F[Butterflies] --> C
  end
  C --> P[Page]
  CSS[CSS sky, aurora, mist, clouds, light rays, grain] --> P
  X[2D layer: lightning and your hand] --> P
  M[Music engine: Web Audio] -.-> P
  H[Camera and hand tracking, only on request] -.-> X
```

### 10.2 Flowers from surfaces

Each petal, leaf and bell is a surface `pos(u, v)`. The value `u` goes from the base to the tip. The value `v` goes across the width.

The code makes each surface in three steps:

1. **Sample:** The code selects thousands of random `(u, v)` pairs. It puts a point at each pair.
2. **Direction:** The code moves a small distance along the surface. Thus, it finds the direction of the surface.
3. **Shade:** The code makes each point bright or dark. The value agrees with the angle to a fixed light. Some random points are brighter. These points make the sparkle.

One function, `arcPetal`, makes most petals. A petal leaves the center at the angle `tilt`. It bends by the value `curl` along its length. Thus, its center line is an arc:

```
r(u) = r0 + L · (sin(tilt + curl·u) − sin(tilt)) / curl
z(u) = z0 − L · (cos(tilt + curl·u) − cos(tilt)) / curl
```

The width is `W · L · sin(π · u^we)^wp`. The values `we` and `wp` make a petal round (peony) or pointed (sunflower). The function also adds a cup shape, a ruffled edge, a bend and a twist. With different values, the same function makes a peony, a rose, a tulip, a gladiolus, a carnation or a lotus.

Other parts use different functions:

- **Centers of sunflowers and daisies:** Seeds on the golden angle (137.5°).
- **Stems:** Quadratic Bézier curves.
- **Bells:** Surfaces of revolution.
- **Eucalyptus leaves:** Discs with a cup shape.
- **Lavender and baby's breath:** Small groups of points.

### 10.3 Same seed, same bouquet

One small number generator makes all random values. Thus, a seed always makes the same bouquet. For this reason, a link can hold a full bouquet.

The layout has fixed positions:

- four large heads and three small heads
- four tall spikes at the rear
- two side sprays and one cascade
- a maximum of two more heads, and some light fillers

The selected wishes set the flower at each position. The seed sets the sequence and changes the positions by small distances. New flowers do not change older links. Each older link makes the same bouquet as before.

### 10.4 Animation on the GPU

After the code makes the points, JavaScript does not change them. The vertex shader makes all movement. It uses some values that the page sends for each frame.

| Effect | Method |
|---|---|
| Movement in light wind | Two layers of smooth sine movement. The movement agrees with the position of each point. Thus, adjacent points move together |
| Bloom | The stems become larger from the ribbon. Then each flower becomes larger from its center. The flower id sets the time |
| Wind | Eight wind slots (position, direction, force and start time). The points move away and then move back. The total force has a limit |
| Dry flowers | A table on the GPU holds the center and type of each flower. Heads bend down, spikes bend out and colors become brown |
| Highlight | The id of the selected flower makes it bright. All other flowers become dim |
| Midas | Each color changes to a gold color |
| Water | A pale blue band moves down the bouquet |
| Holi powder | Each wind slot has a color. The color goes onto adjacent points and then fades |

The gift paper and the butterflies have their own small shaders. The paper parts turn around hinges at the ribbon. The butterfly wings fold around the body. The page sends the wing angle for each frame.

### 10.5 Sky effects

All sky items are one more group of points. Each point has a type number. One shader moves each type in its own way. For example, snow falls, rain moves with the wind and lanterns go up.

Each effect has a strength. The strength changes slowly to its target value. Thus, moods and special days fade in and fade out.

The page draws lightning on a flat canvas above the bouquet. The lightning is an irregular line from the top of the sky with some branches. A white flash covers the page. After a short time, the sound of thunder plays. A stronger flash makes a louder sound.

The page writes words in fireworks in three steps. First, it writes the word on a hidden canvas. Then it samples the pixels. Then each spark moves from one point to its position in the letters.

### 10.6 Hand tracking

The **Wave** button loads the MediaPipe hand landmarker from a CDN. Then the browser reads the camera. For each new frame, the hand landmarker sends 21 points on the hand.

The page then does these steps:

1. It makes a mirror image of the points. It puts the points on the screen. Thus, when your hand moves to the right, the points also move to the right.
2. It measures the speed of the palm. A quick movement makes wind in the same direction.
3. It examines the distance from the four fingertips to the wrist. If the hand is open and stationary, the page makes a light wind.
4. It examines the thumb and the index finger. If they touch above the ribbon, the page starts the hold on the ribbon.

The gestures are in a separate function. The function accepts lists of points. Thus, the tests can use artificial hands and do not use a camera.

### 10.7 The garden

The garden can have hundreds of flowers. All of them at full detail would be too many points. Thus, the garden makes each type of flower one time and keeps it as a template.

The code mixes the points of each template in a random sequence. Thus, each part of the template is an equal sample of the full flower. Each flower of a visitor is a copy of a part of a template. The copy has a different size, a small turn and a position in the field.

If the garden has few flowers, each copy is a larger part of the template. Thus, a small garden has the same detail as the bouquet, and a full garden stays fast.

The id of each flower sets its position. The code puts older flowers first. Thus, a flower keeps its position when the garden becomes larger.

Grass and fireflies are points in the same buffer. One draw call shows the full field. A new flower grows from its stem upward. The code hides the points above a height, and the height increases for some seconds.

### 10.8 Find the flower below the mouse pointer

Each flower has a center and an oval size. The page projects these values onto the screen with the same mathematics as the shader. Then it selects the flower below the mouse pointer. It selects flowers near the front first. Then it puts the label above the flower.

### 10.9 The name in points

The page writes the heading on a hidden canvas. Then it samples the canvas each two pixels. Each pixel with color becomes a particle on a spring. The mouse pointer pushes the particles away. When the text changes, the new particles start at the positions of the old particles. Thus, the words change shape smoothly.

### 10.10 The music engine

```mermaid
flowchart LR
  Pad[Pad: detuned saw waves and a filter] --> Mix[Master]
  Bass[Bass: sine wave] --> Mix
  Mel[Melody: FM bells] --> Bus
  Bus --> Mix
  Bus --> Rev[Reverb: 3.4 s impulse]
  Bus --> Echo[Echo with feedback]
  Echo --> Rev --> Mix
  Rain[Rain sound] --> Mix
  Mix --> LP[Low-pass filter for dry flowers] --> Comp[Compressor] --> Out[Speakers]
```

- **Schedule:** The scheduler sets each note 0.7 seconds before it plays. It uses the audio clock. Thus, the time stays correct when the page is busy. If the page stops for a short time, the scheduler does not play the notes that it did not play.
- **Limits:** A maximum of 36 sounds play at the same time. Effects have a limit of 20. Thus, the music always has space.
- **Clean-up:** Each sound disconnects itself when it stops.

### 10.11 Links, postcards and previews

- **Links:** A sent bouquet is a small JSON object (seed, wishes, receiver, sender, note). The link holds it as URL-safe base64 after `#b=`. When a link opens, the page examines and cuts each field to its limit. The page shows the words only as plain text.
- **Postcards:** The page makes the WebGL canvas larger for a short time. It draws one frame and copies it. Then it sets the canvas back before the screen changes. Then it adds the sky, the glow and the words.
- **Preview images:** The postcard code made `og.png` and `og-gift.png` in a landscape layout.

## 11. Performance and browser support

| Item | Full | Lite |
|---|---|---|
| Points in a bouquet | approximately 265,000 to 437,000 | approximately 120,000 to 200,000 |
| Gift paper | approximately 63,000 points | approximately 35,000 points |
| Sky effects | 3,788 points | the same |
| Butterflies | 3 butterflies of approximately 4,200 points | 2 butterflies of approximately 2,300 points |
| Time to make a bouquet | less than 0.5 seconds on a laptop | less |
| Main page | approximately 185 KB | |
| Garden | a maximum of approximately 600,000 points | a maximum of approximately 260,000 points |
| Garden page | approximately 80 KB | |

- **Browsers:** The site operates in current Chrome, Edge, Firefox and Safari, on computers and on phones.
- **Requirements:** WebGL 1. The music also must have the Web Audio API.
- **Animation:** When the tab is hidden, the music stops. The page does not calculate items that are not necessary. For example, if no wind blows, the page does not calculate wind.
- **Wave mode:** Wave mode must have a camera and a browser with WebAssembly. Wave mode operates on phones, but a laptop gives better results.

<img src="previews/mobile.jpg" alt="The site on a phone at night with snow" width="260">

## 12. Accessibility

- **Reduced motion:** If the device asks for reduced motion, the animation becomes four times slower. The page does not show the bloom animation or the turn. The background movement stops.
- **Screen readers:** The bouquet has a full text description. The heading is real text below the points. Each control has a label.
- **Keyboard:** All features operate with a keyboard. The send form is a dialog. The Esc key closes the dialog. The space bar stops the animation.
- **No WebGL:** If the browser does not have WebGL, the page shows a message in plain words.
- **No camera or microphone necessary:** Each gesture has a mouse and touch alternative. Click for wind. Hold the ribbon for Midas mode. Tap the candles to blow them out.
- **The garden:** You can read the flowers with the mouse pointer, a tap or a screen reader. The label is a live region. The arrow keys move along the field. The Esc key closes a label.

## 13. Privacy

- **No tracking:** The site has no analytics and no cookies. The main page does not connect to a server.
- **No location:** The site does not use real weather data. Thus, the site does not ask for your location.
- **Camera and microphone:** The site uses them only after you click **Wave** or **Blow out the candles**. The browser operates on the data on your device. The site does not record or send the data. The camera and microphone stop when you stop the feature.
- **Browser storage:** The site keeps a small number of values in your browser:
  - the music setting
  - the last mood, to prevent the same mood two times in sequence
  - a record that you found the secret
  - your flowers in the garden, so that you can find them again
- **Sent bouquets:** The words are only in the link, after the `#`. Browsers do not send this part of a link to a server.
- **The garden:** The server keeps only the data on the flower: the type, the color, the line, the first name (optional) and the date.

The garden server uses a code to apply the daily limit. The server makes this code from your network address, the date and a secret value. The code is one-way. Thus, nobody can find your address from the code. The server deletes the code after 24 hours. The server does not keep your network address.

## 14. Possible changes in the future

- **Real weather, if the visitor agrees:** A button for local weather, for example with Open-Meteo. The default weather stays artificial.
- **Seasons in the garden:** Snow on the field in winter, and leaves that fall in autumn.
- **More special days:** Onam, Baisakhi, Ganesh Chaturthi and Hanukkah.
- **Garden postcards:** An image of your flower in the garden.

## 15. Credits

Arush Giri ([@404rush](https://github.com/404rush)) made this site.

The meanings of the flowers come from Western, Chinese and Indian traditions. The code in `index.html` makes all items on the page: the flowers, the sky, the butterflies, the music and the gift paper.

The hand tracking uses [MediaPipe](https://github.com/google-ai-edge/mediapipe) by Google (Apache 2.0). The browser loads it from [jsDelivr](https://www.jsdelivr.com/). The boat in the mark comes from [Noto Sans Egyptian Hieroglyphs](https://fonts.google.com/noto/specimen/Noto+Sans+Egyptian+Hieroglyphs) (SIL Open Font License). [Upstash](https://upstash.com/) on [Vercel](https://vercel.com/) keeps the garden data.

© 2026 Arush Giri. All flowers, music, the garden, the icons and the mark were made for this site.

<p align="right"><img src="mark.svg" alt="﹏𓊝﹏" width="64"></p>

<!-- ﹏𓊝﹏ made by Arush Giri (rush) · github.com/404rush · if you read this, hello -->
