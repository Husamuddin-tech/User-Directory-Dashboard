# 👥 BuyerForesight User Directory Dashboard

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Lucide React](https://img.shields.io/badge/lucide--react-%23F24E1E.svg?style=for-the-badge&logo=react&logoColor=white)

A beautifully engineered, production-ready React application that acts as a comprehensive User Directory. Fetching data from the JSONPlaceholder API, this dashboard presents a fluid, interactive, and fully responsive user interface featuring a premium "Brown Theme", advanced CSS micro-animations, and dynamic data filtering.

---

## 🎨 Features & Capabilities

*   **Premium Aesthetic:** Designed with a sophisticated caramel and saddle brown palette (`#8C6A50`, `#FAF7F5`), radiating warmth and professionalism.
*   **Dynamic Data Fetching:** Seamlessly integrates with the JSONPlaceholder REST API (`/users`) using native `Fetch`.
*   **Real-time Search:** Lightning-fast client-side search filtering by *Name* or *Email*. The search bar dynamically expands elegantly upon focus.
*   **Intuitive Sorting:** Users can be sorted in ascending or descending order alphabetically by *Name* or *Company*.
*   **Dedicated Details View:** Deep-dive into any user profile by clicking a table row to view comprehensive contact data, company background, and geo-coordinates.
*   **Micro-Interactions & Animations:** 
    *   Staggered cascade entrance animations for dashboard rows.
    *   Sleek float and shadow elevation on card hovers.
    *   Interactive `lucide-react` SVG avatars that softly rotate and scale.
    *   Premium custom underlines for contact links.
*   **Fully Responsive:** Perfectly adapts its layout to mobile devices, tablets, and large desktop screens.

---

## 🏗️ Technical Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vitejs.dev/)
- **Language:** TypeScript 5.9
- **Routing:** React Router v7
- **Styling:** Pure Vanilla CSS (Vars, Grid, Flexbox, Keyframes)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** ESLint 9

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) and npm installed on your machine.

### Installation

1. **Clone the repository** (if applicable) and navigate to the project root:
   ```bash
   cd buyerforesight-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   > The application will automatically start on `http://localhost:5173/`.

### Building for Production
To bundle the application for deployment (this will run the TypeScript compiler and Vite's build process):
```bash
npm run build
```
To test the production build locally:
```bash
npm run preview
```

---

## 📁 Folder Structure

```text
buyerforesight-frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx        # Main grid view & table logic
│   │   ├── Dashboard.css        # Dashboard-specific animations & styles
│   │   ├── UserDetail.tsx       # Dedicated profile view
│   │   └── UserDetail.css       # Profile card & hover effects
│   ├── services/
│   │   └── api.ts               # API fetching logic
│   ├── types/
│   │   └── user.ts              # Global TypeScript interfaces
│   ├── App.tsx                  # Root Routing configuration
│   ├── main.tsx                 # Entry Point
│   └── index.css                # Global theme variables & resets
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── tsconfig.json
```

---

## 🌐 API Reference

This application consumes the openly available **JSONPlaceholder** API.
- **Endpoint:** `https://jsonplaceholder.typicode.com/users`
- **Data Mapped:** `id`, `name`, `username`, `email`, `address`, `phone`, `website`, `company`

---

*Designed and engineered with passion.*
