// src/generateHTML.js

export const generatePortfolioHTML = (data) => {
    const skillsHTML = data.skills.split(',').map(s => s.trim()).filter(Boolean).map(skill => `<span class="bg-cyan-400/10 text-cyan-300 text-sm font-medium mr-2 mb-2 px-4 py-2 rounded-full">${skill}</span>`).join('');
    
    const experienceHTML = data.experience.filter(e => e.title).map(exp => `
        <div class="mb-6">
            <h3 class="text-xl font-bold text-white">${exp.title || ''}</h3>
            <p class="text-cyan-400 font-medium">${exp.company || ''}</p>
            <p class="text-gray-500 text-sm mb-2">${exp.duration || ''}</p>
            <p class="text-gray-400">${(exp.description || '').replace(/\n/g, '<br>')}</p>
        </div>`).join('');

    const projectsHTML = data.projects.filter(p => p.title).map(project => `
        <div class="glass-card transform hover:-translate-y-2 transition-transform duration-300 group">
            <img class="w-full h-48 object-cover rounded-t-xl" src="${project.image || 'https://placehold.co/600x400/0D1117/30363D?text=Project'}" alt="${project.title}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/0D1117/30363D?text=Project';">
            <div class="p-6">
                <h3 class="text-xl font-bold text-white mb-2">${project.title}</h3>
                <p class="text-gray-400 text-base mb-4">${project.description}</p>
                <div class="flex space-x-4 mt-auto">
                    ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="text-white bg-cyan-500 hover:bg-cyan-600 font-semibold py-2 px-4 rounded-lg transition-colors duration-200">Live Demo</a>` : ''}
                    ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" class="text-gray-300 bg-gray-700 hover:bg-gray-600 font-semibold py-2 px-4 rounded-lg transition-colors duration-200">GitHub</a>` : ''}
                </div>
            </div>
        </div>`).join('');
    
    const certsHTML = data.certs.filter(c => c.name).map(cert => `
       <div class="glass-card p-4 text-center">
            <h3 class="font-bold text-white">${cert.name}</h3>
            <p class="text-sm text-gray-400">${cert.issuer}</p>
        </div>`).join('');

    const socialLinks = [
        { href: data.linkedin, icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>' },
        { href: data.github, icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>' },
        { href: data.twitter, icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.295 1.616 4.22 3.766 4.66-1.034.283-2.11.22-3.08.08.6 1.88 2.343 3.26 4.4 3.3-1.604 1.25-3.623 1.99-5.814 1.99-.378 0-.75-.022-1.116-.065 2.078 1.338 4.56 2.108 7.23 2.108 8.583 0 13.28-7.115 12.988-13.684.947-.686 1.772-1.54 2.427-2.518z"/></svg>' },
        { href: `mailto:${data.email}`, icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>' }
    ].filter(link => link.href && link.href !== 'mailto:').map(link => `<a href="${link.href}" target="_blank" class="text-gray-400 hover:text-cyan-400 transition-colors duration-300">${link.icon}</a>`).join('');

    return `
        <!DOCTYPE html>
        <html lang="en" class="scroll-smooth">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${data.name}'s Portfolio</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
            <style> 
                body { font-family: 'Inter', sans-serif; background-color: #0D1117; color: #c9d1d9; overflow-x: hidden; }
                .animated-gradient { background: linear-gradient(-45deg, #0d1117, #1f2937, #083344, #111827); background-size: 400% 400%; animation: gradient 15s ease infinite; }
                @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
                .glass-card { background: rgba(22, 29, 40, 0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 1rem; border: 1px solid rgba(255, 255, 255, 0.1); }
                .scroll-anim { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
                .scroll-anim.visible { opacity: 1; transform: translateY(0); }
            </style>
        </head>
        <body class="animated-gradient">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <header class="text-center mb-24">
                    <img class="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-gray-700 shadow-lg" src="${data.profilePic || 'https://placehold.co/200x200/0D1117/c9d1d9?text=Me'}" alt="Profile Picture" onerror="this.onerror=null;this.src='https://placehold.co/200x200/0D1117/c9d1d9?text=Me';">
                    <h1 class="text-5xl md:text-7xl font-extrabold text-white">${data.name || 'Your Name'}</h1>
                    <p class="text-xl md:text-2xl text-cyan-400 mt-3">${data.tagline || 'Your Tagline'}</p>
                    <div class="mt-8 flex justify-center space-x-6">${socialLinks}</div>
                </header>
                
                ${data.about ? `<section id="about" class="mb-24 max-w-3xl mx-auto scroll-anim"><h2 class="text-4xl font-bold text-center mb-8 text-white">My Story</h2><div class="glass-card p-8 md:p-10"><p class="text-lg leading-relaxed text-gray-300">${data.about}</p></div></section>` : ''}
                ${experienceHTML ? `<section id="experience" class="mb-24 max-w-3xl mx-auto scroll-anim"><h2 class="text-4xl font-bold text-center mb-8 text-white">Experience</h2><div class="glass-card p-8 md:p-10">${experienceHTML}</div></section>` : ''}
                ${skillsHTML ? `<section id="skills" class="mb-24 max-w-4xl mx-auto scroll-anim"><h2 class="text-4xl font-bold text-center mb-8 text-white">My Arsenal</h2><div class="glass-card p-8 md:p-10 flex flex-wrap justify-center">${skillsHTML}</div></section>` : ''}
                ${projectsHTML ? `<section id="projects" class="scroll-anim mb-24"><h2 class="text-4xl font-bold text-center mb-12 text-white">Featured Work</h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">${projectsHTML}</div></section>` : ''}
                ${certsHTML ? `<section id="certs" class="scroll-anim"><h2 class="text-4xl font-bold text-center mb-12 text-white">Certifications</h2><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">${certsHTML}</div></section>` : ''}
                
                <footer class="text-center mt-24 text-gray-500"><p>Generated with the Visual Portfolio Generator</p></footer>
            </div>
            <script>
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
                }, { threshold: 0.1 });
                document.querySelectorAll('.scroll-anim').forEach(el => observer.observe(el));
            </script>
        </body>
        </html>
    `;
};