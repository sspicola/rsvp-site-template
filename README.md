# Event RSVP Site Template

A beautiful, customizable RSVP website template built for Azure Static Web Apps. Perfect for weddings, birthdays, anniversaries, conferences, or any event where you need to collect RSVPs online.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Azure](https://img.shields.io/badge/azure-static%20web%20apps-blue)
![Node](https://img.shields.io/badge/node-18+-green)

## ✨ Features

- **🎨 Fully Customizable Design** - Easy-to-edit CSS variables for colors, fonts, and styling
- **📱 Mobile Responsive** - Beautiful on all devices from phones to desktops
- **🔐 Secure Admin Dashboard** - Azure AD authentication with email-based authorization
- **☁️ Serverless Architecture** - No servers to manage, scales automatically
- **💾 Azure Table Storage** - Reliable, scalable database for RSVPs
- **📊 CSV Export** - Download all RSVP data for spreadsheet analysis
- **🎯 Optional Form Fields** - Meal preferences, dietary restrictions, plus-ones, and more
- **📝 Optional Event Sections** - Accommodations, schedule, dress code, parking, FAQ, and registry
- **🚀 Automatic Deployment** - GitHub Actions CI/CD pipeline included
- **🆓 Free Hosting** - Azure Static Web Apps free tier supports up to 100GB bandwidth/month

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Customization Guide](#-customization-guide)
- [Deployment](#-deployment)
- [Admin Dashboard](#-admin-dashboard)
- [Local Development](#-local-development)

## 🚀 Quick Start

### Prerequisites

- [Azure Account](https://azure.microsoft.com/free/) (free tier works great)
- [GitHub Account](https://github.com/)
- [Node.js 18+](https://nodejs.org/) (for local development only)

### Deploy to Azure (5 minutes)

1. **Fork this repository** to your GitHub account

2. **Create Azure Storage Account**
   - In [Azure Portal](https://portal.azure.com), click "Create a resource"
   - Search for "Storage Account" and click "Create"
   - Fill in:
     - Resource Group: Create new or use existing
     - Storage account name: Choose a unique name (e.g., `myeventrsvpstorage`)
     - Region: Choose same region as your Static Web App
     - Performance: Standard
     - Redundancy: LRS (Locally-redundant storage)
   - Click "Review + Create" → "Create"
   - Once created, go to the Storage Account
   - Click "Access keys" in the left sidebar
   - Copy the "Connection string" for key1 (you'll need this in step 4)

3. **Create Azure Static Web App**
   - Go to [Azure Portal](https://portal.azure.com)
   - Click "Create a resource" → Search for "Static Web App"
   - Fill in:
     - Resource Group: Use the same one from step 2
     - Name: Your event name
     - Plan: Free
     - Region: Choose closest to your guests
     - Source: GitHub
     - Repository: Select your forked repo
     - Branch: `main`
     - Build Presets: Custom
     - App location: `/`
     - Api location: `api`
     - Output location: `.`
   - Click "Review + Create" → "Create"

4. **Configure Environment Variables**
   - In Azure Portal, go to your Static Web App
   - Click "Settings" → "Environment Variables"
   - Add the following variables:
     - `ADMIN_EMAILS` = `your-email@example.com` (the email you'll use to sign in)
     - `TABLE_STORAGE_CONNECTION` = Paste the connection string you copied from step 2
   - Click "Save"

5. **Customize your site** (see Customization Guide below)

6. **Push changes** - GitHub Actions will automatically deploy!

## 🎨 Customization Guide

### 1. Basic Event Details

Edit `index.html` and look for `<!-- TODO: ... -->` comments:

```html
<!-- Update event name, subtitle, invitation message -->
<h1 class="hero-title">Your Event Name</h1>
<h2 class="hero-subtitle">Event Subtitle</h2>

<!-- Update date, time, location -->
<div class="detail-value">Month Day, Year</div>
<div class="detail-value">Venue Name</div>

<!-- Update RSVP deadline -->
<p class="rsvp-deadline">Please RSVP by [Date]...</p>
```

Also update `admin.html` line 10 and line 375 with your event name.

### 2. Customize Visual Theme

Edit `styles.css` (lines 1-34) to change colors and fonts:

```css
:root {
    --color-primary: #2c3e50;        /* Main accent color */
    --color-accent: #3498db;         /* Button color */
    --color-bg-main: #ffffff;        /* Background */
    --font-main: -apple-system, ...; /* Main font */
    --font-heading: 'Georgia', ...;  /* Heading font */
}
```

### 3. Enable Optional Features

#### Optional Form Fields

In `index.html` (around line 120), uncomment any fields you need:
- Meal preferences
- Dietary restrictions
- Plus-one name
- Song requests
- Additional messages

**⚠️ Important:** If you add custom fields, update `api/rsvp/index.js` to save them.

#### Optional Event Sections

In `index.html` (around line 70), uncomment sections you want:
- Accommodations
- Event Schedule
- Dress Code
- Parking & Transportation
- Gift Registry
- FAQ

### 4. Customize Amenities

Edit the icons and text in `index.html` around line 45:

```html
<div class="amenity-item">
    <span class="amenity-icon">🍽️</span>
    <span class="amenity-text">Your text here</span>
</div>
```

## 🚢 Deployment

### Automatic Deployment

Every push to `main` triggers automatic deployment via GitHub Actions.

### Custom Domain

1. Azure Portal → Your Static Web App → "Custom domains"
2. Click "Add" and follow instructions
3. Verify domain ownership (DNS records)
4. Your site will be live at your custom domain!

## 🔐 Admin Dashboard

### Access

Navigate to `https://your-site.azurestaticapps.net/admin.html`

### Features

- View all RSVPs with statistics
- Edit guest names, attendance, guest counts
- Delete RSVPs (with confirmation)
- Export to CSV for spreadsheets
- Auto-refresh data

### Add More Admins

Azure Portal → Your Static Web App → Settings → Environment Variables → Edit `ADMIN_EMAILS`:
```
admin1@example.com,admin2@example.com,admin3@example.com
```

## 💻 Local Development

### Setup

```bash
# 1. Clone repo
git clone https://github.com/yourusername/your-repo.git
cd your-repo

# 2. Install tools
npm install -g azure-functions-core-tools@4
npm install -g azurite
npm install -g @azure/static-web-apps-cli

# 3. Install dependencies
cd api && npm install && cd ..

# 4. Create .env file
cp .env.example .env
# Edit .env and set ADMIN_EMAILS
```

### Run Locally

```bash
# Terminal 1: Start Azurite (storage emulator)
azurite --silent

# Terminal 2: Start dev server
swa start . --api-location ./api
```

Open http://localhost:4280

## 📚 Resources

- [Azure Static Web Apps Docs](https://docs.microsoft.com/azure/static-web-apps/)
- [Azure Functions Docs](https://docs.microsoft.com/azure/azure-functions/)
- [Azure Table Storage Docs](https://docs.microsoft.com/azure/storage/tables/)

## 🤝 Contributing

Contributions welcome! Please submit a Pull Request.

## 📄 License

MIT License - feel free to use for your events!

---

**Made with ❤️ for your special events**

Ready to launch? [Get started now](#-quick-start)!
