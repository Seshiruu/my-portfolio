# Portfolio MVP - Next.js 15

A modern, minimalist portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui. Inspired by ReactBits.dev design principles.

## 🚀 Features

### Core Sections

- **Hero Section**: Animated landing with name, title, tagline, and call-to-action buttons
- **About Section**: Professional summary with avatar, skills badges, and tech stack showcase
- **Projects Section**: Filterable project grid with hover animations and category tabs
- **Contact Section**: Fully validated contact form with social media links

### Technical Features

- ✨ **Dark/Light Mode**: Theme toggle with smooth transitions using next-themes
- 🎨 **Framer Motion**: Smooth animations and microinteractions throughout
- 📱 **Responsive Design**: Mobile-first approach with breakpoints for all devices
- ♿ **Accessible**: ARIA labels, keyboard navigation, and semantic HTML
- 🎯 **Type-Safe**: Full TypeScript coverage with strict mode
- 📊 **Analytics**: Vercel Analytics integration for insights
- ✅ **Form Validation**: react-hook-form with zod for robust form handling

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animation**: Framer Motion
- **Form Handling**: react-hook-form + zod
- **Theme**: next-themes
- **Analytics**: @vercel/analytics

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Customization Guide

### Update Personal Information

1. **Hero Section** (`src/components/sections/hero.tsx`):
   - Change your name, title, and tagline
   - Update available technologies

2. **About Section** (`src/components/sections/about.tsx`):
   - Add your bio and professional summary
   - Update skills and tech stack
   - Change experience metrics

3. **Projects Section** (`src/components/sections/projects.tsx`):
   - Add your real projects to the `projects` array
   - Update project images, descriptions, and technologies
   - Modify categories to match your work

4. **Contact Section** (`src/components/sections/contact.tsx`):
   - Update social media links
   - Change email address
   - Customize form submission logic

### Styling & Branding

- Edit `src/lib/design-tokens.ts` for custom color schemes
- Modify `src/app/globals.css` for theme variables
- Update the logo/name in `src/components/navigation.tsx`

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and theme variables
├── components/
│   ├── sections/           # Page sections
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── projects.tsx
│   │   └── contact.tsx
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── navigation.tsx      # Main navigation with smooth scroll
│   ├── footer.tsx          # Footer with social links
│   ├── theme-provider.tsx  # Theme context provider
│   └── theme-toggle.tsx    # Dark/light mode toggle
└── lib/
    ├── utils.ts            # Utility functions
    └── design-tokens.ts    # Design system constants
```

## 🎯 Design Principles

This portfolio follows ReactBits.dev design principles:

1. **Minimal & Clean**: Focus on content with generous whitespace
2. **Component-Driven**: Reusable, modular components
3. **Typography-Focused**: Clear hierarchy and readable text
4. **Subtle Animations**: Smooth, purposeful motion
5. **Accessibility First**: Keyboard navigation and screen reader support

## 🚀 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📝 Next Steps

- [ ] Add real project images to `/public/projects/`
- [ ] Update personal information in all sections
- [ ] Connect contact form to email service (e.g., SendGrid, Resend)
- [ ] Add blog section with MDX support
- [ ] Integrate CMS for dynamic content
- [ ] Add project detail pages
- [ ] Implement SEO with next-seo
- [ ] Add resume download functionality

## 📄 License

MIT License - feel free to use this template for your own portfolio!

---

Built with ❤️ using Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui
