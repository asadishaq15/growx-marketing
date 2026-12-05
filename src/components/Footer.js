import { Linkedin, Instagram, Facebook } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12 animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-3">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">GrowX Marketing Services</h4>
            <p className="text-gray-400 mb-4 text-sm sm:text-base">
              Professional lead generation services that help businesses grow.
            </p>
            <h5 className="text-sm font-semibold text-gray-300 mb-3">Visit our Socials</h5>
            <div className="flex flex-wrap gap-2">
              <a href="https://linkedin.com/company/growxmarketingservices" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800/60 hover:bg-green-600 rounded-full">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/growxmarketingservices" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800/60 hover:bg-green-600 rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/share/1QMBzmyycn/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800/60 hover:bg-green-600 rounded-full">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="sm:col-span-2 lg:col-span-5">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Services</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-gray-400 text-sm">
              <li><Link href="/services/aca" className="hover:text-white transition-colors">Affordable Care Act (ACA)</Link></li>
              <li><Link href="/services/final-expense-insurance" className="hover:text-white transition-colors">Final Expense Insurance</Link></li>
              <li><Link href="/services/auto-insurance" className="hover:text-white transition-colors">Auto Insurance</Link></li>
              <li><Link href="/services/home-insurance" className="hover:text-white transition-colors">Home Insurance</Link></li>
              <li><Link href="/services/mva" className="hover:text-white transition-colors">MVA (Motor Vehicle Insurance)</Link></li>
              <li><Link href="/services/ssdi" className="hover:text-white transition-colors">Social Security Disability</Link></li>
              <li><Link href="/services/ticket-to-work" className="hover:text-white transition-colors">Ticket to Work</Link></li>
              <li><Link href="/services/debt-settlement" className="hover:text-white transition-colors">Debt Settlement</Link></li>
              <li><Link href="/services/home-services" className="hover:text-white transition-colors">Home Services (Plumbing, etc.)</Link></li>
              <li><Link href="/services/pest-control" className="hover:text-white transition-colors">Pest Control</Link></li>
              <li><Link href="/services/pay-per-call" className="hover:text-white transition-colors">Pay Per Call</Link></li>
              <li><Link href="/services/education-services" className="hover:text-white transition-colors">Education Services</Link></li>
              <li><Link href="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing (SEO, Meta, Google)</Link></li>
            </ul>
          </div>

          {/* Our Verticals */}
          <div className="lg:col-span-2">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Our Verticals</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/products#aca" className="hover:text-white transition-colors">ACA &amp; Health</Link></li>
              <li><Link href="/products#finance" className="hover:text-white transition-colors">Finance &amp; Insurance</Link></li>
              <li><Link href="/products#pay-per-call" className="hover:text-white transition-colors">Pay-Per-Call Campaigns</Link></li>
              <li><Link href="/services/home-services" className="hover:text-white transition-colors">Home &amp; Pest Services</Link></li>
              <li><Link href="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">All Verticals</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/aboutus" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/roi-calculator" className="hover:text-white transition-colors">ROI Calculator</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ&apos;s</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/get-started#get-started-form" className="text-green-400 hover:text-green-300 font-medium transition-colors">Get Started</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-gray-400 space-y-2">
          <div className="mx-auto flex w-full max-w-4xl flex-row flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white overflow-hidden">
                <Image src="/images/image.png" alt="ISO logo" width={20} height={20} className="w-5 h-5 object-contain" />
              </span>
              <span>ISO 9001:2015 Certified</span>
            </p>
            <p className="inline-flex items-center gap-2 text-sm sm:text-base">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white overflow-hidden">
                <Image src="/images/image.png" alt="ISO logo" width={20} height={20} className="w-5 h-5 object-contain" />
              </span>
              <span>ISO/IEC 20000-1:2018 Certified</span>
            </p>
            <p className="inline-flex items-center gap-2 text-sm sm:text-base">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white overflow-hidden">
                <Image src="/images/image.png" alt="ISO logo" width={20} height={20} className="w-5 h-5 object-contain" />
              </span>
              <span>ISO/IEC 27001:2022 Certified</span>
            </p>
          </div>
          <p>&copy; 2026 GrowX Marketing Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
