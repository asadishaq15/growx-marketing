import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, TrendingUp, Users, Phone, CheckCircle } from 'lucide-react';

/**
 * HeroSection Component
 * Main landing section with crisp copy, clear CTA hierarchy, and campaign preview card
 */
export default function HeroSection() {
    return (
        <section
            className="min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-1rem)] lg:min-h-screen bg-gradient-to-b from-green-50/50 via-white to-white flex items-center justify-center relative overflow-hidden pt-24 pb-12 sm:pt-28 lg:pt-20"
            aria-labelledby="hero-heading"
        >
            <div className="w-full max-w-7xl mx-auto px-6 mt-4 sm:mt-6 lg:mt-0">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    {/* Left Content */}
                    <div className="text-center lg:text-left space-y-5 sm:space-y-6 pt-4 sm:pt-6 lg:pt-0">
                        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-3.5 py-1.5 rounded-full text-xs font-semibold">
                            <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                            Verified B2B &amp; Consumer Lead Generation
                        </div>

                        <h1
                            id="hero-heading"
                            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-[1.12]"
                        >
                            High-Intent Leads That{' '}
                            <span className="text-green-600">Actually Convert</span>
                        </h1>

                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            Scale your sales pipeline with exclusive, compliance-verified leads and live Pay-Per-Call transfers across insurance, home services, legal, and digital marketing.
                        </p>

                        {/* Clear CTA Hierarchy */}
                        <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-1">
                            <Link
                                href="/get-started#get-started-form"
                                className="bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-xl font-semibold text-base transition-colors duration-200 shadow-sm hover:shadow-md inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                            >
                                Buy Premium Leads
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/roi-calculator"
                                className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 hover:border-green-300 px-7 py-3.5 rounded-xl font-semibold text-base transition-colors duration-200 inline-flex items-center justify-center gap-2"
                            >
                                Estimate Your ROI
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 justify-center lg:justify-start">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-800 bg-green-50 px-3 sm:px-4 py-2 rounded-full border border-green-200">
                                <Users className="w-4 h-4 text-green-600" aria-hidden="true" />
                                <span className="font-semibold whitespace-nowrap">500+ Clients</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-800 bg-green-50 px-3 sm:px-4 py-2 rounded-full border border-green-200">
                                <TrendingUp className="w-4 h-4 text-green-600" aria-hidden="true" />
                                <span className="font-semibold whitespace-nowrap">95% Success Rate</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-800 bg-green-50 px-3 sm:px-4 py-2 rounded-full border border-green-200">
                                <Phone className="w-4 h-4 text-green-600" aria-hidden="true" />
                                <span className="font-semibold whitespace-nowrap">24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual + Clean Metric Preview Card */}
                    <div className="relative animate-slide-up lg:order-2" style={{ animationDelay: '0.15s' }}>
                        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
                            <Image
                                src="/pexels-goumbik-669621.jpg"
                                alt="Business growth and lead generation performance"
                                width={640}
                                height={420}
                                className="w-full h-64 sm:h-80 object-cover"
                                priority
                            />

                            {/* Clean Campaign Snapshot Bar */}
                            <div className="grid grid-cols-3 divide-x divide-gray-100 bg-white p-4 border-t border-gray-100">
                                <div className="text-center px-2">
                                    <div className="text-lg sm:text-xl font-bold text-gray-900">85%+</div>
                                    <div className="text-xs text-gray-500">Lead Qualification</div>
                                </div>
                                <div className="text-center px-2">
                                    <div className="text-lg sm:text-xl font-bold text-green-600">300%</div>
                                    <div className="text-xs text-gray-500">Avg. Client ROI</div>
                                </div>
                                <div className="text-center px-2">
                                    <div className="text-lg sm:text-xl font-bold text-gray-900">13+</div>
                                    <div className="text-xs text-gray-500">Active Verticals</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
