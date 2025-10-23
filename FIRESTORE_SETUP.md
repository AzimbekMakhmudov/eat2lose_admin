# Firestore Database Setup Guide

This guide will help you set up your Firestore database structure for the Eat2Lose Admin Dashboard.

## 📊 Collections Structure

### 1. `users` Collection

**Purpose**: Store all registered users of the weight-loss app

**Document Structure**:
```javascript
{
  email: string,              // User's email address
  name: string,               // User's full name (optional)
  signupDate: Timestamp,      // When user registered
  subscriptionStatus: string, // "active" | "trial" | "cancelled" | "expired"
  onboardingData: object      // Custom onboarding information (optional)
}
```

**Example Document**:
```json
{
  "email": "john.doe@example.com",
  "name": "John Doe",
  "signupDate": "January 15, 2024 at 10:30:00 AM UTC",
  "subscriptionStatus": "active",
  "onboardingData": {
    "age": 35,
    "weight": 180,
    "targetWeight": 160,
    "height": 70,
    "dietaryRestrictions": ["gluten-free"],
    "activityLevel": "moderate"
  }
}
```

**How to Create**:
1. Go to Firebase Console → Firestore Database
2. Click "Start Collection"
3. Collection ID: `users`
4. Add your first document with auto-generated ID
5. Fill in the fields as shown above

---

### 2. `recipes` Collection

**Purpose**: Store all recipes available in the app

**Document Structure**:
```javascript
{
  name: string,           // Recipe name
  calories: number,       // Total calories
  cuisine: string,        // Cuisine type (e.g., "Italian", "Asian")
  ingredients: array,     // Array of ingredient strings
  steps: array,           // Array of instruction strings
  protein: number,        // Protein in grams (optional)
  carbs: number,          // Carbohydrates in grams (optional)
  fat: number            // Fat in grams (optional)
}
```

**Example Document**:
```json
{
  "name": "Grilled Chicken Salad",
  "calories": 350,
  "cuisine": "Mediterranean",
  "ingredients": [
    "200g chicken breast",
    "2 cups mixed greens",
    "1 tomato, diced",
    "1/4 cup cucumber, sliced",
    "2 tbsp olive oil",
    "1 tbsp balsamic vinegar"
  ],
  "steps": [
    "Season chicken breast with salt, pepper, and herbs",
    "Grill chicken for 6-7 minutes per side until cooked through",
    "Let chicken rest for 5 minutes, then slice",
    "Mix greens, tomato, and cucumber in a bowl",
    "Top with sliced chicken",
    "Drizzle with olive oil and balsamic vinegar"
  ],
  "protein": 35,
  "carbs": 20,
  "fat": 12
}
```

**Sample Recipes to Add**:

```json
// Recipe 2
{
  "name": "Salmon with Roasted Vegetables",
  "calories": 420,
  "cuisine": "American",
  "ingredients": [
    "150g salmon fillet",
    "1 cup broccoli florets",
    "1 cup bell peppers, sliced",
    "1 tbsp olive oil",
    "Lemon juice"
  ],
  "steps": [
    "Preheat oven to 400°F",
    "Arrange vegetables on baking sheet",
    "Place salmon on top",
    "Drizzle with olive oil and lemon juice",
    "Bake for 20 minutes"
  ],
  "protein": 32,
  "carbs": 25,
  "fat": 18
}

// Recipe 3
{
  "name": "Quinoa Buddha Bowl",
  "calories": 380,
  "cuisine": "Vegan",
  "ingredients": [
    "1 cup cooked quinoa",
    "1/2 cup chickpeas",
    "1 cup spinach",
    "1/4 avocado",
    "2 tbsp tahini dressing"
  ],
  "steps": [
    "Cook quinoa according to package instructions",
    "Roast chickpeas until crispy",
    "Arrange quinoa in a bowl",
    "Top with chickpeas, spinach, and avocado",
    "Drizzle with tahini dressing"
  ],
  "protein": 15,
  "carbs": 48,
  "fat": 14
}
```

---

### 3. `mealPlans` Collection

**Purpose**: Store generated meal plans for users

**Document Structure**:
```javascript
{
  userId: string,         // Reference to user ID
  generatedDate: Timestamp, // When plan was generated
  plan: object           // Meal plan data (custom structure)
}
```

