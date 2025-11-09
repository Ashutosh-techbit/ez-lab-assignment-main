# EZ Lab Assignment — React + Tailwind Contact Form Project

A modern, responsive React application built with Vite and Tailwind CSS featuring a contact form with validation, custom cursor, and professional UI components.

## ✨ Features

- **Responsive Navbar** — Mobile hamburger menu with smooth transitions
- **Hero Section** — Two-column layout with CTA button
- **Contact Form** — Full validation, API integration, loading states
- **Custom Cursor** — Interactive cursor (desktop only, >=768px)
- **Footer** — Clean footer with social placeholders

## 🚀 Quick Start

The project is already set up and running! The dev server is live at:
```
http://localhost:5173/
```

### To stop and restart:
```powershell
# Stop: Press Ctrl+C in the terminal
# Start again:
npm run dev
```

## 📦 Project Structure

```
ez-lab-assignment/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Responsive navigation
│   │   ├── Hero.jsx             # Hero section
│   │   ├── Contact.jsx          # Contact form with API
│   │   ├── Footer.jsx           # Footer component
│   │   ├── CustomCursor.jsx     # Custom cursor logic
│   │   └── CustomCursor.css     # Cursor styles
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind directives
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies
```

## 🛠️ Technology Stack

- **React 19** — UI library
- **Vite 7** — Build tool and dev server
- **Tailwind CSS 3.4** — Utility-first CSS framework
- **PostCSS & Autoprefixer** — CSS processing

## 📝 Contact Form API

The contact form submits to:
```
POST https://vernanbackend.ezlab.in/api/contact-us/
```

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "Hello!"
}
```

**Features:**
- Client-side validation (required fields, email format)
- Loading state during submission
- Success message on 200 response
- Error handling for network failures

## 🎨 Custom Cursor

- Only visible on screens >= 768px (desktop)
- Tracks mouse position with smooth animation
- Scales up when hovering over links and buttons
- Uses `requestAnimationFrame` for performance

## 🏗️ Build for Production

```powershell
npm run build
npm run preview
```

## 📄 License

This project was built for the EZ Lab assignment.

