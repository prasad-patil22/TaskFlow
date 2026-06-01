import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layout, Zap, Quote } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex flex-col justify-center overflow-hidden py-12">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 text-sm font-semibold border border-teal-200 dark:border-teal-800">
              <Zap size={16} /> Supercharge Your Productivity
            </span>
          </motion.div>

          {/* Hero Heading */}
          <motion.div variants={itemVariants}>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
              Manage your tasks with <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500">absolute clarity.</span>
            </h1>
            <p className="font-display text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
              TaskFlow brings all your ideas, tasks, and team collaborations into one unified, elegant workspace. Simple enough to start, powerful enough to scale.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-teal-500/30 transition-all hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center">
              Get Started for Free <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-lg hover:border-teal-500 dark:hover:border-teal-500 transition-all hover:scale-105 w-full sm:w-auto justify-center">
              Sign In
            </Link>
          </motion.div>

          {/* Quote Section */}
          <motion.div variants={itemVariants} className="relative max-w-3xl mx-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-md p-10 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm mb-20">
            <Quote className="absolute -top-4 -left-4 text-teal-500 w-10 h-10 bg-slate-50 dark:bg-slate-900 rounded-full p-2 border border-slate-200 dark:border-slate-700" />
            <blockquote className="font-serif text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed">
              "Productivity is never an accident. It is always the result of a commitment to excellence, intelligent planning, and focused effort."
            </blockquote>
            <cite className="font-display text-lg text-teal-600 dark:text-teal-400 font-bold tracking-wide uppercase">— Paul J. Meyer</cite>
          </motion.div>

          {/* Features Grid */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: <CheckCircle2 className="text-emerald-500" size={32} />,
                title: "Smart Task Tracking",
                description: "Organize your tasks into intuitive Kanban boards. Track progress effortlessly from To-Do to Done."
              },
              {
                icon: <Layout className="text-teal-500" size={32} />,
                title: "Beautiful Interface",
                description: "Experience a meticulously designed, distraction-free environment that makes managing work a joy."
              },
              {
                icon: <Zap className="text-amber-500" size={32} />,
                title: "Lightning Fast",
                description: "Built on modern web technologies ensuring your workflow is never interrupted by slow loading times."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
                <div className="bg-slate-50 dark:bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-lg">{feature.description}</p>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default Home;
