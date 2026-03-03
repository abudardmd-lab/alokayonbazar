import React from "react";
import { motion } from "motion/react";
import { Shield, FileText, HelpCircle, RefreshCw, CreditCard, Scale, Award } from "lucide-react";

interface PolicyPageProps {
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ title, icon, content }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100"
        >
          {/* Header */}
          <div className="bg-slate-900 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-50" />
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-orange-500">
                {icon}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">{title}</h1>
              <p className="text-slate-400 mt-4 text-lg">Last Updated: February 28, 2026</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-16 prose prose-slate max-w-none">
            {content}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Specific Policy Content Components
export const ReturnPolicy: React.FC = () => (
  <PolicyPage
    title="Return Policy"
    icon={<RefreshCw className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">7-Day Return Policy</h2>
          <p className="text-slate-600 leading-relaxed">
            At Alokayon Bazar, we want you to be completely satisfied with your purchase. If you are not happy with your product, you can return it within 7 days of delivery for a full refund or exchange.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Conditions for Return</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            <li>The product must be unused, unworn, and in the same condition as received.</li>
            <li>The product must be in its original packaging with all tags and labels intact.</li>
            <li>Proof of purchase (invoice/order ID) must be provided.</li>
            <li>Items on clearance or final sale are not eligible for return.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">How to Initiate a Return</h2>
          <p className="text-slate-600 leading-relaxed">
            You can initiate a return directly from your User Dashboard under the "My Orders" section. Alternatively, you can contact our support team at support@alokayonbazar.com.
          </p>
        </section>
      </div>
    }
  />
);

export const PrivacyPolicy: React.FC = () => (
  <PolicyPage
    title="Privacy Policy"
    icon={<Shield className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Information We Collect</h2>
          <p className="text-slate-600 leading-relaxed">
            We collect information you provide directly to us, such as when you create an account, make a purchase, or contact our support team. This may include your name, email address, phone number, and shipping address.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
          <p className="text-slate-600 leading-relaxed">
            We use the information we collect to process your orders, communicate with you about your account, and improve our services. We do not sell your personal information to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Security</h2>
          <p className="text-slate-600 leading-relaxed">
            We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>
      </div>
    }
  />
);

export const WarrantyPolicy: React.FC = () => (
  <PolicyPage
    title="Warranty Policy"
    icon={<Award className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Standard Warranty</h2>
          <p className="text-slate-600 leading-relaxed">
            Most of our electronic products come with a 1-year manufacturer warranty. This covers manufacturing defects but does not cover accidental damage or wear and tear.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Warranty Claims</h2>
          <p className="text-slate-600 leading-relaxed">
            To make a warranty claim, please keep your original invoice and contact the authorized service center of the brand. If you need assistance, our support team is happy to help.
          </p>
        </section>
      </div>
    }
  />
);

export const HelpCenter: React.FC = () => (
  <PolicyPage
    title="Help Center"
    icon={<HelpCircle className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">How do I track my order?</h3>
              <p className="text-slate-600 text-sm">You can track your order status in the "My Orders" section of your dashboard.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">What are the delivery charges?</h3>
              <p className="text-slate-600 text-sm">Delivery charges vary based on your location and the weight of the product. You can see the exact charge at checkout.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">Do you offer Cash on Delivery?</h3>
              <p className="text-slate-600 text-sm">Yes, we offer Cash on Delivery for most locations in Bangladesh.</p>
            </div>
          </div>
        </section>
      </div>
    }
  />
);

export const TermsConditions: React.FC = () => (
  <PolicyPage
    title="Terms & Conditions"
    icon={<Scale className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Agreement to Terms</h2>
          <p className="text-slate-600 leading-relaxed">
            By accessing or using Alokayon Bazar, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">User Accounts</h2>
          <p className="text-slate-600 leading-relaxed">
            You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
          </p>
        </section>
      </div>
    }
  />
);

export const EMIPolicy: React.FC = () => (
  <PolicyPage
    title="EMI Policy"
    icon={<CreditCard className="w-10 h-10" />}
    content={
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">EMI Availability</h2>
          <p className="text-slate-600 leading-relaxed">
            We offer EMI (Equated Monthly Installment) facilities for purchases above ৳10,000 with selected banks.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">EMI Tenures</h2>
          <p className="text-slate-600 leading-relaxed">
            You can choose from 3, 6, 9, or 12-month EMI plans depending on your bank's policy.
          </p>
        </section>
      </div>
    }
  />
);
