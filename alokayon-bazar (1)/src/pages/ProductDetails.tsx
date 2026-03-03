import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ShoppingCart, Star, Truck, ShieldCheck, ArrowRight, 
  Heart, Share2, ArrowLeft, CheckCircle, Shield, 
  Minus, Plus, Tag, ChevronRight, Info
} from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/Button";
import { PriceSection } from "../components/PriceSection";
import { motion, AnimatePresence } from "motion/react";

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addReview } = useProducts();
  const { addToCart } = useCart();
  const { user, wishlist, toggleWishlist } = useAuth();
  const product = products.find((p) => p.id === id);

  const [selectedVariation, setSelectedVariation] = useState<{ [key: string]: string }>({});
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewImages, setReviewImages] = useState<string[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);

  const isInWishlist = product ? wishlist.some(item => item.id === product.id) : false;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      if (product.variations && Object.keys(selectedVariation).length === 0) {
        const defaults: { [key: string]: string } = {};
        product.variations.forEach(v => {
          if (v.options.length > 0) {
            defaults[v.type] = v.options[0];
          }
        });
        setSelectedVariation(defaults);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
          <Button onClick={() => navigate("/")} className="mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariation);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariation);
    navigate("/cart");
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    addReview(product.id, {
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      images: reviewImages,
    });
    setComment("");
    setRating(5);
    setReviewImages([]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file as any));
      setReviewImages(prev => [...prev, ...newImages]);
    }
  };

  const allImages = [product.image, ...(product.images || [])];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-12">
      {/* Mobile Sticky Top Bar (Desktop hidden) */}
      <div className="md:hidden sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-slate-900" />
        </button>
        <h2 className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{product.name}</h2>
        <div className="flex gap-2">
          <button onClick={() => toggleWishlist(product)} className={`p-2 ${isInWishlist ? "text-red-500" : "text-slate-400"}`}>
            <Heart className={`w-6 h-6 ${isInWishlist ? "fill-current" : ""}`} />
          </button>
          <button className="p-2 text-slate-400">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <nav className="hidden md:flex items-center gap-2 text-xs text-slate-400 mb-8">
          <Link to="/" className="hover:text-orange-500">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${product.category}`} className="hover:text-orange-500">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 font-medium truncate max-w-[300px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 aspect-square relative group">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => toggleWishlist(product)}
                className={`absolute top-6 right-6 p-3 rounded-full shadow-lg transition-all ${
                  isInWishlist ? "bg-red-50 text-red-500" : "bg-white text-slate-400 hover:text-red-500"
                }`}
              >
                <Heart className={`w-6 h-6 ${isInWishlist ? "fill-current" : ""}`} />
              </button>
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === img ? "border-orange-500 ring-2 ring-orange-100" : "border-transparent hover:border-slate-200"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Link 
                    to={`/?brand=${encodeURIComponent(product.brand || "")}`}
                    className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-2 py-1 rounded hover:bg-orange-100 transition-colors"
                  >
                    {product.brand || "Premium Brand"}
                  </Link>
                  <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.stock > 0 ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                  }`}>
                    {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                  </div>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-slate-200"}`} />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-slate-700 ml-1">{product.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-slate-300">|</span>
                  <button 
                    onClick={() => {
                      const reviewsSection = document.getElementById('reviews-section');
                      reviewsSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-slate-500 hover:text-orange-500 underline underline-offset-4"
                  >
                    {product.reviews} Reviews
                  </button>
                </div>

                <PriceSection 
                  price={product.price} 
                  discountPrice={product.discountPrice} 
                  size="lg" 
                  showVoucherTag={true}
                />

                <div className="py-4 border-y border-slate-100">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Variations */}
                {product.variations && product.variations.length > 0 && (
                  <div className="space-y-6 py-2">
                    {product.variations.map((variation) => (
                      <div key={variation.type}>
                        <div className="flex justify-between items-center mb-3">
                          <label className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                            Select {variation.type}
                          </label>
                          <span className="text-xs text-slate-400 font-medium">
                            {selectedVariation[variation.type]}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {variation.options.map((option, idx) => (
                            <button
                              key={option}
                              onClick={() => setSelectedVariation(prev => ({ ...prev, [variation.type]: option }))}
                              className={`group relative p-1 rounded-xl border-2 transition-all ${
                                selectedVariation[variation.type] === option
                                  ? "border-orange-500 ring-4 ring-orange-50"
                                  : "border-slate-100 hover:border-slate-200"
                              }`}
                            >
                              {variation.thumbnails && variation.thumbnails[idx] ? (
                                <div className="w-12 h-12 rounded-lg overflow-hidden">
                                  <img src={variation.thumbnails[idx]} alt={option} className="w-full h-full object-cover" />
                                </div>
                              ) : (
                                <div className="px-4 py-2 text-sm font-medium text-slate-700">
                                  {option}
                                </div>
                              )}
                              {selectedVariation[variation.type] === option && (
                                <div className="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full p-0.5 shadow-sm">
                                  <CheckCircle className="w-3 h-3" />
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="flex items-center gap-6 py-4">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wide">Quantity</label>
                  <div className="flex items-center bg-slate-100 rounded-xl p-1">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => product.stock > 0 ? Math.min(product.stock, q + 1) : q + 1)}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {product.stock > 0 ? (
                    <>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={handleAddToCart}
                        className="flex-1 h-14 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:text-orange-500 font-bold"
                      >
                        <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
                      </Button>
                      <Button
                        size="lg"
                        onClick={handleBuyNow}
                        className="flex-1 h-14 rounded-2xl bg-slate-900 hover:bg-orange-600 text-white font-bold shadow-xl shadow-slate-900/10"
                      >
                        Buy Now <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="lg"
                      onClick={handleAddToCart}
                      className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-xl shadow-orange-500/10"
                    >
                      Pre-order Now <Tag className="w-5 h-5 ml-2" />
                    </Button>
                  )}
                </div>

                {/* Trust Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Warranty</p>
                      <p className="text-[10px] text-slate-500">{product.warranty || "1 Year Warranty"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg text-green-600">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Delivery</p>
                      <p className="text-[10px] text-slate-500">Free Shipping over ৳2000</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews-section" className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Customer Reviews</h2>
              <Link to="/reviews" className="text-sm font-bold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                View All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="flex items-center gap-4 mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-center pr-6 border-r border-slate-200">
                <p className="text-4xl font-black text-slate-900">{product.rating.toFixed(1)}</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">out of 5.0</p>
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-slate-200"}`} />
                  ))}
                </div>
                <span className="text-xs text-slate-500 font-medium">{product.reviews} global ratings</span>
              </div>
            </div>
            
            <div className="space-y-8">
              {product.reviewsList && product.reviewsList.length > 0 ? (
                product.reviewsList.map((review) => (
                  <div key={review.id} className="group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{review.userName}</h4>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < review.rating ? "fill-current" : "text-slate-200"}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed pl-13 mb-4">
                      {review.comment}
                    </p>
                    {review.images && review.images.length > 0 && (
                      <div className="flex gap-2 pl-13">
                        {review.images.map((img, idx) => (
                          <div key={idx} className="w-20 h-20 rounded-xl overflow-hidden border border-slate-100">
                            <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Info className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm italic">No reviews yet. Be the first to review!</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">Your Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`p-1 transition-all hover:scale-125 ${star <= rating ? "text-yellow-400" : "text-slate-200"}`}
                      >
                        <Star className="w-8 h-8 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">Your Comment</label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-orange-50 focus:border-orange-500 outline-none transition-all text-sm"
                    placeholder="What did you like or dislike?"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">Add Photos</label>
                  <div className="flex flex-wrap gap-3">
                    {reviewImages.map((img, idx) => (
                      <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-200">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button 
                          type="button"
                          onClick={() => setReviewImages(prev => prev.filter((_, i) => i !== idx))}
                          className="absolute top-0 right-0 bg-red-500 text-white p-0.5 rounded-bl-lg"
                        >
                          <Plus className="w-3 h-3 rotate-45" />
                        </button>
                      </div>
                    ))}
                    <label className="w-16 h-16 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all">
                      <Plus className="w-6 h-6 text-slate-400" />
                      <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/20">
                  Post Review
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {products.filter(p => p.category === product.category && p.id !== product.id).length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">You May Also Like</h2>
              <Link to={`/category/${product.category}`} className="text-sm font-bold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products
                .filter(p => p.category === product.category && p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 p-4 md:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"
          >
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Total Price</p>
                <p className="text-xl font-bold text-orange-600">
                  ৳{((product.discountPrice || product.price || 0) * quantity).toFixed(2)}
                </p>
              </div>
              <Button
                onClick={handleBuyNow}
                className="flex-[2] h-12 rounded-xl bg-slate-900 hover:bg-orange-600 text-white font-bold"
              >
                Buy Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

