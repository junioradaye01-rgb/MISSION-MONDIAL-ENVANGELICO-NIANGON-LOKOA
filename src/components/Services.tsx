import { useState } from 'react';
import { Calendar, Clock, Sparkles, BookOpen, Music, Users, MessageSquareCode, Flame } from 'lucide-react';

interface Service {
  name: string;
  day: string;
  time: string;
  description: string;
  icon: any;
  accent: 'purple' | 'blue' | 'red' | 'emerald' | 'orange';
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const servicesList: Service[] = [
    {
      name: "Grand Culte P.D.G (Prophéties, Délivrances, Guérisons)",
      day: "Tous les Dimanches",
      time: "08h00 - 11h00",
      description: "Le culte glorieux de notre ministère sous la présidence spirituelle du Grand Missionnaire Jokeirrocher. Un rendez-vous divin marqué par la louange vivante, la proclamation de la parole de foi, la délivrance des captifs et des bénédictions abondantes.",
      icon: Sparkles,
      accent: 'purple',
    },
    {
      name: "Étude Biblique & Enseignement",
      day: "Tous les Mardis",
      time: "18h30 - 20h00",
      description: "Un temps privilégié d'étude approfondie des Saintes Écritures pour fortifier notre connaissance et grandir spirituellement dans la foi chrétienne.",
      icon: BookOpen,
      accent: 'orange',
    },
    {
      name: "100% EXAUCEMENT (Grande Prière & Délivrance)",
      day: "Tous les Mercredis",
      time: "17h59 - 21h30",
      description: "Atmosphère intense de miracles, de brisement de chaînes, d'intercession de combat et de délivrance prophétique. Venez déposer vos fardeaux et repartez avec votre exaucement sous la puissante onction du Grand Missionnaire Jokeirrocher.",
      icon: Flame,
      accent: 'red',
    },
    {
      name: "Ligne de Prière & Imposition des Mains",
      day: "Tous les Samedis",
      time: "08h00 - 10h00",
      description: "Grand programme de restauration spirituelle conduit par le Grand Missionnaire Jokeirrocher. Ligne de Prière spéciale et Imposition des mains pour la guérison de toutes maladies, infirmités, délivrance des blocages et onction de percée.",
      icon: Sparkles,
      accent: 'blue',
    },

  ];

  const accentStyles = {
    purple: {
      bg: 'bg-purple-500/20 border-purple-500/30 text-yellow-400 hover:bg-purple-600',
      badge: 'bg-purple-950/60 text-yellow-400 border border-purple-800/40',
      cardBorder: 'hover:border-purple-500/40',
      bullet: 'bg-purple-600',
    },
    blue: {
      bg: 'bg-blue-500/20 border-blue-500/30 text-blue-300 hover:bg-blue-600',
      badge: 'bg-blue-950/60 text-blue-300 border border-blue-900/50',
      cardBorder: 'hover:border-blue-500/40',
      bullet: 'bg-blue-600',
    },
    red: {
      bg: 'bg-red-500/20 border-red-500/30 text-red-300 hover:bg-red-600',
      badge: 'bg-red-950/60 text-red-300 border border-red-900/50',
      cardBorder: 'hover:border-red-500/40',
      bullet: 'bg-red-600',
    },
    emerald: {
      bg: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300 hover:bg-emerald-600',
      badge: 'bg-emerald-950/60 text-emerald-300 border border-emerald-900/50',
      cardBorder: 'hover:border-emerald-500/40',
      bullet: 'bg-emerald-600',
    },
    orange: {
      bg: 'bg-amber-500/20 border-amber-500/30 text-amber-300 hover:bg-amber-600',
      badge: 'bg-amber-950/60 text-amber-300 border border-amber-900/50',
      cardBorder: 'hover:border-amber-500/40',
      bullet: 'bg-amber-600',
    },
  };

