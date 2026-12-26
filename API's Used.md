# APIs Used in Knightbot-MD

This document summarizes the external APIs and HTTP services used by the project. The bot mainly requests JSON metadata or temporary media URLs and then sends the resulting text, images, audio, or video through WhatsApp.

## Media download APIs

| API/service | Used for | Data received |
|---|---|---|
| Knightbot API (`KNIGHT_API_URL`, default `https://knightbotapi.stream`) | YouTube audio/video, TikTok, Facebook, AI chat, and GPT responses | Download URLs, titles, thumbnails, and AI text |
| PrinceTech (`api.princetechn.com`) | YouTube, Twitter/X, and image enhancement | Media URLs, quality variants, titles, and enhanced images |
| Hector Worker (`yt-dl.officialhectormanuel.workers.dev`) | YouTube audio and video fallback | Audio/video URLs, titles, thumbnails, and quality information |
| Prexzy (`prexzyapis.com`) | YouTube MP3 fallback | MP3 URL and title/thumbnail metadata |
| EliteProTech (`eliteprotech-apis.zone.id`) | YouTube audio/video and Twitter/X media | Direct media URLs, titles, thumbnails, and MP3 URLs |
| Yupra (`api.yupra.my.id`) | YouTube MP3 and MP4 fallback | Download URL, title, and thumbnail |
| Okatsu (`okatsu-rolezapiiz.vercel.app`) | YouTube MP3/MP4, Spotify search, and text-to-video | Download URLs and generated media |
| Izumi (`izumiiiiiiii.dpdns.org`) | YouTube downloader fallback | Download URL and media metadata |
| HanggTS (`api.hanggts.xyz`) | Facebook video fallback | Facebook video download URLs |
| Ruhend Instagram Scraper (`ruhend-scraper`) | Instagram posts, reels, and videos | Instagram media URLs and metadata through the npm package |
| Keith API (`apis-keith.vercel.app`) | YouTube MP3 search/download | MP3 download URL |

## AI and text-generation APIs

| API/service | Used for | Data received |
|---|---|---|
| Knightbot AI (`/api/ai/chat`) | General bot chat | Generated text answer |
| Knightbot GPT (`/api/ai/gpt`) | GPT-style command responses | Generated text answer |
| Shizo (`api.shizo.top`, `shizoapi.onrender.com`) | GPT fallback, image generation, and fun-text content | AI answers, generated images, memes, quotes, dare, flirt, truth, good-night, and shayari text |
| Zell API (`zellapi.autos`) | Chatbot fallback | Generated chatbot text |
| VAPIS (`vapis.my.id`) | Gemini chatbot fallback | Generated text answer |
| Google Translate (`translate.googleapis.com`) | Primary automatic text translation | Translation arrays |
| MyMemory (`api.mymemory.translated.net`) | Translation fallback | Translated text |
| Dreaded API (`api.dreaded.site`) | Translation fallback | Translated text |

## Search, fact, and media APIs

| API/service | Used for | Data received |
|---|---|---|
| Giphy (`api.giphy.com`) | GIF search | GIF image/video URLs |
| Google Tenor (`tenor.googleapis.com`) | Emoji-kitchen image search | Combined emoji image URLs |
| Useless Facts (`uselessfacts.jsph.pl`) | Random facts | Fact text |
| Lyrics API (`lyricsapi.fly.dev`) | Song lyrics lookup | Lyrics text |
| Open Trivia Database (`opentdb.com`) | Trivia questions | Question, answers, and category |
| icanhazdadjoke (`icanhazdadjoke.com`) | Random jokes | Joke text |
| NewsAPI (`newsapi.org`) | Latest US headlines | Article title, description, and source data |
| OpenWeather (`api.openweathermap.org`) | Current weather | City, weather description, and temperature |
| GitHub (`api.github.com`) | Bot repository information | Repository metadata |

## Image and sticker APIs

