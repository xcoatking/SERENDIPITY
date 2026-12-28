"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

// --- TYPES & INTERFACES ---
interface Product {
  id: string;
  title: string;
  category: string;
  price: string;
  image: string;
  desc: string;
}

interface CartItem {
  product: Product;
  quantity: number;
  personalNote: string;
  encasing: string;
  extraCost: number;
}

// --- MOCK PRODUCT DATABASE WITH PREMIUM LUXURY IMAGERY ---
const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Forever Crimson Velvet Bouquet",
    category: "Bouquets",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=1200&auto=format&fit=crop",
    desc: "Luxury handcrafted paper roses engineered down to the millimeter. Scented with premium deep-extraction rose oils.",
  },
  {
    id: "2",
    title: "Eternal Interlocking Heart Quilling",
    category: "Quilling",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1561715276-a2d087060f1d?q=80&w=1200&auto=format&fit=crop",
    desc: "Intricately coiled paper filaments composing an emotional legacy art frame. Features custom modern script background lettering.",
  },
  {
    id: "3",
    title: "Stardust Memory Glow Terrarium",
    category: "LED Gifts",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?q=80&w=1200&auto=format&fit=crop",
    desc: "Warm ambient constellation LED wire array micro-suspended inside an architectural hand-blown premium display container.",
  },
  {
    id: "4",
    title: "Pastel Blush Blossom Array",
    category: "Bouquets",
    price: "₹1,599",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1200&auto=format&fit=crop",
    desc: "A soft arrangement of origami cherry blossoms and luxury hydrangeas perfect for modern workspaces and premium desks.",
  },
  {
    id: "5",
    title: "Golden Hour Symphony Monogram",
    category: "Quilling",
    price: "₹1,199",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    desc: "Custom initials rendered entirely through structured metallic quilling techniques under premium UV preservation museum glass.",
  },
  {
    id: "6",
    title: "Infinity Twilight Projection Frame",
    category: "LED Gifts",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=1200&auto=format&fit=crop",
    desc: "Laser-etched crystal panel illuminated by dynamic warm-glow solid walnut bases mapping shadows of custom vectors.",
  }
];

const CATEGORIES = ["All", "Bouquets", "Quilling", "LED Gifts"];

interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

function ActionButton({ onClick, children }: ActionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ outline: "none", boxShadow: "none" }}
      className="mt-10 px-10 py-4 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm font-medium tracking-wider uppercase relative overflow-hidden group transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(255,255,255,0.25)]"
    >
      <span className="relative z-10 text-white group-hover:text-rose-900 transition-colors duration-300 select-none">
        {children}
      </span>
      <div className="absolute bottom-0 left-0 w-full h-0 bg-white z-0 transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:h-full" />
    </motion.button>
  );
}

