import { db } from './firebase';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  deleteDoc,
  addDoc,
  Timestamp,
} from 'firebase/firestore';

// Types
export interface User {
  id: string;
  email: string;
  signupDate: Date;
  subscriptionStatus: 'trial' | 'active' | 'cancelled' | 'expired';
  name?: string;
  onboardingData?: any;
}

export interface Recipe {
  id: string;
  name: string;
  calories: number;
  cuisine: string;
  ingredients: string[];
  steps: string[];
  protein?: number;
  carbs?: number;
  fat?: number;
}

export interface MealPlan {
  id: string;
  userId: string;
  generatedDate: Date;
  plan: any; // JSON data
}

export interface DashboardStats {
  totalUsers: number;
  activeSubscribers: number;
  trialUsers: number;
  churnRate: number;
}

// Dashboard APIs
export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const usersRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersRef);
    
    let totalUsers = 0;
    let activeSubscribers = 0;
    let trialUsers = 0;
    
    usersSnapshot.forEach((doc) => {
      totalUsers++;
      const data = doc.data();
      if (data.subscriptionStatus === 'active') activeSubscribers++;
      if (data.subscriptionStatus === 'trial') trialUsers++;
    });
    
    // Mock churn rate calculation (would need historical data)
    const churnRate = 5.2;
    
    return {
      totalUsers,
      activeSubscribers,
      trialUsers,
      churnRate,
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    throw error;
  }
}

export async function getDailyActiveUsers(days: number = 30): Promise<{ date: string; users: number }[]> {
  // Mock data for daily active users
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      users: Math.floor(Math.random() * 100) + 50,
    });
  }
  
  return data;
}

// User APIs
export async function getUsers(searchQuery?: string): Promise<User[]> {
  try {
    const usersRef = collection(db, 'users');
    let q = query(usersRef, orderBy('signupDate', 'desc'));
    
    const snapshot = await getDocs(q);
    let users: User[] = [];
    
    snapshot.forEach((doc) => {
      const data = doc.data();
      users.push({
        id: doc.id,
        email: data.email,
        signupDate: data.signupDate?.toDate() || new Date(),
        subscriptionStatus: data.subscriptionStatus || 'trial',
        name: data.name,
        onboardingData: data.onboardingData,
      });
    });
    
    // Client-side search if query provided
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      users = users.filter(
        (user) =>
          user.email.toLowerCase().includes(lowerQuery) ||
          user.name?.toLowerCase().includes(lowerQuery)
      );
    }
    
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}

export async function getUserById(userId: string): Promise<User | null> {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) return null;
    
    const data = userDoc.data();
    return {
      id: userDoc.id,
      email: data.email,
      signupDate: data.signupDate?.toDate() || new Date(),
      subscriptionStatus: data.subscriptionStatus || 'trial',
      name: data.name,
      onboardingData: data.onboardingData,
    };
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// Recipe APIs
export async function getRecipes(): Promise<Recipe[]> {
  try {
    const recipesRef = collection(db, 'recipes');
    const snapshot = await getDocs(recipesRef);
    
    const recipes: Recipe[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      recipes.push({
        id: doc.id,
        name: data.name,
        calories: data.calories,
        cuisine: data.cuisine,
        ingredients: data.ingredients || [],
        steps: data.steps || [],
        protein: data.protein,
        carbs: data.carbs,
        fat: data.fat,
      });
    });
    
    return recipes;
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
}

export async function getRecipeById(recipeId: string): Promise<Recipe | null> {
  try {
    const recipeDoc = await getDoc(doc(db, 'recipes', recipeId));
    if (!recipeDoc.exists()) return null;
    
    const data = recipeDoc.data();
    return {
      id: recipeDoc.id,
      name: data.name,
      calories: data.calories,
      cuisine: data.cuisine,
      ingredients: data.ingredients || [],
      steps: data.steps || [],
      protein: data.protein,
      carbs: data.carbs,
      fat: data.fat,
    };
  } catch (error) {
    console.error('Error fetching recipe:', error);
    throw error;
  }
}

export async function updateRecipe(recipeId: string, data: Partial<Recipe>): Promise<void> {
  try {
    const recipeRef = doc(db, 'recipes', recipeId);
    await updateDoc(recipeRef, data as any);
  } catch (error) {
    console.error('Error updating recipe:', error);
    throw error;
  }
}

export async function deleteRecipe(recipeId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'recipes', recipeId));
  } catch (error) {
    console.error('Error deleting recipe:', error);
    throw error;
  }
}

export async function duplicateRecipe(recipeId: string): Promise<string> {
  try {
    const recipe = await getRecipeById(recipeId);
    if (!recipe) throw new Error('Recipe not found');
    
    const { id, ...recipeData } = recipe;
    const newRecipe = {
      ...recipeData,
      name: `${recipeData.name} (Copy)`,
    };
    
    const docRef = await addDoc(collection(db, 'recipes'), newRecipe);
    return docRef.id;
  } catch (error) {
    console.error('Error duplicating recipe:', error);
    throw error;
  }
}

// Meal Plan APIs
export async function getMealPlans(): Promise<MealPlan[]> {
  try {
    const plansRef = collection(db, 'mealPlans');
    const q = query(plansRef, orderBy('generatedDate', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    
    const plans: MealPlan[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      plans.push({
        id: doc.id,
        userId: data.userId,
        generatedDate: data.generatedDate?.toDate() || new Date(),
        plan: data.plan,
      });
    });
    
    return plans;
  } catch (error) {
    console.error('Error fetching meal plans:', error);
    throw error;
  }
}

export async function regenerateMealPlan(planId: string): Promise<void> {
  // This would call a Cloud Function to regenerate the meal plan
  try {
    const response = await fetch('/api/regenerate-plan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ planId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to regenerate meal plan');
    }
  } catch (error) {
    console.error('Error regenerating meal plan:', error);
    throw error;
  }
}

// Analytics APIs
export interface MRRData {
  month: string;
  mrr: number;
}

export interface ConversionData {
  stage: string;
  users: number;
}

export async function getMRRData(): Promise<MRRData[]> {
  // Mock MRR data (would calculate from subscription data)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  return months.map((month, index) => ({
    month,
    mrr: 5000 + index * 1200 + Math.random() * 500,
  }));
}

export async function getConversionFunnel(): Promise<ConversionData[]> {
  // Mock conversion funnel data
  return [
    { stage: 'Sign Ups', users: 1000 },
    { stage: 'Trial Started', users: 850 },
    { stage: 'Onboarding Complete', users: 650 },
    { stage: 'First Week Active', users: 520 },
    { stage: 'Converted to Paid', users: 280 },
  ];
}

export async function getChurnByMonth(): Promise<{ month: string; churn: number }[]> {
  // Mock churn data
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  return months.map((month) => ({
    month,
    churn: Math.random() * 10 + 2,
  }));
}

