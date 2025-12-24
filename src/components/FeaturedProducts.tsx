import { ShoppingCart, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299,
    rating: 4.9,
    reviews: 1234,
    image: 'https://images.pexels.com/photos/8000575/pexels-photo-8000575.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Audio',
  },
  {
    id: 2,
    name: 'Luxury Smartwatch Pro',
    price: 799,
    rating: 4.8,
    reviews: 892,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Wearables',
  },
  {
    id: 3,
    name: 'Designer Sunglasses',
    price: 449,
    rating: 5.0,
    reviews: 2103,
    image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Accessories',
  },
  {
    id: 4,
    name: 'Premium Leather Wallet',
    price: 189,
    rating: 4.7,
    reviews: 654,
    image: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Accessories',
  },
  {
    id: 5,
    name: 'Vintage Film Camera',
    price: 1299,
    rating: 4.9,
    reviews: 421,
    image: 'https://images.pexels.com/photos/414781/pexels-photo-414781.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Photography',
  },
  {
    id: 6,
    name: 'Luxury Fountain Pen',
    price: 349,
    rating: 4.8,
    reviews: 789,
    image: 'https://images.pexels.com/photos/5185933/pexels-photo-5185933.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Stationery',
  },
  {
    id: 7,
    name: 'Premium Backpack',
    price: 259,
    rating: 4.7,
    reviews: 1567,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Travel',
  },
  {
    id: 8,
    name: 'Designer Desk Lamp',
    price: 199,
    rating: 4.9,
    reviews: 934,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Home',
  },
];

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-jet via-luxury-charcoal to-luxury-jet"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl mb-4">
            Featured <span className="text-gradient">Products</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium products designed for
            those who demand excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group glass rounded-2xl overflow-hidden glass-hover cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full glass">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-gradient transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center space-x-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-xs text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gradient">
                    ${product.price}
                  </span>
                  <button className="p-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-glow-sm hover:shadow-glow-md transition-all hover:scale-110 transform">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 rounded-full glass glass-hover text-white font-semibold text-lg">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
