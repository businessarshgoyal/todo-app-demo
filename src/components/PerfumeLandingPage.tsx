import React, { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Velvet Noir',
    category: 'Eau de Parfum',
    price: 129,
    description: 'A deep, sensuous blend of black rose, oud, and sandalwood.',
    notes: ['Black Rose', 'Oud', 'Sandalwood'],
    badge: 'Bestseller',
    gradient: 'from-rose-900 to-gray-900',
    accent: 'rose',
  },
  {
    id: 2,
    name: 'Golden Mist',
    category: 'Eau de Toilette',
    price: 89,
    description: 'A luminous citrus and amber fragrance that lingers all day.',
    notes: ['Bergamot', 'Amber', 'Vanilla'],
    badge: 'New',
    gradient: 'from-amber-800 to-yellow-900',
    accent: 'amber',
  },
  {
    id: 3,
    name: 'Blanc Éternelle',
    category: 'Eau de Parfum',
    price: 149,
    description: 'Ethereal white florals with a whisper of musk and cedar.',
    notes: ['Jasmine', 'White Musk', 'Cedar'],
    badge: 'Limited',
    gradient: 'from-slate-700 to-gray-900',
    accent: 'slate',
  },
  {
    id: 4,
    name: 'Saffron Dreams',
    category: 'Parfum',
    price: 199,
    description: 'An opulent oriental journey of saffron, leather, and patchouli.',
    notes: ['Saffron', 'Leather', 'Patchouli'],
    badge: 'Exclusive',
    gradient: 'from-orange-900 to-red-950',
    accent: 'orange',
  },
];

const testimonials = [
  {
    name: 'Sofia Laurent',
    title: 'Fragrance Enthusiast',
    quote: 'Velvet Noir is the most captivating scent I have ever worn. I receive compliments every single day.',
    rating: 5,
    avatar: 'SL',
  },
  {
    name: 'James Thornton',
    title: 'Luxury Lifestyle Blogger',
    quote: 'The craftsmanship behind every bottle is extraordinary. Saffron Dreams is pure artistry.',
    rating: 5,
    avatar: 'JT',
  },
  {
    name: 'Amara Osei',
    title: 'Fashion Editor',
    quote: 'Blanc Éternelle is my signature scent. It is elegant, timeless, and utterly unforgettable.',
    rating: 5,
    avatar: 'AO',
  },
];

const accentColors: Record<string, string> = {
  rose: 'text-rose-400',
  amber: 'text-amber-400',
  slate: 'text-slate-300',
  orange: 'text-orange-400',
};

