# \# DIAMOND GYM — MASTER WEBSITE BRIEF

# 

# \*\*Project:\*\* Official Diamond Gym Website  

# \*\*Location:\*\* Al Agamy, Alexandria, Egypt  

# \*\*Website Type:\*\* Premium Fitness Website / Lead Generation  

# \*\*Design Direction:\*\* Modern · Athletic · Minimal · Premium  

# \*\*Primary Colors:\*\* White / Black / Red  

# \*\*Primary Goal:\*\* Turn website visitors into real gym members.

# 

# \---

# 

# \# 1. PROJECT VISION

# 

# Create a professional website for Diamond Gym that establishes a strong digital identity and helps the gym attract new members.

# 

# The website must feel like a real fitness brand with a recognizable visual identity, strong typography, authentic photography, clear membership options, and a smooth user experience.

# 

# This is not a generic gym template.

# 

# The result should look custom-designed, professionally art-directed, and ready for real-world production.

# 

# The existing website is a reference for business information and content:

# 

# https://adham-zaki.github.io/diamond-gym/

# 

# Use it to understand the business, but do not simply copy its design or layout.

# 

# \## Main Objectives

# 

# 1\. Establish Diamond Gym's official online presence.

# 2\. Make the gym easy to discover through Google.

# 3\. Showcase the gym, its equipment, atmosphere, and training environment.

# 4\. Present membership prices in a clear, attractive, maintainable format.

# 5\. Make the gallery easy to expand as new photos become available.

# 6\. Generate inquiries and free-trial bookings.

# 7\. Make contacting the gym effortless, especially through WhatsApp.

# 

# \---

# 

# \# 2. BRAND IDENTITY \& VISUAL DIRECTION

# 

# \## Color System

# 

# The entire visual identity must be based on three primary colors.

# 

# | Color | Usage |

# |---|---|

# | Black | Main backgrounds, typography, navigation, strong sections |

# | White | Main backgrounds, contrast, clean layouts |

# | Red | Primary CTAs, highlights, important details, active states |

# 

# Suggested design tokens:

# 

# \- Primary Black: `#0B0B0B`

# \- Deep Black: `#151515`

# \- Pure White: `#FFFFFF`

# \- Soft White: `#F5F5F5`

# \- Brand Red: `#E32636`

# \- Muted Gray: `#777777`

# 

# Keep red intentional. It should create visual emphasis rather than dominate every section.

# 

# Do not introduce random additional accent colors.

# 

# \## Visual Personality

# 

# \- Strong

# \- Confident

# \- Athletic

# \- Premium

# \- Minimal

# \- Modern

# \- Professional

# 

# \## Design Rules

# 

# \- Use bold, carefully selected typography.

# \- Create strong contrast between sections.

# \- Use generous spacing.

# \- Use asymmetric layouts where they improve visual storytelling.

# \- Use large photography instead of excessive decorative elements.

# \- Create a consistent spacing and typography system.

# \- Use subtle animations only when they improve the experience.

# \- Make every section feel deliberately art-directed.

# 

# \## Avoid

# 

# \- Generic AI-generated layouts.

# \- Excessive rounded cards.

# \- Unnecessary gradients.

# \- Glassmorphism.

# \- Random floating shapes.

# \- Emoji icons.

# \- Excessive shadows.

# \- Repetitive three-card layouts.

# \- Generic stock fitness photography.

# \- Overused animated counters.

# \- Fake reviews and fabricated statistics.

# 

# The design should look like a professional creative agency built it.

# 

# \---

# 

# \# 3. PHOTO-FIRST DEVELOPMENT STRATEGY

# 

# Photography is one of the most important parts of this project.

# 

# The website must be designed to support real gym photos even if those photos are not available during the first development phase.

# 

# \*\*Never leave an empty image container or a broken image icon.\*\*

# 

# Every image location must have a professionally designed fallback.

# 

# \## Image Placeholder Requirements

# 

# For every image slot:

# 

# 1\. Define the expected image dimensions and aspect ratio.

