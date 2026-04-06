import { Link } from 'react-router-dom';
import { Github, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-12 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-tr from-orange-500 via-white to-green-600 rounded-md flex items-center justify-center shadow-sm border border-gray-100 dark:border-gray-800">
                <span className="text-sm font-bold text-gray-800">S</span>
              </div>
              <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-green-700">
                Ask Sarkar
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
              Empowering Indian citizens with AI-driven guidance for government schemes and services. Simple, accessible, and reliable.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/schemes" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Government Schemes</Link></li>
              <li><Link to="/documents" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Document Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">Popular Schemes</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">PM Awas Yojana</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Ayushman Bharat</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Startup India</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Digital India</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><a href="https://www.india.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center space-x-1"><span>India.gov.in</span> <ExternalLink size={12} /></a></li>
              <li><a href="https://www.digilocker.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center space-x-1"><span>DigiLocker</span> <ExternalLink size={12} /></a></li>
              <li><a href="https://uidai.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center space-x-1"><span>UIDAI (Aadhaar)</span> <ExternalLink size={12} /></a></li>
              <li><a href="https://www.passportindia.gov.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center space-x-1"><span>Passport Seva</span> <ExternalLink size={12} /></a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Ask Sarkar. Not an official government entity. Powered by Gemini AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
