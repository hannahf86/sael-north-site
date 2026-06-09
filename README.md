# Sael North — Wellbeing, Woven Together

A production-ready Next.js + TypeScript implementation of the Sael North marketing website.

## 🎨 Design System

This site uses a custom design token system with:
- **Colors**: Sage (primary), Clay (accent), Sand (neutrals), Slate (dark)
- **Typography**: Quicksand (display), Lexend (body), JetBrains Mono (code)
- **Spacing**: 8px base unit system
- **Accessibility**: WCAG AA contrast, reduced-motion support

All tokens are defined in `/app/globals.css` as CSS custom properties.

## 📁 Project Structure

```
sael-north-nextjs/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Sticky header, theme toggle, mobile nav
│   │   ├── Hero.tsx            # Hero section with animated orbit
│   │   ├── Apps.tsx            # App switcher (Wise Mind / Mirian)
│   │   ├── Contact.tsx         # Contact form with validation
│   │   ├── Sections.tsx        # Approach, About, Services, Impact
│   │   └── Footer.tsx          # Footer with links
│   ├── globals.css             # Design tokens & global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── public/
│   ├── saelnorth-logo-*.png
│   └── saelnorth-star.png
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

## ✨ Key Features

- **Dark/Light Theme Toggle** — Persisted to localStorage
- **Responsive Design** — Mobile-first, fully responsive
- **Interactive Components** — App switcher, phone mockups, form validation
- **Scroll Reveals** — Entrance animations with IntersectionObserver
- **Mobile Navigation** — Drawer menu on small screens
- **Form Validation** — Client-side validation with error messages
- **Accessibility** — Full keyboard navigation, ARIA labels, focus management
- **No Third-Party CSS Framework** — Pure CSS with design tokens

## 🎯 Components

### Header
- Sticky header with scroll detection
- Theme toggle (light/dark)
- Mobile hamburger menu
- Responsive navigation

### Hero
- Main headline with badge
- Three trust statistics
- Animated star orbit
- Dual CTAs

### Apps Section
- Tab switcher between Wise Mind and Mirian
- Interactive phone mockups
  - Wise Mind: Weather mood selector
  - Mirian: Checklist with progress tracker
- Feature lists with icons

### Contact Form
- Audience selector (user/clinician/partner)
- Name, email, message fields
- Real-time validation
- Success confirmation
- Social media links

### Footer
- Four-column grid layout
- Links organized by section
- Copyright with star mark

## 🎨 Customization

### Colors
Edit CSS custom properties in `app/globals.css`:
```css
--sage-600: #4a7572;      /* Change primary brand color */
--clay-600: #a65e3c;      /* Change accent color */
```

### Typography
Update font sizes (scales from `--text-xs` to `--text-6xl`):
```css
--text-md: 1.125rem;       /* Base body size */
--text-3xl: 2.33rem;       /* Section heading size */
```

### Content
Update text in React components in `app/components/`.

### Images
Replace images in `public/`:
- `saelnorth-logo-horizontal.png` — Header logo
- `saelnorth-star.png` — Hero orbit, footer mark
- Add `hannah-portrait.jpg` for About section

## 📝 Content Updates

### Update Links
In each component, replace placeholder links:
```tsx
href="mailto:hello@saelnorth.com"  // Email
href="https://linkedin.com"        // Social links
href="#contact"                    // Anchor links
```

### Update Form Handler
The contact form currently shows a success message. To actually send emails, integrate with:
- Vercel's Email (recommended for Vercel hosting)
- Nodemailer for self-hosted
- Third-party service (SendGrid, Mailgun)

Example with Vercel Email:
```tsx
// In app/api/contact/route.ts
import { NextRequest } from 'next/server';
export async function POST(req: NextRequest) {
  // Handle form submission
}
```

### Update Hannah's Story
Edit text in `ApproachSection` and `AboutSection` in `app/components/Sections.tsx`.

## 🔍 Accessibility

- ✅ WCAG AA contrast ratios
- ✅ Full keyboard navigation
- ✅ Semantic HTML
- ✅ ARIA labels where needed
- ✅ Reduced-motion support (animations disabled for users with `prefers-reduced-motion`)
- ✅ Focus indicators on all interactive elements
- ✅ Form validation with error messages

## 📱 Responsive Breakpoints

- **Mobile**: < 560px
- **Tablet**: 560px – 980px
- **Desktop**: 980px – 1040px
- **Large**: > 1040px

The layout adapts at each breakpoint in `globals.css`.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- **Netlify**: Connect GitHub repo → auto-deploys
- **Docker**: `npm run build && npm run start`
- **Self-hosted**: Copy `.next` output to server

## 📄 License

Built for Sael North. © 2026.

## 🤝 Support

For questions or modifications:
- Review component files in `app/components/`
- Check CSS in `app/globals.css`
- See Next.js docs at https://nextjs.org

---

**Ready to launch!** 🎉

This is a production-ready implementation. Customize content, links, and colors as needed, then deploy.