# 2\. Define the intended crop and object positioning.

# 3\. Create a visually consistent placeholder.

# 4\. Use the placeholder automatically if the image is missing.

# 5\. Preserve the layout and dimensions when the real image is added.

# 6\. Make it easy to replace the placeholder with a real photo without changing the component design.

# 

# The placeholder should use the website's black, white, and red identity.

# 

# Possible placeholder treatment:

# \- Dark background.

# \- Subtle geometric texture.

# \- Small Diamond Gym label.

# \- Minimal image icon or visual frame.

# \- Red accent line.

# 

# Do not use a random stock image as a fake representation of the gym.

# 

# \## Recommended Image Organization

# 

# Create this structure:

# 

# ```text

# public/

# └── images/

# &#x20;   ├── hero/

# &#x20;   │   ├── hero-main.webp

# &#x20;   │   ├── hero-secondary.webp

# &#x20;   │   └── hero-detail.webp

# &#x20;   │

# &#x20;   ├── gym/

# &#x20;   │   ├── gym-interior-01.webp

# &#x20;   │   ├── gym-interior-02.webp

# &#x20;   │   ├── gym-equipment-01.webp

# &#x20;   │   └── gym-equipment-02.webp

# &#x20;   │

# &#x20;   ├── training/

# &#x20;   │   ├── strength-training.webp

# &#x20;   │   ├── fitness-training.webp

# &#x20;   │   └── muscular-development.webp

# &#x20;   │

# &#x20;   ├── trainers/

# &#x20;   │   └── trainer-01.webp

# &#x20;   │

# &#x20;   ├── gallery/

# &#x20;   │   └── \[additional photos]

# &#x20;   │

# &#x20;   └── brand/

# &#x20;       └── logo.svg

# ```

# 

# The actual image filenames can be changed, but the architecture should remain organized.

# 

# \---

# 

# \# 4. WEBSITE STRUCTURE

# 

# Build a premium single-page website with clearly organized sections and reusable components.

# 

# \## 4.1 Navigation

# 

# Create a clean, premium navigation bar.

# 

# Include:

# \- Diamond Gym logo.

# \- Home.

# \- About.

# \- Programs.

# \- Membership.

# \- Gallery.

# \- Contact.

# \- Join Now CTA.

# 

# Requirements:

# \- Responsive mobile navigation.

# \- Smooth navigation to sections.

# \- Clear active and hover states.

# \- Strong readability.

# \- Sticky navigation if it improves usability.

# 

# \---

# 

# \## 4.2 Hero Section

# 

# This is the most important visual section.

# 

# It must immediately communicate the Diamond Gym identity.

# 

# \### Content

# 

# Main headline:

# 

# \*\*BUILT BY STRENGTH.  

# DEFINED BY DIAMOND.\*\*

# 

# Supporting text:

# 

# Discover a fitness experience built around strength, training variety, and personal development. Your journey to a stronger version of yourself starts at Diamond Gym.

# 

# Primary CTA:

# \*\*JOIN NOW\*\*

# 

# Secondary CTA:

# \*\*BOOK A FREE TRIAL\*\*

# 

# \### Hero Photography

# 

# The Hero section must support multiple photos, not just one image.

# 

# Design an editorial-style photographic composition that can display:

# 

# \- One dominant main gym photograph.

# \- One or two secondary photographs.

# \- Optional small detail photography.

# 

# The layout should feel intentional and balanced, not like a random collage.

# 

# On desktop:

# \- Use a large visual composition.

# \- Allow different image sizes.

# \- Maintain clear visual hierarchy.

# \- Use overlapping or split layouts only when they look polished.

# 

# On mobile:

# \- Reorganize the images into a clean, readable composition.

# \- Avoid excessive image stacking.

# \- Keep the main CTA visible.

# 

# Every hero image must have its own fallback placeholder.

# 

# \---

# 

# \## 4.3 About Diamond Gym

# 

# Section title:

# 

# \*\*MORE THAN A GYM.  

# A STRONGER WAY OF LIFE.\*\*

