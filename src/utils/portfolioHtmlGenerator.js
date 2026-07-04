export function generatePortfolioHTML(resumeData) {
  const { personal, skills, projects, experience, education, certifications } = resumeData;

  const name = personal.fullName || 'Developer';
  const role = personal.title || 'Software Engineer';
  const summary = personal.summary || '';
  const email = personal.email || '';
  const phone = personal.phone || '';
  const location = personal.location || '';
  const linkedin = personal.linkedin || '';
  const github = personal.github || '';
  const website = personal.website || '';

  const socialLinks = [
    { href: github, icon: 'github', label: 'GitHub' },
    { href: linkedin, icon: 'linkedin', label: 'LinkedIn' },
    { href: website, icon: 'globe', label: 'Website' },
    { href: email ? `mailto:${email}` : '', icon: 'mail', label: 'Email' },
  ].filter(s => s.href);

  // Social Links HTML for Hero
  const socialLinksHTML = socialLinks.map(s => {
    let iconHTML = `<i data-lucide="${s.icon}" class="w-5 h-5"></i>`;
    if (s.icon === 'github') {
      iconHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github w-5 h-5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>`;
    } else if (s.icon === 'linkedin') {
      iconHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;
    }
    return `
    <a href="${s.href}" target="_blank" rel="noopener noreferrer"
      class="border border-white/10 rounded-full p-3 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
      aria-label="${s.label}">
      ${iconHTML}
    </a>
  `}).join('\n          ');

  // Stats for About Section
  const stats = [
    { label: 'Projects', value: `${projects?.length || 0}+` },
    { label: 'Skills', value: `${(skills?.technical?.length || 0) + (skills?.tools?.length || 0) + (skills?.soft?.length || 0)}+` },
    { label: 'Experience', value: `${experience?.length || 0}+` },
    { label: 'Certifications', value: `${certifications?.length || 0}` },
  ];

  const statsHTML = stats.map(stat => `
    <div class="border border-indigo-500/20 rounded-2xl p-6"
      style="background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))">
      <p class="text-4xl font-bold text-white mb-1">${stat.value}</p>
      <p class="text-gray-400 text-sm">${stat.label}</p>
    </div>
  `).join('\n          ');

  // Info Details for About Section
  const info = [
    { label: 'Location', value: location || 'Not specified' },
    { label: 'Email', value: email || 'Not specified' },
    { label: 'Experience', value: `${experience?.length || 0}+ roles` },
    { label: 'Status', value: 'Available' },
  ];

  const infoHTML = info.map(item => `
    <div class="bg-white/5 border border-white/10 rounded-xl p-4">
      <p class="text-gray-500 text-xs uppercase tracking-wide mb-1">${item.label}</p>
      <p class="text-white text-sm font-medium truncate">${item.value}</p>
    </div>
  `).join('\n              ');

  // Skills helpers
  const technicalSkillsHTML = (skills.technical || []).map(skill => `
    <span class="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full px-3 py-1 text-sm font-medium">
      ${skill}
    </span>
  `).join('\n              ');

  const toolsSkillsHTML = (skills.tools || []).map(tool => `
    <span class="bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full px-3 py-1 text-sm font-medium">
      ${tool}
    </span>
  `).join('\n              ');

  const softSkillsHTML = (skills.soft || []).map(skill => `
    <span class="bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full px-3 py-1 text-sm font-medium">
      ${skill}
    </span>
  `).join('\n              ');

  // Languages Parse & Render
  const langLevels = { 'Native': 100, 'Fluent': 90, 'Advanced': 80, 'Intermediate': 60, 'Basic': 40 };
  const parseLang = (lang) => {
    const parts = lang.split('–').map(s => s.trim());
    if (parts.length < 2) return { name: lang, level: 'Fluent', pct: 70 };
    return { name: parts[0], level: parts[1], pct: langLevels[parts[1]] || 70 };
  };

  const languagesHTML = (skills.languages || []).map((lang, i) => {
    const { name, level, pct } = parseLang(lang);
    return `
      <div>
        <div class="flex justify-between text-sm mb-1.5">
          <span class="text-white font-medium">${name}</span>
          <span class="text-gray-400">${level}</span>
        </div>
        <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div class="h-full rounded-full"
            style="width: ${pct}%; background: linear-gradient(90deg, #818cf8, #a78bfa)"></div>
        </div>
      </div>
    `;
  }).join('\n              ');

  // Projects Render
  const projectGradients = [
    ['rgba(99,102,241,0.2)', 'rgba(139,92,246,0.05)'],
    ['rgba(20,184,166,0.2)', 'rgba(6,182,212,0.05)'],
    ['rgba(168,85,247,0.2)', 'rgba(236,72,153,0.05)'],
    ['rgba(245,158,11,0.2)', 'rgba(249,115,22,0.05)'],
  ];

  const projectsHTML = (projects || []).map((proj, idx) => {
    const [c1, c2] = projectGradients[idx % projectGradients.length];
    
    const highlightsHTML = (proj.highlights || []).slice(0, 2).map(h => `
      <p class="text-sm text-gray-300">
        <span class="text-indigo-400 mr-2">→</span>${h}
      </p>
    `).join('\n                    ');

    const stackTagsHTML = (proj.techStack || []).map(tech => `
      <span class="text-xs font-mono text-gray-500 bg-white/5 rounded-md px-2 py-1 border border-white/10">
        ${tech}
      </span>
    `).join('\n                    ');

    const externalLinksHTML = [
      proj.liveUrl && `
        <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer"
          class="border border-white/10 rounded-full p-2 text-gray-400 hover:text-white hover:border-white/30 transition-all">
          <i data-lucide="external-link" class="w-4 h-4"></i>
        </a>`,
      proj.repoUrl && `
        <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer"
          class="border border-white/10 rounded-full p-2 text-gray-400 hover:text-white hover:border-white/30 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
        </a>`
    ].filter(Boolean).join('\n                    ');

    return `
          <div data-aos="fade-up" data-aos-delay="${100 + (idx * 50)}"
            class="relative overflow-hidden border border-white/10 rounded-3xl p-8 hover:scale-[1.01] transition-transform duration-300"
            style="background: linear-gradient(135deg, ${c1}, ${c2}); min-height: 280px;">
            
            ${idx === 0 ? `
            <div class="absolute top-4 left-4 text-white text-xs font-semibold rounded-full px-3 py-1"
              style="background: linear-gradient(90deg, #6366f1, #8b5cf6)">
              Featured
            </div>` : ''}

            <!-- Top row -->
            <div class="flex justify-between items-start mb-6">
              <span class="text-gray-600 text-xs font-mono">${String(idx + 1).padStart(2, '0')}</span>
              <div class="flex gap-2">
                ${externalLinksHTML}
              </div>
            </div>

            <!-- Content -->
            <h3 class="text-white font-bold text-2xl mt-2 mb-3">${proj.name}</h3>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">
              ${proj.description || ''}
            </p>

            <!-- Highlights -->
            ${highlightsHTML ? `
            <div class="mb-4 space-y-1">
              ${highlightsHTML}
            </div>` : ''}

            <!-- Tech stack -->
            <div class="flex flex-wrap gap-2 mt-auto">
              ${stackTagsHTML}
            </div>
          </div>
    `;
  }).join('\n          ');

  // Experience timeline render
  const formatDate = (d) => {
    if (!d) return '';
    const [y, m] = d.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return m ? `${months[parseInt(m,10)-1]} ${y}` : y;
  };

  const experienceHTML = (experience || []).map((exp, idx) => {
    const isLeft = idx % 2 === 0;
    
    const bulletsHTML = (exp.bullets || []).map(b => `
                    <li class="text-gray-500 text-sm flex items-start gap-2">
                      <span class="text-indigo-400 mt-0.5">·</span>
                      <span>${b}</span>
                    </li>
    `).join('\n                  ');

    return `
            <div data-aos="fade-up" class="relative flex flex-col md:flex-row items-start ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8">
              <!-- Timeline dot -->
              <div class="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-indigo-500 pulse-ring"
                style="transform: translate(-50%, 6px)"></div>

              <!-- Spacer for centering -->
              <div class="hidden md:block w-1/2"></div>

              <!-- Card -->
              <div class="ml-10 md:ml-0 w-full md:w-1/2">
                <div class="inline-flex text-indigo-400 text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3">
                  ${formatDate(exp.startDate)} — ${exp.current ? 'Present' : formatDate(exp.endDate)}
                </div>
                <div class="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 class="text-white font-bold text-xl">${exp.role}</h3>
                  <p class="text-indigo-400 font-medium text-sm mt-1">${exp.company}</p>
                  ${exp.description ? `<p class="text-gray-400 text-sm leading-relaxed mt-3">${exp.description}</p>` : ''}
                  ${bulletsHTML ? `
                  <ul class="mt-3 space-y-1.5">
                    ${bulletsHTML}
                  </ul>` : ''}
                </div>
              </div>
            </div>
    `;
  }).join('\n          ');

  // Education cards render
  const educationHTML = (education || []).map((edu, i) => `
          <div data-aos="fade-up" data-aos-delay="${100 + (i * 50)}"
            class="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 class="text-white font-semibold text-lg">${edu.institution}</h3>
            <p class="text-indigo-400 text-sm mt-1">${edu.degree} — ${edu.field}</p>
            <p class="text-gray-500 text-xs mt-1">${edu.startYear} — ${edu.endYear}</p>
            ${edu.gpa ? `
            <span class="inline-block mt-2 text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full px-2.5 py-0.5">
              GPA: ${edu.gpa}
            </span>` : ''}
          </div>
  `).join('\n          ');

  // Contact Info Sidebar links
  const contactLinksHTML = [
    email && `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400">
              <i data-lucide="mail" class="w-4 h-4"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wider">Email</p>
              <a href="mailto:${email}" class="text-sm text-white hover:text-indigo-400 transition-colors">${email}</a>
            </div>
          </div>`,
    phone && `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400">
              <i data-lucide="phone" class="w-4 h-4"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
              <span class="text-sm text-white">${phone}</span>
            </div>
          </div>`,
    location && `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400">
              <i data-lucide="map-pin" class="w-4 h-4"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wider">Location</p>
              <span class="text-sm text-white">${location}</span>
            </div>
          </div>`
  ].filter(Boolean).join('\n          ');

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} | Portfolio</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Outfit & Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <!-- AOS (Animate On Scroll) CSS -->
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

  <style>
    body {
      font-family: 'Outfit', 'Inter', sans-serif;
    }
    
    /* Global styling for Lucide Icons */
    .lucide {
      stroke: currentColor;
      stroke-width: 2;
      fill: none;
      display: inline-block;
      vertical-align: middle;
    }

    /* Timeline pulse ring animation */
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: translate(-50%, 6px) scale(1); }
      50% { opacity: .5; transform: translate(-50%, 6px) scale(1.3); }
    }
    .pulse-ring {
      animation: pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    /* Scroll bounce animation */
    @keyframes bounceSlow {
      0%, 100% { transform: translate(-50%, 0); }
      50% { transform: translate(-50%, 8px); }
    }
    .animate-bounce-slow {
      animation: bounceSlow 2s infinite;
    }
  </style>
</head>
<body class="bg-[#0a0a0f] text-gray-300 min-h-screen selection:bg-indigo-500 selection:text-white overflow-x-hidden">

  <!-- ─── NAVIGATION BAR ────────────────────────────────────── -->
  <nav class="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a10]/80 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
      <a href="#hero" class="flex items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
          <defs>
            <linearGradient id="pNavGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop stop-color="#4F46E5" />
              <stop offset="1" stop-color="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#pNavGrad)" />
          <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="white"
            font-family="system-ui" font-weight="700" font-size="18">${name.charAt(0)}</text>
        </svg>
        <span class="text-sm font-bold text-white tracking-wider">Portfolio</span>
      </a>
      
      <div class="hidden md:flex items-center gap-6">
        <a href="#about" class="text-sm font-medium text-gray-400 hover:text-white transition-colors">About</a>
        <a href="#skills" class="text-sm font-medium text-gray-400 hover:text-white transition-colors">Skills</a>
        <a href="#projects" class="text-sm font-medium text-gray-400 hover:text-white transition-colors">Projects</a>
        <a href="#experience" class="text-sm font-medium text-gray-400 hover:text-white transition-colors">Experience</a>
        <a href="#contact" class="text-sm font-medium text-gray-400 hover:text-white transition-colors">Contact</a>
      </div>

      <a href="#contact" class="bg-indigo-600 rounded-lg px-4 py-2 text-white text-sm font-medium hover:bg-indigo-500 transition-all">
        Hire Me <i data-lucide="arrow-right" class="w-3.5 h-3.5 inline ml-1"></i>
      </a>
    </div>
  </nav>

  <!-- ─── HERO SECTION ──────────────────────────────────────── -->
  <section id="hero" class="relative min-h-screen flex flex-col items-center justify-center px-6"
    style="background: radial-gradient(ellipse 80% 80% at 50% -20%, rgba(120,119,198,0.3), transparent), radial-gradient(ellipse 60% 50% at 80% 60%, rgba(139,92,246,0.15), transparent), #0a0a0f;">
    <div class="text-center max-w-4xl pt-16">
      <!-- Badge -->
      <div data-aos="fade-up" data-aos-delay="100"
        class="inline-flex items-center gap-2 border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium rounded-full px-3 py-1 mb-8">
        ✦ Available for work
      </div>

      <!-- Greeting -->
      <p data-aos="fade-up" data-aos-delay="150" class="text-lg font-medium text-gray-400 mb-3">Hi, I'm</p>

      <!-- Name -->
      <h1 data-aos="fade-up" data-aos-delay="200" class="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
        ${name}
      </h1>

      <!-- Title with gradient -->
      <p data-aos="fade-up" data-aos-delay="250"
        class="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6"
        style="background: linear-gradient(135deg, #818cf8, #a78bfa, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
        ${role}
      </p>

      <!-- Summary -->
      <p data-aos="fade-up" data-aos-delay="300" class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
        ${summary.substring(0, 160)}${summary.length > 160 ? '...' : ''}
      </p>

      <!-- Social links -->
      <div data-aos="fade-up" data-aos-delay="350" class="flex items-center justify-center gap-3 mb-8">
        ${socialLinksHTML}
      </div>

      <!-- CTA Buttons -->
      <div data-aos="fade-up" data-aos-delay="400" class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#projects"
          class="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-6 py-3 font-semibold text-sm transition-all hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5">
          View My Work
        </a>
        <a href="#contact"
          class="border border-white/20 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white/5 transition-all">
          Contact Me
        </a>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
      <p class="text-gray-500 text-xs mb-2">Scroll to explore</p>
      <i data-lucide="chevron-down" class="w-4 h-4 text-gray-500 mx-auto animate-bounce-slow"></i>
    </div>
  </section>

  <!-- ─── ABOUT SECTION ─────────────────────────────────────── -->
  <section id="about" class="py-32 px-6" style="background: #0d0d14">
    <div class="max-w-6xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">ABOUT ME</p>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <!-- Left Column -->
        <div>
          <h2 data-aos="fade-up" data-aos-delay="50" class="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Crafting digital experiences that matter
          </h2>
          <p data-aos="fade-up" data-aos-delay="100" class="text-gray-400 text-base leading-relaxed mt-6">
            ${summary}
          </p>
          
          <div data-aos="fade-up" data-aos-delay="150" class="grid grid-cols-2 gap-3 mt-8">
            ${infoHTML}
          </div>
        </div>
        
        <!-- Right Column - Stats Grid -->
        <div data-aos="fade-up" data-aos-delay="100" class="grid grid-cols-2 gap-4">
          ${statsHTML}
        </div>
      </div>
    </div>
  </section>

  <!-- ─── SKILLS SECTION ────────────────────────────────────── -->
  <section id="skills" class="py-32 px-6" style="background: #0a0a0f">
    <div class="max-w-6xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">SKILLS & EXPERTISE</p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Technical Stack -->
        <div data-aos="fade-up" data-aos-delay="50"
          class="md:col-span-2 border border-indigo-500/20 rounded-3xl p-8"
          style="background: linear-gradient(135deg, rgba(49,46,129,0.4), rgba(49,46,129,0.1));">
          <h3 class="text-white font-semibold text-xl mb-5">Technical Stack</h3>
          <div class="flex flex-wrap gap-2">
            ${technicalSkillsHTML || '<span class="text-gray-500">None added</span>'}
          </div>
        </div>

        <!-- Tools & Platforms -->
        <div data-aos="fade-up" data-aos-delay="100"
          class="border border-violet-500/20 rounded-3xl p-8"
          style="background: linear-gradient(135deg, rgba(109,40,217,0.4), rgba(109,40,217,0.1));">
          <h3 class="text-white font-semibold text-xl mb-5">Tools & Platforms</h3>
          <div class="flex flex-wrap gap-2">
            ${toolsSkillsHTML || '<span class="text-gray-500">None added</span>'}
          </div>
        </div>

        <!-- Soft Skills -->
        <div data-aos="fade-up" data-aos-delay="150"
          class="border border-purple-500/20 rounded-3xl p-8"
          style="background: linear-gradient(135deg, rgba(147,51,234,0.4), rgba(147,51,234,0.1));">
          <h3 class="text-white font-semibold text-xl mb-5">Soft Skills</h3>
          <div class="flex flex-wrap gap-2">
            ${softSkillsHTML || '<span class="text-gray-500">None added</span>'}
          </div>
        </div>

        <!-- Languages -->
        <div data-aos="fade-up" data-aos-delay="200"
          class="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 class="text-white font-semibold text-xl mb-5">Languages</h3>
          <div class="space-y-4">
            ${languagesHTML || '<span class="text-gray-500">None added</span>'}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── PROJECTS SECTION ──────────────────────────────────── -->
  <section id="projects" class="py-32 px-6" style="background: #0d0d14">
    <div class="max-w-6xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">SELECTED WORK</p>
      <h2 data-aos="fade-up" class="text-3xl font-bold text-white mt-2 mb-10">Projects I'm proud of</h2>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        ${projectsHTML || '<p class="text-gray-500">No projects added yet.</p>'}
      </div>
    </div>
  </section>

  <!-- ─── EXPERIENCE SECTION ────────────────────────────────── -->
  <section id="experience" class="py-32 px-6" style="background: #0a0a0f">
    <div class="max-w-4xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">EXPERIENCE</p>
      
      <div class="relative mt-12">
        <!-- Vertical timeline line -->
        <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-indigo-500/30" style="transform: translateX(-50%)"></div>
        
        <div class="space-y-16">
          ${experienceHTML || '<p class="text-gray-500">No experience milestones added yet.</p>'}
        </div>
      </div>
    </div>
  </section>

  <!-- ─── EDUCATION SECTION ─────────────────────────────────── -->
  <section id="education" class="py-24 px-6" style="background: #0d0d14">
    <div class="max-w-6xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">EDUCATION</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        ${educationHTML || '<p class="text-gray-500">No education credentials added yet.</p>'}
      </div>
    </div>
  </section>

  <!-- ─── CONTACT SECTION ───────────────────────────────────── -->
  <section id="contact" class="py-32 px-6" style="background: #0a0a0f">
    <div class="max-w-6xl mx-auto">
      <p class="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4" data-aos="fade-up">CONTACT ME</p>
      <h2 data-aos="fade-up" class="text-3xl font-bold text-white mt-2 mb-12">Get in touch</h2>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <!-- Sidebar Contact Info -->
        <div data-aos="fade-up" data-aos-delay="50" class="space-y-6">
          <h3 class="text-xl font-bold text-white">Let's build something amazing together</h3>
          <p class="text-gray-400 text-sm leading-relaxed">
            Have an exciting opportunity, a project query, or just want to connect? Hit the contact details or drop me a line!
          </p>
          <div class="space-y-4 pt-6 border-t border-white/5">
            ${contactLinksHTML}
          </div>
        </div>

        <!-- Form -->
        <div data-aos="fade-up" data-aos-delay="100" class="lg:col-span-2">
          <form class="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-4" onsubmit="event.preventDefault(); alert('Message sent successfully!');">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" required class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-full" />
              <input type="email" placeholder="Your Email" required class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-full" />
            </div>
            <input type="text" placeholder="Subject" class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-full" />
            <textarea placeholder="Your message..." rows="5" required class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-full resize-none"></textarea>
            <button type="submit" class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-4 text-white text-sm font-semibold rounded-xl hover:opacity-95 transition-opacity flex items-center justify-center gap-2">
              <i data-lucide="send" class="w-4 h-4"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── FOOTER ────────────────────────────────────────────── -->
  <footer class="py-8 text-center text-xs text-gray-600 border-t border-white/5 bg-[#08080c]">
    <p>&copy; <span id="year"></span> ${name}. Generated by ResumeAI.</p>
  </footer>

  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- AOS (Animate On Scroll) CDN -->
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script>
    // Initialize Lucide SVGs
    lucide.createIcons();
    // Initialize Scroll Animations
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quad',
    });
    // Set Year
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>
`;
}
