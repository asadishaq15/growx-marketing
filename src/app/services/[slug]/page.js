import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import UpArrow from '../../../components/UpArrow';
import ServicesForm from '../../../components/ServicesForm';
import { services, allServicesForForm } from '../../../data/services';
import { ArrowLeft, CheckCircle, Star, ArrowRight } from 'lucide-react';

export function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);

    if (!service) {
        return {
            title: 'Service Not Found | GrowX Marketing Services',
        };
    }

    return {
        title: `${service.title} Lead Generation | GrowX Marketing Services`,
        description: service.overview || service.description,
        openGraph: {
            title: `${service.title} | GrowX Marketing Services`,
            description: service.overview || service.description,
            images: [{ url: service.image }],
        },
    };
}

export default async function ServiceLandingPage({ params }) {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-16 bg-gradient-to-br from-green-50 to-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <Link
                        href="/services"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        All Services
                    </Link>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                                Dedicated Vertical
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                                {service.title}
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                {service.overview || service.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                {service.metrics?.map((metric, idx) => (
                                    <div key={idx} className="bg-white border border-green-100 rounded-xl p-4 text-center shadow-sm">
                                        <div className="text-xl sm:text-2xl font-bold text-green-600">{metric.value}</div>
                                        <div className="text-xs text-gray-600 mt-1">{metric.label}</div>
                                    </div>
                                ))}
                            </div>

                            <a
                                href="#vertical-quote-form"
                                className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-lg font-semibold transition-colors"
                            >
                                Request {service.title} Leads
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </a>
                        </div>

                        <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features, Benefits & Conversion Form */}
            <section id="vertical-quote-form" className="scroll-mt-24 py-20 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                                    What&apos;s Included
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 text-sm font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                                    Key Benefits
                                </h2>
                                <div className="space-y-3">
                                    {service.benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                                            <Star className="w-5 h-5 text-green-600 flex-shrink-0" />
                                            <span className="text-gray-800 font-medium">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <ServicesForm
                                services={allServicesForForm}
                                selectedService={service.title}
                                title={`Get ${service.title} Leads`}
                                description="Fill out the form below and our team will reach out within 24 hours with volume, pricing, and targeting options."
                                submitButtonText="Get Quality Leads"
                                successTitle="Inquiry Received!"
                                successMessage={`We've received your inquiry for ${service.title} and will contact you shortly.`}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <UpArrow />
        </div>
    );
}
