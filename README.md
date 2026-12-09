# Crystal People Lite

**A Monthly Employee Performance Check-in & Insights Platform**

Crystal People Lite is a web-based employee performance management application designed to simplify monthly performance reviews, track employee progress, and generate AI-powered performance insights.

The platform provides separate dashboards for managers and employees, allowing managers to evaluate performance and employees to review their feedback and performance history.

## Features

### Manager Dashboard
- View and manage 20 employees.
- Track completed and pending monthly reviews.
- Evaluate employees on:
  - Output Quality
  - Attendance
  - Teamwork
- Add monthly performance feedback.
- Create and update monthly reviews.
- Generate AI-powered performance insights using Google Gemini.
- View employee performance trends and improvement suggestions.

### Employee Dashboard
- View personal performance scores.
- Track monthly performance history.
- Read manager feedback.
- Monitor performance progress over time.

### AI-Powered Insights
- Analyze recent employee performance reviews.
- Identify key strengths.
- Highlight areas for improvement.
- Generate actionable suggestions.
- Display performance insights in an easy-to-understand format.

### Additional Features
- Role-based login for managers and employees.
- Protected dashboard routes.
- Supabase database integration.
- Responsive user interface.
- Interactive UI with smooth transitions.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| React Router | Application routing |
| Supabase | Database and backend services |
| Google Gemini API | AI-powered performance analysis |
| JavaScript | Application logic |
| CSS3 | Styling and responsive design |
| React Icons | UI icons |
| Vercel | Deployment |

## Project Structure

```text
crystal-people-lite/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Chatbot.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── ManagerDashboard.jsx
│   │   └── EmployeeDashboard.jsx
│   │
│   ├── services/
│   │   ├── aiService.js
│   │   ├── chatService.js
│   │   └── supabase.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/piyushkumar2442/crystal-people-lite.git
```

### 2. Navigate to the Project

```bash
cd crystal-people-lite
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your Supabase project credentials.

### 5. Configure Supabase

Create a `reviews` table with the following fields:

| Column | Type |
|---|---|
| id | BIGINT (Primary Key) |
| employee_id | INTEGER |
| employee_name | TEXT |
| review_month | TEXT |
| output_quality | INTEGER |
| attendance | INTEGER |
| teamwork | INTEGER |
| comment | TEXT |
| created_at | TIMESTAMPTZ |

A unique constraint on `employee_id` and `review_month` ensures one review per employee per month.

### 6. Configure Gemini AI

- Create a Google Gemini API key.
- Store it securely as `GEMINI_API_KEY` in Supabase Edge Function secrets.
- Deploy the `hyper-action` Supabase Edge Function.
- Configure the function to handle performance insight requests.

Never expose your Gemini API key or Supabase service-role key in frontend code.

### 7. Run the Application

```bash
npm run dev
```

Open the local development URL shown in the terminal.

### 8. Create Production Build

```bash
npm run build
```

## Demo Login Credentials

**Manager Account**

- Email: `manager@gmail.com`
- Password: `manager123`

**Employee Account**

- Email: `employee@gmail.com`
- Password: `employee123`

These are demonstration credentials for the assignment prototype.

## Database Functionality

- Monthly employee reviews are stored in Supabase.
- Existing reviews are updated instead of creating duplicate records for the same employee and month.
- Employees can access their own review history.
- Managers can monitor completed and pending reviews.

## Deployment

The application is designed for deployment using Vercel.

1. Connect the GitHub repository to Vercel.
2. Select Vite as the framework preset.
3. Configure the required environment variables.
4. Use `npm run build` as the build command.
5. Set `dist` as the output directory.
6. Deploy the application.

## Security Note

This project uses demonstration login credentials and client-side role protection for assignment purposes. A production implementation should use secure authentication, server-side authorization, database access policies, and API rate limiting.

## Future Enhancements

- Advanced performance analytics.
- Automated monthly review reminders.
- Exportable performance reports.
- More detailed employee performance visualizations.
- Enhanced authentication and authorization.

## Author

**Piyush Kumar**

GitHub: [piyushkumar2442](https://github.com/piyushkumar2442)

---

**Crystal People Lite** — Simplifying employee performance tracking through meaningful feedback and AI-powered insights.
## Author

**Nikita Pandit**

GitHub: [Nikitapandit-241](https://github.com/Nikitapandit-241)
