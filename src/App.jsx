import React from "react";
import {
  ArrowRight,
  Asterisk,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Target,
  Zap,
  ShieldCheck,
  Activity,
  Globe,
  Radio,
} from "lucide-react";

const App = () => {
  return (
    <section className=" bg-gradient-to-br from-gray-900 via-black to-gray-900 w-full p-8 md:p-20 relative mx-auto overflow-hidden">
      {/* Header Section */}
      <div className="flex mb-12 items-center justify-between relative z-10">
        <div className="flex flex-col text-left w-full">
          <div className="flex flex-col lg:flex-row lg:items-center mb-3 gap-x-6 gap-y-4 items-start font-[screamer]">
            <div className="flex flex-col gap-y-1 items-start">
              <span className="uppercase  text-sm text-lime-400 ">
                System Grid
              </span>
              <span className="leading-none text-7xl font-light text-white/10 ">
                01.
              </span>
            </div>
            <div className="space-y-4">
              <h2 className="md:text-6xl text-4xl text-white">
                Ignite your <span className="text-lime-400">digital pulse.</span>
              </h2>
              <p className="leading-5.5 text-shadow-lg font-[para2] text-lg text-gray-100 max-w-lg ">
                Volt uses high-frequency algorithms to synchronize your content
                strategy. We turn static data into kinetic growth engines that
                never sleep.
              </p>
              <button className="lg:hidden font-[para2] mt-6 w-full sm:w-auto px-8 py-4 bg-lime-400 text-black font-bold rounded-full shadow-[0_0_20px_rgba(154,230,0,0.4)] hover:brightness-110 transition-all whitespace-nowrap text-shadow-lg ] ">
                Initialize System
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <button className="group font-[para2] inline-flex gap-2  whitespace-nowrap font-bold text-black bg-white rounded-full py-4 px-8 shadow-[0_0_20px_rgba(255,255,255,0.3)] items-center">
            Initialize System
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 relative z-10">
        
        {/* CARD 1 & 2 (Merged Large Card): Omni-Channel */}
        <div className="overflow-hidden min-h-[450px] col-span-2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 border-white/10 border rounded-3xl shadow-2xl relative group ">
          <div className="opacity-70 absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(circle_at_center,_rgba(154,230,0,0.1)_0%,_rgba(0,0,0,0)_70%)]"></div>

          <div className="flex md:scale-100 transition-transform duration-500 w-full h-full relative scale-[0.65] items-center justify-center">
            <div className="absolute w-[200px] h-[200px] rounded-full border border-lime-400/30 opacity-50"></div>
            <div className="absolute w-[400px] h-[400px] rounded-full border border-lime-400/20 opacity-40"></div>
            <div className="absolute w-[300px] h-[300px] rounded-full border border-lime-400/20 opacity-50"></div>

            <div className="relative w-24 h-24 rounded-full bg-gray-900 border border-lime-400/50 flex items-center justify-center shadow-[0_0_50px_-5px_rgba(154,230,0,0.5)] z-20">
              <div className="animate-ping opacity-20 border-lime-400 border rounded-full absolute inset-0"></div>
              <Asterisk className="text-lime-400 w-10 h-10" />
            </div>

            <div className="absolute  flex items-center justify-center animate-[spin_60s_linear_infinite]">
              {[
                { Icon: Twitter, deg: 0 },
                { Icon: Facebook, deg: 60 },
                { Icon: Instagram, deg: 120 },
                { Icon: Globe, deg: 180 }, 
                { Icon: Youtube, deg: 240 },
                { Icon: Linkedin, deg: 300 },
              ].map(({ Icon, deg }, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 z-10"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-200px) rotate(-${deg}deg)`,
                  }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-gray-400 hover:text-lime-400  transition-all hover:scale-110 shadow-lg cursor-pointer animate-[spin_60s_linear_infinite_reverse]">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2 absolute top-5 right-5">
                <Globe className="text-lime-400 w-4 h-4 mb-0.5 animate-pulse" />
                <span className="text-sm  text-lime-400  font-[para]">System Active</span>
             </div>
           <div className="absolute bottom-8 left-8 z-10 pointer-events-none">
             
             <h3 className="text-2xl text-lime-400 tracking-wide font-[f4] mb-1">Omni-Channel</h3>
             <p className="text-gray-50 text-sm font-[para2] ">360° ecosystem integration.</p>
          </div>
        </div>

        {/* CARD 3: Market Radar */}
        <div className="overflow-hidden min-h-[400px] bg-gradient-to-br from-gray-900 via-black to-gray-900 border-white/10 border rounded-3xl relative group  flex flex-col justify-between p-8">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-white/10 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div className="absolute inset-0 rounded-full border border-lime-400/20 opacity-50"></div>
                <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-white/10"></div>
                <div className="absolute w-[100px] h-[100px] rounded-full border border-white/10"></div>
                <div className="absolute w-full h-full rounded-full animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg_180deg,rgba(154,230,0,0.3)_360deg)]"></div>
                <div className="absolute top-10 right-12 w-2 h-2 bg-lime-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(154,230,0,0.8)]"></div>
                <div className="absolute bottom-16 left-10 w-1.5 h-1.5 bg-lime-400 rounded-full animate-pulse delay-75"></div>
            </div>

            <div className="flex items-center gap-2 mb-2 absolute top-5 right-5">
                    <Radio className="text-lime-400 w-5 h-5 animate-pulse" />
                    <span className="text-xs  text-lime-400 font-[para]">Live Scanning</span>
                </div>

            <div className="relative z-10 mt-auto pointer-events-none">
                
                <h3 className="text-2xl text-lime-400 mb-1 font-[f4] tr ">Market Radar</h3>
                <p className="text-gray-50 text-sm font-[para2]">Real-time trend detection.</p>
            </div>
        </div>

        {/* CARD 4: Kinetic Sync */}
        <div className="overflow-hidden min-h-[400px] bg-gradient-to-br from-gray-900 via-black to-gray-900 border-white/10 border rounded-3xl relative group p-8 flex flex-col">
             <div className="absolute inset-0 flex items-center justify-center perspective-[1000px]">
                <div className="absolute w-[280px] h-[280px] rounded-full border-2 border-white/5 border-t-lime-400/80 animate-[spin_8s_linear_infinite]"></div>
                <div className="absolute w-[240px] h-[240px] rounded-full border-2 border-white/5 border-b-lime-400/60 animate-[spin_6s_linear_infinite_reverse]"></div>
                <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-white/20 animate-[spin_12s_linear_infinite]"></div>
                <div className="w-16 h-16 bg-gray-900 rounded-full border border-white/10 flex items-center justify-center z-10 relative">
                    <Zap className="text-lime-400 w-6 h-6 fill-current animate-pulse" />
                    <div className="absolute inset-0 bg-lime-400/20 blur-xl rounded-full animate-pulse"></div>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-2 absolute top-5 right-5">
                    <Zap className="text-lime-400 w-4 h-4 mb-0.5 animate-pulse" />
                    <span className="text-sm font-[para] text-lime-400 ">Velocity Engine</span>
                </div>

            <div className="relative z-10 mt-auto pointer-events-none">
                
                <h3 className="text-2xl text-lime-400 tracking-wide font-[f4] mb-1">Kinetic Sync</h3>
                <p className="text-gray-50  font-[para2] text-sm">Automated cross-platform velocity.</p>
            </div>
        </div>

      </div>

      {/* Bottom Features Section */}
      <div className="flex md:flex-row  flex-col justify-between border-t border-gray-800/50 pt-12 relative z-10">
        <div className="flex flex-col items-start group">
          <div className="w-12 h-1 mb-6 bg-lime-400 transition-colors duration-300 rounded-full"></div>
          <Target className="w-8 h-8 mb-5 text-lime-400 transition-colors duration-300" />
          <h3 className="text-2xl text-white mb-3 font-[screamer] ">Laser Precision</h3>
          <p className="text-sm text-gray-400 text-shadow-lg max-w-xs  font-[para2]">
            Identify your ideal audience vectors with AI-driven behavioral
            analysis and lookalike modeling.
          </p>
        </div>

        <div className="flex flex-col items-start group">
          <div className="w-12 h-1 mb-6 bg-lime-400 transition-colors duration-300 rounded-full"></div>
          <Activity className="w-8 h-8 mb-5 text-lime-400 transition-colors duration-300" />
          <h3 className="text-2xl text-white mb-3 font-[screamer] ">Workflow Velocity</h3>
          <p className="text-sm text-gray-400 text-shadow-lg max-w-xs  font-[para2]">
            Set up complex engagement triggers and response sequences that run
            on autopilot at the speed of light.
          </p>
        </div>

        <div className="flex flex-col group items-start">
          <div className="w-12 h-1 mb-6 bg-lime-400 transition-colors duration-300 rounded-full"></div>
          <ShieldCheck className="w-8 h-8 mb-5 text-lime-400 transition-colors duration-300" />
          <h3 className="text-2xl text-white mb-3 font-[screamer] ">System Integrity</h3>
          <p className="text-sm text-gray-400 text-shadow-lg max-w-xs  font-[para2]">
            Advanced sentiment analysis ensures your automated interactions
            always align with your brand protocol.
          </p>
        </div>
      </div>
    </section>
  );
};

export default App;