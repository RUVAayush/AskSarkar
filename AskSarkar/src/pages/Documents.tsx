import { motion } from 'motion/react';
import StepGuide from '../components/StepGuide';
import { DocumentGuide } from '../types';
import { FileText, Search, CreditCard, Globe, MapPin } from 'lucide-react';
import { useState } from 'react';

const GUIDES: DocumentGuide[] = [
  {
    id: 'aadhaar',
    title: 'Aadhaar Card (UIDAI)',
    description: 'A 12-digit unique identity number that can be obtained voluntarily by residents of India, based on their biometric and demographic data.',
    steps: [
      'Locate an Aadhaar Enrollment Center near you.',
      'Fill the enrollment form and provide biometric data (fingerprints and iris scan).',
      'Submit proof of identity (POI) and proof of address (POA).',
      'Collect the acknowledgment slip containing the 14-digit enrollment ID.',
      'Download e-Aadhaar once generated.'
    ],
    requiredDocs: ['Proof of Identity (PAN, Passport, Voter ID)', 'Proof of Address (Utility Bill, Bank Statement)', 'Date of Birth Proof']
  },
  {
    id: 'pan',
    title: 'Permanent Account Number (PAN)',
    description: 'A unique 10-character alphanumeric identifier, issued by the Income Tax Department, to all judicial entities identifiable under the Income Tax Act, 1961.',
    steps: [
      'Visit the NSDL or UTIITSL website for online application.',
      'Select Form 49A (for Indian citizens).',
      'Fill in the details and upload digital copies of documents.',
      'Pay the processing fee online.',
      'Submit the application and note the acknowledgment number.',
      'Physical PAN card will be delivered to your address.'
    ],
    requiredDocs: ['Proof of Identity', 'Proof of Address', 'Proof of Date of Birth', 'Recent Passport Size Photographs']
  },
  {
    id: 'passport',
    title: 'Indian Passport (Passport Seva)',
    description: 'An official document issued by the government, certifying the holder\'s identity and citizenship and entitling them to travel under its protection to and from foreign countries.',
    steps: [
      'Register on the Passport Seva Online Portal.',
      'Login and click on "Apply for Fresh Passport/Re-issue of Passport".',
      'Fill the application form and submit.',
      'Click "Pay and Schedule Appointment" to book a slot at PSK/POPSK.',
      'Visit the Passport Seva Kendra (PSK) with original documents.',
      'Police verification will be conducted at your residence.',
      'Passport will be dispatched via Speed Post.'
    ],
    requiredDocs: ['Proof of Address', 'Proof of Date of Birth (Birth Certificate, School Leaving Certificate)', 'Non-ECR Category Proof (if applicable)']
  },
  {
    id: 'voter-id',
    title: 'Voter ID Card (EPIC)',
    description: 'An identity document issued by the Election Commission of India to adult citizens of the country who have reached the age of 18, which primarily serves as an identity proof for Indian citizens while casting their votes in the country\'s municipal, state, and national elections.',
    steps: [
      'Visit the National Voters\' Service Portal (NVSP).',
      'Fill Form 6 for "New Registration".',
      'Upload your photograph and required documents.',
      'Submit the application.',
      'Booth Level Officer (BLO) will visit for physical verification.',
      'Voter ID card will be delivered by post.'
    ],
    requiredDocs: ['Passport Size Photograph', 'Proof of Age', 'Proof of Address']
  }
];

export default function Documents() {
  const [search, setSearch] = useState('');

  const filteredGuides = GUIDES.filter(guide =>
    guide.title.toLowerCase().includes(search.toLowerCase()) ||
    guide.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4"
          >
            Document <span className="text-green-700 dark:text-green-500">Guides</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-medium"
          >
            Step-by-step instructions to help you navigate the application process for essential Indian documents.
          </motion.p>
        </header>

        {/* Search */}
        <div className="mb-16 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search for documents (e.g. Aadhaar, PAN...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-12 py-4 shadow-xl shadow-gray-200/50 dark:shadow-black/20 focus:outline-none focus:ring-2 focus:ring-green-600 transition-all dark:text-white dark:placeholder-gray-500"
            />
          </div>
        </div>

        {/* Guides List */}
        <div className="space-y-12">
          {filteredGuides.length > 0 ? (
            filteredGuides.map((guide, idx) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <StepGuide guide={guide} />
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="text-gray-400 dark:text-gray-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No guides found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try searching for something else.</p>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <CreditCard size={24} />, name: "DigiLocker", desc: "Access your digital documents anytime, anywhere.", link: "https://www.digilocker.gov.in/" },
            { icon: <Globe size={24} />, name: "India.gov.in", desc: "The national portal of India for all government services.", link: "https://www.india.gov.in/" },
            { icon: <MapPin size={24} />, name: "Seva Kendra", desc: "Locate your nearest government service center.", link: "#" },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-50 dark:group-hover:bg-green-900/20 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.name}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
