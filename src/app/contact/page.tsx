import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-gold text-sm font-bold uppercase tracking-[0.3em] mb-4">Get In Touch</h2>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">How Can We Help You?</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Whether you&apos;re looking to buy, sell, or invest, our specialized team is ready to assist you in every step of the journey.
        </p>
      </section>

      <section className="pb-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Phone</p>
                    <p className="text-lg font-semibold">+971 55 513 5151</p>
                    <p className="text-sm text-gray-600 mt-1">Available 24/7 for urgent inquiries.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0">
                    <Mail className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Email</p>
                    <p className="text-lg font-semibold">info@luxeestate.ae</p>
                    <p className="text-sm text-gray-600 mt-1">We typically reply within 2 hours.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Office</p>
                    <p className="text-lg font-semibold leading-relaxed">
                      Level 25, Burj Khalifa <br />
                      Downtown Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="space-y-4">
              <h4 className="text-gray-500 uppercase tracking-widest text-xs font-bold">Follow Our Journey</h4>
              <div className="flex gap-4">
                {["IG", "LI", "TW", "FB"].map((s) => (
                  <a key={s} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-all font-bold text-xs">{s}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3">
            <div className="glass p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-display font-bold mb-8 text-center md:text-left">Inquiry Form</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Phone Number</label>
                    <input type="text" placeholder="+971 50 123 4567" className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Subject</label>
                    <select className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold appearance-none">
                      <option className="bg-white">Buying a Property</option>
                      <option className="bg-white">Selling a Property</option>
                      <option className="bg-white">Investment Advice</option>
                      <option className="bg-white">Others</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Your Message</label>
                  <textarea rows={5} placeholder="Tell us more about your requirements..." className="w-full bg-black/5 border border-black/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold resize-none"></textarea>
                </div>
                <button className="flex items-center justify-center gap-2 w-full bg-gold hover:bg-gold-light text-navy py-5 rounded-xl font-bold transition-all text-lg shadow-xl shadow-gold/10">
                  <Send size={20} />
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 h-96 w-full rounded-[3rem] overflow-hidden glass relative group">
          <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
          <Image
            src="https://images.unsplash.com/photo-1540304453527-30245a41be4f?auto=format&fit=crop&q=80&w=2000"
            alt="Dubai Map"
            fill
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="bg-gold text-foreground px-8 py-4 rounded-full font-bold shadow-2xl flex items-center gap-3">
              <MapPin size={20} />
              Open In Google Maps
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
