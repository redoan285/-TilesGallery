"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import tilesData from "@/data/tiles.json";
import { authClient } from "@/lib/auth-client";
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Tag, 
  Maximize2, 
  Ruler, 
  Package, 
  ShieldCheck 
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function TileDetailsPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  // Handle Loading State
  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // Handle Auth Redirect
  if (!session) {
    router.push("/login");
    return null;
  }

  const tile = tilesData.find((t) => t.id === params.id);

  if (!tile) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center p-4">
           <h1 className="text-4xl font-bold mb-4">Tile Not Found</h1>
           <Link href="/all-tiles" className="btn btn-primary">Back to Gallery</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-base-50">
      <Navbar />
      <main className="flex-grow py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <Link 
            href="/all-tiles" 
            className="inline-flex items-center gap-2 text-base-content/50 hover:text-primary transition-colors mb-8 font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to All Tiles
          </Link>

          <div className="bg-base-100 rounded-[2.5rem] shadow-2xl overflow-hidden border border-base-200">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side: Visuals */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 md:p-8 lg:p-12"
              >
                <div className="relative group rounded-3xl overflow-hidden aspect-square shadow-xl bg-base-200">
                  <img
                    src={tile.image}
                    alt={tile.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                     <button className="btn btn-circle btn-lg bg-white/20 backdrop-blur-md border-none text-white hover:bg-white/40">
                        <Maximize2 className="w-8 h-8" />
                     </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-6">
                   {[1, 2, 3].map((i) => (
                      <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary transition-all cursor-pointer bg-base-200">
                         <img src={tile.image} className="w-full h-full object-cover opacity-60 hover:opacity-100" />
                      </div>
                   ))}
                </div>
              </motion.div>

              {/* Right Side: Info */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-8 md:p-12 lg:p-16 flex flex-col bg-base-200/30"
              >
                <div className="flex items-center gap-2 mb-4">
                   <div className="badge badge-primary font-bold px-4 py-3">{tile.category}</div>
                   {tile.inStock ? (
                      <div className="badge badge-success badge-outline font-bold px-4 py-3 gap-2">
                        <CheckCircle2 className="w-4 h-4" /> In Stock
                      </div>
                   ) : (
                      <div className="badge badge-error badge-outline font-bold px-4 py-3 gap-2">
                        <XCircle className="w-4 h-4" /> Out of Stock
                      </div>
                   )}
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  {tile.title}
                </h1>
                
                <div className="flex items-baseline gap-2 mb-8">
                   <span className="text-4xl font-black text-primary">${tile.price}</span>
                   <span className="text-lg text-base-content/50">/ {tile.dimensions}</span>
                </div>

                <div className="space-y-6 mb-10">
                   <div>
                      <h3 className="font-bold uppercase tracking-widest text-xs text-base-content/40 mb-3">Description</h3>
                      <p className="text-base-content/70 leading-relaxed text-lg">
                        {tile.description}
                      </p>
                   </div>

                   <div className="grid grid-cols-2 gap-6 py-8 border-y border-base-200">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-base-100 rounded-xl flex items-center justify-center shadow-sm">
                            <Ruler className="w-6 h-6 text-primary" />
                         </div>
                         <div>
                            <p className="text-xs font-bold text-base-content/40 uppercase">Dimensions</p>
                            <p className="font-bold">{tile.dimensions}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-base-100 rounded-xl flex items-center justify-center shadow-sm">
                            <Package className="w-6 h-6 text-primary" />
                         </div>
                         <div>
                            <p className="text-xs font-bold text-base-content/40 uppercase">Material</p>
                            <p className="font-bold">{tile.material}</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="mb-10">
                   <h3 className="font-bold uppercase tracking-widest text-xs text-base-content/40 mb-4">Tags</h3>
                   <div className="flex flex-wrap gap-2">
                      {tile.tags?.map((tag) => (
                        <div key={tag} className="flex items-center gap-1.5 px-4 py-2 bg-base-100 rounded-full text-sm font-semibold border border-base-200 shadow-sm">
                           <Tag className="w-3 h-3 text-primary" />
                           {tag}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="mt-auto space-y-4">
                   <button 
                    disabled={!tile.inStock}
                    className="btn btn-primary btn-lg w-full rounded-2xl shadow-xl shadow-primary/20 text-lg h-16"
                   >
                     Add to Project
                   </button>
                   <div className="flex items-center justify-center gap-6 text-xs font-bold text-base-content/40 uppercase">
                      <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Genuine Quality</div>
                      <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Eco Friendly</div>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
