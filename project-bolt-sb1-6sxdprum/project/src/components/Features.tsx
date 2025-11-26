import { Award, Shield, Zap, Target } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Premium Materials',
    description: 'Hand-selected composite leather and advanced rubber compounds ensure superior durability and consistent performance in every game.',
  },
  {
    icon: Shield,
    title: 'Rigorous Testing',
    description: 'Every basketball undergoes 47 quality checkpoints and stress tests to guarantee it meets our exacting professional standards.',
  },
  {
    icon: Zap,
    title: 'Performance Design',
    description: 'Engineered channel designs and moisture-wicking technology provide optimal grip, control, and ball handling in all conditions.',
  },
  {
    icon: Target,
    title: 'Precision Crafted',
    description: 'Advanced manufacturing techniques ensure perfect weight distribution, consistent bounce, and true flight characteristics.',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-orange-900 to-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-orange-500 text-white mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Engineered for Excellence
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Decades of innovation and craftsmanship in every bounce
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-900 hover:bg-gray-800 rounded-2xl p-8 transition-all duration-500 hover:shadow-xl border border-gray-700 hover:border-orange-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-br from-orange-700 to-black rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400 rounded-full filter blur-3xl opacity-20"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Trusted by Champions Worldwide
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                From Olympic gold medalists to weekend warriors, our basketballs are the choice of players who demand the absolute best. Join thousands of athletes who trust our commitment to quality and performance.
              </p>
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-orange-300">250+</div>
                  <div className="text-slate-400 text-sm">Pro Teams</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-300">50+</div>
                  <div className="text-slate-400 text-sm">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-300">12</div>
                  <div className="text-slate-400 text-sm">Championships</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">ISO 9001</div>
                <div className="text-slate-400 text-sm">Certified Quality</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">2 Year</div>
                <div className="text-slate-400 text-sm">Warranty</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">24/7</div>
                <div className="text-slate-400 text-sm">Support</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">Free</div>
                <div className="text-slate-400 text-sm">Shipping</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
