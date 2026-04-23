import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import properties from "@/data/properties.json";
import { Bed, Bath, Move, MapPin, CheckCircle2, ChevronRight, Home, Calendar } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Breadcrumbs */}
      <div className="pt-32 px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-8">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href="/properties" className="hover:text-gold transition-colors">Properties</Link>
          <ChevronRight size={14} />
          <span className="text-gray-600 truncate max-w-[200px]">{property.title}</span>
        </div>
      </div>

      {/* Hero Gallery */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[500px]">
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden group">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              priority
            />
            <div className="absolute top-6 left-6 bg-gold text-foreground px-4 py-1.5 rounded-full font-bold text-sm uppercase z-20">
              {property.status}
            </div>
          </div>
          <div className="hidden lg:grid grid-rows-2 gap-4">
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600"
                alt="Interior"
                fill
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600607687940-4e524cb350b1?auto=format&fit=crop&q=80&w=600"
                alt="View"
                fill
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center cursor-pointer hover:bg-black/40 transition-colors z-20">
                <span className="text-white font-bold">+12 More Photos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column */}
          <div className="lg:flex-1 space-y-12">
            <div>
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div>
                  <h1 className="text-3xl md:text-5xl font-display font-bold mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600 gap-2">
                    <MapPin size={18} className="text-gold" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-500 text-sm italic mb-1 uppercase tracking-widest font-bold">Price</p>
                  <p className="text-3xl font-display font-bold text-gold">AED {property.price}</p>
                </div>
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 glass rounded-lg flex items-center justify-center shrink-0">
                    <Home size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Type</p>
                    <p className="font-semibold">{property.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 glass rounded-lg flex items-center justify-center shrink-0">
                    <Bed size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Beds</p>
                    <p className="font-semibold">{property.beds} Rooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 glass rounded-lg flex items-center justify-center shrink-0">
                    <Bath size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Baths</p>
                    <p className="font-semibold">{property.baths} Suits</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 glass rounded-lg flex items-center justify-center shrink-0">
                    <Move size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Area</p>
                    <p className="font-semibold">{property.sqft} sqft</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold">Property Description</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {property.description}
                <br /><br />
                This exceptional property represents a rare opportunity to acquire a piece of Dubai&apos;s ultra-premium real estate. 
                Designed with no expense spared, every detail has been meticulously crafted to offer an unparalleled lifestyle. 
                The property benefits from state-of-the-art home automation, premium Italian marble throughout, and custom-designed lighting systems.
              </p>
            </div>

            {/* Amenities */}
            <div className="space-y-8">
              <h3 className="text-2xl font-display font-bold">Amenities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 text-gray-600">
                    <CheckCircle2 size={20} className="text-gold" />
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 size={20} className="text-gold" />
                  <span className="font-medium">24/7 Concierge</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 size={20} className="text-gold" />
                  <span className="font-medium">Premium Parking</span>
                </div>
              </div>
            </div>

            {/* Floor Plan Placeholder */}
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold">Floor Plan</h3>
              <div className="glass p-12 rounded-3xl border-dashed border-2 border-black/10 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                  <Move size={32} className="text-gold" />
                </div>
                <h4 className="text-foreground font-bold text-xl mb-2">View Technical Floor Plan</h4>
                <p className="text-gray-600 mb-6 max-w-xs">Detailed CAD drawings and master layout available upon request.</p>
                <button className="bg-black/5 hover:bg-black/10 text-foreground px-8 py-3 rounded-full border border-black/10 transition-all font-semibold">
                  Download PDF
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Inquiry Form */}
          <div className="lg:w-1/3">
            <div className="glass p-8 rounded-[2.5rem] sticky top-28 space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Interested in this property?</h3>
                <p className="text-gray-600 text-sm">Fill out the form below and our dedicated agent will contact you shortly.</p>
              </div>

              <div className="flex items-center gap-4 p-4 bg-black/5 rounded-2xl">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100"
                    alt="Agent"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold">Ahmed Mansoor</p>
                  <p className="text-xs text-gold font-bold uppercase tracking-widest">Senior Consultant</p>
                </div>
              </div>

              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                <input type="email" placeholder="Email Address" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                <input type="text" placeholder="Phone Number" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                <textarea rows={4} placeholder="Your Message" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold resize-none"></textarea>
                <button className="w-full bg-gold hover:bg-gold-light text-foreground py-5 rounded-xl font-bold transition-all shadow-xl shadow-gold/10">
                  Request Information
                </button>
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex-1 h-[1px] bg-black/5" />
                  <span className="text-xs text-gray-500 font-bold uppercase">or</span>
                  <div className="flex-1 h-[1px] bg-black/5" />
                </div>
                <a
                  href={`https://wa.me/971555135151?text=Hi, I&apos;m interested in ${property.title}`}
                  className="flex items-center justify-center gap-2 w-full glass hover:bg-black/5 py-5 rounded-xl font-bold transition-all"
                >
                  <Calendar size={18} className="text-gold" />
                  Book Private Viewing
                </a>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
