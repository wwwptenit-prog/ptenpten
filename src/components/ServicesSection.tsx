import React, { useState } from 'react';
import {
  Code,
  TrendingUp,
  Palette,
  Video,
  Search,
  Share2,
  Globe,
  Award,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  X,
  MessageSquare,
  ShoppingBag,
  Star,
  Sparkles,
  BadgeCheck,
  Check,
  Clock,
  ShieldCheck,
  Cpu,
  Bot
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { Service, MarketplaceGig } from '../types';
import { GigCard } from './GigCard';
import { OrderCheckoutModal } from './OrderCheckoutModal';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Code,
  TrendingUp,
  Palette,
  Video,
  Search,
  Share2,
  Globe,
  Award
};

interface ServicesSectionProps {
  setActiveTab?: (tab: string, category?: string) => void;
  openAuthModal?: () => void;
  isStandalonePage?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  setActiveTab,
  openAuthModal,
  isStandalonePage = false
}) => {
  const { currentUser, services, gigs, siteSettings, t } = useData();

  // State for Service Detail Modal
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // State for Direct Order Modal (Checkout)
  const [activeGigForOrder, setActiveGigForOrder] = useState<MarketplaceGig | null>(null);
  const [selectedPkgType, setSelectedPkgType] = useState<'basic' | 'standard' | 'premium'>('basic');

  // Top Trending General Gigs
  const featuredGigs = gigs.slice(0, 5);

  const navigateToGigDetail = (gig: MarketplaceGig) => {
    try {
      localStorage.setItem('ptenit_selected_gig_id', gig.id);
      localStorage.setItem('ptenit_return_tab', isStandalonePage ? 'services' : 'home');
    } catch (e) {}
    if (setActiveTab) {
      setActiveTab('marketplace');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Service Detail Page (or Modal) on PTENit
  const handleOpenServiceDetail = (service: Service) => {
    const matchedGig: MarketplaceGig = gigs.find(
      g => g.id === service.id || g.title.toLowerCase() === service.title.toLowerCase()
    ) || {
      id: service.id,
      sellerId: 'ptenit-agency',
      sellerName: 'PTENit Official Agency',
      sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      sellerLevel: 'Top Rated Official Agency',
      title: service.title,
      category: service.category,
      description: service.fullDescription || service.shortDescription,
      thumbnail: service.thumbnail || 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
      rating: service.rating || 5.0,
      reviewsCount: service.reviewsCount || 48,
      packages: service.packages || {
        basic: { name: 'Basic Package', price: 10000, deliveryDays: 3, revisions: '3', features: service.features || ['কাস্টম ডিজাইন'] },
        standard: { name: 'Standard Package', price: 20000, deliveryDays: 5, revisions: '5', features: service.features || ['কাস্টম ডিজাইন', 'এসইও'] },
        premium: { name: 'Premium Package', price: 35000, deliveryDays: 7, revisions: 'Unlimited', features: service.features || ['কাস্টম ডিজাইন', 'এসইও', 'সাপোর্ট'] }
      },
      tags: ['Official', 'PTENit', service.category],
      status: 'active' as const
    };

    navigateToGigDetail(matchedGig);
  };

  // Start Order Checkout Flow from a Service
  const handleStartOrderFromService = (service: Service) => {
    const matchedGig: MarketplaceGig = gigs.find(
      g => g.id === service.id || g.title.toLowerCase() === service.title.toLowerCase()
    ) || {
      id: service.id,
      sellerId: 'ptenit-agency',
      sellerName: 'PTENit Official Agency',
      sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      sellerLevel: 'Top Rated Official Agency',
      title: service.title,
      category: service.category,
      description: service.fullDescription || service.shortDescription,
      thumbnail: service.thumbnail || 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
      rating: service.rating || 5.0,
      reviewsCount: service.reviewsCount || 48,
      packages: service.packages || {
        basic: { name: 'Basic Package', price: 10000, deliveryDays: 3, revisions: '3', features: service.features || ['কাস্টম ডিজাইন'] },
        standard: { name: 'Standard Package', price: 20000, deliveryDays: 5, revisions: '5', features: service.features || ['কাস্টম ডিজাইন', 'এসইও'] },
        premium: { name: 'Premium Package', price: 35000, deliveryDays: 7, revisions: 'Unlimited', features: service.features || ['কাস্টম ডিজাইন', 'এসইও', 'সাপোর্ট'] }
      },
      tags: ['Official', 'PTENit', service.category],
      status: 'active' as const
    };

    setSelectedService(null);
    setActiveGigForOrder(matchedGig);
  };

  // Reusable Unified Service Card Component with Responsive 5 Col PC & 2 Col Mobile Design
  const renderServiceCard = (service: Service) => {
    const IconComponent = iconMap[service.iconName] || Code;
    return (
      <div
        key={service.id}
        className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl border border-slate-200/90 dark:border-slate-700/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#1DB954] transition-all duration-300 flex flex-col justify-between group"
      >
        <div>
          {/* Image Thumbnail */}
          <div className="relative h-28 sm:h-36 md:h-44 overflow-hidden bg-slate-950">
            <img
              src={service.thumbnail || "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80"}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2 left-2 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-slate-900/85 backdrop-blur-md rounded-full text-[9px] sm:text-[10px] font-bold text-white border border-slate-700/50">
              {service.category}
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#1DB954] text-white font-black text-[9px] sm:text-[10px] rounded-full flex items-center gap-1 shadow-xs">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xs:inline">Official</span>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 space-y-1.5 sm:space-y-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-md sm:rounded-lg bg-[#1DB954]/10 text-[#1DB954] flex items-center justify-center shrink-0">
                <IconComponent className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 font-bengali truncate">
                PTENit IT Agency
              </span>
            </div>

            <h3 className="text-xs sm:text-sm md:text-base font-bold font-heading text-slate-900 dark:text-white line-clamp-2 leading-tight group-hover:text-[#1DB954] transition-colors">
              {service.title}
            </h3>

            <p className="text-[10px] sm:text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-bengali hidden sm:block">
              {service.shortDescription}
            </p>

            {/* Feature Bullet Badges */}
            {service.features && service.features.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1">
                {service.features.slice(0, 2).map((feat, idx) => (
                  <span key={idx} className="text-[9px] sm:text-[10px] bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-slate-600/60 flex items-center gap-1">
                    <CheckCircle className="w-2.5 h-2.5 text-[#1DB954]" />
                    <span className="truncate max-w-[90px]">{feat}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-2.5 sm:p-3.5 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between gap-1 bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center gap-1 font-bold text-amber-500 text-[10px] sm:text-xs shrink-0">
            <Star className="w-3 h-3 fill-amber-500" />
            <span>{service.rating || '5.0'}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] sm:text-xs font-black text-[#1DB954] font-bengali">
              {service.priceText || '৳১০,০০০'}
            </span>
            <button
              onClick={() => handleOpenServiceDetail(service)}
              className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-black text-white bg-[#1DB954] hover:bg-emerald-600 transition cursor-pointer shadow-xs active:scale-95 font-bengali"
            >
              বিস্তারিত
            </button>
          </div>
        </div>
      </div>
    );
  };

  const allPublishedServices = services.filter(s => s.published);

  // STANDALONE FULL-PAGE VIEW FOR OFFICIAL AGENCY PACKAGES
  if (isStandalonePage) {
    return (
      <div className="w-full min-h-screen bg-white dark:bg-slate-900 font-bengali text-slate-900 dark:text-slate-100 py-6 sm:py-8 px-3 sm:px-8 md:px-12 lg:px-16 animate-fadeIn">
        <div className="max-w-[1920px] mx-auto space-y-6 sm:space-y-8">
          
          {/* Top Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div className="space-y-1">
              <span className="text-[10px] sm:text-xs font-bold text-[#1DB954] uppercase tracking-wider flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4" />
                PTENit Official Agency
              </span>
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {t('আমাদের অফিশিয়াল এজেন্সি প্যাকেজসমূহ', 'Our Official Agency Packages')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                সরাসরি আমাদের এক্সপার্ট টিম থেকে প্রফেশনাল ওয়েব, মোবাইল অ্যাপ, এআই সফটওয়্যার ও সার্ভিস গ্রহণ করুন।
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-1.5 bg-[#1DB954]/10 text-[#1DB954] border border-[#1DB954]/20 rounded-full text-xs font-bold">
                {allPublishedServices.length} টি প্রস্তুত সার্ভিস
              </span>
            </div>
          </div>

          {/* Full Grid of Agency Services - 5 Cols PC, 2 Cols Phone */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5">
            {allPublishedServices.map(renderServiceCard)}
          </div>

        </div>

        {/* MODAL 1: Agency Service Detail & Package Order Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full p-5 sm:p-8 relative shadow-2xl space-y-6 my-8">
              
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#1DB954] text-slate-700 hover:text-white dark:bg-slate-800 dark:text-slate-300 font-bold text-xs transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>ফিরে যান</span>
                </button>

                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1DB954]/10 text-[#1DB954] flex items-center justify-center shrink-0">
                  {React.createElement(iconMap[selectedService.iconName] || Code, { className: "w-7 h-7 sm:w-8 sm:h-8" })}
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1DB954] uppercase tracking-wider">
                    {selectedService.category} • Official PTENit Agency
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-bengali">
                {selectedService.fullDescription}
              </p>

              <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm font-bengali">
                  এই সার্ভিসের মূল বৈশিষ্ট্যসমূহ (Features):
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-bengali">
                  {selectedService.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1DB954] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Package Tier Options */}
              {selectedService.packages && (
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm font-bengali">
                    প্যাকেজ নির্বাচন করুন:
                  </h4>
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {(['basic', 'standard', 'premium'] as const).map(pKey => {
                      const pkg = selectedService.packages?.[pKey];
                      if (!pkg) return null;
                      const isSelected = selectedPkgType === pKey;
                      return (
                        <div
                          key={pKey}
                          onClick={() => setSelectedPkgType(pKey)}
                          className={`p-2.5 sm:p-3.5 rounded-xl border text-center cursor-pointer transition-all ${
                            isSelected
                              ? 'border-[#1DB954] bg-[#1DB954]/10 ring-2 ring-[#1DB954]/30'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500 block">{pKey}</span>
                          <div className="font-bold text-[11px] sm:text-xs text-slate-900 dark:text-white truncate">{pkg?.name}</div>
                          <div className="font-extrabold text-[#1DB954] text-xs sm:text-sm mt-1">৳{(pkg?.price ?? 0).toLocaleString('bn-BD')}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-500 font-bengali">সার্ভিস শুরু ফি</span>
                  <p className="text-lg sm:text-xl font-bold text-[#1DB954]">{selectedService.priceText || 'কাস্টম রেট'}</p>
                </div>

                <div className="flex gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => handleStartOrderFromService(selectedService)}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#1DB954] hover:bg-emerald-600 text-white font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer font-bengali"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    অর্ডার করুন
                  </button>
                  <a
                    href={`https://wa.me/${siteSettings.whatsapp}?text=I%20am%20interested%20in%20${encodeURIComponent(selectedService.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 hover:bg-slate-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    হোয়াটসঅ্যাপ
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* MODAL 2: Interactive Smart Order Checkout Modal */}
        <OrderCheckoutModal
          gig={activeGigForOrder}
          isOpen={!!activeGigForOrder}
          onClose={() => setActiveGigForOrder(null)}
          currentUser={currentUser}
          siteSettings={siteSettings}
          setActiveTab={setActiveTab}
        />
      </div>
    );
  }

  // HOME PAGE SECTION VIEW
  // 5 items so on PC (5 cols) it fills 1 row, on Phone (2 cols) 4 items fit 2x2 rows
  const visibleAgencyServices = allPublishedServices.slice(0, 5);

  return (
    <section className="py-8 sm:py-12 bg-slate-50 dark:bg-slate-900/80">
      <div className="max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-20 space-y-10 sm:space-y-12">

        {/* SECTION 1: Official Agency Packages */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-[#1DB954] font-bold text-xs uppercase tracking-widest bg-[#1DB954]/10 px-3 py-1 rounded-full border border-[#1DB954]/20">
                <BadgeCheck className="w-4 h-4 text-[#1DB954]" />
                {t('প্রফেশনাল আইটি সলিউশন', 'Professional IT Solutions')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-bengali text-slate-900 dark:text-white leading-tight">
                {t('আমাদের অফিশিয়াল এজেন্সি প্যাকেজসমূহ', 'Our Official Agency Packages')}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-bengali">
                {t('PTENit এর গ্যারান্টিযুক্ত সার্ভিস প্যাকেজ।', 'Guaranteed official IT service packages.')}
              </p>
            </div>

            {setActiveTab && !isStandalonePage && (
              <button
                onClick={() => {
                  setActiveTab('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#1DB954]/10 hover:bg-[#1DB954] text-[#1DB954] hover:text-white border border-[#1DB954]/30 font-black text-xs sm:text-sm md:text-base transition-all shadow-xs flex items-center gap-2 cursor-pointer font-bengali shrink-0 group active:scale-95"
              >
                <span>{t('সবগুলো দেখুন', 'See All')}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          {/* Agency Services Grid (5 cols PC x 1 row, 2 cols Phone x 2 rows) */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5">
            {visibleAgencyServices.map(renderServiceCard)}
          </div>

        </div>

        {/* SECTION 2: Popular Freelance Gigs Row */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[#1DB954] font-bold text-xs uppercase tracking-widest bg-[#1DB954]/10 px-3 py-1 rounded-full border border-[#1DB954]/20">
                <Sparkles className="w-3.5 h-3.5" />
                {t('পপুলার ফ্রিল্যান্সিং গিগস', 'Popular Freelance Gigs')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-bengali text-slate-900 dark:text-white leading-tight">
                {t('জনপ্রিয় গিগ ও ডিজিটাল সার্ভিসসমূহ', 'Popular Gigs & Digital Services')}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-bengali">
                {t('জনপ্রিয় ফ্রিল্যান্সিং গিগস।', 'Popular freelance gigs and services.')}
              </p>
            </div>

            {setActiveTab && (
              <button
                onClick={() => {
                  setActiveTab('marketplace', 'All');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#1DB954]/10 hover:bg-[#1DB954] text-[#1DB954] hover:text-white border border-[#1DB954]/30 font-black text-xs sm:text-sm md:text-base transition-all shadow-xs flex items-center gap-2 cursor-pointer font-bengali shrink-0 group active:scale-95"
              >
                <span>{t('সবগুলো দেখুন', 'See All')}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5">
            {featuredGigs.map(gig => (
              <GigCard
                key={gig.id}
                gig={gig}
                onClick={() => navigateToGigDetail(gig)}
                currentUser={currentUser}
              />
            ))}
          </div>
        </div>

      </div>

      {/* MODAL 1: Agency Service Detail & Package Order Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full p-5 sm:p-8 relative shadow-2xl space-y-6 my-8">
            
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <button
                onClick={() => setSelectedService(null)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#1DB954] text-slate-700 hover:text-white dark:bg-slate-800 dark:text-slate-300 font-bold text-xs transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>ফিরে যান</span>
              </button>

              <button
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1DB954]/10 text-[#1DB954] flex items-center justify-center shrink-0">
                {React.createElement(iconMap[selectedService.iconName] || Code, { className: "w-7 h-7 sm:w-8 sm:h-8" })}
              </div>
              <div>
                <span className="text-xs font-bold text-[#1DB954] uppercase tracking-wider">
                  {selectedService.category} • Official PTENit Agency
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-bengali">
              {selectedService.fullDescription}
            </p>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700">
              <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm font-bengali">
                এই সার্ভিসের মূল বৈশিষ্ট্যসমূহ (Features):
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-bengali">
                {selectedService.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#1DB954] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Package Tier Options */}
            {selectedService.packages && (
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm font-bengali">
                  প্যাকেজ নির্বাচন করুন:
                </h4>
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {(['basic', 'standard', 'premium'] as const).map(pKey => {
                    const pkg = selectedService.packages?.[pKey];
                    if (!pkg) return null;
                    const isSelected = selectedPkgType === pKey;
                    return (
                      <div
                        key={pKey}
                        onClick={() => setSelectedPkgType(pKey)}
                        className={`p-2.5 sm:p-3.5 rounded-xl border text-center cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#1DB954] bg-[#1DB954]/10 ring-2 ring-[#1DB954]/30'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-500 block">{pKey}</span>
                        <div className="font-bold text-[11px] sm:text-xs text-slate-900 dark:text-white truncate">{pkg?.name}</div>
                        <div className="font-extrabold text-[#1DB954] text-xs sm:text-sm mt-1">৳{(pkg?.price ?? 0).toLocaleString('bn-BD')}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs text-slate-500 font-bengali">সার্ভিস শুরু ফি</span>
                <p className="text-lg sm:text-xl font-bold text-[#1DB954]">{selectedService.priceText || 'কাস্টম রেট'}</p>
              </div>

              <div className="flex gap-2.5 w-full sm:w-auto">
                <button
                  onClick={() => handleStartOrderFromService(selectedService)}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#1DB954] hover:bg-emerald-600 text-white font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer font-bengali"
                >
                  <ShoppingBag className="w-4 h-4" />
                  অর্ডার করুন
                </button>
                <a
                  href={`https://wa.me/${siteSettings.whatsapp}?text=I%20am%20interested%20in%20${encodeURIComponent(selectedService.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 hover:bg-slate-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  হোয়াটসঅ্যাপ
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: Interactive Smart Order Checkout Modal */}
      <OrderCheckoutModal
        gig={activeGigForOrder}
        isOpen={!!activeGigForOrder}
        onClose={() => setActiveGigForOrder(null)}
        currentUser={currentUser}
        siteSettings={siteSettings}
        setActiveTab={setActiveTab}
      />
    </section>
  );
};
