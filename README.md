# 💎 MLDiamonds — MLBB Top Up Frontend

React + Vite + Tailwind CSS frontend for MLBB Diamond Top Up website.

## 🚀 Quick Start

```bash
cd mlbb-frontend
npm install
npm run dev
```

Open: http://localhost:3000

## 📁 Project Structure

```
src/
├── context/
│   └── AuthContext.jsx      # User auth state (login/logout/token)
├── services/
│   └── api.js               # Axios API calls to backend
├── components/
│   ├── Navbar.jsx            # Top navigation bar
│   ├── PackageCard.jsx       # Diamond package card
│   ├── Toast.jsx             # Notification toasts
│   └── Spinner.jsx           # Loading spinner
├── pages/
│   ├── Home.jsx              # Landing page with packages
│   ├── Login.jsx             # Login form
│   ├── Register.jsx          # Register form
│   ├── Topup.jsx             # Top up order flow
│   ├── History.jsx           # Order history
│   ├── Profile.jsx           # User profile
│   └── Admin.jsx             # Admin dashboard
├── App.jsx                   # Router + layout
├── main.jsx                  # Entry point
└── index.css                 # Tailwind + custom styles
```

## 🎨 Design

- **Colors**: Dark navy `#0F172A`, Secondary `#1E293B`, Gold `#FACC15`, Blue `#3B82F6`
- **Font**: Inter (Google Fonts)
- **Fully responsive** — mobile + desktop

## 🔗 Backend Connection

Edit `vite.config.js` to point to your backend:
```js
proxy: {
  '/api': 'http://localhost:5000'
}
```

## 🎯 Pages

| Route | Page | Auth |
|-------|------|------|
| `/` | Home | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/topup` | Top Up | Public (login to order) |
| `/history` | Order History | User |
| `/profile` | Profile | User |
| `/admin` | Admin Dashboard | Admin only |

## 🧪 Demo Access

On the Login page, click:
- **User Demo** — logs in as regular user
- **Admin Demo** — logs in as admin (access `/admin`)

## 📦 Tech Stack

- React 18 + Vite 5
- React Router v6
- Tailwind CSS v3
- Axios
