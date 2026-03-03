import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/ui/Button";

export const CategoriesPage: React.FC = () => {
  const { categories, products } = useProducts();
  const [filterLetter, setFilterLetter] = React.useState<string | null>(null);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const filteredCategories = categories.filter(category => {
    if (!filterLetter) return true;
    return category.name?.toUpperCase().startsWith(filterLetter);
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Shop by Category</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Explore our wide range of products across various categories. Find exactly what you're looking for.
          </p>
        </div>

        {/* Alphabet Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setFilterLetter(null)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                filterLetter === null
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => {
              const hasCategories = categories.some(c => c.name?.toUpperCase().startsWith(letter));
              return (
                <button
                  key={letter}
                  onClick={() => setFilterLetter(letter)}
                  disabled={!hasCategories}
                  className={`w-10 h-10 rounded-full text-sm font-bold transition-all flex items-center justify-center ${
                    filterLetter === letter
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                      : hasCategories
                      ? "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                      : "bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-100"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
          {filterLetter && (
            <p className="text-center mt-4 text-slate-500 text-sm">
              Showing categories starting with <span className="font-bold text-orange-600">"{filterLetter}"</span>
              <button 
                onClick={() => setFilterLetter(null)}
                className="ml-2 text-orange-500 hover:underline"
              >
                Clear filter
              </button>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, index) => {
              const productCount = products.filter(p => p.category?.toLowerCase() === (category.name?.toLowerCase() || "")).length;
              return (
                <motion.div
                  key={`${category.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={`/?category=${encodeURIComponent(category.name || "")}`}
                    className="group block bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                          {productCount} Products
                        </span>
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-lg">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                          {category.name}
                        </h3>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        Discover the latest trends and best deals in our {(category.name?.toLowerCase() || "")} collection.
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100 inline-block">
                <ShoppingBag className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No categories found</h3>
                <p className="text-slate-500 mb-6">We couldn't find any categories starting with "{filterLetter}"</p>
                <Button onClick={() => setFilterLetter(null)} className="bg-orange-500 hover:bg-orange-600">
                  Show All Categories
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
