import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import properties from "@/data/properties.json";
import { Filter, Search } from "lucide-react";

export default function PropertiesPage() {
  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Properties For Sale</h1>
        <p className="text-gray-600">Discover your ideal home from our curated selection of premium listings.</p>
      </section>

      <section className="pb-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4 space-y-8">
            <div className="glass p-6 rounded-2xl sticky top-28">
              <div className="flex items-center gap-2 mb-6 border-b border-black/5 pb-4">
                <Filter size={20} className="text-gold" />
                <h3 className="font-bold text-lg">Filter Results</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Property Type</label>
                  <div className="space-y-2">
                    {["Apartment", "Villa", "Townhouse", "Penthouse"].map((type) => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded border-black/10 bg-black/5 text-gold focus:ring-gold" />
                        <span className="text-gray-600 group-hover:text-foreground transition-colors">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Bedrooms</label>
                  <select className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold">
                    <option className="bg-white">Any Bedrooms</option>
                    <option className="bg-white">1 Bedroom</option>
                    <option className="bg-white">2 Bedrooms</option>
                    <option className="bg-white">3+ Bedrooms</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Price Range (AED)</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Min" className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-2 text-foreground text-sm" />
                    <input type="text" placeholder="Max" className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-2 text-foreground text-sm" />
                  </div>
                </div>

                <button className="w-full bg-gold hover:bg-gold-light text-foreground py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold/10">
                  Apply Filters
                </button>
                <button className="w-full text-gray-500 hover:text-foreground text-sm font-medium transition-colors">
                  Clear All
                </button>
              </div>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="lg:flex-1">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <p className="text-gray-500 italic">{properties.length} results found</p>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder="Search location..."
                  className="w-full bg-black/5 border border-black/10 rounded-full pl-12 pr-4 py-2 text-foreground focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
