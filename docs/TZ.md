# 📋 TEXNIK TOPSHIRIQ (TZ) — Social Media Downloader

> **Loyiha nomi:** SaveMedia — Social Media Downloader  
> **Versiya:** 1.0  
> **Sana:** Fevral 2026  
> **Muallif:** Sanjar  
> **Status:** Draft

---

## 1. Loyiha haqida umumiy ma'lumot

| Field | Qiymat |
|-------|--------|
| **Loyiha nomi** | Social Media Downloader (SaveMedia) |
| **Loyiha turi** | Web Application (SPA + API) |
| **Maqsad** | Instagram, TikTok, YouTube, Twitter/X, Pinterest dan video/rasm/audio yuklab olish |
| **Monetizatsiya** | Donation (Buy Me a Coffee / Ko-fi) + ixtiyoriy AdSense |
| **Target auditoriya** | O'zbekiston va MDH foydalanuvchilari (16-35 yosh) |
| **Tillar** | O'zbek, Rus, English |

---

## 2. Tech Stack

### 2.1 Frontend

| Texnologiya | Versiya | Maqsad |
|-------------|---------|--------|
| **Next.js** | 14+ | React framework, SSR/SSG, SEO optimization |
| **TypeScript** | 5+ | Type safety, code quality |
| **Tailwind CSS** | 3.4+ | Utility-first CSS, responsive design |
| **Shadcn/UI** | Latest | UI komponentlar kutubxonasi |
| **React Query** | 5+ | Server state management, caching |
| **Zustand** | 4+ | Client state management (minimal) |
| **next-intl** | 3+ | i18n: O'zbek, Rus, Ingliz tillari |
| **Framer Motion** | 11+ | Animatsiyalar va transitions |

### 2.2 Backend

| Texnologiya | Versiya | Maqsad |
|-------------|---------|--------|
| **Next.js API Routes** | 14+ | Serverless API endpoints |
| **yt-dlp** | Latest | YouTube/video extraction engine |
| **Puppeteer** | 22+ | Instagram/TikTok scraping (fallback) |
| **Sharp** | 0.33+ | Image processing va optimization |
| **FFmpeg** | 6+ | Video/audio conversion |
| **Redis (Upstash)** | Free tier | Rate limiting, caching |
| **Zod** | 3+ | Input validation va schema |

### 2.3 Infrastructure

| Xizmat | Plan | Maqsad |
|--------|------|--------|
| **Vercel** | Hobby (Free) | Frontend hosting, Edge Functions |
| **Railway / Render** | Free → Pro | Backend worker (yt-dlp, FFmpeg) |
| **Cloudflare** | Free | CDN, DDoS protection, DNS |
| **Upstash Redis** | Free tier | Rate limiting, session cache |
| **Sentry** | Free tier | Error monitoring va tracking |
| **Plausible / Umami** | Self-hosted | Privacy-first analytics |
| **GitHub** | Free | Source code, CI/CD (Actions) |

### 2.4 Nega aynan shu stack?

- **Next.js** → SSR = SEO uchun #1 tanlov. Vercel da bepul deploy
- **yt-dlp** → Eng ishonchli video extraction tool. Open-source, community supported, doimiy update
- **Cloudflare** → Bepul DDoS protection + CDN. Sayt hech qachon yiqilmaydi
- **Upstash Redis** → Serverless Redis. Free tier 10K request/kun. Rate limiting uchun ideal
- **TypeScript** → Runtime error larni 80% kamaytiradi. Katta loyihada majburiy

---

## 3. Arxitektura

### 3.1 Umumiy arxitektura

Loyiha **Clean Architecture** prinsiplariga asoslangan:

```
┌─────────────────────────────────────────────┐
│              Presentation Layer              │
│    Next.js Pages, React Components, UI      │
├─────────────────────────────────────────────┤
│              Application Layer              │
│     API Routes, Business Logic, Use Cases   │
├─────────────────────────────────────────────┤
│                Domain Layer                 │
│      Entities, Interfaces, Validation       │
├─────────────────────────────────────────────┤
│            Infrastructure Layer             │
│   External APIs, Cache, Rate Limiting       │
└─────────────────────────────────────────────┘
```

### 3.2 System Design

```
[User Browser]
      │ HTTPS
      ▼
[Cloudflare CDN/WAF]
      │
      ▼
[Vercel Edge] → [Next.js Frontend (SSR)]
      │ API call
      ▼
[Next.js API Routes]
      │              │
      ▼              ▼
[Upstash Redis]  [Railway Worker]
 (rate limit)    (yt-dlp + FFmpeg)
      │              │
      ▼              ▼
 [Cache Layer]   [Social Media APIs]
```

