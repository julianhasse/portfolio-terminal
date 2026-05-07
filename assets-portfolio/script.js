// Portfolio data
const portfolio = {
    name: "Julian Hasse",
    title: "AI-First UX Designer & UI Developer",
    about: "A seasoned AI-First UX Designer, UI Developer, and digital strategist with over 20 years of experience across Latin America and the United States, specializing in the intersection of design, healthcare, emerging technology, and human-centered innovation. His career spans enterprise healthcare platforms, government digital services, AI-powered product ecosystems, and large-scale user experience transformation initiatives. With deep expertise in UX design, front-end development, design systems, and product strategy, he has helped organizations translate highly technical concepts into intuitive, scalable, and accessible digital experiences.\n\nHe previously served as a Digital Services Specialist with the United States Digital Service at the The White House, contributing to national digital modernization efforts focused on accessibility, public services, and citizen-centered design. Throughout his career, he has developed extensive expertise in healthcare technology and diagnostics, working on clinical workflows, laboratory systems, AI-assisted healthcare platforms, patient experiences, and provider tools. His work bridges complex medical and operational requirements with modern interaction design, helping create more efficient and human-centered healthcare experiences.\n\nAn early adopter and advocate of AI-driven workflows, he is recognized within his organization as a leading voice on artificial intelligence, generative AI, and AI-assisted product development. He actively explores and implements advanced AI tools, autonomous agents, semantic search systems, prompt engineering methodologies, and LLM-powered research workflows, helping teams rethink how products are designed and built in the age of intelligent systems. Blending design, engineering, and strategic thinking, he brings a multidisciplinary perspective focused on creating thoughtful, future-facing experiences where technology feels natural, useful, and deeply human.",
    skills: [
        "AI Agents",
        "Claude Code",
        "Codex",
        "Gemini",
        "Machine Learning",
        "Hermes Agent",
        "Vibe Coding",
        "UI/UX Design",
        "App Development",
        "Product Design",
        "Design Systems",
        "Figma",
        "HTML5 / CSS3",
        "JavaScript",
        "Bootstrap",
        "AI Systems Integration"
    ],
    experience: [
        { period: "2024 - Present", company: "Labcorp",           role: "Lead UI/UX Designer" },
        { period: "2022 - 2024",    company: "The White House",   role: "Digital Services Expert" },
        { period: "2019 - 2022",    company: "Labcorp",           role: "Senior UX Designer" },
        { period: "2018 - 2019",    company: "Verizon",           role: "Senior UX Designer" },
        { period: "2015 - 2018",    company: "Altavoz Publishing", role: "Senior Web Developer" },
        { period: "2012 - 2014",    company: "NC Dept. of HHS",   role: "Web Developer" }
    ],
    projects: [
        {
            name: "IRS Direct File",
            description: "Government digital services project",
            tech: "UX Design, Accessibility, Public Services",
            link: "https://julianhasse.com/case-studies/irs-direct-file.html"
        },
        {
            name: "Labcorp Enhanced Lab Reporting",
            description: "Healthcare diagnostics platform",
            tech: "Healthcare UX, Clinical Workflows, Lab Systems",
            link: "https://julianhasse.com/case-studies/labcorp.html"
        },
        {
            name: "Verizon Mobile Style Guide",
            description: "Enterprise mobile design system",
            tech: "Design Systems, Mobile UX, Component Libraries",
            link: "https://julianhasse.com/case-studies/verizon.html"
        }
    ],
    education: [
        "UNC Chapel Hill",
        "Durham Tech Certificate",
        "Cisco Certificate",
        "LinkedIn Learning",
        "Berklee College",
        "Musicians Institute"
    ],
    contact: {
        email:    "info@julianhasse.com",
        github:   "github.com/julianhasse",
        linkedin: "linkedin.com/in/julianhasse",
        substack: "julianhasse.substack.com",
        cal:      "cal.com/julianhasse"
    }
};

// ASCII Art — full banner (~90 chars wide)
const asciiArt = `
     ██╗██╗   ██╗██╗     ██╗ █████╗ ███╗   ██╗      ██╗  ██╗ █████╗ ███████╗███████╗███████╗
     ██║██║   ██║██║     ██║██╔══██╗████╗  ██║      ██║  ██║██╔══██╗██╔════╝██╔════╝██╔════╝
     ██║██║   ██║██║     ██║███████║██╔██╗ ██║█████╗███████║███████║███████╗███████╗█████╗
██   ██║██║   ██║██║     ██║██╔══██║██║╚██╗██║╚════╝██╔══██║██╔══██║╚════██║╚════██║██╔══╝
╚█████╔╝╚██████╔╝███████╗██║██║  ██║██║ ╚████║      ██║  ██║██║  ██║███████║███████║███████╗
 ╚════╝  ╚═════╝ ╚══════╝╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝      ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝
`;

