# 🎯 Feature Documentation

Complete overview of all features in the Eat2Lose Admin Dashboard.

---

## 🔐 Authentication & Security

### Login System
- **Location**: `/login`
- **Features**:
  - Email/password authentication via Firebase
  - Error handling with user-friendly messages
  - Loading states during authentication
  - Automatic redirect after successful login
  - Clean, centered login form with branding

### Protected Routes
- **Implementation**: `AuthGuard` component
- **Behavior**:
  - Checks authentication state on mount
  - Redirects to `/login` if not authenticated
  - Shows loading spinner during auth check
  - Wraps all dashboard routes

### Logout
- **Location**: Topbar → Avatar dropdown
- **Behavior**:
  - Signs out from Firebase
  - Redirects to login page
  - Clears authentication state

---

## 📊 Dashboard Overview

### Location: `/dashboard`

### Statistics Cards (4 cards)

#### 1. Total Users
- **Display**: Number with icon
- **Description**: "All registered users"
- **Icon**: Users icon

#### 2. Active Subscribers
- **Display**: Number with trend indicator
- **Description**: "Paying customers"
- **Trend**: +12.5% (green, positive)
- **Icon**: UserCheck icon

#### 3. Trial Users
- **Display**: Number
- **Description**: "Currently on trial"
- **Icon**: UserPlus icon

#### 4. Churn Rate
- **Display**: Percentage
- **Description**: "Last 30 days"
- **Trend**: -2.1% (red, negative)
- **Icon**: TrendingDown icon

