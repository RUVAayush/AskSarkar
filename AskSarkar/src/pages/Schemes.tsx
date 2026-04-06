import { motion } from 'motion/react';
import SchemeCard from '../components/SchemeCard';
import { Scheme } from '../types';
import { Search, Filter, Globe, Shield, Zap, Home as HomeIcon, Briefcase, GraduationCap } from 'lucide-react';
import { useState } from 'react';

const SCHEMES: Scheme[] = [
  {
    id: 'pmay',
    title: 'Pradhan Mantri Awas Yojana (PMAY)',
    description: 'A flagship mission of Government of India which is being implemented by Ministry of Housing and Urban Affairs (MoHUA), for providing all weather pucca houses to all eligible beneficiaries.',
    eligibility: ['Economically Weaker Section (EWS)', 'Low Income Group (LIG)', 'Middle Income Group (MIG)'],
    benefits: ['Interest subsidy on home loans', 'Financial assistance for house construction', 'Preference to female members'],
    applyUrl: 'https://pmaymis.gov.in/',
    category: 'Housing'
  },
  {
    id: 'ayushman',
    title: 'Ayushman Bharat (PM-JAY)',
    description: 'The worlds largest health insurance/ assurance scheme fully financed by the government. It provides a cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization.',
    eligibility: ['Families listed in SECC database', 'Low-income rural families', 'Identified occupational categories in urban areas'],
    benefits: ['Cashless treatment at empanelled hospitals', 'Covers pre and post-hospitalization expenses', 'No cap on family size or age'],
    applyUrl: 'https://setu.pmjay.gov.in/setu/',
    category: 'Healthcare'
  },
  {
    id: 'startup-india',
    title: 'Startup India Initiative',
    description: 'A flagship initiative of the Government of India, intended to build a strong eco-system for nurturing innovation and Startups in the country that will drive sustainable economic growth.',
    eligibility: ['Entity registered as a private limited company', 'Turnover not exceeding Rs. 100 crore', 'Working towards innovation or improvement'],
    benefits: ['Tax exemptions for 3 years', 'Easy winding up of company', 'Self-certification under labor and environmental laws'],
    applyUrl: 'https://www.startupindia.gov.in/',
    category: 'Business'
  },
  {
    id: 'pm-kisan',
    title: 'PM Kisan Samman Nidhi',
    description: 'A central sector scheme with 100% funding from Government of India. Under the scheme an income support of Rs. 6,000/- per year in three equal installments will be provided to all land holding farmer families.',
    eligibility: ['Small and marginal farmer families', 'Landholding up to 2 hectares', 'Valid Aadhaar and bank account'],
    benefits: ['Direct benefit transfer to bank accounts', 'Financial stability for farmers', 'Support for agricultural inputs'],
    applyUrl: 'https://pmkisan.gov.in/',
    category: 'Agriculture'
  },
  {
    id: 'digital-india',
    title: 'Digital India Internship Scheme',
    description: 'Provides an opportunity for students to work on various projects under the Ministry of Electronics and Information Technology (MeitY).',
    eligibility: ['Indian students from recognized universities', 'Minimum 60% marks in last exam', 'Pursuing B.E/B.Tech/M.E/M.Tech/MCA'],
    benefits: ['Stipend of Rs. 10,000 per month', 'Hands-on experience in government projects', 'Certificate of completion'],
    applyUrl: 'https://www.meity.gov.in/internship-scheme',
    category: 'Education'
  },
  {
    id: 'standup-india',
    title: 'Stand-Up India Scheme',
    description: 'Facilitates bank loans between Rs. 10 lakh and Rs. 1 crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch.',
    eligibility: ['SC/ST and/or woman entrepreneurs', 'Above 18 years of age', 'Greenfield projects only'],
    benefits: ['Access to capital for underserved communities', 'Handholding support', 'Credit guarantee scheme'],
    applyUrl: 'https://www.standupmitra.in/',
    category: 'Business'
  }
];

const CATEGORIES = [
  { name: 'All', icon: <Globe size={16} /> },
  { name: 'Housing', icon: <HomeIcon size={16} /> },
  { name: 'Healthcare', icon: <Shield size={16} /> },
  { name: 'Business', icon: <Briefcase size={16} /> },
  { name: 'Agriculture', icon: <Zap size={16} /> },
  { name: 'Education', icon: <GraduationCap size={16} /> },
];

export default function Schemes() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSchemes = SCHEMES.filter(scheme => {
    const matchesSearch = scheme.title.toLowerCase().includes(search.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4"
          >
            Government <span className="text-orange-600 dark:text-orange-400">Schemes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-medium"
          >
            Find and apply for the latest government initiatives designed to empower you.
          </motion.p>
        </header>

        {/* Filters & Search */}
        <div className="mb-12 space-y-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search for schemes (e.g. Housing, Farmers...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-12 py-4 shadow-xl shadow-gray-200/50 dark:shadow-black/20 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all dark:text-white dark:placeholder-gray-500"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  selectedCategory === cat.name
                    ? 'bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-200 dark:shadow-orange-900/20'
                    : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-orange-600 dark:hover:border-orange-400 hover:text-orange-600 dark:hover:text-orange-400'
                }`}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSchemes.length > 0 ? (
            filteredSchemes.map((scheme, idx) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <SchemeCard scheme={scheme} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="text-gray-400 dark:text-gray-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No schemes found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
