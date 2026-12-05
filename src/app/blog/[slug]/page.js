import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import UpArrow from '../../../components/UpArrow';
import { caseStudies } from '../../../data/caseStudies';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';

export function generateStaticParams() {
    return caseStudies.map((study) => ({
        slug: study.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const study = caseStudies.find((item) => item.slug === slug);

    if (!study) {
        return {
            title: 'Case Study Not Found | GrowX Marketing Services',
        };
    }

    return {
        title: `${study.title} | GrowX Marketing Services`,
        description: study.excerpt,
        openGraph: {
            title: study.title,
            description: study.excerpt,
            images: [{ url: study.image }],
        },
    };
}

export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    const study = caseStudies.find((item) => item.slug === slug);

    if (!study) {
        notFound();
    }

    const paragraphs = study.content.split('\n\n');

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar />

            {/* Header */}
            <section className="pt-28 pb-12 bg-gradient-to-br from-green-50 to-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Case Studies
                    </Link>

                    <div className="mb-4">
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            {study.category}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                        {study.title}
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                        {study.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            {study.author}
                        </div>
                        <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {study.date}
                        </div>
                        <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            {study.readTime}
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero Image & Stats */}
            <section className="py-8 bg-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden shadow-xl mb-10">
                        <Image
                            src={study.image}
                            alt={study.title}
                            fill
                            sizes="(max-width: 896px) 100vw, 896px"
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                        {study.stats.map((stat, idx) => (
                            <div key={idx} className="bg-green-50 border border-green-100 rounded-xl p-6 text-center">
                                <div className="text-3xl font-bold text-green-600 mb-1">{stat.value}</div>
                                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Article Content */}
                    <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                        {paragraphs.map((block, index) => {
                            const lines = block.split('\n');
                            const hasBullets = lines.some((line) => line.trim().startsWith('•'));

                            if (hasBullets) {
                                const heading = !lines[0].trim().startsWith('•') ? lines[0] : null;
                                const bullets = lines.filter((line) => line.trim().startsWith('•'));
                                return (
                                    <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                        {heading && (
                                            <h2 className="text-xl font-bold text-gray-900 mb-4">{heading}</h2>
                                        )}
                                        <ul className="space-y-2">
                                            {bullets.map((bullet, bIdx) => (
                                                <li key={bIdx} className="flex items-start">
                                                    <span className="text-green-500 font-bold mr-3">•</span>
                                                    <span>{bullet.replace(/^•\s*/, '')}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            }

                            return <p key={index}>{block}</p>;
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 mt-12 bg-gradient-to-r from-green-600 to-green-700">
                <div className="container mx-auto px-6 text-center max-w-3xl">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to Achieve Similar Results?
                    </h2>
                    <p className="text-green-100 text-lg mb-8">
                        Let&apos;s discuss how GrowX Marketing Services can build a high-converting campaign for your business.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
                        >
                            Get Started Today
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                        <Link
                            href="/blog"
                            className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
                        >
                            View More Case Studies
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
            <UpArrow />
        </div>
    );
}