// Compact banner for narrow viewports — J + H initials
const asciiArtCompact = `
     ██╗  ██╗  ██╗
     ██║  ██║  ██║
     ██║  ███████║
██   ██║  ██╔══██║
╚█████╔╝  ██║  ██║
 ╚════╝   ╚═╝  ╚═╝
`;

const BANNER_BREAKPOINT = 900;

// ─── Constants ────────────────────────────────────────────────────────────────

// All recognized commands — used for tab completion
const ALL_COMMANDS = [
    'help', 'about', 'skills', 'experience', 'projects', 'education',
    'contact', 'resume', 'blog', 'clear', 'date', 'echo', 'banner',
    'h', 'a', 's', 'e', 'exp', 'work', 'p', 'edu', 'c', 'cv', 'b', 'cls', 'd', 'bn'
];


// ─── State ────────────────────────────────────────────────────────────────────

let commandHistory = [];
let historyIndex   = -1;

const header = document.getElementById('terminal-header');
const output = document.getElementById('output');
const input  = document.getElementById('command-input');
const cursor = document.querySelector('.cursor');

// ─── Boot sequence ────────────────────────────────────────────────────────────

window.onload = () => bootSequence();

async function bootSequence() {
    input.disabled = true;

    const lines = [
        { ok: false, text: 'julian-hasse-portfolio · starting...', cls: 'muted' },
        { ok: false, text: '', cls: '' },
        { ok: true,  text: 'profile loaded' },
        { ok: true,  text: 'experience mounted' },
        { ok: true,  text: 'projects registered' },
        { ok: true,  text: 'terminal interface started' },
    ];

    for (const line of lines) {
        await sleep(200);
        if (line.ok) {
            addOutput(`<span class="boot-ok">[  OK  ]</span> <span class="muted">${line.text}</span>`);
        } else {
            addOutput(line.text, line.cls);
        }
    }

    await sleep(600);
    output.innerHTML = '';
    displayWelcome();
    input.disabled = false;
    input.focus();
    updateCursor();
}

// ─── Welcome ──────────────────────────────────────────────────────────────────

function displayWelcome() {
    renderHeader();
}

function renderHeader() {
    header.innerHTML = '';
    addHeader(window.innerWidth >= BANNER_BREAKPOINT ? asciiArt : asciiArtCompact, 'ascii-art');
    addHeader('All Rights Reserved, ®2026', 'success');
    addHeader(portfolio.title, 'muted');
    addHeader("Type 'help' to see available commands.", 'muted');
}

function addHeader(text, className = '') {
    const line = document.createElement('div');
    line.className = `output-line ${className}`;
    line.innerHTML = text;
    header.appendChild(line);
}

// ─── Input handling ───────────────────────────────────────────────────────────

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const command = input.value.trim().toLowerCase();
        if (command) {
            commandHistory.unshift(command);
            historyIndex = -1;
            addOutput(`<span class="prompt">❯</span> ${command}`, 'command');
            processCommand(command);
        } else {
            scrollToBottom();
        }
        input.value = '';
        updateCursor();

    } else if (e.key === 'Tab') {
        e.preventDefault();
        const partial = input.value.toLowerCase();
        if (!partial) return;
        const matches = ALL_COMMANDS.filter(cmd => cmd.startsWith(partial));
        if (matches.length === 1) {
            input.value = matches[0];
            updateCursor();
        } else if (matches.length > 1) {
            addOutput(`<span class="prompt">❯</span> ${input.value}`, 'command');
            addOutput(matches.join('   '), 'muted');
        }

    } else if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        clearTerminal();

    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
            updateCursor();
        }

    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
        } else {
            historyIndex = -1;
            input.value = '';
        }
        updateCursor();
    }
});

input.addEventListener('input', updateCursor);
input.addEventListener('click', updateCursor);

// Cursor tracks the actual rendered offset of the input element within .input-line
function updateCursor() {
    const textWidth = getTextWidth(input.value, window.getComputedStyle(input).font);
    cursor.style.left = `${input.offsetLeft + textWidth}px`;
}

function getTextWidth(text, font) {
    const canvas = document.createElement('canvas');
    const ctx    = canvas.getContext('2d');
    ctx.font = font;
    return ctx.measureText(text).width;
}

// ─── Command router ───────────────────────────────────────────────────────────

function processCommand(cmd) {
    const args    = cmd.split(' ');
    const command = args[0];

    switch (command) {
        case 'help':
        case 'h':          showHelp();          break;
        case 'about':
        case 'a':          showAbout();         break;
        case 'skills':
        case 's':          showSkills();        break;
        case 'experience':
        case 'exp':
        case 'e':
        case 'work':       showExperience();    break;
        case 'projects':
        case 'p':          showProjects();      break;
        case 'education':
        case 'edu':        showEducation();     break;
        case 'contact':
        case 'c':          showContact();       break;
        case 'resume':
        case 'cv':         showResume();        break;
        case 'blog':
        case 'b':          showBlog();          break;
        case 'clear':
        case 'cls':        clearTerminal();     break;
        case 'date':
        case 'd':          addOutput(new Date().toString(), 'success'); break;
        case 'echo':       addOutput(args.slice(1).join(' '), 'success'); break;
        case 'banner':
        case 'bn':         addOutput(asciiArt, 'ascii-art'); break;
        default:
            addOutput(`Command not found: ${command}. Type 'help' for available commands.`, 'error');
    }

    scrollToBottom();
}

