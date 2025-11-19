# Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## 📋 Project Checklist

### ✅ Completed Features

- [x] Next.js 14 App Router setup
- [x] TypeScript strict mode
- [x] Tailwind CSS configuration
- [x] Redux Toolkit state management
- [x] React Query for data fetching
- [x] Radix UI components (Popover, Tooltip, Dialog)
- [x] Token table with all columns
- [x] Status indicators (New pairs, Final Stretch, Migrated)
- [x] Sorting functionality
- [x] Popover component
- [x] Tooltip component
- [x] Modal component
- [x] Real-time WebSocket mock
- [x] Price update color transitions
- [x] Skeleton loading states
- [x] Error boundaries
- [x] Responsive design (320px+)
- [x] Performance optimizations (memoization)
- [x] Atomic architecture

## 🎯 Key Features to Test

1. **Table Loading**: Initial load shows skeleton, then data appears
2. **Sorting**: Click any column header to sort
3. **Popover**: Click "Quick Info" button on any row
4. **Tooltip**: Hover over info icon
5. **Modal**: Click any table row to open detailed view
6. **Real-time Updates**: Prices update every 2 seconds with color transitions
7. **Responsive**: Resize browser to test mobile layout (320px+)

## 📱 Responsive Testing

Test at these breakpoints:
- 320px (mobile)
- 640px (tablet)
- 1024px (desktop)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Type Errors
```bash
# Check TypeScript
npx tsc --noEmit
```

## 📦 Production Build

```bash
# Build for production
npm run build

# Test production build locally
npm start
```

## 🚢 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 📊 Performance

Run Lighthouse audit:
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run audit (Mobile & Desktop)
4. Target: ≥ 90 score

## 🎬 Video Recording Tips

For the 1-2 minute demo video, showcase:
1. Initial page load with skeleton
2. Table with data
3. Sorting functionality
4. Popover interaction
5. Modal dialog
6. Real-time price updates
7. Mobile responsive view

