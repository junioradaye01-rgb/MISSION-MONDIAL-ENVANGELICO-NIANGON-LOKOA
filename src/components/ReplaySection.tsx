import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Search, Calendar, User, Clock, Tv, ExternalLink, Filter, Flame, Sparkles } from 'lucide-react';

interface ReplayVideo {
  id: string;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  category: 'exaucement' | 'dimanche' | 'enseignement' | 'temoignage';
  youtubeUrl: string;
  imageUrl: string;
  views: string;
}

export default function ReplaySection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedVideo, setSelectedVideo] = useState<ReplayVideo | null>(null);

  const categories = [
    { id: 'all', label: 'Tous les replays', icon: Tv },
    { id: 'exaucement', label: '100% Exaucement', icon: Flame },
    { id: 'dimanche', label: 'Cultes Dominicaux', icon: Sparkles },
    { id: 'enseignement', label: 'Enseignements', icon: Clock },
    { id: 'temoignage', label: 'Témoignages', icon: User },
  ];

  const replays: ReplayVideo[] = [
    {
      id: 'v1',
      title: 'Le secret de l’intercession efficace et le brisement des verrous',
      preacher: 'Grd M. Jokeirrocher',
      date: 'Mercredi Dernier',
      duration: '1h 45min',
      category: 'exaucement',
      youtubeUrl: 'https://www.youtube.com/results?search_query=loka+raoul',
      imageUrl: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=600&q=80',
      views: '1.2k vues',
    },
    {
      id: 'v2',
      title: 'L’Onction prophétique et le renouvellement de l’Alliance',
      preacher: 'Grd M. Jokeirrocher',
      date: 'Dimanche Dernier',
      duration: '2h 15min',
      category: 'dimanche',
      youtubeUrl: 'https://www.youtube.com/results?search_query=loka+raoul',
      imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=600&q=80',
      views: '3.4k vues',
    },
    {
      id: 'v3',
      title: 'Vaincre l’esprit de stagnation par la prière de minuit',
      preacher: 'Grd M. Jokeirrocher',
      date: 'Il y a 1 semaine',
      duration: '58min',
      category: 'enseignement',
      youtubeUrl: 'https://youtu.be/HB-MrvBXp60?si=XXc8qg0D7au6Y6kM',
      imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80',
      views: '980 vues',
    },
    {
      id: 'v4',
      title: 'Témoignage de Guérison Miraculeuse après l’Imposition des Mains',
      preacher: 'Secrétariat MME',
      date: 'Samedi Dernier',
      duration: '12min',
      category: 'temoignage',
      youtubeUrl: 'https://youtu.be/g9oMHB2EbEI?si=oWLRUN0l0PHdGViu',
      imageUrl: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=600&q=80',
      views: '2.1k vues',
    },
    {
      id: 'v5',
      title: 'La puissance de l’exaucement divin à 17h59 : Les Portes Ouvertes',
      preacher: 'Grd M. Jokeirrocher',
      date: 'Il y a 2 semaines',
      duration: '1h 30min',
      category: 'exaucement',
      youtubeUrl: 'https://www.youtube.com/results?search_query=loka+raoul',
      imageUrl: 'https://images.unsplash.com/photo-1445445290250-18a3a8770b54?auto=format&fit=crop&w=600&q=80',
      views: '1.8k vues',
    },
    {
      id: 'v6',
      title: 'Marcher sous une atmosphère prophétique constante',
      preacher: 'Grd M. Jokeirrocher',
      date: 'Il y a 2 semaines',
      duration: '2h 02min',
      category: 'dimanche',
      youtubeUrl: 'https://www.youtube.com/results?search_query=loka+raoul',
      imageUrl: 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=600&q=80',
      views: '4.2k vues',
    },
  ];

  const filteredReplays = replays.filter((video) => {
    const matchesCategory = activeCategory === 'all' || video.category === activeCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.preacher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="replays" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#060214] via-[#090422] to-[#060214] overflow-hidden">
      
      {/* Visual spiritual sparkles / glow in background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title with stunning display fonts & styling */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Tv className="h-4 w-4 text-purple-400 animate-pulse" />
            <span>Médiathèque & Diffusions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-white mb-4">
            REPLAYS DES CULTES & ENSEIGNEMENTS
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Revivez avec ferveur les moments de gloire, les cultes d’intercession puissants du Mercredi <span className="text-red-400 font-semibold">100% EXAUCEMENT</span> et de la Ligne de Prière du Samedi. L’onction n&apos;a pas de date d&apos;expiration !
          </p>
        </div>

        {/* Dynamic Controls Bar: Categories & Search Input */}
        <div className="bg-[#0b062b]/80 border border-purple-950/60 rounded-3xl p-4 sm:p-6 mb-12 shadow-xl backdrop-blur-md flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Categories Tab selector */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-950/50 scale-105'
                      : 'bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-800/80'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'animate-bounce' : ''}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search box with input wrapper styling */}
          <div className="relative w-full lg:max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Rechercher un message, thème..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-purple-900/30 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-slate-950 transition-all"
            />
          </div>

        </div>

        {/* Video replay Grid */}
        <AnimatePresence mode="popLayout">
          {filteredReplays.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredReplays.map((video) => {
                const isExaucement = video.category === 'exaucement';
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={video.id}
                    className={`group bg-[#0c072d]/80 rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between shadow-lg relative ${
                      isExaucement
                        ? 'border-red-900/40 hover:border-red-500/50 hover:shadow-red-950/30'
                        : 'border-purple-950/40 hover:border-purple-500/50 hover:shadow-purple-950/30'
                    }`}
                  >
                    
                    {/* Thumbnail video simulation with gorgeous cover gradient overlay */}
                    <div className="relative h-48 w-full overflow-hidden">
                      <img 
                        src={video.imageUrl} 
                        alt={video.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c072d] via-[#0c072d]/40 to-transparent" />
                      
                      {/* Interactive click to play button overlay */}
                      <a 
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors"
                      >
                        <motion.div 
                          whileHover={{ scale: 1.15 }}
                          whileActive={{ scale: 0.95 }}
                          className={`h-14 w-14 rounded-full flex items-center justify-center shadow-xl backdrop-blur-xs transition-colors cursor-pointer ${
                            isExaucement 
                              ? 'bg-red-600 text-white' 
                              : 'bg-purple-600 text-white'
                          }`}
                        >
                          <Play className="h-6 w-6 fill-white ml-0.5" />
                        </motion.div>
                      </a>

                      {/* Video Category Badge Tag */}
                      <span className={`absolute top-4 left-4 text-[10px] font-bold font-mono px-2.5 py-1 rounded-md uppercase tracking-wider ${
                        video.category === 'exaucement'
                          ? 'bg-red-600 text-white'
                          : video.category === 'dimanche'
                          ? 'bg-purple-600 text-white'
                          : video.category === 'enseignement'
                          ? 'bg-blue-600 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {video.category === 'exaucement'
                          ? '100% Exaucement'
                          : video.category === 'dimanche'
                          ? 'Culte Dimanche'
                          : video.category === 'enseignement'
                          ? 'Enseignement'
                          : 'Témoignage'}
                      </span>

                      {/* Video duration tag */}
                      <span className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-xs text-slate-300 font-mono text-[10px] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {video.duration}
                      </span>
                    </div>

                    {/* Meta Body text and metadata */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        {/* Preacher name and Date */}
                        <div className="flex items-center gap-3 text-slate-400 text-xs font-mono mb-3">
                          <span className="flex items-center gap-1 font-bold text-slate-300">
                            <User className="h-3.5 w-3.5" />
                            {video.preacher}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {video.date}
                          </span>
                        </div>

                        {/* Sermon Title */}
                        <h3 className="text-base font-bold text-white tracking-tight leading-snug mb-4 group-hover:text-purple-300 transition-colors line-clamp-2">
                          {video.title}
                        </h3>
                      </div>

                      {/* Call to actions footer row */}
                      <div className="pt-4 border-t border-purple-950/50 flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-mono">
                          {video.views}
                        </span>

                        <a 
                          href={video.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          className={`text-xs font-bold flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                            isExaucement
                              ? 'text-red-400 border-red-900/40 hover:bg-red-950/30'
                              : 'text-purple-400 border-purple-950/40 hover:bg-purple-950/30'
                          }`}
                        >
                          <span>Regarder</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <div className="text-center py-16 bg-[#0c072d]/40 rounded-3xl border border-purple-950/40">
              <Tv className="h-12 w-12 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400 font-semibold mb-1">Aucun replay correspondant à vos critères</p>
              <p className="text-xs text-slate-500">Essayez de modifier votre recherche ou de choisir une autre catégorie.</p>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
