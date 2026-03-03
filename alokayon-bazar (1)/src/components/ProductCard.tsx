import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, CheckCircle } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { PriceSection } from "./PriceSection";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useAuth();
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const isOutOfStock = product.stock === 0;

  const discountPercentage = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full relative"
    >
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <div className="absolute top-2 left-2 md:top-3 md:left-3 z-10 bg-orange-500 text-white text-[8px] md:text-[10px] font-bold px-1.5 py-0.5 md:px-2 md:py-1 rounded-full shadow-sm">
          -{discountPercentage}%
        </div>
      )}

      {/* Wishlist Icon */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className={`absolute top-2 right-2 md:top-3 md:right-3 z-10 p-1.5 md:p-2 rounded-full shadow-sm transition-all duration-300 ${
          isInWishlist ? "bg-red-50 text-red-500" : "bg-white/80 text-slate-400 hover:text-red-500"
        }`}
      >
        <Heart className={`w-3.5 h-3.5 md:w-4 md:h-4 ${isInWishlist ? "fill-current" : ""}`} />
      </button>

      {/* Image Section */}
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.image || `https://picsum.photos/seed/${product.id}/400/400`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
            <span className="bg-red-600 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-wider shadow-lg">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Content Section */}
      <div className="p-2.5 md:p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="flex-1">
          <div className="flex items-center gap-1 mb-0.5 md:mb-1">
            <span className="text-[8px] md:text-[10px] font-bold text-orange-600 uppercase tracking-wider">
              {product.brand ? product.brand : product.category}
            </span>
            {product.isVerified && (
              <CheckCircle className="w-2.5 h-2.5 md:w-3 md:h-3 text-blue-500 fill-blue-50" />
            )}
          </div>
          
          <h3 className="text-xs md:text-sm font-semibold text-slate-800 line-clamp-2 group-hover:text-orange-600 transition-colors mb-1 md:mb-2 min-h-[32px] md:min-h-[40px]">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between gap-1 mb-1.5 md:mb-2">
            <div className="flex items-center gap-1">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-2.5 h-2.5 md:w-3 md:h-3 ${
                      i < Math.floor(product.rating) ? "fill-current" : "text-slate-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[8px] md:text-[10px] text-slate-400">({product.reviews})</span>
            </div>
          </div>

          <PriceSection 
            price={product.price} 
            discountPrice={product.discountPrice} 
            size="sm"
            className="mb-2 md:mb-3"
          />
        </Link>

        <div className="mt-auto pt-1.5 md:pt-3 border-t border-slate-50 flex items-center justify-between gap-2">
          <div className={`text-[7px] md:text-[10px] font-medium px-1 md:px-2 py-0.5 rounded-full ${
            product.stock > 0 ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
          }`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Pre-order"}
          </div>
          
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className={`p-2 md:p-2 text-white rounded-lg transition-all duration-300 shadow-sm flex items-center gap-1 active:scale-95 relative z-20 ${
              isOutOfStock ? "bg-orange-500 hover:bg-orange-600 px-2 md:px-3" : "bg-slate-900 hover:bg-orange-600"
            }`}
            title={isOutOfStock ? "Pre-order" : "Add to Cart"}
          >
            <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4" />
            {isOutOfStock && <span className="text-[8px] md:text-xs font-bold">Pre-order</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