| API/service | Used for | Data received |
|---|---|---|
| Some Random API (`api.some-random-api.com`) | Welcome/goodbye cards, animal and animation images, canvas overlays, and name cards | Generated PNG/JPEG image URLs |
| Siputzx (`api.siputzx.my.id`) | Remove-background and website screenshots | Processed image or screenshot URL |
| PrinceTech Remini tool | AI image enhancement | Enhanced image URL |
| Ephoto360 (`en.ephoto360.com`) | Text-effect image generation | Generated text-effect images |
| EzGIF (`ezgif.com`, `s6.ezgif.com`) | WebP-to-MP4 conversion | Uploaded file token and converted media URL |
| XTeam (`api.xteam.xyz`) | Sticker metadata/watermark support | Sticker or API response data |
| Telegram Bot API (`api.telegram.org`) | Telegram sticker set and file retrieval | Sticker metadata and downloadable Telegram files |
| Imgur, Pyro CDN, and Telegram/Telegraph CDN URLs | Default avatars, profile pictures, and static image assets | Direct image bytes or URLs |

## File upload and temporary-host services

| API/service | Used for | Data received |
|---|---|---|
| Telegra.ph (`telegra.ph/upload`) | Uploading images for temporary URLs | Hosted image URL |
| Qu.ax (`qu.ax/upload.php`) | Image upload | Hosted image URL |
| Uguu (`uguu.se/upload.php`) | Temporary file upload | File-hosting response and URL |
| Flonime (`flonime.my.id/upload`) | File upload | Hosted file response |
| WhatsApp Web update check (`web.whatsapp.com/check-update`) | Checking the WhatsApp Web client version | Update/version response |

## Configuration-only API domains

The following domains are registered in `config.js` as reusable API providers. They are legacy or shared provider entries rather than necessarily called directly by `lib/api.js`:

- `api.xteam.xyz`
- `api.dhamzxploit.my.id`
- `api.lolhuman.xyz`
- `violetics.pw`
- `api.neoxr.my.id`
- `zenzapis.xyz`
- `api.akuari.my.id`
- `apimu.my.id`
- `fg-nrtm.ddns.net`
- `bochil.ddns.net`
- `api-fgmods.ddns.net`

## API keys and configuration

Configure credentials in an untracked `.env` file or in the hosting
environment. `.env.example` lists the supported variable names without
credentials. Never commit API keys, bot tokens, WhatsApp numbers, or session
data.

The bot reads credentials from these environment variables:

- Core media APIs: `KNIGHT_API_KEY`, `MEDIA_API_KEY`, `PRINCE_API_KEY`
- AI and image APIs: `SHIZO_API_KEY`, `REMINI_API_KEY`
- Search and content APIs: `GIPHY_API_KEY`, `TENOR_API_KEY`,
  `NEWS_API_KEY`, `OPENWEATHER_API_KEY`
- Other integrations: `TELEGRAM_BOT_TOKEN`, `PIES_API_KEY`
- Legacy providers from `config.js`: `XTEAM_API_KEY`, `LOLHUMAN_API_KEY`,
  `NEOXR_API_KEY`, `VIOLETICS_API_KEY`, `ZENZAPIS_API_KEY`, `FGMODS_API_KEY`

Optional service endpoints can be set with `KNIGHT_API_URL`,
`MEDIA_API_URL`, `PRINCE_API_URL`, and `UPDATE_ZIP_URL`. Personal bot profile
values are configured with `BOT_OWNER`, `OWNER_NUMBER`, `BOT_PHONE_NUMBER`,
`BOT_AUTHOR`, `BOT_WEBSITE_URL`, `BOT_GITHUB_URL`, `CHANNEL_LINK`, and
`NEWSLETTER_JID`.

Credentials previously committed to source should be revoked or rotated; moving
them to environment variables does not remove them from repository history.

## Where data originates

1. A WhatsApp message, command, link, image, or reply is received by the bot.
2. The bot validates the command and, when needed, sends the user's text or URL to one or more external APIs.
3. The external API returns JSON or redirects to media such as MP3, MP4, GIF, image, lyrics, or a weather/fact/news response.
4. The bot selects a usable result, may try a fallback provider, and converts or downloads it when necessary.
5. The final response is sent back to the WhatsApp chat.

## Reliability model

Many commands use fallback providers. YouTube, AI chat, translation, Twitter/X, Facebook, and image-related operations commonly try another API if the first provider fails, returns no media, or returns an invalid/unsupported URL.