### 3.3 Request Flow

```
1. Foydalanuvchi URL ni input ga kiritadi
2. Frontend URL ni validate qiladi (regex + Zod schema)
3. API Route ga POST request yuboriladi
4. Backend URL ni parse qiladi va platformani aniqlaydi
5. Redis cache tekshiriladi (agar bor — cache dan qaytaradi)
6. Tegishli extractor (yt-dlp / custom scraper) ishga tushadi
7. Media metadata (title, thumbnail, formats) qaytariladi
8. Foydalanuvchi format tanlaydi va download boshlaydi
9. Backend media ni proxy orqali stream qiladi
10. Natija Redis ga cache qilinadi (TTL: 1 soat)
```

---

## 4. Funksional talablar (Features)

### 4.1 Core Features (MVP)

| # | Feature | Tavsif | Prioritet |
|---|---------|--------|-----------|
| F-01 | **URL Input** | Bitta input field, auto-detect platforma, paste on click | P0 |
| F-02 | **Instagram Downloader** | Reels, Stories, Posts, Carousel, Profile Picture | P0 |
| F-03 | **TikTok Downloader** | Video (watermark siz), Audio, Slideshow | P0 |
| F-04 | **YouTube Downloader** | Video (360p-4K), Audio only (MP3), Shorts | P0 |
| F-05 | **Twitter/X Downloader** | Video, GIF, Images from tweets | P1 |
| F-06 | **Pinterest Downloader** | Images, Video pins | P1 |
| F-07 | **Format Selection** | Quality/format tanlash (video: MP4, audio: MP3) | P0 |
| F-08 | **Download Progress** | Real-time progress bar with percentage | P0 |
| F-09 | **Preview** | Thumbnail + metadata ko'rsatish before download | P0 |
| F-10 | **Batch Download** | Bir nechta URL ni navbatda yuklash (max 5) | P2 |

### 4.2 UX Features

| # | Feature | Tavsif | Prioritet |
|---|---------|--------|-----------|
| U-01 | **Responsive Design** | Mobile-first, barcha screen size lar | P0 |
| U-02 | **Dark/Light Mode** | System preference + manual toggle | P1 |
| U-03 | **Multi-language** | O'zbek, Rus, English (next-intl) | P1 |
| U-04 | **PWA Support** | Install to homescreen, offline shell | P2 |
| U-05 | **Clipboard Paste** | Auto-detect URL from clipboard on focus | P0 |
| U-06 | **History** | Oxirgi 20 ta download (localStorage) | P1 |
| U-07 | **Share Button** | Download link ni share qilish | P2 |
| U-08 | **Keyboard Shortcuts** | Ctrl+V paste, Enter submit | P1 |

### 4.3 Donation System

