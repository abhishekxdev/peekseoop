import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const NavLinks = ({ inMenu = false }: { inMenu?: boolean }) => {
  // Increased default size from text-sm to text-base
  const linkClass = inMenu ? 'text-2xl' : 'text-base';
  return (
    <>
      <a href="#" className={`${linkClass} text-gray-300 hover:text-white transition-colors`}>How It Works</a>
      <a href="#" className={`${linkClass} text-gray-300 hover:text-white transition-colors`}>Features</a>
      <a href="#" className={`${linkClass} text-gray-300 hover:text-white transition-colors`}>Pricing</a>
      <a href="#" className={`${linkClass} text-gray-300 hover:text-white transition-colors`}>Blog</a>
    </>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="pt-6 px-4 sm:px-6 lg:px-8 w-full flex justify-center z-50 relative">
      <nav className="flex justify-between items-center w-full max-w-7xl bg-white/[0.02] backdrop-blur-lg border border-white/5 rounded-3xl px-6 py-4 transition-all duration-300 hover:bg-white/[0.05]">
        <a href="#" className="text-[23px] font-normal text-white font-inter pl-2">PeekSEO</a>
        <div className="hidden md:flex items-center gap-8 font-medium">
          <NavLinks />
        </div>
        <div className="hidden md:block">
          <button className="bg-white text-black px-4 py-2 rounded-full font-manrope font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors text-sm">
            Contact <ArrowRight size={16} className="rotate-[-45deg]" />
          </button>
        </div>
        <div className="md:hidden pr-2">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white relative z-50">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-[#0B0B0F]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 font-medium">
          <NavLinks inMenu={true} />
          <button className="bg-white text-black px-6 py-3 rounded-full font-manrope font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors mt-4 text-base">
            Contact <ArrowRight size={20} className="rotate-[-45deg]" />
          </button>
        </div>
      )}
    </header>
  );
};

const HeroPage = () => {
  return (
    <div className="bg-[#0B0B0F] min-h-screen text-white font-sans antialiased relative overflow-x-hidden flex flex-col">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://res.cloudinary.com/dklgxqaii/image/upload/v1762616122/ChatGPT_Image_Nov_7_2025_06_42_12_PM_pmo5w2.png)',
        }}
        aria-hidden="true"
      />
      
      {/* Background Effects */}
      <div className="absolute top-0 right-0 h-full w-full sm:w-3/5 lg:w-1/2 pointer-events-none" aria-hidden="true">
        <div 
          className="absolute top-0 right-0 h-full w-full opacity-60"
          style={{
            backgroundImage: 'repeating-linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px, transparent 4px)',
            backgroundSize: '4px 100%',
          }}
        />
        <div className="absolute -right-1/4 -top-1/4 h-[150%] w-[150%] 
                      bg-gradient-to-r from-blue-500/30 via-purple-500/20 to-red-500/10
                      opacity-50
                      blur-[150px]
                      -rotate-12" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-0">
          <div className="max-w-7xl mx-auto w-full flex flex-col flex-grow">
            {/* Text Content - Centered in available space */}
            <div className="flex-grow flex flex-col justify-center max-w-2xl mb-12 lg:mb-16">
              <div className="flex flex-col justify-center">
                <h2 className="text-[53px] font-manrope font-normal text-white leading-[1em] tracking-[-0.03em]">
Get Found Online and <br/>
Bring In More Visitors.
                </h2>
                <p className="mt-6 text-lg text-gray-300 max-w-lg leading-[1.3]">
                Al-powered SEQ that finds what works, fixes what doesn't, and moves vou up the search results. Fast
                </p>
                <div className="mt-10">
                  <button className="bg-white text-black px-6 py-3 rounded-full font-manrope font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
                    Get Early Access <ArrowRight size={20} className="rotate-[-45deg]" />
                  </button>
                </div>
                <div className="mt-16 space-y-6">
                  <p className="text-sm tracking-[0.2em] text-white">
                    Trusted by 1000+ companies worldwide
                  </p>
                  <div className="relative overflow-hidden px-4 py-3">
                    <div className="logo-marquee">
                      <img
                        src="https://res.cloudinary.com/dklgxqaii/image/upload/v1762617362/Ticker_zn9kpx.png"
                        alt="PeekSEO customer logos"
                        className="h-10 w-auto opacity-90"
                      />
                      <img
                        src="https://res.cloudinary.com/dklgxqaii/image/upload/v1762617362/Ticker_zn9kpx.png"
                        alt=""
                        className="h-10 w-auto opacity-90"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default HeroPage;
