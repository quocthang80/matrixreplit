# Design Guidelines: Ứng Dụng Tạo Ma Trận Đề Kiểm Tra

## Design Approach
**Selected Approach:** Design System (Material Design-inspired)
**Justification:** This is a productivity tool for educators requiring clarity, efficient data entry, and complex matrix visualization. The design prioritizes usability and information hierarchy over visual flair.

**Key Design Principles:**
- **Clarity First:** Educational data must be immediately scannable
- **Efficient Workflows:** Minimize clicks for common tasks
- **Visual Hierarchy:** Clear distinction between sections, actions, and data
- **Data Density:** Comfortable information display without overwhelming users

---

## Typography

**Font Families:**
- Primary: Inter (via Google Fonts CDN) - Clean, readable for UI and data
- Monospace: JetBrains Mono - For numerical data and matrix cells

**Hierarchy:**
- **H1 (Page Title):** text-3xl (30px), font-bold, primary color accent
- **H2 (Section Headers):** text-xl (20px), font-bold, with icons
- **H3 (Modal Titles):** text-lg (18px), font-semibold
- **Body Text:** text-base (16px), font-normal
- **Labels:** text-sm (14px), font-medium
- **Helper Text:** text-xs (12px), font-normal, muted color
- **Data/Numbers:** text-base, font-mono for matrix cells and statistics

---

## Layout System

**Spacing Primitives:**
- **Core Units:** 2, 4, 6, 8 (p-2, p-4, m-6, gap-8)
- **Section Padding:** py-6 px-4 for cards, py-8 px-4 for main container
- **Component Gaps:** gap-4 for button groups, gap-2 for chips/badges
- **Grid Gaps:** gap-2 for matrix cells, gap-4 for form fields

**Container Structure:**
- **Main Container:** max-w-7xl mx-auto px-4
- **Card Components:** Full-width with rounded-lg shadow-lg
- **Modal Windows:** max-w-lg for forms, max-w-4xl for matrix previews
- **Matrix Grid:** Responsive with overflow-x-auto for horizontal scrolling

---

## Component Library

### Navigation & Header
- **App Header:** Fixed top bar with title, subtitle, and utility icons (dark mode toggle, user menu)
- **Icon + Text Pattern:** Primary icon (fa-th-large) + bold title
- **Subtitle:** Muted text explaining app purpose

### Buttons & Actions
**Button Styles:**
- **Primary (Purple #5D5CDE):** Main actions (Lưu, Tạo Đề Thi)
- **Secondary (Green):** AI generation actions
- **Outline (Gray border):** Secondary actions (Xuất, Nhập)
- **Danger (Red):** Destructive actions (Xóa)
- **All buttons:** px-4 py-2, rounded-lg, shadow-md, icon + text

**Button Groups:**
- Horizontal flex layout with gap-4
- Responsive wrap on mobile
- Consistent icon placement (left of text)

### Cards & Sections
**Section Cards:**
- Background: white/dark-bg-800
- Border: subtle 1px border or shadow-lg
- Padding: p-6
- Spacing between cards: mb-8
- Section icon + header combination

### Matrix Components
**Matrix Grid:**
- **Grid Layout:** CSS Grid with dynamic columns based on topics
- **Cell Design:** 
  - Border: 2px, default gray, hover primary color
  - Padding: p-4
  - Background states: empty (transparent), filled (blue tint)
  - Typography: Center-aligned, bold numbers for counts
  - Transition: all 0.2s ease for hover effects

**Cell States:**
- **Empty:** Light border, hover shows primary border
- **Partially Filled:** Light blue background, blue border
- **Complete:** Darker blue background, prominent border
- **Selected:** Primary color border with glow effect

### Data Tables
**Summary Table:**
- **Header Row:** Gray background (bg-gray-50/dark-bg-700)
- **Borders:** Full border-collapse with consistent 1px borders
- **Columns:** Left-aligned text for topics, center-aligned for numbers
- **Typography:** Bold headers, regular body, mono for numbers
- **Percentage Labels:** Small muted text below headers
- **Responsive:** Horizontal scroll on mobile with sticky first column

### Forms & Inputs
**Input Fields:**
- Border: 1px solid gray, rounded-md
- Padding: px-3 py-2
- Focus: 2px ring in primary color
- Label: Block, text-sm font-medium, mb-2
- Icons: Prefix icons for context (fa-list, fa-edit)

**Number Inputs:**
- Min/max constraints displayed
- Increment/decrement buttons visible
- Large touch targets for mobile

### Modals
**Modal Structure:**
- Overlay: Black bg-opacity-50 with backdrop-blur
- Container: max-w-md for simple forms, max-w-lg for detailed forms
- Header: Title + close button (flex justify-between)
- Body: Scrollable with custom scrollbar styling
- Footer: Action buttons aligned right with gap-2

**Modal Types:**
- **Simple Form:** Topic name, single input
- **Detailed Form:** Matrix cell details with multiple inputs + live calculation
- **List View:** Firebase cloud storage browser with scrollable list

### Badges & Chips
**Topic Chips:**
- Rounded-full design
- px-4 py-2 spacing
- Background: primary color with opacity
- Close button: Inline circle with × icon
- Horizontal layout with gap-2 wrapping

### Status & Feedback
**Loading States:**
- Spinner icon (fa-spin) with text
- Disabled button states with opacity-50

**Success/Error Messages:**
- Toast notifications (top-right)
- Colored backgrounds (green/red) with white text
- Auto-dismiss after 3 seconds

**Calculation Display:**
- Info box with blue background (bg-blue-50/dark-blue-900)
- Bold labels with inline values
- Icon indicators (fa-calculator)

---

## Dark Mode Implementation
- Use Tailwind's class-based dark mode
- Toggle button in header (sun/moon icons)
- Color adjustments:
  - Backgrounds: white → gray-800
  - Text: gray-900 → gray-100
  - Borders: gray-300 → gray-600
  - Cards: maintain shadow-lg in both modes

---

## Responsive Behavior
**Breakpoints:**
- **Mobile (< 768px):** Single column, full-width buttons, horizontal scroll for matrix/tables
- **Tablet (768px - 1024px):** Two-column button groups, comfortable spacing
- **Desktop (> 1024px):** Multi-column layouts, max-w-7xl container

**Matrix Responsiveness:**
- Horizontal scroll wrapper on mobile
- Sticky column headers for large matrices
- Touch-friendly cell sizes (min 60px × 60px)

---

## Icons
**Library:** Font Awesome 6 (via CDN)
**Usage Pattern:** Icon + text for all buttons and section headers
**Key Icons:**
- fa-th-large (app logo)
- fa-plus (add)
- fa-cog (settings)
- fa-magic (AI generation)
- fa-download/upload (export/import)
- fa-cloud-upload-alt/download-alt (Firebase)
- fa-trash (delete)
- fa-list, fa-check-square, fa-edit (question types)

---

## Images
**No hero images required** - This is a productivity application focused on data and functionality rather than visual storytelling. Any imagery would be icon-based or illustrative diagrams within the UI itself.