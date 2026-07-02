export default function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-[#16171d] border-b border-gray-800">
            <div className="flex items-center gap-2">
                <img src="/assets/images/logo.svg" alt="App logo" className="h-6" />

            </div>
            <div className="text-gray-400 text-sm tracking-wider"> 55 CURRENCIES · EOD · ECB DATA

            </div>
        </header>
    );

}