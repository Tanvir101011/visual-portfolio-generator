// src/components.jsx

import React from 'react';
import { stepsConfig } from './data.js';

export const Input = ({ name, value, onChange, placeholder, type = 'text' }) => (
    <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} className="w-full px-4 py-2 text-white placeholder-gray-500 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-200" />
);

export const Textarea = ({ name, value, onChange, placeholder, rows = 3 }) => (
    <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} rows={rows} className="w-full px-4 py-2 text-white placeholder-gray-500 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-200" />
);

export const Button = ({ onClick, children, className = '', disabled = false }) => (
    <button type="button" onClick={onClick} disabled={disabled} className={`px-6 py-2 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 transform hover:scale-105 ${className}`}>
        {children}
    </button>
);

export const Stepper = ({ currentStep }) => (
    <div className="mb-8 flex items-center justify-around border-b border-gray-700 pb-4">
        <div className="flex items-center space-x-2 sm:space-x-4">
            {stepsConfig.map((step, index) => {
                const stepIndex = index + 1;
                const isActive = currentStep === stepIndex;
                const isCompleted = currentStep > stepIndex;
                const classes = `flex items-center justify-center w-10 h-10 rounded-full text-lg transition-all duration-300 ${isActive ? 'bg-cyan-500 text-white scale-110' : isCompleted ? 'bg-green-500 text-white' : 'bg-gray-700 text-gray-400'}`;
                return (
                    <div key={step.id} className="flex flex-col items-center space-y-2">
                        <div className={classes}>{isCompleted ? '✔' : step.icon}</div>
                        <span className={`text-xs font-medium ${isActive ? 'text-cyan-400' : 'text-gray-500'}`}>{step.name}</span>
                    </div>
                );
            })}
        </div>
    </div>
);

export const ExperienceFormSection = ({ items, setItems }) => {
    const handleItemChange = (id, fieldName, value) => {
        setItems(items.map(item => item.id === id ? { ...item, [fieldName]: value } : item));
    };

    const addItem = () => {
        const newId = (items.length > 0 ? Math.max(...items.map(i => i.id)) : 0) + 1;
        setItems([...items, { id: newId, title: '', company: '', duration: '', description: '' }]);
    };

    const removeItem = (id) => setItems(items.filter(item => item.id !== id));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-white">Experience</h2>
            <div className="space-y-6">
                {items.map(item => (
                    <div key={item.id} className="p-4 border border-gray-700 rounded-lg bg-gray-800 relative space-y-2">
                        <button type="button" onClick={() => removeItem(item.id)} className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-2xl">&times;</button>
                        <Input name="title" value={item.title} onChange={e => handleItemChange(item.id, 'title', e.target.value)} placeholder="Job Title" />
                        <Input name="company" value={item.company} onChange={e => handleItemChange(item.id, 'company', e.target.value)} placeholder="Company" />
                        <Input name="duration" value={item.duration} onChange={e => handleItemChange(item.id, 'duration', e.target.value)} placeholder="e.g., Jan 2022 - Present" />
                        <Textarea name="description" value={item.description} onChange={e => handleItemChange(item.id, 'description', e.target.value)} placeholder="Key responsibilities..." />
                    </div>
                ))}
            </div>
            <Button onClick={addItem} className="bg-cyan-500 hover:bg-cyan-600 text-white mt-6 w-full">Add Experience</Button>
        </div>
    );
};

export const ProjectsFormSection = ({ items, setItems }) => {
    const handleItemChange = (id, fieldName, value) => {
        setItems(items.map(item => item.id === id ? { ...item, [fieldName]: value } : item));
    };

    const addItem = () => {
        const newId = (items.length > 0 ? Math.max(...items.map(i => i.id)) : 0) + 1;
        setItems([...items, { id: newId, title: '', image: '', description: '', liveUrl: '', repoUrl: '' }]);
    };

    const removeItem = (id) => setItems(items.filter(item => item.id !== id));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-white">Your Work</h2>
            <div className="space-y-6">
                {items.map(item => (
                    <div key={item.id} className="p-4 border border-gray-700 rounded-lg bg-gray-800 relative space-y-2">
                        <button type="button" onClick={() => removeItem(item.id)} className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-2xl">&times;</button>
                        <Input name="title" value={item.title} onChange={e => handleItemChange(item.id, 'title', e.target.value)} placeholder="Project Title" />
                        <Input name="image" value={item.image} onChange={e => handleItemChange(item.id, 'image', e.target.value)} placeholder="Image URL" />
                        <Textarea name="description" value={item.description} onChange={e => handleItemChange(item.id, 'description', e.target.value)} placeholder="Description..." />
                        <div className="flex gap-4">
                            <Input name="liveUrl" value={item.liveUrl} onChange={e => handleItemChange(item.id, 'liveUrl', e.target.value)} placeholder="Live URL" />
                            <Input name="repoUrl" value={item.repoUrl} onChange={e => handleItemChange(item.id, 'repoUrl', e.target.value)} placeholder="Repo URL" />
                        </div>
                    </div>
                ))}
            </div>
            <Button onClick={addItem} className="bg-cyan-500 hover:bg-cyan-600 text-white mt-6 w-full">Add Project</Button>
        </div>
    );
};

export const CertsFormSection = ({ items, setItems }) => {
    const handleItemChange = (id, fieldName, value) => {
        setItems(items.map(item => item.id === id ? { ...item, [fieldName]: value } : item));
    };

    const addItem = () => {
        const newId = (items.length > 0 ? Math.max(...items.map(i => i.id)) : 0) + 1;
        setItems([...items, { id: newId, name: '', issuer: '' }]);
    };

    const removeItem = (id) => setItems(items.filter(item => item.id !== id));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-white">Certifications</h2>
            <div className="space-y-6">
                {items.map(item => (
                    <div key={item.id} className="p-4 border border-gray-700 rounded-lg bg-gray-800 relative space-y-2">
                        <button type="button" onClick={() => removeItem(item.id)} className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-2xl">&times;</button>
                        <Input name="name" value={item.name} onChange={e => handleItemChange(item.id, 'name', e.target.value)} placeholder="Certification Name" />
                        <Input name="issuer" value={item.issuer} onChange={e => handleItemChange(item.id, 'issuer', e.target.value)} placeholder="Issuing Organization" />
                    </div>
                ))}
            </div>
            <Button onClick={addItem} className="bg-cyan-500 hover:bg-cyan-600 text-white mt-6 w-full">Add Certification</Button>
        </div>
    );
};