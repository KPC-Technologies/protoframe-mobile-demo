# ProtoFrame Connect - AI Agent Instructions

## Overview

This document provides comprehensive instructions for AI agents to populate the ProtoFrame Connect phone interface with dynamic content, features, and metadata. The system uses a modular approach where each page/screen can have its own data file and metadata configuration.

## Architecture Overview

### File Structure

```
protoframe-connect/
├── app/
│   ├── page.tsx                    # Home page (children populate phone)
│   ├── layout.tsx                  # Root layout with metadata
│   └── loading.tsx                 # Loading state for the app
├── data/
│   └── {page-name}.ts              # Page-specific data files
├── components/
│   ├── protoframe-mobile.tsx       # Main phone container (optimized)
│   ├── phone.tsx                   # Phone frame component
│   ├── contextual-features.tsx     # Features display component (optimized)
│   ├── try-demo-card.tsx           # Demo card component
│   └── ui/                         # UI components
├── lib/
│   └── data.ts                     # Data fetching utility (with caching)
└── types/
    └── index.ts                    # TypeScript type definitions
```

### Key Components

- **Phone Component**: Renders the phone frame and displays `children` content
- **ProtoFrameMobile**: Main container that orchestrates the layout (with deferred animations)
- **ContextualFeatures**: Displays 3-4 features based on current page (with dynamic icon loading)
- **TryDemoCard**: QR code and sharing functionality
- **Data System**: Dynamic data loading with in-memory caching
- **Loading State**: Custom loading component for better UX

## Content Population Guidelines

### 1. Page Content (Phone Children)

The `children` prop in each page component populates the phone screen content. This should be:

- **Mobile-optimized**: Content should be designed for mobile viewing
- **Interactive**: Include buttons, forms, or interactive elements
- **Realistic**: Mimic actual app screens with proper spacing and typography
- **Responsive**: Use Tailwind CSS classes for responsive design

**Example Page Structure:**

```tsx
// app/example-page/page.tsx
export default function ExamplePage() {
  return (
    <div className="min-h-screen bg-background p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Page Title</h1>
        <button className="p-2 rounded-full bg-primary/10">
          <Icon className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="space-y-4">{/* Your mobile app content here */}</div>
    </div>
  );
}
```

### 2. Features System (3-4 Features Per Screen)

Each page can have up to 3-4 contextual features displayed in the right panel. Features are defined in data files.

#### Feature Structure

```typescript
type Feature = {
  icon: string; // Icon name (maps to Lucide icons)
  bgColor: string; // Background color class
  iconColor: string; // Icon color class
  title: string; // Feature title
  subtitle: string; // Feature subtitle
  description: string; // Feature description
};
```

#### Available Icons

The system now supports **ALL Lucide React icons** dynamically. Here are popular categories and examples:

**Technology & Development:**

- `code` - Code/development features
- `database` - Data storage
- `server` - Backend services
- `cloud` - Cloud computing
- `cpu` - Processing power
- `memory-stick` - Performance
- `hard-drive` - Storage
- `network` - Connectivity
- `wifi` - Wireless connectivity
- `wifi-off` - Offline capabilities
- `bluetooth` - Bluetooth features
- `smartphone` - Mobile features
- `tablet` - Tablet support
- `laptop` - Desktop features
- `monitor` - Display features

**Security & Privacy:**

- `shield` - Security features
- `shield-check` - Verified security
- `lock` - Authentication
- `unlock` - Access control
- `fingerprint` - Biometric features
- `eye` - Privacy/visibility
- `eye-off` - Privacy protection
- `key` - Encryption
- `key-round` - Security keys

**Communication & Social:**

- `message-circle` - Messaging
- `message-square` - Chat features
- `mail` - Email features
- `phone` - Calling features
- `video` - Video calling
- `users` - User management
- `user` - User profiles
- `user-plus` - User registration
- `user-check` - User verification
- `share` - Sharing features
- `link` - Link sharing

**Business & Finance:**

- `dollar-sign` - Payment features
- `credit-card` - Payment processing
- `wallet` - Digital wallet
- `trending-up` - Growth metrics
- `trending-down` - Analytics
- `bar-chart` - Data visualization
- `pie-chart` - Statistics
- `activity` - Activity tracking
- `target` - Goal setting
- `award` - Achievements