  return (
    <section id="cultes" className="py-20 bg-[#060214]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 bg-purple-950/60 border border-purple-800/40 px-3.5 py-1.5 rounded-full">
            Nos Assemblées
          </span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Calendrier & Horaires des Cultes
          </h2>
          <div className="mt-4 h-1.5 w-16 bg-gradient-to-r from-purple-500 to-yellow-500 mx-auto rounded-full" />
          <p className="mt-5 text-slate-300 text-base leading-relaxed">
            Trouvez le moment idéal pour vous joindre à nous. Chacun de nos rendez-vous hebdomadaires est une opportunité unique de louer, prier et recevoir des bénédictions spirituelles.
          </p>
        </div>

        {/* Worship Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            const style = accentStyles[service.accent];
            const isExaucement = service.name.includes("100% EXAUCEMENT");
            const isImposition = service.name.includes("Imposition des Mains");

            return (
              <div
                key={service.name}
                onClick={() => setSelectedService(selectedService === index ? null : index)}
                className={`group relative rounded-2xl p-6 sm:p-8 border shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isExaucement 
                    ? 'bg-[#1b0313]/90 hover:bg-[#2c0822]/90 border-red-500/80 shadow-red-950/40 ring-2 ring-red-500/20 spiritual-glow-gold' 
                    : isImposition
                    ? 'bg-[#031526]/90 hover:bg-[#07243e]/90 border-cyan-500/80 shadow-cyan-950/40 ring-2 ring-cyan-500/20 spiritual-glow'
                    : 'bg-[#0d0730]/90 hover:bg-[#130b42]/90 border border-purple-950/60 ' + style.cardBorder
                }`}
              >
                <div>
                  {/* Icon & Time tag row */}
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-all ${
                      isExaucement 
                        ? 'bg-red-500/20 border border-red-500/40 text-red-400' 
                        : isImposition
                        ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-400'
                        : style.bg
                    }`}>
                      <IconComponent className={`h-6 w-6 ${(isExaucement || isImposition) ? 'animate-pulse' : ''}`} />
                    </div>
                    <div className="flex items-center gap-2">
                      {isExaucement && (
                        <span className="text-[10px] font-bold font-mono uppercase bg-red-600 text-white px-2 py-0.5 rounded-md animate-pulse">
                          🔥 Programme Phare
                        </span>
                      )}
                      {isImposition && (
                        <span className="text-[10px] font-bold font-mono uppercase bg-cyan-600 text-white px-2 py-0.5 rounded-md animate-pulse">
                          🙌 Puissant Programme
                        </span>
                      )}
                      <span className={`text-xs font-bold font-mono px-3 py-1 rounded-full ${
                        isExaucement 
                          ? 'bg-red-950/60 text-red-300 border border-red-900/50' 
                          : isImposition
                          ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-900/50'
                          : style.badge
                      }`}>
                        {service.day}
                      </span>
                    </div>
                  </div>

                  {/* Title & Time */}
                  <div className="mt-6">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                      {service.name}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-2 text-slate-400 text-sm font-medium font-mono">
                      <Clock className="h-4 w-4 text-purple-400" />
                      {service.time}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Simulated event calendar button */}
                <div className="mt-6 pt-5 border-t border-purple-900/30 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Niangon Lokoa, Abidjan</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Rappel configuré ! Vous recevrez un rappel simulé avant le culte : ${service.name}. Nous avons hâte de vous accueillir !`);
                    }}
                    className={`text-xs font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-purple-950/40 shadow-xs transition-all cursor-pointer ${
                      isExaucement
                        ? 'text-red-400 border-red-800 hover:bg-red-900/50'
                        : isImposition
                        ? 'text-cyan-400 border-cyan-800 hover:bg-cyan-900/50'
                        : service.accent === 'purple'
                        ? 'text-yellow-400 border-purple-800 hover:bg-purple-900/50'
                        : service.accent === 'blue'
                        ? 'text-blue-300 border-blue-900 hover:bg-blue-900/50'
                        : service.accent === 'emerald'
                        ? 'text-emerald-300 border-emerald-900 hover:bg-emerald-900/50'
                        : 'text-amber-300 border-amber-900 hover:bg-amber-900/50'
                    }`}
                  >
                    <Calendar className="h-3 w-3" />
                    M&apos;ajouter un rappel
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout box */}
        <div className="mt-12 text-center rounded-2xl bg-gradient-to-r from-purple-900 via-pink-900 to-indigo-950 text-white p-8 shadow-xl border border-purple-800">
          <p className="text-base sm:text-lg font-display font-semibold">
            &ldquo;Car là où deux ou trois sont assemblés en mon nom, je suis au milieu d&apos;eux.&rdquo;
          </p>
          <p className="text-xs text-purple-300 font-mono mt-1">Matthieu 18:20</p>
        </div>

      </div>
    </section>
  );
}
