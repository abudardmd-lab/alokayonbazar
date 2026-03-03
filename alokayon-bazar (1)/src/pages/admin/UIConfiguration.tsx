import React, { useState } from "react";
import { useSettings, Banner, USPItem } from "../../context/SettingsContext";
import { Button } from "../../components/ui/Button";
import { 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  MoveUp, 
  MoveDown, 
  Save, 
  Clock, 
  Zap, 
  Layout, 
  CheckCircle2,
  AlertCircle,
  Upload
} from "lucide-react";

export const UIConfiguration: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const [activeTab, setActiveTab] = useState<"banners" | "campaign" | "usp" | "flash-sale">("banners");
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateSettings(localSettings);
    setTimeout(() => setIsSaving(false), 1000);
  };

  // Banner Handlers
  const addBanner = () => {
    const newBanner: Banner = {
      id: Date.now().toString(),
      image: "https://picsum.photos/seed/new/1920/600",
      link: "/#products",
      order: localSettings.banners.length + 1,
      isActive: true
    };
    setLocalSettings({ ...localSettings, banners: [...localSettings.banners, newBanner] });
  };

  const removeBanner = (id: string) => {
    setLocalSettings({ 
      ...localSettings, 
      banners: localSettings.banners.filter(b => b.id !== id) 
    });
  };

  const updateBanner = (id: string, updates: Partial<Banner>) => {
    setLocalSettings({
      ...localSettings,
      banners: localSettings.banners.map(b => b.id === id ? { ...b, ...updates } : b)
    });
  };

  const handleBannerImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateBanner(id, { image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // USP Handlers
  const updateUSP = (id: string, updates: Partial<USPItem>) => {
    setLocalSettings({
      ...localSettings,
      uspSection: localSettings.uspSection.map(u => u.id === id ? { ...u, ...updates } : u)
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">UI Configuration</h1>
          <p className="text-sm sm:text-base text-slate-500">Manage banners, campaigns, and homepage sections.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20"
        >
          {isSaving ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Save className="w-5 h-5" /> Save Changes
            </span>
          )}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-full sm:w-fit overflow-x-auto">
        {[
          { id: "banners", label: "Hero Banners", icon: ImageIcon },
          { id: "campaign", label: "Campaign Banner", icon: Layout },
          { id: "usp", label: "Service Icons", icon: CheckCircle2 },
          { id: "flash-sale", label: "Flash Sale", icon: Zap },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? "bg-white text-orange-600 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-4 sm:p-8">
        {activeTab === "banners" && (
          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Main Slider Banners</h3>
              <Button onClick={addBanner} variant="outline" size="sm" className="w-full sm:w-auto border-slate-200">
                <Plus className="w-4 h-4 mr-2" /> Add Banner
              </Button>
            </div>
            
            <div className="grid gap-4">
              {localSettings.banners.sort((a, b) => a.order - b.order).map((banner) => (
                <div key={banner.id} className="p-4 sm:p-6 border border-slate-100 rounded-3xl bg-slate-50/50 flex flex-col lg:flex-row gap-4 sm:gap-6">
                  <div className="w-full lg:w-64 h-32 sm:h-40 rounded-2xl overflow-hidden border border-slate-200 shrink-0">
                    <img src={banner.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Banner Image</label>
                      <div className="space-y-3">
                        <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:bg-slate-50 transition-colors group">
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => handleBannerImageUpload(banner.id, e)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center justify-center text-slate-400 group-hover:text-orange-500 transition-colors">
                            <Upload className="w-6 h-6 mb-2" />
                            <span className="text-xs font-bold">Click to upload</span>
                          </div>
                        </div>
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                          </div>
                          <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
                            <span className="px-2 bg-slate-50/50 text-slate-300">OR URL</span>
                          </div>
                        </div>
                        <input 
                          type="text" 
                          value={banner.image}
                          onChange={(e) => updateBanner(banner.id, { image: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none text-xs"
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Redirect Link</label>
                      <input 
                        type="text" 
                        value={banner.link}
                        onChange={(e) => updateBanner(banner.id, { link: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Order</label>
                        <input 
                          type="number" 
                          value={banner.order}
                          onChange={(e) => updateBanner(banner.id, { order: parseInt(e.target.value) })}
                          className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-2 mt-6">
                        <button 
                          onClick={() => updateBanner(banner.id, { isActive: !banner.isActive })}
                          className={`w-12 h-6 rounded-full transition-all relative ${banner.isActive ? "bg-orange-500" : "bg-slate-300"}`}
                        >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${banner.isActive ? "left-7" : "left-1"}`} />
                        </button>
                        <span className="text-xs font-bold text-slate-500">{banner.isActive ? "Active" : "Inactive"}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col justify-end gap-2 mt-4 sm:mt-0">
                    <button 
                      onClick={() => removeBanner(banner.id)}
                      className="p-3 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors w-full sm:w-auto flex justify-center"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "campaign" && (
          <div className="space-y-6 sm:space-y-8 max-w-3xl">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Campaign Banner (Eid Fest)</h3>
            
            <div className="grid gap-6">
              <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <AlertCircle className="w-6 h-6 text-orange-500" />
                <p className="text-sm text-orange-700">
                  This banner appears in the middle of the homepage. You can set separate images for desktop and mobile.
                </p>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <button 
                  onClick={() => setLocalSettings({
                    ...localSettings,
                    campaignBanner: { ...localSettings.campaignBanner, isActive: !localSettings.campaignBanner.isActive }
                  })}
                  className={`w-14 h-7 rounded-full transition-all relative ${localSettings.campaignBanner.isActive ? "bg-orange-500" : "bg-slate-300"}`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${localSettings.campaignBanner.isActive ? "left-8" : "left-1"}`} />
                </button>
                <span className="font-bold text-slate-700">Campaign {localSettings.campaignBanner.isActive ? "Enabled" : "Disabled"}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Campaign Name</label>
                  <input 
                    type="text" 
                    value={localSettings.campaignBanner.name}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      campaignBanner: { ...localSettings.campaignBanner, name: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Offer Text (e.g. Up to 75% OFF)</label>
                  <input 
                    type="text" 
                    value={localSettings.campaignBanner.offerText}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      campaignBanner: { ...localSettings.campaignBanner, offerText: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Desktop Image URL</label>
                  <input 
                    type="text" 
                    value={localSettings.campaignBanner.desktopImage}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      campaignBanner: { ...localSettings.campaignBanner, desktopImage: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Image URL</label>
                  <input 
                    type="text" 
                    value={localSettings.campaignBanner.mobileImage}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      campaignBanner: { ...localSettings.campaignBanner, mobileImage: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Expiry Date</label>
                  <input 
                    type="datetime-local" 
                    value={localSettings.campaignBanner.expiryDate.split('.')[0]}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      campaignBanner: { ...localSettings.campaignBanner, expiryDate: new Date(e.target.value).toISOString() }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "usp" && (
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Service Icons (USP Section)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {localSettings.uspSection.map((usp) => (
                <div key={usp.id} className="p-4 sm:p-6 border border-slate-100 rounded-3xl bg-slate-50/50 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200 text-orange-500">
                      <Layout className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Icon Name (Lucide)</label>
                      <input 
                        type="text" 
                        value={usp.icon}
                        onChange={(e) => updateUSP(usp.id, { icon: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Title</label>
                      <input 
                        type="text" 
                        value={usp.title}
                        onChange={(e) => updateUSP(usp.id, { title: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Subtitle</label>
                      <input 
                        type="text" 
                        value={usp.subtitle}
                        onChange={(e) => updateUSP(usp.id, { subtitle: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "flash-sale" && (
          <div className="space-y-6 sm:space-y-8 max-w-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Flash Sale Settings</h3>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setLocalSettings({
                    ...localSettings,
                    flashSale: { ...localSettings.flashSale, enabled: !localSettings.flashSale.enabled }
                  })}
                  className={`w-14 h-7 rounded-full transition-all relative ${localSettings.flashSale.enabled ? "bg-orange-500" : "bg-slate-300"}`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${localSettings.flashSale.enabled ? "left-8" : "left-1"}`} />
                </button>
                <span className="font-bold text-slate-700">Flash Sale {localSettings.flashSale.enabled ? "Active" : "Inactive"}</span>
              </div>

              <div className="grid gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Sale Title</label>
                  <input 
                    type="text" 
                    value={localSettings.flashSale.title}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      flashSale: { ...localSettings.flashSale, title: e.target.value }
                    })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Start Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                      <input 
                        type="datetime-local" 
                        value={localSettings.flashSale.startTime?.split('.')[0] || ""}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          flashSale: { ...localSettings.flashSale, startTime: new Date(e.target.value).toISOString() }
                        })}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">End Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                      <input 
                        type="datetime-local" 
                        value={localSettings.flashSale.endTime.split('.')[0]}
                        onChange={(e) => setLocalSettings({
                          ...localSettings,
                          flashSale: { ...localSettings.flashSale, endTime: new Date(e.target.value).toISOString() }
                        })}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-500" /> Preview
                </h4>
                <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">{localSettings.flashSale.title}</p>
                    <p className="text-sm text-slate-500">Ending in: 06 : 39 : 17</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${localSettings.flashSale.enabled ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                    {localSettings.flashSale.enabled ? "Live" : "Off"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
