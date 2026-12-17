# CareerDex – Job Application Tracker

**Track applications. Stay organized. Get hired.**

CareerDex is a modern job application tracking platform designed to help job seekers organize, manage, and monitor their job search in one place.

Instead of maintaining spreadsheets or scattered notes, CareerDex provides a centralized dashboard to track applications, monitor progress, manage application statuses, and stay on top of every opportunity.

**Live At:** [https://careerdex.in](https://careerdex.in)

**GitHub Repository:** [https://github.com/nikhilkyumar/careerdex](https://github.com/nikhilkyumar/careerdex)

## Features

- **Authentication:** Secure email/password and Google authentication using Supabase Auth.
- **Application Management:** Add, edit, view, archive, and manage job applications.
- **Dashboard:** Get an overview of your job search with application statistics.
- **Status Tracking:** Monitor application progress with status updates and history.
- **Search & Filtering:** Quickly find applications using search and status filters.
- **Multiple Views:** Browse applications using card and table layouts.
- **User Preferences:** Customize application defaults and display preferences.
- **Secure Data:** PostgreSQL Row Level Security (RLS) ensures users can access only their own records.
- **Resume Management:** Private resume storage with Supabase Storage policies.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Backend & Authentication:** Supabase
- **Database:** PostgreSQL
- **Security:** PostgreSQL Row Level Security (RLS)
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase account
- A Google Cloud account (optional, for Google authentication)

### 1. Clone the repository

```bash
git clone https://github.com/nikhilkyumar/careerdex.git
cd careerdex
```

### 2. Set up Supabase

1. Create a new project in [Supabase](https://supabase.com/).
2. Apply the SQL migrations located in `supabase/migrations` in the correct order.
3. Alternatively, link your Supabase CLI and run:

```bash
supabase db push
```

The migrations configure the database schema, constraints, indexes, and Row Level Security policies.

### 3. Configure environment variables

Copy `.env.example` to `.env.local`.

```bash
cp .env.example .env.local
```

Configure the required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Add any optional contact details required by the Contact page.

For production, configure the site URL as:

```env
NEXT_PUBLIC_SITE_URL=https://careerdex.in
```

Never expose your Supabase service-role key in the frontend or commit secrets to GitHub.

### 4. Configure authentication

In Supabase, navigate to:

**Authentication → URL Configuration**

For local development:

- Site URL: `http://localhost:3000`
- Redirect URL: `http://localhost:3000/auth/callback`

For production:

- Site URL: `https://careerdex.in`
- Redirect URL: `https://careerdex.in/auth/callback`

### 5. Configure Google Authentication (Optional)

To enable Google sign-in:

1. Create a Web OAuth client in [Google Cloud Console](https://console.cloud.google.com/).
2. Register your Supabase callback URL in Google Cloud:

```text
https://<project-ref>.supabase.co/auth/v1/callback
```

3. Enable Google under Supabase Authentication Providers.
4. Add your Google OAuth Client ID and Client Secret to Supabase.

The Google Client Secret should remain in Supabase and must not be exposed in the application.

### 6. Install dependencies

```bash
npm install
```

### 7. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access CareerDex locally.

## Project Structure

```text
careerdex/
│
├── src/
│   ├── app/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── applications/
│   │   └── settings/
│   │
│   ├── components/
│   │   └── shared/
│   │
│   └── lib/
│       ├── supabase/
│       └── helpers/
│
├── supabase/
│   └── migrations/
│
├── public/
├── .env.example
├── package.json
└── README.md
```

*The structure above represents the main project organization; individual route and component filenames may vary.*

## Security

- Supabase Auth manages user authentication and sessions.
- PostgreSQL Row Level Security protects user-specific application records.
- Private resume storage is protected through Supabase Storage policies.
- The application uses the Supabase anon/publishable key with RLS.
- No service-role credentials are required in the client application.

## Deployment

CareerDex is deployed on Vercel and uses Supabase for authentication, database, and storage services.

**Production URL:** [https://careerdex.in](https://careerdex.in)

To deploy your own instance:

1. Import the repository into Vercel.
2. Configure the required environment variables.
3. Connect your Supabase project.
4. Configure authentication redirect URLs.
5. Deploy the application.

Persistent storage and authentication require a configured Supabase project. Hosting and database availability depend on the respective service plans.

## Future Improvements

- Application analytics and insights.
- Enhanced job search productivity tools.
- Improved application tracking and follow-up workflows.
- Additional dashboard customization.

## Contributing

Contributions, suggestions, and feedback are welcome!

Feel free to fork the repository, open an issue, or submit a pull request.

## License

This project is currently maintained as a personal project. Contact the repository owner for permissions regarding reuse or distribution.