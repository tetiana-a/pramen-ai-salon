# Pramen: AI booking assistant for hair studios

Landing page and interactive demo for an AI receptionist that answers clients in chat, quotes a price from the studio's price list, offers free slots and leaves the final decision to the stylist. The site is in Czech.

**Live site:** https://tetiana-a.github.io/pramen-ai-salon/

![Hero](docs/uvod.jpg)

## What the site shows

- **Playable booking.** Visitors choose a service as the client, confirm it in the stylist's cabinet and see the slot appear in the calendar. All data is made up and nothing is sent.
- **Living hero photo.** A WebGL shader moves the hair, adds depth parallax and copper dust.
- **3D hair.** 9,500 strands (about 4,000 on phones) drawn in raw WebGL 2 and reacting to the pointer.
- **3D photo ring, floating glass cards and iPhone-style liquid-glass buttons** built with CSS 3D and backdrop filters.
- **Glass droplets** in the hero that refract the photo behind them in real time.
- **Time calculator** and an enquiry form that prepares a Telegram message. The form stores and sends nothing by itself.

![Booking demo](docs/ukazka.jpg)
![Features](docs/funkce.jpg)
![Gallery](docs/galerie.jpg)

## The bot behind it

| Part | Technology |
|---|---|
| Orchestration | n8n, 50+ nodes |
| Conversation | AI agent with one booking tool; prices and rules come from settings |
| Channels | Two Telegram bots: one for clients, one private cabinet for the stylist |
| Calendar | Google Calendar |

Tested live from the first message to the calendar event. Reminders, cancellations and service outages were tested in a mocked environment. The workflow itself, tokens and client data are not in this repository.

## Run it

No build step and no dependencies. Serve the folder, because the hero photo is loaded into WebGL and that does not work from `file://`:

```bash
python3 -m http.server 8000
```

## Notes

- Photos were generated with AI and do not show real clients.
- Animations stop when the visitor prefers reduced motion.

## Author

Tetiana Kotolup, AI Automation and Full-Stack Developer, Brno. [tetianakotolup.com](https://tetianakotolup.com)