**Productivity & Tools:**

- `calendar` - Scheduling
- `clock` - Time tracking
- `timer` - Countdown features
- `check` - Task completion
- `check-circle` - Success states
- `x` - Error states
- `alert-circle` - Warnings
- `info` - Information
- `help-circle` - Help features
- `settings` - Configuration
- `gear` - Settings
- `sliders` - Customization

**Content & Media:**

- `image` - Image features
- `video` - Video content
- `music` - Audio features
- `file` - File management
- `folder` - Organization
- `download` - Download features
- `upload` - Upload features
- `camera` - Photo capture
- `mic` - Voice features
- `play` - Media playback
- `pause` - Media controls

**Navigation & Location:**

- `map-pin` - Location features
- `navigation` - Navigation
- `compass` - Direction
- `globe` - Global features
- `map` - Mapping features
- `location` - Location services

**Design & UI:**

- `palette` - Customization
- `brush` - Design tools
- `layers` - Layered content
- `grid` - Grid layouts
- `list` - List views
- `columns` - Column layouts
- `layout` - Layout options
- `maximize` - Fullscreen
- `minimize` - Minimize
- `move` - Drag and drop

**Performance & Speed:**

- `zap` - Lightning fast
- `rocket` - Launch features
- `fast-forward` - Speed
- `play-circle` - Quick start
- `refresh-cw` - Auto-refresh
- `sync` - Synchronization

**QR & Scanning:**

- `qr-code` - QR code features
- `scan` - Scanning features
- `scan-line` - Line scanning
- `barcode` - Barcode scanning

**Accessibility:**

- `volume-2` - Audio controls
- `volume-x` - Mute features
- `sun` - Light mode
- `moon` - Dark mode
- `contrast` - High contrast
- `accessibility` - Accessibility features

**Note:** Use kebab-case for icon names (e.g., `message-circle`, `user-plus`, `trending-up`). The system automatically converts them to PascalCase for Lucide React components.

#### Color Schemes

- **Purple**: `bg-purple-500/10` + `text-purple-600 dark:text-purple-400`
- **Blue**: `bg-blue-500/10` + `text-blue-600 dark:text-blue-400`
- **Green**: `bg-green-500/10` + `text-green-600 dark:text-green-400`
- **Orange**: `bg-orange-500/10` + `text-orange-600 dark:text-orange-400`
- **Red**: `bg-red-500/10` + `text-red-600 dark:text-red-400`

#### Data File Example

```typescript
// data/example-page.ts
export default function getExamplePageData() {
  return {
    features: [
      {
        icon: "zap",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Lightning Fast",
        subtitle: "Instant responses",
        description:
          "Get immediate feedback and results with our optimized algorithms.",
      },
      {
        icon: "shield",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Secure by Design",
        subtitle: "Enterprise-grade security",
        description:
          "Your data is protected with bank-level encryption and security protocols.",
      },
      {
        icon: "smartphone",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Mobile First",
        subtitle: "Optimized experience",
        description:
          "Designed specifically for mobile users with intuitive touch interactions.",
      },
    ],
  };
}
```

### 3. Metadata System

Each page can have its own metadata for SEO and social sharing.

#### Page-Level Metadata

```tsx
// app/example-page/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Title - ProtoFrame Connect",
  description: "Page-specific description for SEO and social sharing",
  openGraph: {
    title: "Page Title - ProtoFrame Connect",
    description: "Page-specific description for social media",
    images: [
      {
        url: "/images/page-specific-og-image.png",
        width: 1200,
        height: 630,
        alt: "Page description",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Title - ProtoFrame Connect",
    description: "Page-specific description for Twitter",
    images: ["/images/page-specific-og-image.png"],
  },
};

export default function ExamplePage() {
  // Page content
}
```

#### Root Layout Metadata

The root layout (`app/layout.tsx`) provides default metadata that can be overridden by individual pages.

## Implementation Workflow

### 1. Create a New Page

