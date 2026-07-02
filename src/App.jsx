import { useState } from 'react';
import Header from './components/Header';
import LiveTicker from './components/LiveTicker';
import Converter from './components/Converter';
import Tabs from './components/Tabs';

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  // Favorites: localStorage se load karna (taaki browser band hone par bhi data rahe)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("fx-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Conversion Logs: localStorage se load karna
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("fx-logs");
    return saved ? JSON.parse(saved) : [];
  });

  // Favorite toggle function
  function handleToggleFavorite(from, to, rate) {
    const pairKey = `${from}-${to}`;
    const exists = favorites.find(fav => `${fav.from}-${fav.to}` === pairKey);
    let updated;
    if (exists) {
      updated = favorites.filter(fav => `${fav.from}-${fav.to}` !== pairKey);
    } else {
      updated = [...favorites, { from, to, rate }];
    }
    setFavorites(updated);
    localStorage.setItem("fx-favorites", JSON.stringify(updated));
  }

  // Log conversion function
  function handleLogConversion(from, to, fromAmount, toAmount) {
    const newLog = {
      from,
      to,
      fromAmount,
      toAmount,
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...logs]; // Naya log sabse upar
    setLogs(updated);
    localStorage.setItem("fx-logs", JSON.stringify(updated));
  }

  // Favorite se converter mein pair load karna
  function handleLoadPair(from, to) {
    setFromCurrency(from);
    setToCurrency(to);
  }

  return (
    <div className="min-h-screen bg-[#08060d] text-white font-sans">
      <Header />
      <LiveTicker />

      <main className="p-6">
        <Converter
          amount={amount} setAmount={setAmount}
          fromCurrency={fromCurrency} setFromCurrency={setFromCurrency}
          toCurrency={toCurrency} setToCurrency={setToCurrency}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onLogConversion={handleLogConversion}
        />
      </main>
      <section className="px-6 pb-12">
        <Tabs
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          favorites={favorites}
          setFavorites={setFavorites}
          logs={logs}
          setLogs={setLogs}
          onLoadPair={handleLoadPair}
        />
      </section>
    </div>
  )
}

export default App;
