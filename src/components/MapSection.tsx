import { useState, FormEvent } from 'react';
import { MapPin, Navigation, Map, Compass, RotateCcw, Landmark, Route } from 'lucide-react';

interface MapSectionProps {
  churchAddress: string;
}

export default function MapSection({ churchAddress }: MapSectionProps) {
  const [startPoint, setStartPoint] = useState('');
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [routeGenerated, setRouteGenerated] = useState(false);

  // Common Abidjan departure neighborhoods for fast selection
  const commonDepartures = [
    'Cocody',
    'Plateau',
    'Adjamé',
    'Port-Bouët',
    'Abobo',
    'Marcory',
    'Zone 4',
    'Yopougon Bel Air',
    'Yopougon Maroc',
  ];

  const handleRouteSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!startPoint.trim()) {
      alert("Veuillez saisir ou sélectionner un point de départ.");
      return;
    }
    setIsLoadingRoute(true);
    setTimeout(() => {
      setIsLoadingRoute(false);
      setRouteGenerated(true);
    }, 1000);
  };

  const getDirectGpsUrl = () => {
    const origin = encodeURIComponent(startPoint || 'Position Actuelle');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=Eglise+mission+mondiale+evangelico+NIANGON+lokoa,+8V8X%2B85X,+Abidjan,+C%C3%B4te+d'Ivoire`;
  };

  return (
    <section id="localisation" className="py-20 bg-[#060214]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 bg-purple-950/60 border border-purple-800/40 px-3.5 py-1.5 rounded-full">
            Localisation GPS
          </span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Comment se rendre à l&apos;Église ?
          </h2>
          <div className="mt-4 h-1.5 w-16 bg-gradient-to-r from-purple-500 to-yellow-500 mx-auto rounded-full" />
          <p className="mt-5 text-slate-300 text-base leading-relaxed">
            Notre église est idéalement située à Niangon Lokoa, Yopougon. Utilisez notre outil interactif ci-dessous pour planifier votre itinéraire précis en voiture, en transport en commun ou à pied.
          </p>
        </div>

        {/* Column layout: Router Control Panel vs Embedded Iframe Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Router Control Panel */}
          <div className="lg:col-span-4 bg-[#0d0730]/90 border border-purple-950/60 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div className="space-y-6">
              <div className="border-b border-purple-900/30 pb-5">
                <div className="flex items-center gap-2 text-yellow-400">
                  <Compass className="h-5 w-5 animate-spin-slow" />
                  <h3 className="font-display font-bold text-lg text-white">Calculateur d&apos;Itinéraire</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">Calculez le chemin le plus court pour venir assister à notre prochain culte.</p>
              </div>

              {!routeGenerated ? (
                <form onSubmit={handleRouteSearch} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">Saisir votre quartier / Ville</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-purple-400" />
                      <input
                        type="text"
                        value={startPoint}
                        onChange={(e) => setStartPoint(e.target.value)}
                        placeholder="Ex: Cocody Angré, Marcory..."
                        className="w-full bg-[#050212] border border-purple-900/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/20"
                        required
                      />
                    </div>
                  </div>

                  {/* Faster Preset Selector tags */}
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">Départs fréquents à Abidjan :</p>
                    <div className="flex flex-wrap gap-1.5">
                      {commonDepartures.map((dept) => (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => setStartPoint(dept)}
                          className={`text-[10px] px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                            startPoint === dept
                              ? 'bg-yellow-400 border-yellow-500 text-black font-bold'
                              : 'bg-[#050212] border-purple-900/50 text-slate-300 hover:text-white hover:border-purple-800'
                          }`}
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoadingRoute}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 hover:opacity-90 disabled:from-purple-900 disabled:to-purple-950 text-white font-bold rounded-xl shadow-lg shadow-purple-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    {isLoadingRoute ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Recherche GPS...
                      </>
                    ) : (
                      <>
                        <Navigation className="h-4 w-4 text-white" />
                        Générer l&apos;itinéraire GPS
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="space-y-5 py-4 text-center">
                  <div className="h-12 w-12 rounded-full bg-yellow-400/10 text-yellow-400 mx-auto flex items-center justify-center">
                    <Route className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-white">Itinéraire généré avec succès !</h4>
                    <p className="text-xs text-slate-300 mt-2">
                      De <strong className="text-yellow-400">{startPoint}</strong> à <strong className="text-pink-400 font-bold">Niangon Lokoa</strong>.
                    </p>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      Cliquez sur le bouton ci-dessous pour lancer l&apos;application Google Maps de votre téléphone. Elle vous guidera en temps réel avec le trafic en direct de la Côte d&apos;Ivoire.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4">
                    <a
                      href={getDirectGpsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="w-full py-3 bg-gradient-to-r from-purple-600 to-yellow-500 hover:opacity-90 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                      <Navigation className="h-4.5 w-4.5 text-white" />
                      Lancer le GPS Mobile
                    </a>
                    <button
                      onClick={() => {
                        setRouteGenerated(false);
                        setStartPoint('');
                      }}
                      className="w-full py-2.5 bg-[#050212] hover:bg-purple-950/40 border border-purple-900/50 text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3 text-purple-400" />
                      Modifier le point de départ
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick church structural description details */}
            <div className="mt-8 border-t border-purple-900/30 pt-5">
              <div className="flex gap-3 items-start">
                <Landmark className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-white uppercase tracking-wider">MME Niangon Lokoa</p>
                  <p className="text-slate-400 mt-1 leading-normal">
                    <strong>Adresse :</strong> Eglise mission mondiale evangelico NIANGON lokoa, 8V8X+85X, Abidjan, Côte d’Ivoire (Code Plus GPS : 8V8X+85X).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Google Maps frame under custom style card */}
          <div className="lg:col-span-8 bg-[#0d0730]/90 border border-purple-950/60 rounded-3xl overflow-hidden p-3 flex flex-col justify-between shadow-xl">
            <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-purple-900/30">
              {/* Actual Google Maps iframe of Yopougon Niangon area */}
              <iframe
                title="Google Maps Location - Mission Mondial Evangelico Niangon Lokoa"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15889.3787728479!2d-4.0833!3d5.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1c20bbfa3668f%3A0xc6cb1c7df4841db3!2sYopougon%2C%20Abidjan%2C%20C%C3%B4te%20d&#39;Ivoire!5e0!3m2!1sfr!2sci!4v1689324838023!5m2!1sfr!2sci"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Map Floating HUD Indicator */}
              <div className="absolute top-4 left-4 bg-[#0d0730]/95 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-[11px] font-mono tracking-tight flex items-center gap-2 border border-purple-800/40 shadow-lg">
                <Map className="h-4 w-4 text-yellow-400" />
                <span>GPS : 8V8X+85X, Abidjan</span>
              </div>
            </div>

            {/* Quick instruction notice */}
            <div className="mt-3.5 px-4 py-2 flex items-center justify-between text-xs text-slate-300">
              <span>📍 Cliquez sur la carte pour zoomer ou faire glisser</span>
              <a
                href="https://maps.app.goo.gl/wFtBCguZnRZPNxrq8"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="text-yellow-400 hover:text-yellow-300 font-semibold flex items-center gap-1"
              >
                Ouvrir en grand écran
                <Navigation className="h-3 w-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
