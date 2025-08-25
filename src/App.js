// src/App.jsx

import React, { useState, useMemo } from 'react';

// Import data, components, and functions from other files
import { initialFormData, stepsConfig } from './data.js';
import { generatePortfolioHTML } from './generateHTML.js';
import {
    Input, Textarea, Button, Stepper,
    ExperienceFormSection, ProjectsFormSection, CertsFormSection
} from './components.jsx';


export default function App() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState(initialFormData);
    const [message, setMessage] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const portfolioHtml = useMemo(() => generatePortfolioHTML(formData), [formData]);

    const copyHtml = () => {
        const textArea = document.createElement("textarea");
        textArea.value = portfolioHtml;
        textArea.style.position = "fixed";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            setMessage('HTML copied to clipboard!');
            setTimeout(() => setMessage(''), 2000);
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
            setMessage('Failed to copy HTML.');
            setTimeout(() => setMessage(''), 2000);
        }
        document.body.removeChild(textArea);
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: return (
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-white">Your Identity</h2>
                    <div className="space-y-4">
                        <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" />
                        <Input name="tagline" value={formData.tagline} onChange={handleInputChange} placeholder="Tagline / Job Title" />
                        <Input name="profilePic" value={formData.profilePic} onChange={handleInputChange} placeholder="Profile Picture URL" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mt-6 mb-2">Social Presence</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input name="linkedin" value={formData.linkedin} onChange={handleInputChange} placeholder="LinkedIn URL" />
                        <Input name="github" value={formData.github} onChange={handleInputChange} placeholder="GitHub URL" />
                        <Input name="twitter" value={formData.twitter} onChange={handleInputChange} placeholder="Twitter / X URL" />
                        <Input name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address" type="email" />
                    </div>
                </div>
            );
            case 2: return (
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-white">Your Story</h2>
                    <Textarea name="about" value={formData.about} onChange={handleInputChange} placeholder="Tell a compelling story..." rows={10} />
                </div>
            );
            case 3: return <ExperienceFormSection items={formData.experience} setItems={items => setFormData({ ...formData, experience: items })} />;
            case 4: return (
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-white">Your Arsenal</h2>
                    <Input name="skills" value={formData.skills} onChange={handleInputChange} placeholder="e.g., TypeScript, React, Next.js (comma-separated)" />
                </div>
            );
            case 5: return <ProjectsFormSection items={formData.projects} setItems={items => setFormData({ ...formData, projects: items })} />;
            case 6: return <CertsFormSection items={formData.certs} setItems={items => setFormData({ ...formData, certs: items })} />;
            default: return null;
        }
    };

    return (
        <div className="bg-black text-gray-200">
            <div className="flex flex-col lg:flex-row h-screen">
                {/* Left Side: Form/Controls */}
                <div className="w-full lg:w-2/5 bg-gray-900 p-6 sm:p-8 overflow-y-auto">
                    <div className="max-w-xl mx-auto">
                        <header className="mb-8">
                            <h1 className="text-3xl font-extrabold text-white">Visual Portfolio Generator</h1>
                            <p className="text-gray-400 mt-2">Craft a stunning portfolio with React.</p>
                        </header>
                        <Stepper currentStep={currentStep} />
                        <div className="step-content transition-all duration-300">
                            {renderStepContent()}
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-700 flex justify-between items-center">
                            <Button onClick={() => setCurrentStep(s => Math.max(1, s - 1))} disabled={currentStep === 1} className="bg-gray-700 hover:bg-gray-600 text-gray-200">Previous</Button>
                            {currentStep < stepsConfig.length && (
                                <Button onClick={() => setCurrentStep(s => Math.min(stepsConfig.length, s + 1))} className="bg-cyan-500 hover:bg-cyan-600 text-white">Next</Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side: Preview */}
                <div className="w-full lg:w-3/5 bg-gray-800 p-4 flex flex-col">
                    <div className="flex-shrink-0 mb-4 flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-white">Live Preview</h2>
                        <Button onClick={copyHtml} className="bg-gray-700 hover:bg-gray-600 text-gray-200 text-sm">Copy HTML</Button>
                    </div>
                    <div className="flex-grow bg-gray-900 rounded-lg shadow-inner overflow-hidden">
                        <iframe srcDoc={portfolioHtml} className="w-full h-full border-0" title="Portfolio Preview" />
                    </div>
                    {message && (
                        <div className="fixed bottom-5 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg transition-opacity duration-300">
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}