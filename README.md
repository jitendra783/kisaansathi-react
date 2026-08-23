# 🌾 Kisan Sathi

<div align="center">

<img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80" alt="Farmer and agriculture banner" width="100%" />

</div>

Kisan Sathi is a farmer-focused digital platform that provides essential agricultural support through weather information, soil guidance, mandi updates, scheme discovery, crop insights, and community engagement tools.

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)

</div>

## ✨ Features

- Real-time weather updates and farming advisory views
- Soil health information and soil test booking flow
- Mandi pricing and local agricultural market overview
- Government scheme listings and detail pages
- Crop guidance and farming-related resources
- Farmer community and social engagement section
- User profile management and protected routes
- Chat assistant and advisor-facing support experience
- Contact and about pages for user support and trust-building

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- React Router DOM
- CSS styling with reusable component patterns
- Lucide React and React Icons

## 🧭 Features by Page

| Page     | Purpose              | Key Functionality                                          |
| -------- | -------------------- | ---------------------------------------------------------- |
| Home     | Landing experience   | Product overview, navigation, campaign-style hero sections |
| Weather  | Climate intelligence | Local weather info and farming recommendations             |
| Soil     | Soil health support  | Soil insights, recommendations, and booking flow           |
| Mandi    | Market intelligence  | Price and market-related agricultural data                 |
| Schemes  | Policy access        | Government schemes and detail pages                        |
| Crop     | Agronomic support    | Crop-related information and guidance                      |
| Social   | Community engagement | Farmer community interaction and feed-based experience     |
| Profile  | User dashboard       | Personalized farmer profile and account data               |
| Advisors | Expert connection    | Access to specialist advisory features                     |
| Contact  | Support channel      | User communication and support contact section             |

## � Why This Project Matters

Agriculture remains one of the most important sectors of the economy, yet many farmers still lack timely access to actionable information. Kisan Sathi is designed to bridge that gap by centralizing essential tools and insights in one accessible digital experience.

This project helps farmers:

- make informed decisions using weather and soil data
- understand market conditions through mandi insights
- discover government schemes and support programs
- access agricultural guidance in a simple, user-friendly interface
- connect with advisory and community resources for better outcomes

By combining information, accessibility, and digital convenience, the platform aims to improve productivity and decision-making for rural communities.

## 🗺️ Roadmap / Future Enhancements

Planned improvements for the project include:

- multilingual support for regional language accessibility
- personalized crop recommendations based on location and season
- real-time mandi price integration with live data sources
- AI-powered farming assistant with context-aware guidance
- push notifications for weather alerts and scheme updates
- enhanced booking management for soil testing and advisory services
- farmer dashboard analytics and productivity insights
- mobile-first optimization for low-bandwidth usage environments

## 📸 Screenshot Gallery

Once actual app screenshots are available, add them here in the following format:

```md
### Home Screen

![Home Screen](./public/images/home.png)

### Weather Dashboard

![Weather Dashboard](./public/images/weather.png)

### Soil Health Page

![Soil Health Page](./public/images/soil.png)

### Mandi and Schemes

![Mandi and Schemes](./public/images/mandi-schemes.png)
```

> This section is ready to be filled with real images as the project evolves.

## �📁 Project Structure

```bash
src/
  api/              # API integration and data fetching
  components/       # Shared UI components
  context/          # Global app state/context providers
  pages/            # Route-based app screens
  services/         # Service layer for app logic
  styles/           # Global styling and theme files
  App.tsx           # Main route configuration
  main.tsx          # Application entry point
```

## ✅ Prerequisites

Make sure you have the following installed:

- Node.js 18+
- npm

## 🚀 Installation

1. Clone the project:

```bash
git clone <repository-url>
```

2. Go to the project directory:

```bash
cd kisan-sathi-rect
```

3. Install dependencies:

```bash
npm install
```

## ▶️ Run the Application

Start the development server:

```bash
npm run dev
```

Open the app in your browser at:

```bash
http://localhost:5173
```

## 📸 Screenshots

Add screenshots of the app here to showcase key screens such as:

- Home page
- Weather dashboard
- Mandi section
- Soil health and booking flow
- Schemes page

Example:

```md
![Home Page](./public/images/home-page.png)
![Weather Page](./public/images/weather-page.png)
```

> Replace the sample paths with your actual project images when available.

## 🧪 Environment Variables

Create a `.env` file in the project root with the following values:

```env
VITE_API_BASE_URL=http://localhost:8008
VITE_APP_NAME=KisaanSathi
```

You can also copy the example template:

```bash
cp .env.example .env
```

The app reads these values from the environment as configured in `src/Config.ts`.

## 🌐 Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Set the project root to the repository root.
4. Add the same environment variables in the Vercel dashboard:
   - `VITE_API_BASE_URL`
   - `VITE_APP_NAME`
5. Deploy the project.

### Netlify

1. Connect the GitHub repository to Netlify.
2. Set the build command to:

```bash
npm run build
```

3. Set the publish directory to:

```bash
dist
```

4. Add the required environment variables and deploy.

### Manual Production Build

```bash
npm run build
npm run preview
```

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes and commit them:

```bash
git commit -m "Add your feature"
```

4. Push to your branch:

```bash
git push origin feature/your-feature-name
```

5. Open a pull request for review.

Please keep changes focused, write clear commit messages, and make sure the app still builds successfully after your updates.

## 🏗️ Production Build

Build the project for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🔍 Linting

Check code quality with:

```bash
npm run lint
```

## 📌 Notes

This project is a frontend web application focused on smart agricultural assistance. Some sections may depend on backend APIs or environment-specific configuration to load real data.

## 📄 License

This project is intended for educational and project-based use unless a separate license is specified by the repository owner.
