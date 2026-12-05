import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import UpArrow from '../../components/UpArrow';
import ROICalculator from '../../components/ROICalculator';

export const metadata = {
    title: 'ROI Calculator | GrowX Marketing Services',
    description: 'Estimate your monthly lead conversions, revenue, and return on investment across insurance, home services, legal, and digital marketing verticals.',
};

export default function ROICalculatorPage() {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Navbar />
            <main className="flex-1 pt-20">
                <ROICalculator />
            </main>
            <Footer />
            <UpArrow />
        </div>
    );
}
