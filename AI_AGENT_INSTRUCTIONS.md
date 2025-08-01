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
- **ContextualFeatures**: Displays up to 3 features based on current page (with dynamic icon loading)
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
- **Scrollable**: Main content area must be scrollable with `overflow-y-auto`

#### Layout Structure Requirements

**CRITICAL LAYOUT RULES:**

1. **Phone Container**: Use flexbox layout with `flex flex-col` for the main container (NOT `min-h-screen` - the phone is a component within the screen)
2. **Header**: Fixed at top with `sticky top-0 z-10` or `fixed top-0 z-10`
3. **Main Content**: Must be scrollable with `overflow-y-auto` and proper height constraints
4. **Bottom Navigation**: **MUST include `<BottomNavigation />` component** - this is NOT automatically included in the phone frame

**Example Page Structure with Proper Scrolling:**

```tsx
// app/example-page/page.tsx
import BottomNavigation from "@/components/bottom-navigation";

export default function ExamplePage() {
  return (
    <div className="bg-background flex flex-col">
      {/* Fixed Header */}
      <div className="sticky top-0 z-10 bg-background border-b p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Page Title</h1>
          <button className="p-2 rounded-full bg-primary/10">
            <Icon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Your mobile app content here */}
          {/* This area will scroll when content exceeds viewport */}
        </div>
      </div>

      {/* Bottom Navigation - REQUIRED for navigation */}
      <BottomNavigation />
    </div>
  );
}
```

#### Height Calculation Guidelines

When using fixed/sticky headers and bottom navigation:

1. **Header Height**: Typically 60-80px (p-4 = 16px top/bottom + content)
2. **Bottom Navigation Height**: Typically 60-80px (py-2 = 8px top/bottom + content)
3. **Main Content**: Should use `flex-1` to fill remaining space
4. **Content Padding**: Use `p-4` for consistent spacing

**Alternative Layout with Fixed Positioning:**

```tsx
import BottomNavigation from "@/components/bottom-navigation";

export default function ExamplePage() {
  return (
    <div className="bg-background">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-10 bg-background border-b p-4">
        <h1 className="text-xl font-bold">Page Title</h1>
      </div>

      {/* Main Content with top/bottom padding for fixed elements */}
      <div className="pt-16 pb-16 overflow-y-auto">
        <div className="p-4 space-y-4">
          {/* Your mobile app content here */}
        </div>
      </div>

      {/* Bottom Navigation - REQUIRED for navigation */}
      <BottomNavigation />
    </div>
  );
}
```

### 2. Bottom Navigation Implementation

**CRITICAL**: The bottom navigation must be included in every page's content to ensure proper navigation functionality. The navigation component is NOT automatically included in the phone frame.

#### Navigation Integration Requirements

1. **Include BottomNavigation in Every Page**: Each page must import and include the BottomNavigation component
2. **Use Next.js Link Components**: Navigation buttons use Next.js Link components for proper client-side routing
3. **Active State Management**: The navigation automatically highlights the current page based on the URL
4. **Responsive Design**: Navigation adapts to different screen sizes with proper touch targets

#### Implementation Pattern

```tsx
// app/your-page/page.tsx
import BottomNavigation from "@/components/bottom-navigation";

export default function YourPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Fixed Header */}
      <div className="sticky top-0 z-10 bg-background border-b p-4">
        <h1 className="text-xl font-bold">Page Title</h1>
      </div>

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">{/* Your mobile app content here */}</div>
      </div>

      {/* Bottom Navigation - REQUIRED for navigation */}
      <BottomNavigation />
    </div>
  );
}
```

#### Navigation Tabs Available

The bottom navigation includes these tabs by default:

- **Discover** (`/`) - Home/Discovery page
- **DMs** (`/messages`) - Messaging interface
- **Connect** (`/connect`) - Primary action button (larger, centered)
- **Activity** (`/activity`) - Activity feed
- **More** (`/more`) - Settings and additional options

#### Custom Navigation Implementation

If you need custom navigation, ensure you:

1. **Use Next.js Link**: Import and use `Link` from `next/link`
2. **Include Active States**: Use `usePathname()` from `next/navigation` to determine active state
3. **Maintain Touch Targets**: Ensure buttons are at least 44px tall for mobile accessibility
4. **Follow Design Patterns**: Use consistent styling with the existing navigation

