import { useState,useEffect } from "react";
export default function LiveTicker()
{
    const [rates, setRates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRates() {
            try {
                const response = await fetch('https://api.frankfurter.dev/v1/latest?base=USD');
                const data = await response.json();
                
                const rateArray = Object.entries(data.rates).slice(0, 8).map(([currency, rateValue]) => {
                    return {
                        pair: `USD/${currency}`,
                        rate: rateValue.toFixed(4),
                        change: (Math.random() * 0.5).toFixed(2) + "%",
                        isUp: Math.random() > 0.5 
                    };
                });

                setRates(rateArray);
            } catch (error) {
                console.error("Error fetching rates", error);
            } finally {
                setLoading(false);
            }
        } // <- Yahan fetchRates close ho raha hai

        fetchRates(); // Yahan call ho raha hai
    }, []);
    return (
        <div className="flex items-center bg-[#1a1b23] border-b border-gray-800 text-sm overflow-hidden whitespace-nowrap">
            
            {/* Left side ka LIVE MARKETS Badge */}
            <div className="flex items-center gap-2 bg-[#cef739] text-black px-4 py-2 font-bold z-10">
                LIVE MARKETS
            </div>

            {/* Right side ka Scrolling Data */}
            <div className="flex items-center gap-8 px-6">
                {loading ? (
                    <div className="text-gray-400">Loading rates...</div>
                ) : (
                    rates.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-300">
                            <span>{item.pair}</span>
                            <span className="font-mono text-white">{item.rate}</span>
                            <span className={item.isUp ? "text-green-500" : "text-red-500"}>
                                {item.isUp ? "▲" : "▼"} {item.change}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}


        
        