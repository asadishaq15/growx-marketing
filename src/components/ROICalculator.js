'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calculator, TrendingUp, Users, DollarSign, ArrowRight } from 'lucide-react';

const VERTICAL_BENCHMARKS = [
    { name: 'ACA (Affordable Care Act)', avgCpl: 28, defaultCloseRate: 18, avgDealValue: 420 },
    { name: 'Final Expense Insurance', avgCpl: 35, defaultCloseRate: 15, avgDealValue: 650 },
    { name: 'Auto Insurance', avgCpl: 25, defaultCloseRate: 16, avgDealValue: 480 },
    { name: 'Home Insurance', avgCpl: 38, defaultCloseRate: 15, avgDealValue: 720 },
    { name: 'Home Services (Plumbing, etc.)', avgCpl: 45, defaultCloseRate: 28, avgDealValue: 550 },
    { name: 'MVA (Motor Vehicle Insurance)', avgCpl: 65, defaultCloseRate: 12, avgDealValue: 1850 },
    { name: 'SSDI (Social Security Disability)', avgCpl: 55, defaultCloseRate: 14, avgDealValue: 1600 },
    { name: 'Ticket to Work', avgCpl: 32, defaultCloseRate: 22, avgDealValue: 520 },
    { name: 'Pest Control', avgCpl: 34, defaultCloseRate: 30, avgDealValue: 460 },
    { name: 'Debt Settlement', avgCpl: 48, defaultCloseRate: 14, avgDealValue: 1200 },
    { name: 'Pay Per Call', avgCpl: 40, defaultCloseRate: 24, avgDealValue: 580 },
    { name: 'Education Services', avgCpl: 26, defaultCloseRate: 16, avgDealValue: 500 },
    { name: 'Digital Marketing (SEO, Meta Ads, Google Ads)', avgCpl: 30, defaultCloseRate: 20, avgDealValue: 950 }
];

export default function ROICalculator() {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [monthlyLeads, setMonthlyLeads] = useState(250);
    const [closeRate, setCloseRate] = useState(VERTICAL_BENCHMARKS[0].defaultCloseRate);

    const vertical = VERTICAL_BENCHMARKS[selectedIdx];

    const handleVerticalChange = (idx) => {
        setSelectedIdx(idx);
        setCloseRate(VERTICAL_BENCHMARKS[idx].defaultCloseRate);
    };

    const estimatedSpend = monthlyLeads * vertical.avgCpl;
    const estimatedConversions = Math.round((monthlyLeads * closeRate) / 100);
    const estimatedRevenue = estimatedConversions * vertical.avgDealValue;
    const estimatedRoi = estimatedSpend > 0
        ? Math.round(((estimatedRevenue - estimatedSpend) / estimatedSpend) * 100)
        : 0;

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
                        <Calculator className="w-4 h-4" />
                        Interactive ROI Estimator
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Calculate Your Expected Lead ROI
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Select your vertical and target monthly lead volume to estimate conversions, revenue, and return on investment.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-10">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        {/* Controls */}
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="roi-vertical" className="block text-sm font-semibold text-gray-800 mb-2">
                                    Select Vertical
                                </label>
                                <select
                                    id="roi-vertical"
                                    value={selectedIdx}
                                    onChange={(e) => handleVerticalChange(Number(e.target.value))}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
                                >
                                    {VERTICAL_BENCHMARKS.map((v, idx) => (
                                        <option key={v.name} value={idx}>
                                            {v.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label htmlFor="roi-leads" className="text-sm font-semibold text-gray-800">
                                        Target Monthly Leads
                                    </label>
                                    <span className="text-base font-bold text-green-600">
                                        {monthlyLeads.toLocaleString()} leads/mo
                                    </span>
                                </div>
                                <input
                                    id="roi-leads"
                                    type="range"
                                    min={50}
                                    max={2000}
                                    step={50}
                                    value={monthlyLeads}
                                    onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                                    className="w-full accent-green-600 cursor-pointer"
                                />
                                <div className="flex justify-between text-xs text-gray-400 mt-1">
                                    <span>50</span>
                                    <span>1,000</span>
                                    <span>2,000</span>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label htmlFor="roi-close-rate" className="text-sm font-semibold text-gray-800">
                                        Estimated Close Rate
                                    </label>
                                    <span className="text-base font-bold text-green-600">
                                        {closeRate}%
                                    </span>
                                </div>
                                <input
                                    id="roi-close-rate"
                                    type="range"
                                    min={5}
                                    max={50}
                                    step={1}
                                    value={closeRate}
                                    onChange={(e) => setCloseRate(Number(e.target.value))}
                                    className="w-full accent-green-600 cursor-pointer"
                                />
                                <div className="flex justify-between text-xs text-gray-400 mt-1">
                                    <span>5%</span>
                                    <span>25%</span>
                                    <span>50%</span>
                                </div>
                            </div>
                        </div>

                        {/* Results */}
                        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white rounded-xl p-4 border border-green-100">
                                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                                        <Users className="w-4 h-4 text-green-600" />
                                        Est. Closed Deals
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                                        {estimatedConversions.toLocaleString()}
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-4 border border-green-100">
                                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                                        <TrendingUp className="w-4 h-4 text-green-600" />
                                        Estimated ROI
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-bold text-green-600">
                                        {estimatedRoi > 0 ? `+${estimatedRoi}%` : `${estimatedRoi}%`}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl p-5 border border-green-100 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                                        <DollarSign className="w-4 h-4 text-green-600" />
                                        Projected Monthly Revenue
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900">
                                        ${estimatedRevenue.toLocaleString()}
                                    </div>
                                </div>
                                <div className="text-right text-xs text-gray-500">
                                    <div>Est. Spend</div>
                                    <div className="font-semibold text-gray-800">${estimatedSpend.toLocaleString()}/mo</div>
                                </div>
                            </div>

                            <Link
                                href="/get-started#get-started-form"
                                className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 px-6 rounded-xl font-semibold inline-flex items-center justify-center transition-colors"
                            >
                                Launch This Campaign
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
