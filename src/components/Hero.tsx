import { ChevronRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-jet/50 to-luxury-jet"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-gray-300">New Collection 2024</span>
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 tracking-tight">
            Redefine Your
            <br />
            <span className="text-gradient">Luxury Lifestyle</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Experience the pinnacle of elegance with our curated collection of
            premium products that transcend ordinary expectations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white font-semibold text-lg shadow-glow-md hover:shadow-glow-lg transition-all duration-300 hover:scale-105">
              <span className="flex items-center space-x-2">
                <span>Explore Collection</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="px-8 py-4 rounded-full glass glass-hover text-white font-semibold text-lg">
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-6 glass-hover animate-float">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center mb-4 mx-auto shadow-glow-cyan">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-400 text-sm">
                Handpicked products crafted to perfection
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glass-hover animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mb-4 mx-auto shadow-glow-md">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-400 text-sm">
                Express shipping to your doorstep
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glass-hover animate-float" style={{ animationDelay: '2s' }}>
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-cyan-400 flex items-center justify-center mb-4 mx-auto shadow-glow-purple">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-400 text-sm">
                Your transactions are always protected
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
