"use client";

import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Move, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface PropertyProps {
  property: {
    id: string;
    title: string;
    price: string;
    location: string;
    beds: number;
    baths: number;
    sqft: string;
    image: string;
    type: string;
    status?: string;
  };
}

const PropertyCard = ({ property }: PropertyProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      <Link href={`/properties/${property.id}`}>
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-navy/80 backdrop-blur-md text-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {property.type}
            </span>
            {property.status && (
              <span className={`text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                property.status === "Launching Soon" ? "bg-gold text-foreground" : "bg-black/50"
              }`}>
                {property.status}
              </span>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
            <h3 className="text-xl font-display font-semibold line-clamp-1 text-white">{property.title}</h3>
            <p className="text-gold font-bold text-lg mt-1">AED {property.price}</p>
          </div>
        </div>
      </Link>

      <div className="p-6 space-y-4">
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin size={16} className="text-gold mr-2" />
          <span>{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-y border-black/5">
          <div className="flex flex-col items-center">
            <Bed size={18} className="text-gold mb-1" />
            <span className="text-xs text-gray-600">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center border-x border-black/5">
            <Bath size={18} className="text-gold mb-1" />
            <span className="text-xs text-gray-600">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center">
            <Move size={18} className="text-gold mb-1" />
            <span className="text-xs text-gray-600">{property.sqft} sqft</span>
          </div>
        </div>

        <Link
          href={`/properties/${property.id}`}
          className="block w-full text-center py-3 rounded-xl border border-gold/30 text-gold hover:bg-gold hover:text-foreground transition-all duration-300 font-semibold"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