// ─── Command handlers ─────────────────────────────────────────────────────────

function showHelp() {
    const commands = [
        { cmd: 'help [h]',        desc: 'Show available commands' },
        { cmd: 'about [a]',       desc: 'Learn more about me' },
        { cmd: 'skills [s]',      desc: 'View my technical skills' },
        { cmd: 'experience [e]',  desc: 'View my work experience' },
        { cmd: 'projects [p]',    desc: 'Browse my projects' },
        { cmd: 'education [edu]', desc: 'View my education' },
        { cmd: 'resume [cv]',     desc: 'Download my CV' },
        { cmd: 'blog [b]',        desc: 'Visit my blog' },
        { cmd: 'contact [c]',     desc: 'Get my contact information' },
        { cmd: 'clear [cls]',     desc: 'Clear the terminal  (Ctrl+L)' },
        { cmd: 'banner [bn]',     desc: 'Display the banner' },
        { cmd: 'date [d]',        desc: 'Display current date' },
        { cmd: 'echo <text>',     desc: 'Print text to terminal' },
    ];

    addOutput('(^_^)? Commands', 'success');
    commands.forEach(({ cmd, desc }) => {
        const padded = cmd.padEnd(22).replace(/</g, '&lt;').replace(/>/g, '&gt;');
        addOutput(`  <span class="help-command">${padded}</span><span class="help-description">${desc}</span>`);
    });
}

function showAbout() {
    const aboutHtml = `<div class="info-section"><h3>${portfolio.name}</h3><p>${portfolio.title}</p><p>${portfolio.about}</p></div>`;
    addOutput(aboutHtml);
}

function showSkills() {
    let html = '<div class="info-section"><h3>Technical Skills</h3><ul>';
    portfolio.skills.forEach(skill => { html += `<li>${skill}</li>`; });
    html += '</ul></div>';
    addOutput(html);
}

function showProjects() {
    let html = '<div class="info-section"><h3>Projects</h3>';
    portfolio.projects.forEach((project, index) => {
        const name = project.link
            ? `<a href="${project.link}" target="_blank" class="link">${project.name}</a>`
            : project.name;
        html += `<div style="margin-bottom:10px"><p><strong>${index + 1}. ${name}</strong> — ${project.description}</p><p class="tech-label">Tech: ${project.tech}</p></div>`;
    });
    html += '</div>';
    addOutput(html);
}

function showExperience() {
    let html = '<div class="info-section"><h3>Work Experience</h3>';
    portfolio.experience.forEach(job => {
        html += `<p><strong>${job.period}</strong> — ${job.company}, ${job.role}</p>`;
    });
    html += '</div>';
    addOutput(html);
}

function showEducation() {
    let html = '<div class="info-section"><h3>Education</h3><ul>';
    portfolio.education.forEach(edu => { html += `<li>${edu}</li>`; });
    html += '</ul></div>';
    addOutput(html);
}

function showContact() {
    const c = portfolio.contact;
    const html = `<div class="info-section"><h3>Contact Information</h3><ul><li>Email: <a href="mailto:${c.email}" class="link">${c.email}</a></li><li>GitHub: <a href="https://${c.github}" target="_blank" class="link">${c.github}</a></li><li>LinkedIn: <a href="https://${c.linkedin}" target="_blank" class="link">${c.linkedin}</a></li><li>Substack: <a href="https://${c.substack}" target="_blank" class="link">${c.substack}</a></li><li>Book a Call: <a href="https://${c.cal}" target="_blank" class="link">${c.cal}</a></li></ul></div>`;
    addOutput(html);
}

function showResume() {
    addOutput('<a href="assets-portfolio/julian_hasse_cv.docx" download class="link">Download CV</a>');
}

function showBlog() {
    const html = `<div class="info-section"><h3>Blog</h3><p>Check out my writing at <a href="https://julianhasse.substack.com/" target="_blank" class="link">julianhasse.substack.com</a></p><p class="muted">Thoughts on design, technology, AI, and the future of digital experiences.</p></div>`;
    addOutput(html);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function clearTerminal() {
    output.innerHTML = '';
}

function addOutput(text, className = '') {
    const line = document.createElement('div');
    line.className = `output-line ${className}`;
    line.innerHTML = text;
    output.appendChild(line);
    scrollToBottom();
}

function scrollToBottom() {
    const inputLine = document.querySelector('.input-line');
    if (inputLine) {
        inputLine.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
}

document.addEventListener('click', () => input.focus());

window.addEventListener('resize', () => {
    renderHeader();
    updateCursor();
    scrollToBottom();
});
