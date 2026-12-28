# TalentHive · MERN job portal

Employers can publish and manage vacancies and review applications. Job seekers can browse active jobs, submit a cover letter and résumé, and withdraw their applications. Both roles register with an email address and password. The app uses persistent MongoDB data and contains no seeded jobs.

## Deployment

Import the repository root as one Vercel project. Use the Other preset and let vercel.json build the Vite frontend and route /api/v1 to Express. Configure these server-side environment variables before deploying.

| Variable | Purpose |
| --- | --- |
| DB_URL | MongoDB connection URI for a user with read/write access to the Job_Portal database |
| JWT_SECRET_KEY | A unique random signing key of at least 32 characters. Generate locally with `openssl rand -hex 32`. |

Keep credentials out of Git and client-side Vite variables. The database must accept connections from the hosting environment. Restrict network access wherever possible. Keep this project's database user separate from other apps.

The API stores PDF, PNG and JPEG résumés up to 3 MB inside the application record. Downloads require a signed-in applicant or the employer who owns the job. Public file URLs and Cloudinary credentials are not required. This schema is intended for a fresh database. Legacy Cloudinary records need a separate migration.

## Local development

1. Install Node.js 22 and run `npm install` at the repository root.
2. Create an untracked `backend/config/config.env` with the two variables above. Use a separate development database.
3. Run `npm run dev --workspace backend` and `npm run dev --workspace frontend` in separate terminals. Vite proxies API requests to port 4000.
4. Open http://localhost:5173. Run `npm run build` to build the React frontend.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request (`we will merge within 24 hour`)

## Please give a star to the repository if you like it.


