"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";

const SearchBar = () => {
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      {/* Tabs */}
      <div className="flex gap-1 mb-0 ml-4">
        {["Buy", "Rent"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={`px-8 py-3 rounded-t-xl font-semibold transition-all duration-300 ${
              activeTab === tab.toLowerCase()
                ? "bg-white text-foreground shadow-lg"
                : "bg-black/20 backdrop-blur-md text-white border border-white/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Search Bar */}
      <div className="glass p-4 rounded-2xl md:rounded-tl-none shadow-2xl flex flex-col md:flex-row items-center gap-4">
        {/* Location */}
        <div className="w-full md:flex-1 px-4 py-2 border-r border-black/5 last:border-0">
          <label className="block text-xs uppercase tracking-widest text-gold font-bold mb-1">Location</label>
          <div className="flex items-center justify-between cursor-pointer group">
            <span className="text-foreground group-hover:text-gold transition-colors">Select Location</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>

        {/* Property Type */}
        <div className="w-full md:flex-1 px-4 py-2 border-r border-black/5 last:border-0">
          <label className="block text-xs uppercase tracking-widest text-gold font-bold mb-1">Property Type</label>
          <div className="flex items-center justify-between cursor-pointer group">
            <span className="text-foreground group-hover:text-gold transition-colors">Any Type</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>

        {/* Budget */}
        <div className="w-full md:flex-1 px-4 py-2">
          <label className="block text-xs uppercase tracking-widest text-gold font-bold mb-1">Budget</label>
          <div className="flex items-center justify-between cursor-pointer group">
            <span className="text-foreground group-hover:text-gold transition-colors">Max Budget</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>

        {/* Search Button */}
        <button className="w-full md:w-auto bg-gold hover:bg-gold-light text-foreground p-5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 font-bold shadow-lg shadow-gold/20">
          <Search size={20} />
          <span className="md:hidden">Search Properties</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
