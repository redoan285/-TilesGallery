import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TileCard from "@/components/TileCard";
import tilesData from "@/data/tiles.json";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredTiles = tilesData.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Marquee />
        <Hero />

        {/* Featured Tiles Section */}
        <section className="py-24 bg-base-100">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 text-center md:text-left">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-balance">
                  The Top Featured <span className="text-primary">Tiles</span>
                </h2>
                <p className="text-base-content/60 max-w-xl text-lg">
                  Explore our most popular selections, chosen for their exceptional quality and timeless design.
                </p>
              </div>
              <Link href="/all-tiles" className="btn btn-outline btn-lg group rounded-full px-8">
                See All Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredTiles.map((tile) => (
                <TileCard key={tile.id} tile={tile} />
              ))}
            </div>
            
            <div className="mt-16 text-center lg:hidden">
               <Link href="/all-tiles" className="btn btn-primary btn-wide rounded-full">
                View More
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-24 bg-base-200">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="p-8 bg-base-100 rounded-3xl shadow-xl hover:scale-105 transition-transform border border-base-200">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 20.944a11.955 11.955 0 01-8.618-3.04 11.952 11.952 0 0012-12.8m0 0a11.955 11.955 0 018.618 3.04 11.952 11.952 0 001.382 11.952" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Premium Quality</h3>
                <p className="text-base-content/60">We source only the finest materials from around the world.</p>
              </div>

              <div className="p-8 bg-base-100 rounded-3xl shadow-xl hover:scale-105 transition-transform border border-base-200">
                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Fast Delivery</h3>
                <p className="text-base-content/60">Global shipping with real-time tracking for every order.</p>
              </div>

              <div className="p-8 bg-base-100 rounded-3xl shadow-xl hover:scale-105 transition-transform border border-base-200">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Expert Support</h3>
                <p className="text-base-content/60">Our design team is ready to help you with your project.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