// Micro Atmospheric Particle Background Component
function FloatingMolecules() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-gradient-to-tr from-rose-300/40 to-amber-200/30 blur-[1px]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<"home" | "store">("home");
  const [activeSection, setActiveSection] = useState<"home" | "store" | "craftsmanship" | "about">("home");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Customization Checkout States
  const [isCheckoutActive, setIsCheckoutActive] = useState(false);
  const [personalNote, setPersonalNote] = useState("");
  const [encasing, setEncasing] = useState("Standard Serendipity Blush Giftbox wrapper");

  // Real E-commerce Ecosystem States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]); // Array of product IDs

  // Immersive Pan Lightbox Coordinates
  const [isImageLightboxOpen, setIsImageLightboxOpen] = useState(false);
  const [panY, setPanY] = useState(0);
  const lightboxContainerRef = useRef<HTMLDivElement>(null);

  // Reset scroll to top immediately whenever activeView switches
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (activeView === "store") {
      setActiveSection("store");
    } else {
      setActiveSection("home");
    }
  }, [activeView]);

  // Handle active navigation item highlighter on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolledPastHero(scrollY > 600);

      if (activeView === "home") {
        const craftsmanshipSection = document.getElementById("craftsmanship");
        const aboutSection = document.getElementById("about");

        if (aboutSection && scrollY >= aboutSection.offsetTop - 300) {
          setActiveSection("about");
        } else if (craftsmanshipSection && scrollY >= craftsmanshipSection.offsetTop - 300) {
          setActiveSection("craftsmanship");
        } else {
          setActiveSection("home");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeView]);

  useEffect(() => {
    if (selectedProduct || isImageLightboxOpen || isCartOpen || isWishlistOpen || isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProduct, isImageLightboxOpen, isCartOpen, isWishlistOpen, isMobileMenuOpen]);

  const scrollToSection = (section: "home" | "craftsmanship" | "about") => {
    setIsMobileMenuOpen(false);
    if (activeView !== "home") {
      setActiveView("home");
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
        setActiveSection(section);
      }, 100);
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      if (isImageLightboxOpen && lightboxContainerRef.current) {
        const bounds = lightboxContainerRef.current.getBoundingClientRect();
        const relativeY = e.clientY - bounds.top;
        const percentageY = Math.max(0, Math.min(1, relativeY / bounds.height));
        const computedPan = (percentageY - 0.5) * -44;
        setPanY(computedPan);
      }
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [isImageLightboxOpen]);

  const filteredProducts = PRODUCTS.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  const isLightNavbarTheme = activeView === "store" || isScrolledPastHero;
  
  const navBgColor = isLightNavbarTheme 
    ? "bg-white/80 backdrop-blur-md border-rose-100 shadow-sm" 
    : "bg-black/10 backdrop-blur-md border-white/5";
      
  const navTitleColor = isLightNavbarTheme ? "text-rose-800" : "text-white";

  // Function helper to dynamically map pure nav link text colors correctly
  const getNavLinkClass = (sectionKey: "home" | "store" | "craftsmanship" | "about") => {
    const isActive = activeSection === sectionKey;
    if (isLightNavbarTheme) {
      return isActive 
        ? "text-rose-600 font-bold transition-colors duration-300" 
        : "text-rose-900/70 hover:text-rose-600 transition-colors duration-300";
    } else {
      return isActive 
        ? "text-rose-200 font-bold transition-colors duration-300" 
        : "text-white hover:text-rose-100 transition-colors duration-300";
    }
  };

  const renderLoaderContent = () => (
    <div className="absolute inset-0 w-screen h-screen flex flex-col items-center justify-center bg-[#0a0507]">
      <div className="absolute w-[500px] h-[500px] bg-rose-500/10 blur-[150px] rounded-full top-1/3 left-1/4" />
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h2 className="text-amber-200/40 text-[10px] uppercase tracking-[8px] font-medium font-sans mb-1 block w-full">Experience</h2>
        <h1 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-100 tracking-wider font-light block w-full">Serendipity</h1>
        <p className="text-rose-300/60 text-xs italic tracking-widest font-serif mt-1 mb-8 block w-full">by Kalakaars</p>
        <div className="w-52 relative pt-2 flex flex-col items-center">
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden relative">
            <motion.div 
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{ repeat: Infinity, duration: 0.85, ease: "easeInOut" }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-rose-400 to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Computed dynamic values for checkout calculations
  const baseNumericPrice = selectedProduct ? parseInt(selectedProduct.price.replace(/[^\d]/g, ""), 10) : 0;
  const packageUpgradeCost = encasing.includes("+₹250") ? 250 : encasing.includes("+₹199") ? 199 : 0;
  const totalCalculatedCost = baseNumericPrice + packageUpgradeCost;

  // Toggle Wishlist handler & automatically open drawer on add
  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (!exists) {
        setIsWishlistOpen(true);
        return [...prev, id];
      } else {
        return prev.filter((item) => item !== id);
      }
    });
  };

  // Add Item to Sidebar Cart Array
  const addItemToCart = (product: Product, note: string, wrapping: string, extra: number) => {
    const newItem: CartItem = {
      product,
      quantity: 1,
      personalNote: note,
      encasing: wrapping,
      extraCost: extra
    };
    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  // Handle viewing specific product details safely from Cart or Wishlist drawers
  const viewProductDetailsDirectly = (product: Product) => {
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsCheckoutActive(false);
    setIsImageLightboxOpen(false);
    setSelectedProduct(product);
  };

  // Calculate Subtotal for entire Cart drawer
  const getCartSubtotal = () => {
    return cart.reduce((accum, item) => {
      const basePrice = parseInt(item.product.price.replace(/[^\d]/g, ""), 10);
      return accum + (basePrice + item.extraCost) * item.quantity;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-white overflow-x-hidden text-rose-950 relative select-none">
      
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb {
          background: rgba(190, 24, 74, 0.25);
          border-radius: 20px;
          border: 2px solid transparent;
          background-clip: padding-box;
          transition: background 0.3s ease;
        }
        ::-webkit-scrollbar-thumb:hover { background: rgba(190, 24, 74, 0.45); }
        .studio-overlay-scroll::-webkit-scrollbar-thumb { background: rgba(190, 24, 74, 0.2) !important; border-radius: 20px; }
      `}} />

      {/* AMBIENT CURSOR LAYER */}
      <div
        className="fixed top-0 left-0 w-40 h-40 rounded-full pointer-events-none z-50 hidden md:block"
        style={{
          background: isLightNavbarTheme 
            ? "radial-gradient(circle, rgba(244,63,94,0.15) 0%, rgba(255,255,255,0) 70%)"
            : "radial-gradient(circle, rgba(255,143,177,0.3) 0%, rgba(255,255,255,0) 70%)",
          transform: `translate(${cursorPos.x - 80}px, ${cursorPos.y - 80}px)`,
          filter: "blur(30px)",
          transition: "transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      ></div>

      {/* SEAMLESS SPLIT SCREEN LOADER OVERLAY */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="split-loader-wrapper"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.2 }}
            className="fixed inset-0 z-50 overflow-hidden select-none bg-[#0a0507]"
          >
            <motion.div
              initial={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.95, ease: [0.76, 0, 0.18, 1], delay: 0.05 }}
              className="absolute left-0 top-0 w-full h-full z-20 overflow-hidden"
              style={{ clipPath: "polygon(0% 0%, 50% 0%, 46% 16%, 52% 35%, 43% 52%, 49% 71%, 40% 88%, 47% 100%, 0% 100%)" }}
            >
              {renderLoaderContent()}
            </motion.div>

            <motion.div
              initial={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.95, ease: [0.76, 0, 0.18, 1], delay: 0.05 }}
              className="absolute left-0 top-0 w-full h-full z-20 overflow-hidden"
              style={{ clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 47% 100%, 40% 88%, 49% 71%, 43% 52%, 52% 35%, 46% 16%)" }}
            >
              {renderLoaderContent()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      {!loading && (
        <nav
          style={{ top: "var(--preview-bar-h, 0px)" }}
          className={`fixed left-0 w-full z-40 border-b transition-all duration-500 ${navBgColor}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 py-4 md:py-5">
            <h1 
              onClick={() => { setSelectedProduct(null); setIsMobileMenuOpen(false); scrollToSection("home"); }}
              style={{ outline: "none", WebkitTapHighlightColor: "transparent" }}
              className={`text-xl md:text-2xl font-serif tracking-wide transition-colors duration-500 cursor-pointer select-none ${navTitleColor}`}
            >
              It&apos;s Serendipity
            </h1>
            
            <div className="hidden md:flex gap-6 text-xs uppercase tracking-[3px] items-center">
              <button onClick={() => { setSelectedProduct(null); scrollToSection("home"); }} className={getNavLinkClass("home")}>Home</button>
              <button onClick={() => setActiveView("store")} className={getNavLinkClass("store")}>Collection</button>
              <button onClick={() => scrollToSection("craftsmanship")} className={getNavLinkClass("craftsmanship")}>Craftsmanship</button>
              <button onClick={() => scrollToSection("about")} className={getNavLinkClass("about")}>About</button>
              
              <div className={`flex items-center gap-4 ml-4 pl-5 h-5 border-l transition-colors duration-500 ${isLightNavbarTheme ? 'border-rose-200' : 'border-white/40'}`}>
                <button 
                  onClick={() => setIsWishlistOpen(true)} 
                  className={`p-1 relative flex items-center ${isLightNavbarTheme ? 'text-rose-900/70 hover:text-rose-600' : 'text-white hover:text-rose-100'}`} 
                  aria-label="Wishlist"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill={wishlist.length > 0 ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-5 h-5 ${wishlist.length > 0 ? "text-rose-600 animate-pulse" : ""}`}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                  {wishlist.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-rose-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-md shadow-rose-600/30">
                      {wishlist.length}
                    </span>
                  )}
                </button>
                <button className={`p-1 ${isLightNavbarTheme ? 'text-rose-900/70 hover:text-rose-600' : 'text-white hover:text-rose-100'}`} aria-label="Login">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
                </button>
                <button 
                  onClick={() => setIsCartOpen(true)} 
                  className={`p-1 relative flex items-center ${isLightNavbarTheme ? 'text-rose-900/70 hover:text-rose-600' : 'text-white hover:text-rose-100'}`} 
                  aria-label="Cart"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-rose-700 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-md">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* MOBILE ICONS + MENU TOGGLE */}
            <div className="flex md:hidden items-center gap-2.5">
              <button 
                type="button"
                onClick={() => { setIsMobileMenuOpen(false); setIsWishlistOpen(true); }} 
                className={`p-1.5 relative flex items-center ${isLightNavbarTheme ? 'text-rose-900/80 hover:text-rose-600' : 'text-white hover:text-rose-100'}`} 
                aria-label="Wishlist"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill={wishlist.length > 0 ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-5 h-5 ${wishlist.length > 0 ? "text-rose-600" : ""}`}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button 
                type="button"
                onClick={() => { setIsMobileMenuOpen(false); setIsCartOpen(true); }} 
                className={`p-1.5 relative flex items-center ${isLightNavbarTheme ? 'text-rose-900/80 hover:text-rose-600' : 'text-white hover:text-rose-100'}`} 
                aria-label="Cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-700 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                  isLightNavbarTheme
                    ? "text-rose-900 border-rose-200 bg-rose-50/70"
                    : "text-white border-white/25 bg-white/10"
                }`}
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className={`md:hidden overflow-hidden border-t backdrop-blur-md ${
                  isLightNavbarTheme
                    ? "bg-white/95 border-rose-100 text-rose-950"
                    : "bg-[#0b0708]/95 border-white/10 text-white"
                }`}
              >
                <div className="flex flex-col px-6 py-5 gap-4 text-xs uppercase tracking-[3px]">
                  <button type="button" onClick={() => { setSelectedProduct(null); scrollToSection("home"); }} className={`text-left py-1 ${getNavLinkClass("home")}`}>Home</button>
                  <button type="button" onClick={() => { setActiveView("store"); setIsMobileMenuOpen(false); }} className={`text-left py-1 ${getNavLinkClass("store")}`}>Collection</button>
                  <button type="button" onClick={() => scrollToSection("craftsmanship")} className={`text-left py-1 ${getNavLinkClass("craftsmanship")}`}>Craftsmanship</button>
                  <button type="button" onClick={() => scrollToSection("about")} className={`text-left py-1 ${getNavLinkClass("about")}`}>About</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )}

      {/* WORKSPACE VIEWS */}
      {!loading && (
        <AnimatePresence mode="wait">
          {activeView === "home" && (
            <motion.div key="view-home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
                <video autoPlay loop muted playsInline className="absolute w-full h-full object-cover">
                  <source src="/flowers.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
                <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center items-center h-full px-8 text-center">
                  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
                    <h1 className="text-6xl md:text-8xl font-serif text-white drop-shadow-2xl tracking-wide leading-tight">Serendipity</h1>
                    <p className="mt-3 text-2xl md:text-3xl text-rose-200 tracking-[8px] uppercase font-light">by Kalakaars</p>
                    <p className="mt-8 max-w-xl text-lg md:text-xl text-gray-200 leading-relaxed font-light drop-shadow">
                      Crafted with love for your loved ones. Handcrafted emotional gifts engineered to last a lifetime.
                    </p>
                    <ActionButton onClick={() => setActiveView("store")}>Explore Collection</ActionButton>
                  </motion.div>
                </div>
              </section>

              <section id="store-preview" className="px-6 md:px-20 py-32 relative z-20 bg-white">
                <div className="text-center mb-20">
                  <h2 className="text-4xl md:text-5xl font-serif text-rose-700">Handmade With Emotions</h2>
                  <div className="w-24 h-[2px] bg-rose-300 mx-auto mt-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
                  {PRODUCTS.slice(0, 3).map((item) => (
                    <div key={item.id} className="bg-white rounded-[35px] shadow-2xl overflow-hidden hover:-translate-y-3 transition-all duration-500 group border border-rose-100">
                      <div className="overflow-hidden h-72">
                        <img src={item.image} alt={item.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="p-8 text-center">
                        <h3 className="text-xl font-serif text-rose-950 group-hover:text-rose-700 transition-colors">{item.title}</h3>
                        <p className="mt-2 text-rose-800/60 tracking-wide">Available in Vault</p>
                        <button onClick={() => setActiveView("store")} className="mt-6 px-8 py-2.5 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors duration-300 shadow-sm">Explore Store</button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CRAFTSMANSHIP */}
              <section id="craftsmanship" className="px-6 md:px-20 py-32 relative z-20 bg-gradient-to-b from-white to-pink-50/30 border-t border-rose-100/30">
                <div className="text-center mb-20">
                  <span className="text-xs uppercase tracking-[6px] text-rose-500 font-bold block mb-2">The Philosophy of Form</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-rose-700">The Art of Pure Craftsmanship</h2>
                  <div className="w-24 h-[2px] bg-rose-300 mx-auto mt-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                  <div className="text-center space-y-4 px-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100 shadow-inner text-xl font-serif font-light">01</div>
                    <h3 className="text-xl font-serif text-rose-950 font-medium">Bespoke Millimeter Precision</h3>
                    <p className="text-sm text-rose-900/70 font-light leading-relaxed">
                      Every filament curve is deliberate. Our micro-folds and measurements are handled down to the millimeter to ensure structurally flawless preservation frames.
                    </p>
                  </div>
                  <div className="text-center space-y-4 px-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100 shadow-inner text-xl font-serif font-light">02</div>
                    <h3 className="text-xl font-serif text-rose-950 font-medium">Museum UV Preservation</h3>
                    <p className="text-sm text-rose-900/70 font-light leading-relaxed">
                      We utilize archival high-density paper and premium museum-grade protective elements designed to block destructive atmospheric damage for structural lifetime eternity anchors.
                    </p>
                  </div>
                  <div className="text-center space-y-4 px-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100 shadow-inner text-xl font-serif font-light">03</div>
                    <h3 className="text-xl font-serif text-rose-950 font-medium">Olfactory Deep Extraction</h3>
                    <p className="text-sm text-rose-900/70 font-light leading-relaxed">
                      Infusing genuine sensory memories into tactile physical elements. Our floral variants come meticulously scented with rare deep-extraction essential oils.
                    </p>
                  </div>
                </div>
              </section>

              {/* TESTIMONIALS */}
              <section id="testimonials" className="px-6 md:px-20 py-32 relative z-20 bg-white border-t border-rose-100/40">
                <div className="text-center mb-20">
                  <span className="text-xs uppercase tracking-[6px] text-rose-500 font-bold block mb-2">Shared Chronicles</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-rose-700">Testimonials From Our Vault</h2>
                  <div className="w-24 h-[2px] bg-rose-300 mx-auto mt-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                  <div className="p-8 rounded-[32px] bg-gradient-to-br from-white to-rose-50/30 border border-rose-100/40 shadow-xl flex flex-col justify-between">
                    <p className="text-rose-950/80 text-sm font-light italic leading-relaxed">
                      "The interlocking quilling layout arrived safely inside its mahogany wrapper. It perfectly mapped our anniversary timelines into visual legacy script lettering. Incredible preservation craftsmanship from the Kalakaars."
                    </p>
                    <div className="mt-6 border-t border-rose-100/40 pt-4">
                      <h4 className="font-serif text-sm font-medium text-rose-950">Aria Malhotra</h4>
                      <p className="text-[10px] uppercase tracking-widest text-rose-600 font-semibold mt-0.5">Verified Patron</p>
                    </div>
                  </div>
                  <div className="p-8 rounded-[32px] bg-gradient-to-br from-white to-rose-50/30 border border-rose-100/40 shadow-xl flex flex-col justify-between">
                    <p className="text-rose-950/80 text-sm font-light italic leading-relaxed">
                      "I ordered the Forever Crimson Velvet Bouquet for our modern studio desk workspace. The ambient scenting is deeply delicate and real, and the structural paper engineered petals are absolute fine luxury artwork."
                    </p>
                    <div className="mt-6 border-t border-rose-100/40 pt-4">
                      <h4 className="font-serif text-sm font-medium text-rose-950">Rohan Kapoor</h4>
                      <p className="text-[10px] uppercase tracking-widest text-rose-600 font-semibold mt-0.5">Verified Patron</p>
                    </div>
                  </div>
                  <div className="p-8 rounded-[32px] bg-gradient-to-br from-white to-rose-50/30 border border-rose-100/40 shadow-xl flex flex-col justify-between">
                    <p className="text-rose-950/80 text-sm font-light italic leading-relaxed">
                      "The constellation LED wire terrarium creates a warm twilight glow in our lounge room. It captures architectural vectors beautifully. Beyond thrilled to explore the core memory anchors offered by House of Serendipity."
                    </p>
                    <div className="mt-6 border-t border-rose-100/40 pt-4">
                      <h4 className="font-serif text-sm font-medium text-rose-950">Meera Sen</h4>
                      <p className="text-[10px] uppercase tracking-widest text-rose-600 font-semibold mt-0.5">Verified Patron</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* CUSTOM ORDER EXPERIENCE */}
              <section id="custom-experience" className="px-6 md:px-20 py-32 relative z-20 bg-gradient-to-b from-white to-rose-50/20 border-t border-rose-100/40">
                <div className="max-w-5xl mx-auto rounded-[40px] bg-gradient-to-tr from-[#0f0a0c] via-[#1c1216] to-[#0a0507] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-white/5">
                  <div className="absolute w-[400px] h-[400px] bg-rose-500/10 blur-[150px] rounded-full -top-40 -right-40 pointer-events-none" />
                  <div className="absolute w-[400px] h-[400px] bg-amber-500/5 blur-[150px] rounded-full -bottom-40 -left-40 pointer-events-none" />
                  
                  <span className="text-[10px] uppercase tracking-[6px] text-rose-300 font-bold block mb-3">Bespoke Commissions</span>
                  <h2 className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-100 font-light tracking-wide leading-tight">
                    Custom Order Experience
                  </h2>
                  <div className="w-16 h-[1.5px] bg-rose-400/60 mx-auto mt-4 mb-6" />
                  <p className="text-sm md:text-base text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                    Have an emotional narrative line or specific vector mapping in mind? Our master collective of paper engineering studio artists can map custom inscriptions, structural calligraphy fonts, and dedicated dimension displays built to your precise creative benchmarks.
                  </p>
                  
                  <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button 
                      onClick={() => alert("Bespoke Consultations Routing Logged.\n\nOur head artist will coordinate secure inbox channels within 24 hours.")}
                      className="px-10 py-4 rounded-full bg-white text-rose-950 font-semibold uppercase text-xs tracking-widest shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    >
                      Commission Studio Art
                    </button>
                    <button 
                      onClick={() => setActiveView("store")}
                      className="px-10 py-4 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium uppercase text-xs tracking-widest transition-colors duration-300"
                    >
                      Browse Existing Vault
                    </button>
                  </div>
                </div>
              </section>

              <section id="about" className="py-32 px-6 md:px-20 bg-gradient-to-br from-white via-rose-50/30 to-pink-50/20 relative z-20 border-t border-rose-100/40">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative group">
                    <div className="absolute inset-0 bg-rose-200 rounded-[40px] transform rotate-3 scale-95 group-hover:rotate-1 transition-transform duration-500 shadow-xl" />
                    <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border border-rose-100">
                      <img src="https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=1887&auto=format&fit=crop" alt="Artisan Craftsmanship" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" />
                    </div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-8">
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-[6px] text-rose-500 font-bold block">The Kalakaar Legacy</span>
                      <h2 className="text-4xl md:text-5xl font-serif text-rose-950 leading-tight">Behind the Folds of Serendipity</h2>
                      <div className="w-16 h-[2px] bg-rose-400 mt-2" />
                    </div>
                    <p className="text-base text-rose-900/80 font-light leading-relaxed">
                      At Serendipity, our collective of specialized paper-engineering artists—the <strong>Kalakaars</strong>—dedicate hundreds of precise individual manual folds to breathe permanent life into everyday expressions. What started as a tiny studio experiment quickly transformed into a landmark sanctuary for luxury custom visual tokens.
                    </p>
                    <p className="text-base text-rose-900/80 font-light leading-relaxed">
                      We intentionally steer away from fast factory manufacturing rows. Every single velvet rose petal curve, micro-soldered LED wire array, and hand-coiled typography line is built custom down to the millimeter from high-preservation raw mediums. We aren&apos;t simply making objects; we are handcrafting material eternity anchors for your closest core memories.
                    </p>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {activeView === "store" && (
            <motion.div key="view-store" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="pt-24 min-h-screen bg-white">
              <section className="max-w-7xl mx-auto pt-12 px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-serif text-rose-800 tracking-wide">The Serendipity Vault</h1>
                <div className="w-20 h-[1.5px] bg-rose-300 mx-auto mt-4" />
              </section>

              <section className="max-w-7xl mx-auto mt-12 px-8 flex justify-center gap-3 overflow-x-auto pb-4 scrollbar-none">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all duration-300 font-medium whitespace-nowrap ${
                      selectedCategory === cat ? "bg-rose-600 text-white shadow-lg" : "bg-rose-50 text-rose-900 hover:bg-rose-100/50 border border-rose-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </section>

              <main className="max-w-7xl mx-auto mt-12 px-8 pb-20">
                <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <motion.div
                        layout key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsCheckoutActive(false);
                          setIsImageLightboxOpen(false);
                        }}
                        className="bg-white rounded-[32px] shadow-xl overflow-hidden hover:-translate-y-2 transition-all duration-500 border border-rose-100 cursor-pointer group flex flex-col h-full"
                      >
                        <div className="overflow-hidden h-72 w-full relative">
                          <img src={product.image} alt={product.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="p-8 flex flex-col justify-between flex-grow text-center">
                          <div>
                            <h3 className="text-xl font-serif text-rose-950 group-hover:text-rose-700 transition-colors">{product.title}</h3>
                            <p className="mt-2 text-rose-600 font-semibold font-sans text-lg">{product.price}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </main>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* --- FULL PAGE IMMERSIVE STUDIO PRODUCT OVERLAY --- */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 bg-white z-50 overflow-y-auto studio-overlay-scroll flex flex-col"
          >
            {/* STICKY TOP HAUTE COUTURE NAVBAR SECTION */}
            <div className="w-full px-8 py-5 border-b border-rose-100 bg-white/90 backdrop-blur-md flex items-center justify-between sticky top-0 z-40 shadow-sm">
              <button 
                onClick={() => {
                  if (isCheckoutActive) {
                    setIsCheckoutActive(false);
                  } else {
                    setSelectedProduct(null);
                  }
                }} 
                className="px-6 py-2.5 rounded-full border border-rose-300 text-rose-700 text-xs font-semibold uppercase tracking-widest hover:bg-rose-50 transition-colors flex items-center gap-2"
              >
                ← {isCheckoutActive ? "Back to Details" : "Return to Vault"}
              </button>
              <span className="text-sm font-serif italic text-rose-800/40">
                {isCheckoutActive ? "Serendipity Immersive Checkout Vault" : "Serendipity Premium Portfolio View"}
              </span>
              <span className="text-xs uppercase tracking-widest font-bold text-rose-700 bg-rose-50 px-4 py-1.5 rounded-full border border-rose-100">
                {selectedProduct.category}
              </span>
            </div>

            {/* DYNAMIC WORKSPACE ROUTER VIEW */}
            <div className="flex-1 w-full max-w-full flex flex-col relative">
              <AnimatePresence mode="wait">
                {!isCheckoutActive ? (
                  /* --- VIEW 1: IMMERSIVE STANDARD DETAILS FRAME --- */
                  <motion.div 
                    key="product-details-layout"
                    initial={{ opacity: 0, filter: "blur(4px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(4px)" }}
                    className="flex-1 flex flex-col lg:flex-row w-full"
                  >
                    {/* LEFT HALF IMAGE LAYOUT PANEL */}
                    <div 
                      onClick={() => setIsImageLightboxOpen(true)}
                      className="w-full lg:w-1/2 min-h-[55vh] lg:min-h-0 lg:h-[calc(100vh-82px)] bg-neutral-50 relative cursor-zoom-in overflow-hidden flex items-center justify-center border-r border-rose-100/30"
                    >
                      <img 
                        src={selectedProduct.image} 
                        alt={selectedProduct.title} 
                        className="w-full h-full object-cover pointer-events-none select-none"
                      />
                      <div className="absolute inset-0 bg-black/5 hover:bg-transparent transition-colors duration-300" />
                      <div className="absolute bottom-6 right-6 px-4 py-2 bg-rose-950/80 backdrop-blur-md rounded-lg text-rose-100 text-xs font-light tracking-wider flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.604 10.604zM10.5 7.5v6m3-3h-6" /></svg>
                        Click image to view full screen
                      </div>
                    </div>

                    {/* RIGHT HALF DETAILED CONTENT CONFIGURATOR WRAPPER */}
                    <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-between bg-gradient-to-br from-white via-white to-rose-50/10 relative">
                      <div className="space-y-8">
                        <div className="border-b border-rose-100 pb-6">
                          <h2 className="text-3xl md:text-5xl font-serif text-rose-950 tracking-wide leading-tight">
                            {selectedProduct.title}
                          </h2>
                          <p className="text-3xl font-light text-rose-600 mt-4 tracking-wide font-sans">
                            {selectedProduct.price}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-xs uppercase tracking-widest font-bold text-rose-400">The Artistry Narrative</h4>
                          <p className="text-base text-rose-900/80 leading-relaxed font-light">
                            {selectedProduct.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-10 border-t border-rose-100 mt-12">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => toggleWishlist(selectedProduct.id)}
                            className="p-4 rounded-full bg-rose-50 hover:bg-rose-100/70 text-rose-700 transition-colors border border-rose-200"
                            title="Toggle Wishlist Container"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill={wishlist.includes(selectedProduct.id) ? "#be184d" : "none"} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                          </button>

                          <button 
                            onClick={() => addItemToCart(selectedProduct, "", "Standard Serendipity Blush Giftbox wrapper", 0)}
                            className="p-4 rounded-full bg-rose-50 hover:bg-rose-100/70 text-rose-700 transition-colors border border-rose-200"
                            title="Add to Luxury Cart"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
                          </button>

                          <button 
                            onClick={() => setIsCheckoutActive(true)}
                            className="flex-1 py-4 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-bold text-xs uppercase tracking-[2px] shadow-xl shadow-rose-600/20 text-center transition-all"
                          >
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* --- VIEW 2: TRUE FULL-SCREEN CUSTOMIZER & CHECKOUT OVERLAY --- */
                  <motion.div 
                    key="checkout-customizer-layout"
                    initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex-1 w-full max-w-3xl mx-auto px-6 py-12 md:py-16 flex flex-col justify-between relative z-10"
                  >
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-400/5 blur-[120px] rounded-full pointer-events-none -z-10" />
                    <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-amber-300/5 blur-[100px] rounded-full pointer-events-none -z-10" />
                    
                    <FloatingMolecules />

                    <div className="text-center space-y-3 mb-10 relative z-10">
                      <span className="text-[10px] uppercase tracking-[6px] text-rose-500 font-bold block">Tailored Configuration</span>
                      <h3 className="text-2xl md:text-4xl font-serif text-rose-950 font-medium">Personalize Your Keepsake</h3>
                      <p className="text-sm text-rose-900/60 font-light max-w-md mx-auto">
                        Configure the bespoke calligraphy and artisan preservation box options for <strong className="font-medium text-rose-950">&ldquo;{selectedProduct.title}&rdquo;</strong>.
                      </p>
                    </div>

                    <div className="space-y-8 flex-1 relative z-10">
                      <div className="space-y-3">
                        <label className="text-xs uppercase tracking-widest font-bold text-rose-950 block">
                          Custom Calligraphy Inscription Notes
                        </label>
                        <textarea 
                          rows={4} 
                          value={personalNote}
                          onChange={(e) => setPersonalNote(e.target.value)}
                          placeholder="Enter names, anniversary timelines, custom text notes, or specific design instructions..." 
                          className="w-full p-5 rounded-2xl border border-rose-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400/40 bg-white/70 backdrop-blur-md resize-none font-light text-rose-950 shadow-sm transition-all focus:bg-white" 
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-xs uppercase tracking-widest font-bold text-rose-950 block">
                          Artisan Presentation Box Selection
                        </label>
                        <select 
                          value={encasing}
                          onChange={(e) => setEncasing(e.target.value)}
                          className="w-full p-5 bg-white/70 backdrop-blur-md rounded-2xl border border-rose-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400/40 text-rose-950 font-light shadow-sm transition-all focus:bg-white"
                        >
                          <option>Standard Serendipity Blush Giftbox wrapper</option>
                          <option>Premium Vintage Wax-Sealed Mahogany Box (+₹250)</option>
                          <option>Midnight Velvet Shadow Case Wrap (+₹199)</option>
                        </select>
                      </div>

                      <div className="bg-gradient-to-br from-rose-50 to-amber-50/60 backdrop-blur-md border border-rose-100 rounded-2xl p-6 mt-10 space-y-3 shadow-sm">
                        <h4 className="text-xs uppercase tracking-widest font-bold text-rose-800">Balance Summary Breakdown</h4>
                        <div className="flex justify-between text-sm font-light text-rose-900/80">
                          <span>Base Value Portfolio Cost:</span>
                          <span>{selectedProduct.price}</span>
                        </div>
                        {packageUpgradeCost > 0 && (
                          <div className="flex justify-between text-sm font-light text-rose-900/80">
                            <span>Box Selection Premium Wrap:</span>
                            <span>+₹{packageUpgradeCost}</span>
                          </div>
                        )}
                        <div className="h-[1px] bg-rose-200/60 my-2" />
                        <div className="flex justify-between items-center text-rose-950">
                          <span className="text-xs uppercase tracking-wider font-bold">Total Net Payable Amount:</span>
                          <span className="text-2xl font-semibold font-sans text-rose-700">₹{totalCalculatedCost.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-10 mt-12 border-t border-rose-100 flex flex-col sm:flex-row gap-4 relative z-10">
                      <button
                        onClick={() => setIsCheckoutActive(false)}
                        className="w-full sm:w-1/3 py-4 rounded-full border border-rose-200 text-rose-700 bg-white/60 backdrop-blur-sm hover:bg-rose-50 text-xs font-semibold uppercase tracking-wider transition-colors"
                      >
                        Change Options
                      </button>
                      
                      <motion.button
                        onClick={() => {
                          addItemToCart(selectedProduct, personalNote, encasing, packageUpgradeCost);
                          setSelectedProduct(null);
                          setIsCheckoutActive(false);
                        }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="flex-1 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-[2px] rounded-full shadow-[0_15px_30px_rgba(225,29,72,0.2)] text-center relative overflow-hidden group border border-white/10"
                      >
                        <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 group-hover:left-[150%] transition-all duration-1000 ease-out pointer-events-none" />
                        <span className="relative z-10">Pay Now — Secure Vault Routing</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- EXCLUSIVE CLICK-TO-IMAGE PANNING LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {isImageLightboxOpen && selectedProduct && !isCheckoutActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            ref={lightboxContainerRef}
            className="fixed inset-0 bg-neutral-950 z-50 flex flex-col justify-between p-6 select-none overflow-hidden"
          >
            <div className="w-full flex justify-between items-center z-10">
              <div className="text-rose-200/60 text-xs tracking-wider uppercase">
                Viewing: <span className="text-white font-medium">{selectedProduct.title}</span>
              </div>
              <button
                onClick={() => setIsImageLightboxOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-sm"
                aria-label="Close Preview"
              >
                ✕
              </button>
            </div>

            <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden">
              <motion.img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                animate={{ y: `${panY}%` }}
                transition={{ type: "tween", ease: "easeOut", duration: 0.15 }}
                className="w-full h-auto min-h-screen object-cover scale-[1.3] pointer-events-none"
              />
            </div>

            <div className="w-full text-center pb-2 z-10 pointer-events-none">
              <span className="px-6 py-2 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-light uppercase tracking-widest border border-white/10">
                ↕ Move cursor up & down to scroll through micro details
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- RIGHT SIDE CART DRAWER --- */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 select-none">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-[0_0_60px_rgba(0,0,0,0.15)] flex flex-col justify-between border-l border-rose-100 p-6 md:p-8 overflow-y-auto z-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-rose-100 pb-5 mb-6">
                  <div>
                    <h3 className="text-lg font-serif text-rose-950 tracking-wide">Shopping Cart Drawer</h3>
                    <span className="text-[10px] uppercase tracking-widest text-rose-600 font-medium">Bespoke Portfolio Locks</span>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-8 h-8 rounded-full border border-rose-200 flex items-center justify-center text-rose-700 text-xs hover:bg-rose-50"
                  >
                    ✕
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-3">
                    <div className="text-xl">🛒</div>
                    <p className="text-xs uppercase tracking-widest text-rose-900/40 font-light">Your vault packaging row is empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6 max-h-[55vh] overflow-y-auto pr-1">
                    {cart.map((item, index) => {
                      const itemBasePrice = parseInt(item.product.price.replace(/[^\d]/g, ""), 10);
                      const computedSingleItemCost = itemBasePrice + item.extraCost;
                      
                      return (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-rose-50/50 border border-rose-100 relative group">
                          <img 
                            src={item.product.image} 
                            alt={item.product.title} 
                            onClick={() => viewProductDetailsDirectly(item.product)}
                            className="w-16 h-16 rounded-xl object-cover border border-rose-200 cursor-pointer hover:opacity-80 transition-opacity" 
                          />
                          <div className="flex-1 min-w-0">
                            <h4 
                              onClick={() => viewProductDetailsDirectly(item.product)}
                              className="text-sm font-serif text-rose-950 truncate cursor-pointer hover:text-rose-600 transition-colors"
                            >
                              {item.product.title}
                            </h4>
                            <p className="text-xs font-semibold text-rose-600 mt-0.5 font-sans">₹{computedSingleItemCost.toLocaleString()}</p>
                            
                            {item.encasing !== "Standard Serendipity Blush Giftbox wrapper" && (
                              <p className="text-[10px] text-rose-900/60 font-light truncate mt-1">📦 {item.encasing}</p>
                            )}
                            {item.personalNote && (
                              <p className="text-[10px] text-rose-800 bg-rose-100 px-2 py-0.5 rounded-md font-light inline-block truncate max-w-full mt-1.5">✒️ Inscription Logged</p>
                            )}
                          </div>
                          
                          <button 
                            onClick={() => setCart((prev) => prev.filter((_, idx) => idx !== index))}
                            className="text-[10px] uppercase tracking-wider text-rose-400 hover:text-rose-700 transition-colors pt-1"
                          >
                            Remove
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-rose-100 pt-6 space-y-4 bg-white">
                  <div className="flex justify-between items-center text-rose-950">
                    <span className="text-xs uppercase tracking-widest font-bold text-rose-800">Cart Total Subtotal:</span>
                    <span className="text-2xl font-semibold font-sans text-rose-700">₹{getCartSubtotal().toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-rose-900/50 font-light italic leading-relaxed text-center">
                    Complimentary secure transit insurance layer added over aggregate calculations.
                  </p>
                  
                  <button 
                    onClick={() => {
                      alert(`Gateway Invoicing Confirmed!\n\nProcessing Complete Aggregate Invoice Balance: ₹${getCartSubtotal().toLocaleString()}\n\nRouting securely into banking encryption nodes.`);
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-[2px] rounded-full shadow-lg text-center transition-all"
                  >
                    Secure Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- RIGHT SIDE WISHLIST DRAWER --- */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 select-none">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-[0_0_60px_rgba(0,0,0,0.15)] flex flex-col justify-between border-l border-rose-100 p-6 md:p-8 overflow-y-auto z-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-rose-100 pb-5 mb-6">
                  <div>
                    <h3 className="text-lg font-serif text-rose-950 tracking-wide">Your Visual Wishlist</h3>
                    <span className="text-[10px] uppercase tracking-widest text-rose-600 font-medium">Bespoke Anchors Saved</span>
                  </div>
                  <button 
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-8 h-8 rounded-full border border-rose-200 flex items-center justify-center text-rose-700 text-xs hover:bg-rose-50"
                  >
                    ✕
                  </button>
                </div>

                {wishlist.length === 0 ? (
                  <div className="text-center py-20 space-y-3">
                    <div className="text-xl text-rose-300">💖</div>
                    <p className="text-xs uppercase tracking-widest text-rose-900/40 font-light">Your saved anchors collection is empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-1">
                    {PRODUCTS.filter(p => wishlist.includes(p.id)).map((product) => (
                      <div key={product.id} className="flex items-start gap-4 p-4 rounded-2xl bg-rose-50/50 border border-rose-100 relative group">
                        <img src={product.image} alt={product.title} className="w-16 h-16 rounded-xl object-cover border border-rose-200 cursor-pointer" onClick={() => viewProductDetailsDirectly(product)} />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-serif text-rose-950 truncate hover:text-rose-600 cursor-pointer" onClick={() => viewProductDetailsDirectly(product)}>{product.title}</h4>
                          <p className="text-xs font-semibold text-rose-600 mt-0.5 font-sans">{product.price}</p>
                          
                          <button 
                            onClick={() => {
                              addItemToCart(product, "", "Standard Serendipity Blush Giftbox wrapper", 0);
                              toggleWishlist(product.id);
                            }}
                            className="mt-2 text-[10px] font-semibold text-white bg-rose-600 hover:bg-rose-700 px-3 py-1 rounded-full transition-colors tracking-wide uppercase"
                          >
                            Add to Cart
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => toggleWishlist(product.id)}
                          className="text-[10px] uppercase tracking-wider text-rose-400 hover:text-rose-700 transition-colors pt-1"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="pt-4 border-t border-rose-100 text-center text-[10px] text-rose-900/40 font-light italic">
                Items saved here remain securely preserved on your device instance workspace row.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer
        id="luxury-footer"
        className="bg-[#0b0708] text-white pt-24 pb-12 relative z-20 overflow-hidden border-t border-white/5"
      >
        <div className="absolute w-[400px] h-[400px] bg-rose-900/10 blur-[120px] rounded-full -bottom-40 -left-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-white/5">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-serif tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-100">
                It&apos;s Serendipity
              </h2>
              <p className="text-[10px] uppercase tracking-[6px] text-rose-300/60 font-medium">
                By Kalakaars Private Studio
              </p>
            </div>

            <p className="text-sm text-gray-400 font-light max-w-sm leading-relaxed">
              Architecting physical avenues for deep individual human expressions.
              Handcrafted down to the very single millimeter to capture raw fleeting
              memory cells into material infinity.
            </p>

            <div className="space-y-3 max-w-sm pt-2">
              <label
                htmlFor="dispatch-email"
                className="text-[10px] uppercase tracking-[3px] text-gray-400 block font-medium"
              >
                The Studio Dispatch
              </label>
              <div className="relative flex items-center transition-all duration-300">
                <input
                  id="dispatch-email"
                  type="email"
                  placeholder="Enter your email address"
                  onFocus={() => setEmailFocus(true)}
                  onBlur={() => setEmailFocus(false)}
                  className="w-full bg-transparent border-b border-white/10 py-3 pr-28 text-sm font-light tracking-wide focus:outline-none focus:border-rose-400 transition-colors text-white placeholder-gray-600"
                />
                <button
                  type="button"
                  onClick={() => alert("Welcome to the inner circle.")}
                  className="absolute right-0 bottom-3 text-xs uppercase tracking-widest text-rose-400 hover:text-rose-300 transition-colors font-medium cursor-pointer"
                >
                  Request Entry
                </button>
              </div>
              <motion.div
                className="h-[1px] bg-rose-50 origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: emailFocus ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-5">
              <h4 className="text-[11px] uppercase tracking-[4px] text-amber-100/70 font-semibold">
                The Collections
              </h4>
              <ul className="space-y-3 text-sm font-light text-gray-400">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setSelectedCategory("Bouquets");
                    }}
                    className="hover:text-white transition-colors relative group block text-left cursor-pointer"
                  >
                    Velvet Bouquets
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setSelectedCategory("Quilling");
                    }}
                    className="hover:text-white transition-colors relative group block text-left cursor-pointer"
                  >
                    Artisan Quilling
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setSelectedCategory("LED Gifts");
                    }}
                    className="hover:text-white transition-colors relative group block text-left cursor-pointer"
                  >
                    LED Wire Terrariums
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <h4 className="text-[11px] uppercase tracking-[4px] text-amber-100/70 font-semibold">
                House Guidelines
              </h4>
              <ul className="space-y-3 text-sm font-light text-gray-400">
                <li>
                  <a
                    href="#transit"
                    className="hover:text-white transition-colors relative group block"
                  >
                    Secure Transit Policy
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </a>
                </li>
                <li>
                  <a
                    href="#terms"
                    className="hover:text-white transition-colors relative group block"
                  >
                    Terms of Eternity
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </a>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="hover:text-white transition-colors relative group block"
                  >
                    Data Privacy
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-12" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <h4 className="text-[11px] uppercase tracking-[4px] text-amber-100/70 font-semibold">
                Demo Studio
              </h4>
              <ul className="space-y-3 text-sm font-light text-gray-400">
                <li>
                  <a
                    href="https://web-nestle-xv9n.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-rose-200 hover:text-white transition-colors relative group inline-block"
                  >
                    web_nestle_studio
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-full" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-8 pt-12 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-light tracking-wide gap-6">
          <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-center md:text-left">
            <span>© 2026 House of Serendipity. All Rights Reserved globally.</span>
            <span>
              Demo by{" "}
              <a
                href="https://web-nestle-xv9n.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                web_nestle_studio
              </a>
            </span>
          </div>
          <div className="flex gap-6 uppercase tracking-[2px] text-[10px]">
            <a
              href="#instagram"
              className="hover:text-rose-300 transition-colors"
            >
              Instagram
            </a>
            <a
              href="#pinterest"
              className="hover:text-rose-300 transition-colors"
            >
              Pinterest
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