- Buy Me a Coffee widget integration (floating button)
- Ko-fi alternative link
- Custom donation page: `/donate` with server cost transparency
- Post-download popup (har 5-download da 1 marta): "If this tool saved your time, support us! ☕"
- Monthly cost counter: "Server costs this month: $X / $Y"
- Top donors wall (ixtiyoriy, agar donor rozi bo'lsa)

---

## 5. Non-funksional talablar

### 5.1 Performance

| Metrika | Target | O'lchov usuli |
|---------|--------|---------------|
| First Contentful Paint | < 1.2s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Time to Interactive | < 3.0s | Lighthouse |
| API Response Time | < 2s (metadata) | Server monitoring |
| Download Start | < 5s after request | Client timing |
| Lighthouse Score | > 90 (all categories) | Lighthouse CI |

### 5.2 Security

- **Rate Limiting:** IP boshiga 30 request/soat (Upstash Redis)
- **Input Sanitization:** Barcha URL lar Zod bilan validate qilinadi
- **CORS:** Faqat o'z domain dan kelgan request lar qabul qilinadi
- **Helmet.js:** Security headers (CSP, X-Frame-Options, HSTS)
- **DDoS Protection:** Cloudflare WAF + rate limiting
- **No User Data:** Hech qanday shaxsiy ma'lumot saqlanmaydi (GDPR compliant)
- **HTTPS Only:** Barcha traffic SSL/TLS orqali
- **API Key Rotation:** External API kalitlari har 90 kunda yangilanadi

### 5.3 Scalability

- **Vercel auto-scaling:** 0 dan cheksiz gacha serverless functions
- **Railway worker:** Horizontal scaling imkoniyati
- **Redis caching:** Takroriy URL lar uchun cache (TTL: 1 soat)
- **CDN:** Static asset lar Cloudflare orqali global distribute
- **Queue system:** Katta file lar uchun background job queue (BullMQ)

### 5.4 Availability & Monitoring

- **Uptime target:** 99.5%
- **Sentry:** Real-time error tracking va alerting
- **Health check:** `GET /api/health` endpoint
- **Auto-recovery:** Vercel/Railway auto-restart on crash
- **Status page:** Upptime (GitHub Actions based, bepul)

---

## 6. SEO Strategiya

> SEO bu loyihaning **eng muhim traffic manbasi**. Har bir downloader uchun alohida SEO-optimized sahifa yaratiladi.

### 6.1 Sahifa Tuzilishi va Keywords

| URL | Target Keyword | Monthly Search Volume |
|-----|---------------|----------------------|
| `/` | social media downloader | 50K-100K |
| `/instagram-downloader` | instagram video downloader | 500K-1M |
| `/instagram-reels-downloader` | instagram reels download | 200K-500K |
| `/instagram-story-downloader` | instagram story downloader | 100K-200K |
| `/tiktok-downloader` | tiktok video downloader | 1M-5M |
| `/tiktok-mp3` | tiktok to mp3 | 100K-200K |
| `/youtube-downloader` | youtube video downloader | 5M-10M |
| `/youtube-mp3` | youtube to mp3 | 2M-5M |
| `/youtube-shorts-downloader` | youtube shorts downloader | 200K-500K |
| `/twitter-video-downloader` | twitter video downloader | 500K-1M |
| `/pinterest-downloader` | pinterest video downloader | 100K-200K |

### 6.2 SEO Checklist

- [ ] SSR/SSG: Har bir sahifa server-side rendered (Next.js)
- [ ] Meta Tags: Unique title, description, OG tags har sahifa uchun
- [ ] Schema.org: WebApplication structured data
- [ ] Sitemap.xml: Auto-generated, har hafta update
- [ ] Robots.txt: Proper crawling directives
- [ ] Core Web Vitals: Lighthouse > 90
- [ ] Internal Linking: Har sahifadan boshqa downloader larga link
- [ ] Blog: `/blog` sahifasi — "How to download Instagram Reels" kabi maqolalar
- [ ] Hreflang: uz, ru, en til versiyalari uchun
- [ ] Canonical URLs: Duplicate content oldini olish

---

## 7. Sahifalar va UI Tuzilishi

### 7.1 Sahifalar Ro'yxati

| Sahifa | URL | Tavsif |
|--------|-----|--------|
| Bosh sahifa | `/` | Hero section + URL input + supported platforms |
| Instagram Downloader | `/instagram-downloader` | IG specific UI + FAQ + guide |
| TikTok Downloader | `/tiktok-downloader` | TikTok specific UI + FAQ |
| YouTube Downloader | `/youtube-downloader` | YT specific + format selector |
| Twitter Downloader | `/twitter-video-downloader` | Twitter specific UI |
| Pinterest Downloader | `/pinterest-downloader` | Pinterest specific UI |
| Donate | `/donate` | Donation page + server costs |
| About | `/about` | Loyiha haqida |
| Privacy Policy | `/privacy` | GDPR compliant privacy policy |
| Terms of Service | `/terms` | Foydalanish shartlari |
| Blog | `/blog` | SEO maqolalar |
| 404 | `/404` | Custom 404 sahifa |

### 7.2 UI Komponentlar

- **Navbar:** Logo + Platform links + Language switcher + Theme toggle
- **Hero Section:** Katta sarlavha + URL input + "Paste & Download" button
- **Platform Cards:** Har bir platforma uchun icon + qisqa tavsif
- **Result Card:** Thumbnail + Title + Duration + Format selector + Download button
- **Progress Bar:** Animated progress with percentage va estimated time
- **FAQ Accordion:** Har sahifa uchun unique FAQ (SEO uchun)
- **Footer:** Links + Donation button + Social links + Copyright
- **Toast Notifications:** Success/Error/Warning xabarlari
- **Donation Modal:** Post-download popup (configurable frequency)

---

## 8. API Endpoints

### 8.1 Endpoints

| Method | Endpoint | Tavsif | Rate Limit |
|--------|----------|--------|------------|
| `POST` | `/api/extract` | URL dan media metadata olish | 30/soat |
| `GET` | `/api/download` | Media faylni stream qilish | 30/soat |
| `GET` | `/api/health` | Server health check | Unlimited |
| `GET` | `/api/supported` | Qo'llab-quvvatlanadigan platformalar | Unlimited |
| `POST` | `/api/batch` | Batch extraction (max 5 URL) | 10/soat |

### 8.2 Extract API

**Request:**
```json
POST /api/extract
Content-Type: application/json

{
  "url": "https://www.instagram.com/reel/ABC123/"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "platform": "instagram",
  "type": "video",
  "title": "Video Title",
  "thumbnail": "https://...",
  "duration": "00:30",
  "author": "@username",
  "formats": [
    {
      "quality": "720p",
      "format": "mp4",
      "size": "5.2MB",
      "url": "/api/download?id=abc123&quality=720"
    },
    {
      "quality": "1080p",
      "format": "mp4",
      "size": "12.1MB",
      "url": "/api/download?id=abc123&quality=1080"
    }
  ]
}
```

### 8.3 URL Validation Schema (Zod)

```typescript
const urlSchema = z.object({
  url: z.string()
    .url("Valid URL kiriting")
    .refine((url) => {
      const supported = [
        /instagram\.com/,
        /tiktok\.com/,
        /youtube\.com|youtu\.be/,
        /twitter\.com|x\.com/,
        /pinterest\.com|pin\.it/,
      ];
      return supported.some(regex => regex.test(url));
    }, "Bu platforma qo'llab-quvvatlanmaydi")
});
```

---

## 9. Error Handling

| Error Code | Sabab | User Message |
|------------|-------|-------------|
| `400` | Invalid URL format | Iltimos, to'g'ri URL kiriting |
| `404` | Video topilmadi / o'chirilgan | Bu video mavjud emas yoki o'chirilgan |
| `429` | Rate limit exceeded | Juda ko'p so'rov. 1 soatdan keyin qayta urinib ko'ring |
| `451` | Geo-restricted content | Bu kontent sizning mintaqangizda mavjud emas |
| `500` | Server xatosi | Xatolik yuz berdi. Qayta urinib ko'ring |
| `503` | Platform API o'zgardi | Vaqtincha ishlamayapti. Tuzatilmoqda... |

**Error Response Format:**
```json
{
  "success": false,
  "error": {
    "code": 429,
    "message": "Juda ko'p so'rov",
    "retryAfter": 3600
  }
}
```

---

## 10. Development Roadmap

### Phase 1: MVP (1-2 hafta) 🚀

- [ ] Next.js project setup + TypeScript + Tailwind + Shadcn/UI
- [ ] Bosh sahifa UI: URL input + hero section
- [ ] Instagram Reels/Post downloader (yt-dlp based)
- [ ] TikTok video downloader
- [ ] Basic responsive design (mobile-first)
- [ ] Vercel deploy + custom domain
- [ ] Cloudflare DNS + SSL setup
- [ ] Basic error handling

### Phase 2: Core Features (3-4 hafta) ⚡

- [ ] YouTube downloader (video + audio)
- [ ] Twitter/X downloader
- [ ] Pinterest downloader
- [ ] Format/quality selection UI
- [ ] Download progress indicator
- [ ] Rate limiting (Upstash Redis)
- [ ] Advanced error handling + user-friendly messages
- [ ] SEO: Meta tags, sitemap, structured data
- [ ] Result preview (thumbnail + metadata)

### Phase 3: Polish & Growth (5-8 hafta) 🌟

- [ ] Multi-language support (uz, ru, en)
- [ ] Dark/Light mode
- [ ] Buy Me a Coffee integration
- [ ] Donation page + cost transparency
- [ ] Blog sahifasi + SEO maqolalar (5-10 ta)
- [ ] PWA support
- [ ] Analytics (Umami/Plausible)
- [ ] Sentry error monitoring
- [ ] Performance optimization (Lighthouse 90+)
- [ ] Batch download feature
- [ ] Download history (localStorage)
- [ ] Keyboard shortcuts

---

## 11. Risklar va Yechimlar

| Risk | Darajasi | Yechim |
|------|----------|--------|
| Platform API o'zgarishi | 🔴 Yuqori | yt-dlp muntazam update, fallback scraper, community monitoring |
| Rate limiting / IP block | 🔴 Yuqori | Proxy rotation, request throttling, user-side caching |
| Copyright / DMCA | 🟡 O'rta | Terms of Service da javobgarlikni cheklash, DMCA takedown process |
| DDoS hujum | 🟡 O'rta | Cloudflare WAF, rate limiting, bot detection |
| Server xarajatlar oshishi | 🟢 Past | Vercel/Railway free tier, auto-scaling, usage monitoring |
| SEO raqobat | 🔴 Yuqori | Long-tail keywords, local SEO (O'zbek tili), blog content |

---

## 12. Loyiha Fayl Tuzilishi

```
savemedia/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── [locale]/             # i18n routes
│   │   │   ├── page.tsx          # Bosh sahifa
│   │   │   ├── instagram-downloader/
│   │   │   │   └── page.tsx
│   │   │   ├── tiktok-downloader/
│   │   │   │   └── page.tsx
│   │   │   ├── youtube-downloader/
│   │   │   │   └── page.tsx
│   │   │   ├── twitter-video-downloader/
│   │   │   │   └── page.tsx
│   │   │   ├── pinterest-downloader/
│   │   │   │   └── page.tsx
│   │   │   ├── donate/
│   │   │   │   └── page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   └── terms/page.tsx
│   │   └── api/                  # API Routes
│   │       ├── extract/route.ts
│   │       ├── download/route.ts
│   │       ├── batch/route.ts
│   │       └── health/route.ts
│   ├── components/
│   │   ├── ui/                   # Shadcn/UI components
│   │   ├── layout/               # Navbar, Footer, ThemeToggle
│   │   └── features/             # UrlInput, ResultCard, ProgressBar,
│   │                             # DonationModal, HistoryList, FormatSelector
│   ├── lib/
│   │   ├── extractors/           # Platform-specific extraction logic
│   │   │   ├── instagram.ts
│   │   │   ├── tiktok.ts
│   │   │   ├── youtube.ts
│   │   │   ├── twitter.ts
│   │   │   ├── pinterest.ts
│   │   │   └── index.ts          # Factory pattern: detectPlatform()
│   │   ├── validators/           # Zod schemas
│   │   │   └── url.ts
│   │   ├── cache/                # Redis cache wrapper
│   │   │   └── redis.ts
│   │   ├── rate-limit/           # Rate limiting logic
│   │   │   └── limiter.ts
│   │   └── utils/                # Helper functions
│   │       ├── format.ts         # File size, duration formatting
│   │       └── seo.ts            # Meta tag generators
│   ├── hooks/                    # Custom React hooks
│   │   ├── useExtract.ts         # React Query wrapper
│   │   ├── useDownload.ts        # Download with progress
│   │   ├── useHistory.ts         # localStorage history
│   │   └── useClipboard.ts       # Clipboard paste detection
│   ├── types/                    # TypeScript types
│   │   ├── api.ts                # API request/response types
│   │   ├── media.ts              # Media, Format, Platform types
│   │   └── common.ts             # Shared types
│   └── store/                    # Zustand stores
│       └── app.ts                # Theme, language, UI state
├── public/
│   ├── icons/                    # Platform icons, favicon
│   ├── og/                       # Open Graph images
│   └── manifest.json             # PWA manifest
├── messages/                     # i18n translations
│   ├── uz.json
│   ├── ru.json
│   └── en.json
├── .github/
│   └── workflows/
│       ├── ci.yml                # Lint + Type check + Build
│       └── lighthouse.yml        # Performance monitoring
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── .env.example                  # Environment variables template
├── docker-compose.yml            # Local dev (Redis, etc.)
└── README.md
```

---

## 13. Investitsiya Hisobi

| Xarajat | Narx | Davr |
|---------|------|------|
| Domain (.com) | $10-12 | Yillik |
| Vercel Hosting | $0 | Free tier |
| Railway Worker | $0 → $5/oy | Free → Pro (traffic oshganda) |
| Cloudflare | $0 | Free tier |
| Upstash Redis | $0 | Free tier (10K/kun) |
| Sentry | $0 | Free tier |
| Umami Analytics | $0 | Self-hosted |
| **JAMI (boshlang'ich)** | **~$10-12/yil** | |
| **JAMI (traffic oshganda)** | **~$50-70/yil** | |

---

## 14. Xulosa

Ushbu TZ asosida qurilgan **SaveMedia** web ilovasi:

- ✅ **Tezkor** — Next.js SSR + Vercel Edge + Cloudflare CDN
- ✅ **Mustahkam** — Clean Architecture + TypeScript + Error handling
- ✅ **Arzon** — $10-70/yil (deyarli bepul)
- ✅ **Kengaytiriladigan** — Yangi platformalar oson qo'shiladi
- ✅ **Xavfsiz** — Cloudflare WAF + Rate limiting + Input validation
- ✅ **SEO-friendly** — SSR + Structured data + Multi-language
- ✅ **User-friendly** — Mobile-first, dark mode, 3 til

> **Tavsiya:** MVP (Instagram + TikTok) dan boshlang, keyin bosqichma-bosqich kengaytiring.

---

*Omad tilaymiz, Sanjar! 🚀*
