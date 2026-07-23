import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IoLeafOutline, 
  IoShieldCheckmarkOutline, 
  IoPeopleOutline, 
  IoBarChartOutline,
  IoChevronBackOutline,
  IoChevronForwardOutline,
  IoSparklesOutline,
  IoLogoTwitter,
  IoLogoLinkedin,
  IoLogoGithub
} from 'react-icons/io5';

const LandingPage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [sliderVal, setSliderVal] = useState(5); // Kg of food waste saved per week
  const [stats, setStats] = useState({ saved: 0, CO2: 0, shared: 0 });

  // Animate statistics counter on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      setStats({
        saved: Math.floor((14280 / steps) * step),
        CO2: Math.floor((31416 / steps) * step),
        shared: Math.floor((8920 / steps) * step)
      });
      if (step >= steps) {
        clearInterval(timer);
        setStats({ saved: 14280, CO2: 31416, shared: 8920 });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      text: "ZeroWaste.AI completely transformed how we run our community kitchen. The scanner predicted our veggie shelf-life down to the day, helping us rescue over 120kg of ingredients last month alone!",
      author: "Sarah Jenkins",
      role: "Director, Community Hearth NGO",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
    },
    {
      text: "The recipe recommendations feature is magical. Instead of tossing out near-expiry cheese and milk, I get gourmet dinners mapped out for me. Saved me $200 in grocery wastes!",
      author: "Marcus Chen",
      role: "Sustainability Blogger",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
    },
    {
      text: "As a partner restaurant, donating food has never been smoother. ZeroWaste matched us instantly with a nearby shelter, and they picked up the surplus catering buffets in less than an hour.",
      author: "Elena Rostova",
      role: "Owner, Green Bistro",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const partners = [
    { name: 'Second Harvest', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&h=40&q=80' },
    { name: 'Feeding America', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&h=40&q=80' },
    { name: 'World Food Program', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&h=40&q=80' },
    { name: 'Red Cross', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&h=40&q=80' }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Calculations based on the slider value
  const co2Equivalent = (sliderVal * 2.5 * 52).toFixed(1); // 2.5 kg CO2 per kg food saved, 52 weeks
  const moneyEquivalent = (sliderVal * 7.8 * 52).toFixed(0); // $7.80 value per kg, 52 weeks

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* Landing Header */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2.5">
          <div className="bg-emerald-500 rounded-xl p-2 text-white glow-emerald">
            <IoLeafOutline className="text-xl" />
          </div>
          <span className="font-bold text-xl tracking-wide bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
            ZeroWaste.AI
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link 
            to="/auth" 
            className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
          >
            Sign In
          </Link>
          <Link 
            to="/auth" 
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-zinc-900 rounded-xl group bg-gradient-to-br from-emerald-500 to-teal-500 group-hover:from-emerald-500 group-hover:to-teal-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-emerald-200 dark:focus:ring-emerald-800"
          >
            <span className="relative px-4 py-2 transition-all duration-700 ease-out bg-white dark:bg-zinc-900 rounded-[10px] group-hover:bg-opacity-0 font-bold">
              Get Started
            </span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden w-full max-w-7xl mx-auto px-6 pt-12 pb-24 md:py-32 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Decorative Gradients */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-teal-500/15 dark:bg-teal-500/5 blur-[120px] pointer-events-none" />

        {/* Hero Details */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6 md:space-y-8 text-left max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold animate-pulse">
            <IoSparklesOutline /> Smart Food Ecosystem v2.0
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-white">
            Slash Food Waste. <br />
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-orange-400 bg-clip-text text-transparent">
              Powered by AI.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
            Scan ingredients, automate inventory tracking, receive expiration alerts, match excess meals with local charity networks, and get custom recipes instantly. Realize measurable green impact.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/auth" 
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
            <a 
              href="#impact" 
              className="px-6 py-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 hover:text-zinc-950 dark:hover:text-white font-semibold transition-all duration-300"
            >
              Calculate Impact
            </a>
          </div>
        </motion.div>

        {/* Hero Visual Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full max-w-md md:max-w-lg relative"
        >
          <div className="relative rounded-2xl overflow-hidden glassmorphism-card border border-white/20 dark:border-zinc-800/40 p-6 shadow-2xl relative glow-emerald">
            {/* Visual Header */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-emerald-500">REALTIME AI SCANNER</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>
            
            {/* Simulated Scanner View */}
            <div className="relative h-60 bg-zinc-900 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80" 
                alt="Scanning salad" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              {/* Laser line effect */}
              <div className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_15px_#10B981] animate-laser"></div>
              {/* Box bracket overlays */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-400"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-emerald-400"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-emerald-400"></div>
              <div className="absolute bottom-4 left-6 text-left">
                <p className="text-xs text-emerald-400 font-bold">DETECTED: Mixed Avocado Salad</p>
                <p className="text-[10px] text-zinc-300">Confidence: 98.4%</p>
              </div>
            </div>

            {/* Quick Metrics overlay */}
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-950/50 rounded-xl border border-zinc-200/20">
                <span className="text-[10px] text-zinc-400 block font-semibold uppercase">Freshness</span>
                <span className="text-sm font-extrabold text-emerald-500">92% (Excellent)</span>
              </div>
              <div className="p-3 bg-zinc-50 dark:bg-zinc-950/50 rounded-xl border border-zinc-200/20">
                <span className="text-[10px] text-zinc-400 block font-semibold uppercase">Estimated Expiry</span>
                <span className="text-sm font-extrabold text-orange-500">3 Days Remaining</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Counter Section */}
      <section className="bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-200/40 dark:border-zinc-800/40 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="mx-auto bg-emerald-500/10 text-emerald-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
              <IoLeafOutline />
            </div>
            <h3 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              {stats.saved.toLocaleString()} kg
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold">Total Surplus Food Saved</p>
          </div>
          <div className="space-y-2">
            <div className="mx-auto bg-teal-500/10 text-teal-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
              <IoBarChartOutline />
            </div>
            <h3 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              {stats.CO2.toLocaleString()} kg
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold">Carbon Emissions Avoided</p>
          </div>
          <div className="space-y-2">
            <div className="mx-auto bg-orange-500/10 text-orange-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
              <IoPeopleOutline />
            </div>
            <h3 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              {stats.shared.toLocaleString()}+
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold">Shelter Meals Shared</p>
          </div>
        </div>
      </section>

      {/* Interactive Carbon Calculator Section */}
      <section id="impact" className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white">
            Visualize Your Household Carbon Savings
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400">
            Drag the slider to adjust the amount of weekly food waste you reduce, and watch the climate impact convert into equivalents immediately.
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl glassmorphism-card border border-white/20 dark:border-zinc-800/40 p-6 md:p-10 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* Slider input */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <label className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                Food saved per week
              </label>
              <div className="flex justify-between items-end">
                <span className="text-4xl font-extrabold text-emerald-500">{sliderVal} kg</span>
                <span className="text-xs text-zinc-400">approx. {(sliderVal * 2.2).toFixed(1)} lbs</span>
              </div>
            </div>
            <input 
              type="range" 
              min="1" 
              max="20" 
              value={sliderVal} 
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-full accent-emerald-500 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-zinc-400 font-medium">
              <span>1 kg (Low Waste)</span>
              <span>20 kg (Restaurant Scale)</span>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/20">
              <span className="text-[10px] text-zinc-400 font-bold block uppercase mb-1">CO2 Avoided Yearly</span>
              <span className="text-xl font-extrabold text-emerald-500 block">{co2Equivalent} kg</span>
              <span className="text-[10px] text-zinc-400">Equivalent to planting {Math.round(sliderVal * 0.8)} trees</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/20">
              <span className="text-[10px] text-zinc-400 font-bold block uppercase mb-1">Cash Saved Yearly</span>
              <span className="text-xl font-extrabold text-teal-400 block">${moneyEquivalent}</span>
              <span className="text-[10px] text-zinc-400">In average retail groceries value</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/20 col-span-2 text-center">
              <span className="text-[10px] text-zinc-400 font-bold block uppercase mb-1">Equivalent Car Emissions Saved</span>
              <span className="text-lg font-extrabold text-orange-500">
                🚗 Driving {Math.round(sliderVal * 24.5 * 5.2)} miles less!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="bg-zinc-100/50 dark:bg-zinc-900/20 border-y border-zinc-200/30 dark:border-zinc-800/30 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white">
              Complete Waste Prevention Engine
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">
              We leverage modern AI models and automated pantry workflows to stop food waste at the source.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glassmorphism-card rounded-2xl p-6 hover:shadow-xl group">
              <div className="bg-emerald-500 text-white w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-6 shadow-md shadow-emerald-500/10">
                <IoSparklesOutline />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Computer Vision Scanner</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Take a picture of fresh items or leftovers. The AI estimates expiry timelines, grades quality index, and auto-saves elements into your virtual pantry.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="glassmorphism-card rounded-2xl p-6 hover:shadow-xl group">
              <div className="bg-teal-500 text-white w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-6 shadow-md shadow-teal-500/10">
                <IoShieldCheckmarkOutline />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">NGO Donation Matching</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Easily post excess pantry items or catering quantities. Our system instantly matches requirements with local food banks, tracking driver pickups in real-time.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="glassmorphism-card rounded-2xl p-6 hover:shadow-xl group">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-6 shadow-md shadow-orange-500/10">
                <IoBarChartOutline />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">AI Sous-Chef Cookbooks</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Pulls items nearing expiration from your inventory and compiles curated step-by-step recipes, minimizing waste without sacrificing flavor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 relative">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
            What Our Stewards Say
          </h2>

          <div className="relative h-64 md:h-52 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glassmorphism rounded-3xl p-6 md:p-8 border border-white/20 dark:border-zinc-800/40 shadow-xl space-y-4"
              >
                <p className="text-sm sm:text-base italic text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div className="flex items-center justify-center space-x-3">
                  <img 
                    src={testimonials[activeTestimonial].image} 
                    alt={testimonials[activeTestimonial].author} 
                    className="w-10 h-10 rounded-full border border-emerald-500/30 object-cover"
                  />
                  <div className="text-left">
                    <span className="font-bold text-sm text-zinc-900 dark:text-white block">
                      {testimonials[activeTestimonial].author}
                    </span>
                    <span className="text-[10px] text-zinc-400 block font-semibold uppercase">
                      {testimonials[activeTestimonial].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Buttons */}
          <div className="flex justify-center space-x-4">
            <button 
              onClick={prevTestimonial}
              className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 text-zinc-500 hover:text-zinc-800 transition-colors"
            >
              <IoChevronBackOutline />
            </button>
            <button 
              onClick={nextTestimonial}
              className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 text-zinc-500 hover:text-zinc-800 transition-colors"
            >
              <IoChevronForwardOutline />
            </button>
          </div>
        </div>
      </section>

      {/* Partners logo scroll */}
      <section className="bg-zinc-100/40 dark:bg-zinc-900/10 border-t border-zinc-200/30 dark:border-zinc-800/30 py-12 text-center">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-6">
          Powering rescues in partnership with
        </span>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 dark:opacity-40">
          {partners.map((partner, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-zinc-400 dark:bg-zinc-600 rounded-full flex-shrink-0"></div>
              <span className="font-bold text-sm text-zinc-600 dark:text-zinc-400">{partner.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 text-white py-16 md:py-24 text-center relative overflow-hidden">
        {/* Glow bubbles */}
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Join the Green Revolution?</h2>
          <p className="text-emerald-100 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Create an account today and start tracking your household impact. Empower food rescue and recipes immediately.
          </p>
          <div className="pt-2">
            <Link 
              to="/auth" 
              className="bg-white text-emerald-600 hover:bg-zinc-100 font-extrabold px-8 py-4 rounded-xl shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-zinc-900 text-zinc-400 border-t border-zinc-800/50 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-left">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-emerald-500 text-white rounded-lg p-1.5">
                <IoLeafOutline />
              </div>
              <span className="font-bold text-white tracking-wide">ZeroWaste.AI</span>
            </div>
            <p className="text-xs text-zinc-500 leading-normal">
              Autonomous food waste mitigation engine combining AI and local networks to achieve circular economy results.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Product</h4>
            <ul className="text-xs space-y-2.5">
              <li><Link to="/auth" className="hover:text-emerald-500 transition-colors">AI Scanner</Link></li>
              <li><Link to="/auth" className="hover:text-emerald-500 transition-colors">Smart Pantry</Link></li>
              <li><Link to="/auth" className="hover:text-emerald-500 transition-colors">NGO Matching</Link></li>
              <li><Link to="/auth" className="hover:text-emerald-500 transition-colors">Sous-Chef Recipes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Company</h4>
            <ul className="text-xs space-y-2.5">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Climate Mission</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">NGO Partnership</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Press Kit</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Stay Connected</h4>
            <p className="text-xs text-zinc-500 mb-3 leading-normal">Subscribe to get monthly circular economy tips.</p>
            <div className="flex rounded-xl bg-zinc-800 border border-zinc-700/50 p-1">
              <input 
                type="email" 
                placeholder="green.email@server.com" 
                className="bg-transparent border-none outline-none text-xs text-zinc-200 px-2 flex-1 min-w-0"
              />
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg px-3 py-1.5 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-zinc-800/40 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>&copy; 2026 ZeroWaste.AI Technologies. All rights reserved.</span>
          <div className="flex space-x-4 text-lg">
            <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors"><IoLogoTwitter /></a>
            <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors"><IoLogoLinkedin /></a>
            <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors"><IoLogoGithub /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
