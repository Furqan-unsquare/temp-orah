# Orah — portfolio (Next.js)

A Next.js 16 portfolio for Orah ("As Intended"), built from a Framer template. It keeps the
template's layout and motion, ships less weight, and has a proper mobile layout.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fully static)
npm start          # serve the production build
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero, services, selected work, about, contact CTA |
| `/work` | All projects, grouped by discipline (`/work#branding`, `#uiux`, `#packaging`, `#editions`, `#social`) |
| `/work/[slug]` | Project detail page, one per project, prerendered at build time |
| `/contact` | Contact page and enquiry form |

## Change the content

**Everything is in [`src/content/site.ts`](src/content/site.ts)**: brand, nav, hero, services and
their images, projects, about, contact and socials.

- **Add a project:** add an entry to `projects`. Its tile, its `/work` listing and its detail page
  are all created automatically. Put case-study images in `gallery` (16:9 works best). Lower
  `placeholderSlides` as you add real images, until it reaches `0`.
- **Placeholders still to replace:**
  - The Velvet Oven, Aeronext and Nemee covers are generated placeholder artwork.
  - The Social Media service images are generated mockups (`services/social-*.png`).
  - The original template's projects, about photo/bio and social links are still in place.
  - The contact email is `hello@example.com`.
- Images live in `src/assets/images/…`. Next resizes them and serves AVIF/WebP.

## Settings (environment variables)

Create a `.env.local` file:

```bash
# Where contact-form submissions are POSTed (e.g. a Formspree form URL).
# If unset, the form opens the visitor's email app addressed to contact.page.email instead.
NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx

# Live site URL, used for social-share image links.
NEXT_PUBLIC_SITE_URL=https://orah.example
```

## Fonts

- **Source Serif 4 SemiBold Display** (from `public/fonts/studio`) for all large headings.
  To switch headings back to the template's Clash Display, change `--ff-heading` in
  `src/app/globals.css`.
- Clash Display and Switzer for small uppercase labels, buttons and nav. Inter for body text.
- All fonts are self-hosted through `next/font/local`.

## Where things are

```
src/
  app/            layout (fonts, header/footer, effect drivers), pages, globals.css
    work/         works page + [slug] project pages
    contact/      contact page + ContactForm (client)
  content/        site.ts: all copy, links and images
  components/
    header/       glass nav with the Orah logo
    hero/         wordmark intro, cursor image trail, phone slideshow, scroll-zoom video
    services/     hover-to-swap discipline stage
    works/        ProjectTile (shared) + home "Selected Work" grid
    about/  contact/  footer/
    ui/           SplitText, RollingText, PillButton, SocialIcon
    fx/           RevealObserver, ScrollFX, ViewCursor: one listener each, re-armed on route change
  fonts/          self-hosted woff2 files
```

## How the motion works

- **Springs without a library.** Framer's spring settings are turned into CSS `linear()` easing
  curves in `globals.css`, so plain CSS transitions get the same feel.
- **Intro.** The hero intro and nav drop-in are CSS keyframes, so they play before hydration.
  The 2.1s nav delay only applies on the home page.
- **Reveals.** One `IntersectionObserver` sets `[data-inview]` and CSS does the animation.
- **Scroll-linked effects.** One rAF-throttled listener writes a `--p` CSS variable, so React
  doesn't re-render while you scroll.
- **Page transitions.** Same as the original: a 45° diagonal wipe with a 30% feathered edge
  over 0.8s, using the View Transitions API. Internal links use `TransitionLink`
  (`components/transition/PageTransition.tsx`), and the CSS is at the end of `globals.css`.
  The transition waits up to 0.9s for the new page's on-screen images, so it never reveals an
  empty frame. Browsers without View Transitions support just navigate normally.
- **Hero size.** The hero is one screen tall (`100svh`), so on any window size the wordmark is
  centred and the tagline peeks in at the bottom.
- **Year.** The nav year is always the current year (`components/ui/CurrentYear.tsx`).
- `prefers-reduced-motion` is respected throughout.
