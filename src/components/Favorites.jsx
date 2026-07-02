import { useState } from "react";

export default function Favorites({ favorites, setFavorites, onLoadPair }) {

  function handleUnpin(pairKey) {
    const updated = favorites.filter(fav => `${fav.from}-${fav.to}` !== pairKey);
    setFavorites(updated);
    localStorage.setItem("fx-favorites", JSON.stringify(updated));
  }

  if (favorites.length === 0) {
    return (
      <div className="bg-[#1a1b23] p-10 rounded-2xl border border-gray-800 mt-4 text-center">
        <p className="text-4xl mb-4">⭐</p>
        <h3 className="text-xl font-bold text-white mb-2">No Favorites Yet</h3>
        <p className="text-gray-400 text-sm">
          Pin a currency pair from the converter using the ★ FAVORITE button to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 mt-4">
      <h3 className="text-xl font-bold mb-6 text-white">Your Pinned Pairs</h3>
      <div className="space-y-3">
        {favorites.map((fav) => {
          const pairKey = `${fav.from}-${fav.to}`;
          return (
            <div
              key={pairKey}
              className="flex justify-between items-center bg-[#24252f] p-4 rounded-xl border border-gray-700 hover:border-[#cef739] transition-colors cursor-pointer group"
              onClick={() => onLoadPair(fav.from, fav.to)}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <img
                    src={`/assets/images/flags/${fav.from.substring(0, 2).toLowerCase()}.webp`}
                    alt="flag"
                    className="w-7 h-7 rounded-full object-cover border-2 border-[#24252f]"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <img
                    src={`/assets/images/flags/${fav.to.substring(0, 2).toLowerCase()}.webp`}
                    alt="flag"
                    className="w-7 h-7 rounded-full object-cover border-2 border-[#24252f]"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
                <div>
                  <p className="font-bold text-white">
                    {fav.from}/{fav.to}
                  </p>
                  <p className="text-xs text-gray-500">Click to load in converter</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-[#cef739] font-semibold">{fav.rate ? fav.rate : "—"}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnpin(pairKey);
                  }}
                  className="text-gray-500 hover:text-red-400 text-lg transition-colors"
                  title="Unpin"
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