### Daily Active Users Chart
- **Type**: Line chart
- **Time Period**: Last 30 days
- **Data Points**: ~30 points
- **Styling**: 
  - Green line (#10B981)
  - Smooth curves
  - Hover tooltips
  - Grid lines
- **Interactivity**: Hover to see exact values

---

## 👥 Users Management

### Location: `/users`

### User List Features

#### Search
- **Field**: Search input with icon
- **Searches**: Email and name fields
- **Behavior**: Real-time filtering as you type
- **Icon**: Magnifying glass

#### Filter
- **Type**: Dropdown select
- **Options**:
  - All Status
  - Active
  - Trial
  - Cancelled
  - Expired
- **Behavior**: Filters table immediately

#### User Table
- **Columns**:
  1. Email (primary, bold)
  2. Name (or dash if not provided)
  3. Signup Date (formatted)
  4. Status (colored badge)
  5. Actions (View button)

#### Status Badges
- **Active**: Green background, green text
- **Trial**: Blue background, blue text
- **Cancelled**: Red background, red text
- **Expired**: Gray background, gray text

#### Actions
- **View Button**: Navigates to user detail page
- **Icon**: Eye icon

### User Detail Page

### Location: `/users/[id]`

#### Layout
- **Back Button**: Returns to user list
- **Two-column grid**: Basic info + Onboarding data

#### Basic Information Card
- Email with icon
- Name with icon
- Signup date with icon
- Subscription status with colored badge

#### Onboarding Data Card
- JSON viewer with formatting
- Syntax highlighting
- Scrollable if large
- Shows "No data available" if empty

#### Plan Preferences Card
- Placeholder for future meal plan preferences
- Room for dietary restrictions, preferences, etc.

---

## 🍽️ Meal Plans

### Location: `/plans`

### Features

#### Plans Table
- **Columns**:
  1. Plan ID (monospace font)
  2. User ID (monospace font)
  3. Generated Date (formatted)
  4. Actions (View, Regenerate)

#### View Plan Dialog
- **Trigger**: View button
- **Content**: 
  - Plan ID in header
  - JSON viewer with formatting
  - Scrollable content
  - Syntax highlighting
- **Size**: Large modal (max-w-3xl)
- **Height**: Max 80vh with scroll

#### Regenerate Plan
- **Button**: "Regenerate" with refresh icon
- **Behavior**:
  - Shows loading spinner during regeneration
  - Calls API endpoint
  - Refreshes plan list on success
  - Shows error alert on failure
- **API**: `/api/regenerate-plan`

---

## 🥗 Recipes Management

### Location: `/recipes`

### Features

#### Recipes Table
- **Columns**:
  1. Name (primary, bold)
  2. Calories
  3. Cuisine
  4. Protein (grams)
  5. Carbs (grams)
  6. Fat (grams)
  7. Actions (Edit, Duplicate, Delete)

#### Edit Recipe
- **Trigger**: Edit icon button
- **Modal Fields**:
  1. Recipe Name (text input)
  2. Calories (number input)
  3. Cuisine (text input)
  4. Protein (number input, optional)
  5. Carbs (number input, optional)
  6. Fat (number input, optional)
  7. Ingredients (JSON array textarea)
  8. Steps (JSON array textarea)
- **Validation**: JSON syntax validation
- **Actions**: Save or Cancel

#### Duplicate Recipe
- **Trigger**: Copy icon button
- **Behavior**:
  - Creates new recipe with same data
  - Adds "(Copy)" to the name
  - Refreshes table
  - Shows success/error message

#### Delete Recipe
- **Trigger**: Trash icon button (red)
- **Confirmation**: Browser confirm dialog
- **Behavior**:
  - Deletes from Firestore
  - Refreshes table
  - Shows error if fails

---

## 📈 Analytics

### Location: `/analytics`

### Monthly Recurring Revenue (MRR)

#### Chart Type: Line Chart
- **Time Period**: Last 6 months
- **Y-Axis**: Dollar amounts (formatted as $Xk)
- **X-Axis**: Month names (Jan, Feb, etc.)
- **Line Color**: Green (#10B981)
- **Features**:
  - Hover tooltips with exact values
  - Smooth curve
  - Large dots at data points
  - Grid lines for reference
- **Height**: 320px (h-80)

### Conversion Funnel

#### Chart Type: Bar Chart
- **Stages** (5 stages):
  1. Sign Ups
  2. Trial Started
  3. Onboarding Complete
  4. First Week Active
  5. Converted to Paid
- **Colors**: Different color for each stage
- **Features**:
  - Hover tooltips
  - Rounded top corners
  - Vertical bars
- **Below Chart**: 
  - Color legend
  - Stage names
  - User counts
  - Conversion percentages (stage to stage)

### Churn Rate by Month

#### Chart Type: Line Chart
- **Time Period**: Last 6 months
- **Y-Axis**: Percentage (0-10%)
- **X-Axis**: Month names
- **Line Color**: Red (#EF4444) - negative metric
- **Features**:
  - Hover tooltips showing exact percentage
  - Smooth curve
  - Grid lines
  - Large dots at data points

---

## 🧭 Navigation

### Sidebar
- **Position**: Fixed left
- **Width**: 256px (w-64)
- **Sections**:
  1. Branding header (Eat2Lose Admin)
  2. Navigation links

#### Navigation Items
1. **Dashboard**
   - Icon: LayoutDashboard
   - Link: `/dashboard`
   
2. **Users**
   - Icon: Users
   - Link: `/users`
   
3. **Plans**
   - Icon: FileText
   - Link: `/plans`
   
4. **Recipes**
   - Icon: UtensilsCrossed
   - Link: `/recipes`
   
5. **Analytics**
   - Icon: BarChart3
   - Link: `/analytics`

#### Active States
- **Active**: Green background (#10B981), white text
- **Inactive**: Gray text, hover shows gray background
- **Icons**: Always visible, 20px size

### Topbar
- **Position**: Fixed top (below sidebar)
- **Height**: 64px (h-16)
- **Left Section**: Page title
- **Right Section**: Avatar dropdown

#### Avatar Dropdown
- **Trigger**: Click avatar
- **Menu Items**:
  1. Admin info (email shown)
  2. Profile (placeholder)
  3. Separator
  4. Logout (red, with icon)

---

## 🎨 UI Components Used

### shadcn/ui Components
- ✅ Button (multiple variants)
- ✅ Card (with header, content, footer)
- ✅ Input (text, number, search)
- ✅ Label (form labels)
- ✅ Dialog (modals)
- ✅ Table (data tables)
- ✅ Avatar (user profile)
- ✅ Dropdown Menu (navigation)
- ✅ Select (filters)
- ✅ Tabs (future use)
- ✅ Skeleton (loading states)

### Custom Components
- ✅ Sidebar (navigation)
- ✅ Topbar (header)
- ✅ StatsCard (metrics display)
- ✅ AuthGuard (route protection)

### Chart Components (Recharts)
- ✅ LineChart (trends)
- ✅ BarChart (comparisons)
- ✅ CartesianGrid (background)
- ✅ XAxis, YAxis (labels)
- ✅ Tooltip (interactivity)
- ✅ ResponsiveContainer (responsive)

---

## 🎯 Key Interactions

### Loading States
- **Dashboard**: Skeleton cards while fetching stats
- **Users**: Skeleton rows while loading users
- **Plans**: Skeleton rows while loading plans
- **Recipes**: Skeleton rows while loading recipes
- **Analytics**: Skeleton charts while loading data

### Error Handling
- **Login**: Shows error message for invalid credentials
- **API Errors**: Console logging + user-friendly alerts
- **Delete Confirmation**: Browser confirm before destructive actions
- **Form Validation**: JSON syntax validation in recipe editor

### Responsive Design
- **Mobile**: Sidebar collapses (future enhancement)
- **Tablet**: Full layout with adjusted spacing
- **Desktop**: Optimal layout with sidebar + content

---

## 🔄 Data Flow

### Data Sources
- **Primary**: Firestore (client SDK)
- **Authentication**: Firebase Auth
- **Future**: Could use Admin SDK for server-side operations

### API Functions (`lib/api.ts`)
- `getDashboardStats()` → Dashboard metrics
- `getDailyActiveUsers()` → Chart data
- `getUsers()` → User list
- `getUserById()` → User details
- `getRecipes()` → Recipe list
- `updateRecipe()` → Edit recipe
- `deleteRecipe()` → Remove recipe
- `duplicateRecipe()` → Copy recipe
- `getMealPlans()` → Plans list
- `regenerateMealPlan()` → Trigger regeneration
- `getMRRData()` → Revenue chart
- `getConversionFunnel()` → Funnel data
- `getChurnByMonth()` → Churn chart

### Real-time Updates
- Currently: Fetch on mount
- Future Enhancement: Firestore listeners for live updates

---

## 🎨 Design Tokens

### Colors
```css
Primary: #10B981 (Green)
Background: #F9FAFB (Light Gray)
Card: #FFFFFF (White)
Text: #111827 (Dark Gray)
Muted Text: #6B7280 (Gray)
Border: #E5E7EB (Light Border)

Status Colors:
- Active: #10B981 (Green)
- Trial: #3B82F6 (Blue)
- Cancelled: #EF4444 (Red)
- Expired: #9CA3AF (Gray)
```

### Spacing
- Card Padding: 24px (p-6)
- Section Spacing: 24px (space-y-6)
- Component Gaps: 16px (gap-4)

### Typography
- H1: 30px, bold (text-3xl)
- H2: 20px, semibold (text-xl)
- Body: 14px, regular (text-sm)
- Small: 12px (text-xs)

### Borders & Shadows
- Card Shadow: shadow-sm
- Border Radius: 8px (rounded-lg)
- Border Width: 1px
- Border Color: #E5E7EB

---

## 📱 Responsive Breakpoints

```css
sm: 640px   (Mobile landscape)
md: 768px   (Tablet)
lg: 1024px  (Desktop)
xl: 1280px  (Large desktop)
2xl: 1536px (Extra large)
```

### Current Implementation
- Grid layouts adapt from 1 to 4 columns
- Cards stack on mobile
- Tables scroll horizontally if needed
- Sidebar fixed on desktop (future: collapsible on mobile)

---

## 🚀 Performance Features

### Optimization
- Server-side rendering (Next.js)
- Automatic code splitting
- Image optimization (Next.js Image)
- Font optimization (next/font)

### Loading States
- Skeleton screens (better UX than spinners)
- Smooth transitions
- Lazy loading for images

### Caching
- React state management
- Future: SWR or React Query for better caching

---

**All features are fully implemented and ready to use!** 🎉

