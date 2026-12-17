# Bardiya Medical Store — Contact & Inquiry App

A web application with a React frontend and Node.js/Express backend that saves contact form submissions to MongoDB Atlas and sends email notifications via Resend.

## Tech Stack
- **Frontend:** React (deployed on Netlify)
- **Backend:** Node.js, Express, Mongoose (deployed on Render)
- **Database:** MongoDB Atlas
- **Email Notifications:** Resend

## Environment Variables (Backend)
Configure these in your deployment environment (e.g., Render):
- `MONGODB_URL` — MongoDB Atlas connection string
- `RESEND_API_KEY` — Resend API key
- `NOTIFY_EMAIL` — Recipient email address for form alerts
- `PORT` — Server port (optional, defaults to `5000`)
https://clinic-website123.netlify.app
