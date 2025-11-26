import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-br from-black via-orange-900 to-orange-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Elevate Your Game?
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-slate-300 mb-12">
            Join thousands of athletes who have chosen excellence. Get your premium basketball today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="group px-10 py-5 bg-white hover:bg-yellow-100 text-black text-lg font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3">
              Shop Now
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white text-lg font-bold rounded-xl backdrop-blur-sm border-2 border-white/30 hover:border-white/50 transition-all duration-300">
              Request Quote
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 border-2 border-white"></div>
            </div>
            <span className="text-white text-sm font-medium">Join 50,000+ happy customers</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20 pt-16 border-t border-white/10">
          <div className="text-center group">
            <div className="w-16 h-16 bg-orange-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/50 transition-colors">
              <Mail className="w-8 h-8 text-orange-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Email Us</h3>
            <p className="text-slate-400">sales@precisionhoops.com</p>
          </div>

          <div className="text-center group">
            <div className="w-16 h-16 bg-orange-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/50 transition-colors">
              <Phone className="w-8 h-8 text-orange-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
            <p className="text-slate-400">1-800-HOOPS-24</p>
          </div>

          <div className="text-center group">
            <div className="w-16 h-16 bg-orange-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/50 transition-colors">
              <MapPin className="w-8 h-8 text-orange-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Visit Us</h3>
            <p className="text-slate-400">Los Angeles, CA</p>
          </div>
        </div>

        <div className="text-center mt-20 pt-12 border-t border-white/10">
          <p className="text-slate-400 text-sm">
            © 2024 Precision Hoops Manufacturing. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
