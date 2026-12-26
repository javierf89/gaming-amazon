/**
 * Shared zero-dependency Amazon ALL-GAMING deals & coupons engine.
 * Compatible with both Node.js 20+ (GitHub Actions) and Cloudflare Workers (V8 runtime).
 */

export const USER_AGENT =
  'GamingAmazonBot/1.0 (+https://github.com/javierf89/gaming-amazon)';

export const MAX_DEAL_AGE_MS = 120 * 24 * 60 * 60 * 1000; // 120 días

export const CATEGORIES = [
  { slug: 'ratones', label: 'Mouses / Ratones' },
  { slug: 'teclados', label: 'Teclados' },
  { slug: 'audifonos', label: 'Headsets / Audio' },
  { slug: 'monitores', label: 'Monitores' },
  { slug: 'mandos', label: 'Mandos / Controles' },
  { slug: 'consolas', label: 'Consolas y Juegos' },
  { slug: 'componentes', label: 'Componentes y SSD' },
  { slug: 'pc_laptops', label: 'Laptops y PCs' },
  { slug: 'streaming', label: 'Streaming y Captura' },
  { slug: 'sillas', label: 'Sillas y Setup' },
];

export const PLATFORMS = [
  { slug: 'pc', label: 'PC' },
  { slug: 'ps', label: 'PlayStation' },
  { slug: 'xbox', label: 'Xbox' },
  { slug: 'switch', label: 'Switch' },
  { slug: 'handheld', label: 'Portátiles' },
  { slug: 'vr', label: 'VR' },
];

export const SLICKDEALS_FEEDS = [
  // Category feeds (12)
  {
    id: 'sd_mouse',
    label: 'SD Gaming Mouse',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+mouse&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_keyboard',
    label: 'SD Gaming Keyboard',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+keyboard&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_mech_kb',
    label: 'SD Mechanical KB',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=mechanical+keyboard&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_headset',
    label: 'SD Gaming Headset',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+headset&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_monitor',
    label: 'SD Gaming Monitor',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+monitor&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_oled',
    label: 'SD OLED Monitor',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=oled+monitor&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_controller',
    label: 'SD Controllers',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=wireless+controller&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_ps5',
    label: 'SD PS5',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=ps5&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_switch',
    label: 'SD Nintendo Switch',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=nintendo+switch&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_xbox',
    label: 'SD Xbox',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=xbox&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_chair',
    label: 'SD Gaming Chair',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+chair&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_ssd',
    label: 'SD NVMe SSD',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=nvme+ssd&searcharea=deals&searchin=title&isUserSearch=1',
  },
  // Brand & Coupon feeds (12)
  {
    id: 'sd_razer',
    label: 'SD Razer',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=razer&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_logitech_g',
    label: 'SD Logitech G',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=logitech+g&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_corsair',
    label: 'SD Corsair',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=corsair&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_asus_rog',
    label: 'SD ASUS ROG',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=asus+rog&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_steelseries',
    label: 'SD SteelSeries',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=steelseries&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_hyperx',
    label: 'SD HyperX',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=hyperx&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_8bitdo',
    label: 'SD 8BitDo',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=8bitdo&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_turtle_beach',
    label: 'SD Turtle Beach',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=turtle+beach&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_redragon',
    label: 'SD Redragon',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=redragon&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_keychron',
    label: 'SD Keychron',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=keychron&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_elgato',
    label: 'SD Elgato',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=elgato&searcharea=deals&searchin=title&isUserSearch=1',
  },
  {
    id: 'sd_coupons',
    label: 'SD Cupones Gaming',
    provider: 'slickdeals',
    url: 'https://slickdeals.net/newsearch.php?rss=1&q=gaming+coupon+amazon&searcharea=deals&searchin=first&isUserSearch=1',
  },
];

export const DEALNEWS_FEEDS = [
  {
    id: 'dn_videogames',
    label: 'DN Videojuegos Amazon',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c191/Gaming-Toys/Video-Games/?rss=1',
  },
  {
    id: 'dn_monitors',
    label: 'DN Monitores Amazon',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c75/Computers/Peripherals/Monitors/?rss=1',
  },
  {
    id: 'dn_input',
    label: 'DN Periféricos Amazon',
    provider: 'dealnews',
    url: 'https://www.dealnews.com/s313/Amazon/c70/Computers/Peripherals/Input-Devices/?rss=1',
  },
];

export const EXCLUDE_KEYWORDS = [
  'gel pen',
  'liquid gel',
  'ballpoint',
  'pencil',
  'ink cartridge',
  'toner',
  'printer',
  'paper shredder',
  'comforter',
  'quilt',
  'mattress',
  'bedding',
  'sheet set',
  'pillow',
  'shampoo',
  'vitamin',
  'supplement',
  'protein',
  'dog food',
  'cat food',
  '360 degree vr camera',
  'kodak pixpro',
  'action camera',
  'dash cam',
  'security camera',
  'baby monitor',
  'blood pressure',
  'lawn mower',
  'vacuum',
  'air fryer',
  'coffee maker',
  'remote control outlet',
  'light switch',
  'wall switch',
  'smart plug',
  'extension cord',
  'surge protector only',
];

