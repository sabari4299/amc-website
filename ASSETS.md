# Where to put your images, videos and logos

Drop a file at the path shown and it appears on the site. Nothing else to change.
If a file is missing, the page shows its placeholder instead.
Images can be `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` or `.svg`. Videos can be `.mp4`, `.webm` or `.mov`.
After adding files, restart `npm run dev` (or run `npm run build` again) and refresh.

## Logo

| File | Use |
| --- | --- |
| `src/shared/ui/AmcLogo.jsx` | The logo shown on the site (vector, recolourable). Already replaced with AMC_Logo_2. |
| `src/app/icon.svg` | Browser tab icon |
| `public/images/logo/amc-logo.svg`, `amc-logo-white.svg` | Standalone logo files (dark and white) for social media, email, etc. |

## Home

| File | Use |
| --- | --- |
| `public/images/home/showreel.jpg` | Still image on the small video card in the hero |
| `public/videos/home/showreel.mp4` | Video that plays when the card is clicked |

## Client logos (home strip, testimonial card, portfolio)

Use `.svg` or `.png`; logos are turned white automatically on dark backgrounds.

| File | Client |
| --- | --- |
| `public/images/clients/mm-hospital.svg` | MM Hospital |
| `public/images/clients/tips-extraordinary.svg` | TIPS Extraordinary |
| `public/images/clients/the-eye-foundation.svg` | The Eye Foundation |
| `public/images/clients/sudha-fertility-centre.svg` | Sudha Fertility Centre |
| `public/images/clients/vikkys.svg` | Vikkys |
| `public/images/clients/power-flex.svg` | Power Flex Wires & Cables |
| `public/images/clients/gbr-fertility-centre.svg` | GBR Fertility Centre & Hospitals |

## Testimonial photos

| File | Person |
| --- | --- |
| `public/images/testimonials/gokul.jpg` | Gokul |

## About

| File | Use |
| --- | --- |
| `public/images/about/intro.jpg` or `public/videos/about/intro.mp4` | Wide picture or video under the intro text (optional) |

## Services (one page each, both optional)

| Image | Video | Service |
| --- | --- | --- |
| `public/images/services/branding.jpg` | `public/videos/services/branding.mp4` | Branding |
| `public/images/services/campaign-planning-and-execution.jpg` | `public/videos/services/campaign-planning-and-execution.mp4` | Campaign Planning and Execution |
| `public/images/services/digital-advertising.jpg` | `public/videos/services/digital-advertising.mp4` | Digital Advertising |
| `public/images/services/print-advertising.jpg` | `public/videos/services/print-advertising.mp4` | Print Advertising |
| `public/images/services/social-media-marketing.jpg` | `public/videos/services/social-media-marketing.mp4` | Social Media Marketing |
| `public/images/services/content-marketing.jpg` | `public/videos/services/content-marketing.mp4` | Content Marketing |
| `public/images/services/search-engine-optimization.jpg` | `public/videos/services/search-engine-optimization.mp4` | Search Engine Optimization (SEO) |
| `public/images/services/video-production.jpg` | `public/videos/services/video-production.mp4` | Video Production |
| `public/images/services/designing-creative-services.jpg` | `public/videos/services/designing-creative-services.mp4` | Designing Creative Services |

## Portfolio

Add projects in `src/app/portfolio/_data.js`, then add a cover for each: `public/images/portfolio/<slug>.jpg`.

## Blog covers

| File | Post |
| --- | --- |
| `public/images/blog/transform-your-brand-with-creative-strategies-that-work.jpg` | Transform Your Brand with Creative Strategies that Work |
| `public/images/blog/build-buzz-get-noticed-grow-bigger.jpg` | Build Buzz. Get Noticed. Grow Bigger. |
| `public/images/blog/the-7-best-ways-to-know-your-customers.jpg` | The 7 best ways to know your customers |
| `public/images/blog/marketing-automation-for-lead-generation-and-conversion.jpg` | How can marketing automation help with lead generation and conversion? |
| `public/images/blog/what-is-moment-marketing.jpg` | What is moment marketing, and why it matters |
| `public/images/blog/digital-branding-trends-2022-23.jpg` | Digital branding trends 2022-23 |
| `public/images/blog/why-email-list-building-is-essential.jpg` | Why is email list building essential for any business? |
| `public/images/blog/how-many-backlinks-does-your-website-need.jpg` | How many backlinks does your website need per month? |

## Icons

Icons come from Heroicons (`@heroicons/react`). Browse them at https://heroicons.com. Service icons are set in `src/shared/data/services.js` and `src/shared/ui/ServiceIcon.jsx`. Social media logos are in `src/shared/ui/SocialIcon.jsx` because Heroicons has no brand logos.
