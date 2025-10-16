# 📊 Dynamic Data Table Manager

A powerful and feature-rich data table manager built with **Next.js 14**, **Redux Toolkit**, **Material UI (MUI)**, and **TypeScript**. This project demonstrates advanced frontend development skills including state management, dynamic UI interactions, and real-world data handling.

## 🎯 Project Overview

This is a **Frontend Interview Task** implementation that showcases the ability to work with dynamic UIs, manage complex state, and implement real-world features like import/export, searching, sorting, and inline editing.

## ✨ Features

### Core Features

#### 1. **Table View**
- ✅ Display table with default columns: **Name**, **Email**, **Age**, **Role**
- ✅ **Sorting** on column headers (ASC/DESC toggle)
- ✅ **Global search** (searches all fields)
- ✅ **Client-side pagination** (10 rows per page, configurable)

#### 2. **Dynamic Columns**
- ✅ "Manage Columns" modal to:
  - Add new fields like **Department**, **Location**
  - Show/hide existing columns using checkboxes
  - Reflect changes dynamically in the table
- ✅ **Persist column visibility** in localStorage via Redux Persist

#### 3. **Import & Export**
- ✅ **Import CSV**:
  - Upload CSV and parse it using **PapaParse**
  - Show errors for invalid format
- ✅ **Export CSV**:
  - Export current table view to `.csv` file
  - Only include visible columns

### 🎁 Bonus Features

- ✅ **Inline row editing**:
  - Double-click to edit fields inline
  - Validate inputs (e.g., age must be a number)
  - "Save All" and "Cancel All" buttons
- ✅ **Row actions**: Edit, Delete (with confirmation)
- ✅ **Theme toggle** (Light/Dark mode using MUI theming)
- ✅ **Column reordering** via drag-and-drop
- ✅ **Fully responsive design**

## 🛠️ Tech Stack

- **React 18** / **Next.js 14** (App Router preferred)
- **Redux Toolkit** for state management
- **Material UI (v5+)** for components
- **TypeScript** for type safety
- **React Hook Form** for forms
- **PapaParse** for CSV parsing
- **FileSaver.js / Blob** for export
- **localStorage / Redux Persist** for preferences

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Clone or download the project**
   ```bash
   cd "g:\Code Playground\Internship Assigment 1"
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Usage Guide

### Basic Operations

1. **Search**: Use the search bar to filter rows across all fields
2. **Sort**: Click on any column header to sort (toggle ASC/DESC)
3. **Pagination**: Use the pagination controls at the bottom to navigate pages

### Managing Columns

1. Click the **column icon** (📋) in the toolbar
2. **Add new columns**: Enter column ID and label, then click the + button
3. **Show/Hide columns**: Check/uncheck columns in the list
4. **Reorder columns**: Drag and drop columns to change their order
5. Changes are saved automatically to localStorage

### Import/Export CSV

#### Import
1. Click the **upload icon** (📤) in the toolbar
2. Select a CSV file with columns: `name,email,age,role`
3. Additional columns will be imported automatically
4. Errors will be shown if the format is invalid

#### Export
1. Click the **download icon** (📥) in the toolbar
2. A CSV file will be downloaded with only visible columns

### Editing Rows

1. Click the **edit icon** (✏️) on any row
2. Modify the fields in the dialog
3. Click **Save** to update or **Cancel** to discard changes
4. Validation is applied (e.g., email format, age must be a number)

### Deleting Rows

1. Click the **delete icon** (🗑️) on any row
2. Confirm the deletion in the dialog
3. The row will be permanently removed

### Theme Toggle

- Click the **sun/moon icon** in the top-right corner to switch between light and dark modes
- Theme preference is saved to localStorage

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with providers
│   │   ├── page.tsx            # Home page
│   │   ├── providers.tsx       # Redux & Theme providers
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── DataTable.tsx       # Main table component
│   │   ├── EditRowDialog.tsx   # Edit row modal
│   │   ├── ColumnManagerDialog.tsx  # Column management modal
│   │   ├── ImportCSVDialog.tsx # CSV import modal
│   │   ├── DeleteConfirmDialog.tsx  # Delete confirmation
│   │   └── ThemeToggle.tsx     # Theme switcher
│   ├── store/
│   │   ├── store.ts            # Redux store configuration
│   │   ├── tableSlice.ts       # Table state slice
│   │   └── hooks.ts            # Typed Redux hooks
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   └── utils/
│       ├── csvUtils.ts         # CSV import/export utilities
│       └── tableUtils.ts       # Table filtering/sorting utilities
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 🧪 Testing the Application

### Test Scenarios

1. **Search Functionality**
   - Enter text in the search bar
   - Verify rows are filtered across all columns

2. **Sorting**
   - Click column headers
   - Verify ascending/descending order

3. **Pagination**
   - Change rows per page
   - Navigate between pages

4. **Add Column**
   - Open column manager
   - Add "Department" and "Location" columns
   - Verify they appear in the table

5. **CSV Import**
   - Create a test CSV file:
     ```csv
     name,email,age,role,department
     Test User,test@example.com,25,Tester,QA
     ```
   - Import and verify data appears

6. **CSV Export**
   - Hide some columns
   - Export CSV
   - Verify only visible columns are exported

7. **Edit Row**
   - Click edit on a row
   - Modify values
   - Save and verify changes persist

8. **Delete Row**
   - Click delete on a row
   - Confirm deletion
   - Verify row is removed

9. **Theme Toggle**
   - Switch between light and dark modes
   - Verify theme persists on page reload

## 🎨 Customization

### Modify Default Data
Edit `src/store/tableSlice.ts` and update the `initialRows` array.

### Add More Columns
In the column manager UI, add new columns dynamically, or edit `defaultColumns` in `tableSlice.ts`.

### Change Theme Colors
Modify the theme configuration in `src/app/providers.tsx`.

## 📝 Notes

- All data is stored in Redux and persisted to localStorage
- The application is fully client-side (no backend required)
- CSV files must have at least: `name`, `email`, `age`, `role` columns
- Age must be a valid positive number
- Email must be in valid format

## 🐛 Known Limitations

- No server-side pagination (all data is loaded client-side)
- No authentication/authorization
- No backend API integration (can be easily added)

## 🚀 Future Enhancements

- [ ] Add backend API integration
- [ ] Implement server-side pagination
- [ ] Add data visualization (charts/graphs)
- [ ] Export to Excel format
- [ ] Advanced filtering options
- [ ] Bulk operations (delete multiple rows)
- [ ] Undo/Redo functionality

## 📄 License

This project is created as an interview assignment and is free to use for educational purposes.

## 👨‍💻 Author

Created as a Frontend Interview Task demonstrating proficiency in:
- React/Next.js
- State Management (Redux Toolkit)
- Material UI
- TypeScript
- CSV handling
- Form validation
- Responsive design

---

**Happy Coding! 🚀**
