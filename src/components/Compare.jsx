import { useState, useEffect } from "react";

export default function Compare({ amount, baseCurrency }) {
  const [ratesList, setRatesList] = useState({});

  useEffect(() => {
    async function fetchAllRates() {
      try {
        const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${baseCurrency}`);
        const data = await response.json();
        setRatesList(data.rates);
      } catch (error) {
        console.error("Error fetching all rates", error);
      }
    }
    fetchAllRates();
  }, [baseCurrency]);

  return (
    <div className="bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 mt-4">
      <h3 className="text-xl font-bold mb-6">Compare {amount} {baseCurrency}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(ratesList).map(([currencyCode, rate]) => {
          const convertedAmount = (amount * rate).toFixed(2);
          
          return (
            <div key={currencyCode} className="flex justify-between items-center bg-[#24252f] p-4 rounded-xl border border-gray-700 hover:border-gray-500 transition-colors">
              <div className="flex items-center gap-3">
                <img 
                  src={`/assets/images/flags/${currencyCode.substring(0,2).toLowerCase()}.webp`} 
                  alt="flag" 
                  className="w-6 h-6 rounded-full object-cover" 
                  onError={(e) => e.target.style.display = 'none'}
                />
                <span className="font-semibold text-gray-300">{currencyCode}</span>
              </div>
              
              <div className="text-right">
                <p className="text-lg font-bold text-white">{convertedAmount}</p>
                <p className="text-xs text-gray-500">Rate: {rate}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
