# 🏍️ BikeFinder - Budget-First Bike Discovery Platform

> Find Your Perfect Bike by Budget, Not Brand

BikeFinder is a modern web application that revolutionizes bike shopping by letting users search bikes across all brands based on their budget first, rather than forcing them into a brand-first browsing experience.

## ✨ Key Features

### Phase 1 (Current Implementation)
- **🔍 Budget-First Search**: Enter your budget range and instantly see all bikes across all brands
- **🎯 Smart Filtering**: Filter by bike type, fuel type, and other preferences
- **📊 Bike Listings**: Browse comprehensive bike listings with key specs
- **📱 Bike Detail Pages**: View detailed specifications, features, and similar bikes
- **⚖️ Comparison API**: Compare multiple bikes side-by-side (API ready)
- **📚 Documentation System**: Educational content about bike terminology and concepts

### Planned Features (Phase 2 & 3)
- Interactive bike comparison tool (UI)
- User accounts with wishlist and saved comparisons
- Region-based pricing
- Admin panel for bike management
- Blog and news section

## 🚀 Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: TailwindCSS
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Setup Database

#### Option A: Local PostgreSQL
Install PostgreSQL and create a database:

```bash
createdb bikefinder
```

#### Option B: Cloud Database (Recommended)
Use a free PostgreSQL instance from:
- [Neon](https://neon.tech)
- [Supabase](https://supabase.com)
- [Railway](https://railway.app)

### 3. Configure Environment Variables

Edit `.env` file and update with your database URL:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/bikefinder"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Generate Prisma Client

```bash
npm run db:generate
```

### 5. Push Database Schema

```bash
npm run db:push
```

### 6. Seed the Database

```bash
npm run db:seed
```

This will create:
- 6 brands (Yamaha, Honda, Hero, Royal Enfield, KTM, TVS)
- 6 sample bikes with full specifications
- 4 features (ABS, Slipper Clutch, LED Headlights, Digital Console)
- 2 documentation terms (CC, ABS)
- 2 documentation concepts (Slipper Clutch, Engine Braking)

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
bike_website/
├── app/
│   ├── api/                    # API routes
│   │   ├── bikes/             # Bikes CRUD endpoints
│   │   ├── brands/            # Brands endpoints
│   │   └── docs/              # Documentation endpoints
│   ├── bikes/                  # Bikes pages
│   │   ├── page.tsx           # Bikes listing page
│   │   └── [id]/              # Bike detail page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage (budget search)
│   └── globals.css             # Global styles
├── components/
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── prisma.ts              # Prisma client singleton
│   └── utils.ts               # Utility functions
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seed script
├── PROJECT_SPECIFICATION.md   # Detailed project documentation
└── README.md                  # This file
```

## 🔌 API Endpoints

### Bikes

```
GET    /api/bikes              # List/filter bikes
GET    /api/bikes/:id          # Get bike details
POST   /api/bikes              # Create bike
PUT    /api/bikes/:id          # Update bike
DELETE /api/bikes/:id          # Delete bike
POST   /api/bikes/compare      # Compare bikes
```

### Brands

```
GET    /api/brands             # List all brands
```

### Documentation

```
GET    /api/docs/terms/:slug   # Get term documentation
GET    /api/docs/concepts/:slug # Get concept documentation
```

## 📜 Available Scripts

```bash
# Development
npm run dev              # Start development server

# Build
npm run build            # Build for production
npm run start            # Start production server

# Database
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to database
npm run db:seed          # Seed database with sample data
npm run db:studio        # Open Prisma Studio (database GUI)

# Code Quality
npm run lint             # Run ESLint
```

## 🎨 Key Features Explained

### Budget-First Search
The homepage features a dual-handle slider that lets users set their budget range. When they click "Find Bikes in My Budget", they're taken to a filtered list showing ALL bikes across ALL brands within their budget - no brand selection required.

### Smart Filtering
The bikes listing page supports multiple filters:
- Budget range (min/max price)
- Bike type (Commuter, Sports, Cruiser, Adventure, Electric)
- Fuel type (Petrol, Electric)
- Sorting (Price, Mileage, CC, etc.)

### Detailed Bike Pages
Each bike has a comprehensive detail page showing:
- Hero section with pricing and CTAs
- Quick specs overview
- Full specifications table
- Key features with badges
- Similar bikes in the same budget range

### Comparison API
The comparison endpoint accepts 2-4 bike IDs and returns structured comparison data across categories:
- Pricing
- Engine specifications
- Performance metrics
- Physical dimensions
- Features

## 🚧 Development Roadmap

### ✅ Phase 1: MVP (Completed)
- [x] Database schema and models
- [x] API routes (CRUD + Search + Compare)
- [x] Homepage with budget-first search
- [x] Bike listing page with filters
- [x] Bike detail page
- [x] Sample data seeding

### 🏗️ Phase 2: Documentation Hub (Next)
- [ ] Documentation pages (terms and concepts)
- [ ] Cross-linking between docs and bikes
- [ ] Search functionality for docs

### 📅 Phase 3: Advanced Features
- [ ] Interactive comparison tool UI
- [ ] User accounts and authentication
- [ ] Wishlist and saved comparisons
- [ ] Admin panel
- [ ] Region-based pricing
- [ ] User reviews and ratings

## 💡 Project Highlights for Interviews

1. **Unique Value Proposition**: Budget-first discovery vs traditional brand-first approach
2. **Full-Stack Implementation**: Next.js API routes + PostgreSQL + Prisma
3. **Type Safety**: TypeScript throughout the stack
4. **Modern Architecture**: Next.js App Router, Server Components, Client Components
5. **Database Design**: Normalized schema with proper relationships and indexes
6. **RESTful API**: Well-structured endpoints with proper HTTP methods
7. **Responsive Design**: Mobile-first approach with TailwindCSS
8. **Scalable Structure**: Modular components, separation of concerns

## 📄 License

This project is created for educational and portfolio purposes.

---

**Built with ❤️ using Next.js, TypeScript, and PostgreSQL**
