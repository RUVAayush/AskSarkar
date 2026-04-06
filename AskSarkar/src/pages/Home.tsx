import { motion } from 'motion/react';
import ChatBox from '../components/ChatBox';
import { Search, Shield, HelpCircle, ArrowRight, Zap, Globe, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative overflow-hidden transition-colors duration-300">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-100/40 dark:bg-orange-900/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-100/40 dark:bg-green-900/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-full border border-orange-100 dark:border-orange-800 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm"
        >
          <Zap size={14} className="animate-pulse" />
          <span>Powered by Gemini AI</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 leading-tight"
        >
          Ask Sarkar – Your AI Guide to <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-gray-800 dark:via-gray-200 to-green-700">
            Government Services 🇮🇳
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
        >
          Understand government schemes, documents, and services in simple language. <br className="hidden md:block" />
          Supporting <span className="text-orange-600 dark:text-orange-400 font-bold">Hinglish</span> + <span className="text-green-700 dark:text-green-500 font-bold">English</span> for every citizen.
        </motion.p>

        {/* Main Chat Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-24"
        >
          <ChatBox />
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: <Search className="text-orange-600 dark:text-orange-400" />,
              title: "Instant Search",
              desc: "Get immediate answers to your queries about Aadhaar, PAN, and more."
            },
            {
              icon: <Shield className="text-green-700 dark:text-green-500" />,
              title: "Secure & Reliable",
              desc: "Your data is protected. We provide information from official sources."
            },
            {
              icon: <HelpCircle className="text-blue-600 dark:text-blue-400" />,
              title: "Multilingual Support",
              desc: "Ask in English, Hindi, or Hinglish. We understand you perfectly."
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-black/20 text-left group transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Links Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-12 md:p-20 text-left relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Explore Popular <br />
                <span className="text-orange-500">Government Schemes</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-md">
                Find the right scheme for your needs. From housing to startups, we've got you covered.
              </p>
              <Link
                to="/schemes"
                className="inline-flex items-center space-x-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-orange-500 hover:text-white transition-all shadow-xl shadow-white/5"
              >
                <span>View All Schemes</span>
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Globe size={24} />, name: "PMAY", color: "bg-orange-500/20 text-orange-500" },
                { icon: <Shield size={24} />, name: "Ayushman", color: "bg-green-500/20 text-green-500" },
                { icon: <Zap size={24} />, name: "Startup India", color: "bg-blue-500/20 text-blue-500" },
                { icon: <IndianRupee size={24} />, name: "Digital India", color: "bg-purple-500/20 text-purple-500" },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
                  <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center mb-4`}>
                    {item.icon}
                  </div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
