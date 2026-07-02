import { useState, useEffect } from "react";

export default function Converter({
  amount, setAmount,
  fromCurrency, setFromCurrency,
  toCurrency, setToCurrency,
  favorites,
  onToggleFavorite,
  onLogConversion
}) {
  const [currencyList, setCurrencyList] = useState([]);
  const [exchangeRate, setExchangeRate] = useState(0);

  // Fetch currency list
  useEffect(() => {
    async function fetchCurrencies() {
      try {
        const response = await fetch("https://api.frankfurter.dev/v1/currencies");
        const data = await response.json();
        setCurrencyList(Object.keys(data));
      } catch (error) {
        console.error("Error fetching currencies", error);
      }
    }
    fetchCurrencies();
  }, []);

  // Fetch exchange rate
  useEffect(() => {
    async function getRate() {
      if (fromCurrency === toCurrency) {
        setExchangeRate(1);
        return;
      }
      try {
        const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`);
        const data = await response.json();
        setExchangeRate(data.rates[toCurrency]);
      } catch (error) {
        console.error("Rate fetch failed", error);
      }
    }
    getRate();
  }, [fromCurrency, toCurrency]);

  function handleSwap() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  }

  // Check if current pair is favorited
  const isFavorited = favorites?.some(
    fav => fav.from === fromCurrency && fav.to === toCurrency
  );

  const convertedAmount = exchangeRate > 0 ? (amount * exchangeRate).toFixed(2) : "...";

  return (
    <div className="bg-[#1a1b23] border border-gray-800 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto mt-10">

      {/* Title */}
      <h2 className="text-3xl font-bold text-white mb-8">Convert Currency</h2>

      {/* Main Converter Box */}
      <div className="flex flex-col md:flex-row items-center gap-6">

        {/* FROM Section */}
        <div className="flex-1 w-full bg-[#08060d] p-4 rounded-xl border border-gray-700">
          <label className="text-gray-400 text-sm mb-2 block">Amount ({fromCurrency})</label>
          <div className="flex items-center justify-between">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-white text-4xl outline-none w-1/2"
            />
            <div className="flex items-center gap-2 bg-[#1a1b23] border border-gray-600 rounded px-2 py-1">
              <img
                src={`/assets/images/flags/${fromCurrency.substring(0, 2).toLowerCase()}.webp`}
                alt="flag"
                className="w-5 h-5 rounded-full object-cover"
                onError={(e) => (e.target.style.display = "none")}
              />
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="bg-transparent text-white cursor-pointer outline-none"
              >
                {currencyList.map((currency) => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* SWAP BUTTON */}
        <button
          onClick={handleSwap}
          className="bg-[#cef739] text-black w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_15px_rgba(206,247,57,0.3)]"
        >
          ⇄
        </button>

        {/* TO Section */}
        <div className="flex-1 w-full bg-[#08060d] p-4 rounded-xl border border-gray-700">
          <label className="text-gray-400 text-sm mb-2 block">Converted Amount ({toCurrency})</label>
          <div className="flex items-center justify-between">
            <div className="text-white text-4xl opacity-70">
              {convertedAmount}
            </div>
            <div className="flex items-center gap-2 bg-[#1a1b23] border border-gray-600 rounded px-2 py-1">
              <img
                src={`/assets/images/flags/${toCurrency.substring(0, 2).toLowerCase()}.webp`}
                alt="flag"
                className="w-5 h-5 rounded-full object-cover"
                onError={(e) => (e.target.style.display = "none")}
              />
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="bg-transparent text-white cursor-pointer outline-none"
              >
                {currencyList.map((currency) => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Exchange Rate & Buttons */}
      <div className="flex justify-between items-center mt-6">
        <p className="text-gray-400 text-sm font-semibold tracking-wider">
          1 {fromCurrency} = {exchangeRate} {toCurrency}
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => onToggleFavorite(fromCurrency, toCurrency, exchangeRate)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
              isFavorited
                ? "bg-[#cef739] text-black hover:bg-[#bde335]"
                : "border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400"
            }`}
          >
            {isFavorited ? "★ FAVORITED" : "☆ FAVORITE"}
          </button>
          <button
            onClick={() => onLogConversion(fromCurrency, toCurrency, amount, convertedAmount)}
            className="flex items-center gap-2 border border-gray-600 text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm hover:text-white hover:border-gray-400 transition-colors"
          >
            LOG CONVERSION
          </button>
        </div>
      </div>
    </div>
  );
}