# 

# Introduce Diamond Gym using verified business information.

# 

# Explain the gym's focus on:

# \- Training variety.

# \- Strength.

# \- Fitness.

# \- Muscular development.

# \- Personal progress.

# 

# Use a combination of editorial typography and photography.

# 

# Support multiple images:

# \- One large primary image.

# \- Additional supporting images.

# \- Optional detail photographs.

# 

# Do not force the section into a simple image-left/text-right template.

# 

# \---

# 

# \## 4.4 Training Programs

# 

# Section title:

# 

# \*\*FIND YOUR STRENGTH.\*\*

# 

# Show the training categories offered by Diamond Gym.

# 

# Potential categories based on the current website:

# \- Gym Training.

# \- Fitness.

# \- Strength Training.

# \- Muscular Development.

# 

# Each program should have:

# \- Program name.

# \- Short description.

# \- Relevant photograph.

# \- Optional CTA.

# 

# Build this section to support a variable number of programs.

# 

# Do not assume there will always be exactly three cards.

# 

# If more programs are added later, the layout should adapt automatically.

# 

# \---

# 

# \## 4.5 Why Diamond?

# 

# Present the gym's actual strengths and differentiators.

# 

# Potential themes:

# \- Training variety.

# \- Strength-focused environment.

# \- Fitness community.

# \- Personal development.

# \- Convenient location.

# 

# Use a visually interesting editorial layout rather than generic feature cards.

# 

# Only publish claims supported by real business information.

# 

# \---

# 

# \## 4.6 Membership \& Pricing

# 

# Section title:

# 

# \*\*YOUR JOURNEY STARTS HERE.\*\*

# 

# This section is a major conversion point.

# 

# Membership pricing must look premium, organized, and easy to understand.

# 

# \### Design Requirements

# 

# \- Clear package hierarchy.

# \- Easy-to-compare prices.

# \- Strong visual distinction for important packages.

# \- Clear membership duration.

# \- Readable benefits.

# \- Mobile-friendly layout.

# \- Clear CTA for every package.

# \- Egyptian Pound currency formatting (EGP / جنيه).

# 

# Do not make the pricing table overcrowded.

# 

# Support multiple membership plans, including future additions.

# 

# \### Pricing Data Architecture

# 

# Pricing must NOT be hardcoded directly inside the visual components.

# 

# Create a separate editable data file:

# 

# ```text

# src/

# └── data/

# &#x20;   └── pricing.ts

# ```

# 

# Use a structured configuration similar to:

# 

# ```ts

# export interface MembershipPlan {

# &#x20; id: string;

# &#x20; name: string;

# &#x20; duration: string;

# &#x20; price: number | null;

# &#x20; originalPrice?: number;

# &#x20; description?: string;

# &#x20; benefits: string\[];

# &#x20; featured?: boolean;

# &#x20; active: boolean;

# &#x20; ctaLabel: string;

# }

# 

# export const membershipPlans: MembershipPlan\[] = \[

# &#x20; {

# &#x20;   id: "monthly",

# &#x20;   name: "Monthly",

# &#x20;   duration: "1 Month",

# &#x20;   price: null,

# &#x20;   description: "Ask us about the current monthly offer.",

# &#x20;   benefits: \[],

# &#x20;   active: true,

# &#x20;   ctaLabel: "Ask About This Plan",

# &#x20; },

# ];

# ```

# 

# The above is a structural example, not an approved price list.

# 

# \### Pricing Rules

# 

# \- Adding a plan should require editing only the pricing data file.

# \- Removing a plan should not require editing the UI.

# \- Inactive plans must not appear publicly.

# \- Optional original prices must display correctly when provided.

# \- Missing prices must show an inquiry CTA instead of a fake price.

# \- Benefits should be generated from the data array.

# \- Featured plans should be configurable.

# \- The layout should adapt to any reasonable number of plans.

# \- Prices must never be invented.

# 

# Make the pricing component reusable.

# 

# \---

# 

# \## 4.7 Gallery — Inside Diamond

# 

