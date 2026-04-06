import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Info, Award, UserCheck } from 'lucide-react';
import { Scheme } from '../types';

interface SchemeCardProps {
  scheme: Scheme;
  onApply?: () => void;
}

export default function SchemeCard({ scheme, onApply }: SchemeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-black/20 overflow-hidden flex flex-col h-full group transition-colors duration-300"
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-2xl group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
            <Award size={24} />
          </div>
          <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-green-100 dark:border-green-800">
            {scheme.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
          {scheme.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-6 line-clamp-3">
          {scheme.description}
        </p>

        <div className="space-y-4 mb-6">
          <div>
            <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <UserCheck size={14} />
              <span>Eligibility</span>
            </h4>
            <ul className="space-y-1">
              {scheme.eligibility.slice(0, 2).map((item, idx) => (
                <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <CheckCircle2 size={14} />
              <span>Benefits</span>
            </h4>
            <ul className="space-y-1">
              {scheme.benefits.slice(0, 2).map((item, idx) => (
                <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <button
          onClick={() => window.open(scheme.applyUrl, '_blank')}
          className="flex items-center space-x-2 text-sm font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
        >
          <span>Apply Now</span>
          <ArrowRight size={16} />
        </button>
        <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
          <Info size={18} />
        </button>
      </div>
    </motion.div>
  );
}
