# 🌤️ Syntecxhub — Weather Forecasting

A sleek, modern weather forecasting application built with **React**, **TypeScript**, and **Tailwind CSS**. Get real-time weather updates, multi-day forecasts, and insightful meteorological data with a beautiful user interface.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)

## ✨ Features
- **Real-Time Weather Data**: Get current weather conditions for any location around the globe via external API integrations using **Axios**.
- **Multi-Day Forecasts**: Plan ahead with interactive charts built using **Recharts**.
- **Dynamic Routing**: Smooth client-side navigation with **React Router**.
- **Modern UI & Typography**: Highly responsive, beautiful interface powered by **Tailwind CSS v4** and customized icons from **Lucide-React**.
- **User Alerts**: Keep track of events or errors nicely with **React Toastify**.
- **Date Parsing**: Format-friendly dates using **Day.js**.

## 🛠️ Tech Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Date Utility**: Dayjs
- **HTTP Client**: Axios

## 🚀 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory**:
   ```bash
   cd "Syntecxhub_Weather Forecasting"
   ```

3. **Install the dependencies**:
   ```bash
   npm install
   ```

4. **Environment Variables**:
   Configure your `.env` file with the appropriate weather API keys.
   ```env
   # Example:
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser** and navigate to `http://localhost:5173`.

## 📦 Build for Production
To generate a production-ready build, run:
```bash
npm run build
```
This will compile the TypeScript code and generate static files in the `dist/` directory.
