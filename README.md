# PoseComm - Modern SaaS Commerce Platform

A production-ready SaaS commerce platform built with Next.js 14, TypeScript, Prisma, and Stripe.

## Features

- 🌍 **20 Languages** - Full internationalization support
- 🔐 **Authentication** - Secure login with NextAuth
- 💳 **Stripe Integration** - Subscription payments
- 👥 **Role-based Access** - USER and ADMIN roles
- 📊 **Admin Dashboard** - User and subscription management
- 🎨 **Modern UI** - Tailwind CSS with gradient designs
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast Performance** - Optimized with Next.js 14

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **i18n:** next-intl

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Copy `.env.example` to `.env` and update the values.

4. Initialize the database:

```bash
npx prisma db push
npm run db:seed
```

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Account

- **Email:** admin@posecomm.com
- **Password:** @Abc123456

## Project Structure

```
posecomm/
├── app/
│   ├── [locale]/         # Internationalized routes
│   ├── api/              # API routes
│   └── globals.css       # Global styles
├── components/           # React components
├── lib/                  # Utility functions
├── messages/             # Translation files
├── prisma/              # Database schema
└── public/              # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed the database

## Deployment to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## Environment Variables

Required environment variables:

- `DATABASE_URL` - Database connection string
- `NEXTAUTH_SECRET` - Random secret for NextAuth
- `NEXTAUTH_URL` - Your app URL
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe public key
- `STRIPE_SECRET_KEY` - Stripe secret key

## Support

For support, email support@posecomm.com

## License

All rights reserved © 2026 PoseComm