**Example Document**:
```json
{
  "userId": "user_abc123",
  "generatedDate": "January 20, 2024 at 8:00:00 AM UTC",
  "plan": {
    "monday": {
      "breakfast": {
        "recipeId": "recipe_001",
        "recipeName": "Greek Yogurt with Berries",
        "calories": 250
      },
      "lunch": {
        "recipeId": "recipe_002",
        "recipeName": "Grilled Chicken Salad",
        "calories": 350
      },
      "dinner": {
        "recipeId": "recipe_003",
        "recipeName": "Salmon with Roasted Vegetables",
        "calories": 420
      },
      "snacks": [
        {
          "name": "Apple with Almond Butter",
          "calories": 150
        }
      ]
    },
    "tuesday": {
      "breakfast": {
        "recipeId": "recipe_004",
        "recipeName": "Oatmeal with Banana",
        "calories": 280
      },
      "lunch": {
        "recipeId": "recipe_005",
        "recipeName": "Quinoa Buddha Bowl",
        "calories": 380
      },
      "dinner": {
        "recipeId": "recipe_006",
        "recipeName": "Turkey Chili",
        "calories": 400
      }
    }
  }
}
```

---

## 🔒 Security Rules

Add these security rules in Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read all documents
    match /{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // More restrictive rules (recommended for production):
    // Users collection - admin only
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }
    
    // Recipes collection - admin only
    match /recipes/{recipeId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }
    
    // Meal plans - users can read their own, admins can read all
    match /mealPlans/{planId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.auth.token.admin == true);
      allow write: if request.auth.token.admin == true;
    }
  }
}
```

---

## 📝 Quick Setup Steps

### Option 1: Manual Setup (Firebase Console)

1. **Open Firebase Console** → Your Project → Firestore Database
2. **Create Collections** (click "Start Collection"):
   - `users`
   - `recipes`
   - `mealPlans`
3. **Add Sample Documents** using the examples above
4. **Set Security Rules** in the Rules tab

### Option 2: Import Sample Data (Recommended)

Create a script to populate sample data:

```javascript
// scripts/populateFirestore.js
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function populateSampleData() {
  // Add sample users
  await db.collection('users').add({
    email: 'user1@example.com',
    name: 'Alice Johnson',
    signupDate: admin.firestore.Timestamp.now(),
    subscriptionStatus: 'active',
  });

  await db.collection('users').add({
    email: 'user2@example.com',
    name: 'Bob Smith',
    signupDate: admin.firestore.Timestamp.now(),
    subscriptionStatus: 'trial',
  });

  // Add sample recipes
  await db.collection('recipes').add({
    name: 'Grilled Chicken Salad',
    calories: 350,
    cuisine: 'Mediterranean',
    ingredients: ['chicken breast', 'mixed greens', 'tomato'],
    steps: ['Grill chicken', 'Mix ingredients'],
    protein: 35,
    carbs: 20,
    fat: 12,
  });

  console.log('Sample data added successfully!');
}

populateSampleData();
```

Run with: `node scripts/populateFirestore.js`

---

## 🎯 Indexes (Optional but Recommended)

For better query performance, create these indexes:

1. **users collection**:
   - Field: `subscriptionStatus` (Ascending)
   - Field: `signupDate` (Descending)

2. **recipes collection**:
   - Field: `cuisine` (Ascending)
   - Field: `calories` (Ascending)

3. **mealPlans collection**:
   - Field: `userId` (Ascending)
   - Field: `generatedDate` (Descending)

Create indexes: Firestore Database → Indexes → Create Index

---

## ✅ Verification

After setup, verify your data:

1. Go to Firestore Database in Firebase Console
2. You should see three collections: `users`, `recipes`, `mealPlans`
3. Each should have at least one document
4. Run the admin dashboard and check if data loads correctly

---

## 🚨 Troubleshooting

**No data showing in dashboard?**
- Check Firestore security rules allow read access
- Verify collections are named exactly: `users`, `recipes`, `mealPlans`
- Check browser console for errors

**Permission denied errors?**
- Update security rules to allow authenticated reads
- Make sure you're logged in to the admin dashboard

**Data format errors?**
- Ensure Timestamp fields use Firebase Timestamp type
- Verify arrays are properly formatted (ingredients, steps)

---

**Next**: After setting up Firestore, return to `QUICK_START.md` to continue with the admin dashboard setup.

