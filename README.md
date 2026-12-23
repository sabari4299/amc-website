# Arion Media Corp website

Multi-page Next.js site (App Router, JavaScript / JSX, Tailwind CSS, Heroicons). Every page is its own self-contained folder and has its own design, so pages can look different from each other. The home page follows the Figma design; the other pages are designed to match the brand.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Folder structure
```
src/
  app/
    layout.jsx              fonts, header and footer (shared by every page)
    globals.css             colours (top of file) and animations
    not-found.jsx           404 page

    (home)/                 HOME  ->  /                         (beige hero, dark sections)
      page.jsx
      _components/          Hero, ShowreelCard, ClientsStrip, Intro, ServicesSection,
                            ServicesGrid, BlogPreview
      _data.js              keyword strip

    about/                  ABOUT  ->  /about                   (light, editorial)
      page.jsx
      _components/          AboutHero, Manifesto, Approach
      _data.js              the three approach points

    services/               SERVICES  ->  /services             (dark index list)
      page.jsx
      _components/          ServicesIntro, ServiceList, ServiceHero, ServiceDetail, ServiceNav
      [slug]/page.jsx       one page per service  ->  /services/branding ...

    portfolio/              PORTFOLIO  ->  /portfolio           (light, logo wall)
      page.jsx
      _components/          PortfolioHero, ProjectGrid, ClientWall
      _data.js              industries and projects

    blog/                   BLOG  ->  /blog                     (magazine layout)
      page.jsx
      _components/          BlogHero, FeaturedPost, PostIndex, ArticleHeader, PostContent, MorePosts
      [slug]/page.jsx       one page per article  ->  /blog/<slug>

    contact/                CONTACT  ->  /contact               (split screen)
      page.jsx
      _components/          ContactIntro, ContactDetails, ContactForm, NextSteps
      _data.js              the "what happens next" steps

  shared/                   only what really repeats across pages
    layout/                 Header, Footer, ScrollReveal
    ui/                     small building blocks: AmcLogo, SocialIcon, Media, Marquee, CountUp,
                            ClientMark, ServiceIcon
    sections/               blocks used on 2+ pages: Cta, Stats, WhyBetter, Testimonials (+Slider),
                            BlogCard, BlogCover
    data/                   text used on 2+ pages: site (contact, social, menu), services, blog,
                            clients, testimonials, stats, why-better
    lib/                    helpers (assets.js finds your images and videos)

public/
  images/{home,about,services,portfolio,blog,clients,testimonials,logo}/
  videos/{home,services}/
```

**Rules of thumb**
- Folders that start with `_` (like `_components`) are ignored by the router, so they are safe places for a page's own parts.
- To change how one page looks, edit only its folder. Nothing else is affected.
- A part used by two or more pages goes in `shared/`. If a page needs its own version, copy the file into that page's `_components/` and change the import.
- Pages import their own parts with `./_components/...` and shared parts with `@/shared/...`.

## Images, videos and logos
See **ASSETS.md**: it lists the exact file name for every image slot. Put the file there and it shows up.

## To do before launch
- Add the remaining images (service pages, blog covers, testimonial photo, About picture) listed in ASSETS.md
- Paste full article text into each post's `body` in `src/shared/data/blog.js`
- Add real project cards in `src/app/portfolio/_data.js`
- Connect `src/app/contact/_components/ContactForm.jsx` to your backend or email service
- Review the wording for Campaign Planning, SEO and Video Production in `src/shared/data/services.js`
