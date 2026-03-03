import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import * as LucideIcons from "lucide-react";
import { 
  ArrowRight, 
  Truck, 
  RefreshCw, 
  ShieldCheck, 
  Headphones, 
  Star, 
  Clock, 
  Zap, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  CreditCard,
  Calendar,
  DollarSign,
  ShoppingBag,
  Tag,
  Trash2
} from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useSettings } from "../context/SettingsContext";
import { useCoupons } from "../context/CouponContext";
import { useTestimonials } from "../context/TestimonialContext";
import { useAuth } from "../context/AuthContext";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/Button";
import { TestimonialForm } from "../components/TestimonialForm";

export const Home: React.FC = () => {
  const { products, categories } = useProducts();
  const { settings } = useSettings();
  const { coupons } = useCoupons();
  const { testimonials, deleteTestimonial } = useTestimonials();
  const { isAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryQuery = searchParams.get("category") || "";
  const brandQuery = searchParams.get("brand") || "";
  const [currentBanner, setCurrentBanner] = useState(0);
  
  // Filter States
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minRating, setMinRating] = useState<number>(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    if (brandQuery) {
      setSelectedBrands([brandQuery]);
    } else {
      setSelectedBrands([]);
    }
  }, [brandQuery]);

  const activeBanners = settings.banners.filter(b => b.isActive).sort((a, b) => a.order - b.order);
  const activeCoupons = coupons.filter(c => c.isActive);
  
  // Countdown Timer Logic
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endTime = settings.flashSale.enabled ? new Date(settings.flashSale.endTime) : new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
      const difference = +endTime - +new Date();
      let timeLeft = { hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        timeLeft = {
          hours: Math.floor((difference / (1000 * 60 * 60))),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [settings.flashSale.enabled, settings.flashSale.endTime]);

  // Banner Auto-slide
  useEffect(() => {
    if (searchQuery || categoryQuery || activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % activeBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [searchQuery, categoryQuery, activeBanners.length]);

  const filteredProducts = products.filter((product) => {
    let matches = true;

    if (categoryQuery) {
      const decodedCategory = decodeURIComponent(categoryQuery).toLowerCase();
      matches = matches && product.category?.toLowerCase() === decodedCategory;
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      matches = matches && (
        (product.name?.toLowerCase() || "").includes(query) ||
        (product.description?.toLowerCase() || "").includes(query) ||
        (product.category?.toLowerCase() || "").includes(query)
      );
    }

    if (selectedBrands.length > 0) {
      matches = matches && selectedBrands.includes(product.brand || product.category || "No Brand");
    }

    if (minPrice) {
      const price = product.discountPrice || product.price;
      matches = matches && price >= Number(minPrice);
    }

    if (maxPrice) {
      const price = product.discountPrice || product.price;
      matches = matches && price <= Number(maxPrice);
    }

    if (minRating > 0) {
      matches = matches && (product.rating || 0) >= minRating;
    }

    return matches;
  });

  // Extract unique brands based on selected category
  const availableBrands = Array.from(new Set(
    products
      .filter(p => !categoryQuery || p.category?.toLowerCase() === decodeURIComponent(categoryQuery).toLowerCase())
      .map(p => p.brand || p.category || "No Brand")
  ));

  const flashSaleProducts = products.filter(p => p.discountPrice).slice(0, 6);
  const featuredProducts = products.slice(0, 8);
  const bestSelling = products.slice(0, 8);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || Award;
    return <Icon className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      {/* Hero Section with Banner and App Download */}
      {!searchQuery && !categoryQuery && activeBanners.length > 0 && (
        <section className="bg-slate-50 pt-6 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[400px]">
              
              {/* Main Banner Slider */}
              <div className="flex-1 relative rounded-2xl overflow-hidden shadow-sm group aspect-[4/3] sm:aspect-video lg:aspect-auto lg:h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentBanner}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                  >
                    <Link to={activeBanners[currentBanner].link}>
                      {activeBanners[currentBanner].image ? (
                        <img
                          src={activeBanners[currentBanner].image}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-200" />
                      )}
                    </Link>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent lg:from-slate-900/80 lg:via-transparent" />
                    
                    <div className="absolute inset-0 flex items-center">
                      <div className="px-6 md:px-12 w-full">
                        <motion.div
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.3, duration: 0.6 }}
                          className="max-w-lg space-y-2 md:space-y-4"
                        >
                          <h2 className="text-xl sm:text-3xl md:text-5xl font-black text-white leading-tight drop-shadow-lg">
                            {currentBanner === 0 ? "Home FESTIVE LOOK" : "Exclusive Deals"}
                          </h2>
                          <p className="text-xs sm:text-sm md:text-lg text-slate-100 font-medium drop-shadow-md line-clamp-2">
                            Up to 75% OFF on selected items.
                          </p>
                          <Link to={activeBanners[currentBanner].link}>
                            <Button className="rounded-full bg-pink-600 hover:bg-pink-700 text-white font-bold px-4 py-1 md:px-6 md:py-2 shadow-lg border-none text-xs md:text-base">
                              Shop Now
                            </Button>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slider Controls */}
                {activeBanners.length > 1 && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentBanner((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentBanner((prev) => (prev + 1) % activeBanners.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {activeBanners.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentBanner(idx)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${currentBanner === idx ? "w-6 bg-pink-500" : "w-2 bg-white/50"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Right Side - Download App */}
              <div className="hidden lg:flex w-[280px] flex-col bg-white rounded-2xl shadow-sm border border-slate-100 p-5 shrink-0 h-full justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold">
                    <div className="p-1.5 bg-pink-100 rounded-lg text-pink-600">
                       <ShoppingBag className="w-5 h-5" />
                    </div>
                    <span>Download the App</span>
                  </div>
                  
                  <div className="bg-pink-600 rounded-xl p-4 text-white mb-6 relative overflow-hidden shadow-lg shadow-pink-200">
                     <div className="relative z-10">
                       <p className="font-bold text-sm mb-3">Get the App</p>
                       <div className="flex items-center gap-2 mb-2">
                          <div className="bg-white/20 p-1 rounded"><Truck className="w-3 h-3" /></div>
                          <span className="text-xs font-medium">Free Delivery</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <div className="bg-white/20 p-1 rounded"><Tag className="w-3 h-3" /></div>
                          <span className="text-xs font-medium">Exclusive Vouchers</span>
                       </div>
                     </div>
                     <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
                     <div className="absolute -left-4 -top-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3 items-end">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent("https://example.com")}`} alt="QR Code" className="w-20 h-20 border border-slate-200 rounded-lg p-1" />
                     <div className="space-y-2 flex-1">
                        <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8 w-auto" />
                        </a>
                        <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8 w-auto" />
                        </a>
                     </div>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center font-medium">Scan code to download app now!</p>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Feature Highlights Row */}
      {!searchQuery && !categoryQuery && (
        <section className="py-10 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {settings.uspSection.map((usp, idx) => (
                <div key={`${usp.id}-${idx}`} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                    idx === 0 ? "bg-orange-100 text-orange-600" :
                    idx === 1 ? "bg-blue-100 text-blue-600" :
                    idx === 2 ? "bg-green-100 text-green-600" :
                    "bg-purple-100 text-purple-600"
                  }`}>
                    {getIcon(usp.icon)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{usp.title}</h4>
                    <p className="text-xs text-slate-500">{usp.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Flash Sale Section - Medium Size */}
      {!searchQuery && !categoryQuery && settings.flashSale.enabled && (
        <section className="py-6 md:py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] p-4 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 relative z-10">
                <div className="space-y-2 md:space-y-4">
                  <div className="inline-flex items-center gap-2 px-2 py-0.5 md:px-3 md:py-1 bg-red-100 text-red-600 rounded-full text-[9px] md:text-xs font-black uppercase tracking-widest">
                    <Zap className="w-3 h-3 fill-current" /> {settings.flashSale.title}
                  </div>
                  <h2 className="text-xl md:text-4xl font-black text-slate-900 leading-tight">
                    Limited Time <span className="text-orange-500">Flash Sale</span>
                  </h2>
                  <div className="flex items-center gap-2 md:gap-4">
                    <span className="text-slate-500 text-[10px] md:text-sm font-bold">Ends in:</span>
                    <div className="flex gap-1 md:gap-2">
                      {[
                        { val: timeLeft.hours, label: "Hrs" },
                        { val: timeLeft.minutes, label: "Min" },
                        { val: timeLeft.seconds, label: "Sec" }
                      ].map((t, i) => (
                        <React.Fragment key={t.label}>
                          <div className="flex flex-col items-center">
                            <div className="bg-slate-900 text-white w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center font-black text-sm md:text-xl font-mono shadow-lg shadow-slate-900/20">
                              {formatTime(t.val)}
                            </div>
                            <span className="text-[7px] md:text-[10px] font-bold text-slate-400 mt-0.5 md:mt-1 uppercase tracking-tighter">{t.label}</span>
                          </div>
                          {i < 2 && <span className="text-slate-900 font-black text-sm md:text-2xl self-start mt-1 md:mt-2">:</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-1 max-w-2xl w-full">
                  <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide snap-x">
                    {flashSaleProducts.slice(0, 6).map((product) => (
                      <div key={`flash-${product.id}`} className="min-w-[160px] md:min-w-0 snap-start">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Campaign Banner (Eid Fest) */}
      {!searchQuery && !categoryQuery && settings.campaignBanner.isActive && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/#products" className="block group">
              <div className="relative rounded-[3rem] overflow-hidden aspect-[3/1] md:aspect-[4/1] shadow-2xl shadow-orange-500/10 border border-slate-100">
                <picture>
                  <source media="(max-width: 768px)" srcSet={settings.campaignBanner.mobileImage || "https://picsum.photos/seed/mobile/800/600"} />
                  <img 
                    src={settings.campaignBanner.desktopImage || "https://picsum.photos/seed/campaign/1200/400"} 
                    alt={settings.campaignBanner.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[10s]"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent flex items-center p-8 md:p-16">
                  <div className="max-w-md space-y-4">
                    <h3 className="text-4xl md:text-6xl font-black text-white leading-tight">
                      {settings.campaignBanner.name}
                    </h3>
                    <div className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full font-black text-xl md:text-2xl shadow-xl shadow-orange-500/30">
                      {settings.campaignBanner.offerText}
                    </div>
                    <div className="flex items-center gap-2 text-white/80 font-bold">
                      <Clock className="w-5 h-5" />
                      Ends: {new Date(settings.campaignBanner.expiryDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Featured Categories */}
      {!searchQuery && !categoryQuery && (
        <section className="py-10 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 md:mb-10">
              <h2 className="text-xl md:text-3xl font-black text-slate-900">Shop by Category</h2>
              <Link to="/categories" className="text-orange-600 text-sm md:text-base font-bold hover:text-orange-700 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
              {categories.map((category, idx) => (
                <Link
                  key={`${category.id}-${idx}`}
                  to={`/?category=${encodeURIComponent(category.name || "")}`}
                  className="group relative rounded-2xl md:rounded-3xl overflow-hidden aspect-square shadow-sm hover:shadow-2xl transition-all duration-500"
                >
                  <img 
                    src={category.image || `https://picsum.photos/seed/${category.name}/400/400`} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-2 md:p-4 text-center">
                    <span className="font-black text-white text-xs md:text-xl block mb-1 md:mb-2 transform group-hover:-translate-y-1 md:group-hover:-translate-y-2 transition-transform">{category.name}</span>
                    <div className="w-6 md:w-8 h-0.5 md:h-1 bg-orange-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Product Grid */}
      <section id="products" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-2 md:mb-4">
                {searchQuery ? `Search Results for "${searchQuery}"` : categoryQuery ? `${decodeURIComponent(categoryQuery)}` : "Our Best Collection"}
              </h2>
              <p className="text-slate-500 text-sm md:text-base max-w-2xl">
                Discover our handpicked selection of premium products designed for your lifestyle.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {(searchQuery || categoryQuery) && (
                <Button
                  variant="outline"
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="rounded-full lg:hidden flex items-center gap-2"
                >
                  <LucideIcons.Filter className="w-4 h-4" /> Filters
                </Button>
              )}
              {(searchQuery || categoryQuery) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    window.location.href = "/";
                  }}
                  className="rounded-full text-xs md:text-sm"
                >
                  Clear Filter
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filter */}
            {(searchQuery || categoryQuery) && (
              <div className={`${showMobileFilters ? "block" : "hidden"} lg:block w-full lg:w-64 shrink-0 space-y-8 bg-white lg:bg-transparent p-6 lg:p-0 rounded-3xl shadow-xl lg:shadow-none border lg:border-none border-slate-100`}>
                {/* Brands */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center justify-between">
                    Brands
                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-500">{availableBrands.length}</span>
                  </h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-2 scrollbar-hide">
                    {availableBrands.map((brand) => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBrands([...selectedBrands, brand]);
                            } else {
                              setSelectedBrands(selectedBrands.filter(b => b !== brand));
                            }
                          }}
                          className="w-4 h-4 text-orange-500 border-slate-300 rounded focus:ring-orange-500 cursor-pointer"
                        />
                        <span className="text-slate-600 text-sm group-hover:text-orange-600 transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4">Price</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                    <span className="text-slate-400">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4">Rating</h3>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                          className="w-4 h-4 text-orange-500 border-slate-300 focus:ring-orange-500"
                        />
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < rating ? "fill-orange-400 text-orange-400" : "text-slate-300"}`}
                            />
                          ))}
                          {rating < 5 && <span className="text-sm text-slate-500 ml-1">And up</span>}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-400">
                    <Zap className="w-12 h-12" />
                  </div>
                  <h3 className="text-slate-900 font-black text-2xl mb-3">No products found</h3>
                  <p className="text-slate-500 mb-8 max-w-md mx-auto">We couldn't find any products matching your search. Try different keywords or browse our categories.</p>
                  <Button
                    size="lg"
                    className="bg-slate-900 text-white rounded-full px-8"
                    onClick={() => window.location.href = "/"}
                  >
                    Back to Home
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                  {(searchQuery || categoryQuery ? filteredProducts : bestSelling).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {!searchQuery && !categoryQuery && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-orange-600 font-black tracking-widest uppercase text-sm">Testimonials</span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">What Our Customers Say</h2>
              <p className="text-slate-500 text-lg">Don't just take our word for it. Here's what thousands of happy customers have to say about Alokayon Bazar.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, idx) => (
                <div key={`${testimonial.id}-${idx}`} className="relative bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:border-orange-100 transition-all duration-500 group">
                  {isAdmin && (
                    <button
                      onClick={() => deleteTestimonial(testimonial.id)}
                      className="absolute top-4 right-4 p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete Testimonial"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="flex gap-1 text-yellow-400 mb-8">
                    {[...Array(5)].map((_, j) => (
                      <Star 
                        key={j} 
                        className={`w-5 h-5 ${j < testimonial.rating ? "fill-current" : "text-slate-300"}`} 
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-10 text-xl italic leading-relaxed font-medium">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-slate-200 rounded-2xl overflow-hidden group-hover:rotate-6 transition-transform">
                      <img src={testimonial.image || `https://i.pravatar.cc/150?u=${testimonial.id}`} alt={testimonial.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 text-lg">{testimonial.name}</p>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{testimonial.role || "Customer"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <TestimonialForm />
          </div>
        </section>
      )}
    </div>
  );
};
