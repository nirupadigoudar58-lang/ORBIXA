import founderAsset from "@/assets/nirupadi-profile.png.asset.json";

// Centralized mock content for ORBIXA modules.
// All images use Unsplash source URLs — no binaries shipped in the repo.

const u = (id: string, w = 800, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const AVATARS = [
  u("1535713875002-d1d0cf377fde", 200, 200),
  u("1494790108377-be9c29b29330", 200, 200),
  u("1500648767791-00dcc994a43e", 200, 200),
  u("1438761681033-6461ffad8d80", 200, 200),
  u("1531746020798-e6953c6e8e04", 200, 200),
  u("1544005313-94ddf0286df2", 200, 200),
  u("1463453091185-61582044d556", 200, 200),
  u("1502685104226-ee32379fefbe", 200, 200),
];

export const FOUNDER = {
  name: "Nirupadi Goudar",
  title: "Founder & CEO, ORBIXA",
  motto: "One app. Thirteen worlds. Infinite orbit.",
  avatar: founderAsset.url,
};

export const STORIES = [
  { name: "Your Story", avatar: AVATARS[0], own: true },
  { name: "leo.travels", avatar: AVATARS[1] },
  { name: "maya_codes", avatar: AVATARS[2] },
  { name: "fc.barca", avatar: AVATARS[3] },
  { name: "indie_film", avatar: AVATARS[4] },
  { name: "chef.aria", avatar: AVATARS[5] },
  { name: "esports.kai", avatar: AVATARS[6] },
  { name: "nova.beats", avatar: AVATARS[7] },
];

export const POSTS = [
  {
    user: "leo.travels", role: "Creator", loc: "Santorini, Greece",
    avatar: AVATARS[1],
    image: u("1507525428034-b723cf961d3e", 1200, 900),
    caption: "Sunrise over the caldera. Greece never disappoints. 🌅",
    likes: 24_812, comments: 412,
  },
  {
    user: "maya_codes", role: "Developer", loc: "Bengaluru, IN",
    avatar: AVATARS[2],
    image: u("1517694712202-14dd9538aa97", 1200, 900),
    caption: "Shipped a new ORBIXA feature today. Late nights = bright mornings.",
    likes: 9_204, comments: 188,
  },
  {
    user: "fc.barca", role: "Sports", loc: "Camp Nou",
    avatar: AVATARS[3],
    image: u("1508098682722-e99c43a406b2", 1200, 900),
    caption: "Matchday. Visca el Barça! ⚽️",
    likes: 132_900, comments: 5_204,
  },
  {
    user: "chef.aria", role: "Lifestyle", loc: "Tokyo, JP",
    avatar: AVATARS[5],
    image: u("1504674900247-0877df9cc836", 1200, 900),
    caption: "Hand-rolled ramen, slow Sunday.",
    likes: 18_404, comments: 322,
  },
];

export const ACTIVITY = [
  { text: "Priya started following you", time: "2m", avatar: AVATARS[2] },
  { text: "New message from Arjun", time: "8m", avatar: AVATARS[6] },
  { text: "Your reel hit 10K views", time: "1h", avatar: null },
  { text: "MI vs CSK — Live now", time: "1h", avatar: null },
  { text: "Order shipped: Sony WH-1000XM5", time: "3h", avatar: null },
  { text: "₹2,500 received from Rohan", time: "5h", avatar: AVATARS[7] },
];

export const LIVE_MATCHES = [
  { sport: "cricket", title: "MI vs CSK · IPL 2026", score: "MI 184/4 (18.2)", live: true, viewers: "1.2M", img: u("1540747913346-19e32dc3e97e", 800, 500) },
  { sport: "football", title: "Real Madrid vs Barcelona", score: "2 - 1 · 78'", live: true, viewers: "3.4M", img: u("1551958219-acbc608c6377", 800, 500) },
  { sport: "tennis", title: "Wimbledon Final", score: "Set 3 · 4-3", live: true, viewers: "820K", img: u("1554068865-24cecd4e34b8", 800, 500) },
  { sport: "basketball", title: "Lakers vs Warriors", score: "Q4 · 102-98", live: false, viewers: "—", img: u("1505666287802-931dc83948e9", 800, 500) },
];

export const MOVIE_ROWS = [
  {
    title: "Continue Watching",
    items: [
      { name: "Quantum Drift", img: u("1489599849927-2ee91cede3ba", 600, 900), rating: "8.4", dur: "2h 14m" },
      { name: "Neon Tokyo", img: u("1542204165-65bf26472b9b", 600, 900), rating: "7.9", dur: "1h 52m" },
      { name: "Last Monsoon", img: u("1440404653325-ab127d49abc1", 600, 900), rating: "8.1", dur: "2h 06m" },
      { name: "Eclipse Run", img: u("1478720568477-152d9b164e26", 600, 900), rating: "7.6", dur: "1h 48m" },
      { name: "Voyager 9", img: u("1518930259200-3e5b1e3c6b2c", 600, 900), rating: "8.7", dur: "2h 22m" },
    ],
  },
  {
    title: "Trending This Week",
    items: [
      { name: "Crown of Ashes", img: u("1485846234645-a62644f84728", 600, 900), rating: "9.0", dur: "S2 · 8 ep" },
      { name: "Midnight Bazaar", img: u("1517604931442-7e0c8ed2963c", 600, 900), rating: "8.2", dur: "2h 01m" },
      { name: "Pixel Heart", img: u("1502139214982-d0ad755818d8", 600, 900), rating: "7.4", dur: "1h 39m" },
      { name: "Sahara Code", img: u("1547721064-da6cfb341d50", 600, 900), rating: "8.5", dur: "S1 · 6 ep" },
      { name: "Aurora", img: u("1536440136628-849c177e76a1", 600, 900), rating: "8.0", dur: "2h 10m" },
    ],
  },
];

export const PRODUCTS = [
  { name: "Sony WH-1000XM5", price: 29_990, mrp: 34_990, rating: 4.7, reviews: 12_402, img: u("1505740420928-5e560c06d30e", 600, 600), tag: "Bestseller" },
  { name: "Apple iPhone 17 Pro", price: 134_900, mrp: 139_900, rating: 4.8, reviews: 8_140, img: u("1511707171634-5f897ff02aa9", 600, 600), tag: "New" },
  { name: "Nike Air Zoom Pegasus", price: 11_495, mrp: 12_995, rating: 4.6, reviews: 4_220, img: u("1542291026-7eec264c27ff", 600, 600), tag: "Trending" },
  { name: "Kindle Paperwhite", price: 14_999, mrp: 16_999, rating: 4.5, reviews: 9_810, img: u("1544716278-ca5e3f4abd8c", 600, 600), tag: "Deal" },
  { name: "GoPro HERO12", price: 39_500, mrp: 44_500, rating: 4.6, reviews: 3_104, img: u("1526178613658-3f1622045557", 600, 600), tag: "Hot" },
  { name: "Logitech MX Master 3S", price: 8_995, mrp: 10_995, rating: 4.8, reviews: 15_220, img: u("1527443224154-c4a3942d3acf", 600, 600), tag: "Top Rated" },
  { name: "Adidas Ultraboost", price: 14_999, mrp: 17_999, rating: 4.5, reviews: 6_240, img: u("1460353581641-37baddab0fa2", 600, 600), tag: "Sport" },
  { name: "Samsung 4K Monitor", price: 28_990, mrp: 33_990, rating: 4.4, reviews: 2_120, img: u("1527443195645-1133f7f28990", 600, 600), tag: "Office" },
];

export const COURSES = [
  { title: "Full-Stack React 19 + TanStack", teacher: "Maya Iyer", lessons: 42, hrs: 28, level: "Intermediate", img: u("1517694712202-14dd9538aa97", 800, 500) },
  { title: "Cinematic Reels with Your Phone", teacher: "Leo Marin", lessons: 24, hrs: 9, level: "Beginner", img: u("1496180470114-6ef490f3ff22", 800, 500) },
  { title: "Cricket Analytics 101", teacher: "Sanjay Bhat", lessons: 18, hrs: 11, level: "Beginner", img: u("1540747913346-19e32dc3e97e", 800, 500) },
  { title: "Personal Finance Masterclass", teacher: "Ananya Rao", lessons: 30, hrs: 14, level: "All Levels", img: u("1554224155-6726b3ff858f", 800, 500) },
  { title: "Generative AI for Creators", teacher: "Kabir Shah", lessons: 22, hrs: 12, level: "Intermediate", img: u("1677442136019-21780ecad995", 800, 500) },
  { title: "UX Foundations", teacher: "Riya Menon", lessons: 28, hrs: 16, level: "Beginner", img: u("1559028012-481c04fa702d", 800, 500) },
];

export const GAMES = [
  { name: "Orbit Royale", genre: "Battle Royale", players: "2.4M", img: u("1542751371-adc38448a05e", 600, 800) },
  { name: "Neon Drift X", genre: "Racing", players: "812K", img: u("1493711662062-fa541adb3fc8", 600, 800) },
  { name: "Pixel Realms", genre: "MMO", players: "1.1M", img: u("1511512578047-dfb367046420", 600, 800) },
  { name: "Tactical Squad", genre: "FPS", players: "3.0M", img: u("1538481199705-c710c4e965fc", 600, 800) },
  { name: "Galaxy Trader", genre: "Strategy", players: "640K", img: u("1518709268805-4e9042af9f23", 600, 800) },
  { name: "Code Quest", genre: "Edu-Game", players: "210K", img: u("1556438064-2d7646166914", 600, 800) },
];

export const CHATS = [
  { name: "Priya Sharma", last: "See you at 8 ✨", time: "2m", unread: 2, online: true, avatar: AVATARS[2] },
  { name: "Family ❤️", last: "Mom: don't be late", time: "12m", unread: 5, online: false, avatar: AVATARS[5], group: true },
  { name: "Arjun Mehta", last: "Sent a voice note", time: "1h", unread: 0, online: true, avatar: AVATARS[6] },
  { name: "ORBIXA Devs", last: "Ship it 🚀", time: "3h", unread: 12, online: true, avatar: AVATARS[3], group: true },
  { name: "Rohan", last: "Paid you ₹2,500", time: "5h", unread: 0, online: false, avatar: AVATARS[7] },
  { name: "Aria Chen", last: "🍜🍜🍜", time: "1d", unread: 0, online: false, avatar: AVATARS[4] },
];

export const FOLLOWERS = Array.from({ length: 12 }, (_, i) => ({
  name: ["Priya Sharma","Arjun Mehta","Maya Iyer","Leo Marin","Kabir Shah","Aria Chen","Rohan Das","Sana Khan","Devika Roy","Ishaan Patel","Tara Verma","Nikhil Rao"][i],
  handle: ["@priya","@arjun","@maya","@leo","@kabir","@aria","@rohan","@sana","@devika","@ishaan","@tara","@nikhil"][i],
  bio: ["Designer · Mumbai","Photographer · Goa","Engineer · Bengaluru","Travel creator","AI researcher","Chef · Tokyo","Trader · Delhi","Athlete · Pune","Filmmaker","Founder · YC","Writer · NYC","Producer · LA"][i],
  mutual: [4,12,8,2,1,7,0,3,5,9,6,11][i],
  avatar: AVATARS[i % AVATARS.length],
}));

export const TRANSACTIONS = [
  { who: "Rohan Das", note: "Dinner split", amount: 2_500, dir: "in", time: "5h" },
  { who: "Amazon ORBIXA", note: "Order #A2402", amount: 29_990, dir: "out", time: "1d" },
  { who: "Mom", note: "Groceries", amount: 5_000, dir: "out", time: "2d" },
  { who: "Freelance · Acme", note: "Invoice #14", amount: 84_000, dir: "in", time: "3d" },
  { who: "Airtel Recharge", note: "Postpaid", amount: 499, dir: "out", time: "5d" },
  { who: "Netflix", note: "Subscription", amount: 649, dir: "out", time: "1w" },
];

export const DIGITAL_SERVICES = [
  { name: "Aadhaar Services", desc: "Update address, download e-Aadhaar", color: "gradient-sunrise" },
  { name: "PAN & Tax", desc: "File ITR, link PAN", color: "gradient-vital" },
  { name: "Driving Licence", desc: "Renew, apply, RTO", color: "gradient-flame" },
  { name: "Passport", desc: "Appointments, renewal", color: "gradient-cosmic" },
  { name: "Utility Bills", desc: "Power, water, gas", color: "gradient-sunrise" },
  { name: "Health Records", desc: "ABHA, prescriptions", color: "gradient-vital" },
];

// --- Extended feed content ---

export const REELS = [
  { user: "nova.beats", img: u("1493225457124-a3eb161ffa5f", 600, 900), views: "2.4M", likes: "184K", song: "Skyline · Nova" },
  { user: "esports.kai", img: u("1542751371-adc38448a05e", 600, 900), views: "1.1M", likes: "92K", song: "Hyperdrive" },
  { user: "chef.aria", img: u("1504674900247-0877df9cc836", 600, 900), views: "812K", likes: "44K", song: "Slow Sunday" },
  { user: "leo.travels", img: u("1507525428034-b723cf961d3e", 600, 900), views: "3.2M", likes: "210K", song: "Aegean Wind" },
  { user: "maya_codes", img: u("1517694712202-14dd9538aa97", 600, 900), views: "640K", likes: "38K", song: "Late Commit" },
  { user: "fc.barca", img: u("1508098682722-e99c43a406b2", 600, 900), views: "5.8M", likes: "412K", song: "Camp Nou Roar" },
];

export const TRENDING = [
  { tag: "#IPL2026", posts: "284K posts", tone: "text-brand-orange" },
  { tag: "#OrbixaAI", posts: "92K posts", tone: "text-brand-pink" },
  { tag: "#ElClasico", posts: "1.2M posts", tone: "text-brand-red" },
  { tag: "#NeonTokyo", posts: "48K posts", tone: "text-brand-green" },
  { tag: "#CreatorEconomy", posts: "76K posts", tone: "text-brand-orange" },
];

export const SUGGESTIONS = [
  { name: "Devika Roy", handle: "@devika", mutual: 12, avatar: AVATARS[5] },
  { name: "Kabir Shah", handle: "@kabir", mutual: 8, avatar: AVATARS[6] },
  { name: "Tara Verma", handle: "@tara", mutual: 4, avatar: AVATARS[2] },
  { name: "Ishaan Patel", handle: "@ishaan", mutual: 2, avatar: AVATARS[3] },
];

export const NEWS = [
  { cat: "Tech", title: "OrbixAI 3.0 launches multimodal agents for creators", src: "Orbixa News", time: "12m", img: u("1677442136019-21780ecad995", 600, 400) },
  { cat: "Sports", title: "Mumbai Indians clinch a thrilling super-over win", src: "ESPN", time: "1h", img: u("1540747913346-19e32dc3e97e", 600, 400) },
  { cat: "Finance", title: "Markets rally as inflation cools to 24-month low", src: "Bloomberg", time: "2h", img: u("1554224155-6726b3ff858f", 600, 400) },
  { cat: "Entertainment", title: "Neon Tokyo sequel announced for 2027", src: "Variety", time: "4h", img: u("1542204165-65bf26472b9b", 600, 400) },
];

export const WEATHER = {
  city: "Bengaluru, IN",
  temp: 24,
  cond: "Partly cloudy",
  hi: 28, lo: 19,
  hourly: [
    { t: "Now", c: 24 }, { t: "1PM", c: 26 }, { t: "2PM", c: 27 },
    { t: "3PM", c: 28 }, { t: "4PM", c: 27 }, { t: "5PM", c: 25 },
  ],
};

export const CALENDAR_EVENTS = [
  { time: "10:30", title: "Standup · ORBIXA Devs", tone: "bg-brand-orange" },
  { time: "13:00", title: "Lunch with Priya", tone: "bg-brand-pink" },
  { time: "16:00", title: "MI vs CSK · IPL Live", tone: "bg-brand-red" },
  { time: "19:30", title: "Yoga · OrbixaHealth", tone: "bg-brand-green" },
];

export const AI_RECS = [
  { icon: "film", title: "Try Quantum Drift tonight", reason: "Because you watched Neon Tokyo", to: "/movies" as const },
  { icon: "shop", title: "Sony WH-1000XM5 dropped 14%", reason: "Matches your wishlist taste", to: "/marketplace" as const },
  { icon: "edu", title: "Finish lesson 7 of React 19", reason: "You're 62% through this course", to: "/education" as const },
  { icon: "ai", title: "Auto-summarize today's 48 unread chats", reason: "OrbixAI saves ~22 min", to: "/ai" as const },
];

export const MUSIC = [
  { title: "Aegean Wind", artist: "Nova", img: u("1493225457124-a3eb161ffa5f", 400, 400), dur: "3:42" },
  { title: "Hyperdrive", artist: "Kai", img: u("1511671782779-c97d3d27a1d4", 400, 400), dur: "4:08" },
  { title: "Slow Sunday", artist: "Aria", img: u("1504384308090-c894fdcc538d", 400, 400), dur: "2:55" },
  { title: "Camp Nou Roar", artist: "Barça FC", img: u("1493225457124-a3eb161ffa5f", 400, 400), dur: "3:21" },
  { title: "Late Commit", artist: "Maya", img: u("1470225620780-dba8ba36b745", 400, 400), dur: "5:14" },
];

export const PHOTOS = [
  "1507525428034-b723cf961d3e","1504674900247-0877df9cc836","1517694712202-14dd9538aa97",
  "1508098682722-e99c43a406b2","1542204165-65bf26472b9b","1485846234645-a62644f84728",
  "1502685104226-ee32379fefbe","1540747913346-19e32dc3e97e","1551958219-acbc608c6377",
  "1496180470114-6ef490f3ff22","1493225457124-a3eb161ffa5f","1478720568477-152d9b164e26",
].map((id) => u(id, 600, 600));

export const BUSINESS_KPIS = [
  { label: "Revenue (30d)", value: "₹48.2L", delta: "+12.4%", up: true },
  { label: "Active Customers", value: "12,840", delta: "+3.1%", up: true },
  { label: "Avg Order Value", value: "₹3,720", delta: "-1.2%", up: false },
  { label: "Conversion", value: "4.8%", delta: "+0.6%", up: true },
];

export const ANALYTICS_SERIES = [12, 18, 14, 22, 28, 24, 32, 38, 34, 42, 48, 56];
