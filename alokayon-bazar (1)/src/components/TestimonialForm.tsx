import React, { useState } from "react";
import { Star, Send } from "lucide-react";
import { useTestimonials } from "../context/TestimonialContext";
import { Button } from "./ui/Button";
import { motion } from "motion/react";

export const TestimonialForm: React.FC = () => {
  const { addTestimonial } = useTestimonials();
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    comment: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTestimonial({
      name: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      image: `https://i.pravatar.cc/150?u=${Date.now()}` // Random avatar
    });
    setSubmitted(true);
    setFormData({ name: "", rating: 5, comment: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 max-w-2xl mx-auto mt-12"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-black text-slate-900 mb-2">Share Your Experience</h3>
        <p className="text-slate-500">We value your feedback! Let us know what you think.</p>
      </div>

      {submitted ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
            <Send className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
          <p className="text-slate-500">Your review has been submitted successfully.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= formData.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Your Review</label>
            <textarea
              required
              rows={4}
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
              placeholder="Tell us about your experience..."
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/20"
          >
            Submit Review
          </Button>
        </form>
      )}
    </motion.div>
  );
};
