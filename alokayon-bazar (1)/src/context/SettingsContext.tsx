import React, { createContext, useContext, useState, useEffect } from "react";

export interface Banner {
  id: string;
  image: string;
  link: string;
  order: number;
  isActive: boolean;
}

export interface CampaignBanner {
  name: string;
  desktopImage: string;
  mobileImage: string;
  offerText: string;
  expiryDate: string;
  isActive: boolean;
}

export interface USPItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
}

export interface StoreSettings {
  storeName: string;
  storeEmail: string;
  storePhone: string;
  currency: string;
  logo: string;
  banners: Banner[];
  campaignBanner: CampaignBanner;
  uspSection: USPItem[];
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  paymentMethods: {
    cod: boolean;
    bkash: { enabled: boolean; number: string; type: "personal" | "merchant" };
    nagad: { enabled: boolean; number: string; type: "personal" | "merchant" };
    card: boolean;
  };
  shipping: {
    standardRate: number;
    expressRate: number;
    freeShippingThreshold: number;
  };
  taxRate: number;
  couponsEnabled: boolean;
  flashSale: {
    enabled: boolean;
    startTime: string;
    endTime: string;
    title: string;
  };
  developerInfo: {
    name: string;
    link: string;
    enabled: boolean;
  };
}

const defaultSettings: StoreSettings = {
  storeName: "Alokayon Bazar",
  storeEmail: "contact@alokayon.com",
  storePhone: "+880 1234 567890",
  currency: "BDT",
  logo: "",
  banners: [
    { id: "1", image: "https://picsum.photos/seed/banner1/1920/600", link: "/#products", order: 1, isActive: true },
    { id: "2", image: "https://picsum.photos/seed/banner2/1920/600", link: "/#products", order: 2, isActive: true },
  ],
  campaignBanner: {
    name: "Eid Fest",
    desktopImage: "https://picsum.photos/seed/eid/1200/400",
    mobileImage: "https://picsum.photos/seed/eid-mob/600/400",
    offerText: "Up to 75% OFF",
    expiryDate: "2026-04-15T00:00:00.000Z",
    isActive: true,
  },
  uspSection: [
    { id: "1", icon: "Truck", title: "Fast Delivery", subtitle: "Within 24-48 Hours" },
    { id: "2", icon: "ShieldCheck", title: "Authentic Products", subtitle: "100% Genuine Items" },
    { id: "3", icon: "CreditCard", title: "Secure Payment", subtitle: "Multiple Payment Options" },
    { id: "4", icon: "DollarSign", title: "Competitive Price", subtitle: "Best Value for Money" },
  ],
  socialLinks: {
    facebook: "",
    instagram: "",
    twitter: "",
  },
  paymentMethods: {
    cod: true,
    bkash: { enabled: true, number: "01700000000", type: "personal" },
    nagad: { enabled: true, number: "01700000000", type: "personal" },
    card: true,
  },
  shipping: {
    standardRate: 60,
    expressRate: 120,
    freeShippingThreshold: 2000,
  },
  taxRate: 5,
  couponsEnabled: true,
  flashSale: {
    enabled: true,
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 86400000).toISOString(),
    title: "Super Sale Is Live Now",
  },
  developerInfo: {
    name: "Developer Name",
    link: "https://example.com",
    enabled: true,
  },
};

interface SettingsContextType {
  settings: StoreSettings;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem("storeSettings");
    let initialSettings = defaultSettings;
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        initialSettings = {
          ...defaultSettings,
          ...parsed,
          socialLinks: { ...defaultSettings.socialLinks, ...parsed.socialLinks },
          paymentMethods: { ...defaultSettings.paymentMethods, ...parsed.paymentMethods },
          shipping: { ...defaultSettings.shipping, ...parsed.shipping },
          flashSale: { ...defaultSettings.flashSale, ...(parsed.flashSale || {}) },
          developerInfo: { ...defaultSettings.developerInfo, ...(parsed.developerInfo || {}) },
          banners: parsed.banners || defaultSettings.banners,
          campaignBanner: { ...defaultSettings.campaignBanner, ...(parsed.campaignBanner || {}) },
          uspSection: parsed.uspSection || defaultSettings.uspSection,
        };
      } catch (error) {
        console.error("Failed to parse settings from local storage:", error);
      }
    }

    // Deduplicate Banner IDs
    const seenBanners = new Set();
    initialSettings.banners = initialSettings.banners.map(b => {
      let id = b.id;
      while (seenBanners.has(id)) {
        id = `${b.id}-${Math.random().toString(36).substr(2, 9)}`;
      }
      seenBanners.add(id);
      return { ...b, id };
    });

    // Deduplicate USP IDs
    const seenUSP = new Set();
    initialSettings.uspSection = initialSettings.uspSection.map(u => {
      let id = u.id;
      while (seenUSP.has(id)) {
        id = `${u.id}-${Math.random().toString(36).substr(2, 9)}`;
      }
      seenUSP.add(id);
      return { ...u, id };
    });

    return initialSettings;
  });

  useEffect(() => {
    localStorage.setItem("storeSettings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
};
