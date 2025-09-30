# FinTrack Design Guidelines

## Design Approach
**Selected Approach:** Design System with Financial App Best Practices

Drawing inspiration from modern financial applications (Stripe, Mercury, Revolut, Wise) that prioritize clarity, trust, and efficient data presentation. The design emphasizes data density without overwhelming users, using clean layouts and purposeful color coding for financial status indicators.

**Core Principles:**
- Trust through clarity: Clean typography and generous whitespace around financial data
- Status at a glance: Color-coded indicators for financial health (green for positive, red for negative, orange for warnings)
- Efficient data scanning: Table-based layouts with clear hierarchy
- Action-oriented: Primary CTAs clearly differentiated from secondary actions

## Color Palette

**Light Mode:**
- Primary: 142 76% 36% (Financial green - trust and growth)
- Background: 0 0% 100% (Pure white)
- Surface: 210 20% 98% (Subtle gray for cards)
- Success: 142 76% 36% (Positive balance, savings)
- Warning: 38 92% 50% (Budget alerts, approaching limits)
- Danger: 0 84% 60% (Debts, overbudget)
- Info: 217 91% 60% (Informational states)
- Text Primary: 222 47% 11% (Dark blue-gray)
- Text Secondary: 215 16% 47% (Muted blue-gray)
- Border: 214 32% 91% (Light borders)

**Dark Mode:**
- Primary: 142 70% 45% (Lighter green for contrast)
- Background: 222 47% 11% (Deep blue-gray)
- Surface: 217 33% 17% (Elevated surface)
- Success: 142 70% 45%
- Warning: 38 92% 60%
- Danger: 0 90% 70%
- Info: 217 91% 70%
- Text Primary: 210 40% 98%
- Text Secondary: 215 20% 65%
- Border: 217 33% 24%

## Typography

**Font Families:**
- Primary: 'Inter' (high legibility for numbers and data)
- Monospace: 'JetBrains Mono' (for currency amounts and precise values)

**Scale:**
- Display (Dashboard title): text-4xl font-bold
- Heading 1 (Section titles): text-2xl font-semibold
- Heading 2 (Card titles): text-xl font-semibold
- Heading 3 (Subsections): text-lg font-medium
- Body: text-base font-normal
- Small (Labels, captions): text-sm font-medium
- Currency amounts: text-lg md:text-xl font-semibold font-mono

## Layout System

**Spacing Units:** Tailwind units of 3, 4, 6, 8, 12, 16 for consistent rhythm
- Card padding: p-6
- Section spacing: space-y-6
- Form field gaps: gap-4
- Dashboard grid gaps: gap-6
- Container max-width: max-w-7xl mx-auto px-4

**Grid System:**
- Dashboard overview cards: 4-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Main content area: 2-column layout (2/3 for main content, 1/3 for activity feed)
- Tables: Full-width responsive with horizontal scroll on mobile

## Component Library

**Dashboard Cards:**
- Rounded corners (rounded-xl)
- Subtle shadow (shadow-sm)
- Surface background with border
- Large numeric display with icon
- Trend indicator (up/down arrows with percentage)

**Data Tables:**
- Zebra striping for rows (alternate background)
- Hover state on rows
- Fixed header on scroll
- Right-aligned numeric columns
- Left-aligned text columns
- Action buttons (edit/delete) always visible, subtle until hover

**Forms:**
- Floating labels or top-aligned labels
- Input fields: rounded-lg border with focus ring
- Date pickers: Calendar dropdown with current selection highlight
- Category selector: Dropdown with icon indicators
- Payment method: Radio buttons or segmented control
- Character counter for description field (30 max)
- Primary button: Full-width on mobile, auto-width on desktop

**Budget Alert Cards:**
- Progress bars showing spend vs. limit
- Color-coded severity (green: safe, orange: warning 70-90%, red: critical 90%+)
- Toggle switches for enable/disable
- Category icon with background tint

**Status Indicators:**
- Debt status: Progress bars with remaining amount overlay
- Payment due dates: Color-coded badges (red: overdue, orange: due soon, gray: future)
- Expense categories: Icon + colored dot system

**Navigation:**
- Sidebar: Fixed left navigation with icon + text
- Active state: Background highlight + primary color accent
- Mobile: Bottom navigation bar or hamburger menu
- Quick action button: Floating action button (FAB) for "Add Expense"

**Charts:**
- Line chart for expense trends (Chart.js or Recharts)
- Bar chart for category breakdown
- Color scheme matches status colors
- Responsive with touch interactions on mobile
- Toggle controls: Week/Month/Year (segmented control)

## Interactions

**Animations:** Minimal and purposeful only
- Card hover: subtle lift (shadow increase)
- Button press: slight scale-down (0.98)
- Modal enter/exit: fade + slide (200ms)
- Data loading: skeleton screens matching layout

**Modal Patterns:**
- Form modals: Center-screen with backdrop blur
- Confirmation dialogs: Smaller, center-aligned
- Delete confirmations: Red accent with clear warning

## Images

No hero images needed. This is a utility dashboard focused on data presentation. Use:
- Category icons from Heroicons (consistent 24x24 size)
- Payment method icons (credit card, cash, bank transfer)
- Empty state illustrations for "No expenses yet" - simple line art style

**Icon Strategy:**
Use Heroicons throughout for consistency:
- Currency Dollar Circle (expenses)
- Banknotes (debts)
- Bell Alert (budget alerts)
- Calendar (dates)
- Tag (categories)
- Credit Card (payment methods)

## Accessibility

- WCAG AA contrast ratios throughout
- Focus indicators on all interactive elements (2px ring)
- Keyboard navigation for all functions
- Screen reader labels for icon-only buttons
- Error states with both color and icon indicators
- Form validation with inline error messages
- Dark mode with proper contrast maintained for all financial data