# RentFlow - Rent Management Dashboard

A modern, fully responsive rent management dashboard to manage properties, tenants, rent payments and expenses, with analytics and dark mode. Built with React, Redux Toolkit, Tailwind CSS and Nivo charts. It uses mock data, so no backend is needed.

**Live demo:** coming soon

![Dashboard (light mode)](docs/screenshots/dashboard-light.png)
![Dashboard (dark mode)](docs/screenshots/dashboard-dark.png)

| Tenants | Mobile |
| --- | --- |
| ![Tenants](docs/screenshots/tenants.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- **Dashboard:** summary cards (total properties, occupied vs vacant, monthly income, pending payments) and Nivo charts (monthly revenue line, occupancy donut, paid vs unpaid bar)
- **Tenants:** add, edit, delete. Search by name, phone or CNIC. Filter by property and rent range. Sort by name, rent or date added
- **Properties:** add, edit, delete. Search by address or type. Filter by status, type and rent range. Sort by rent or type
- **Payments:** monthly rent tracking, mark paid or unpaid, due dates, overdue and late status, payment history. Filter by status and month
- **Expenses:** add, edit, delete. Filter by category and month. Sort by amount or date. Total expenses and category insights
- **Reports and analytics:** profit (income minus expenses), revenue trend, top tenants, property performance
- **UI/UX:** sidebar and navbar layout, mobile drawer, sticky page header with action button, dark and light mode (saved in localStorage), loading skeletons, empty states, form validation

## Tech Stack

- [React](https://react.dev) with JavaScript (no TypeScript)
- [Vite](https://vite.dev) for the dev server and build
- [Redux Toolkit](https://redux-toolkit.js.org) and React Redux for global state
- [React Router](https://reactrouter.com) with lazy-loaded routes
- [Tailwind CSS](https://tailwindcss.com) v3 with PostCSS
- [Nivo](https://nivo.rocks) for charts
- [Lucide](https://lucide.dev) for icons

## Data Pipeline

Every table follows the same pipeline, implemented once in the `useDataTable` hook:

```
Raw Data -> Search -> Filter -> Sort -> Paginate (final slice)
```

The reusable `DataTable` component only renders the final slice. It supports sortable headers, page numbers, Previous and Next buttons, a page size selector (10 / 15 / 20), and a "Showing 1-10 of N entries" label.

## Getting Started

Requirements: Node.js 20.19+ or 22.12+

```bash
git clone https://github.com/hyousafdev/rent-management-dashboard.git
cd rent-management-dashboard
npm install
npm run dev
```

The app opens at http://localhost:3000

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```
src/
├── app/
│   ├── navigation.js          # Sidebar menu items
│   └── store.js               # Redux store and theme sync
├── components/
│   ├── common/                # DataTable, Modal, ConfirmDialog, FormField, StatCard,
│   │                          # ChartCard, PageHeader, PageSkeleton, TableControls
│   └── layout/                # AppLayout, Sidebar, Navbar
├── data/
│   └── mockData.js            # Dummy properties, tenants, payments and expenses
├── features/                  # One folder per module (slice, page, form, options)
│   ├── dashboard/
│   ├── expenses/
│   ├── payments/
│   ├── properties/
│   ├── reports/
│   ├── tenants/
│   └── ui/
├── hooks/
│   └── useDataTable.js        # Search -> Filter -> Sort -> Paginate
├── utils/
│   ├── format.js              # Currency, date and string helpers
│   └── nivoTheme.js           # Light and dark chart themes
├── App.jsx                    # Routes (lazy-loaded)
├── index.css                  # Tailwind layers and component classes
└── main.jsx                   # Entry point
```

## Notes

- All data is mock data managed by Redux. Changes (add, edit, delete, mark paid) are saved in the browser's localStorage, so they survive a page refresh. Use **Reset demo data** in the sidebar to go back to the original data.
- Data is stored per browser, so every visitor of the live demo has their own copy.
- Possible next steps: connect a real backend, add authentication.

## Author

Built by [@hyousafdev](https://github.com/hyousafdev)