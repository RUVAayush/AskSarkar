import { motion } from 'motion/react';
import { FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { DocumentGuide } from '../types';

interface StepGuideProps {
  guide: DocumentGuide;
}

export default function StepGuide({ guide }: StepGuideProps) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50 p-8 transition-colors duration-300">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-2xl border border-green-100 dark:border-green-800">
          <FileText size={32} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{guide.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{guide.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Steps */}
        <div className="space-y-8 relative">
          <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-100 dark:bg-gray-800 hidden sm:block"></div>
          {guide.steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start space-x-6 relative z-10"
            >
              <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg shadow-orange-200 dark:shadow-orange-900/20 flex-shrink-0">
                {idx + 1}
              </div>
              <div className="pt-1">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-relaxed">{step}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Required Documents */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 h-fit">
          <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6 flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600 dark:text-green-400" />
            <span>Required Documents</span>
          </h4>
          <ul className="space-y-4">
            {guide.requiredDocs.map((doc, idx) => (
              <li key={idx} className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                <div className="w-6 h-6 bg-white dark:bg-gray-900 rounded-lg flex items-center justify-center border border-gray-200 dark:border-gray-700 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                </div>
                <span className="font-medium">{doc}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-800 flex items-start space-x-3">
            <AlertCircle size={20} className="text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-orange-800 dark:text-orange-300 leading-relaxed">
              Ensure all documents are scanned and clear. Keep original copies ready for physical verification if required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
