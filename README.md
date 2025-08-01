# ProtoFrame Mobile

A mobile-first demo environment for showcasing ProtoFrame applications with an interactive phone simulator.

## Features

- 📱 **Phone Simulator** - Realistic mobile device frame with responsive scaling
- 🎯 **QR Code Demo** - Scan to test on actual mobile devices
- 🎨 **Contextual Features** - Dynamic feature cards that adapt to current screen
- 📱 **Mobile-First Design** - Optimized for mobile viewing and interaction

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **Lucide React** - Icons

## Project Structure

```
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── phone.tsx       # Phone simulator
│   ├── protoframe-mobile.tsx  # Main layout
│   └── ui/             # Reusable UI components
├── data/               # Feature data
├── lib/                # Utilities
└── types/              # TypeScript definitions
```

## Usage

The main component `ProtoFrameMobile` wraps your app content in a phone simulator with demo features. Include it in your layout:

```tsx
import ProtoFrameMobile from "@/components/protoframe-mobile";

export default function Layout({ children }) {
  return <ProtoFrameMobile>{children}</ProtoFrameMobile>;
}
```

## Demo Features

- **QR Code Generation** - Automatically generates QR codes for easy mobile testing
- **Share Functionality** - Native sharing with fallback to clipboard
- **Responsive Layout** - Adapts to different screen sizes
- **Performance Optimized** - Deferred animations and efficient rendering
