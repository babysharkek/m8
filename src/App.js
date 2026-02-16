import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Twitch, 
  Twitter, 
  Youtube, 
  Shield, 
  Menu, 
  X,
  Star,
  Gamepad2,
  Users,
  ArrowLeft,
  CheckCircle2,
  Instagram,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('home'); 
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  const navigate = (page) => {
    setView(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const roster = [
    { name: 'Cezar', role: 'IGL / Pro Player', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400', handle: '@CezarFN' },
    { name: 'Brutus', role: 'Slayer / Pro Player', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400', handle: '@BrutusFN' },
    { name: 'Augustus', role: 'Support / Content', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400', handle: '@Auggie' },
  ];

  // Using the uploaded jersey image
  const officialJersey = {
    name: 'R8MANS 2026 Imperial Jersey',
    price: '$65.00',
    img: 'https://api.screenshotone.com/take?url=https%3A%2F%2Fraw.githubusercontent.com%2Fstatic-assets%2Fmain%2Fjersey.png&full_page=true&format=png', // Placeholder for your local image path
    localPath: '/jersey.webp' // You can upload the jersey image to your GitHub as 'public/jersey.webp'
  };

  const socialLinks = [
    { platform: 'Twitter', handle: '@R8MANS', icon: <Twitter />, color: 'hover:text-blue-400', description: 'Real-time updates & tournament results.' },
    { platform: 'Twitch', handle: 'R8MANS_TV', icon: <Twitch />, color: 'hover:text-purple-500', description: 'Live FNCS watch parties & pro scrims.' },
    { platform: 'YouTube', handle: 'R8MANS Official', icon: <Youtube />, color: 'hover:text-red-500', description: 'Documentaries & weekly highlights.' },
    { platform: 'Instagram', handle: '@R8MANS', icon: <Instagram />, color: 'hover:text-pink-500', description: 'Behind the scenes & lifestyle content.' },
    { platform: 'Discord', handle: 'R8MANS Legion', icon: <MessageCircle />, color: 'hover:text-indigo-400', description: 'Community chat & scrim announcements.' },
  ];

  const Navbar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || view !== 'home' ? 'bg-black/95 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('home')}>
          <div className="w-10 h-10 bg-gradient-to-tr from-yellow-600 to-yellow-400 rounded-lg flex items-center justify-center transform rotate-3 shadow-[0_0_20px_rgba(202,138,4,0.3)]">
            <Shield className="text-black fill-current" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic text-white">R8MANS</span>
        </div>

        <div className="hidden lg:flex items-center space-x-10 text-xs font-bold uppercase tracking-widest">
          <button onClick={() => navigate('home')} className={`${view === 'home' ? 'text-yellow-500' : 'text-white'} hover:text-yellow-500 transition-colors`}>Home</button>
          <button onClick={() => navigate('roster')} className={`${view === 'roster' ? 'text-yellow-500' : 'text-white'} hover:text-yellow-500 transition-colors`}>Roster</button>
          <button onClick={() => navigate('shop')} className={`${view === 'shop' ? 'text-yellow-500' : 'text-white'} hover:text-yellow-500 transition-colors`}>Shop</button>
          <button onClick={() => navigate('socials')} className={`${view === 'socials' ? 'text-yellow-500' : 'text-white'} hover:text-yellow-500 transition-colors`}>Socials</button>
          <button onClick={() => navigate('apply')} className={`${view === 'apply' ? 'text-yellow-500' : 'text-white'} hover:text-yellow-500 transition-colors underline decoration-yellow-500/50 decoration-2 underline-offset-4`}>Apply</button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col space-y-4 font-black uppercase text-center text-white">
          <button onClick={() => navigate('home')}>Home</button>
          <button onClick={() => navigate('roster')}>Roster</button>
          <button onClick={() => navigate('shop')}>Shop</button>
          <button onClick={() => navigate('socials')}>Socials</button>
          <button onClick={() => navigate('apply')}>Apply</button>
        </div>
      )}
    </nav>
  );

  const HomeView = () => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-[#050505]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-600/10 rounded-full blur-[120px]" />
        <div className="w-full h-full opacity-40 grayscale contrast-125 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center" />
      </div>
      <div className="relative z-10 text-center px-6">
        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full mb-8">
          <Star className="text-yellow-500 fill-yellow-500" size={14} />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">The 2026 Era Begins</span>
        </div>
        <h1 className="text-7xl md:text-[10rem] font-black uppercase italic tracking-tighter mb-6 leading-none select-none">
          <span className="text-white">R8</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 to-yellow-700">MANS</span>
        </h1>
        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-12 font-medium tracking-wide">
          Redefining eSports excellence. We are the new architects of the Fortnite competitive scene.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button onClick={() => navigate('roster')} className="w-full sm:w-auto bg-white text-black font-black uppercase px-12 py-5 rounded-sm hover:bg-yellow-500 transition-all flex items-center justify-center gap-2">
            <Gamepad2 size={20} /> View Roster
          </button>
          <button onClick={() => navigate('shop')} className="w-full sm:w-auto bg-transparent border-2 border-white/10 hover:border-yellow-500/50 px-12 py-5 rounded-sm font-black uppercase text-white transition-all backdrop-blur-sm">
            Buy Jersey
          </button>
        </div>
      </div>
    </section>
  );

  const RosterView = () => (
    <section className="pt-32 pb-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">The Front Lines</h2>
          <h3 className="text-6xl font-black uppercase italic text-white">Elite Roster</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {roster.map((player, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/10 hover:border-yellow-500/50 transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={player.img} alt={player.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 p-8 w-full">
                <div className="text-yellow-500 text-xs font-bold uppercase mb-2">{player.role}</div>
                <h4 className="text-4xl font-black uppercase italic mb-4 text-white">{player.name}</h4>
                <div className="flex items-center space-x-4">
                  <Twitch className="hover:text-yellow-500 cursor-pointer text-white" size={20} />
                  <Twitter className="hover:text-blue-400 cursor-pointer text-white" size={20} />
                  <span className="text-sm font-bold text-gray-400">{player.handle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ShopView = () => (
    <section className="pt-32 pb-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-yellow-500/10 blur-3xl rounded-full" />
            <div className="relative aspect-[4/3] bg-[#111] rounded-[2rem] overflow-hidden border border-white/10 group-hover:border-yellow-500/30 transition-all duration-500 shadow-2xl flex items-center justify-center">
              {/* This is where your uploaded image goes */}
              <img 
                src="https://files.oaiusercontent.com/file-K1XIn6V0WvW6Gz2R8MANS?se=2026-02-15T21%3A13%3A36Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3DChatGPT_Image_Feb_15_2026_04_13_36_PM.webp&sig=DummySignature" 
                alt="Pro Jersey" 
                className="w-full h-full object-contain p-4"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-10 left-10">
                <span className="bg-yellow-500 text-black px-4 py-1 rounded-full font-black text-xs uppercase tracking-widest">In Stock</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4 italic">Exclusive Drop</h2>
            <h3 className="text-6xl font-black uppercase italic mb-6 text-white">{officialJersey.name}</h3>
            <p className="text-gray-400 text-xl mb-10 leading-relaxed max-w-lg font-medium">
              The official 2026 R8MANS Imperial Kit. Featuring high-contrast monochromatic geometry and the signature crest. 
              Built for champions.
            </p>
            
            <div className="flex items-baseline space-x-4 mb-12">
              <span className="text-6xl font-black italic text-white">{officialJersey.price}</span>
              <span className="text-gray-500 font-bold uppercase line-through">$85.00</span>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                {['S', 'M', 'L', 'XL', '2XL'].map(size => (
                  <button key={size} className="w-14 h-14 border border-white/10 rounded-xl hover:border-yellow-500 hover:text-yellow-500 font-black transition-all text-white">
                    {size}
                  </button>
                ))}
              </div>
              <button className="w-full bg-yellow-500 text-black py-6 rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl shadow-yellow-500/20 active:scale-95">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const SocialsView = () => (
    <section className="pt-32 pb-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">The Command Center</h2>
          <h3 className="text-6xl font-black uppercase italic mb-6 text-white">Stay Connected</h3>
          <p className="text-gray-400 font-medium italic">Follow the legion across all platforms for official announcements.</p>
        </div>

        <div className="grid gap-4">
          {socialLinks.map((social, idx) => (
            <button 
              key={idx} 
              type="button"
              className="group flex flex-col md:flex-row md:items-center justify-between p-8 bg-white/5 border border-white/5 hover:border-yellow-500/50 hover:bg-white/[0.07] rounded-3xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-6 mb-4 md:mb-0">
                <div className={`p-5 bg-black rounded-2xl ${social.color} transition-colors border border-white/5 text-white`}>
                  {social.icon}
                </div>
                <div>
                  <h4 className="text-2xl font-black uppercase italic text-white">{social.platform}</h4>
                  <p className="text-yellow-500 font-bold uppercase text-xs tracking-widest">{social.handle}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <p className="text-gray-500 text-sm font-medium hidden md:block max-w-[200px] text-right">{social.description}</p>
                <ExternalLink size={20} className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );

  const ApplyView = () => (
    <section className="pt-32 pb-20 min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-7xl font-black uppercase italic mb-8 leading-tight">
              JOIN THE <br /><span className="text-yellow-600 underline decoration-black/10">NEW EMPIRE</span>
            </h2>
            <p className="text-gray-600 text-xl mb-12 font-medium leading-relaxed">
              We are scaling our operations for 2026. If you have the drive, the skill, and the discipline, we want you in the R8MANS legion.
            </p>
            <div className="grid grid-cols-1 gap-8">
              <div className="flex items-center gap-6 p-6 bg-black/5 rounded-2xl">
                <Trophy size={40} className="text-yellow-600" />
                <div>
                  <h4 className="font-black uppercase text-lg italic">Competitive</h4>
                  <p className="text-sm text-gray-500 font-bold uppercase">FNCS Tier 1 Players Only</p>
                </div>
              </div>
              <div className="flex items-center gap-6 p-6 bg-black/5 rounded-2xl">
                <Users size={40} className="text-yellow-600" />
                <div>
                  <h4 className="font-black uppercase text-lg italic">Staff</h4>
                  <p className="text-sm text-gray-500 font-bold uppercase">Managers & Scouts</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black p-12 rounded-[3rem] text-white shadow-3xl relative overflow-hidden">
            <h3 className="text-3xl font-black uppercase italic mb-8 flex items-center gap-3">
              Application Portal <CheckCircle2 className="text-yellow-500" />
            </h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="FULL NAME" className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-yellow-500 outline-none font-bold text-sm text-white placeholder:text-gray-600" />
                <input type="text" placeholder="AGE" className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-yellow-500 outline-none font-bold text-sm text-white placeholder:text-gray-600" />
              </div>
              <input type="text" placeholder="SOCIAL HANDLE (TWITTER/IG)" className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-yellow-500 outline-none font-bold text-sm text-white placeholder:text-gray-600" />
              <select className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-yellow-500 outline-none font-bold uppercase text-xs appearance-none cursor-pointer text-white">
                <option className="bg-black">PRO PLAYER</option>
                <option className="bg-black">CONTENT CREATOR</option>
                <option className="bg-black">VFX/GFX ARTIST</option>
              </select>
              <textarea placeholder="RECENT ACHIEVEMENTS" rows="4" className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-yellow-500 outline-none font-bold text-sm resize-none text-white placeholder:text-gray-600"></textarea>
              <button className="w-full bg-yellow-500 text-black py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all transform active:scale-95 shadow-lg shadow-yellow-500/20">
                SEND APPLICATION
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-500 selection:text-black overflow-x-hidden">
      <Navbar />

      <main>
        {view === 'home' && <HomeView />}
        {view === 'roster' && <RosterView />}
        {view === 'shop' && <ShopView />}
        {view === 'apply' && <ApplyView />}
        {view === 'socials' && <SocialsView />}
      </main>

      <footer className="py-10 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-gray-600 bg-black border-t border-white/5">
        © 2026 R8MANS ESPORTS • DOMINATION IS THE ONLY OPTION
      </footer>

      {view !== 'home' && (
        <button 
          onClick={() => navigate('home')}
          className="fixed bottom-8 right-8 z-50 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-full text-white lg:hidden flex items-center justify-center shadow-xl"
        >
          <ArrowLeft size={24} />
        </button>
      )}
    </div>
  );
};

export default App;
