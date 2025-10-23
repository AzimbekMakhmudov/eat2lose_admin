# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Firebase

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Email/Password Authentication**
3. Create a **Firestore Database**
4. Get your Firebase config from Project Settings

### Step 3: Set Up Environment Variables

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Optional: For server-side operations
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk@your_project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Step 4: Create Admin User

In Firebase Console → Authentication:
1. Click "Add user"
2. Enter admin email and password
3. Use these credentials to log in

### Step 5: Add Sample Data (Optional)

Add sample documents to Firestore:

**Collection: `users`**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "signupDate": "2024-01-15",
  "subscriptionStatus": "active"
}
```

**Collection: `recipes`**
```json
{
  "name": "Grilled Chicken Salad",
  "calories": 350,
  "cuisine": "Mediterranean",
  "ingredients": ["chicken", "lettuce", "tomatoes"],
  "steps": ["Grill chicken", "Chop vegetables", "Mix together"],
  "protein": 35,
  "carbs": 20,
  "fat": 12
}
```

**Collection: `mealPlans`**
```json
{
  "userId": "user123",
  "generatedDate": "2024-01-20",
  "plan": {
    "monday": {
      "breakfast": "Oatmeal",
      "lunch": "Salad",
      "dinner": "Grilled chicken"
    }
  }
}
```

### Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and log in with your admin credentials!

## 📁 Project Structure

```
admin/
├── app/
│   ├── analytics/        # Analytics page
│   ├── api/             # API routes
│   ├── dashboard/       # Dashboard page
│   ├── login/           # Login page
│   ├── plans/           # Meal plans page
│   ├── recipes/         # Recipes management
│   ├── users/           # Users management
│   │   └── [id]/        # User detail page
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Root page (redirects)
│   └── globals.css      # Global styles
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── AuthGuard.tsx    # Auth protection
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── StatsCard.tsx    # Stats card component
│   └── Topbar.tsx       # Top navigation
├── lib/
│   ├── api.ts           # API functions
│   ├── firebase-admin.ts # Admin SDK
│   ├── firebase.ts      # Client SDK
│   └── utils.ts         # Utilities
├── .env.local           # Environment variables (create this)
├── package.json         # Dependencies
└── README.md            # Full documentation
```

## 🎨 Features Overview

### Dashboard
- **Total Users**: All registered users count
- **Active Subscribers**: Paying customers count
- **Trial Users**: Users in trial period
- **Churn Rate**: Monthly churn percentage
- **Daily Active Users Chart**: 30-day trend visualization

### Users Management
- Search users by email or name
- Filter by subscription status
- View detailed user profiles
- See onboarding data

### Meal Plans
- Browse all generated plans
- View plan JSON data
- Trigger regeneration

### Recipes
- Full CRUD operations
- Edit nutritional info
- Duplicate recipes
- Delete recipes

### Analytics
- MRR trend chart
- Conversion funnel
- Churn by month

## 🔒 Security Tips

1. **Never commit** `.env.local` or Firebase credentials
2. **Set up Firestore security rules**:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only authenticated users can read
    match /{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```
3. **Restrict admin access** to specific email domains or users

## 🛠️ Common Issues

### "Firebase not configured"
- Make sure `.env.local` exists with all required variables
- Restart the dev server after adding env variables

### "Authentication failed"
- Check that Email/Password auth is enabled in Firebase Console
- Verify admin user exists in Firebase Authentication

### "No data showing"
- Add sample data to Firestore collections
- Check Firestore security rules allow read access

## 📚 Next Steps

1. Customize the color scheme in `app/globals.css`
2. Add your logo to `components/Sidebar.tsx`
3. Implement real-time data sync with Firestore listeners
4. Add role-based access control
5. Set up production deployment on Vercel

## 🆘 Need Help?

- Check `README.md` for detailed documentation
- Review Firebase documentation: [firebase.google.com/docs](https://firebase.google.com/docs)
- Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)

## 🎉 You're All Set!

Your admin dashboard is ready to use. Happy managing! 🚀