const INCLUDE_SIGNALS = [
  'gaming',
  'gamer',
  'ps5',
  'ps4',
  'playstation',
  'dualsense',
  'xbox',
  'nintendo',
  'nintendo switch',
  'switch 2',
  'switch oled',
  'switch lite',
  'joy-con',
  'steam deck',
  'rog ally',
  'legion go',
  'meta quest',
  'oculus',
  'psvr',
  'controller',
  'gamepad',
  'joystick',
  'racing wheel',
  'arcade stick',
  'flight stick',
  'hotas',
  'mechanical keyboard',
  'magnetic keyboard',
  'hall effect',
  'keychron',
  'redragon',
  'razer',
  'logitech g',
  'g502',
  'g515',
  'g923',
  'g305',
  'g703',
  'pro x superlight',
  'steelseries',
  'hyperx',
  'corsair',
  'asus rog',
  'tuf gaming',
  'turtle beach',
  '8bitdo',
  'elgato',
  'stream deck',
  'scuf',
  'gamesir',
  'backbone',
  'alienware',
  'acer nitro',
  'predator',
  'ultragear',
  'odyssey g',
  '144hz',
  '165hz',
  '180hz',
  '200hz',
  '240hz',
  '360hz',
  '480hz',
  'oled',
  'wqhd',
  'qhd',
  'freesync',
  'g-sync',
  'geforce',
  'rtx 40',
  'rtx 50',
  'radeon rx',
  'ryzen',
  'x3d',
  'nvme',
  'm.2 ssd',
  'pcie 4.0',
  'pcie 5.0',
  'internal solid state',
  'ddr5',
  'atx',
  'pc case',
  'mid-tower',
  'cpu cooler',
  'aio',
  'capture card',
  'mousepad',
  'mouse pad',
  'gaming mouse',
  'gaming headset',
  'gaming chair',
  'gaming desk',
  'gaming mic',
];

const COUPON_STOPWORDS = new Set([
  'PRIME',
  'AMAZON',
  'CHECKOUT',
  'APPLY',
  'COUPON',
  'PROMO',
  'CLICK',
  'FREE',
  'SAVINGS',
  'ONLINE',
  'LIMITED',
  'ORDER',
  'ORDERS',
  'CODES',
  'OFFER',
  'EXTRA',
  'SELECT',
  'TODAY',
  'BELOW',
  'ABOVE',
  'PRICE',
  'TOTAL',
  'VALID',
  'ENTER',
  'USING',
]);

const KNOWN_BRANDS = [
  {
    name: 'Logitech G',
    patterns: [/\blogitech\s+g\b/i, /\bg502\b/i, /\bg515\b/i, /\bg923\b/i, /\bg305\b/i, /\bg29\b/i, /\bg703\b/i, /pro\s+x\s+superlight/i, /\blightspeed\b/i],
  },
  { name: 'Logitech', patterns: [/\blogitech\b/i] },
  { name: 'Razer', patterns: [/\brazer\b/i] },
  { name: 'ASUS ROG / TUF', patterns: [/asus\s*rog/i, /\brog\b/i, /tuf\s+gaming/i, /\basus\b/i] },
  { name: 'Corsair', patterns: [/\bcorsair\b/i] },
  { name: 'HyperX', patterns: [/\bhyperx\b/i] },
  { name: 'SteelSeries', patterns: [/\bsteelseries\b/i] },
  { name: '8BitDo', patterns: [/\b8bitdo\b/i] },
  { name: 'Turtle Beach', patterns: [/\bturtle\s+beach\b/i] },
  { name: 'Redragon', patterns: [/\bredragon\b/i] },
  { name: 'Keychron', patterns: [/\bkeychron\b/i] },
  { name: 'Elgato', patterns: [/\belgato\b/i] },
  { name: 'PlayStation', patterns: [/\bplaystation\b/i, /\bps5\b/i, /\bps4\b/i, /\bdualsense\b/i] },
  { name: 'Xbox', patterns: [/\bxbox\b/i] },
  { name: 'Nintendo', patterns: [/\bnintendo\b/i, /\bswitch\s+(?:2|oled|lite)\b/i, /joy-con/i] },
  { name: 'Meta Quest', patterns: [/meta\s+quest/i, /\boculus\b/i] },
  { name: 'Samsung', patterns: [/\bsamsung\b/i, /odyssey\s+g/i] },
  { name: 'LG UltraGear', patterns: [/ultragear/i, /\blg\b/i] },
  { name: 'MSI', patterns: [/\bmsi\b/i] },
  { name: 'Acer', patterns: [/\bacer\b/i, /\bpredator\b/i, /\bnitro\b/i] },
  { name: 'Alienware / Dell', patterns: [/\balienware\b/i, /\bdell\b/i] },
  { name: 'Lenovo Legion', patterns: [/\blegion\b/i, /\blenovo\b/i] },
  { name: 'HP Omen / Victus', patterns: [/\bomen\b/i, /\bvictus\b/i, /\bhp\b/i] },
  { name: 'Gigabyte / AORUS', patterns: [/\bgigabyte\b/i, /\baorus\b/i] },
  { name: 'AMD', patterns: [/\bamd\b/i, /\bryzen\b/i, /\bradeon\b/i] },
  { name: 'NVIDIA', patterns: [/\bnvidia\b/i, /\bgeforce\b/i] },
  { name: 'WD_BLACK / Western Digital', patterns: [/wd_?black/i, /western\s+digital/i] },
  { name: 'Crucial', patterns: [/\bcrucial\b/i] },
  { name: 'Lexar', patterns: [/\blexar\b/i] },
  { name: 'SCUF', patterns: [/\bscuf\b/i] },
  { name: 'GameSir', patterns: [/\bgamesir\b/i] },
  { name: 'Backbone', patterns: [/\bbackbone\b/i] },
  { name: 'PowerA', patterns: [/\bpowera\b/i] },
  { name: 'PDP', patterns: [/\bpdp\b/i] },
  { name: 'Hori', patterns: [/\bhori\b/i] },
  { name: 'Thrustmaster', patterns: [/\bthrustmaster\b/i] },
  { name: 'AOC', patterns: [/\baoc\b/i] },
  { name: 'BenQ / Zowie', patterns: [/\bbenq\b/i, /\bzowie\b/i] },
  { name: 'ViewSonic', patterns: [/\bviewsonic\b/i] },
  { name: 'NZXT', patterns: [/\bnzxt\b/i] },
  { name: 'Lian Li', patterns: [/\blian\s+li\b/i] },
  { name: 'Thermaltake', patterns: [/\bthermaltake\b/i] },
  { name: 'Cooler Master', patterns: [/cooler\s+master/i] },
  { name: 'Noctua', patterns: [/\bnoctua\b/i] },
  { name: 'Royal Kludge', patterns: [/royal\s+kludge/i, /\brk\d{2,3}\b/i] },
  { name: 'Epomaker', patterns: [/\bepomaker\b/i] },
  { name: 'Glorious', patterns: [/\bglorious\b/i] },
  { name: 'Fifine', patterns: [/\bfifine\b/i] },
  { name: 'Secretlab', patterns: [/\bsecretlab\b/i] },
  { name: 'RESPAWN', patterns: [/\brespawn\b/i] },
  { name: 'GTPLAYER', patterns: [/\bgtplayer\b/i] },
  { name: 'BestOffice', patterns: [/\bbestoffice\b/i] },
  { name: 'Goplus', patterns: [/\bgoplus\b/i] },
  { name: 'Amazon Basics', patterns: [/amazon\s*basics/i] },
];

