'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import UpArrow from '../../components/UpArrow';
import { caseStudies } from '../../data/caseStudies';
import { CheckCircle, Star, Users, Target, TrendingUp, Shield, Phone, Mail, MessageSquare, ArrowRight, Zap, BarChart3, Clock, Award, PhoneCall, Megaphone, UserCheck, Wifi, Calendar, User, Eye, ThumbsUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BlogPage() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Case Study', 'Success Story', 'Legal Services', 'Sales Optimization', 'Marketing Automation'];

    const filteredCaseStudies = selectedCategory === 'All'
        ? caseStudies
        : caseStudies.filter((post) => post.category === selectedCategory);

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-36 md:pt-32 pb-20 bg-gradient-to-br from-green-50/30 via-white to-green-100/40 animate-fade-in">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 animate-slide-up">
                            Case Studies &{' '}
                            <span className="relative">
                                Success Stories
                                <div className="absolute bottom-2 left-0 w-full h-2 bg-green-500 -z-10 transform -skew-x-12"></div>
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            Discover how our clients have achieved remarkable results through our lead generation and marketing services. Real stories, real results.
                        </p>
                        <div className="flex justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
                            <button
                                onClick={() => {
                                    const articlesSection = document.getElementById('articles-section');
                                    if (articlesSection) {
                                        articlesSection.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }
                                }}
                                className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-500 hover:bg-green-800 hover:scale-105 hover:shadow-lg active:scale-95 transform flex items-center gap-2"
                            >
                                Read Case Studies
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Case Study */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Case Study</h2>
                        <p className="text-xl text-gray-600">Our most successful campaign that demonstrates the power of strategic lead generation</p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl overflow-hidden shadow-2xl">
                            <div className="grid lg:grid-cols-2 gap-0">
                                <div className="p-12 text-white">
                                    <div className="mb-6">
                                        <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                            Featured
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-bold mb-4">ACA Enrollment Campaign Success</h3>
                                    <p className="text-green-100 text-lg mb-6">
                                        How we helped a healthcare provider generate 500+ qualified leads and achieve 300% ROI during the ACA open enrollment period.
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
                                        <div className="text-center">
                                            <div className="text-3xl font-bold">500+</div>
                                            <div className="text-green-200 text-sm">Leads Generated</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl font-bold">300%</div>
                                            <div className="text-green-200 text-sm">ROI</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl font-bold">85%</div>
                                            <div className="text-green-200 text-sm">Qualification Rate</div>
                                        </div>
                                    </div>

                                </div>
                                <div className="bg-green-800 p-12 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Award className="w-12 h-12 text-white" />
                                        </div>
                                        <h4 className="text-2xl font-bold mb-2">Success Story</h4>
                                        <p className="text-green-200">Real results from real clients</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Posts Grid */}
            <section id="articles-section" className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Case Studies & Insights</h2>
                        <p className="text-xl text-gray-600 mb-8">Learn from our most successful campaigns and discover strategies that work</p>
                        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                                        selectedCategory === category
                                            ? 'bg-green-600 text-white'
                                            : 'bg-white text-gray-700 border border-gray-200 hover:border-green-300 hover:text-green-600'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {filteredCaseStudies.map((post) => (
                            <Link
                                key={post.id}
                                href={`/blog/${post.slug}`}
                                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 flex flex-col"
                            >
                                <div className="relative w-full h-48 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center text-sm text-gray-500 mb-3">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {post.date}
                                        <span className="mx-2">•</span>
                                        <Clock className="w-4 h-4 mr-2" />
                                        {post.readTime}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors">
                                        {post.title}
                                    </h3>

                                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <User className="w-4 h-4 mr-2" />
                                            {post.author}
                                        </div>
                                        <span className="inline-flex items-center text-sm font-semibold text-green-600 group-hover:translate-x-1 transition-transform">
                                            Read More
                                            <ArrowRight className="w-4 h-4 ml-1" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-green-600 to-green-700">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Create Your Success Story?
                    </h2>
                    <p className="text-green-100 mb-8 max-w-2xl mx-auto text-lg">
                        Join hundreds of successful businesses who have transformed their lead generation and achieved remarkable results with our services.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => router.push('/contact')}
                            className="bg-white text-green-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-500 hover:bg-gray-100 hover:scale-105 active:scale-95 transform"
                        >
                            Get Started Today
                        </button>
                        <button
                            onClick={() => router.push('/products')}
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-500 hover:scale-105 active:scale-95 transform"
                        >
                            View Our Services
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
            <UpArrow />
        </div>
    );
}