# Section title:

# 

# \*\*INSIDE DIAMOND.\*\*

# 

# The gallery must be designed to support a large and continuously growing collection of photos.

# 

# It should be one of the strongest visual sections of the website.

# 

# \### Gallery Design

# 

# Use an editorial photography grid, not a generic collection of identical cards.

# 

# Possible layout:

# \- Large featured image.

# \- Medium supporting images.

# \- Smaller detail images.

# \- Variable image ratios.

# \- Consistent spacing.

# \- Balanced composition.

# 

# The gallery should support:

# \- 5 photos.

# \- 10 photos.

# \- 20 photos.

# \- 50+ photos.

# 

# The layout must adapt without requiring manual redesign.

# 

# \### Gallery Interactions

# 

# \- Click to open a lightbox.

# \- Previous / next navigation.

# \- Keyboard navigation.

# \- Close button.

# \- Mobile swipe support where practical.

# \- Lazy loading.

# \- Responsive image sizing.

# \- Accessible image descriptions.

# 

# \### Gallery Data Architecture

# 

# Create:

# 

# ```text

# src/

# └── data/

# &#x20;   └── gallery.ts

# ```

# 

# Use an editable array:

# 

# ```ts

# export interface GalleryImage {

# &#x20; id: string;

# &#x20; src: string;

# &#x20; alt: string;

# &#x20; category?: string;

# &#x20; featured?: boolean;

# }

# 

# export const galleryImages: GalleryImage\[] = \[

# &#x20; {

# &#x20;   id: "gym-interior-01",

# &#x20;   src: "/images/gallery/gym-interior-01.webp",

# &#x20;   alt: "Diamond Gym interior",

# &#x20;   category: "Interior",

# &#x20;   featured: true,

# &#x20; },

# ];

# ```

# 

# \### Gallery Management Rules

# 

# Adding a photo should be extremely simple:

# 

# 1\. Put the new image inside `public/images/gallery/`.

# 2\. Add one object to `gallery.ts`.

# 3\. The gallery automatically displays it.

# 

# No changes to the gallery component should be necessary.

# 

# If an image file is missing, show a designed placeholder.

# 

# Do not create broken image links.

# 

# Optional future enhancement: support a CMS or admin dashboard for uploading and managing photos without editing code. This is not required for the initial version.

# 

# \---

# 

# \## 4.8 Contact \& Location

# 

# Section title:

# 

# \*\*FIND YOUR DIAMOND.\*\*

# 

# Use verified business information from the existing website:

# 

# \- Address: El Hadid W El Solb Street, Alexandria, Egypt.

# \- Phone: 011 03448464.

# \- Email: Diamondgym2022@gmail.com.

# 

# Include:

# \- Google Maps directions.

# \- WhatsApp contact.

# \- Phone call CTA.

# \- Email contact.

# \- Opening hours once confirmed.

# 

# Use a visually clean contact layout with a map or location visual.

# 

# Do not invent opening hours.

# 

# \---

# 

# \## 4.9 Free Trial / Join Form

# 

# Section title:

# 

# \*\*YOUR NEXT LEVEL STARTS TODAY.\*\*

# 

# Create a clear inquiry form for potential members.

# 

# Fields:

# \- Full name.

# \- Phone number.

# \- Interested program.

# \- Preferred visit date (optional).

# \- Additional notes (optional).

# 

# Primary CTA:

# \*\*GET STARTED\*\*

# 

# \### Form Requirements

# 

# \- Proper validation.

# \- Clear error messages.

# \- Loading state.

# \- Success state.

# \- Mobile-friendly inputs.

# \- Spam protection.

# \- Secure handling of submitted information.

# 

# The initial version may prepare an inquiry through WhatsApp.

# 

# If the business requires persistent lead management, implement a proper backend and database rather than pretending a WhatsApp redirect is a database submission.

# 

# \---

# 

# \# 5. IMAGE COMPONENT ARCHITECTURE

# 

# Create a reusable image component for the whole website.

# 

# Suggested:

# 

