import { ShoppingCart, Award, Target, Zap, ArrowRight } from 'lucide-react';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Features from './components/Features';
import CallToAction from './components/CallToAction';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <ProductShowcase />
      <Features />
      <CallToAction />
    </div>
  );
}

export default App;
