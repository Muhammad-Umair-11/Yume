/*
  YUME ANIME CATALOGUE
  To add your own title:
  1. Copy one object in the anime array below.
  2. Change title, year, genres, description, symbol and poster colors.
  3. Add a YouTube VIDEO ID only when you own the video or have permission to embed it.
  4. Leave youtubeId as an empty string to show the safe setup placeholder.
*/
const anime = [
  {
    id: "iruma-s1",
    title: "Welcome to Demon School! Iruma-kun — Season 1",
    displayTitle: "IRUMA-KUN",
    year: "2019",
    episodes: "23 episodes",
    genres: ["Adventure", "Fantasy", "Comedy"],
    description: "Iruma is enrolled in a demon school and tries to keep his human identity secret. Official Muse Asia upload.",
    symbol: "魔",
    poster: "linear-gradient(135deg,#243b70,#7359a8 55%,#d2a2c6)",
    youtubeId: "YucHedBB22Q",
    episodesList: [
      ["Iruma-kun from Demon School",0],
      ["Familiars Summoned!",1470],
      ["Iruma and Clara / Demon Friends",2940],
      ["The Misfit Class",4410],
      ["The One Who Wants to Be Demon King",5880],
      ["Ameri's Theory",7350],
      ["First Love Memories",8820],
      ["Head Over Heels for Clara",10290],
      ["Iruma's Decision and Hard Work",11760],
      ["Fierce Battle, Execution Cannonball!!",13230],
      ["Together with Familiars!",14700],
      ["The Rookie Hunt!!",16170],
      ["The Magical Apparatus Battler",17640],
      ["The Battlers' Presentation",19110],
      ["Kiriwo's Secret Room",20580],
      ["Party Eve",22050],
      ["Run, Iruma, to Kiriwo!",23520],
      ["What I Want More Than Anything",24990],
      ["I Want to Pick Everything Up",26460],
      ["Glorious Award / Treatment of Humans",27930],
      ["Dem-dol Kuromu-chan!",29400],
      ["Sparkling Shock",30870],
      ["You Fit Right In Now, Iruma-kun",32340]
    ]
  },
  {
    id: "hyouka",
    title: "Hyouka",
    displayTitle: "HYOUKA",
    year: "2012",
    episodes: "23 chapters · 2 videos",
    genres: ["Mystery", "School", "Slice of Life"],
    description: "Oreki joins the Classic Literature Club and helps uncover the answers behind everyday mysteries. Official Muse Asia uploads.",
    symbol: "氷",
    poster: "linear-gradient(135deg,#173f58,#4d8a9d 55%,#d3c8a6)",
    youtubeId: "lTAAB0xn3yY",
    episodesList: [
      ["Episode 01",0,"lTAAB0xn3yY",1630],
      ["Episode 02",1630,"lTAAB0xn3yY",3171],
      ["Episode 03",3171,"lTAAB0xn3yY",4801],
      ["Episode 04",4801,"lTAAB0xn3yY",6341],
      ["Episode 05",6341,"lTAAB0xn3yY",8062],
      ["Episode 06",8062,"lTAAB0xn3yY",9602],
      ["Episode 07",9602,"lTAAB0xn3yY",11242],
      ["Episode 08",11242,"lTAAB0xn3yY",12682],
      ["Episode 09",12682,"lTAAB0xn3yY",14312],
      ["Episode 10",14312,"lTAAB0xn3yY",15852],
      ["Episode 11",15852,"lTAAB0xn3yY",17392],
      ["Episode 11.5",17392,"lTAAB0xn3yY",19022],
      ["Episode 12",0,"l5PqcWRvyMk",1630],
      ["Episode 13",1630,"l5PqcWRvyMk",3170],
      ["Episode 14",3170,"l5PqcWRvyMk",4710],
      ["Episode 15",4710,"l5PqcWRvyMk",6340],
      ["Episode 16",6340,"l5PqcWRvyMk",7880],
      ["Episode 17",7880,"l5PqcWRvyMk",9600],
      ["Episode 18",9600,"l5PqcWRvyMk",11140],
      ["Episode 19",11140,"l5PqcWRvyMk",12771],
      ["Episode 20",12771,"l5PqcWRvyMk",14311],
      ["Episode 21",14311,"l5PqcWRvyMk",15941],
      ["Episode 22",15941,"l5PqcWRvyMk",17571]
    ]
  },
  {
    id: "one-punch-man",
    title: "One-Punch Man — Seasons 1 & 2",
    displayTitle: "ONE-PUNCH MAN",
    year: "2015–2019",
    episodes: "24 episodes · Seasons 1–2",
    genres: ["Action", "Comedy", "Sci-Fi"],
    description: "Saitama is a hero who can defeat almost any opponent with one punch. Official Muse Asia complete-series compilation.",
    symbol: "拳",
    poster: "linear-gradient(135deg,#7a2b2d,#d56b3e 55%,#f2c36b)",
    youtubeId: "kd1CecXz1I0",
    episodesList: [
      ["The Strongest Man",0],
      ["The Lone Cyborg",1462],
      ["The Obsessive Scientist",2922],
      ["The Modern Ninja",4382],
      ["The Ultimate Mentor",5842],
      ["The Terrifying City",7302],
      ["The Ultimate Disciple",8762],
      ["The Deep Sea King",10222],
      ["Unyielding Justice",11662],
      ["Unparalleled Peril",13102],
      ["The Dominator of the Universe",14542],
      ["The Strongest Hero",15982],
      ["Episode 13",17502],
      ["Episode 14",18932],
      ["Episode 15",20362],
      ["Episode 16",21792],
      ["Episode 17",23222],
      ["Episode 18",24652],
      ["Episode 19",26082],
      ["Episode 20",27512],
      ["Episode 21",28942],
      ["Episode 22",30372],
      ["Episode 23",31802],
      ["Episode 24",33232]
    ]
  },
  {
    id: "attack-on-titan-final-part-1",
    title: "Attack on Titan — The Final Season Part 1",
    displayTitle: "ATTACK ON TITAN",
    year: "2020–2021",
    episodes: "16 episodes · Episodes 60–75",
    genres: ["Action", "Drama", "Fantasy"],
    description: "The first part of the final season, presented in an official Muse Asia compilation. Contains intense action and mature themes; check the age rating.",
    symbol: "壁",
    poster: "linear-gradient(135deg,#25352f,#65765d 55%,#b69a72)",
    youtubeId: "PO5OOi1kWqo",
    episodesList: [
      ["Episode 60",0],
      ["Episode 61",1435],
      ["Episode 62",2871],
      ["Episode 63",4307],
      ["Episode 64",5742],
      ["Episode 65",7177],
      ["Episode 66",8612],
      ["Episode 67",10047],
      ["Episode 68",11482],
      ["Episode 69",12917],
      ["Episode 70",14352],
      ["Episode 71",15787],
      ["Episode 72",17222],
      ["Episode 73",18657],
      ["Episode 74",20092],
      ["Episode 75",21528]
    ]
  },
  {
    id: "hunter-x-hunter-2011",
    title: "Hunter × Hunter (2011)",
    displayTitle: "HUNTER × HUNTER",
    year: "2011–2014",
    episodes: "148 episodes · Official playlist",
    genres: ["Action", "Adventure", "Fantasy"],
    description: "Gon sets out to become a Hunter and meets friends who join him on a remarkable journey. Official Muse Asia episode playlist; availability and playlist order may vary by region.",
    symbol: "狩",
    poster: "linear-gradient(135deg,#22513e,#4d8d68 55%,#c6c36f)",
    youtubeId: "7YGFRsPMUSQ",
    episodePlaylistId: "PLwLSw1_eDZl2SdSro00Nvg38MQUf-5ZL8",
    episodesList: Array.from({ length: 148 }, (_, index) => [
      `Episode ${String(index + 1).padStart(3, "0")}`,
      0
    ])
  },
  {
    id: "hitoribocchi",
    title: "Hitoribocchi no Marumaruseikatsu",
    displayTitle: "HITORIBOCCHI",
    year: "2019",
    episodes: "12 episodes",
    genres: ["Comedy", "School", "Slice of Life"],
    description: "A shy middle-schooler takes on the challenge of making friends with everyone in her new class. Official Muse Asia upload.",
    symbol: "友",
    poster: "linear-gradient(135deg,#5b3b72,#b46c9a 55%,#f1c2a6)",
    youtubeId: "2ziR6KP3Je0",
    episodesList: [
      ["Episode 01",0,"2ziR6KP3Je0",1437],
      ["Episode 02",1437,"2ziR6KP3Je0",2874],
      ["Episode 03",2874,"2ziR6KP3Je0",4311],
      ["Episode 04",4311,"2ziR6KP3Je0",5748],
      ["Episode 05",5748,"2ziR6KP3Je0",7185],
      ["Episode 06",7185,"2ziR6KP3Je0",8622],
      ["Episode 07",8622,"2ziR6KP3Je0",10059],
      ["Episode 08",10059,"2ziR6KP3Je0",11501],
      ["Episode 09",11501,"2ziR6KP3Je0",12943],
      ["Episode 10",12943,"2ziR6KP3Je0",14385],
      ["Episode 11",14385,"2ziR6KP3Je0",15827],
      ["Episode 12",15827,"2ziR6KP3Je0",17264]
    ]
  }

  ,{
    id: "bleach-tybw-calamity",
    title: "BLEACH: Thousand-Year Blood War — The Calamity",
    displayTitle: "BLEACH: THE CALAMITY",
    year: "2026",
    episodes: "10 episodes · Final Part",
    genres: ["Action", "Adventure", "Supernatural"],
    description: "The final part of the Thousand-Year Blood War story. Official international streaming details are published by VIZ; availability differs by territory.",
    symbol: "斬",
    poster: "linear-gradient(135deg,#26233d,#744c75 55%,#c59b7a)",
    officialUrl: "https://www.viz.com/blog/posts/where-to-watch-bleach-thousand-year-blood-war-part-4",
    officialLabel: "VIZ — official viewing information",
    episodesList: Array.from({ length: 10 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "dragon-raja-ii",
    title: "Dragon Raja II: The Mourner's Eyes",
    displayTitle: "DRAGON RAJA II",
    year: "2025",
    episodes: "24 episodes",
    genres: ["Action", "Fantasy", "Adventure"],
    description: "The second season of the Dragon Raja animated series. Crunchyroll announced its licensed streaming regions; check the provider for current country availability.",
    symbol: "龍",
    poster: "linear-gradient(135deg,#1d3553,#397b91 55%,#b48a68)",
    officialUrl: "https://www.crunchyroll.com/news/announcements/2025/7/4/dragon-raja-season-2-crunchyroll-summer-2025",
    officialLabel: "Crunchyroll — official announcement",
    episodesList: Array.from({ length: 24 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "clevatess-s2",
    title: "Clevatess — Season 2",
    displayTitle: "CLEVATESS II",
    year: "2026",
    episodes: "13 episodes",
    genres: ["Action", "Drama", "Fantasy"],
    description: "Season 2 of Clevatess. Official Crunchyroll listing; check its current regional availability and age guidance.",
    symbol: "魔",
    poster: "linear-gradient(135deg,#3c2639,#87516b 55%,#d6a77b)",
    officialUrl: "https://www.crunchyroll.com/series/G8DHV78ZM",
    officialLabel: "Crunchyroll — official series page",
    episodesList: Array.from({ length: 13 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "tomb-raider-king",
    title: "Tomb Raider King",
    displayTitle: "TOMB RAIDER KING",
    year: "2026",
    episodes: "12 episodes · Season 1",
    genres: ["Action", "Adventure", "Fantasy"],
    description: "Jooheon Suh races to claim powerful relics after getting a second chance. Crunchyroll announced the series launch; regional access may vary.",
    symbol: "王",
    poster: "linear-gradient(135deg,#423322,#8b6842 55%,#d1b17a)",
    officialUrl: "https://www.crunchyroll.com/news/announcements/2026/7/8/tomb-raider-king-episode-1-now-live-on-crunchyroll",
    officialLabel: "Crunchyroll — official announcement",
    // Episode 1 is an official Crunchyroll YouTube full-episode upload.
    // Later episodes remain unconfigured until an authorized full-episode upload is verified.
    episodesList: [
      ["Episode 01 — Official full episode", 0, "iBvBCLygZ2A"],
      ...Array.from({ length: 11 }, (_, i) => [`Episode ${String(i + 2).padStart(2,"0")}`, 0])
    ]
  },
  {
    id: "tanya-s2",
    title: "Saga of Tanya the Evil — Season 2",
    displayTitle: "SAGA OF TANYA II",
    year: "2026",
    episodes: "12 episodes · Season 2",
    genres: ["Action", "Fantasy", "Drama"],
    description: "The second season of Tanya's story. KADOKAWA lists 12 episodes; official streaming availability depends on region.",
    symbol: "幼",
    poster: "linear-gradient(135deg,#4b3030,#93604b 55%,#d3b27e)",
    officialUrl: "https://kadokawa-anime.com/titles/entry-249.html",
    officialLabel: "KADOKAWA — official title page",
    episodesList: Array.from({ length: 12 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "iceblade-s2",
    title: "The Iceblade Sorcerer Shall Rule the World II",
    displayTitle: "ICEBLADE SORCERER II",
    year: "2026",
    episodes: "12 episodes · Season 2",
    genres: ["Action", "Fantasy", "School"],
    description: "Ray White returns to Arnold Academy in Season 2. Crunchyroll confirmed the simulcast; check regional access.",
    symbol: "氷",
    poster: "linear-gradient(135deg,#23445e,#5894a8 55%,#d5e3dc)",
    officialUrl: "https://www.crunchyroll.com/news/latest/2026/8/20/the-iceblade-sorcerer-shall-rule-the-world-season-2-anime-october-8-release-date-key-visual-theme-songs",
    officialLabel: "Crunchyroll — official announcement",
    episodesList: Array.from({ length: 12 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "tojima-kamen-rider",
    title: "Tojima Wants to Be a Kamen Rider",
    displayTitle: "TOJIMA WANTS TO BE A KAMEN RIDER",
    year: "2025–2026",
    episodes: "24 episodes · Season 1",
    genres: ["Action", "Comedy", "Adventure"],
    description: "A lifelong Kamen Rider fan gets caught up in a real-world adventure. Official Crunchyroll series page; content advisories apply.",
    symbol: "仮",
    poster: "linear-gradient(135deg,#343434,#696969 55%,#c04b3f)",
    officialUrl: "https://www.crunchyroll.com/series/GT00364945",
    officialLabel: "Crunchyroll — official series page",
    episodesList: Array.from({ length: 24 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "dark-machine",
    title: "DARK MACHINE THE ANIMATION",
    displayTitle: "DARK MACHINE",
    year: "2026",
    episodes: "8 episodes listed so far · Ongoing",
    genres: ["Action", "Sci-Fi", "Adventure"],
    description: "An esports-themed science-fiction anime. The episode list is still being released; use the official seasonal listing to check updates.",
    symbol: "機",
    poster: "linear-gradient(135deg,#182c3a,#315b73 55%,#8b9ba7)",
    officialUrl: "https://www.crunchyroll.com/simulcasts",
    officialLabel: "Crunchyroll — official simulcast catalogue",
    episodesList: Array.from({ length: 8 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "battle-spirits-zekkai",
    title: "Battle Spirits [Re] ZEKKAI NO KU",
    displayTitle: "BATTLE SPIRITS [RE]",
    year: "2026",
    episodes: "24 planned episodes · Ongoing",
    genres: ["Action", "Adventure", "Fantasy"],
    description: "A new Battle Spirits series. The official production site lists international streaming, including Ani-One Asia for Pakistan; episode access may still vary.",
    symbol: "空",
    poster: "linear-gradient(135deg,#253a56,#477ba3 55%,#d2a45f)",
    officialUrl: "https://www.bn-pictures.co.jp/battlespirits/",
    officialLabel: "BN Pictures — official series and streaming info",
    episodesList: Array.from({ length: 9 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "chojo",
    title: "Super Psychic Policeman Chojo",
    displayTitle: "SUPER PSYCHIC POLICEMAN CHOJO",
    year: "2026",
    episodes: "9 episodes listed so far · Ongoing",
    genres: ["Comedy", "Action", "Supernatural"],
    description: "A rookie officer teams up with a psychic senior partner. Official Crunchyroll episode page; availability and advisories vary by region.",
    symbol: "超",
    poster: "linear-gradient(135deg,#3a2c53,#72528b 55%,#d3b06d)",
    officialUrl: "https://www.crunchyroll.com/watch/GE00389795JAJP",
    officialLabel: "Crunchyroll — official Episode 1 page",
    episodesList: Array.from({ length: 9 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "baki-dou",
    title: "BAKI-DOU: The Invincible Samurai",
    displayTitle: "BAKI-DOU",
    year: "2026",
    episodes: "25 episodes · Season 1",
    genres: ["Action", "Sports", "Drama"],
    description: "The 2026 Baki-Dou adaptation. Netflix lists this title as TV-MA; check its rating and suitability before watching.",
    symbol: "武",
    poster: "linear-gradient(135deg,#432c28,#9b493b 55%,#d0a36d)",
    officialUrl: "https://www.netflix.com/title/81922765",
    officialLabel: "Netflix — official title page",
    episodesList: Array.from({ length: 25 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  }

  ,
  {
    id: "gundam-seed",
    title: "Mobile Suit Gundam SEED",
    displayTitle: "GUNDAM SEED",
    year: "2002–2003",
    episodes: "50 episodes · Official playlist",
    genres: ["Action", "Sci-Fi", "Mecha"],
    description: "The official GUNDAM Channel INTL episode playlist. The distributor lists the series in its 2026–2027 YouTube streaming programme; subtitle and country availability may vary.",
    symbol: "種",
    poster: "linear-gradient(135deg,#263e68,#5576a6 55%,#d2b17b)",
    officialUrl: "https://en.gundam-official.com/feature/gwoy/",
    officialLabel: "GUNDAM — official YouTube streaming information",
    episodePlaylistId: "PLGCy0ANGbKCM",
    episodesList: Array.from({ length: 50 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "gundam-seed-destiny",
    title: "Mobile Suit Gundam SEED Destiny",
    displayTitle: "GUNDAM SEED DESTINY",
    year: "2004–2005",
    episodes: "50 episodes · Official playlist",
    genres: ["Action", "Sci-Fi", "Mecha"],
    description: "Official GUNDAM Channel INTL episode playlist. The official streaming programme runs through March 2027; subtitles and access differ by title and country.",
    symbol: "運",
    poster: "linear-gradient(135deg,#3d315f,#76619c 55%,#d0a36d)",
    officialUrl: "https://en.gundam-official.com/feature/gwoy/",
    officialLabel: "GUNDAM — official YouTube streaming information",
    episodePlaylistId: "PLH28wqlpBLfA",
    episodesList: Array.from({ length: 50 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "mobile-suit-gundam-1979",
    title: "Mobile Suit Gundam",
    displayTitle: "MOBILE SUIT GUNDAM",
    year: "1979–1980",
    episodes: "43 episodes · Official playlist",
    genres: ["Action", "Sci-Fi", "Mecha"],
    description: "The original Gundam TV series from the official GUNDAM Channel INTL playlist. YouTube availability may vary by country.",
    symbol: "機",
    poster: "linear-gradient(135deg,#34495c,#64809a 55%,#c8a66b)",
    officialUrl: "https://en.gundam-official.com/feature/gwoy/",
    officialLabel: "GUNDAM — official YouTube streaming information",
    episodePlaylistId: "PLJV1h9xQ7Hx_F2iiXzXxYpAZ_ZxFYy3mW",
    episodesList: Array.from({ length: 43 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "gundam-unicorn-re0096",
    title: "Mobile Suit Gundam Unicorn RE:0096",
    displayTitle: "GUNDAM UNICORN RE:0096",
    year: "2016",
    episodes: "22 episodes · Official playlist",
    genres: ["Action", "Sci-Fi", "Mecha"],
    description: "All episodes are listed on the official GUNDAM Channel INTL playlist. The official announcement says the free YouTube stream runs until the end of March 2027; availability can still vary by country.",
    symbol: "獅",
    poster: "linear-gradient(135deg,#26364d,#526d91 55%,#c9b48b)",
    officialUrl: "https://en.gundam-official.com/news/mgo4blh4hp53v7z6jfcg8w1v",
    officialLabel: "GUNDAM — official streaming announcement",
    episodePlaylistId: "PLAKqAsKfNksU",
    episodesList: Array.from({ length: 22 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  },
  {
    id: "in-search-of-lost-future",
    title: "In Search of the Lost Future",
    displayTitle: "IN SEARCH OF THE LOST FUTURE",
    year: "2014",
    episodes: "12 episodes · Official Muse Asia playlist",
    genres: ["Mystery", "Romance", "School"],
    description: "A school astronomy club investigates strange events at their academy. Official Muse Asia full-series playlist; check local YouTube availability.",
    symbol: "未",
    poster: "linear-gradient(135deg,#26384f,#5b7394 55%,#d0b18c)",
    officialUrl: "https://www.youtube.com/playlist?list=PLwLSw1_eDZl2uBNylC0zv02_h8DU_Ybl0",
    officialLabel: "Muse Asia — official full-series playlist",
    episodePlaylistId: "PLwLSw1_eDZl2uBNylC0zv02_h8DU_Ybl0",
    episodesList: Array.from({ length: 12 }, (_, i) => [`Episode ${String(i + 1).padStart(2,"0")}`, 0])
  }

];

const officialSources = [
  {
    name: "Muse Asia",
    mark: "M",
    description: "Licensed anime releases and episode playlists. Check each title's country availability.",
    url: "https://www.youtube.com/@MuseAsia"
  },
  {
    name: "Ani-One Asia",
    mark: "A",
    description: "Official anime distributor channel with selected series and playlists; regional limits apply.",
    url: "https://www.youtube.com/@AniOneAsia"
  },
  {
    name: "GUNDAM.INFO",
    mark: "G",
    description: "Official Gundam channel for franchise videos and selected anime releases.",
    url: "https://www.youtube.com/@gundaminfo"
  },
  {
    name: "Anime! on TMS",
    mark: "T",
    description: "TMS Entertainment's official channel with selected classic anime episodes and series.",
    url: "https://www.youtube.com/@AnimeOnTMSOfficialChannel"
  }
];

function renderOfficialSources() {
  const container = document.getElementById("sourceGrid");
  if (!container) return;
  container.innerHTML = officialSources.map(source => `
    <article class="source-card">
      <div class="source-icon">${escapeHTML(source.mark)}</div>
      <h3>${escapeHTML(source.name)}</h3>
      <p>${escapeHTML(source.description)}</p>
      <a class="source-link" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">OPEN OFFICIAL CHANNEL ↗</a>
    </article>`).join("");
}

const grid = document.getElementById("animeGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("genreFilters");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const playerDialog = document.getElementById("playerDialog");
const infoDialog = document.getElementById("infoDialog");
let activeGenre = "All";
let searchTerm = "";
let activeAnime = null;
let activeEpisodeIndex = 0;

function getSaved() {
  try { return JSON.parse(localStorage.getItem("yume-watchlist") || "[]"); }
  catch { return []; }
}
function setSaved(ids) {
  try { localStorage.setItem("yume-watchlist", JSON.stringify(ids)); }
  catch { /* Site still works if browser storage is disabled. */ }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}
function filteredAnime() {
  return anime.filter(item => {
    const matchesGenre = activeGenre === "All" || item.genres.includes(activeGenre);
    const haystack = `${item.title} ${item.genres.join(" ")} ${item.description}`.toLowerCase();
    return matchesGenre && haystack.includes(searchTerm);
  });
}
/* ───────── Cover art ─────────
   Covers are fetched once from AniList (public API, no key) in the visitor's browser,
   then cached in localStorage. To use your own image for a title, add
   `cover: "images/my-cover.jpg"` to its object above — that always wins.
   `coverHints` tells the lookup what to search for (and the release year, to pick the right season/series). */
const coverHints = {
  "iruma-s1": { q: "Welcome to Demon School! Iruma-kun", y: 2019 },
  "hyouka": { q: "Hyouka", y: 2012 },
  "one-punch-man": { q: "One Punch Man", y: 2015 },
  "attack-on-titan-final-part-1": { q: "Attack on Titan: The Final Season", y: 2020 },
  "hunter-x-hunter-2011": { q: "Hunter x Hunter (2011)", y: 2011 },
  "hitoribocchi": { q: "Hitoribocchi no Marumaruseikatsu", y: 2019 },
  "bleach-tybw-calamity": { q: "Bleach: Thousand-Year Blood War - The Calamity" },
  "dragon-raja-ii": { q: "Dragon Raja" },
  "clevatess-s2": { q: "Clevatess" },
  "tomb-raider-king": { q: "Tomb Raider King" },
  "tanya-s2": { q: "Saga of Tanya the Evil" },
  "iceblade-s2": { q: "The Iceblade Sorcerer Shall Rule the World" },
  "tojima-kamen-rider": { q: "Tojima Wants to Be a Kamen Rider" },
  "dark-machine": { q: "Dark Machine: The Animation" },
  "battle-spirits-zekkai": { q: "Battle Spirits Zekkai no Ku" },
  "chojo": { q: "Super Psychic Policeman Chojo" },
  "baki-dou": { q: "Baki-Dou: The Invincible Samurai" },
  "gundam-seed": { q: "Mobile Suit Gundam SEED", y: 2002 },
  "gundam-seed-destiny": { q: "Mobile Suit Gundam SEED Destiny", y: 2004 },
  "mobile-suit-gundam-1979": { q: "Mobile Suit Gundam", y: 1979 },
  "gundam-unicorn-re0096": { q: "Mobile Suit Gundam Unicorn RE:0096", y: 2016 },
  "in-search-of-lost-future": { q: "Ushinawareta Mirai wo Motomete", y: 2014 }
};
const COVER_CACHE_KEY = "yume-covers-v2";
let coversLoading = true;

function readCoverCache() {
  try { return JSON.parse(localStorage.getItem(COVER_CACHE_KEY) || "{}"); } catch { return {}; }
}
function writeCoverCache(cache) {
  try { localStorage.setItem(COVER_CACHE_KEY, JSON.stringify(cache)); } catch { /* optional */ }
}
function safeImageUrl(url) {
  return typeof url === "string" && /^(https:\/\/|\.{0,2}\/|[\w@%-][\w@%./-]*$)/.test(url) ? url : "";
}
async function anilistBatch(items, useYear) {
  // One aliased GraphQL request for many titles keeps us far below the API rate limit.
  const vars = {}; const defs = []; const fields = [];
  items.forEach((item, i) => {
    const hint = coverHints[item.id] || { q: item.title };
    vars["s" + i] = hint.q;
    defs.push(`$s${i}: String`);
    const year = useYear && hint.y ? `, seasonYear: ${hint.y}` : "";
    fields.push(`m${i}: Page(perPage: 1) { media(search: $s${i}, type: ANIME${year}, sort: SEARCH_MATCH) { coverImage { extraLarge large color } } }`);
  });
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: `query (${defs.join(", ")}) { ${fields.join("\n")} }`, variables: vars })
  });
  if (!res.ok) throw new Error("AniList " + res.status);
  const json = await res.json();
  const out = {};
  items.forEach((item, i) => {
    const media = json.data && json.data["m" + i] && json.data["m" + i].media[0];
    if (media && media.coverImage) out[item.id] = { url: media.coverImage.extraLarge || media.coverImage.large, color: media.coverImage.color || "" };
  });
  return out;
}
function applyCover(item, data) {
  item.coverUrl = safeImageUrl(data.url);
  item.coverColor = /^#[0-9a-f]{6}$/i.test(data.color || "") ? data.color : "";
}
async function loadCovers() {
  const cache = readCoverCache();
  anime.forEach(item => {
    if (item.cover) applyCover(item, { url: item.cover, color: item.coverColor });
    else if (cache[item.id]) applyCover(item, cache[item.id]);
  });
  const missing = anime.filter(item => !item.coverUrl);
  if (missing.length) {
    try {
      let found = await anilistBatch(missing, true);
      const retry = missing.filter(item => !found[item.id]);
      if (retry.length) found = { ...found, ...(await anilistBatch(retry, false)) };
      missing.forEach(item => { if (found[item.id]) { applyCover(item, found[item.id]); cache[item.id] = found[item.id]; } });
      writeCoverCache(cache);
    } catch (err) { console.warn("Cover art unavailable, using generated posters.", err); }
  }
  coversLoading = false;
  renderCards();
  renderHero(true);
}
function coverImg(item, cls = "") {
  if (!item.coverUrl) return "";
  return `<img class="cover-img ${cls}" src="${escapeHTML(item.coverUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('loaded')" onerror="this.remove()">`;
}
function tintStyle(item) { return item.coverColor ? `--tint:${item.coverColor};` : ""; }

/* ───────── Genre chips (built from the catalogue) ───────── */
function renderGenreChips() {
  const counts = {};
  anime.forEach(item => item.genres.forEach(g => { counts[g] = (counts[g] || 0) + 1; }));
  const genres = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  filters.innerHTML = ["All", ...genres].map(g =>
    `<button class="filter-chip ${g === activeGenre ? "selected" : ""}" data-genre="${escapeHTML(g)}">${g === "All" ? "All titles" : escapeHTML(g)}</button>`
  ).join("");
}

/* ───────── Cards ───────── */
function renderCards() {
  const saved = getSaved();
  const list = filteredAnime();
  resultsCount.textContent = `${String(list.length).padStart(2,"0")} TITLES`;
  grid.innerHTML = list.map(item => {
    const isSaved = saved.includes(item.id);
    const playable = !!(item.youtubeId || item.episodePlaylistId || (item.episodesList || []).some(e => e[2]));
    return `
    <article class="anime-card ${item.coverUrl ? "has-cover" : ""}" style="${tintStyle(item)}">
      <div class="poster ${coversLoading ? "loading" : ""}" style="--poster-bg:${item.poster}">
        <div class="poster-fallback"><span class="poster-symbol">${escapeHTML(item.symbol)}</span></div>
        ${coverImg(item)}
        <span class="poster-tag">${escapeHTML(item.year)}</span>
        <button class="save-button ${isSaved ? "saved" : ""}" data-save="${escapeHTML(item.id)}" aria-label="${isSaved ? "Remove from" : "Add to"} watchlist" title="${isSaved ? "Remove from" : "Save to"} My List">${isSaved ? "♥" : "＋"}</button>
        <span class="poster-title">${escapeHTML(item.displayTitle)}</span>
        <div class="poster-hover">
          <p>${escapeHTML(item.description)}</p>
          <button class="play-chip" data-watch="${escapeHTML(item.id)}">${playable ? "▶ Watch now" : "View details ↗"}</button>
        </div>
      </div>
      <div class="card-info">
        <h3>${escapeHTML(item.title)}</h3>
        <div class="card-meta"><span class="genre-label">${escapeHTML(item.genres.slice(0,2).join(" / "))}</span><i class="sep"></i><span>${escapeHTML(item.episodes.split(" · ")[0])}</span></div>
      </div>
    </article>`;
  }).join("");
  emptyState.classList.toggle("hidden", list.length !== 0);
  grid.classList.toggle("hidden", list.length === 0);
  renderWatchlist();
}
function renderWatchlist() {
  const saved = getSaved();
  const items = saved.map(id => anime.find(item => item.id === id)).filter(Boolean);
  document.getElementById("watchlistCount").textContent = `${items.length} SAVED`;
  const container = document.getElementById("watchlistContent");
  if (!items.length) {
    container.innerHTML = '<div class="watchlist-empty">Your list is waiting for its first adventure. Save a title with the ＋ button on any poster.</div>';
    return;
  }
  container.innerHTML = items.map(item => `
    <div class="watchlist-mini" data-watch="${escapeHTML(item.id)}">
      <div class="mini-art" style="--poster-bg:${item.poster}">${escapeHTML(item.symbol)}${coverImg(item)}</div>
      <div><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.genres.join(" · "))}</span></div>
      <button data-remove="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.title)}">×</button>
    </div>`).join("");
}

/* ───────── Hero poster fan ───────── */
const featuredIds = ["hunter-x-hunter-2011", "attack-on-titan-final-part-1", "one-punch-man", "iruma-s1", "hyouka"];
let heroIndex = 0;
let heroTimer = null;
function featuredItems() { return featuredIds.map(id => anime.find(a => a.id === id)).filter(Boolean); }
function renderHero(rebuild) {
  const feat = featuredItems();
  const fan = document.getElementById("heroFan");
  if (rebuild || !fan.children.length) {
    fan.innerHTML = feat.map((item, i) => `
      <button class="fan-card" data-feat="${i}" style="--poster-bg:${item.poster}" aria-label="${escapeHTML(item.title)}">
        <div class="poster-fallback"><span class="poster-symbol">${escapeHTML(item.symbol)}</span></div>${coverImg(item)}
      </button>`).join("");
    document.getElementById("heroDots").innerHTML = feat.map((_, i) => `<button data-dot="${i}" aria-label="Show featured title ${i + 1}"></button>`).join("");
  }
  const n = feat.length;
  [...fan.children].forEach((el, i) => {
    const d = (i - heroIndex + n) % n;
    el.className = "fan-card " + (d === 0 ? "pos-0" : d === 1 ? "pos-2" : d === n - 1 ? "pos-1" : "pos-x");
  });
  [...document.getElementById("heroDots").children].forEach((el, i) => el.classList.toggle("on", i === heroIndex));
  const cur = feat[heroIndex];
  document.getElementById("heroTitle").textContent = cur.title;
  document.getElementById("heroSub").textContent = `${cur.year} · ${cur.genres.slice(0,3).join(" / ").toUpperCase()}`;
  const tint = cur.coverColor || "#7754e8";
  document.getElementById("fanGlow").style.setProperty("--tint", tint);
  document.getElementById("heroBackdrop").style.backgroundImage = cur.coverUrl ? `url("${cur.coverUrl}")` : cur.poster;
}
function startHeroTimer() {
  clearInterval(heroTimer);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  heroTimer = setInterval(() => { heroIndex = (heroIndex + 1) % featuredItems().length; renderHero(); }, 5500);
}
document.getElementById("heroFan").addEventListener("click", event => {
  const card = event.target.closest("[data-feat]");
  if (!card) return;
  const i = Number(card.dataset.feat);
  if (i === heroIndex) openPlayer(featuredItems()[i].id);
  else { heroIndex = i; renderHero(); startHeroTimer(); }
});
document.getElementById("heroDots").addEventListener("click", event => {
  const dot = event.target.closest("[data-dot]");
  if (!dot) return;
  heroIndex = Number(dot.dataset.dot); renderHero(); startHeroTimer();
});
function toggleSaved(id) {
  const saved = getSaved();
  setSaved(saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id]);
  renderCards();
}
function loadEpisode(index) {
  if (!activeAnime) return;
  const episodes = activeAnime.episodesList || [];
  if (!episodes.length) return;
  activeEpisodeIndex = Math.max(0, Math.min(index, episodes.length - 1));
  const [episodeName, startSeconds, episodeVideoId, episodeEndSeconds] = episodes[activeEpisodeIndex];
  const videoId = episodeVideoId || activeAnime.youtubeId;
  const pc = document.getElementById("playerCover");
  pc.style.setProperty("--poster-bg", activeAnime.poster);
  pc.innerHTML = escapeHTML(activeAnime.symbol) + coverImg(activeAnime);
  document.getElementById("playerTitle").textContent = activeAnime.title;
  document.getElementById("playerGenre").textContent = `${activeAnime.genres.join(" · ").toUpperCase()} · ${activeAnime.year}`;
  document.getElementById("playerDescription").textContent = episodeName;
  document.getElementById("playerEyebrow").textContent = `NOW PLAYING · EPISODE ${activeEpisodeIndex + 1}`;
  document.getElementById("episodePosition").textContent = `Episode ${activeEpisodeIndex + 1} of ${episodes.length}`;
  document.getElementById("episodeSelect").value = String(activeEpisodeIndex);
  document.getElementById("prevEpisode").disabled = activeEpisodeIndex === 0;
  document.getElementById("nextEpisode").disabled = activeEpisodeIndex === episodes.length - 1;
  const frame = document.getElementById("playerFrame");
  if (activeAnime.episodePlaylistId || /^[a-zA-Z0-9_-]{11}$/.test(videoId || "")) {
    const iframe = document.createElement("iframe");
    if (activeAnime.episodePlaylistId) {
      const params = new URLSearchParams({
        list: activeAnime.episodePlaylistId,
        index: String(activeEpisodeIndex),
        autoplay: "1",
        rel: "0"
      });
      iframe.src = `https://www.youtube-nocookie.com/embed/videoseries?${params.toString()}`;
    } else {
      const endSeconds = episodeEndSeconds ?? (episodeVideoId ? null : startSeconds + 1470);
      const params = new URLSearchParams({ autoplay: "1", rel: "0" });
      if (startSeconds > 0) params.set("start", String(startSeconds));
      if (endSeconds) params.set("end", String(endSeconds));
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
    }
    iframe.title = `${activeAnime.title} — Episode ${activeEpisodeIndex + 1}: ${episodeName}`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
  } else {
    const officialLink = activeAnime.officialUrl
      ? `<a class="source-link" href="${escapeHTML(activeAnime.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(activeAnime.officialLabel || "OPEN OFFICIAL PAGE")} ↗</a>`
      : "";
    frame.innerHTML = `<div class="player-placeholder"><span>▶</span><b>Official video not embedded</b><p>This title is in your catalogue, but a verified, authorized embeddable episode video has not been configured. Use the official source link below to check availability.</p>${officialLink}</div>`;
  }
}
function openPlayer(id) {
  const item = anime.find(entry => entry.id === id);
  if (!item) return;
  activeAnime = item;
  activeEpisodeIndex = 0;
  const episodes = item.episodesList || [["Episode 1", 0]];
  const select = document.getElementById("episodeSelect");
  select.innerHTML = episodes.map((episode, index) =>
    `<option value="${index}">Episode ${String(index + 1).padStart(2,"0")} — ${escapeHTML(episode[0])}</option>`
  ).join("");
  loadEpisode(0);
  playerDialog.showModal();
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-genre]");
  if (!button) return;
  activeGenre = button.dataset.genre;
  filters.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected", chip === button));
  renderCards();
});
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderCards();
});
grid.addEventListener("click", event => {
  const save = event.target.closest("[data-save]");
  const watch = event.target.closest("[data-watch]");
  if (save) toggleSaved(save.dataset.save);
  if (watch) openPlayer(watch.dataset.watch);
});
document.getElementById("watchlistContent").addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  if (remove) { toggleSaved(remove.dataset.remove); return; }
  const open = event.target.closest("[data-watch]");
  if (open) openPlayer(open.dataset.watch);
});
document.getElementById("episodeSelect").addEventListener("change", event => loadEpisode(Number(event.target.value)));
document.getElementById("prevEpisode").addEventListener("click", () => loadEpisode(activeEpisodeIndex - 1));
document.getElementById("nextEpisode").addEventListener("click", () => loadEpisode(activeEpisodeIndex + 1));
document.getElementById("closePlayer").addEventListener("click", () => playerDialog.close());
document.getElementById("closeInfo").addEventListener("click", () => infoDialog.close());
playerDialog.addEventListener("click", event => { if (event.target === playerDialog) playerDialog.close(); });
infoDialog.addEventListener("click", event => { if (event.target === infoDialog) infoDialog.close(); });
playerDialog.addEventListener("close", () => {
  const frame = document.getElementById("playerFrame");
  const iframe = frame.querySelector("iframe");
  if (iframe) iframe.src = "about:blank";
});
document.getElementById("exploreBtn").addEventListener("click", () => document.getElementById("browse").scrollIntoView({behavior:"smooth"}));
document.getElementById("howBtn").addEventListener("click", () => infoDialog.showModal());
document.getElementById("year").textContent = new Date().getFullYear();
renderGenreChips();
renderCards();
renderHero(true);
startHeroTimer();
renderOfficialSources();
loadCovers();