const MODEL_STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'wireless',
  'wired',
  'gaming',
  'free',
  'shipping',
  'prime',
  'amazon',
  'sale',
  'off',
  'coupon',
  'promo',
  'code',
  'select',
  'colors',
  'various',
  'black',
  'white',
  'gray',
  'grey',
  'blue',
  'red',
  'green',
  'purple',
  'pink',
  'silver',
  'standard',
  'edition',
  'new',
  'at',
  'via',
  'on',
  'in',
  'to',
  'pc',
  'mac',
  'rgb',
]);

export function decodeHtmlEntities(input) {
  if (!input) return '';
  return String(input)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'");
}

export function htmlToText(htmlStr) {
  if (!htmlStr) return '';
  const decoded = decodeHtmlEntities(htmlStr);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[list\]|\[\*\]|\[\/list\]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function unwrapCdata(raw) {
  if (!raw) return '';
  return raw.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1').trim();
}

function getTagValue(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const m = block.match(re);
  return m ? unwrapCdata(m[1]) : '';
}

function getTagAttr(block, tagName, attrName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}\\s+[^>]*${attrName}=["']([^"']+)["'][^>]*\\/?>`, 'i');
  const m = block.match(re);
  return m ? decodeHtmlEntities(m[1]).trim() : '';
}

export function parseRssItems(xml) {
  if (!xml) return [];
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const block of itemMatches) {
    const title = decodeHtmlEntities(getTagValue(block, 'title')).replace(/\s+/g, ' ').trim();
    const link = decodeHtmlEntities(getTagValue(block, 'link')).trim();
    const pubDate = decodeHtmlEntities(getTagValue(block, 'pubDate')).trim();
    const descriptionRaw = getTagValue(block, 'description');
    const contentRaw = getTagValue(block, 'content:encoded');
    const mediaUrl = getTagAttr(block, 'media:content', 'url');
    const dnPrice = decodeHtmlEntities(getTagValue(block, 'dealnews:price')).trim();
    const dnRetailer = decodeHtmlEntities(getTagValue(block, 'dealnews:retailer')).trim();
    const dnCategory = decodeHtmlEntities(getTagValue(block, 'dealnews:category')).trim();
    const dnExpires = decodeHtmlEntities(getTagValue(block, 'dealnews:expires')).trim();
    const dnCuratorPick = decodeHtmlEntities(getTagValue(block, 'dealnews:curatorPick')).trim();

    if (!title || !link) continue;

    items.push({
      title,
      link,
      pubDate,
      descriptionRaw,
      contentRaw,
      mediaUrl,
      dnPrice,
      dnRetailer,
      dnCategory,
      dnExpires,
      dnCuratorPick: dnCuratorPick.toLowerCase() === 'true',
    });
  }

  return items;
}

export function isGamingItem(title, feedId = '') {
  const lower = title.toLowerCase();

  for (const bad of EXCLUDE_KEYWORDS) {
    if (lower.includes(bad)) {
      return false;
    }
  }

  if (feedId === 'dn_videogames') {
    return true;
  }

  return INCLUDE_SIGNALS.some((sig) => lower.includes(sig));
}

export function isConfirmedAmazon(item, provider, rawBlob) {
  if (provider === 'dealnews') {
    return Boolean(item.dnRetailer && item.dnRetailer.toLowerCase() === 'amazon');
  }
  const lower = rawBlob.toLowerCase();
  if (lower.includes('data-store-slug="amazon"')) return true;
  if (lower.includes('data-product-exitwebsite="amazon.com"')) return true;
  if (lower.includes('data-aps-asin=')) return true;
  if (/\bamazon\.com\b/i.test(rawBlob)) return true;
  if (/\bat\s+amazon\b/i.test(item.title) || /\bvia\s+amazon\b/i.test(rawBlob)) return true;
  return false;
}

function stripShippingThresholds(text) {
  return String(text || '')
    .replace(/\bon\s+\$\d+(?:\.\d{2})?\+?\s*(?:orders?)?/gi, ' ')
    .replace(/\$\d+(?:\.\d{2})?\+\s*orders?/gi, ' ')
    .replace(/\borders?\s+(?:over\s+)?\$\d+(?:\.\d{2})?\+?/gi, ' ')
    .replace(/\bshipping\s+is\s+free[^.]*\$/gi, ' ');
}

function parseNumber(raw) {
  if (!raw) return null;
  const num = parseFloat(String(raw).replace(/,/g, ''));
  return Number.isFinite(num) ? Math.round(num * 100) / 100 : null;
}

export function extractPrices(item, plainText, provider) {
  const cleanedTitle = stripShippingThresholds(item.title);
  const cleanedBody = stripShippingThresholds(plainText);

  let price = null;

  if (provider === 'dealnews' && item.dnPrice) {
    const p = parseNumber(item.dnPrice);
    if (p !== null && p >= 3.99 && p <= 4500) price = p;
  }

  if (price === null && provider === 'slickdeals') {
    const eqMatch = cleanedBody.match(/=\s*\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/);
    if (eqMatch) {
      const p = parseNumber(eqMatch[1]);
      if (p !== null && p >= 3.99 && p <= 4500) price = p;
    }
  }

  if (price === null) {
    const titleMatch = cleanedTitle.match(/\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/);
    if (titleMatch) {
      const p = parseNumber(titleMatch[1]);
      if (p !== null && p >= 3.99 && p <= 4500) price = p;
    }
  }

  if (price === null) {
    const forMatch = cleanedBody.match(/\bfor\s+\*?\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i);
    if (forMatch) {
      const p = parseNumber(forMatch[1]);
      if (p !== null && p >= 3.99 && p <= 4500) price = p;
    }
  }

  if (price === null) return { price: null, originalPrice: null, discountPct: null, savingsUsd: 0 };

  const origCandidates = [];
  const origPatterns = [
    /on\s+sale\s+for\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)\s*-\s*\$/i,
    /\bvs\.?\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\bdown\s+from\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\bregularly\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\breg\.?\s+\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
    /\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)\s+list\s+price/i,
    /90-day\s+average\s+price:\s*\$(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i,
  ];

  for (const re of origPatterns) {
    const m = `${cleanedTitle} ${cleanedBody}`.match(re);
    if (m) {
      const candidate = parseNumber(m[1]);
      if (candidate !== null && candidate > price && candidate <= price * 5) {
        origCandidates.push(candidate);
      }
    }
  }

  let originalPrice = origCandidates.length ? Math.max(...origCandidates) : null;

  if (originalPrice === null) {
    const pctMatch = cleanedBody.match(/\b(\d{2})%\s*off\b/i);
    if (pctMatch) {
      const pct = parseInt(pctMatch[1], 10);
      if (pct >= 10 && pct <= 80) {
        const derived = Math.round((price / (1 - pct / 100)) * 100) / 100;
        if (derived > price && derived <= price * 5) {
          originalPrice = derived;
        }
      }
    }
  }

  const savingsUsd =
    originalPrice && originalPrice > price
      ? Math.round((originalPrice - price) * 100) / 100
      : 0;

  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  return { price, originalPrice, discountPct, savingsUsd };
}

export function extractAsin(rawBlob) {
  if (!rawBlob) return null;
  const decoded = decodeHtmlEntities(rawBlob);
  const attrMatch = decoded.match(/data-aps-asin=["']([A-Z0-9]{10})["']/i);
  if (attrMatch) return attrMatch[1].toUpperCase();

  const urlMatch = decoded.match(
    /amazon\.com\/(?:[^"'\s<>]+\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#"'&\s]|$)/i
  );
  if (urlMatch) return urlMatch[1].toUpperCase();

  return null;
}

export function extractImage(item, rawBlob) {
  if (item.mediaUrl && /^https:\/\//i.test(item.mediaUrl)) {
    return item.mediaUrl;
  }
  const decoded = decodeHtmlEntities(rawBlob);
  const imgMatch = decoded.match(/<img[^>]+src=["'](https:\/\/[^"']+)["']/i);
  if (imgMatch) {
    return imgMatch[1];
  }
  return null;
}

export function extractCoupon(title, plainText) {
  const combined = `${title} . ${plainText}`;

  const codeRe =
    /(?:[Pp][Rr][Oo][Mm][Oo]|[Cc][Oo][Uu][Pp][Oo][Nn]|[Dd][Ii][Ss][Cc][Oo][Uu][Nn][Tt])\s+[Cc][Oo][Dd][Ee]\s*[:#]?\s*["']?([A-Z0-9]{5,18})\b/g;

  let codeMatch;
  while ((codeMatch = codeRe.exec(combined)) !== null) {
    const code = codeMatch[1];
    if (COUPON_STOPWORDS.has(code)) continue;
    const hasDigit = /\d/.test(code);
    if (!hasDigit && code.length < 6) continue;

    const windowStart = Math.max(0, codeMatch.index - 80);
    const windowEnd = Math.min(combined.length, codeMatch.index + codeMatch[0].length + 80);
    const snippet = combined.slice(windowStart, windowEnd);
    const savingsMatch = snippet.match(/(\$\d+(?:\.\d{2})?\s*off|\b\d{1,2}%\s*off\b)/i);
    const label = savingsMatch
      ? `Código ${savingsMatch[1].toUpperCase()}`
      : 'Código promocional';

    return {
      hasCoupon: true,
      type: 'code',
      code,
      label,
      instructions: `Copia el código ${code} y pégalo al finalizar la compra en Amazon.`,
    };
  }

  const clipRe =
    /clip(?:'|’)?\s+(?:the\s+)?(?:[\w$-]+\s+){0,4}coupon|on-page\s+coupon|w\/\s*coupon|with\s+coupon|\b\d+%\s*off\s*coupon|\$\d+(?:\.\d{2})?\s*off\s*(?:when you\s*)?(?:'?clip'?\s*(?:the\s*)?)?coupon/i;

  const clipInBody = plainText.match(clipRe);
  const clipMatch = clipInBody || combined.match(clipRe);
  if (clipMatch) {
    const sourceText = clipInBody ? plainText : combined;
    const idx = clipMatch.index ?? 0;
    const snippet = sourceText.slice(Math.max(0, idx - 60), Math.min(sourceText.length, idx + 80));
    const savingsMatch = snippet.match(/(\$\d+(?:\.\d{2})?\s*off|\b\d{1,2}%\s*off\b)/i);
    const label = savingsMatch
      ? `Cupón ${savingsMatch[1].toUpperCase()}`
      : 'Cupón en página';

    return {
      hasCoupon: true,
      type: 'clip',
      code: null,
      label,
      instructions: 'Activa la casilla del cupón en la página del producto en Amazon.',
    };
  }

  return {
    hasCoupon: false,
    type: 'none',
    code: null,
    label: null,
    instructions: null,
  };
}

export function cleanQueryForAmazon(title) {
  let q = String(title || '')
    .replace(/^\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*[:|–-]\s*/g, '')
    .replace(/\+\s*free\s+(?:shipping|s&h).*$/i, '')
    .replace(/\b(?:w\/|with)\s+(?:prime|coupon|promo\s+code).*$/i, '')
    .replace(/\b(?:for|at)\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?/gi, '')
    .replace(/\$\d+(?:,\d{3})*(?:\.\d{2})?\*?(?:\s+AC\b)?/gi, '')
    .replace(/\b(?:FS\s+)?AMAZON\b/gi, '')
    .replace(/\bat\s+amazon\b/gi, '')
    .replace(/\((?:various|select\s+colors?|standard|black|white|gray|grey|purple|blue|physical)\)/gi, '')
    .replace(/[|*]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return q.split(' ').slice(0, 9).join(' ').trim();
}

export function cleanDisplayTitle(title) {
  return String(title || '')
    .replace(/^\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*[:|–-]\s*/g, '')
    .replace(/\s*\+\s*free\s+(?:shipping|s&h).*$/i, '')
    .replace(/\s+\bfor\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?\s*$/i, '')
    .replace(/\s+\$\d+(?:,\d{3})*(?:\.\d{2})?\*?(?:\s+AC\b|\s+(?:at\s+amazon|w\/\s*(?:prime|coupon).*))?$/i, '')
    .replace(/\s+at\s+amazon\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectBrand(title) {
  for (const entry of KNOWN_BRANDS) {
    if (entry.patterns.some((re) => re.test(title))) {
      return entry.name;
    }
  }
  return 'Otra marca';
}

export function detectPlatforms(title) {
  const platforms = [];
  if (/\bps5\b|\bps4\b|playstation|dualsense/i.test(title)) platforms.push('ps');
  if (/\bxbox\b/i.test(title)) platforms.push('xbox');
  if (/nintendo|\bswitch\s+(?:2|oled|lite)\b|joy-con/i.test(title)) platforms.push('switch');
  if (/steam\s+deck|rog\s+ally|legion\s+go|handheld/i.test(title)) platforms.push('handheld');
  if (/meta\s+quest|oculus|psvr|\bvr\s+gaming\b|\bpc\s*vr\b/i.test(title)) platforms.push('vr');
  if (
    /\bpc\b|windows|desktop|laptop|atx|nvme|m\.2|ddr5|ryzen|geforce|radeon|displayport|usb-c|mechanical\s+keyboard|magnetic\s+keyboard|gaming\s+mouse|gaming\s+monitor|oled\s+monitor|stream\s+deck|capture\s+card|pc\s+case|cpu\s+cooler/i.test(
      title
    )
  ) {
    platforms.push('pc');
  }
  if (platforms.length === 0) {
    platforms.push('pc');
  }
  return [...new Set(platforms)];
}

export function detectCategory(title, feedId = '') {
  const lower = title.toLowerCase();

  // Order matters so specific peripherals/components don't land in consoles or laptops
  if (/gaming\s+chair|recliner|gaming\s+desk|desk\s+mat|mouse\s*pad|steam\s+deck\s+dock|charging\s+dock|monitor\s+arm|headset\s+stand|link\s+cable/.test(lower)) {
    return { slug: 'sillas', label: 'Sillas y Setup' };
  }
  if (/stream\s+deck|capture\s+card|elgato|webcam|microphone|\bmic\b|key\s+light|cam\s+link|wave\s+dx|xlr/.test(lower)) {
    return { slug: 'streaming', label: 'Streaming y Captura' };
  }
  if (/\bmonitor\b|ultragear|odyssey\s+g|144hz|165hz|180hz|200hz|240hz|360hz|480hz|\bwqhd\b|\bqhd\b/.test(lower)) {
    return { slug: 'monitores', label: 'Monitores' };
  }
  if (/\blaptop\b|mini\s+pc|gaming\s+pc|desktop\s+pc|gaming\s+desktop|notebook/.test(lower)) {
    return { slug: 'pc_laptops', label: 'Laptops y PCs' };
  }
  if (/nvme|m\.2\s+ssd|\bssd\b|solid\s+state|pc\s+case|mid-tower|atx\b|cpu\s+cooler|\baio\b|ddr5|ram\b|processor|ryzen|geforce|rtx\s+[45]\d{3}|radeon\s+rx|power\s+supply|psu\b|motherboard|cooling\s+fan|case\s+fan|gpu\b|graphics\s+card|microsd/.test(lower)) {
    return { slug: 'componentes', label: 'Componentes y SSD' };
  }
  if (/controller|gamepad|joystick|racing\s+wheel|arcade\s+stick|flight\s+stick|hotas|dualsense|joy-con|scuf|8bitdo|gamesir|backbone|thumbstick/.test(lower)) {
    return { slug: 'mandos', label: 'Mandos / Controles' };
  }
  if (/\bmouse\b|\bmice\b|deathadder|viper|basilisk|superlight|g502|g305|g703/.test(lower)) {
    return { slug: 'ratones', label: 'Mouses / Ratones' };
  }
  if (/keyboard|keycap|keychron|redragon\s+k|royal\s+kludge|apex\s+pro|huntsman|blackwidow|g515/.test(lower)) {
    return { slug: 'teclados', label: 'Teclados' };
  }
  if (/headset|earbuds|headphones|cloud\s+(?:ii|iii|alpha|flight|stinger)|arctis|blackshark|kraken|recon\s+\d+|stealth\s+\d+|speaker/.test(lower)) {
    return { slug: 'audifonos', label: 'Headsets / Audio' };
  }
  if (feedId === 'dn_videogames' || /\bps5\b|\bps4\b|playstation|xbox|nintendo|\bswitch\s+(?:2|oled|lite)\b|meta\s+quest|oculus|steam\s+deck|rog\s+ally|legion\s+go/.test(lower)) {
    return { slug: 'consolas', label: 'Consolas y Juegos' };
  }
  return { slug: 'sillas', label: 'Sillas y Setup' };
}

function makeModelKey(deal) {
  const brand = (deal.brand || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const tokens = cleanQueryForAmazon(deal.title)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !MODEL_STOPWORDS.has(t));
  const core = [...new Set(tokens)].slice(0, 4).join('-');
  return `${brand}:${core}`;
}

function stableId(prefix, seed) {
  let hash = 5381;
  for (let i = 0; i < seed.length; i += 1) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  return `${prefix}-${hash.toString(36)}`;
}

function parseIsoDate(raw) {
  const ms = Date.parse(raw || '');
  return Number.isFinite(ms) ? new Date(ms).toISOString() : new Date().toISOString();
}

function normalizeItem(item, feed) {
  const rawBlob = `${item.title}\n${item.descriptionRaw || ''}\n${item.contentRaw || ''}`;
  if (!isConfirmedAmazon(item, feed.provider, rawBlob)) return null;
  if (!isGamingItem(item.title, feed.id)) return null;

  const publishedAt = parseIsoDate(item.pubDate);
  const pubMs = Date.parse(publishedAt);
  if (Number.isFinite(pubMs) && Date.now() - pubMs > MAX_DEAL_AGE_MS) {
    return null;
  }

  const plainText = htmlToText(`${item.descriptionRaw || ''} ${item.contentRaw || ''}`);
  const { price, originalPrice, discountPct, savingsUsd } = extractPrices(
    item,
    plainText,
    feed.provider
  );
  if (price === null) return null;

  const asin = extractAsin(rawBlob);
  const query = cleanQueryForAmazon(item.title);
  const amazonUrl = asin
    ? `https://www.amazon.com/dp/${asin}`
    : `https://www.amazon.com/s?k=${encodeURIComponent(query)}&s=price-asc-rank`;
  const couponSearchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    `${query} coupon`
  )}`;

  const coupon = extractCoupon(item.title, plainText);
  const category = detectCategory(item.title, feed.id);
  const brand = detectBrand(item.title);
  const platforms = detectPlatforms(item.title);
  const image = extractImage(item, rawBlob);

  const snippet = plainText
    .replace(/Thumb Score:\s*[-+]?\d+/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 170);

  const wireless = /wireless|bluetooth|lightspeed|hyperspeed|tri-mode|2\.4\s*ghz/i.test(
    `${item.title} ${snippet}`
  );
  const rgb = /\brgb\b|chroma|icue|aura\s+sync|backlit|led\s+light/i.test(
    `${item.title} ${snippet}`
  );

  return {
    id: asin ? `amz-${asin}` : stableId(feed.provider, item.link || item.title),
    asin: asin || null,
    hasDirectAsin: Boolean(asin),
    title: cleanDisplayTitle(item.title),
    brand,
    isKnownBrand: brand !== 'Otra marca',
    category: category.slug,
    categoryLabel: category.label,
    platforms,
    price,
    originalPrice,
    discountPct,
    savingsUsd,
    currency: 'USD',
    amazonUrl,
    dealUrl: item.link,
    couponSearchUrl,
    image,
    coupon,
    freeShipping: /free\s+(?:shipping|s&h)/i.test(`${item.title} ${plainText}`),
    prime: /\bprime\b/i.test(`${item.title} ${plainText}`),
    wireless,
    rgb,
    snippet,
    publishedAt,
    sources: [feed.provider === 'dealnews' ? 'DealNews' : 'Slickdeals'],
    curatorPick: Boolean(item.dnCuratorPick),
  };
}

function couponRank(coupon) {
  if (!coupon || !coupon.hasCoupon) return 0;
  return coupon.type === 'code' ? 2 : 1;
}

function pickHigherResImage(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  const score = (u) => {
    const m = u.match(/(\d{2,4})x(\d{2,4})/);
    if (m) return parseInt(m[1], 10) * parseInt(m[2], 10);
    const hw = u.match(/[?&]h=(\d+)/);
    if (hw) return parseInt(hw[1], 10) * parseInt(hw[1], 10);
    return 50000;
  };
  return score(b) > score(a) ? b : a;
}

function mergeTwoDeals(existing, incoming) {
  const preferIncomingPrice = incoming.price < existing.price;
  const winnerPrice = preferIncomingPrice ? incoming.price : existing.price;
  const bestOriginal =
    [existing.originalPrice, incoming.originalPrice]
      .filter((v) => typeof v === 'number' && v > winnerPrice)
      .sort((a, b) => b - a)[0] || null;
  const savingsUsd = bestOriginal ? Math.round((bestOriginal - winnerPrice) * 100) / 100 : 0;
  const discountPct = bestOriginal
    ? Math.round(((bestOriginal - winnerPrice) / bestOriginal) * 100)
    : null;

  const hasIncomingAsin = Boolean(incoming.asin);
  const hasExistingAsin = Boolean(existing.asin);
  const asin = existing.asin || incoming.asin || null;
  const amazonUrl = hasExistingAsin
    ? existing.amazonUrl
    : hasIncomingAsin
      ? incoming.amazonUrl
      : existing.amazonUrl;

  const bestCoupon =
    couponRank(incoming.coupon) > couponRank(existing.coupon)
      ? incoming.coupon
      : existing.coupon;

  const brand =
    existing.brand && existing.brand !== 'Otra marca'
      ? existing.brand
      : incoming.brand || 'Otra marca';

  const platforms = [...new Set([...(existing.platforms || []), ...(incoming.platforms || [])])];
  const sources = [...new Set([...(existing.sources || []), ...(incoming.sources || [])])];

  const publishedAt =
    Date.parse(incoming.publishedAt) > Date.parse(existing.publishedAt)
      ? incoming.publishedAt
      : existing.publishedAt;

  return {
    ...existing,
    asin,
    hasDirectAsin: Boolean(asin),
    brand,
    isKnownBrand: brand !== 'Otra marca',
    platforms: platforms.length ? platforms : ['pc'],
    price: winnerPrice,
    originalPrice: bestOriginal,
    discountPct,
    savingsUsd,
    amazonUrl,
    dealUrl: preferIncomingPrice ? incoming.dealUrl : existing.dealUrl,
    image: pickHigherResImage(existing.image, incoming.image),
    coupon: bestCoupon,
    freeShipping: Boolean(existing.freeShipping || incoming.freeShipping),
    prime: Boolean(existing.prime || incoming.prime),
    wireless: Boolean(existing.wireless || incoming.wireless),
    rgb: Boolean(existing.rgb || incoming.rgb),
    publishedAt,
    sources,
    curatorPick: Boolean(existing.curatorPick || incoming.curatorPick),
    title:
      existing.title.length >= incoming.title.length && existing.title.length <= 120
        ? existing.title
        : incoming.title,
  };
}

export function sortDeals(deals) {
  return [...deals].sort((a, b) => {
    if (a.price !== b.price) return a.price - b.price;
    const cDiff = couponRank(b.coupon) - couponRank(a.coupon);
    if (cDiff !== 0) return cDiff;
    return Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0);
  });
}

export function mergeDeals(primaryDeals = [], secondaryDeals = []) {
  const combined = [...primaryDeals, ...secondaryDeals].filter(
    (d) => d && typeof d.price === 'number' && d.price > 0 && d.title && d.amazonUrl
  );

  const byAsin = new Map();
  const nonAsinList = [];

  for (const deal of combined) {
    const brand = deal.brand || detectBrand(deal.title);
    const normalized = {
      ...deal,
      brand,
      isKnownBrand: brand !== 'Otra marca',
      platforms: Array.isArray(deal.platforms) && deal.platforms.length ? deal.platforms : detectPlatforms(deal.title),
      wireless: Boolean(deal.wireless),
      rgb: Boolean(deal.rgb),
      savingsUsd:
        typeof deal.savingsUsd === 'number'
          ? deal.savingsUsd
          : deal.originalPrice && deal.originalPrice > deal.price
            ? Math.round((deal.originalPrice - deal.price) * 100) / 100
            : 0,
      sources: [...(deal.sources || [])],
    };

    if (normalized.asin) {
      const key = normalized.asin.toUpperCase();
      if (byAsin.has(key)) {
        byAsin.set(key, mergeTwoDeals(byAsin.get(key), normalized));
      } else {
        byAsin.set(key, normalized);
      }
    } else {
      nonAsinList.push(normalized);
    }
  }

  const result = [...byAsin.values()];

  for (const candidate of nonAsinList) {
    const cKey = makeModelKey(candidate);
    let matchedIdx = -1;
    if (cKey && !cKey.endsWith(':')) {
      matchedIdx = result.findIndex((existing) => {
        const eKey = makeModelKey(existing);
        if (eKey !== cKey) return false;
        const ratio =
          Math.abs(existing.price - candidate.price) /
          Math.max(existing.price, candidate.price);
        return ratio <= 0.2;
      });
    }
    if (matchedIdx >= 0) {
      result[matchedIdx] = mergeTwoDeals(result[matchedIdx], candidate);
    } else {
      result.push(candidate);
    }
  }

  return sortDeals(result);
}

async function fetchSingleFeed(feed, timeoutMs = 8000) {
  const started = Date.now();
  try {
    const response = await fetch(feed.url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      return {
        source: {
          id: feed.id,
          label: feed.label,
          ok: false,
          status: response.status,
          itemsParsed: 0,
          itemsKept: 0,
          ms: Date.now() - started,
        },
        deals: [],
      };
    }

    const xml = await response.text();
    const rawItems = parseRssItems(xml);
    const deals = [];
    for (const rawItem of rawItems) {
      const normalized = normalizeItem(rawItem, feed);
      if (normalized) deals.push(normalized);
    }

    return {
      source: {
        id: feed.id,
        label: feed.label,
        ok: true,
        status: response.status,
        itemsParsed: rawItems.length,
        itemsKept: deals.length,
        ms: Date.now() - started,
      },
      deals,
    };
  } catch (err) {
    return {
      source: {
        id: feed.id,
        label: feed.label,
        ok: false,
        status: 0,
        error: err?.message || 'Fetch error',
        itemsParsed: 0,
        itemsKept: 0,
        ms: Date.now() - started,
      },
      deals: [],
    };
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchInBatches(feeds, batchSize, timeoutMs) {
  const results = [];
  for (let i = 0; i < feeds.length; i += batchSize) {
    const batch = feeds.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map((feed) => fetchSingleFeed(feed, timeoutMs)));
    results.push(...batchResults);
  }
  return results;
}

export async function fetchLiveDeals({ timeoutMs = 8000 } = {}) {
  const sdPromise = fetchInBatches(SLICKDEALS_FEEDS, 8, timeoutMs);

  const dnResults = [];
  for (let i = 0; i < DEALNEWS_FEEDS.length; i += 1) {
    if (i > 0) await delay(350);
    dnResults.push(await fetchSingleFeed(DEALNEWS_FEEDS[i], timeoutMs));
  }

  const sdResults = await sdPromise;
  const allResults = [...sdResults, ...dnResults];

  const rawDeals = allResults.flatMap((r) => r.deals);
  const deals = mergeDeals(rawDeals, []);
  const sources = allResults.map((r) => r.source);

  return buildPayload(deals, sources);
}

/**
 * Live on-demand Amazon gaming search against Slickdeals RSS feeds.
 */
export async function searchLiveGamingDeals(rawQuery, { timeoutMs = 7000 } = {}) {
  const query = String(rawQuery || '').replace(/[^\w\s-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (query.length < 2) {
    return { query, updatedAt: new Date().toISOString(), deals: [], sources: [] };
  }

  const feeds = [
    {
      id: 'live_search_title',
      label: `Búsqueda: ${query}`,
      provider: 'slickdeals',
      url: `https://slickdeals.net/newsearch.php?rss=1&q=${encodeURIComponent(query)}&searcharea=deals&searchin=title&isUserSearch=1`,
    },
    {
      id: 'live_search_amazon',
      label: `Búsqueda Amazon: ${query}`,
      provider: 'slickdeals',
      url: `https://slickdeals.net/newsearch.php?rss=1&q=${encodeURIComponent(`${query} amazon`)}&searcharea=deals&searchin=first&isUserSearch=1`,
    },
  ];

  const results = await Promise.all(feeds.map((feed) => fetchSingleFeed(feed, timeoutMs)));
  const rawDeals = results.flatMap((r) => r.deals).map((d) => ({ ...d, liveSearch: true }));
  const deals = mergeDeals(rawDeals, []);
  const sources = results.map((r) => r.source);

  return {
    query,
    updatedAt: new Date().toISOString(),
    totalDeals: deals.length,
    deals,
    sources,
  };
}

