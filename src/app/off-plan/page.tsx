import properties from "@/data/properties.json";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import PropertyCard from "@/components/PropertyCard";
import Footer from "@/components/Footer";

export default function OffPlanPage() {
  const offPlanProperties = properties.filter(p => p.status === "Launching Soon" || p.id === "5" || p.id === "4");

  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -z-10" />
        <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em] mb-4">Invest in the Future</h2>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Exclusive Off-Plan <br /> <span className="text-gradient">Project Launches</span></h1>
        <p className="text-gray-600 max-w-2xl text-lg">
          Gain first-access to Dubai&apos;s most anticipated developments. Secure premium units with interest-free payment plans and high appreciation potential.
        </p>
      </section>

      {/* Grid */}
      <section className="pb-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offPlanProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Developer Partners */}
        <div className="mt-32 pt-20 border-t border-black/5">
          <h3 className="text-center text-gray-500 uppercase tracking-[0.3em] text-sm font-bold mb-12">Our Developer Partners</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple text logos for demo */}
            <span className="text-3xl font-display font-bold">EMAAR</span>
            <span className="text-3xl font-display font-bold">DAMAC</span>
            <span className="text-3xl font-display font-bold">NAKHEEL</span>
            <span className="text-3xl font-display font-bold">SOBHA</span>
            <span className="text-3xl font-display font-bold">SELECTING</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
