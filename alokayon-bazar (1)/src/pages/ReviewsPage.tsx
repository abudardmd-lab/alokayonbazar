import React from "react";
import { motion } from "motion/react";
import { useProducts } from "../context/ProductContext";
import { Star, MessageSquare, User, Calendar, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export const ReviewsPage: React.FC = () => {
  const { products } = useProducts();

  // Flatten all reviews from all products
  const allReviews = products.flatMap(product => 
    (product.reviewsList || []).map(review => ({
      ...review,
      productName: product.name,
      productId: product.id,
      productImage: product.image
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-yellow-100 text-yellow-600 rounded-2xl mb-4"
          >
            <Star className="w-8 h-8 fill-current" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Customer Reviews
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            See what our customers are saying about their favorite products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allReviews.length > 0 ? (
            allReviews.map((review, index) => (
              <motion.div
                key={`${review.productId}-${review.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <User className="w-6 h-6" />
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
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                    <Calendar className="w-3 h-3" />
                    {new Date(review.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative">
                    <MessageSquare className="absolute -top-1 -left-1 w-8 h-8 text-slate-50 opacity-50" />
                    <p className="text-slate-600 text-sm leading-relaxed relative z-10 italic">
                      "{review.comment}"
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-50">
                  <Link 
                    to={`/product/${review.productId}`}
                    className="flex items-center gap-3 group"
                  >
                    <img 
                      src={review.productImage} 
                      alt={review.productName} 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-100 group-hover:border-orange-200 transition-colors"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reviewed Product</p>
                      <h5 className="text-xs font-bold text-slate-900 truncate group-hover:text-orange-500 transition-colors">
                        {review.productName}
                      </h5>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
                  </Link>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No reviews yet</h3>
              <p className="text-slate-500">Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
