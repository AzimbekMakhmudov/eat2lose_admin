# Eat2Lose Admin Dashboard

A comprehensive admin dashboard for managing the Eat2Lose weight-loss app content, built with Next.js 14, TypeScript, Firebase, and shadcn/ui.

## Features

### Authentication & Authorization
- Firebase Authentication for admin users
- Protected routes with AuthGuard
- Automatic redirect to login for unauthorized users

### Dashboard Sections

#### 1. Dashboard Overview
- Total users count
- Active subscribers count
- Trial users count
- Churn rate metric
- Daily active users chart (30-day trend)

#### 2. Users Management
- List all registered users
- Search by email or name
- Filter by subscription status (active, trial, cancelled, expired)
- View detailed user information
- Display onboarding data and plan preferences

#### 3. Meal Plans
- Browse all generated meal plans
- View plan JSON data in a formatted viewer
- Trigger re-generation of meal plans (Cloud Function integration)

#### 4. Recipes Database
- Browse all recipes with nutritional information
- Edit recipe fields (name, calories, cuisine, ingredients, steps, macros)
- Delete recipes
- Duplicate recipes
- Inline editing with dialog modal

#### 5. Analytics
- Monthly Recurring Revenue (MRR) chart
- Conversion funnel visualization (trials → paid)
- Churn rate by month

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Firebase project with:
  - Authentication enabled
  - Firestore database
  - Admin SDK credentials

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
# Firebase Client Config
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK (for server-side)
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk@your_project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Firebase Setup

#### Firestore Collections Structure

**users** collection:
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "signupDate": Timestamp,
  "subscriptionStatus": "active" | "trial" | "cancelled" | "expired",
  "onboardingData": {}
}
```

**recipes** collection:
```json
{
  "name": "Grilled Chicken Salad",
  "calories": 350,
  "cuisine": "Mediterranean",
  "ingredients": ["chicken breast", "lettuce", "..."],
  "steps": ["Step 1...", "Step 2..."],
  "protein": 35,
  "carbs": 20,
  "fat": 12
}
```

**mealPlans** collection:
```json
{
  "userId": "user_id",
  "generatedDate": Timestamp,
  "plan": {
    "monday": {...},
    "tuesday": {...}
  }
}
```

#### Authentication Setup

1. Enable Email/Password authentication in Firebase Console
2. Create admin user accounts in Firebase Authentication
3. Set up security rules to restrict access to admin users only

## Project Structure

```
/app
  /analytics          # Analytics page with charts
  /dashboard          # Dashboard overview
  /login              # Login page
  /plans              # Meal plans management
  /recipes            # Recipes CRUD
  /users              # Users list and detail pages
    /[id]             # Individual user detail page
  layout.tsx          # Root layout
  page.tsx            # Root redirect

/components
  /ui                 # shadcn/ui components
  AuthGuard.tsx       # Protected route wrapper
  Sidebar.tsx         # Navigation sidebar
  StatsCard.tsx       # Reusable stat card component
  Topbar.tsx          # Top navigation bar

/lib
  api.ts              # API functions for Firestore
  firebase-admin.ts   # Firebase Admin SDK config
  firebase.ts         # Firebase client SDK config
  utils.ts            # Utility functions
```

## UI Design

- **Color Scheme**: Clean, modern with #10B981 (green) accent
- **Background**: #F9FAFB soft neutral
- **Components**: Cards with soft shadows
- **Charts**: Smooth animations with Recharts
- **Loading States**: Skeleton loaders for better UX

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## API Integration

The `lib/api.ts` file contains all data fetching functions. Currently using Firestore client SDK, but can be easily adapted to use:
- Firebase Admin SDK (server-side)
- REST API endpoints
- GraphQL

## Security Considerations

1. Never commit `.env.local` or Firebase credentials
2. Use Firebase Admin SDK for server-side operations
3. Implement proper Firestore security rules
4. Restrict admin access to authorized users only
5. Use environment variables for all sensitive data

## Future Enhancements

- Role-based access control (super admin, editor, viewer)
- Bulk operations for recipes
- Advanced analytics filters
- Export data to CSV/Excel
- Push notifications management
- A/B testing dashboard
- User engagement metrics
- Recipe recommendation system

## License

Proprietary - Eat2Lose Internal Tool

## Support

For issues or questions, contact the development team.

