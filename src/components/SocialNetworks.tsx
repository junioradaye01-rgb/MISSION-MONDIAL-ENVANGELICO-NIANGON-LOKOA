import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Facebook, 
  Youtube, 
  Instagram, 
  MessageCircle, 
  Phone, 
  Share2, 
  ExternalLink, 
  Check, 
  Copy, 
  Sparkles, 
  Volume2, 
  Video, 
  Users 
} from 'lucide-react';

interface SocialNetworksProps {
  phoneNumber: string;
  whatsappNumber: string;
}

export default function SocialNetworks({ phoneNumber, whatsappNumber }: SocialNetworksProps) {
  const [copied, setCopied] = useState(false);

  const formattedWhatsapp = whatsappNumber.replace(/\+/g, '').replace(/\s/g, '');

  const networks = [
    {
      name: 'Facebook Officiel',
      description: 'Suivez le Grand Missionnaire Jokeirrocher en direct pour les cultes, les enseignements et les puissants messages de foi.',
      icon: Facebook,
      url: 'https://www.facebook.com/prophete.lokaraoul/',
      color: 'from-blue-600 to-blue-800',
      shadowColor: 'rgba(37,99,235,0.3)',
      badge: 'Page Officielle',
      actionText: 'Rejoindre sur Facebook',
      stats: '15k+ Abonnés'
    },
    {
      name: 'YouTube Officiel',
      description: 'Accédez à nos archives de messages, d\'enseignements de foi, de séminaires et de témoignages de foi.',
      icon: Youtube,
      url: 'https://www.youtube.com/results?search_query=loka+raoul',
      color: 'from-red-600 to-red-800',
      shadowColor: 'rgba(220,38,38,0.3)',
      badge: 'Replays & Vidéos',
      actionText: 'Regarder sur YouTube',
      stats: 'Abonnés & Vidéos'
    },
    {
      name: 'Instagram',
      description: 'Bénéficiez de nos versets illustrés quotidiens, pensées spirituelles et coulisses de la Fondation.',
      icon: Instagram,
      url: 'https://instagram.com/mme.niangonlokoa',
      color: 'from-pink-600 via-purple-600 to-orange-500',
      shadowColor: 'rgba(219,39,119,0.3)',
      badge: 'Inspirations Quotidiennes',
      actionText: 'Nous suivre',
      stats: 'Communauté Active'
    },
    {
      name: 'TikTok Officiel',
      description: 'Découvrez des extraits courts et percutants des prédications et moments de foi du Grand Missionnaire Jokeirrocher.',
      icon: Video,
      url: 'https://www.tiktok.com/@raoulloka',
      color: 'from-slate-950 via-zinc-900 to-emerald-500',
      shadowColor: 'rgba(16,185,129,0.2)',
      badge: 'Clips Inspirants',
      actionText: 'S\'abonner sur TikTok',
      stats: 'Vidéos Courtes'
    },
    {
      name: 'WhatsApp Intercession',
      description: 'Envoyez vos intentions et requêtes de prière directement à notre secrétariat pour le culte du mercredi (100% Exaucement).',
      icon: MessageCircle,
      url: `https://wa.me/${formattedWhatsapp}?text=Bonjour%20MME,%20je%20souhaite%20partager%20une%20requ%C3%AAte%20de%20pri%C3%A8re...`,
      color: 'from-emerald-500 to-teal-600',
      shadowColor: 'rgba(16,185,129,0.3)',
      badge: 'Écoute & Prière 24/7',
      actionText: 'Écrire sur WhatsApp',
      stats: 'Réponse Rapide'
    },
    {
      name: 'Secrétariat Téléphonique',
      description: 'Contactez directement le secrétariat de la Mission pour des questions administratives ou des rendez-vous.',
      icon: Phone,
      url: `tel:${phoneNumber}`,
      color: 'from-purple-600 to-indigo-700',
      shadowColor: 'rgba(147,51,234,0.3)',
      badge: 'Appel Direct',
      actionText: 'Appeler le Secrétariat',
      stats: '08h - 18h UTC'
    }
  ];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="reseaux" className="py-20 bg-[#060214] border-b border-purple-900/30 relative overflow-hidden">
      {/* Background Decorative Sparks */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-900/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 bg-purple-950/60 border border-purple-800/40 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            Communauté Digitale
          </span>
          <h2 className="mt-4 font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase">
            Suivez-nous sur nos différents réseaux sociaux
          </h2>
          <div className="mt-4 h-1.5 w-16 bg-gradient-to-r from-purple-500 to-yellow-500 mx-auto rounded-full" />
          <p className="mt-5 text-slate-300 text-base leading-relaxed">
            Rejoignez-nous sur nos différents canaux pour suivre nos cultes en direct et recevoir des paroles d&apos;encouragement au quotidien.
          </p>
        </div>

        {/* Bento Grid layout for social media accounts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {networks.map((net, idx) => {
            const Icon = net.icon;
            return (
              <motion.a
                key={net.name}
                href={net.url}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-[#0d0730]/80 backdrop-blur-sm border border-purple-900/40 rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-purple-500/50 transition-colors cursor-pointer"
              >
                {/* Background soft glow on card hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Card Header row with icon & badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${net.color} flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110`} style={{ boxShadow: `0 8px 20px -6px ${net.shadowColor}` }}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-yellow-400 bg-purple-950/80 px-2.5 py-1 rounded-full border border-purple-900/40">
                        {net.badge}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                        <Users className="h-3 w-3 text-purple-400" />
                        {net.stats}
                      </span>
                    </div>
                  </div>

                  {/* Name and Description */}
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-yellow-400 transition-colors">
                    {net.name}
                  </h3>
                  <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                    {net.description}
                  </p>
                </div>

                {/* Bottom interactive action button */}
                <div className="mt-6 pt-5 border-t border-purple-900/20">
                  <div className="flex items-center justify-between text-xs font-bold text-purple-200 group-hover:text-white transition-colors">
                    <span className="group-hover:underline flex items-center gap-1">
                      {net.actionText}
                    </span>
                    <div className="h-7 w-7 rounded-lg bg-purple-900/30 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-slate-950 transition-all duration-300">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Interactive CTA Banner to Share the Website URL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 bg-gradient-to-r from-purple-950 via-[#0d0730] to-purple-950 border border-purple-800/40 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative glowing background ball */}
          <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-pink-500/10 blur-2xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white flex items-center justify-center md:justify-start gap-2">
              <Share2 className="h-6 w-6 text-yellow-400 animate-pulse" />
              Partagez la Bonne Nouvelle autour de vous !
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Copiez le lien de notre site web officiel pour le partager facilement avec vos proches, vos amis ou sur vos propres statuts WhatsApp et Facebook.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            {copied ? (
              <div className="w-full md:w-auto py-3.5 px-6 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg animate-bounce">
                <Check className="h-5 w-5" />
                Lien copié dans le presse-papiers !
              </div>
            ) : (
              <button
                onClick={handleShare}
                className="w-full md:w-auto py-3.5 px-6 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 hover:opacity-90 text-white font-bold rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy className="h-4.5 w-4.5" />
                Copier le lien du Site Web
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
