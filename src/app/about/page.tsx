import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCounter from "@/components/StatsCounter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const team = [
    { name: "Ahmed Mansoor", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300" },
    { name: "Leyla Rashid", role: "Head of Sales", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300" },
    { name: "David Sterling", role: "Luxury Consultant", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300" },
  ];

  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 space-y-8">
          <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em]">Our Story</h2>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
            Redefining Dubai&apos;s <br /> Luxury Real Estate
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Founded in 2012, Luxe Estate has grown from a boutique agency to a market leader in premium property solutions. We believe real estate is more than just transactions; it&apos;s about building legacies and finding where you belong.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Exclusive Portfolio Access",
              "Expert Investment Advisory",
              "Multi-lingual Consultants",
              "End-to-end Legal Support",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-gray-600">
                <CheckCircle2 size={20} className="text-gold" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 relative h-[500px]">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
            alt="Office"
            fill
            className="rounded-3xl shadow-2xl object-cover"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-display font-bold mb-12">Performance in Numbers</h3>
          <StatsCounter />
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em] mb-4">The Experts</h2>
          <h3 className="text-4xl font-display font-bold">Meet Our Senior Team</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <div key={i} className="text-center group">
              <div className="relative w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-black/5 group-hover:border-gold transition-all duration-500">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                />
              </div>
              <h4 className="text-xl font-bold mb-1">{member.name}</h4>
              <p className="text-gold uppercase tracking-widest text-xs font-bold">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
