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
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=1200&auto=format&fit=crop",
    desc: "Luxury handcrafted paper roses engineered down to the millimeter. Scented with premium deep-extraction rose oils.",
  },
  {
    id: "2",
    title: "Eternal Interlocking Heart Quilling",
    category: "Quilling",
    price: "₹899",
    image:
      "https://images.unsplash.com/photo-1561715276-a2d087060f1d?q=80&w=1200&auto=format&fit=crop",
    desc: "Intricately coiled paper filaments composing an emotional legacy art frame. Features custom modern script background lettering.",
  },
  {
    id: "3",
    title: "Stardust Memory Glow Terrarium",
    category: "LED Gifts",
    price: "₹1,899",
    image:
      "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?q=80&w=1200&auto=format&fit=crop",
    desc: "Warm ambient constellation LED wire array micro-suspended inside an architectural hand-blown premium display container.",
  },
  {
    id: "4",
    title: "Pastel Blush Blossom Array",
    category: "Bouquets",
    price: "₹1,599",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1200&auto=format&fit=crop",
    desc: "A soft arrangement of origami cherry blossoms and luxury hydrangeas perfect for modern workspaces and premium desks.",
  },
  {
    id: "5",
    title: "Golden Hour Symphony Monogram",
    category: "Quilling",
    price: "₹1,199",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    desc: "Custom initials rendered entirely through structured metallic quilling techniques under premium UV preservation museum glass.",
  },
  {
    id: "6",
    title: "Infinity Twilight Projection Frame",
    category: "LED Gifts",
    price: "₹2,499",
    image:
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=1200&auto=format&fit=crop",
    desc: "Laser-etched crystal panel illuminated by dynamic warm-glow solid walnut bases mapping shadows of custom vectors.",
  },
];

const CATEGORIES = ["All", "Bouquets", "Quilling", "LED Gifts"];

interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

