import React from "react";
import { motion } from "motion/react";

export const OurStory: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100"
        >
          <h1 className="text-4xl font-black text-slate-900 mb-8 text-center">Our Story</h1>
          
          <div className="prose prose-lg prose-slate mx-auto">
            <p className="lead text-xl text-slate-600 mb-6">
              Welcome to Alokayon Bazar, where tradition meets modern convenience.
            </p>
            
            <p className="mb-6">
              Founded with a vision to bring high-quality products to your doorstep, Alokayon Bazar has grown from a small local shop to a trusted online marketplace. We believe in the power of community and the importance of delivering value to our customers.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Our Mission</h3>
            <p className="mb-6">
              Our mission is simple: to provide an exceptional shopping experience with a curated selection of products that enhance your lifestyle. We are committed to quality, authenticity, and customer satisfaction.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Why Choose Us?</h3>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>Authentic products guaranteed</li>
              <li>Fast and reliable delivery</li>
              <li>Customer-centric support</li>
              <li>Secure payment options</li>
            </ul>

            <p>
              Thank you for being a part of our journey. We look forward to serving you!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
