<div align="center">

# 🧠 Safe Epilepsy Guide
### الدليل الآمن لمرضى الصرع

**A full-stack Arabic medical guidance platform for epilepsy patients in Saudi Arabia**

> 🏥 **Real-world project** commissioned by the **Young Epilepsy Section — Saudi Arabia**,  
> an official member of the **International League Against Epilepsy (ILAE)**.  
> Built from scratch by **Danah Alshahrani** as the sole developer & digital content coordinator.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-safe--epilepsy--guide.netlify.app-6d4aad?style=for-the-badge&logo=netlify)](https://safe-epilepsy-guide.netlify.app)
[![Backend](https://img.shields.io/badge/Backend%20API-Render-4a2d80?style=for-the-badge&logo=render)](https://safe-epilepsy-backend.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-da6h-1e1630?style=for-the-badge&logo=github)](https://github.com/da6h/safe-epilepsy-guide)

</div>

---

## 📌 About

A fully responsive Arabic medical guidance website developed for the **Young Epilepsy Section — Saudi Arabia**, a member of the International League Against Epilepsy **(ILAE)**. The platform provides reliable, medically reviewed content covering epilepsy diagnosis, treatment options, daily life, women's health, and psychological support — built entirely from scratch and deployed as a production-ready web application.

> Developed and maintained by **Danah Alshahrani** — Software Engineering Student, University of Jeddah  
> Role: Full-Stack Developer & Digital Content Coordinator

---

## 🌐 Live

| | Link |
|---|---|
| 🖥️ **Frontend** | [safe-epilepsy-guide.netlify.app](https://safe-epilepsy-guide.netlify.app) |
| ⚙️ **Backend API** | [safe-epilepsy-backend.onrender.com](https://safe-epilepsy-backend.onrender.com) |

---

## ✨ Features

- 🎨 **Custom Design System** — Unified mauve/violet palette built entirely with CSS Variables, inspired by the association's brand identity. No UI frameworks used for design.
- 📱 **Fully Responsive** — Tested across 8 real screen sizes (320px → 1920px) using automated Playwright browser testing with 5 checks per page/device combination
- 📧 **Production Backend** — Node.js + Express REST API integrated with SendGrid for transactional email. Zero third-party data sharing — patient data goes directly to the team's inbox
- ♿ **Accessibility-first** — Semantic HTML5, ARIA labels, minimum 44px touch targets meeting Apple Human Interface Guidelines & Google Material Design standards
- 🔒 **Privacy-first Architecture** — Built for a sensitive medical context; no patient data is stored or passed through intermediaries
- 🚀 **CI/CD Pipeline** — Auto-deploy on every push via GitHub → Netlify (frontend) and GitHub → Render (backend)
- ✍️ **Bilingual Content** — All medical content written, structured, and coordinated in Arabic under specialist supervision

---

## 🗂️ Project Structure

```
safe-epilepsy-guide/
│
├── frontend/                  # Static website — 11 pages
│   ├── index.html             # Homepage with hero, stats, topics preview
│   ├── topics.html            # Topics overview
│   ├── epilepsy.html          # What is epilepsy? Types & diagnosis
│   ├── treatment.html         # Treatment options (medication, surgery, devices, keto)
│   ├── daily.html             # Daily life with epilepsy
│   ├── women.html             # Women & epilepsy (pregnancy, hormones)
│   ├── support.html           # Psychological & social support
│   ├── faq.html               # Frequently asked questions
│   ├── team.html              # Medical team & supervisors
│   ├── contact.html           # Contact form → backend API
│   └── style.css              # 700-line unified design system
│
└── backend/                   # Node.js REST API
    ├── server.js              # Express + SendGrid + CORS
    └── package.json
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Usage |
|-----------|-------|
| HTML5 / CSS3 | Structure & complete custom styling |
| CSS Custom Properties | Design tokens — colors, spacing, typography, shadows |
| Vanilla JavaScript (ES6+) | Form handling, scroll animations, Intersection Observer |
| Bootstrap 5 | Responsive grid & navbar collapse only |
| Font Awesome 6 | Icon system |
| Google Fonts — Cairo | Arabic-optimized typography |

### Backend
| Technology | Usage |
|-----------|-------|
| Node.js | Server runtime |
| Express.js | REST API & routing |
| @sendgrid/mail | Transactional email delivery |
| CORS | Cross-origin policy for frontend–backend communication |

### DevOps
| Tool | Usage |
|------|-------|
| Git & GitHub | Version control — Monorepo structure |
| Netlify | Frontend hosting with continuous deployment |
| Render | Backend hosting with continuous deployment |
| Playwright | Automated cross-device responsive testing |

---

## 🚀 Local Setup

### Backend
```bash
git clone https://github.com/da6h/safe-epilepsy-guide.git
cd safe-epilepsy-guide/backend
npm install
```

Create a `.env` file:
```env
SENDGRID_API_KEY=your_sendgrid_api_key
SENDER_EMAIL=your_verified_sender@example.com
RECEIVER_EMAIL=your_inbox@example.com
PORT=3000
```

```bash
node server.js
# Server running on port 3000
```

### Frontend
No build step required — open `frontend/index.html` directly or serve with any static file server.

---

## 📡 API

### `POST /contact`
Accepts patient form submissions and delivers a formatted HTML email via SendGrid.

**Request:**
```json
{
  "الاسم": "Patient Name",
  "البريد_الإلكتروني": "patient@example.com",
  "الرسالة": "Message content",
  "نوع_الرسالة": "سؤال طبي",
  "الصفة": "مريض"
}
```

**Response:**
```json
{ "success": true, "message": "تم الإرسال بنجاح" }
```

### `GET /`
Health check endpoint.
```json
{ "status": "ok", "service": "epilepsy-guide-backend" }
```

---

## 🧪 Automated Responsive Testing

Built a custom Playwright test suite that launches a real Chromium browser and runs **5 automated checks** across **5 pages × 8 device sizes = 40 test combinations**:

| Check | Description |
|-------|-------------|
| Horizontal overflow | `scrollWidth > clientWidth` detection |
| Viewport overflow | Elements exceeding screen boundaries |
| Font readability | Minimum 11px font size enforcement |
| Touch targets | Minimum 44px height (Apple/Google HIG) |
| Navigation integrity | Navbar height & overlap detection |

**Devices tested:**

| Category | Viewport |
|----------|----------|
| Desktop | 1920×1080 |
| Laptop | 1366×768, 1280×800 |
| iPad Pro | 1024×1366 |
| iPad | 768×1024 |
| iPhone 14 | 390×844 |
| Android | 360×800 |
| Small Mobile | 320×568 |

**Result: 0 issues across all 40 combinations** ✅

---

## 📄 License

Developed for the Young Epilepsy Section — Saudi Arabia (ILAE member).  
All medical content reviewed and approved by certified neurologists.

---

<div align="center">
  <sub>Built with ❤️ for epilepsy patients in Saudi Arabia — © 2026 جمعية شباب السعودية للصرع</sub>
</div>
