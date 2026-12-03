"use client";

import { useState } from "react";
import { HeroHeader } from "@/components/ui/HeroHeader";
import { useSeo } from "@/lib/useSeo";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
const pool1 = "/images/farm-stay-with-swimming-pool-bangalore_1773399820188.webp";
const pool2 = "/images/virama-farm-stay-gazebo_1773399838748.webp";
const room1 = "/images/room_1_1773399966970.webp";
const room2 = "/images/room2_1773399947852.webp";
const room3 = "/images/room3_1773399941455.webp";
const room4 = "/images/room4_1773399944785.webp";
const farmStayRoom = "/images/farm-stay-room_1773399950983.webp";
const bunkerRoom3 = "/images/bunker-room-3_1773399956448.webp";
const livingRoom1 = "/images/living-room-1_1773399970471.webp";
const livingRoom2 = "/images/living-room-2_1773399959350.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const farmEntrance = "/images/farm-stay-entrance_1773400174119.webp";
const farmStairs = "/images/farm-stay-bangalore_1773400177306.webp";
const farmRocks = "/images/farm-stay-activity-1_1773400180154.webp";
const farmPool = "/images/farm-stay-with-swimming-pool_1773400186963.webp";
const farmPath = "/images/Gazebo-washroom-virama-farm-stay_1773400190782.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const eventsImg = "/images/events-virama-farm-stay.webp";
const galleryHero = "/images/farm-stay-with-swimming-pool_1773400593714.webp";
const galleryHeroMobile = "/images/farm-stay-with-swimming-pool_1773400593714-mobile.webp";

const photos = [
  { id: 1,  category: "Pool",   src: pool1,        alt: "24hr sand-filtered pool at Virama Farm Stay near Bangalore, Magadi Taluk Karnataka" },
  { id: 2,  category: "Rooms",  src: room1,        alt: "AC king room with canopy bed at Virama Farm Stay, 45km from Bangalore" },
  { id: 3,  category: "Food",   src: foodImg,      alt: "Farm-fresh home-cooked meals served at Virama Farm Stay, Magadi Taluk near Bangalore" },
  { id: 4,  category: "Farm",   src: farmEntrance, alt: "Entrance gate of Virama Farm Stay, Thorechannohalli, Magadi, Karnataka — 45km from Bangalore" },
  { id: 5,  category: "Bonfire",src: bonfireImg,   alt: "Nightly bonfire by the pool at Virama Farm Stay near Bangalore — included every evening" },
  { id: 6,  category: "Events", src: eventsImg,    alt: "Outdoor event and dining setup at Virama Farm Stay near Bangalore for groups up to 35" },
  { id: 7,  category: "Pool",   src: pool2,        alt: "Gazebo at Virama Farm Stay, Magadi Taluk Karnataka — farm stay near Bangalore" },
  { id: 8,  category: "Farm",   src: farmStairs,   alt: "Farm trail through areca nut trees at Virama Farm Stay, 3-acre farm near Bangalore" },
  { id: 9,  category: "Rooms",  src: room2,        alt: "King room with blue macramé decor at Virama Farm Stay near Bangalore" },
  { id: 10, category: "Rooms",  src: room3,        alt: "King room with red curtains and vine canopy at Virama Farm Stay near Bangalore" },
  { id: 11, category: "Rooms",  src: room4,        alt: "King room with leaf canopy and macramé wall art at Virama Farm Stay near Bangalore" },
  { id: 12, category: "Rooms",  src: farmStayRoom, alt: "King room with LED mirror at Virama Farm Stay, farm stay accommodation near Bangalore" },
  { id: 13, category: "Rooms",  src: bunkerRoom3,  alt: "10-bed bunker dormitory room at Virama Farm Stay near Bangalore, ideal for friend groups" },
  { id: 14, category: "Rooms",  src: livingRoom1,  alt: "Common living area and lounge at Virama Farm Stay, Magadi Taluk near Bangalore" },
  { id: 15, category: "Rooms",  src: livingRoom2,  alt: "Pallet furniture lounge at Virama Farm Stay near Bangalore — indoor relaxation area" },
  { id: 16, category: "Farm",   src: farmRocks,    alt: "Rock steps through the 3-acre farm at Virama Farm Stay, Magadi Taluk Karnataka" },
  { id: 17, category: "Farm",   src: farmPool,     alt: "Open farm grounds with pool view at Virama Farm Stay near Bangalore — 4,000 trees on 3 acres" },
  { id: 18, category: "Farm",   src: farmPath,     alt: "Garden walkway and gazebo washroom at Virama Farm Stay, Magadi Taluk near Bangalore" },
];

const categories = ["All", "Pool", "Rooms", "Food", "Farm", "Bonfire", "Events"];

export default function Gallery() {
  useSeo({
    title: "Virama Farm Stay Photo Gallery — Pool, Rooms, Food & Farm | Near Bangalore",
    description: "Browse photos of Virama Farm Stay near Bangalore — 24hr sand-filtered pool, gazebo, AC rooms, farm-fresh meals, bonfire, and 3 acres of nature. 4.8★ on Google.",
    canonicalPath: "/gallery",
  });
  const [filter, setFilter] = useState("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; alt: string } | null>(null);

  const filteredPhotos = filter === "All" ? photos : photos.filter(p => p.category === filter);

  return (
    <main className="w-full pb-24 bg-background min-h-screen">
      <HeroHeader
        title="Photo Gallery"
        subtitle="Take a visual tour of our lush 20+ guest property."
        imageSrc={galleryHero}
        mobileSrc={galleryHeroMobile}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all duration-300",
                filter === cat 
                  ? "bg-primary text-white shadow-md" 
                  : "bg-white text-primary border border-border/60 hover:bg-secondary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-ish Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredPhotos.map((photo) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={photo.id}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-secondary"
                onClick={() => setLightboxPhoto({ src: photo.src, alt: photo.alt })}
              >
                <img 
                  src={photo.src} 
                  alt={photo.alt} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" width="1200" height="800" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="text-white w-10 h-10" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-medium">{photo.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setLightboxPhoto(null)}
            >
              <X className="w-10 h-10" />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxPhoto.src} 
              alt={lightboxPhoto.alt}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
