'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import UpArrow from '../../components/UpArrow';
import ServicesForm from '../../components/ServicesForm';
import ROICalculator from '../../components/ROICalculator';
import { services, allServicesForForm } from '../../data/services';
import Image from 'next/image';
import {
    CheckCircle,
    ArrowRight,
    Star,
    Check,
    Award,
    Target,
    TrendingUp,
    Headphones
} from 'lucide-react';

export default function ServicesPage() {
    const router = useRouter();
    const [activeService, setActiveService] = useState(0);



    return (
        <div className="min-h-screen bg-white">
            <Navbar />



            {/* Quick Vertical Selector Bar */}
            <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-gray-200">
                <div className="container mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3 max-w-6xl">
                    <div className="flex items-center gap-3 flex-1 min-w-[220px]">
                        <label htmlFor="quick-vertical-jump" className="text-xs font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap">
                            Jump to Vertical:
                        </label>
                        <select
                            id="quick-vertical-jump"
                            defaultValue=""
                            onChange={(e) => {
                                if (e.target.value) {
                                    router.push(`/services/${e.target.value}`);
                                }
                            }}
                            className="flex-1 max-w-xs px-3 py-1.5 text-sm rounded-lg border border-gray-300 bg-white text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-green-600"
                        >
                            <option value="" disabled>Select a service...</option>
                            {services.map((s) => (
                                <option key={s.slug} value={s.slug}>
                                    {s.title}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={() => {
                            const formEl = document.getElementById('service-query-form');
                            if (formEl) {
                                const y = formEl.getBoundingClientRect().top + window.scrollY - 100;
                                window.scrollTo({ top: y, behavior: 'smooth' });
                            }
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5"
                    >
                        Get Leads
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Services Overview */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                            Our Specialized{' '}
                            <span className="relative">
                                Services
                                <div className="absolute bottom-2 left-0 w-full h-2 bg-green-500 -z-10 transform -skew-x-12"></div>
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We specialize in complex insurance and financial services, providing expert guidance through every step of the process.
                        </p>
                    </div>

                    {/* Service Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {services.map((service) => (
                            <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                className="group bg-white rounded-xl shadow-sm border border-gray-200 hover:border-green-300 hover:shadow-md transition-[box-shadow,border-color] duration-200 cursor-pointer overflow-hidden flex flex-col"
                            >
                                {/* Service Image */}
                                <div className="relative h-48 bg-green-50 overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={400}
                                        height={192}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-base font-bold text-gray-900 group-hover:text-green-700 transition-colors">{service.title}</span>
                                    </div>
                                    <ul className="space-y-2 flex-1">
                                        {service.features.slice(0, 5).map((feature, idx) => (
                                            <li key={idx} className="flex items-center text-sm text-gray-600">
                                                <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-5 pt-3 border-t border-green-200/70 flex items-center text-sm font-semibold text-green-600">
                                        Explore {service.title}
                                        <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Service Section */}
            <section className="py-32 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            {/* Service Details */}
                            <div className="space-y-8">
                                <div>
                                    {/* Service Image */}
                                    <div className="relative h-64 bg-green-50 rounded-xl mb-6 overflow-hidden">
                                        <Image
                                            src={services[activeService].image}
                                            alt={services[activeService].title}
                                            width={600}
                                            height={256}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-green-600 bg-opacity-30 hidden">
                                            <div className={`absolute top-6 right-6 w-16 h-16 ${services[activeService].color} rounded-full flex items-center justify-center`}>
                                                <Image
                                                    src={services[activeService].image}
                                                    alt={services[activeService].title}
                                                    width={32}
                                                    height={32}
                                                    className="w-8 h-8 object-contain filter brightness-0 invert"
                                                />
                                            </div>
                                            <div className="absolute bottom-6 left-6">
                                                <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">{services[activeService].title}</h2>
                                                <p className="text-white text-lg opacity-90 drop-shadow-lg">{services[activeService].description}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                        <h3 className="text-xl font-semibold text-gray-900">What We Offer</h3>
                                        <Link
                                            href={`/services/${services[activeService].slug}`}
                                            className="inline-flex items-center text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
                                        >
                                            View {services[activeService].title} Page
                                            <ArrowRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                    <div>
                                        <ul className="space-y-3">
                                            {services[activeService].features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start">
                                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-gray-700">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Benefits</h3>
                                        <div className="grid gap-3">
                                            {services[activeService].benefits.map((benefit, idx) => (
                                                <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                                    <div className="flex items-center">
                                                        <Star className="w-5 h-5 text-yellow-500 mr-3" />
                                                        <span className="text-gray-700 font-medium">{benefit}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div id="service-query-form" className="scroll-mt-28">
                                <ServicesForm
                                    services={allServicesForForm}
                                    selectedService={services[activeService]?.title || ''}
                                    title="Get Expert Guidance"
                                    description="Fill out the form below and we'll get back to you within 24 hours."
                                    submitButtonText="Get Quality Leads"
                                    successTitle="Thank You for Your Interest!"
                                    successMessage="We've received your service inquiry and will contact you soon with available options."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Why Choose Us */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                            Why Choose{' '}
                            <span className="relative">
                                Us?
                                <div className="absolute bottom-2 left-0 w-full h-2 bg-green-500 -z-10 transform -skew-x-12"></div>
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We bring years of specialized experience in insurance and financial services to help you make informed decisions.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                        {/* Expert Knowledge Card */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border border-gray-100 group">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Award className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">Expert Knowledge</h3>
                                <p className="text-gray-600 leading-relaxed">Specialized expertise in complex insurance and financial regulations</p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center justify-center">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-green-400 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-green-300 rounded-full mx-1"></div>
                                </div>
                            </div>
                        </div>

                        {/* Personalized Solutions Card */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border border-gray-100 group">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Target className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">Personalized Solutions</h3>
                                <p className="text-gray-600 leading-relaxed">Tailored approaches based on your unique situation and needs</p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center justify-center">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-blue-300 rounded-full mx-1"></div>
                                </div>
                            </div>
                        </div>

                        {/* Proven Results Card */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border border-gray-100 group">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <TrendingUp className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">Proven Results</h3>
                                <p className="text-gray-600 leading-relaxed">Track record of successful outcomes and client satisfaction</p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center justify-center">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-purple-300 rounded-full mx-1"></div>
                                </div>
                            </div>
                        </div>

                        {/* Ongoing Support Card */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border border-gray-100 group">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Headphones className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">Ongoing Support</h3>
                                <p className="text-gray-600 leading-relaxed">Continuous assistance throughout your journey</p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center justify-center">
                                    <div className="w-2 h-2 bg-orange-500 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-orange-400 rounded-full mx-1"></div>
                                    <div className="w-2 h-2 bg-orange-300 rounded-full mx-1"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-32 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                            Ready to Get{' '}
                            <span className="relative">
                                Started?
                                <div className="absolute bottom-2 left-0 w-full h-2 bg-green-500 -z-10 transform -skew-x-12"></div>
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Ready to purchase high-quality leads? Contact us today to browse our available lead inventory and find the perfect leads for your business growth.
                        </p>

                        <div className="mt-8">
                            <button
                                onClick={() => {
                                    const formEl = document.getElementById('service-query-form');
                                    if (formEl) {
                                        const y = formEl.getBoundingClientRect().top + window.scrollY - 100;
                                        window.scrollTo({ top: y, behavior: 'smooth' });
                                    } else {
                                        router.push('/contact');
                                    }
                                }}
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-500 hover:scale-105 active:scale-95 transform"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <Image
                                src="/images/phone.png"
                                alt="Phone"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain mx-auto mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h3>
                            <p className="text-gray-600">+91 8840735265</p>
                            <p className="text-sm text-gray-500">8.30 AM to 07.30 PM EST</p>
                        </div>
                        <div className="text-center">
                            <Image
                                src="/images/email.gif"
                                alt="Email"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain mx-auto mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
                            <p className="text-gray-600">info@growxmarketingservices.com</p>
                            <p className="text-sm text-gray-500">24/7 support available</p>
                        </div>
                        <div className="text-center">
                            <Image
                                src="/images/visitus.png"
                                alt="Location"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain mx-auto mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Visit Us</h3>
                            <p className="text-gray-600">Bhavya Corporate Tower, Vibhuti Khand, Lucknow, Uttar Pradesh, Gomti Nagar, Vibhuti Khand-226010</p>
                        </div>
                    </div>
                </div>
            </section>
            <ROICalculator />
            <Footer />
            <UpArrow />
        </div>
    );
} 