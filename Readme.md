# Developer Portfolio (Full-Stack MERN)

A full-stack developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** on the frontend, and **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, and **Nodemailer** (with **SMTP2GO**) on the backend. It features a coupled-pendulum contact showcase, a validated contact form with phone number and budget fields, a testimonials API, and a non-repeating shuffle music player.

---

## Features

- **Coupled Pendulum Contact Showcase:** Interactive double-pendulum chain cards for contact details, location, availability, and one-click clipboard copy.
- **Validated Contact Form (`POST /api/contact`):** Validates required fields (`name`, `email`, `phone`, `service`, `idea`, plus conditional `budget` when inquiry type is not `Others`), sends formatted plain-text and HTML emails through **SMTP2GO** with `replyTo` set to the sender's address, and auto-dismisses the success notification after 4 seconds.
- **SMTP Verification Endpoint (`GET /test-mail`):** Checks transporter connectivity against the configured SMTP server.
- **Testimonials API (`/api/testimonials`):** Connects to MongoDB via Mongoose to serve and manage portfolio testimonials.
- **CORS Origin Restriction:** Restricts cross-origin access to `CLIENT_URL` (plus `http://localhost:5173` in non-production environments).
- **Non-Repeating Shuffle Music Player:** Plays tracks from `public/` with single click/tap play-pause, double click/tap shuffle, automatic next-track playback on completion, a shuffled queue to prevent repeats within a cycle, and hover/focus `ArrowUp`/`ArrowDown` volume control.

---

## Tech Stack

### Frontend
- **React** & **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **React Icons**

### Backend
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **Nodemailer** (**SMTP2GO**)
- **CORS** & **dotenv**

---

## Project Structure

```text
Portfolio-v2/
├── backend/
│   ├── routes/
│   │   ├── contact.js
│   │   └── testimonial.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── iwasneverthere.mp3
│   │   ├── escapism.mp3
│   │   ├── blue.mp3
│   │   ├── YAD.mp3
│   │   └── stars.mp3
│   ├── src/
│   │   ├── components/
│   │   │   ├── MusicPlayer.jsx
│   │   │   └── ParticlesBackground.jsx
│   │   ├── pages/
│   │   │   └── Contact.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)
Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
SMTP2GO_HOST=mail.smtp2go.com
SMTP2GO_PORT=587
SMTP2GO_USER=your_smtp2go_username
SMTP2GO_PASS=your_smtp2go_password
SENDER_EMAIL=verified_sender@yourdomain.com
MY_EMAIL=your_receiving_email@example.com
```

### Frontend (`frontend/.env`)
Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API=http://localhost:5000
```

---

## SMTP2GO Setup

1. Verify your `SENDER_EMAIL` address or sending domain in the **SMTP2GO** dashboard under **Sending -> Verified Senders** (or **Sender Domains**).
2. Create or copy your SMTP credentials under **Sending -> SMTP Users** and set `SMTP2GO_USER` and `SMTP2GO_PASS`.
3. Set `SMTP2GO_HOST=mail.smtp2go.com`, `SMTP2GO_PORT=587` (or `2525` if needed), `SENDER_EMAIL`, and `MY_EMAIL` in `backend/.env`.
4. Ensure `CLIENT_URL` in `backend/.env` matches your frontend origin without a trailing slash (e.g., `https://your-portfolio.vercel.app`).

---

## Local Development

### 1. Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
The server runs on `http://localhost:5000` by default. You can verify mail connectivity at `GET http://localhost:5000/test-mail`.

### 2. Start the Frontend App
```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/test-mail` | Verifies Nodemailer / SMTP connection and returns `"SMTP Working"` or a `500` error message. |
| `POST` | `/api/contact` | Validates contact form fields (`name`, `email`, `phone`, `service`, `idea`, optional `budget`) and emails the inquiry to `MY_EMAIL`. |
| `GET` / `POST` / ... | `/api/testimonials` | Routes handled by `routes/testimonial.js` backed by MongoDB. |

---

## Production Notes

- Keep `.env` files out of version control (already ignored via `.gitignore`, while `.env.example` files remain tracked).
- In production (`NODE_ENV=production`), set `CLIENT_URL` to your deployed frontend URL and `VITE_API` to your deployed backend URL.
- Check SMTP2GO activity logs if test emails fail to deliver, and verify that `SENDER_EMAIL` matches an authorized sender/domain.