1. **Create the page file:**

   ```tsx
   // app/your-page/page.tsx
   export default function YourPage() {
     return (
       <div className="min-h-screen bg-background p-4">
         {/* Your mobile app content */}
       </div>
     );
   }
   ```

2. **Create the data file:**

   ```typescript
   // data/your-page.ts
   export default function getYourPageData() {
     return {
       features: [
         // 3-4 features here
       ],
     };
   }
   ```

3. **Add metadata (optional):**

   ```tsx
   // app/your-page/page.tsx
   import type { Metadata } from "next";

   export const metadata: Metadata = {
     title: "Your Page - ProtoFrame Connect",
     description: "Your page description",
     // ... other metadata
   };
   ```

### 2. Content Guidelines

#### Phone Content Best Practices

- **Use realistic mobile UI patterns**: Headers, navigation, cards, lists
- **Include interactive elements**: Buttons, forms, toggles, sliders
- **Maintain proper spacing**: Use Tailwind spacing classes (`p-4`, `m-2`, etc.)
- **Use appropriate typography**: Headers, body text, captions
- **Include visual elements**: Icons, images, avatars, progress bars
- **Show different states**: Loading, empty, error, success states

#### Feature Content Guidelines

- **Keep titles short**: 1-3 words maximum
- **Use action-oriented subtitles**: "AI-powered", "Real-time", "Instant"
- **Write concise descriptions**: 1-2 sentences maximum
- **Vary icon usage**: Don't repeat the same icon across features
- **Use different color schemes**: Distinguish features visually
- **Dynamic icon system**: The system supports ALL Lucide React icons automatically - use kebab-case names (e.g., `message-circle`, `trending-up`, `shield-check`)
- **Default fallback**: If no data file exists, the system shows a default "Presentation Ready" feature

### 3. Testing Your Implementation

1. **Navigate to your page**: `http://localhost:3000/your-page`
2. **Verify phone content**: Check that your content displays properly in the phone frame
3. **Check features**: Ensure 3-4 features appear in the right panel
4. **Test responsiveness**: Verify layout works on different screen sizes
5. **Check metadata**: Use browser dev tools to verify meta tags

## Common Patterns

### Authentication Screen

```tsx
export default function AuthPage() {
  return (
    <div className="min-h-screen bg-background p-6 flex flex-col justify-center">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
        <p className="text-muted-foreground">Sign in to continue</p>
      </div>

      <div className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg"
        />
        <button className="w-full bg-primary text-white p-3 rounded-lg font-medium">
          Sign In
        </button>
      </div>
    </div>
  );
}
```

### Dashboard Screen

```tsx
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card p-4 rounded-lg">
            <h3 className="font-semibold">Total Users</h3>
            <p className="text-2xl font-bold text-primary">1,234</p>
          </div>
          <div className="bg-card p-4 rounded-lg">
            <h3 className="font-semibold">Revenue</h3>
            <p className="text-2xl font-bold text-green-600">$12,345</p>
          </div>
        </div>

        <div className="bg-card p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Recent Activity</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">New user signed up</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm">Payment received</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Troubleshooting

### Common Issues

1. **Features not showing**: Ensure data file name matches page name (defaults to "discover" for home page)
2. **Content not displaying**: Check that page component returns valid JSX
3. **Metadata not updating**: Verify metadata export is correct
4. **Layout issues**: Use proper Tailwind classes for mobile design
5. **Performance issues**: Heavy animations are deferred for better loading performance

### Debug Steps

1. Check browser console for errors
2. Verify file paths and imports
3. Test data loading with `console.log`
4. Validate TypeScript types
5. Check network tab for failed requests

## Best Practices

1. **Consistency**: Use consistent spacing, typography, and color schemes
2. **Accessibility**: Include proper ARIA labels and semantic HTML
3. **Performance**: Keep components lightweight and optimized
4. **Maintainability**: Use clear naming conventions and structure
5. **Testing**: Test on different devices and screen sizes
6. **Data Loading**: Use the caching system for better performance
7. **Icon Usage**: Leverage the dynamic icon system for variety

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Lucide Icons](https://lucide.dev/icons)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

This guide should enable AI agents to effectively populate the ProtoFrame Connect phone interface with engaging, realistic content while maintaining consistency across all screens.
