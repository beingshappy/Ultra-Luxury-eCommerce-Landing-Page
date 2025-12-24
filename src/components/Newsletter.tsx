import { Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-purple-600/10"></div>
      <div className="absolute inset-0 bg-luxury-charcoal/50 backdrop-blur-sm"></div>

      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-6">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-gray-300">Exclusive Offers</span>
        </div>

        <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl mb-6">
          Join the <span className="text-gradient">LUXE</span> Community
        </h2>

        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Subscribe to our newsletter and be the first to know about new
          arrivals, exclusive deals, and premium lifestyle inspiration.
        </p>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full glass text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white font-semibold shadow-glow-md hover:shadow-glow-lg transition-all hover:scale-105"
            >
              Subscribe
            </button>
          </div>
        </form>

        <p className="text-gray-500 text-sm mt-6">
          By subscribing, you agree to our Privacy Policy and consent to receive
          updates.
        </p>
      </div>
    </section>
  );
}
