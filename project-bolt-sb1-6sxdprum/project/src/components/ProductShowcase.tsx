import { Award, Star } from 'lucide-react';

const products = [
  {
    name: 'Elite Pro Series',
    category: 'Professional Grade',
    price: '$89.99',
    rating: 5,
    image: 'https://images.pexels.com/photos/1089550/pexels-photo-1089550.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Official game ball used by professional leagues. Premium composite leather.',
    badge: 'Best Seller',
  },
  {
    name: 'Street Champion',
    category: 'Outdoor Performance',
    price: '$59.99',
    rating: 5,
    image: 'https://images.pexels.com/photos/358042/pexels-photo-358042.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Durable rubber construction designed for outdoor courts and street play.',
    badge: 'Popular',
  },
  {
    name: 'Youth Academy',
    category: 'Training & Development',
    price: '$39.99',
    rating: 4,
    image: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Perfect size and weight for young players developing their skills.',
    badge: 'New',
  },
  {
    name: 'Indoor Classic',
    category: 'Recreational',
    price: '$49.99',
    rating: 5,
    image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium indoor basketball with superior grip and consistent bounce.',
    badge: null,
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-orange-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-orange-500 text-white mb-4">
            Our Collection
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Premium Basketball Selection
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            From professional courts to neighborhood playgrounds, we craft basketballs for every level of play
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden bg-gray-900">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                    {product.badge}
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-orange-400 uppercase tracking-wide mb-2">
                    {product.category}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{product.description}</p>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < product.rating
                          ? 'fill-orange-400 text-orange-400'
                          : 'fill-gray-600 text-gray-600'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-400">({product.rating}.0)</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <span className="text-2xl font-bold text-white">{product.price}</span>
                  <button className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg transition-colors duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-white hover:bg-orange-500 text-black hover:text-white font-semibold rounded-lg border-2 border-orange-500 transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
