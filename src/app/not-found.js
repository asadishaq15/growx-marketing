import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center px-6 py-32">
                <div className="text-center max-w-xl">
                    <span className="inline-block bg-green-50 text-green-600 font-semibold text-sm px-4 py-1.5 rounded-full border border-green-200 mb-6">
                        404 — Page Not Found
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        We couldn&apos;t find that page
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        The page you&apos;re looking for may have moved or no longer exists. Explore our services or get in touch with our team.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/"
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Link>
                        <Link
                            href="/services"
                            className="border border-gray-300 hover:border-green-600 text-gray-800 hover:text-green-600 px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
                        >
                            Explore Services
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
