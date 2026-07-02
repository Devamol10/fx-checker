import { useState } from "react"
import HistoryChart from "./HistoryChart";
import Compare from "./Compare";
import Favorites from "./Favorites";
import ConversionLog from "./ConversionLog";

export default function Tabs({ amount, fromCurrency, toCurrency, favorites, setFavorites, logs, setLogs, onLoadPair }) {
  const [activeTab, setActiveTab] = useState("History");

  return (
    <>
      <div className="flex gap-6 border-b border-gray-800 pb-2 mt-12 max-w-4xl mx-auto text-sm font-semibold tracking-wider">
        {["History", "Compare", "Favorites", "Log"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 transition-colors relative ${
              activeTab === tab
                ? "text-[#cef739] font-bold border-b-2 border-[#cef739]"
                : "text-gray-500 hover:text-white"
            }`}
          >
            {tab}
            {/* Badge for Favorites and Log count */}
            {tab === "Favorites" && favorites.length > 0 && (
              <span className="ml-1.5 bg-[#cef739] text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {favorites.length}
              </span>
            )}
            {tab === "Log" && logs.length > 0 && (
              <span className="ml-1.5 bg-gray-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {logs.length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto mt-8">
        {activeTab === "History" && <HistoryChart />}
        {activeTab === "Compare" && <Compare amount={amount} baseCurrency={fromCurrency} />}
        {activeTab === "Favorites" && (
          <Favorites
            favorites={favorites}
            setFavorites={setFavorites}
            onLoadPair={onLoadPair}
          />
        )}
        {activeTab === "Log" && (
          <ConversionLog
            logs={logs}
            setLogs={setLogs}
          />
        )}
      </div>
    </>
  )
}
