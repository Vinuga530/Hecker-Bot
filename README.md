# Hecker-Bot

Hecker-Bot is a Node.js WhatsApp bot based on KnightMD-Bot. It includes
commands for group moderation, message and status tools, stickers, media
downloads, AI responses, GIFs, news, weather, and other utilities.

## Requirements

- Node.js 18 or newer
- npm
- A WhatsApp account to link with the bot

Some media features may also need external API credentials or media utilities
installed on the host.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and fill in the values for the features you
   plan to use.
3. Start the bot with `npm start`.
4. Link WhatsApp using the QR code, or set `BOT_PHONE_NUMBER` or
   `OWNER_NUMBER` to request a pairing code for that number.

The WhatsApp authentication session is stored locally in `session/`. Keep it
private and do not commit it.

## Configuration

Secrets and personal configuration belong in `.env` or the hosting
environment—not in source files, documentation, or commits. `.env` is ignored
by Git; `.env.example` documents the supported variable names without values.
API credentials are optional unless you use the feature that needs them.

See [API's Used.md](<API's Used.md>) for the external services used by the bot.

## Commands

Commands are implemented in `commands/`. Use the bot's help command in
WhatsApp to see the available commands and their usage.

## License

See [LICENSE](LICENSE).
