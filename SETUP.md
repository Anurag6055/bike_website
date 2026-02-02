# BikeFinder - Quick Start Guide

## 🚀 Setup Instructions

Follow these steps to get the project running on your local machine:

### Step 1: Database Setup

You have two options:

#### Option A: Cloud Database (Recommended - Easiest)

1. Create a free PostgreSQL database at [Neon.tech](https://neon.tech):
   - Sign up for free
   - Create a new project
   - Copy the connection string

2. Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
   ```

#### Option B: Local PostgreSQL

1. Install PostgreSQL on your system
2. Create a database:
   ```bash
   createdb bikefinder
   ```
3. Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bikefinder"
   ```

### Step 2: Install and Generate

```bash
# Install dependencies (if not done already)
npm install

# Generate Prisma Client
npm run db:generate

# Push database schema
npm run db:push

# Seed the database with sample data
npm run db:seed
```

### Step 3: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✅ Verification

After running the seed, you should have:
- 6 brands (Yamaha, Honda, Hero, Royal Enfield, KTM, TVS)
- 6 bikes with complete specifications
- 4 features
- 2 documentation terms
- 2 documentation concepts

## 🧪 Test the Features

1. **Homepage**: 
   - Adjust the budget slider
   - Select a bike type (optional)
   - Click "Find Bikes in My Budget"

2. **Bikes Listing**:
   - View filtered bikes
   - Click "View Details" on any bike

3. **Bike Detail Page**:
   - See full specifications
   - View similar bikes

4. **API Testing**:
   ```bash
   # Get all bikes
   curl http://localhost:3000/api/bikes
   
   # Get bikes in budget range
   curl "http://localhost:3000/api/bikes?minPrice=100000&maxPrice=200000"
   
   # Get bike details
   curl http://localhost:3000/api/bikes/1
   
   # Compare bikes
   curl -X POST http://localhost:3000/api/bikes/compare \
     -H "Content-Type: application/json" \
     -d '{"bikeIds": [1, 2, 3]}'
   ```

## 🔧 Troubleshooting

### Database Connection Issues

If you see database connection errors:

1. Check your DATABASE_URL in `.env`
2. Ensure PostgreSQL is running (for local setup)
3. Verify the database exists
4. Check credentials are correct

### Prisma Issues

If you see Prisma-related errors:

```bash
# Regenerate Prisma Client
npm run db:generate

# Reset database (warning: deletes all data)
npx prisma db push --force-reset

# Reseed database
npm run db:seed
```

### Port Already in Use

If port 3000 is busy:

```bash
# Use a different port
PORT=3001 npm run dev
```

## 📊 Database Management

### Prisma Studio (Visual Database Browser)

```bash
npm run db:studio
```

This opens a web interface at http://localhost:5555 where you can:
- View all tables and data
- Edit records
- Add new data
- Delete records

## 🎯 Next Steps

1. **Add More Bikes**: Use Prisma Studio or the API to add more bikes
2. **Customize Styling**: Edit TailwindCSS classes in components
3. **Add Features**: Refer to PROJECT_SPECIFICATION.md for planned features
4. **Deploy**: Consider deploying to Vercel (frontend) + Neon (database)

## 📝 Common Commands Reference

```bash
# Development
npm run dev           # Start dev server
npm run build         # Build for production
npm run start         # Start production server

# Database
npm run db:generate   # Generate Prisma Client
npm run db:push       # Push schema to database
npm run db:seed       # Seed database
npm run db:studio     # Open Prisma Studio

# Code Quality
npm run lint          # Run linter
```

## 🆘 Need Help?

1. Check the main [README.md](./README.md)
2. Review [PROJECT_SPECIFICATION.md](./PROJECT_SPECIFICATION.md)
3. Check Prisma documentation: https://www.prisma.io/docs
4. Check Next.js documentation: https://nextjs.org/docs

---

Happy coding! 🎉
