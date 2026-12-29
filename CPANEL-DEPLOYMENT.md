# cPanel deployment

## Frontend

1. Set `VITE_PROPERTY_API_BASE` to the final API URL before building. Example:
   `VITE_PROPERTY_API_BASE=https://api.your-domain.com/api/property-development`
2. Run `npm install` and `npm run build`.
3. Upload the contents of `dist/` to the cPanel domain's `public_html/` directory.
4. The included `.htaccess` keeps React Router routes working on refresh.

If the backend remains on Render, the existing Render API URL can be used instead.

## Backend

1. In cPanel, open **Setup Node.js App** and create a Node.js application for the `Server` directory.
2. Use the Node.js version supported by the hosting provider, set the application mode to `Production`, and use `src/server.js` as the startup file.
3. Run `npm install` in the application directory.
4. Add every variable from `Server/.env.example` in cPanel Environment Variables. Do not upload `.env` from a local computer.
5. Set `FRONTEND_ORIGINS` to the final frontend domain and use `COOKIE_SAMESITE=none` when frontend and API are on different domains.
6. Point the frontend `VITE_PROPERTY_API_BASE` to the API domain, then rebuild the frontend.

MongoDB Atlas must allow the cPanel server IP, and Brevo must have a valid API key plus a verified sender email.
