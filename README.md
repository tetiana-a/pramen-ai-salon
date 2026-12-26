# Pramen: AI booking assistant for hair studios

Landing page and interactive demo for an AI receptionist that answers clients in chat, quotes a price from the studio's price list, offers free slots and leaves the final decision to the stylist. The site comes in Czech, English, Ukrainian and Russian, with a dark and a light theme.

**Live site:** https://tetiana-a.github.io/pramen-ai-salon/

![Hero](docs/uvod.jpg)

## What the site shows

- **Your salon's website in seconds.** The visitor types the salon name and picks one of four styles; a sample website shows the name at once, the assistant books a client at 22:14 and the owner confirms it. One button carries the name and style into the enquiry.
- **Playable booking.** Visitors choose a service as the client, confirm it in the stylist's cabinet and see the slot appear in the calendar. All data is made up and nothing is sent.
- **Living hero photo.** A WebGL shader moves the hair, adds depth parallax and copper dust.
- **Living hair and vault photos.** WebGL shaders move the strands, turn the vault wheel in a seamless loop and run light over the metal.
- **Fine lines.** Hair-thin ribbons in the closing section and a multicoloured thread trail behind the mouse.
- **Background that follows the music.** When the track plays, the photos, glow and lines change colour gently on the beat, on phones too.
- **Clear pricing.** A today / with Pramen comparison, three packages, and a calculator that shows the monthly cost of messaging and the payback time. Each package button fills in the enquiry.
- **Four languages and two themes.** Texts live in `i18n.js`; the choice is remembered, and `?lang=en` links straight to a language.
- **3D photo ring, floating glass cards and iPhone-style liquid-glass buttons** built with CSS 3D and backdrop filters.
- **Glass droplets** in the hero that refract the photo behind them in real time.
- **Time calculator** and an enquiry form that opens WhatsApp, e-mail or Telegram with the message ready. The form stores nothing.

![Your website preview](docs/web.jpg)
![Booking demo](docs/ukazka.jpg)
![Pricing](docs/cena.jpg)
![Features](docs/funkce.jpg)
![Gallery](docs/galerie.jpg)
![Vault](docs/bezpeci.jpg)
![Closing section, light theme](docs/kontakt.jpg)

## The bot behind it

| Part | Technology |
|---|---|
| Orchestration | n8n, 50+ nodes |
| Conversation | AI agent with one booking tool; prices and rules come from settings |
| Channels | Two Telegram bots: one for clients, one private cabinet for the stylist |
| Calendar | Google Calendar |

Tested live from the first message to the calendar event. Reminders, cancellations and service outages were tested in a mocked environment. The workflow itself, tokens and client data are not in this repository.

Fonts (Cormorant Garamond, Figtree, Onest) are served from `pisma/` under the SIL Open Font License.

## Run it

No build step and no dependencies. Serve the folder, because the hero photo is loaded into WebGL and that does not work from `file://`:

```bash
python3 -m http.server 8000
```

After changing `app.js`, `i18n.js` or `style.css`, change the `?v=` number in `index.html`, so browsers do not mix old and new files.

## Notes

- Gallery photos come from Pexels under the [Pexels License](https://www.pexels.com/license/) and are illustrative: [Katia Damyan](https://www.pexels.com/photo/blonde-woman-standing-with-arms-crossed-in-dress-19908487/), [Alexander Krivitskiy](https://www.pexels.com/photo/shallow-focus-photo-of-hair-4066506/), [Konstantin Mishchenko](https://www.pexels.com/photo/a-woman-in-black-lace-top-with-curly-hair-6100174/), [Angel Rondon](https://www.pexels.com/photo/a-woman-with-long-wavy-hair-27604284/), [cottonbro studio](https://www.pexels.com/photo/photo-of-a-person-s-hand-touching-blond-hair-7440131/). Two of them were colour graded.
- The hero photo was generated with AI. Nobody in the photos is a client.
- The hair and vault photos were supplied by the author. The music button plays or pauses the MP3 in this repository. It loads only after a click and loops without opening a video. When Web Audio is available, bass levels drive the glow, photos and lines.
- Animations stop when the visitor prefers reduced motion.

## Author

Tetiana Kotolup, AI Automation and Full-Stack Developer, Brno. [tetianakotolup.com](https://tetianakotolup.com)
