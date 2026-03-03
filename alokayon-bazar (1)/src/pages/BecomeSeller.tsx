import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Store, CheckCircle, ArrowRight, DollarSign, BarChart, Users } from "lucide-react";
import { Button } from "../components/ui/Button";

export const BecomeSeller: React.FC = () => {
  const benefits = [
    {
      icon: Store,
      title: "Create Your Store",
      description: "Set up your online shop in minutes with our easy-to-use tools."
    },
    {
      icon: Users,
      title: "Reach Millions",
      description: "Connect with customers across the country and grow your brand."
    },
    {
      icon: DollarSign,
      title: "Low Commission",
      description: "Keep more of your earnings with our competitive commission rates."
    },
    {
      icon: BarChart,
      title: "Powerful Analytics",
      description: "Track your sales and performance with detailed insights."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black mb-6">Start Selling on Alokayon Bazar</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10">
              Join thousands of successful sellers and take your business to the next level.
            </p>
            <Link to="/signup?role=seller">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-slate-100 font-bold text-lg px-8 py-4 rounded-full shadow-xl">
                Register as Seller <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Why Sell With Us?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              We provide everything you need to build, manage, and scale your business online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-500">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">How It Works</h2>
              <div className="space-y-8">
                {[
                  "Register your account and verify your business details.",
                  "List your products with high-quality images and descriptions.",
                  "Receive orders and ship products to customers.",
                  "Get paid securely directly to your bank account."
                ].map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-lg text-slate-700 font-medium">{step}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-10 bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8">
                Get Started Now
              </Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-red-500 rounded-[3rem] transform rotate-3 opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Seller Dashboard" 
                className="relative rounded-[3rem] shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
