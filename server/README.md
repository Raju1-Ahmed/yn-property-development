# YN Property Development integrated server

This server powers the `/project-enquiry` submission and `/admin` dashboard for the frontend in the parent directory.

## Local setup

1. Copy `.env.example` to `.env` and replace `<db_password>` with the MongoDB Atlas password.
2. Set the admin credentials and session secret.
3. Run `npm install` inside this folder.
4. Start the API with `npm run dev`.

The frontend uses `http://localhost:5000/api/property-development` by default when `VITE_PROPERTY_API_BASE` is set to that value.

## Main endpoints

- `POST /api/admin/login`
- `POST /api/property-development/enquiries`
- `GET /api/property-development/enquiries` (admin session required)
- `GET /api/property-development/enquiries/:id` (admin session required)
- `PATCH /api/property-development/enquiries/:id/status` (admin session required)
- `GET /api/property-development/enquiries/:id/files/:fileId` (admin session required)
