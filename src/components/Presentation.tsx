import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  ShieldCheck, 
  HeartHandshake, 
  Eye, 
  BookOpen, 
  Scale, 
  User, 
  Sparkles, 
  ChevronRight, 
  Flame, 
  CheckCircle2,
  Bookmark
} from 'lucide-react';

export default function Presentation() {
  const [activeTab, setActiveTab] = useState<'vision' | 'leader' | 'mission' | 'legalite'>('vision');

  const tabs = [
    {
      id: 'vision' as const,
      label: 'Notre Vision',
      tagline: 'L\'Espoir & le Salut',
      icon: Eye,
      title: 'Le Salut pour tous les Peuples',
      description: 'La Vision de la Mission Mondial-Evangelico repose sur la transformation spirituelle, morale et sociale de l’individu à Niangon Lokoa et au-delà.',
      points: [
        {
          title: 'Évangélisation Globale',
          text: 'Apporter la parole de paix et d’amour de Jésus-Christ à toutes les nations, en commençant par notre propre communauté de Yopougon.',
          icon: BookOpen,
        },
        {
          title: 'Restauration des Âmes',
          text: 'Accompagner avec compassion et prière les personnes en difficulté morale ou spirituelle pour les aider à restaurer leur foi.',
          icon: Flame,
        },
      ],
    },
    {
      id: 'leader' as const,
      label: 'Grd Missionnaire Jokeirrocher',
      tagline: 'Le Président Fondateur',
      icon: User,
      title: 'Le Grand Missionnaire Jokeirrocher',
      description: 'Le Grand Missionnaire Jokeirrocher est un leader spirituel éminent et le président fondateur du mouvement religieux chrétien évangélique appelé la Mission Mondial-Évangelico (Fondation Jokeirrocher). Sous son égide prophétique et apostolique, notre œuvre s’étend à travers le monde pour propager la foi en Jésus-Christ et l’amour divin.',
      points: [
        {
          title: 'Ministère Apostolique & Visionnaire',
          text: 'Établi pour proclamer l’Évangile avec puissance, guider la Mission Mondiale et inspirer des milliers de croyants par des enseignements profonds de foi et de délivrance.',
          icon: Sparkles,
        },
        {
          title: 'Fondation Jokeirrocher & Impact',
          text: 'Une œuvre d’amour et de secours chrétien engagée dans la restauration spirituelle, l’éducation de la jeunesse et l’aide sociale.',
          icon: Award,
        },
      ],
    },
    {
      id: 'mission' as const,
      label: 'Notre Mission',
      tagline: 'Foi en Action',
      icon: HeartHandshake,
      title: 'Bâtir une Communauté Vivante et Solide',
      description: 'Notre mission sacrée consiste à propager le Royaume de Dieu par l\'enseignement rigoureux des Écritures et par des actions sociales d\'impact.',
      points: [
        {
          title: 'Épanouissement des Familles',
          text: 'Soutenir les couples, orienter les jeunes face aux défis contemporains et inculquer des valeurs chrétiennes saines aux enfants.',
          icon: HeartHandshake,
        },
        {
          title: 'Unité & Fraternité',
          text: 'Favoriser une véritable communion fraternelle où chaque membre se sent accueilli, valorisé, soutenu et encouragé.',
          icon: CheckCircle2,
        },
      ],
    },
    {
      id: 'legalite' as const,
      label: 'Statut & Légalité',
      tagline: 'Ordre & Transparence',
      icon: Scale,
      title: 'Arrêté Ministériel Officiel en Côte d\'Ivoire',
      description: 'Une institution ecclésiastique officiellement reconnue par l\'État ivoirien, engagée dans le respect des institutions et la cohésion sociale.',
      points: [
        {
          title: 'Reconnaissance Officielle',
          text: 'Notre association cultuelle est agréée sous l’Arrêté Ministériel N° 354/MEMIS/DGAT/DAG/SDVA daté du 19 Mai 2016.',
          icon: Scale,
        },
        {
          title: 'Intégrité Institutionnelle',
          text: 'Ce statut légal garantit le sérieux de notre assemblée et notre engagement citoyen en tant que partenaires de la paix sociale.',
          icon: ShieldCheck,
        },
      ],
    },
  ];

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)!;

  return (
    <section id="presentation" className="py-24 bg-gradient-to-b from-[#060214] via-[#090425] to-[#0d0730] border-b border-purple-900/20 relative overflow-hidden">
      {/* Visual background enhancements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-pink-900/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      {/* Subtle top decoration line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 bg-purple-950/60 border border-purple-800/40 px-4 py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm">
            <Bookmark className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400/20" />
            QUI SOMMES-NOUS ?
          </span>
          <h2 className="mt-5 font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Découvrez Notre Mission &amp; Notre Identité
          </h2>
          <div className="mt-5 h-1.5 w-20 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 mx-auto rounded-full" />
          <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Établie au cœur de Yopougon Niangon Lokoa, la Mission Mondial-Evangelico est une assemblée chrétienne unie par l&apos;amour fraternel et l&apos;impact de l&apos;Évangile pour le salut de tous.
          </p>
        </div>

        {/* Dynamic & Editorial Split Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: Beautiful Interactive Tab Cards */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-purple-400 pl-1">
              Sélectionnez pour découvrir :
            </p>
            <div className="space-y-3">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative cursor-pointer ${
                      isSelected
                        ? 'bg-[#180e4b] border-purple-500/50 shadow-[0_0_25px_-5px_rgba(147,51,234,0.3)]'
                        : 'bg-[#0b0524]/60 border-purple-950 hover:border-purple-800/50 hover:bg-[#110935]/80'
                    }`}
                  >
                    {/* Left glowing border on selected */}
                    {isSelected && (
                      <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-md bg-gradient-to-b from-purple-500 via-pink-500 to-yellow-500" />
                    )}

                    <div className="flex items-center gap-4">
                      {/* Icon container */}
                      <div className={`h-11 w-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-br from-purple-500 to-pink-600 text-white'
                          : 'bg-[#160d3d] text-yellow-400 group-hover:scale-105'
                      }`}>
                        <IconComponent className="h-5.5 w-5.5" />
                      </div>

                      {/* Labels */}
                      <div>
                        <span className="text-[10px] font-bold text-yellow-400/80 font-mono uppercase tracking-wider block">
                          {tab.tagline}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-base text-white mt-0.5 block">
                          {tab.label}
                        </span>
                      </div>
                    </div>

                    {/* Arrow sign */}
                    <div className={`transition-all duration-300 transform ${
                      isSelected 
                        ? 'text-pink-400 translate-x-1' 
                        : 'text-purple-800/60 group-hover:text-purple-400 group-hover:translate-x-0.5'
                    }`}>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick legal citation panel with clean badge style */}
            <div className="bg-[#0b0524]/40 border border-purple-950 rounded-2xl p-5 mt-6">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-emerald-950/40 rounded-xl border border-emerald-800/30 text-emerald-400">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold font-mono tracking-widest text-emerald-400 uppercase">
                    Statut Légal Agréé
                  </span>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-mono">
                    Enregistré sous l&apos;Arrêté Ministériel N° 354/MEMIS/DGAT/DAG/SDVA du 19.05.2016.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Rich Tab Contents with beautiful editorial frames */}
          <div className="lg:col-span-7 bg-[#0b0524]/75 border border-purple-950 rounded-3xl p-6 sm:p-10 shadow-2xl relative min-h-[480px] flex flex-col justify-between backdrop-blur-sm">
            {/* Ambient glow decoration inside content */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                {/* Check if active tab is leader for a specially decorated custom visual */}
                {activeTab === 'leader' ? (
                  <div className="space-y-8">
                    {/* spiritual card layout banner */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#120835] via-[#0b0524] to-black border border-purple-900/40 p-6 sm:p-8 shadow-xl">
                      {/* background lights */}
                      <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="flex flex-col sm:flex-row gap-6 items-center">
                        {/* avatar illustration with spiritual rings */}
                        <div className="relative shrink-0">
                          <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-400 p-[3px] shadow-2xl flex items-center justify-center">
                            <div className="h-full w-full rounded-full bg-[#0d0730] flex items-center justify-center overflow-hidden">
                              <User className="h-14 w-14 text-purple-300/80" />
                            </div>
                          </div>
                          <span className="absolute -bottom-1 right-2 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 font-mono text-[8.5px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest shadow-md">
                            OINT
                          </span>
                        </div>

                        {/* Title, name and title of reference */}
                        <div className="text-center sm:text-left space-y-1.5 flex-1">
                          <span className="text-[9.5px] font-black tracking-widest text-pink-400 uppercase font-mono bg-pink-950/40 border border-pink-900/30 px-3 py-1 rounded-md">
                            PRÉSIDENT FONDATEUR • LEADER SPIRITUEL
                          </span>
                          <h4 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight pt-2 uppercase">
                            Grd Missionnaire Jokeirrocher
                          </h4>
                          <p className="text-[10px] text-purple-300 font-mono font-bold uppercase tracking-widest leading-none mt-2">
                            MOUVEMENT ECCLÉSIASTIQUE
                          </p>
                          <p className="text-xl sm:text-2xl font-display font-black text-yellow-400 tracking-tight uppercase leading-snug mt-1">
                            MISSION MONDIAL-ÉVANGELICO
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {activeTabContent.description}
                    </p>

                    {/* Point items display */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                      {activeTabContent.points.map((point, index) => {
                        const PointIcon = point.icon;
                        return (
                          <div key={index} className="bg-[#120835]/40 hover:bg-[#120835]/70 p-5 rounded-2xl border border-purple-950 transition-all duration-300 group/pt">
                            <div className="h-9 w-9 rounded-xl bg-purple-950 border border-purple-900/40 flex items-center justify-center text-yellow-400 mb-3.5 group-hover/pt:scale-105 transition-transform">
                              <PointIcon className="h-4.5 w-4.5" />
                            </div>
                            <h5 className="font-display font-bold text-white text-sm sm:text-base">
                              {point.title}
                            </h5>
                            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {point.text}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Tab Header content */}
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-1.5 w-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                        <span className="text-xs font-mono uppercase text-yellow-400 font-bold tracking-wider">
                          Pilier d&apos;activité
                        </span>
                      </div>
                      <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                        {activeTabContent.title}
                      </h3>
                      <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                        {activeTabContent.description}
                      </p>
                    </div>

                    {/* Grid highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-purple-950">
                      {activeTabContent.points.map((point, index) => {
                        const PointIcon = point.icon;
                        return (
                          <div key={index} className="bg-[#120835]/40 hover:bg-[#120835]/70 p-5 rounded-2xl border border-purple-950 transition-all duration-300 group/pt">
                            <div className="h-9 w-9 rounded-xl bg-purple-950 border border-purple-900/40 flex items-center justify-center text-yellow-400 mb-3.5 group-hover/pt:scale-105 transition-transform">
                              <PointIcon className="h-4.5 w-4.5" />
                            </div>
                            <h5 className="font-display font-bold text-white text-sm sm:text-base">
                              {point.title}
                            </h5>
                            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {point.text}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Invitation Call to Action */}
            <div className="mt-10 pt-6 border-t border-purple-950/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-yellow-400 font-mono uppercase tracking-wider font-bold">Portes ouvertes à tous</p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                  Rejoignez-nous librement lors de nos prochains cultes.
                </p>
              </div>
              <a
                href="#cultes"
                className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-lg hover:scale-103 active:scale-97 transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
              >
                <span>Horaires des Cultes</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
