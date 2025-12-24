import { Shield, Truck, Award, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your transactions are protected with bank-level encryption and fraud detection.',
  },
  {
    icon: Truck,
    title: 'Express Delivery',
    description: 'Fast and reliable shipping with real-time tracking on all orders.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Every product is carefully selected and quality-checked before shipping.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated team is always here to help with your questions.',
  },
];

const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '99.9%', label: 'Satisfaction Rate' },
  { value: '1M+', label: 'Products Sold' },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-charcoal via-luxury-jet to-luxury-charcoal"></div>

      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl mb-6">
              Why Choose <span className="text-gradient">LUXE</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We're not just another online store. We're a luxury lifestyle
              platform dedicated to bringing you the finest products and an
              unparalleled shopping experience.
            </p>

            <div className="space-y-6 mb-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-xl glass glass-hover"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-glow-sm">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-display font-bold text-3xl sm:text-4xl text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass rounded-3xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Premium Products"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-jet/80 via-transparent to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 backdrop-blur-xl">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-glow-md">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg">Best in Class</div>
                  <div className="text-gray-400 text-sm">Award Winning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
