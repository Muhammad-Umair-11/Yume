# Yume — Anime Discovery Website

A responsive, front-end anime catalogue with search, genre filters, a browser-stored watchlist, and an embedded YouTube player.

## Run it

1. Extract the ZIP.
2. Open the `otaku_stream` folder.
3. Double-click `index.html` to open it in your browser.

For local development, you can also use VS Code with the Live Server extension and choose **Open with Live Server**.

No npm installation, build step, API key, database, or paid hosting is required for this starter version.

## Add an authorized YouTube video

1. Open `assets/app.js`.
2. Find the anime object you want to update.
3. Replace its `youtubeId` value with the 11-character ID from a YouTube video you own or are authorized to embed. For compilation videos, each `episodesList` entry can include a video ID and start/end timestamps.

Example:

```js
youtubeId: "dQw4w9WgXcQ"
```

The example above is only an illustration of the YouTube ID format. Replace it with your own permitted video ID.

A YouTube URL such as `https://www.youtube.com/watch?v=VIDEO_ID` contains the ID after `v=`. For a Shorts URL, use the ID after `/shorts/`.

The player uses YouTube's privacy-enhanced embed host. A video may still refuse playback if its owner has disabled embedding, if it is age/region restricted, or if YouTube otherwise does not make it available.

## Add or edit anime titles

In `assets/app.js`, edit the `anime` array. Each item has:

- `id`: unique short identifier (do not duplicate)
- `title`: title displayed in the details and watchlist
- `displayTitle`: short poster lettering
- `year`: year label
- `episodes`: episode-count label
- `genres`: one or more genres; filters use these exact names
- `description`: short summary
- `symbol`: decorative poster character
- `poster`: CSS gradient used as the poster background
- `youtubeId`: permitted YouTube video ID, or empty string

The catalogue includes three real anime entries configured with official Muse Asia YouTube uploads:

- Welcome to Demon School! Iruma-kun — Season 1 (23 chapters)
- Hyouka (23 chapters across two official compilation videos)
- Hitoribocchi no Marumaruseikatsu (12 chapters)

Episode starts are configured from the chapter timestamps in each official upload. YouTube can still block playback based on region, embedding settings, or licensing changes.

## Features

- Responsive desktop and mobile layout
- Search by title, genre, and description
- Genre filters
- Add/remove favourites in My List
- Watchlist saved in browser `localStorage`
- YouTube embedded player
- Safe placeholder when no video ID is configured
- No server-side video hosting

## Copyright and YouTube

Embedding a YouTube video does **not** automatically grant permission to distribute copyrighted anime episodes. Only add videos that you own, have permission to use, or that are officially made available for embedding. Do not bypass disabled embedding, access restrictions, or YouTube's player controls. Follow YouTube's terms and the rights holder's requirements.

## Deploy

This is a static website. You can publish the folder using GitHub Pages, Netlify, or Vercel. Upload the contents of this folder (including `index.html` and `assets/`) to your chosen static hosting provider.

## Project structure

```text
otaku_stream/
├── index.html
├── README.md
└── assets/
    ├── app.js
    └── styles.css
```

## Notes

- This starter version does not include user accounts, a server, or a shared database.
- The watchlist is saved only in the current browser on the current device.
- Google Fonts are loaded from the web; the site uses fallback fonts if unavailable.


## Hunter × Hunter (2011)

The catalogue includes 148 episode selections connected to the official Muse Asia English playlist. The player opens the YouTube playlist at the selected position. Playlist contents, order, embedding permission, and regional availability are controlled by YouTube and the rightsholder; therefore, individual episode playback cannot be guaranteed in every country or browser. The official Muse Asia Episode 001 upload is `https://www.youtube.com/watch?v=7YGFRsPMUSQ`.


## Expanded catalogue (December 2026)

The catalogue includes additional entries for BLEACH: Thousand-Year Blood War — The Calamity, Dragon Raja II: The Mourner's Eyes, Clevatess Season 2, Tomb Raider King, Saga of Tanya the Evil Season 2, The Iceblade Sorcerer Shall Rule the World II, Tojima Wants to Be a Kamen Rider, DARK MACHINE THE ANIMATION, Battle Spirits [Re] ZEKKAI NO KU, Super Psychic Policeman Chojo, and BAKI-DOU: The Invincible Samurai.

These newly added records provide episode selectors and links to official title, distributor, or streaming-information pages. They are catalogue entries, **not embedded playable streams**: no YouTube video IDs or authorized embed URLs have been verified for these episodes. Selecting an episode shows an honest placeholder and the relevant official link instead of pretending a video will play. Provider catalogues, regional rights, episode counts, and age ratings can change.


## Verified embedded episode update

- **Tomb Raider King — Episode 1** now embeds the official Crunchyroll YouTube full-episode upload (`iBvBCLygZ2A`). The upload is published by Crunchyroll and is titled Episode 1 SUB/DUB.
- Episodes 2–12 remain linked to the official series information rather than being given guessed video IDs.
- Other new catalogue titles remain non-embedded unless an authorized full-episode upload can be verified. Official trailers and short clips are not presented as full episodes.

YouTube may still block an otherwise valid embed because of regional rights, age restrictions, or the uploader's embed settings.


## Newly added official YouTube playlists

This update adds five catalogue titles with embedded official playlist players:
- Mobile Suit Gundam SEED (GUNDAM Channel INTL)
- Mobile Suit Gundam SEED Destiny (GUNDAM Channel INTL)
- Mobile Suit Gundam (GUNDAM Channel INTL)
- Mobile Suit Gundam Unicorn RE:0096 (GUNDAM Channel INTL)
- In Search of the Lost Future (Muse Asia)

The Gundam playlists were linked from the official Gundam website / announcement. The official Gundam programme states selected series are available through March 31, 2027. Muse Asia's playlist is linked from an upload description attributed to its verified channel. Embedded playback can still be restricted by country, account settings, or YouTube's embedding policy. The episode selectors use playlist order; if the official playlist changes, the labels/order may no longer match.


## Visual refresh and cover art (December 2026)

- New poster-style cards (2:3), hover details, genre chips built automatically from the catalogue, a rotating poster fan in the hero, cover thumbnails in the watchlist and player.
- **Cover images:** on page load the site makes one batched request to the public AniList API for official cover art and caches it in the browser (`localStorage`). If a lookup fails or the visitor is offline, each card falls back to its generated poster, so nothing breaks.
- **Use your own cover for any title:** add `cover: "images/my-cover.jpg"` to that title's object in `assets/app.js` (an `https://` URL also works). This always overrides the automatic lookup.
- **Fix a wrong or missing cover:** edit that title's entry in the `coverHints` object (`q` = search text, `y` = release year). Very new 2026 titles may not be on AniList yet — set `cover` manually for those.
- Cover art is credited to AniList in the footer.