# ```text

# src/

# └── components/

# &#x20;   └── ui/

# &#x20;       └── SmartImage.tsx

# ```

# 

# Responsibilities:

# \- Consistent image rendering.

# \- Responsive image behavior.

# \- Defined aspect ratios.

# \- Object positioning.

# \- Fallback placeholder.

# \- Graceful missing-image handling.

# \- Accessible alt text.

# 

# Every photo section should use the same image-handling standards.

# 

# Do not implement a different, inconsistent fallback system in every section.

# 

# \---

# 

# \# 6. CONTENT MANAGEMENT THROUGH CODE

# 

# The site should be easy to update without understanding the entire React application.

# 

# Keep editable content separated from presentation.

# 

# Suggested structure:

# 

# ```text

# src/

# ├── app/

# │   ├── layout.tsx

# │   ├── page.tsx

# │   └── globals.css

# │

# ├── components/

# │   ├── layout/

# │   │   ├── Navbar.tsx

# │   │   └── Footer.tsx

# │   │

# │   ├── sections/

# │   │   ├── Hero.tsx

# │   │   ├── About.tsx

# │   │   ├── Programs.tsx

# │   │   ├── WhyDiamond.tsx

# │   │   ├── Membership.tsx

# │   │   ├── Gallery.tsx

# │   │   ├── Contact.tsx

# │   │   └── FreeTrial.tsx

# │   │

# │   └── ui/

# │       ├── SmartImage.tsx

# │       ├── SectionHeading.tsx

# │       ├── Button.tsx

# │       └── Lightbox.tsx

# │

# ├── data/

# │   ├── site.ts

# │   ├── programs.ts

# │   ├── pricing.ts

# │   └── gallery.ts

# │

# └── lib/

# &#x20;   ├── validation.ts

# &#x20;   └── utils.ts

# ```

# 

# Adapt the structure if the project requires additional functionality, but preserve separation between content, components, and business logic.

# 

# \---

# 

# \# 7. RESPONSIVE DESIGN

# 

# The website must be designed mobile-first.

# 

# Test:

# \- Small mobile screens.

# \- Standard smartphones.

# \- Large smartphones.

# \- Tablets.

# \- Laptops.

# \- Large desktop screens.

# 

# Special attention:

# \- Hero image composition.

# \- Navigation.

# \- Pricing layout.

# \- Gallery grid.

# \- Contact form.

# \- CTA visibility.

# 

# Never simply shrink the desktop layout to fit mobile.

# 

# Create appropriate mobile-specific compositions.

# 

# \---

# 

# \# 8. TECHNICAL STACK

# 

# Preferred stack:

# 

# \- Next.js App Router.

# \- TypeScript.

# \- Tailwind CSS.

# \- React reusable components.

# \- Zod validation.

# \- PostgreSQL + Prisma only if persistent backend functionality is required.

# \- Playwright for browser testing.

# 

# Technical requirements:

# \- Clean project architecture.

# \- Strict TypeScript.

# \- Reusable components.

# \- Semantic HTML.

# \- Accessible controls.

# \- Secure environment variables.

# \- No secrets exposed in client code.

# \- Production-ready error handling.

# \- Optimized assets.

# \- Maintainable code.

# 

# Do not introduce unnecessary libraries or backend services.

# 

# \---

# 

# \# 9. SEO \& GOOGLE VISIBILITY

# 

# The website must be built with local SEO as a primary objective.

# 

# \### Target Search Themes

# 

# English:

# \- Diamond Gym Alexandria.

# \- Gym in Agami.

# \- Gym in Al Agamy.

# \- Fitness Center in Agami.

# \- Gym near me.

# 

# Arabic:

# \- دايموند جيم العجمي.

# \- جيم في العجمي.

# \- جيم في الإسكندرية.

# \- جيم قريب مني.

# 

# \### SEO Implementation

# 

# \- Unique page title.

# \- Meta description.

# \- Semantic heading hierarchy.

# \- Descriptive image alt text.

# \- Canonical URL.

# \- XML sitemap.

