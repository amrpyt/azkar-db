# Azkar Web App

A modern, bilingual (Arabic/English) web application for exploring Islamic supplications (Azkar) built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🌐 **Bilingual Support**: Full support for Arabic (RTL) and English (LTR) layouts
- 🎨 **Modern UI**: Clean, accessible interface with Tailwind CSS
- 📱 **Responsive Design**: Optimized for all device sizes
- ⚡ **Next.js 14**: Leveraging the latest App Router and Server Components
- 🎯 **TypeScript**: Full type safety throughout the application
- 🎭 **Custom Fonts**: Beautiful Arabic (Noto Kufi Arabic) and Latin (Source Sans 3) typography

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. Navigate to the web directory:

```bash
cd web
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run typecheck` - Run TypeScript type checking
- `npm run format` - Check code formatting with Prettier
- `npm run format:write` - Format code with Prettier

## Project Structure

```
web/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with RTL/LTR support
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles & Tailwind directives
├── components/            # React components
│   └── layout/           # Layout components (Header, Footer, Container)
├── public/               # Static assets
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Design System

### Color Palette

The application uses a custom color palette:

- **Primary**: Green tones (#27b172) for main actions and highlights
- **Sand**: Warm neutral background (#fdfaf5 to #382a12)
- **Ink**: Dark text colors (#1f2533)

### Typography

- **Arabic Text**: Noto Kufi Arabic font for proper Arabic rendering
- **Latin Text**: Source Sans 3 for English interface elements
- **RTL Support**: Automatic right-to-left layout for Arabic content

### Layout Components

Three core layout primitives are provided:

1. **Header**: Top navigation with logo and menu
2. **Footer**: Bottom section with links and copyright
3. **Container**: Responsive content wrapper with consistent padding

## RTL Support

The application is built with RTL (Right-to-Left) support as a core feature:

- `lang="ar"` and `dir="rtl"` set on the HTML element
- `.arabic-text` utility class for Arabic content
- Tailwind configured for RTL-aware spacing and alignment

## Configuration Files

### Tailwind Configuration

Custom configuration includes:

- Extended color palette (primary, sand, ink)
- Custom container settings
- Arabic and Latin font families
- Typography plugin for rich text content

### ESLint & Prettier

- ESLint with Next.js recommended rules
- Prettier with Tailwind CSS plugin for class sorting
- TypeScript strict mode enabled

## Development

### Adding New Pages

Create new routes in the `app/` directory following Next.js App Router conventions:

```bash
app/
├── page.tsx              # /
├── about/
│   └── page.tsx         # /about
└── azkar/
    └── page.tsx         # /azkar
```

### Creating Components

Add reusable components in the `components/` directory:

```typescript
// components/Card.tsx
export function Card({ title, children }) {
  return (
    <div className="rounded-lg border border-sand-200 bg-white p-6">
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      {children}
    </div>
  );
}
```

## Building for Production

1. Build the application:

```bash
npm run build
```

2. Start the production server:

```bash
npm start
```

The application will be optimized and ready for deployment.

## Deployment

This Next.js application can be deployed to various platforms:

- **Vercel**: Zero-configuration deployment (recommended)
- **Netlify**: With Next.js plugin
- **Docker**: Build and run in a container
- **Node.js**: On any Node.js hosting platform

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for detailed instructions.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Fonts**: Google Fonts (Noto Kufi Arabic, Source Sans 3)
- **Linting**: ESLint
- **Formatting**: Prettier

## Contributing

When contributing to the web application:

1. Follow the existing code style and conventions
2. Run linting and type checking before committing:
   ```bash
   npm run lint
   npm run typecheck
   ```
3. Format your code with Prettier:
   ```bash
   npm run format:write
   ```
4. Test your changes across different screen sizes
5. Ensure RTL layout works correctly for Arabic content

## License

This project is part of the Azkar database project and follows the same licensing terms.
