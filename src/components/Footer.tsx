import { Facebook, Youtube, Instagram, MessageCircle, Phone, ArrowUp, ShieldCheck, Heart, Video } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  phoneNumber: string;
  whatsappNumber: string;
}

export default function Footer({ phoneNumber, whatsappNumber }: FooterProps) {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/prophete.lokaraoul/', color: 'hover:text-blue-400 hover:bg-blue-950/40 hover:border-blue-500/40' },
    { name: 'YouTube', icon: Youtube, url: 'https://www.youtube.com/results?search_query=loka+raoul', color: 'hover:text-red-400 hover:bg-red-950/40 hover:border-red-500/40' },
    { name: 'TikTok', icon: Video, url: 'https://www.tiktok.com/@raoulloka', color: 'hover:text-emerald-400 hover:bg-emerald-950/40 hover:border-emerald-500/40' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/mme.niangonlokoa', color: 'hover:text-pink-400 hover:bg-pink-950/40 hover:border-pink-500/40' },
  ];

  return (
    <footer className="bg-[#03010b] text-slate-400 border-t border-purple-950/60 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-purple-950/60 pb-10">
          
          {/* Logo & Identity columns */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col items-start gap-2">
              <Logo className="h-20 sm:h-22" />
              <span className="text-[10px] font-semibold tracking-wider text-purple-300 uppercase">
                2ME FONDATION JOKEIRROCHER — BASE DE TRIOMPHE
              </span>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Une église évangélique dévouée à l&apos;expansion du royaume de Dieu, à l&apos;amour fraternel et à l&apos;action humanitaire locale avec la Fondation Jokeirrocher.
            </p>

            {/* Social Shortcuts Row */}
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    title={`Suivez-nous sur ${social.name}`}
                    className={`h-9 w-9 rounded-lg border border-purple-950 bg-purple-950/20 flex items-center justify-center text-slate-400 transition-all ${social.color}`}
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Legal frame columns */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-white text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-yellow-400" />
              Cadre Légal & Reconnaissance
            </h5>
            <div className="rounded-xl bg-[#0d0730]/40 border border-purple-950/60 p-4 space-y-2.5">
              <p className="text-xs text-yellow-400 font-semibold">
                Arrêté Ministériel N° 354/MEMIS/DGAT/DAG/SDVA DU 19.05.2016
              </p>
              <p className="text-[10px] text-slate-400 leading-normal">
                Enregistré officiellement auprès du Ministère de l&apos;Intérieur et de la Sécurité de la République de Côte d&apos;Ivoire.
              </p>
            </div>
          </div>

          {/* Quick Shortcuts column */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-white text-xs font-mono font-bold uppercase tracking-widest">
              Secrétariat
            </h5>
            <div className="space-y-2.5">
              <a href={`tel:${phoneNumber}`} className="flex items-center gap-2 text-xs hover:text-yellow-400 transition-colors">
                <Phone className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                <span>Tél: {phoneNumber}</span>
              </a>
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\+/g, '').replace(/\s/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center gap-2 text-xs hover:text-yellow-400 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>WhatsApp: {whatsappNumber}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Sub-row details */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; 2026 Mission Mondial-Evangelico &amp; Fondation Jokeirrocher. Tous droits réservés.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400">Décret du 19.05.2016</span>
          </div>
        </div>

      </div>

      {/* Button to quickly go to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute bottom-6 right-6 h-8 w-8 rounded-full bg-purple-950/40 border border-purple-800 flex items-center justify-center text-purple-300 hover:text-white hover:border-yellow-400 hover:bg-purple-900/60 transition-all cursor-pointer"
        title="Retour en haut de page"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