export default function PerfumeLandingPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const [activeNav, setActiveNav] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const addToCart = (id: number) => {
    setCart(prev => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-widest text-amber-400 uppercase">
              Lumière
            </span>
            <span className="text-xs text-gray-500 tracking-widest uppercase mt-1">Parfums</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {['Collection', 'About', 'Testimonials', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveNav(item)}
                className={`text-sm tracking-wider uppercase transition-colors duration-200 ${
                  activeNav === item ? 'text-amber-400' : 'text-gray-400 hover:text-amber-400'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-400 hover:text-amber-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-gray-900 text-xs rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-amber-400 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800 px-6 py-4 space-y-3">
            {['Collection', 'About', 'Testimonials', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => { setActiveNav(item); setMenuOpen(false); }}
                className="block text-sm tracking-wider uppercase text-gray-400 hover:text-amber-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-amber-950/20 to-gray-950" />
        {/* Decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-amber-400 text-sm tracking-[0.4em] uppercase mb-6 animate-fadeIn">
            Luxury Fragrances
          </p>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none">
            <span className="text-white">The Art of</span>
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Scent
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover our curated collection of rare, handcrafted perfumes. Each bottle
            is a masterpiece, blending the world's finest ingredients into an
            unforgettable signature.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#collection"
              className="px-8 py-4 bg-amber-400 text-gray-900 font-semibold tracking-wider uppercase text-sm rounded-none hover:bg-amber-300 transition-colors duration-200"
            >
              Explore Collection
            </a>
            <a
              href="#about"
              className="px-8 py-4 border border-gray-600 text-gray-300 font-semibold tracking-wider uppercase text-sm rounded-none hover:border-amber-400 hover:text-amber-400 transition-colors duration-200"
            >
              Our Story
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-gray-600">
            {['Free Shipping Over $150', 'Authentic Ingredients', '30-Day Returns'].map(badge => (
              <div key={badge} className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm tracking-wide">{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-sm tracking-[0.4em] uppercase mb-3">Our Collection</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Signature Fragrances</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <div
                key={product.id}
                className="group relative bg-gray-900 border border-gray-800 hover:border-amber-800 transition-all duration-300 overflow-hidden"
              >
                {/* Product visual */}
                <div className={`relative h-64 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
                  {/* Abstract bottle silhouette */}
                  <div className="relative flex flex-col items-center">
                    <div className="w-8 h-6 bg-white/10 rounded-t-full" />
                    <div className="w-4 h-2 bg-white/20" />
                    <div className="w-16 h-28 bg-white/10 rounded-b-lg border border-white/20 backdrop-blur-sm flex items-center justify-center">
                      <span className={`text-xs font-bold tracking-widest rotate-90 ${accentColors[product.accent]}`}>
                        {product.name.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  {/* Badge */}
                  <span className="absolute top-4 right-4 bg-amber-400 text-gray-900 text-xs font-bold px-2 py-1 tracking-wider uppercase">
                    {product.badge}
                  </span>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <button
                      onClick={() => addToCart(product.id)}
                      className="px-6 py-2 bg-amber-400 text-gray-900 text-sm font-bold tracking-wider uppercase hover:bg-amber-300 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-amber-500 text-xs tracking-widest uppercase mb-1">{product.category}</p>
                  <h3 className="text-white font-bold text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{product.description}</p>
                  {/* Notes */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.notes.map(note => (
                      <span key={note} className="text-xs text-gray-400 border border-gray-700 px-2 py-0.5">
                        {note}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold text-xl">${product.price}</span>
                    <button
                      onClick={() => addToCart(product.id)}
                      className="text-amber-400 text-sm hover:text-amber-300 transition-colors tracking-wide"
                    >
                      Quick Add +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Brand Story */}
      <section id="about" className="py-24 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual side */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-950 to-gray-900 border border-amber-900/30 flex items-center justify-center overflow-hidden">
                {/* Decorative perfume bottles arrangement */}
                <div className="flex items-end space-x-4 pb-8">
                  {[
                    { h: 'h-40', w: 'w-10', bg: 'bg-amber-900/40' },
                    { h: 'h-52', w: 'w-14', bg: 'bg-rose-900/40' },
                    { h: 'h-36', w: 'w-8', bg: 'bg-amber-800/40' },
                  ].map((bottle, i) => (
                    <div key={i} className={`${bottle.w} ${bottle.h} ${bottle.bg} border border-amber-700/20 rounded-b-sm relative`}>
                      <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-3 h-4 ${bottle.bg} border border-amber-700/20`} />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent" />
              </div>
              {/* Floating stat */}
              <div className="absolute -bottom-6 -right-6 bg-amber-400 text-gray-900 p-6">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm font-medium">Years of Craft</div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <p className="text-amber-400 text-sm tracking-[0.4em] uppercase mb-4">Our Story</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Crafted with Passion,<br />Born from Tradition
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Lumière Parfums was founded in Grasse, France — the perfume capital of the world.
                For over fifteen years, our master perfumers have sourced the rarest ingredients
                from every corner of the globe to create fragrances that tell unforgettable stories.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Every bottle is a testament to artisanal excellence. From the hand-blown glass
                to the carefully calibrated blends, we believe that true luxury lies in the details
                that cannot be rushed.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { value: '200+', label: 'Ingredients Sourced' },
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '30+', label: 'Awards Won' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
                    <div className="text-xs text-gray-500 tracking-wide mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
              <a
                href="#collection"
                className="inline-flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors group"
              >
                <span className="text-sm tracking-wider uppercase font-medium">Shop Now</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-16 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: '🌹', title: 'Rare Ingredients', desc: 'Sourced from 40+ countries worldwide' },
              { icon: '✦', title: 'Master Crafted', desc: 'Blended by award-winning perfumers' },
              { icon: '🎁', title: 'Luxury Packaging', desc: 'Beautifully gift-ready, every time' },
              { icon: '♻️', title: 'Sustainable', desc: 'Eco-conscious from farm to bottle' },
            ].map(feature => (
              <div key={feature.title} className="text-center">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-sm tracking-[0.4em] uppercase mb-3">Reviews</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Words from Our Community</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.name} className="bg-gray-900 border border-gray-800 p-8">
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-gray-300 leading-relaxed mb-6 italic">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-amber-900 text-amber-300 rounded-full flex items-center justify-center text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-amber-950/30 via-gray-900 to-gray-950">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-amber-400 text-sm tracking-[0.4em] uppercase mb-4">Stay Connected</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join the Lumière Circle
          </h2>
          <p className="text-gray-400 mb-10">
            Be the first to discover new collections, exclusive offers, and scent stories from our master perfumers.
          </p>

          {subscribed ? (
            <div className="bg-amber-400/10 border border-amber-400/30 px-8 py-6 text-amber-400">
              <svg className="w-8 h-8 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="font-semibold tracking-wide">Welcome to the Circle!</p>
              <p className="text-sm text-amber-500 mt-1">Check your inbox for a special welcome offer.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-5 py-4 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 text-sm"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-amber-400 text-gray-900 font-bold tracking-wider uppercase text-sm hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-gray-600 text-xs mt-4">
            No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-baseline space-x-1 mb-4">
                <span className="text-xl font-bold tracking-widest text-amber-400 uppercase">Lumière</span>
                <span className="text-xs text-gray-600 tracking-widest uppercase">Parfums</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Luxury fragrances crafted for those who appreciate the art of scent.
              </p>
            </div>

            {/* Shop */}
            <div>
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                {['New Arrivals', 'Bestsellers', 'Limited Editions', 'Gift Sets'].map(link => (
                  <li key={link}><a href="#" className="hover:text-amber-400 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Help</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                {['Shipping & Returns', 'FAQ', 'Fragrance Guide', 'Contact Us'].map(link => (
                  <li key={link}><a href="#" className="hover:text-amber-400 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {['Instagram', 'Pinterest', 'Facebook'].map(social => (
                  <a key={social} href="#" className="text-gray-500 hover:text-amber-400 transition-colors text-sm">
                    {social.substring(0, 2)}
                  </a>
                ))}
              </div>
              <p className="text-gray-600 text-xs mt-4">
                Tag us <span className="text-amber-500">#LumiereParfums</span>
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs">
            <p>© 2024 Lumière Parfums. All rights reserved.</p>
            <div className="flex space-x-6 mt-3 md:mt-0">
              <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
