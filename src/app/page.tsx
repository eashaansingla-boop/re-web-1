import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import StatsCounter from "@/components/StatsCounter";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import WhatsAppButton from "@/components/WhatsAppButton";
import properties from "@/data/properties.json";
import Image from "next/image";

export default function Home() {
  const featuredProperties = properties.slice(0, 3);

  return (
    <main className="relative bg-navy overflow-hidden">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=2000"
            alt="Dubai Skyline"
            fill
            className="w-full h-full object-cover"
            priority
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight text-white">
            Find Your Dream Home <br />
            <span className="text-gradient">In Exclusive Dubai</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Discover the most prestigious properties and off-plan projects in the world&apos;s most dynamic real estate market.
          </p>
          <div className="pt-8 w-full">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-charcoal border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4">
          <StatsCounter />
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em] mb-4">Prime Selection</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Featured Properties</h3>
          </div>
          <Link
            href="/properties"
            className="text-gold border-b border-gold/50 pb-1 hover:text-foreground hover:border-foreground transition-all font-semibold"
          >
            View All Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Off-Plan Highlight */}
      <section className="py-24 bg-charcoal/30">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative h-[400px] md:h-[500px]">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold opacity-50 z-20" />
            <Image
              src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1000"
              alt="Off-Plan Project"
              fill
              className="rounded-3xl shadow-2xl relative z-10 object-cover"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold opacity-50 z-20" />
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em]">Exclusive Investment</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Premium Off-Plan <br /> Opportunities
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Secure your property at today&apos;s prices with flexible payment plans. Our experts track the most promising developments in Marasi, JVC, and Dubai Creek Harbour.
            </p>
            <Link
              href="/off-plan"
              className="inline-block bg-gold hover:bg-gold-light text-navy px-10 py-4 rounded-full font-bold transition-all shadow-xl shadow-gold/10"
            >
              Explore Off-Plan
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <TestimonialsSlider />
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 mb-24">
        <div className="glass p-12 md:p-20 rounded-[3rem] text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
          
          <h2 className="text-4xl md:text-6xl font-display font-bold">Ready to Find Your <br /> Place in the Sun?</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Contact our specialized consultants today for a private viewing or a complimentary property valuation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
            <Link
              href="/contact"
              className="bg-gold hover:bg-gold-light text-navy px-10 py-4 rounded-full font-bold transition-all"
            >
              Contact Us Now
            </Link>
            <Link
              href="https://wa.me/971555135151"
              className="glass hover:bg-black/5 px-10 py-4 rounded-full font-bold transition-all"
            >
              WhatsApp Agent
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
