import React from 'react';

export const metadata = {
    title: 'Privacy Policy & Terms of Service - NexaCore',
    description: 'Privacy Policy and Terms of Service for NexaCore IT Solutions.',
};

export default function LegalPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 bg-slate-50 relative selection:bg-blue-100 selection:text-blue-900">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#f08a30]/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

            <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-[#1e3a8a] tracking-tight italic mb-6">
                        Privacy Policy & Terms
                    </h1>
                    <p className="text-slate-500 font-bold max-w-2xl mx-auto">
                        These terms and conditions outline the rules and regulations for the use of NexaCore IT Solutions' Website and Services.
                    </p>
                </header>

                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 prose prose-slate max-w-none">

                    <h2 className="text-2xl font-black text-[#1e3a8a] mt-0">1. Privacy Policy</h2>
                    <p className="text-slate-600 font-medium">
                        At NexaCore, accessible from nexacoreitsol.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by NexaCore and how we use it.
                    </p>

                    <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">1.1 Information We Collect</h3>
                    <p className="text-slate-600 font-medium">
                        The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
                        If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
                    </p>

                    <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">1.2 How We Use Your Information</h3>
                    <ul className="text-slate-600 font-medium list-disc pl-5">
                        <li>Provide, operate, and maintain our website</li>
                        <li>Improve, personalize, and expand our website</li>
                        <li>Understand and analyze how you use our website</li>
                        <li>Develop new products, services, features, and functionality</li>
                        <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
                    </ul>

                    <hr className="my-12 border-slate-100" />

                    <h2 className="text-2xl font-black text-[#1e3a8a]">2. Terms and Conditions</h2>
                    <p className="text-slate-600 font-medium">
                        By accessing this website we assume you accept these terms and conditions. Do not continue to use NexaCore if you do not agree to take all of the terms and conditions stated on this page.
                    </p>

                    <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">2.1 License</h3>
                    <p className="text-slate-600 font-medium">
                        Unless otherwise stated, NexaCore IT Solutions and/or its licensors own the intellectual property rights for all material on NexaCore. All intellectual property rights are reserved. You may access this from NexaCore for your own personal use subjected to restrictions set in these terms and conditions.
                    </p>

                    <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">2.2 Restrictions</h3>
                    <p className="text-slate-600 font-medium mb-2">You are specifically restricted from all of the following:</p>
                    <ul className="text-slate-600 font-medium list-disc pl-5 mb-8">
                        <li>Publishing any website material in any other media without prior consent</li>
                        <li>Selling, sublicensing and/or otherwise commercializing any website material</li>
                        <li>Publicly performing and/or showing any website material</li>
                        <li>Using this website in any way that is or may be damaging to this website</li>
                        <li>Using this website in any way that impacts user access to this website</li>
                    </ul>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-12">
                        <h4 className="text-lg font-bold text-[#1e3a8a] mb-2">Contact Us</h4>
                        <p className="text-slate-600 font-medium text-sm">
                            If you have any questions about our Privacy Policy or Terms of Service, please contact us at <a href="mailto:info@nexacoreitsol.com" className="text-[#f08a30] hover:underline">info@nexacoreitsol.com</a>.
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}
