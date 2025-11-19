# Token Trading Table - Axiom Trade Replica

A pixel-perfect replica of Axiom Trade's token discovery table built with Next.js 14, TypeScript, and modern React patterns.

## 🚀 Features

### Core Features
- **Token Columns**: New pairs, Final Stretch, Migrated status indicators
- **Interactive Components**: 
  - Popover for quick token information
  - Tooltip for additional context
  - Modal for detailed token views
  - Sortable columns with visual indicators
- **Real-time Updates**: WebSocket mock with smooth color transitions for price changes
- **Loading States**: 
  - Skeleton loaders with shimmer effect
  - Progressive loading
  - Error boundaries for graceful error handling
- **Responsive Design**: Fully responsive down to 320px width

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (TanStack Query)
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🏗️ Project Structure

```
price-ticker/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── popover.tsx
│   │   ├── skeleton.tsx
│   │   └── tooltip.tsx
│   ├── token-table/        # Token table components
│   │   ├── token-table.tsx
│   │   ├── token-row.tsx
│   │   ├── table-cell.tsx
│   │   ├── table-header.tsx
│   │   ├── token-modal.tsx
│   │   ├── token-popover.tsx
│   │   └── token-table-skeleton.tsx
│   ├── providers.tsx        # Redux & React Query providers
│   └── error-boundary.tsx   # Error boundary component
├── hooks/                  # Custom React hooks
│   ├── useTokens.ts        # Token data fetching hook
│   └── useSort.ts          # Sorting logic hook
├── lib/                    # Utilities and configurations
│   ├── store/              # Redux store
│   │   ├── store.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       └── tokenSlice.ts
│   ├── mock-data.ts        # Mock token data generator
│   ├── websocket-mock.ts   # WebSocket simulation
│   └── utils.ts            # Utility functions
└── types/                  # TypeScript type definitions
    └── token.ts
```

## 🎨 Architecture

### Atomic Design Principles
- **Components**: Reusable, composable UI components
- **Hooks**: Custom hooks for business logic separation
- **Store**: Centralized state management with Redux Toolkit
- **Utils**: Shared utility functions

### Performance Optimizations
- Memoized components using `React.memo`
- Optimized re-renders with proper dependency arrays
- Efficient sorting and filtering
- Smooth animations with CSS transitions
- No layout shifts with proper skeleton loaders

## 🔧 Configuration

### Environment Variables
No environment variables required for this project. All data is mocked.

### TypeScript
Strict mode enabled with comprehensive type checking.

### Tailwind CSS
Configured with custom color scheme matching the design requirements.

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 639px
- **Tablet**: 640px - 1023px
- **Desktop**: 1024px+

The table is fully responsive with:
- Horizontal scrolling on mobile
- Condensed text on smaller screens
- Touch-friendly interactive elements

## 🚢 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Build Verification

```bash
# Build the project
npm run build

# Test the production build locally
npm start
```

## 🧪 Testing

The project includes:
- Error boundaries for error handling
- Loading states for better UX
- Responsive design testing (320px+)

## 📊 Performance Metrics

Target metrics:
- Lighthouse score: ≥ 90 (mobile & desktop)
- Interaction time: < 100ms
- No layout shifts
- Smooth 60fps animations

## 🎯 Features Implementation

### Sorting
- Click any sortable column header to sort
- Visual indicators show sort direction
- Supports ascending and descending order

### Interactive Elements
- **Popover**: Hover/click "Quick Info" button
- **Tooltip**: Hover over info icon
- **Modal**: Click any table row for detailed view
- **Hover Effects**: Rows highlight on hover

### Real-time Updates
- Price updates every 2 seconds
- Smooth color transitions (green for up, red for down)
- Previous price comparison

## 📝 License

This project is created for demonstration purposes.

## 👤 Author

Built as a technical assessment project.

---

**Note**: This is a replica project built to match Axiom Trade's token discovery table design and functionality.