export function buildPayload(deals, sources = []) {
  const sorted = sortDeals(deals);
  const couponDeals = sorted.filter((d) => d.coupon && d.coupon.hasCoupon).length;
  const couponCodeCount = sorted.filter((d) => d.coupon && d.coupon.type === 'code').length;
  const couponClipCount = sorted.filter((d) => d.coupon && d.coupon.type === 'clip').length;
  const directAsinDeals = sorted.filter((d) => d.hasDirectAsin).length;
  const minPrice = sorted.length ? sorted[0].price : null;
  const maxPrice = sorted.length ? sorted[sorted.length - 1].price : null;

  const byCategory = {};
  for (const cat of CATEGORIES) byCategory[cat.slug] = 0;
  const byPlatform = {};
  for (const p of PLATFORMS) byPlatform[p.slug] = 0;
  const byBrand = {};

  for (const d of sorted) {
    byCategory[d.category] = (byCategory[d.category] || 0) + 1;
    const brandName = d.brand || 'Otra marca';
    byBrand[brandName] = (byBrand[brandName] || 0) + 1;
    for (const p of d.platforms || ['pc']) {
      byPlatform[p] = (byPlatform[p] || 0) + 1;
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    totalDeals: sorted.length,
    couponDeals,
    directAsinDeals,
    cheapestPrice: minPrice,
    stats: {
      minPrice,
      maxPrice,
      byCategory,
      byPlatform,
      byBrand,
      couponCodeCount,
      couponClipCount,
    },
    sources,
    deals: sorted,
  };
}
