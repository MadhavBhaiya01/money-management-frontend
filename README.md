# Money Manager

A responsive personal-finance web application for recording income and expenses, organizing them into categories, and understanding financial activity through a clear dashboard.

## Screenshot

![Money Manager dashboard preview](src/assets/landing.png)

![Money Manager dashboard preview](src/assets/signup-img.png)
![Money Manager dashboard preview](src/assets/login-img.png)

![Money Manager dashboard preview](src/assets/all-cotegory.png)

![Money Manager dashboard preview](src/assets/final-deshboard2.png)
![Money Manager dashboard preview](src/assets/add-income-page.png)
![Money Manager dashboard preview](src/assets/add-expense.png)

## Features

- Account registration and login, with optional profile-photo upload
- Dashboard with total balance, income, expense, recent transactions, and financial charts
- Create and delete income and expense entries
- Create and edit income or expense categories, including icons
- Search and filter transactions by type, date range, keyword, sort field, and sort direction
- Download income and expense records as Excel files
- Request income and expense reports by email
- Responsive navigation for desktop and mobile screens

## Tech Stack

- React 18
- Vite
- React Router
- Tailwind CSS
- Axios
- Recharts
- Lucide React icons
- React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18 or later
- A running Money Manager backend API (the frontend is configured for `http://localhost:8080/api/v1.0`)

### Installation

```bash
git clone <your-repository-url>
cd frontend
npm install
```

### Configure the API

Update `BASE_URL` in [src/util/apiEndpoints.js](src/util/apiEndpoints.js) if your backend runs at a different address.

The backend is expected to provide authentication, profile, category, income, expense, dashboard, filtering, report download, and email-report endpoints.

### Run the app

```bash
npm run dev
```

Vite will print the local URL in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Available Scripts

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Starts the development server.         |
| `npm run build`   | Creates an optimized production build. |
| `npm run preview` | Serves the production build locally.   |
| `npm run lint`    | Checks the codebase with ESLint.       |

## Project Structure

```text
src/
├── components/     # Shared UI, charts, forms, lists, and layout components
├── context/        # Application-wide user state
├── hooks/          # Reusable hooks
├── pages/          # Landing, authentication, dashboard, and feature pages
├── util/           # API client, endpoint definitions, validation, and helpers
└── assets/         # Images, logo, and navigation data
```

## Main Pages

| Route        | Purpose                                        |
| ------------ | ---------------------------------------------- |
| `/home`      | Public landing page                            |
| `/signup`    | Create an account                              |
| `/login`     | Sign in to an account                          |
| `/dashboard` | Financial summary, charts, and recent activity |
| `/income`    | Manage income entries and reports              |
| `/expense`   | Manage expense entries and reports             |
| `/category`  | Manage income and expense categories           |
| `/filter`    | Search, filter, and sort transactions          |

## Notes

- Authentication tokens are stored in browser local storage and are sent as Bearer tokens for protected API requests.
- Profile images are uploaded through Cloudinary; update the related configuration in `src/util/apiEndpoints.js` if you use a different Cloudinary account or provider.

## Notes

By Default Login :

Email : madhav12@gmail.com
Password : madhav@12
