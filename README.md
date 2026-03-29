# Shukla Transport MVP

A modern, responsive, and performance-optimized MVP website for **Shukla Transport**, a logistics and transportation company.

## 🚀 Features

- **Modern UI/UX**: Clean, corporate design with high-quality constraints, dark blue/orange themes. 
- **Fully Responsive**: Built using a Mobile-First approach utilizing CSS Grid and Flexbox.
- **Dark/Light Mode**: User preference for themes toggled and saved in local storage.
- **Dynamic Rate Calculator (Mock)**: Get instantaneous shipping cost estimates utilizing base formulas (Weight + Distance + SLA).
- **Shipment Tracking System (Mock)**: Simulates package location using dynamic DOM manipulation and progress bars.
- **Interactive Animations**: Implementing Intersection Observer for seamless fade-up animations.
- **Zero Heavy Frameworks**: Pure HTML5, CSS3, and modern Vanilla ES6+ Javascript.

## 📁 Folder Structure

```
shukla_transport/
│── index.html          # Main HTML entry point
│── README.md           # Documentation
│
├── css/
│   └── styles.css      # Vanilla CSS Variables & Rules
│
├── js/
│   └── script.js       # Core logic for Tracking, Dark mode & UI
│
└── assets/
    └── images/         # Fleet mockups & Hero backgrounds
```

## 💻 Tech Stack
- Frontend: HTML5, CSS3, JavaScript (ES6)
- Icons: FontAwesome 6
- Fonts: Google Fonts (Inter)

## 🛠️ Setup Instructions (Local)
1. Clone the repository to your local machine.
2. Ensure you have a browser installed (Chrome, Firefox, Safari).
3. Do not need any build tool; simply open `index.html` in your browser.
4. *Optional*: Use an extension like Live Server in VSCode to visualize real-time edits.

## ☁️ Deployment Instructions (Vercel)

This project can be deployed easily for free on Vercel without any build setup.

### Step 1: Push project to GitHub
1. Open Git Bash or terminal in your project directory.
2. Initialize repository: `git init`
3. Add files: `git add .`
4. Commit: `git commit -m "Initial commit"`
5. Go to GitHub and create a new repository (e.g., `shukla-transport-mvp`).
6. Follow GitHub's instructions to push the repo:
   ```bash
   git remote add origin https://github.com/yourusername/shukla-transport-mvp.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Import into Vercel
1. Sign up or log into [Vercel](https://vercel.com/).
2. On the dashboard, click on **Add New...** > **Project**.
3. Connect your GitHub account and find the `shukla-transport-mvp` repository.
4. Click **Import**.

### Step 3: Deploy configuration
1. Framework Preset: Leave it as **Other**.
2. Settings: Vercel will auto-detect basic HTML sites.
3. Click **Deploy**. Vercel will generate a live URL for your project within seconds.

### Step 4: Custom Domain (Optional)
1. In your Vercel Project Dashboard, go to **Settings** > **Domains**.
2. Enter your custom domain (e.g. `shuklatransport.in`).
3. Follow the DNS instructions to add the A-Record / CNAME to your domain registrar (e.g. GoDaddy, Namecheap).

---
**Designed and Built for the Future of Transport.**
