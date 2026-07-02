# FX Checker - Currency Converter App 💱

A modern, real-time foreign exchange currency converter built with React and the Frankfurter API. This app features live market rates, currency conversion, rate history charts, multi-currency comparison, favorites, and a conversion log — all persisted in localStorage.

![Design preview](./preview.jpg)

## Live Demo

[View Live on Netlify →](#) *(Update this link after deployment)*

## ✨ Features

### Currency Converter
- Real-time currency conversion as you type
- 50+ currencies supported with country flags
- Swap currencies with one click
- Live exchange rate display (`1 USD = 0.85 EUR`)

### Live Markets Ticker
- Scrolling ticker showing live exchange rates
- Percentage change indicators (▲ up / ▼ down)

### Rate History (Chart.js)
- Interactive line/area chart for historical rates
- Time range buttons: **1W, 1M, 3M, 1Y, 5Y**
- Real-time stats: Open, Last, Change, % Change
- Data sourced from ECB via Frankfurter API

### Compare Tab
- Compare your amount across 30+ currencies at once
- Each row shows flag, currency code, converted amount, and rate

### Favorites Tab (★)
- Pin/unpin currency pairs
- Click a favorite to load it in the converter
- Persisted in **localStorage** — survives browser restarts
- Badge counter on tab

### Conversion Log (📋)
- Automatic logging of conversions
- Shows relative timestamps ("5m ago", "2h ago")
- Delete individual entries or clear all
- Persisted in **localStorage**
- Badge counter on tab

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling |
| **Chart.js + react-chartjs-2** | Rate history charts |
| **Frankfurter API** | Exchange rate data (ECB-backed, free, no API key) |
| **localStorage** | Persist favorites & conversion logs |

## 📦 Getting Started

### Prerequisites
- Node.js installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Devamol10/fx-checker.git

# Navigate to the project
cd fx-checker/fx-checker-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Production Build

```bash
npm run build
```

Output will be in the `dist/` folder.

## 🌐 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → "Add New Project" → "Import Git Repository"
3. Select your GitHub repo (`fx-checker`)
4. Set **Root Directory** to `fx-checker-app`
5. Vercel will auto-detect Vite and use settings from `vercel.json`
6. Click "Deploy" — your live URL will be ready in ~1 minute!

## 📁 Project Structure

```
fx-checker-app/
├── public/
│   └── assets/
│       └── images/
│           └── flags/          # Country flag images (.webp)
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top header bar
│   │   ├── LiveTicker.jsx      # Scrolling market ticker
│   │   ├── Converter.jsx       # Main currency converter
│   │   ├── Tabs.jsx            # Tab navigation (History/Compare/Favorites/Log)
│   │   ├── HistoryChart.jsx    # Chart.js rate history with stats
│   │   ├── Compare.jsx         # Multi-currency comparison grid
│   │   ├── Favorites.jsx       # Pinned pairs with localStorage
│   │   └── ConversionLog.jsx   # Conversion history with localStorage
│   ├── App.jsx                 # Root component with state management
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🔌 API Reference

This project uses the [Frankfurter API](https://frankfurter.dev/) — free, no API key, CORS-enabled, backed by European Central Bank.

| Endpoint | Usage |
|---|---|
| `GET /v1/currencies` | Currency list for dropdowns |
| `GET /v1/latest?base=USD` | Latest rates for comparison |
| `GET /v1/latest?base=USD&symbols=EUR` | Single pair rate |
| `GET /v1/{start}..{end}?base=USD&symbols=EUR` | Historical time series |

## 👨‍💻 Author

Built as part of the [Frontend Mentor FM30 Hackathon](https://www.frontendmentor.io).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
