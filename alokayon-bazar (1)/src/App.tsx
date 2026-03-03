import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";
import { OrderProvider } from "./context/OrderContext";
import { SettingsProvider } from "./context/SettingsContext";
import { CouponProvider } from "./context/CouponContext";
import { NotificationProvider } from "./context/NotificationContext";
import { TestimonialProvider } from "./context/TestimonialContext";
import { MessageProvider } from "./context/MessageContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Login } from "./pages/Login";
import { SignUp } from "./pages/SignUp";
import { AdminLayout } from "./components/admin/AdminLayout";
import { DashboardHome } from "./pages/admin/DashboardHome";
import { ProductList } from "./pages/admin/ProductList";
import { AddProduct } from "./pages/admin/AddProduct";
import { OrderList } from "./pages/admin/OrderList";
import { CategoryList } from "./pages/admin/CategoryList";
import { CustomerList } from "./pages/admin/CustomerList";
import { SellerList } from "./pages/admin/SellerList";
import { Settings } from "./pages/admin/Settings";
import { Payments } from "./pages/admin/Payments";
import { Shipping } from "./pages/admin/Shipping";
import { AIChatbot } from "./components/AIChatbot";
import { MobileBottomNav } from "./components/MobileBottomNav";

import { AdminCoupons } from "./pages/admin/AdminCoupons";
import { AdminNotifications } from "./pages/admin/AdminNotifications";
import { AdminMessages } from "./pages/admin/AdminMessages";
import { UIConfiguration } from "./pages/admin/UIConfiguration";
import { SellerDashboard } from "./pages/seller/SellerDashboard";
import { UserDashboard } from "./pages/user/UserDashboard";
import { ReturnPolicy, PrivacyPolicy, WarrantyPolicy, HelpCenter, TermsConditions, EMIPolicy } from "./pages/PolicyPage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { OurStory } from "./pages/OurStory";
import { ContactUs } from "./pages/ContactUs";
import { BecomeSeller } from "./pages/BecomeSeller";

import { OrderSuccess } from "./pages/OrderSuccess";

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user?.role !== "admin" && user?.role !== "seller" && user?.role !== "moderator") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CouponProvider>
          <CartProvider>
            <OrderProvider>
              <SettingsProvider>
                <NotificationProvider>
                  <TestimonialProvider>
                    <MessageProvider>
                      <Router>
                        <ScrollToTop />
                        <Routes>
                        {/* Admin Routes with Sidebar Layout */}
                        <Route path="/admin/*" element={
                          <ProtectedRoute adminOnly>
                            <AdminLayout>
                              <Routes>
                                <Route path="dashboard" element={<DashboardHome />} />
                                <Route path="seller-dashboard" element={<SellerDashboard />} />
                                <Route path="products" element={<ProductList />} />
                                <Route path="add-product" element={<AddProduct />} />
                                <Route path="edit-product/:id" element={<AddProduct />} />
                                <Route path="categories" element={<CategoryList />} />
                                <Route path="orders" element={<OrderList />} />
                                <Route path="customers" element={<CustomerList />} />
                                <Route path="sellers" element={<SellerList />} />
                                <Route path="messages" element={<AdminMessages />} />
                                <Route path="settings" element={<Settings />} />
                                <Route path="payments" element={<Payments />} />
                                <Route path="shipping" element={<Shipping />} />
                                <Route path="coupons" element={<AdminCoupons />} />
                                <Route path="notifications" element={<AdminNotifications />} />
                                <Route path="ui-config" element={<UIConfiguration />} />
                                {/* Placeholders for other routes */}
                                <Route path="*" element={<DashboardHome />} />
                              </Routes>
                            </AdminLayout>
                          </ProtectedRoute>
                        } />

                        {/* Public/User Routes with Navbar/Footer */}
                        <Route path="*" element={
                          <div className="flex flex-col min-h-screen">
                            <Navbar />
                            <main className="flex-grow">
                              <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/product/:id" element={<ProductDetails />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                                <Route path="/order-success" element={<OrderSuccess />} />
                                <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/signup" element={<SignUp />} />
                                <Route path="/categories" element={<CategoriesPage />} />
                                <Route path="/reviews" element={<ReviewsPage />} />
                                <Route path="/our-story" element={<OurStory />} />
                                <Route path="/contact-us" element={<ContactUs />} />
                                <Route path="/become-seller" element={<BecomeSeller />} />
                                <Route path="/return-policy" element={<ReturnPolicy />} />
                                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                                <Route path="/warranty-policy" element={<WarrantyPolicy />} />
                                <Route path="/help-center" element={<HelpCenter />} />
                                <Route path="/terms-conditions" element={<TermsConditions />} />
                                <Route path="/emi-policy" element={<EMIPolicy />} />
                              </Routes>
                            </main>
                            <Footer />
                            <AIChatbot />
                            <MobileBottomNav />
                          </div>
                        } />
                      </Routes>
                    </Router>
                  </MessageProvider>
                </TestimonialProvider>
              </NotificationProvider>
              </SettingsProvider>
            </OrderProvider>
          </CartProvider>
        </CouponProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