function ActionButton({ onClick, children }: ActionButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ outline: "none", boxShadow: "none" }}
      className="mt-10 px-10 py-4 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm font-medium tracking-wider uppercase relative overflow-hidden group transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] cursor-pointer"
    >
      <span className="relative z-10 text-white group-hover:text-rose-900 transition-colors duration-300 select-none">
        {children}
      </span>
      <div className="absolute bottom-0 left-0 w-full h-0 bg-white z-0 transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:h-full" />
    </motion.button>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<"home" | "store">("home");
  const [activeSection, setActiveSection] = useState<
    "home" | "store" | "craftsmanship" | "about"
  >("home");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Customization Checkout States
  const [isCheckoutActive, setIsCheckoutActive] = useState(false);
  const [personalNote, setPersonalNote] = useState("");
  const [encasing, setEncasing] = useState(
    "Standard Serendipity Blush Giftbox wrapper"
  );

  // Real E-commerce Ecosystem States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Immersive Pan Lightbox Coordinates
  const [isImageLightboxOpen, setIsImageLightboxOpen] = useState(false);
  const [panY, setPanY] = useState(0);
  const lightboxContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setActiveSection(activeView === "store" ? "store" : "home");
  }, [activeView]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolledPastHero(scrollY > 600);

      if (activeView === "home") {
        const craftsmanshipSection = document.getElementById("craftsmanship");
        const aboutSection = document.getElementById("about");

        if (aboutSection && scrollY >= aboutSection.offsetTop - 300) {
          setActiveSection("about");
        } else if (
          craftsmanshipSection &&
          scrollY >= craftsmanshipSection.offsetTop - 300
        ) {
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
    if (
      selectedProduct ||
      isImageLightboxOpen ||
      isCartOpen ||
      isWishlistOpen ||
      isMobileMenuOpen
    ) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [
    selectedProduct,
    isImageLightboxOpen,
    isCartOpen,
    isWishlistOpen,
    isMobileMenuOpen,
  ]);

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
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      if (isImageLightboxOpen && lightboxContainerRef.current) {
        const bounds = lightboxContainerRef.current.getBoundingClientRect();
        const relativeY = e.clientY - bounds.top;
        const percentageY = Math.max(0, Math.min(1, relativeY / bounds.height));
        setPanY((percentageY - 0.5) * -44);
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
    ? "bg-white/90 backdrop-blur-md border-rose-100 shadow-sm"
    : "bg-black/30 backdrop-blur-md border-white/10";

  const navTitleColor = isLightNavbarTheme ? "text-rose-800" : "text-white";

  const getNavLinkClass = (
    sectionKey: "home" | "store" | "craftsmanship" | "about"
  ) => {
    const isActive = activeSection === sectionKey;
    if (isLightNavbarTheme) {
      return isActive
        ? "text-rose-600 font-bold transition-colors duration-300"
        : "text-rose-900/70 hover:text-rose-600 transition-colors duration-300";
    }
    return isActive
      ? "text-rose-200 font-bold transition-colors duration-300"
      : "text-white hover:text-rose-100 transition-colors duration-300";
  };

  const renderLoaderContent = () => (
    <div className="absolute inset-0 w-screen h-screen flex flex-col items-center justify-center bg-[#0a0507]">
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h2 className="text-amber-200/40 text-[10px] uppercase tracking-[8px] font-medium font-sans mb-1">
          Experience
        </h2>
        <h1 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-100 tracking-wider font-light">
          Serendipity
        </h1>
        <p className="text-rose-300/60 text-xs italic tracking-widest font-serif mt-1">
          by Kalakaars
        </p>
      </div>
    </div>
  );

  const baseNumericPrice = selectedProduct
    ? parseInt(selectedProduct.price.replace(/[^\d]/g, ""), 10)
    : 0;
  const packageUpgradeCost = encasing.includes("+₹250")
    ? 250
    : encasing.includes("+₹199")
    ? 199
    : 0;
  const totalCalculatedCost = baseNumericPrice + packageUpgradeCost;

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (!exists) {
        setIsWishlistOpen(true);
        return [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  };

  const addItemToCart = (
    product: Product,
    note: string,
    wrapping: string,
    extra: number
  ) => {
    setCart((prev) => [
      ...prev,
      { product, quantity: 1, personalNote: note, encasing: wrapping, extraCost: extra },
    ]);
    setIsCartOpen(true);
  };

  const getCartSubtotal = () =>
    cart.reduce((accum, item) => {
      const basePrice = parseInt(item.product.price.replace(/[^\d]/g, ""), 10);
      return accum + (basePrice + item.extraCost) * item.quantity;
    }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-white overflow-x-hidden text-rose-950 relative select-none">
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
      />

      {/* LOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#0a0507]"
          >
            {renderLoaderContent()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      {!loading && (
        <nav
          style={{ top: "var(--preview-bar-h, 0px)" }}
          className={`fixed left-0 w-full z-40 border-b transition-all duration-300 ${navBgColor}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 py-4 md:py-5">
            <button
              type="button"
              onClick={() => {
                setSelectedProduct(null);
                setIsMobileMenuOpen(false);
                scrollToSection("home");
              }}
              className={`text-lg md:text-2xl font-serif tracking-wide cursor-pointer ${navTitleColor}`}
            >
              It&apos;s Serendipity
            </button>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex gap-6 text-xs uppercase tracking-[3px] items-center">
              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(null);
                  scrollToSection("home");
                }}
                className={`cursor-pointer ${getNavLinkClass("home")}`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setActiveView("store")}
                className={`cursor-pointer ${getNavLinkClass("store")}`}
              >
                Collection
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("craftsmanship")}
                className={`cursor-pointer ${getNavLinkClass("craftsmanship")}`}
              >
                Craftsmanship
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className={`cursor-pointer ${getNavLinkClass("about")}`}
              >
                About
              </button>

              <div
                className={`flex items-center gap-4 ml-4 pl-5 h-5 border-l ${
                  isLightNavbarTheme ? "border-rose-200" : "border-white/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(true)}
                  className="relative cursor-pointer text-current"
                  aria-label="Wishlist"
                >
                  Wishlist ({wishlist.length})
                </button>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="relative cursor-pointer text-current"
                  aria-label="Cart"
                >
                  Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                </button>
              </div>
            </div>

            {/* MOBILE CONTROLS */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsWishlistOpen(true);
                }}
                className={`px-2.5 py-1.5 rounded-md border text-[10px] uppercase tracking-wider cursor-pointer ${
                  isLightNavbarTheme
                    ? "text-rose-900 border-rose-200"
                    : "text-white border-white/25"
                }`}
              >
                Saved ({wishlist.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className={`px-2.5 py-1.5 rounded-md border text-[10px] uppercase tracking-wider cursor-pointer ${
                  isLightNavbarTheme
                    ? "text-rose-900 border-rose-200"
                    : "text-white border-white/25"
                }`}
              >
                Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`px-3 py-1.5 rounded-md border text-[10px] uppercase tracking-widest cursor-pointer ${
                  isLightNavbarTheme
                    ? "text-rose-900 border-rose-200 bg-rose-50"
                    : "text-white border-white/25 bg-white/10"
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? "Close" : "Menu"}
              </button>
            </div>
          </div>

          {/* MOBILE MENU DRAWER */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className={`md:hidden overflow-hidden border-t ${
                  isLightNavbarTheme
                    ? "bg-white/95 border-rose-100 text-rose-950"
                    : "bg-[#0b0708]/95 border-white/10 text-white"
                }`}
              >
                <div className="flex flex-col px-6 py-5 gap-4 text-xs uppercase tracking-[3px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(null);
                      scrollToSection("home");
                    }}
                    className={`text-left py-1 cursor-pointer ${getNavLinkClass("home")}`}
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left py-1 cursor-pointer ${getNavLinkClass("store")}`}
                  >
                    Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("craftsmanship")}
                    className={`text-left py-1 cursor-pointer ${getNavLinkClass("craftsmanship")}`}
                  >
                    Craftsmanship
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("about")}
                    className={`text-left py-1 cursor-pointer ${getNavLinkClass("about")}`}
                  >
                    About
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )}

      {/* MAIN CONTENT */}
      {!loading && (
        <main>
          {activeView === "home" ? (
            <>
              <section
                id="home"
                className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#14090d]"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute w-full h-full object-cover"
                >
                  <source src="/flowers.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center items-center px-8 text-center">
                  <h1 className="text-6xl md:text-8xl font-serif text-white tracking-wide">
                    Serendipity
                  </h1>
                  <p className="mt-3 text-2xl md:text-3xl text-rose-200 tracking-[8px] uppercase font-light">
                    by Kalakaars
                  </p>
                  <p className="mt-8 max-w-xl text-lg md:text-xl text-gray-200 leading-relaxed font-light">
                    Crafted with love for your loved ones. Handcrafted emotional
                    gifts engineered to last a lifetime.
                  </p>
                  <ActionButton onClick={() => setActiveView("store")}>
                    Explore Collection
                  </ActionButton>
                </div>
              </section>

              <section id="craftsmanship" className="px-6 md:px-20 py-28 bg-white">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-serif text-rose-700">
                    The Art of Pure Craftsmanship
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
                  {PRODUCTS.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-[30px] shadow-xl overflow-hidden border border-rose-100"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-64 w-full object-cover"
                      />
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-serif text-rose-950">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-rose-700 font-medium">
                          {item.price}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="mt-5 px-6 py-2.5 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Inspect Piece
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="about" className="px-6 md:px-20 py-24 bg-rose-50/50 text-center">
                <h2 className="text-3xl md:text-5xl font-serif text-rose-800">
                  House of Serendipity
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-rose-950/75 leading-relaxed">
                  Handcrafted by Kalakaars Private Studio to preserve fleeting
                  memories into physical keepsakes.
                </p>
              </section>
            </>
          ) : (
            <section className="pt-28 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <h2 className="text-3xl md:text-5xl font-serif text-rose-800">
                  The Vault Collection
                </h2>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((category) => (
                    <button
                      type="button"
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider cursor-pointer ${
                        selectedCategory === category
                          ? "bg-rose-700 text-white"
                          : "bg-white text-rose-900 border border-rose-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-lg border border-rose-100"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-64 w-full object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-serif text-rose-950">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-sm text-rose-900/70">
                        {product.price}
                      </p>
                      <div className="mt-5 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="flex-1 py-2.5 rounded-full bg-rose-700 text-white text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Customize
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          className="px-4 py-2.5 rounded-full border border-rose-200 text-rose-800 text-xs uppercase cursor-pointer"
                        >
                          {wishlist.includes(product.id) ? "Saved" : "Save"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 text-rose-950 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-serif">{selectedProduct.title}</h3>
                <p className="text-rose-700 font-medium">{selectedProduct.price}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(null);
                  setIsCheckoutActive(false);
                }}
                className="px-3 py-1 rounded-full border border-rose-200 text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
            <p className="text-sm text-rose-900/80">{selectedProduct.desc}</p>
            <input
              type="text"
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              placeholder="Optional personal note..."
              className="w-full border border-rose-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <select
              value={encasing}
              onChange={(e) => setEncasing(e.target.value)}
              className="w-full border border-rose-200 rounded-xl px-4 py-2.5 text-sm"
            >
              <option value="Standard Serendipity Blush Giftbox wrapper">
                Standard Giftbox (+₹0)
              </option>
              <option value="Velvet Keepsake Box (+₹199)">
                Velvet Keepsake Box (+₹199)
              </option>
              <option value="Museum Glass Encasing (+₹250)">
                Museum Glass Encasing (+₹250)
              </option>
            </select>
            <div className="flex items-center justify-between pt-2">
              <span className="font-semibold">Total: ₹{totalCalculatedCost}</span>
              <button
                type="button"
                onClick={() => {
                  addItemToCart(
                    selectedProduct,
                    personalNote,
                    encasing,
                    packageUpgradeCost
                  );
                  setPersonalNote("");
                  setSelectedProduct(null);
                  setIsCheckoutActive(false);
                }}
                className="px-6 py-3 rounded-full bg-rose-700 text-white text-xs uppercase tracking-wider cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between text-rose-950">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-rose-100 pb-4">
                <h3 className="text-xl font-serif">Your Bag</h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="text-xs uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>
              {cart.length === 0 ? (
                <p className="text-sm text-rose-900/60">Your bag is empty.</p>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${idx}`}
                    className="border border-rose-100 rounded-2xl p-4 space-y-1"
                  >
                    <p className="font-serif">{item.product.title}</p>
                    <p className="text-xs text-rose-700">{item.encasing}</p>
                    {item.personalNote && (
                      <p className="text-xs italic text-rose-900/70">
                        &ldquo;{item.personalNote}&rdquo;
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-rose-100 pt-4 space-y-3">
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>₹{getCartSubtotal()}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCheckoutActive(true);
                  alert("Checkout preview ready.");
                }}
                className="w-full py-3 rounded-full bg-rose-700 text-white text-xs uppercase tracking-wider cursor-pointer"
              >
                {isCheckoutActive ? "Checkout Active" : "Proceed to Checkout"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WISHLIST DRAWER */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 space-y-4 overflow-y-auto text-rose-950">
            <div className="flex items-center justify-between border-b border-rose-100 pb-4">
              <h3 className="text-xl font-serif">Saved Pieces</h3>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="text-xs uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
            {wishlist.length === 0 ? (
              <p className="text-sm text-rose-900/60">No saved items yet.</p>
            ) : (
              wishlist.map((id) => {
                const prod = PRODUCTS.find((p) => p.id === id);
                if (!prod) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between border border-rose-100 rounded-2xl p-4"
                  >
                    <div>
                      <p className="font-serif">{prod.title}</p>
                      <p className="text-xs text-rose-700">{prod.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(id)}
                      className="text-xs text-rose-700 underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer
        id="luxury-footer"
        className="bg-[#0b0708] text-white pt-24 pb-12 relative z-20 overflow-hidden border-t border-white/5"
      >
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
              Architecting physical avenues for deep individual human
              expressions. Handcrafted down to the very single millimeter.
            </p>

            <div className="space-y-3 max-w-sm pt-2">
              <label
                htmlFor="dispatch-email"
                className="text-[10px] uppercase tracking-[3px] text-gray-400 block font-medium"
              >
                The Studio Dispatch
              </label>
              <div className="relative flex items-center">
                <input
                  id="dispatch-email"
                  type="email"
                  placeholder="Enter your email address"
                  onFocus={() => setEmailFocus(true)}
                  onBlur={() => setEmailFocus(false)}
                  className="w-full bg-transparent border-b border-white/10 py-3 pr-28 text-sm font-light focus:outline-none focus:border-rose-400 text-white placeholder-gray-600"
                />
                <button
                  type="button"
                  onClick={() => alert("Welcome to the inner circle.")}
                  className="absolute right-0 bottom-3 text-xs uppercase tracking-widest text-rose-400 hover:text-rose-300 cursor-pointer"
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
                    className="hover:text-white cursor-pointer"
                  >
                    Velvet Bouquets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setSelectedCategory("Quilling");
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Artisan Quilling
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView("store");
                      setSelectedCategory("LED Gifts");
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    LED Wire Terrariums
                  </button>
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
                    className="text-rose-200 hover:text-white underline underline-offset-4"
                  >
                    web_nestle_studio
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-8 pt-12 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-6">
          <span>© 2026 House of Serendipity. All Rights Reserved globally.</span>
          <span>
            Demo by{" "}
            <a
              href="https://web-nestle-xv9n.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-300 hover:text-white underline underline-offset-4"
            >
              web_nestle_studio
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
