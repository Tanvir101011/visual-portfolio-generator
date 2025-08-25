// src/data.js

export const initialFormData = {
    name: '', tagline: '', profilePic: '', linkedin: '', github: '', twitter: '', email: '', about: '', skills: '',
    experience: [ { id: 1, title: '', company: '', duration: '', description: '' } ],
    projects: [ { id: 1, title: '', image: '', description: '', liveUrl: '', repoUrl: '' } ],
    certs: [ { id: 1, name: '', issuer: '' } ]
};

export const stepsConfig = [
    { id: 1, icon: '👤', name: 'Identity' }, { id: 2, icon: '📝', name: 'Story' }, { id: 3, icon: '🏢', name: 'Experience' },
    { id: 4, icon: '💡', name: 'Skills' }, { id: 5, icon: '📁', name: 'Work' }, { id: 6, icon: '📜', name: 'Certs' }
];