```tsx
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CustomNavigation() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 bg-background border-t">
      <div className="flex items-center justify-around py-2">
        <Link
          href="/"
          className={`flex flex-col items-center space-y-1 p-2 ${
            pathname === "/" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Icon className="w-5 h-5" />
          <span className="text-xs">Home</span>
        </Link>
        {/* Additional navigation items */}
      </div>
    </div>
  );
}
```

### 3. Features System (Up to 3 Features Per Screen)

Each page can have up to 3 contextual features displayed in the right panel. Features are defined in data files.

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
   import BottomNavigation from "@/components/bottom-navigation";

   export default function YourPage() {
     return (
       <div className="bg-background flex flex-col">
         {/* Your mobile app content */}
         <div className="flex-1 overflow-y-auto p-4">
           {/* Your content here */}
         </div>

         {/* Bottom Navigation - REQUIRED for navigation */}
         <BottomNavigation />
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
6. **Test scrolling**: Ensure main content scrolls properly and headers/navigation remain fixed

## Scrolling and Layout Best Practices

### Critical Requirements

1. **Main Content Must Be Scrollable**: Always use `overflow-y-auto` on the main content area
2. **Fixed Navigation**: Bottom navigation should be `fixed` or `sticky` and always visible
3. **Proper Height Calculation**: Main content height should account for header and navigation heights
4. **Z-Index Management**: Use proper z-index values to ensure elements stack correctly
5. **Height Constraints**: **NEVER use `h-screen` within the phone component** - the phone is a component within the screen, so use flexbox with `flex-1` to allow content to grow and fill available space

### Layout Patterns

#### Pattern 1: Flexbox Layout (Recommended)

```tsx
import BottomNavigation from "@/components/bottom-navigation";

<div className="bg-background flex flex-col">
  {/* Header - Fixed */}
  <div className="sticky top-0 z-10 bg-background border-b p-4">
    <h1>Header Content</h1>
  </div>

  {/* Main Content - Scrollable */}
  <div className="flex-1 overflow-y-auto">
    <div className="p-4 space-y-4">{/* Your content here */}</div>
  </div>

  {/* Bottom Navigation - REQUIRED for navigation */}
  <BottomNavigation />
</div>;
```

#### Pattern 2: Fixed Positioning

```tsx
import BottomNavigation from "@/components/bottom-navigation";

<div className="bg-background">
  {/* Fixed Header */}
  <div className="fixed top-0 left-0 right-0 z-10 bg-background border-b p-4">
    <h1>Header Content</h1>
  </div>

  {/* Main Content with padding for fixed elements */}
  <div className="pt-16 pb-16 overflow-y-auto">
    <div className="p-4 space-y-4">{/* Your content here */}</div>
  </div>

  {/* Bottom Navigation - REQUIRED for navigation */}
  <BottomNavigation />
</div>;
```

### Common Mistakes to Avoid

1. **❌ No overflow-y-auto**: Content becomes inaccessible when it exceeds viewport
2. **❌ Fixed elements without proper spacing**: Content gets hidden behind fixed headers/navigation
3. **❌ Missing z-index**: Elements overlap incorrectly
4. **❌ Incorrect height calculations**: Content doesn't fill available space properly

### Testing Scrolling Behavior

1. **Add enough content** to exceed the viewport height
2. **Verify headers stay fixed** when scrolling
3. **Check bottom navigation** remains visible and accessible
4. **Test on different screen sizes** to ensure responsive behavior
5. **Verify smooth scrolling** without layout shifts

## Common Patterns

### Authentication Screen (Centered Layout)

```tsx
export default function AuthPage() {
  return (
    <div className="bg-background p-6 flex flex-col justify-center">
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

### Dashboard Screen (With Scrolling)

```tsx
import BottomNavigation from "@/components/bottom-navigation";

export default function DashboardPage() {
  return (
    <div className="bg-background flex flex-col">
      {/* Fixed Header */}
      <div className="sticky top-0 z-10 bg-background border-b p-4">
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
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

      {/* Bottom Navigation - REQUIRED for navigation */}
      <BottomNavigation />
    </div>
  );
}
```

## Troubleshooting

### Common Issues

1. **Navigation not working**: **CRITICAL** - Ensure `<BottomNavigation />` component is included in every page
2. **Features not showing**: Ensure data file name matches page name (defaults to "discover" for home page)
3. **Content not displaying**: Check that page component returns valid JSX
4. **Metadata not updating**: Verify metadata export is correct
5. **Layout issues**: Use proper Tailwind classes for mobile design
6. **Performance issues**: Heavy animations are deferred for better loading performance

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
