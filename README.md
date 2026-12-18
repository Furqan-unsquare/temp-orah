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
| `/work/[slug]` | Case-study page, one per project without an `href`, prerendered at build time |
| `/contact` | Contact page and enquiry form |

## Change the content

**Everything is in [`src/content/site.ts`](src/content/site.ts)**: brand, nav, hero, services and
their images, projects, about, contact and socials.

- **Add a project:** add an entry to `projects`. Its tile, its `/work` listing and its case-study
  page are all created automatically. Put the case-study media in `public/work/<slug>/` and list
  it in `gallery`, in order. Each 16:9 block can be a still image, a looping clip (`video`, an MP4
  made from a GIF), a Vimeo video or a Heyzine flip-book. See `GalleryItem` in `site.ts`.
- **Link a tile somewhere else:** give the project an `href` (as Velvet Oven, Aeronext and Nemee
  have, pointing at their Instagram). The tile opens that link in a new tab and the project gets
  no case-study page.
- **Placeholders still to replace:**
  - The Velvet Oven, Aeronext and Nemee covers are generated placeholder artwork.
  - The Social Media service images are generated mockups (`services/social-*.png`).
  - The original template's projects, about photo/bio and social links are still in place.
  - The contact email is `hello@example.com`.
- Images live in `src/assets/images/…` (tiles, hero, services) and `public/work/…` (case studies).
  Next resizes both and serves AVIF/WebP.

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

- **Barinda** for headings (`--ff-heading`).
- **Mallia** for the "As intended" wordmark (`--ff-script`).
- **Proxima Nova** for body text and subtext (`--ff-body`). It is a paid font and no web files
  are in the project yet, so **Figtree** (free, from the studio kit) stands in. To switch, add
  licensed Proxima Nova `.woff2` files to `src/fonts` and point the `body` font in
  `src/app/layout.tsx` at them.
- All fonts are self-hosted through `next/font/local`, from `src/fonts` (originals in
  `public/fonts/studio`).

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
    ui/           SplitText, RollingText, PillButton, SocialIcon, LoopVideo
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
