# 🚗 Rental Forum - Premium Car Rental Platform

A modern, full-stack car rental comparison platform with **3D interactive visualizations**, real-time community features, and stunning animations.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Python](https://img.shields.io/badge/Python-3.10+-green)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)

## ✨ Features

### 🎨 **3D Interactive Car Comparison**
- **Realistic 3D car models** with rotating wheels, pulsing headlights, and dynamic shine effects
- **Interactive hover animations** with 3D rotations and scaling transformations
- **Color-coded themes** for each car with matching gradients and shadows
- **Premium badges** for best price and top-rated vehicles
- **Smooth entrance animations** with staggered delays

### 🚀 **Advanced UI/UX**
- **Glass morphism design** with backdrop blur effects
- **Gradient animations** and dynamic loading transitions
- **Framer Motion** powered smooth animations throughout
- **Responsive design** adapting to all screen sizes
- **Modern dark theme** with premium styling

### 🔧 **Technical Stack**
- **Frontend**: Next.js 14, TypeScript, TailwindCSS, Framer Motion, shadcn/ui
- **Backend**: Python FastAPI with async support
- **Database**: Supabase (PostgreSQL) with real-time subscriptions
- **Authentication**: Supabase Auth with social providers
- **Deployment**: Vercel (Frontend) + Railway/Fly (Backend)

### 📊 **Core Functionality**
- **Car Search & Filtering** with advanced criteria
- **Real-time Price Comparison** across multiple providers
- **Interactive Booking System** with provider redirects
- **Community Forum** with real-time discussions
- **Admin Dashboard** for content management
- **Analytics Tracking** for click-through rates

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.10+
- **Supabase** project (URL + anon key + service role key)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/rental-forum.git
cd rental-forum
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
# Root environment
cp .env.example .env

# Web app environment
cp apps/web/.env.example apps/web/.env.local

# API environment
cp apps/api/.env.example apps/api/.env
```

4. **Database Setup**
- Create a new Supabase project
- Run SQL from `supabase/schema.sql` in Supabase SQL editor
- Optionally seed with `supabase/seed.sql`

5. **Development**
```bash
# Start web app (localhost:3000)
npm run dev:web

# Start API server (localhost:8787)
npm run dev:api
```

## 📁 Project Structure

```
rental-forum/
├── apps/
│   ├── web/                 # Next.js frontend application
│   │   ├── src/
│   │   │   ├── app/         # App router pages
│   │   │   ├── components/  # Reusable UI components
│   │   │   └── lib/         # Utilities and configurations
│   │   └── public/          # Static assets
│   └── api/                 # FastAPI backend
│       ├── main.py          # API entry point
│       └── requirements.txt # Python dependencies
├── supabase/
│   ├── schema.sql           # Database schema
│   └── seed.sql             # Sample data
├── .github/
│   └── workflows/           # CI/CD pipelines
└── docs/                    # Documentation
```

## 🎯 Key Pages & Features

### 🏠 **Homepage**
- Hero section with animated car driving transition
- 3D interactive car showcase with premium fleet
- Search form with location and date selection
- Feature highlights with glass morphism cards

### 🔍 **Search Results**
- Advanced filtering (price, type, features, rating)
- Grid/list view toggle with smooth transitions
- Real-time sorting and pagination
- Car selection for comparison (up to 3 cars)

### ⚖️ **3D Car Comparison**
- Side-by-side 3D car visualization
- Interactive specifications table
- Best price and top-rated highlighting
- Detailed feature comparison

### 💬 **Community Forum**
- Real-time discussions with Supabase subscriptions
- User authentication and profiles
- Moderation tools for admins
- Rich text editor for posts

### 📊 **Admin Dashboard**
- Provider management
- Content moderation
- Analytics and reporting
- User management

## 🛠️ Development Scripts

```bash
# Development
npm run dev:web          # Start Next.js dev server
npm run dev:api          # Start FastAPI dev server

# Building
npm run build:web        # Build production web app

# Testing
npm run test:web         # Run unit tests
npm run test:e2e         # Run end-to-end tests

# Linting
npm run lint             # ESLint + Prettier
```

## 🌐 Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_API_URL`

### Backend (Railway/Fly/Render)
1. Deploy FastAPI application
2. Set environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `DATABASE_URL`

### Database (Supabase)
1. Upload schema from `supabase/schema.sql`
2. Enable real-time for forum tables
3. Configure authentication providers

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradients (`from-blue-600 to-indigo-500`)
- **Secondary**: Red/Orange (`from-red-600 to-orange-500`)
- **Accent**: Green (`from-green-600 to-emerald-500`)
- **Background**: Dark slate (`slate-900` to `black`)

### Animation Principles
- **Smooth transitions** with easing curves
- **Staggered animations** for list items
- **3D transforms** for depth and interactivity
- **Micro-interactions** for user feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Framer Motion** for smooth animations
- **shadcn/ui** for beautiful UI components
- **Supabase** for backend infrastructure
- **TailwindCSS** for utility-first styling

---

**Built with ❤️ for the car rental community**

