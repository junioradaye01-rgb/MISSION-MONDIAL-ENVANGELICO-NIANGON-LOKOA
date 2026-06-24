import { useState, useEffect, FormEvent } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Presentation from './components/Presentation';
import Services from './components/Services';
import ReplaySection from './components/ReplaySection';
import AppointmentSection from './components/AppointmentSection';
import SocialNetworks from './components/SocialNetworks';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import BackgroundMusic from './components/BackgroundMusic';
import { MessageCircle, Settings, X, Phone, Check, RefreshCw, Share2, HelpCircle } from 'lucide-react';

export default function App() {
  // Configurable contact state that updates all buttons and links in real-time
  const [phoneNumber, setPhoneNumber] = useState('+225 05 66 04 52 52');
  const [whatsappNumber, setWhatsappNumber] = useState('+225 07 48 27 22 41');
  const [whatsappMessage, setWhatsappMessage] = useState('Bonjour Secrétariat MME, je souhaite prendre rendez-vous pour un entretien avec le Grand Missionnaire Jokeirrocher.');
  const [churchAddress, setChurchAddress] = useState('Eglise mission mondiale evangelico NIANGON lokoa, 8V8X+85X, Abidjan, Côte d’Ivoire');
  
  // Controls settings panel visibility
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSavedAlert, setIsSavedAlert] = useState(false);

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    setIsSavedAlert(true);
    setTimeout(() => {
      setIsSavedAlert(false);
      setIsSettingsOpen(false);
    }, 1500);
  };

  // Direct floating WhatsApp URL
  const floatingWhatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/g, '').replace(/\s/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#060214] flex flex-col justify-between selection:bg-purple-600 selection:text-white text-slate-100">
      
      {/* Dynamic Header */}
      <Header
        churchName="LA MISSION MONDIAL EVANGELICO"
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Hero Section Banner */}
        <Hero
          phoneNumber={phoneNumber}
          whatsappNumber={whatsappNumber}
          whatsappMessage={whatsappMessage}
          churchAddress={churchAddress}
        />

        {/* Presentation of Church Tab Section */}
        <Presentation />

        {/* Weekly Cult Services Schedule */}
        <Services />

        {/* Replays & Media Library */}
        <ReplaySection />

        {/* Booking Appointments & Contact forms */}
        <AppointmentSection
          churchPhoneNumber={phoneNumber}
          churchWhatsappNumber={whatsappNumber}
        />

        {/* Social Media & Community Networks */}
        <SocialNetworks
          phoneNumber={phoneNumber}
          whatsappNumber={whatsappNumber}
        />

        {/* Interactive Google Map with departure calculations */}
        <MapSection
          churchAddress={churchAddress}
        />

      </main>

      {/* Dynamic Footer with legal citations */}
      <Footer
        phoneNumber={phoneNumber}
        whatsappNumber={whatsappNumber}
      />

      {/* Floating Interactive HUD widgets */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        <BackgroundMusic />
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="h-12 w-12 rounded-full bg-slate-900 text-emerald-400 border border-slate-800 shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer group"
          title="Configurer vos coordonnées réelles"
        >
          <Settings className="h-5 w-5 animate-spin-slow group-hover:text-white" />
        </button>
      </div>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={floatingWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce cursor-pointer"
        title="Discuter directement sur WhatsApp"
      >
        <MessageCircle className="h-7 w-7 fill-white text-emerald-600" />
      </a>

      {/* Slide-over Config Panel (Secrétariat Drawer) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsSettingsOpen(false)}
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-300">
              
              {/* Header */}
              <div className="px-6 py-5 bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2.5">
                  <Settings className="h-5 w-5 text-blue-400 animate-spin-slow" />
                  <div>
                    <h3 className="font-display font-bold text-base leading-none">Panneau du Secrétariat</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono uppercase tracking-wide">Configuration en temps réel</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveSettings} className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Tutorial Callout */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/60 p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-blue-600 font-semibold text-xs uppercase tracking-wider font-mono">
                    <HelpCircle className="h-4 w-4" />
                    <span>Mode d&apos;emploi</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Saisissez vos vrais numéros ci-dessous. Tous les boutons d&apos;appel, itinéraires de cartes et liens de messages WhatsApp du site s&apos;adapteront automatiquement en direct !
                  </p>
                </div>

                {/* Fields */}
                <div className="space-y-4">
                  
                  {/* Phone input */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1 font-bold">Téléphone de l&apos;église *</label>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Ex: +225 01 02 03 04 05"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                      required
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Sert pour les boutons &ldquo;Appeler&rdquo;</p>
                  </div>

                  {/* WhatsApp input */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1 font-bold">Numéro WhatsApp *</label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="Ex: +225 07 07 07 07 07"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                      required
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Format international sans le signe + ni espaces (Ex: 2250707070707)</p>
                  </div>

                  {/* WhatsApp Custom text template */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1 font-bold">Message WhatsApp prédéfini</label>
                    <textarea
                      value={whatsappMessage}
                      onChange={(e) => setWhatsappMessage(e.target.value)}
                      placeholder="Bonjour, je souhaite prendre rendez-vous."
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white resize-none"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Message d&apos;accueil automatique envoyé par les fidèles</p>
                  </div>

                  {/* Address input */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1 font-bold">Adresse exacte / GPS destination *</label>
                    <input
                      type="text"
                      value={churchAddress}
                      onChange={(e) => setChurchAddress(e.target.value)}
                      placeholder="Ex: Yopougon Niangon Lokoa, Abidjan"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                      required
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Utilisé par le bouton d&apos;itinéraire GPS automatique</p>
                  </div>

                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>✨ Configuration sauvegardée en local</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneNumber('+225 05 66 04 52 52');
                      setWhatsappNumber('+225 07 48 27 22 41');
                      setWhatsappMessage('Bonjour Secrétariat MME, je souhaite prendre rendez-vous pour un entretien avec le Grand Missionnaire Jokeirrocher.');
                      setChurchAddress('Eglise mission mondiale evangelico NIANGON lokoa, 8V8X+85X, Abidjan, Côte d’Ivoire');
                    }}
                    className="text-red-500 hover:text-red-700 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Réinitialiser
                  </button>
                </div>
              </form>

              {/* Footer Save Button */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex flex-col gap-2">
                {isSavedAlert ? (
                  <div className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md animate-bounce">
                    <Check className="h-5 w-5" />
                    Coordonnées appliquées !
                  </div>
                ) : (
                  <button
                    onClick={handleSaveSettings}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Appliquer les changements
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold transition-all"
                >
                  Fermer sans enregistrer
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