# \- Robots.txt.

# \- Open Graph metadata.

# \- Local business structured data.

# \- Optimized mobile performance.

# \- Internal links.

# \- Search Console readiness.

# 

# \### Google Business Profile

# 

# Verify and optimize the gym's official Google Business Profile.

# 

# Ensure consistency between the website and Google listing:

# \- Business name.

# \- Address.

# \- Phone.

# \- Business category.

# \- Opening hours.

# \- Photos.

# \- Website URL.

# 

# Focus on relevant local searches instead of assuming that the website can guarantee the first position for the generic keyword "gym".

# 

# \---

# 

# \# 10. PERFORMANCE \& ACCESSIBILITY

# 

# Target excellent Core Web Vitals.

# 

# Requirements:

# \- Next.js image optimization.

# \- Responsive image sizes.

# \- WebP or AVIF where appropriate.

# \- Lazy loading below the fold.

# \- Proper image dimensions to prevent layout shifts.

# \- Minimal JavaScript.

# \- Reduced-motion support.

# \- Keyboard accessibility.

# \- Accessible contrast.

# \- Proper form labels.

# \- Semantic navigation.

# 

# \---

# 

# \# 11. TESTING \& QUALITY ASSURANCE

# 

# Before launch:

# 

# \- Test every navigation link.

# \- Test all CTAs.

# \- Test WhatsApp links.

# \- Test phone links.

# \- Test form validation.

# \- Test missing-image fallbacks.

# \- Test adding a new gallery image.

# \- Test adding a new pricing plan.

# \- Test removing a pricing plan.

# \- Test all responsive breakpoints.

# \- Test the lightbox.

# \- Check browser console errors.

# \- Check broken assets.

# \- Run Lighthouse.

# \- Run production build.

# \- Run Playwright end-to-end tests.

# 

# The website is not complete simply because the development server runs.

# 

# \---

# 

# \# 12. IMPORTANT DEVELOPMENT RULES FOR CLAUDE CODE

# 

# 1\. Read the existing project instructions before coding.

# 2\. Inspect the reference website and understand its actual business information.

# 3\. Do not invent business details, prices, opening hours, testimonials, or services.

# 4\. Plan the complete page structure before implementation.

# 5\. Establish the visual design system before building individual sections.

# 6\. Create reusable image and placeholder components.

# 7\. Keep all pricing data in a dedicated configuration file.

# 8\. Keep gallery data in a dedicated configuration file.

# 9\. Make the Hero section support multiple photographs.

# 10\. Ensure every image slot looks intentional, even without an actual photo.

# 11\. Ensure gallery additions do not require editing the gallery component.

# 12\. Ensure pricing changes do not require editing the pricing component.

# 13\. Avoid unnecessary backend infrastructure.

# 14\. Test the actual rendered website in a browser.

# 15\. Do not declare the project finished until the production checklist passes.

# 

# \---

# 

# \# 13. DEFINITION OF DONE

# 

# The project is complete when:

# 

# \- The visual identity consistently uses black, white, and red.

# \- The website looks professionally art-directed.

# \- The Hero section supports multiple photographs.

# \- All missing photos have attractive placeholders.

# \- All image sections are responsive.

# \- Programs support variable content.

# \- Pricing is data-driven and easy to edit.

# \- Gallery supports 50+ images without redesign.

# \- Gallery supports lightbox navigation.

# \- Contact and WhatsApp CTAs work.

# \- The inquiry form works as intended.

# \- SEO metadata and local structured data are implemented.

# \- Mobile and desktop experiences are polished.

# \- No broken images or console errors remain.

# \- Production build succeeds.

# \- Browser tests pass.

# 

# \*\*Final Vision:\*\*

# 

# Diamond Gym should look and feel like a serious, premium fitness brand.

# 

# A strong black-and-white foundation, controlled red accents, powerful typography, large authentic photographs, beautifully organized membership plans, and a gallery that can grow over time.

# 

# The result must be visually distinctive, technically maintainable, and ready to help the business attract real members.



