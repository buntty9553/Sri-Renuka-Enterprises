# Sri Renuka Enterprises - Biodegradable Areca Leaf Plates Website

A modern, fully animated, production-ready website for Sri Renuka Enterprises built with Next.js, Tailwind CSS, and Framer Motion.

## 🌟 Features

### Frontend
- ✨ **Fully Animated UI** - Smooth animations throughout using Framer Motion
- 📱 **Mobile-First Responsive Design** - Perfect on all devices
- 🎨 **Modern Design** - Glassmorphism effects with eco-friendly color scheme
- ⚡ **High Performance** - Optimized images and lazy loading
- 🔍 **SEO Optimized** - Meta tags, Open Graph, structured data
- 🌙 **Dark Mode Ready** - Easy to implement

### Pages
- 🏠 **Home** - Hero section with CTA, features, stats, testimonials
- ℹ️ **About** - Company story, mission, vision, founders, timeline
- 🛍️ **Products** - Filterable product grid with categories
- 📞 **Contact** - Contact form, map, enquiry management
- 🔐 **Admin Dashboard** - Manage enquiries and products

### Backend APIs
- 📧 Contact form with email automation
- 🔑 JWT-based admin authentication
- 📊 Enquiry management system
- 🛒 Product management API
- 💾 MongoDB integration

### Animations
- Hero section fade-in and slide-up
- Button hover animations (scale + color shift)
- Scroll-based animations
- Product card hover lift effects
- Page transitions
- Floating WhatsApp button with pulse
- Animated counters
- Lazy loading images with fade-in
- Navbar shrink on scroll
- Smooth scroll navigation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB database (local or cloud)
- Gmail account (for email sending)

### Installation

1. **Navigate to the project**
   ```bash
   cd "c:\sri renuka enterprices\sri-renuka-website"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env.local`
   - Update with your values:
   ```bash
   # MongoDB
   MONGODB_URI=your_mongodb_connection_string
   
   # Email (Gmail example)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-specific-password
   ADMIN_EMAIL=admin@srirenuka.com
   
   # Admin
   ADMIN_PASSWORD=change_this_password
   JWT_SECRET=your-super-secret-key
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

5. **Access admin dashboard**
   ```
   URL: http://localhost:3000/admin/login
   Email: admin@srirenuka.com
   Password: admin123 (or your configured password)
   ```

## 📁 Project Structure

```
sri-renuka-website/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   ├── products/
│   │   │   ├── admin/
│   │   │   └── auth/
│   │   ├── about/
│   │   ├── products/
│   │   ├── contact/
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   └── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppButton.tsx
│   │   ├── AnimatedHero.tsx
│   │   ├── AnimatedCard.tsx
│   │   ├── AnimatedCounter.tsx
│   │   └── AnimatedForm.tsx
│   ├── models/
│   │   └── index.ts
│   └── lib/
│       └── db.ts
├── public/
├── .env.example
├── .env.local (create from .env.example)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | Full-stack React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations |
| **MongoDB** | Database |
| **Mongoose** | MongoDB ODM |
| **Nodemailer** | Email service |
| **JWT** | Authentication |

## 📦 Deployment

### Deploy on Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Set Environment Variables in Vercel Dashboard**
   ```
   MONGODB_URI
   SMTP_HOST
   SMTP_PORT
   SMTP_USER
   SMTP_PASS
   JWT_SECRET
   ADMIN_PASSWORD
   ```

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `SMTP_HOST` | Email SMTP server | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `587` |
| `SMTP_USER` | Email sender | `your-email@gmail.com` |
| `SMTP_PASS` | Email app password | From Gmail settings |
| `JWT_SECRET` | Secret for JWT tokens | Random strong string |
| `ADMIN_PASSWORD` | Admin dashboard password | Strong password |

## 📧 Email Setup (Gmail)

1. Enable 2-Step Verification: [myaccount.google.com](https://myaccount.google.com)
2. Generate App Password:
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select Mail and Windows Computer
   - Copy 16-character password
   - Use as `SMTP_PASS`

## 🎨 Customization

### Change Business Info
- `src/components/Navbar.tsx` - Navigation links and contact
- `src/components/Footer.tsx` - Footer information
- `src/app/layout.tsx` - SEO meta data
- `.env.local` - Contact details

### Add Products
- Edit `src/app/products/page.tsx` products array
- Or use MongoDB via admin dashboard

### Modify Colors
Edit `tailwind.config.js` eco-friendly palette

## 🔐 Security

- ✅ Input validation (frontend + backend)
- ✅ JWT authentication for admin
- ✅ Environment variables for secrets
- ✅ Rate limiting ready
- ✅ HTTPS recommended for production

## 📊 Performance

- Lighthouse score target: 90+
- Image optimization enabled
- Lazy loading implemented
- Code splitting automatic
- CSS minification enabled

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Verify connection string and IP whitelist |
| Email not sending | Check SMTP credentials and Gmail app password |
| Admin login fails | Verify `.env.local` and restart dev server |
| Animations not showing | Clear cache, ensure `framer-motion` installed |

## 🤝 Support

**Sri Renuka Enterprises**
- 📞 Ch. Renuka Reddy: +91 9959196419
- 📞 KPK Prasad: +91 8247375165
- 📍 Hyderabad, Telangana, India

## 📄 License

Proprietary - Sri Renuka Enterprises

---

**Status**: ✅ Production Ready  
**Version**: 1.0.0  
**Last Updated**: May 2024
