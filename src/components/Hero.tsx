import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Phone, Navigation, Clock, Calendar, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  phoneNumber: string;
  whatsappNumber: string;
  whatsappMessage: string;
  churchAddress: string;
}

export default function Hero({ phoneNumber, whatsappNumber, whatsappMessage, churchAddress }: HeroProps) {
  // Direct WhatsApp link
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\+/g, '').replace(/\s/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
  
  // Direct GPS route link
  const gpsUrl = 'https://maps.app.goo.gl/wFtBCguZnRZPNxrq8';

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
      decay: number;
      sway: number;
      swaySpeed: number;
      time: number;
    }

    interface Smoke {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      maxAlpha: number;
      color: string;
      rotation: number;
      rotationSpeed: number;
    }

    const sparks: Spark[] = [];
    const smokePuffs: Smoke[] = [];

    // Initialize background smoke clouds
    const smokeCount = 14;
    for (let i = 0; i < smokeCount; i++) {
      smokePuffs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -0.08 - Math.random() * 0.1,
        radius: 140 + Math.random() * 160,
        alpha: 0,
        maxAlpha: 0.03 + Math.random() * 0.05,
        color: Math.random() > 0.5 ? 'rgba(25, 18, 55, 0.4)' : 'rgba(12, 12, 22, 0.4)',
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.0015
      });
    }

    const createSpark = (): Spark => {
      // Create embers mainly rising from bottom-left
      const isBottomLeft = Math.random() < 0.75;
      const x = isBottomLeft ? Math.random() * (width * 0.4) : Math.random() * width;
      const y = height + 10;
      const size = 1.0 + Math.random() * 2.8;
      
      const colors = [
        'rgba(239, 68, 68, ',   // Red
        'rgba(249, 115, 22, ',  // Orange
        'rgba(245, 158, 11, ',  // Amber
        'rgba(239, 68, 68, ',   // Red
        'rgba(220, 38, 38, '    // Deep red
      ];
      const colorPrefix = colors[Math.floor(Math.random() * colors.length)];

      return {
        x,
        y,
        vx: (0.4 + Math.random() * 1.6) * (isBottomLeft ? 1 : (Math.random() - 0.5) * 1.5),
        vy: -1.0 - Math.random() * 2.2,
        size,
        alpha: 0.4 + Math.random() * 0.6,
        color: colorPrefix,
        decay: 0.0012 + Math.random() * 0.0025,
        sway: Math.random() * 2.5,
        swaySpeed: 0.01 + Math.random() * 0.015,
        time: Math.random() * 100
      };
    };

    // Pre-populate initial sparks
    for (let i = 0; i < 40; i++) {
      const s = createSpark();
      s.y = Math.random() * height;
      s.alpha = Math.random() * 0.8;
      sparks.push(s);
    }

    const render = () => {
      ctx.fillStyle = '#07031e';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Fiery Bottom-Left Glow (matches video)
      const fireGlow = ctx.createRadialGradient(0, height, 5, 0, height, Math.max(width * 0.5, 340));
      fireGlow.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
      fireGlow.addColorStop(0.3, 'rgba(249, 115, 22, 0.12)');
      fireGlow.addColorStop(0.7, 'rgba(245, 158, 11, 0.03)');
      fireGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = fireGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Divine Top Light Center (matches video)
      const topGlow = ctx.createRadialGradient(width / 2, -20, 10, width / 2, -20, Math.max(height * 0.65, 380));
      topGlow.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
      topGlow.addColorStop(0.2, 'rgba(207, 250, 254, 0.16)');
      topGlow.addColorStop(0.5, 'rgba(168, 85, 247, 0.06)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. Draw and Update Smoke Clouds/Puffs
      smokePuffs.forEach((puff) => {
        puff.y += puff.vy;
        puff.x += puff.vx;
        puff.rotation += puff.rotationSpeed;

        if (puff.y + puff.radius < 0) {
          puff.y = height + puff.radius;
          puff.x = Math.random() * width;
          puff.alpha = 0;
        }

        if (puff.alpha < puff.maxAlpha) {
          puff.alpha += 0.0005;
        }

        ctx.save();
        ctx.translate(puff.x, puff.y);
        ctx.rotate(puff.rotation);
        
        const smokeGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, puff.radius);
        smokeGrad.addColorStop(0, puff.color.replace('0.4', puff.alpha.toString()));
        smokeGrad.addColorStop(0.5, puff.color.replace('0.4', (puff.alpha * 0.4).toString()));
        smokeGrad.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = smokeGrad;
        ctx.beginPath();
        ctx.arc(0, 0, puff.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 4. Update and Draw Sparks/Embers
      if (sparks.length < 55 && Math.random() < 0.22) {
        sparks.push(createSpark());
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.time += s.swaySpeed;
        s.y += s.vy;
        s.x += s.vx + Math.sin(s.time) * s.sway * 0.4;
        s.alpha -= s.decay;

        if (s.alpha <= 0 || s.y + s.size < 0 || s.x < 0 || s.x > width) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${s.alpha})`;
        
        ctx.shadowBlur = s.size * 2;
        ctx.shadowColor = 'rgba(239, 68, 68, 0.7)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="accueil" className="relative min-h-screen bg-[#07031e] text-white flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Background Hero with Dynamic Live Video Canvas */}
      <div className="absolute inset-0 z-0">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Soft opacity fallback layer of sanctuary image to maintain brand essence in shadows */}
        <img
          src="/src/assets/images/church_hero_banner_1782253713052.jpg"
          alt="MME Niangon Lokoa"
          className="w-full h-full object-cover object-center scale-105 opacity-30 pointer-events-none mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        {/* Deep elegant gradients for text readability and high-contrast styling */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07031e]/70 via-transparent to-[#07031e]/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060214]/90 via-transparent to-[#07031e]/30 z-10" />
        
        {/* Subtle decorative grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-40 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
        {/* Logo and Accent Tag */}
        <div className="flex flex-col items-center justify-center gap-4 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex items-center justify-center z-30 animate-float"
          >
            <Logo className="h-24 sm:h-28 md:h-36 lg:h-40" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] sm:text-xs font-semibold tracking-wider uppercase max-w-[90vw] text-center"
          >
            <span className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse shrink-0" />
            2ME FONDATION JOKEIRROCHER — BASE DE TRIOMPHE
          </motion.div>
        </div>

        {/* Church Main Title inspired by the organization of words in the logo */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col items-center justify-center space-y-3 sm:space-y-4"
        >
          {/* 1. MISSION with blue accent lines */}
          <div className="flex items-center justify-center gap-3 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
            <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent to-blue-400/80" />
            <span className="text-blue-300 font-display font-extrabold text-[20px] sm:text-[26px] tracking-[0.45em] uppercase whitespace-nowrap pl-[0.45em]">
              MISSION
            </span>
            <div className="h-[2px] flex-grow bg-gradient-to-l from-transparent to-blue-400/80" />
          </div>

          {/* 2. MONDIAL - EVANGELICO with bold red-to-rose-to-amber logo-inspired text */}
          <h1 className="font-display font-black text-[22px] sm:text-[28px] tracking-tight leading-none uppercase">
            <span className="bg-gradient-to-r from-red-500 via-rose-500 to-amber-500 bg-clip-text text-transparent drop-shadow-2xl">
              Mondial-Evangelico
            </span>
          </h1>

          {/* 3. FONDATION JOKEIRROCHER with subtitle style */}
          <div className="flex flex-col items-center w-full">
            <div className="h-[1px] w-36 sm:w-48 bg-gradient-to-r from-transparent via-slate-400 to-transparent my-1 sm:my-2 opacity-40" />
            <span className="text-sm sm:text-xl md:text-2xl font-bold text-white tracking-[0.25em] uppercase font-sans drop-shadow-md text-center pl-[0.25em]">
              Fondation Jokeirrocher
            </span>
          </div>
        </motion.div>

        {/* Location Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 font-display font-medium text-lg sm:text-xl md:text-2xl text-yellow-100/90 tracking-wide max-w-3xl mx-auto"
        >
          Niangon Lokoa — Yopougon, Abidjan
        </motion.p>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-3 text-base sm:text-lg text-yellow-400 font-mono font-bold italic tracking-wide"
        >
          &ldquo;Le salut pour tous les peuples&rdquo;
        </motion.p>

        {/* Breathtaking Dedicated Highlights Container */}
        <div className="mt-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4 w-full">
          {/* Sunday banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="px-4 py-3 rounded-2xl bg-gradient-to-br from-purple-600/25 via-slate-900/90 to-amber-500/15 border border-purple-500/40 text-white shadow-[0_0_20px_rgba(168,85,247,0.15)] flex flex-col justify-center items-center text-center gap-1 min-h-[92px] hover:border-purple-500/60 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              <span className="text-purple-300 font-extrabold text-[11px] uppercase tracking-wider">
                DIMANCHE 08h00
              </span>
            </div>
            <p className="font-bold text-xs sm:text-sm text-yellow-400 tracking-wide">
              GRAND CULTE P.D.G
            </p>
            <p className="text-[11px] text-gray-300 font-extrabold tracking-wide">
              Prophéties, Délivrances, Guérisons
            </p>
          </motion.div>

          {/* Wednesday banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="px-4 py-3 rounded-2xl bg-gradient-to-br from-red-600/25 via-slate-900/90 to-amber-600/20 border border-red-500/40 text-white shadow-[0_0_20px_rgba(239,68,68,0.15)] flex flex-col justify-center items-center text-center gap-1 min-h-[92px] hover:border-red-500/60 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-red-400 font-extrabold text-[11px] uppercase tracking-wider">
                MERCREDI 17h59
              </span>
            </div>
            <p className="font-bold text-xs sm:text-sm text-yellow-300 tracking-wide">
              100% EXAUCEMENT
            </p>
            <p className="text-[11px] text-gray-300 font-extrabold tracking-wide">
              Le rendez-vous des ultras-pentecôtistes
            </p>
          </motion.div>

          {/* Saturday banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="px-4 py-3 rounded-2xl bg-gradient-to-br from-cyan-600/25 via-slate-900/90 to-blue-600/20 border border-cyan-500/40 text-white shadow-[0_0_20px_rgba(6,182,212,0.15)] flex flex-col justify-center items-center text-center gap-1 min-h-[92px] hover:border-cyan-500/60 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-400 font-extrabold text-[11px] uppercase tracking-wider">
                SAMEDI 08h00
              </span>
            </div>
            <p className="font-bold text-xs sm:text-sm text-cyan-300 tracking-wide">
              LIGNE DE PRIÈRE & CONTRÔLE SPIRITUEL
            </p>
            <p className="text-[11px] text-gray-300 font-extrabold tracking-wide">
              Imposition des mains & délivrance spirituelle
            </p>
          </motion.div>
        </div>

        {/* Interactive Quick Stats / Highlights */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 border border-purple-500/20 rounded-2xl bg-[#0e092d]/60 backdrop-blur-md p-4 sm:p-6 shadow-2xl spiritual-glow"
        >
          <div className="flex items-center gap-4 px-4 py-2 sm:border-r border-purple-500/20 text-left">
            <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-300">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-purple-300 uppercase font-mono tracking-wider font-bold">Culte Glorieux P.D.G</p>
              <p className="text-sm font-semibold text-white">Dimanche • 08h - 11h</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 sm:border-r border-purple-500/20 text-left">
            <div className="h-10 w-10 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400 border border-red-500/30">
              <Sparkles className="h-5 w-5 animate-pulse text-red-400" />
            </div>
            <div>
              <p className="text-[10px] text-red-400 uppercase font-mono tracking-wider font-black">Miracles & Délivrance 🔥</p>
              <p className="text-sm font-bold text-white">Mer. 17h59 & Sam. 08h00</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 text-left">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/20 flex items-center justify-center text-yellow-400">
              <Navigation className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-yellow-400 uppercase font-mono tracking-wider font-bold">Arrêté Ministériel</p>
              <p className="text-xs font-semibold font-mono text-yellow-300">N° 354/MEMIS/DGAT</p>
            </div>
          </div>
        </motion.div>

        {/* Primary Action Call-To-Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          {/* WhatsApp Direct Link */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-500 hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-emerald-950/40 transition-all active:scale-98 flex items-center justify-center gap-2.5 text-base cursor-pointer"
          >
            <MessageCircle className="h-5 w-5 animate-bounce" />
            Prendre Rendez-vous WhatsApp
          </a>

          {/* GPS Direction Launch Button */}
          <a
            href={gpsUrl}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-purple-950/40 transition-all active:scale-98 flex items-center justify-center gap-2.5 text-base cursor-pointer"
          >
            <Navigation className="h-5 w-5" />
            Itinéraire GPS en direct
          </a>

          {/* Quick Info Trigger */}
          <a
            href="#presentation"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-medium rounded-xl border border-purple-500/30 transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
          >
            Le Ministère
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Quick Contacts Header Panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-12 text-slate-400 text-xs sm:text-sm flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono"
        >
          <a href={`tel:${phoneNumber}`} className="hover:text-yellow-400 flex items-center gap-1.5 transition-colors bg-purple-950/40 border border-purple-900/30 px-3.5 py-1.5 rounded-full">
            <Phone className="h-3.5 w-3.5 text-purple-400" />
            Téléphone: <span className="text-yellow-400 font-bold">{phoneNumber}</span>
          </a>
          <span className="hidden sm:inline text-slate-700">|</span>
          <span className="flex items-center gap-1.5 bg-purple-950/40 border border-purple-900/30 px-3.5 py-1.5 rounded-full">
            <Navigation className="h-3.5 w-3.5 text-yellow-400" />
            Localisation: <span className="text-slate-200">8V8X+85X, Niangon Lokoa</span>
          </span>
        </motion.div>
      </div>

      {/* Elegant fade-out boundary at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#060214] to-transparent z-10" />
    </section>
  );
}
