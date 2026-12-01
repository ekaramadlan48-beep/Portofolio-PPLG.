/* =========================================================
   MUHAMMAD EKA RAMADLAN // FUTURISTIC TECH PORTFOLIO SCRIPT
   ========================================================= */

// 1. BILINGUAL TRANSLATION DICTIONARY (ID & EN)
const translations = {
    id: {
        nav_home: "Profil",
        nav_about: "Tentang Saya",
        nav_projects: "Proyek",
        nav_achievements: "Prestasi",
        nav_contact: "Kontak",
        hero_badge: "TERSEDIA UNTUK PROYEK & KOLABORASI INOVATIF",
        hero_greeting: "HALO DUNIA, SAYA",
        hero_desc: "Membangun arsitektur digital generasi berikutnya dengan menggabungkan rekayasa perangkat lunak modern, kecerdasan buatan (AI), dan desain antarmuka futuristik yang responsif.",
        hero_cta_projects: "Eksplorasi Proyek",
        hero_cta_contact: "Hubungi Saya",
        stat_projects: "Proyek Selesai",
        stat_awards: "Penghargaan Tech",
        stat_exp: "Pengalaman",
        about_title: 'Tentang <span class="text-cyan-400">Saya</span>',
        about_subtitle: "Pelajar X RPL 4 • Coding & Desain Grafis",
        about_p1: "Saya adalah anak sekolah yang sekarang berada di kelas X RPL 4. Saya suka mengcoding meskipun masih menggunakan AI, tapi saya selalu berusaha memahami apa itu coding biar tidak terlalu ketergantungan kepada AI. Selain saya suka coding, saya juga suka Desain Grafis dan ikut ekstra Desain Grafis biar saya bisa mendalami tentang Desain Grafis.",
        about_p2: "Hobi saya adalah berlari dan gym di rumah. Saya suka berlari karena cita-cita saya dulu adalah tentara, dan sekarang jadi suka lari pagi maupun sore.",
        skills_title: "Keahlian & Teknologi Inti",
        tools_subtitle: "Ekosistem & Perangkat Pengembangan:",
        projects_title: "Proyek",
        projects_subtitle: "Tiga kategori utama proyek web saya yang berfokus pada HTML, CSS, dan JS.",
        proj1_title: "HTML",
        proj1_desc: "Kumpulan proyek struktur halaman web semantik, formulir interaktif, dan tata letak dasar menggunakan HTML5.",
        proj2_title: "CSS",
        proj2_desc: "Eksplorasi styling modern, efek glassmorphism, animasi keyframes, serta desain responsif memakai CSS3.",
        proj3_title: "JS",
        proj3_desc: "Proyek logika interaktif, manipulasi DOM, kalkulator, dan fitur dinamis yang dibangun dengan JavaScript.",
        btn_detail: "Detail &amp; Demo",
        ach_title: 'Prestasi & <span class="text-purple-400">Sertifikasi</span>',
        ach_subtitle: "Pencapaian kompetisi teknologi, hackathon nasional, dan sertifikasi profesional terverifikasi.",
        cert_verified: "TERVERIFIKASI",
        cert_zoom_hint: "Klik untuk Perbesar Sertifikat",
        ach1_title: "SERTIFIKAT HTML",
        ach1_desc: "Meraih peringkat pertama dengan menciptakan sistem deteksi dini keamanan siber berbasis kecerdasan buatan real-time.",
        ach2_title: "SERTIFIKST CSS",
        ach2_desc: "Sertifikasi global dalam merancang infrastruktur cloud yang skalabel, aman, dan hemat biaya dengan ketersediaan tinggi.",
        ach3_title: "PIAGAM PRAMUKA KECAMATAN SAAT SD",
        ach3_desc: "Penghargaan atas inovasi desain pengalaman pengguna (UX) dan optimasi performa web interaktif tingkat Asia Tenggara.",
        ach4_title: "SERTIFIKAT PRAMUKA SAAT SMP",
        ach4_desc: "Berkontribusi pada lebih dari 30+ repositori open-source JavaScript dan pustaka komponen modern dengan ribuan bintang GitHub.",
        contact_title: 'Kontak & <span class="text-cyan-400">Media Sosial</span>',
        contact_subtitle: "Siap memulai proyek futuristik bersama? Kirim pesan langsung atau terhubung melalui jaringan sosial saya.",
        connect_heading: "Saluran Komunikasi Langsung",
        connect_desc: "Klik tombol salin untuk menyalin alamat email secara instan, atau kunjungi profil media sosial resmi saya di bawah ini.",
        btn_copy: "Salin",
        social_label: "Jaringan Sosial & Kode:",
        form_name_label: "Nama Lengkap",
        form_email_label: "Alamat Email",
        form_subject_label: "Subjek Proyek / Kolaborasi",
        form_msg_label: "Pesan Anda",
        form_submit: "Kirim Transmisi Pesan",
        footer_rights: "Dirancang & Dikembangkan dengan Teknologi Web Modern.",
        back_to_top: "Kembali ke Atas",
        modal_features_label: "FITUR UTAMA SISTEM:",
        modal_live_btn: "Buka Live Preview",
        modal_close_btn: "Tutup"
    },
    en: {
        nav_home: "Profile",
        nav_about: "About Me",
        nav_projects: "Projects",
        nav_achievements: "Achievements",
        nav_contact: "Contact",
        hero_badge: "AVAILABLE FOR INNOVATIVE PROJECTS & COLLABORATION",
        hero_greeting: "HELLO WORLD, I AM",
        hero_desc: "Building next-generation digital architectures by merging modern software engineering, artificial intelligence (AI), and responsive futuristic interfaces.",
        hero_cta_projects: "Explore Projects",
        hero_cta_contact: "Contact Me",
        stat_projects: "Completed Projects",
        stat_awards: "Tech Awards",
        stat_exp: "Experience",
        about_title: 'About <span class="text-cyan-400">Me</span>',
        about_subtitle: "Grade 10 RPL 4 Student • Coding & Graphic Design",
        about_p1: "I am a student currently in Grade 10 RPL 4. I enjoy coding even though I still use AI, and I always try to understand what coding really is so I do not become overly dependent on AI. Aside from coding, I also like Graphic Design and join the Graphic Design extracurricular to dive deeper into it.",
        about_p2: "My hobbies are running and working out at home. I love running because my childhood dream was to be a soldier, and now I enjoy running in both the morning and afternoon.",
        skills_title: "Core Skills & Technologies",
        tools_subtitle: "Development Ecosystem & Tools:",
        projects_title: "Projects",
        projects_subtitle: "Three main categories of my web projects focused on HTML, CSS, and JS.",
        proj1_title: "HTML",
        proj1_desc: "A collection of semantic web page structures, interactive forms, and foundational layouts built with HTML5.",
        proj2_title: "CSS",
        proj2_desc: "Exploration of modern styling, glassmorphism effects, keyframe animations, and responsive design using CSS3.",
        proj3_title: "JS",
        proj3_desc: "Interactive logic projects, DOM manipulation, calculators, and dynamic features built with JavaScript.",
        btn_detail: "Details &amp; Demo",
        ach_title: 'Achievements & <span class="text-purple-400">Certifications</span>',
        ach_subtitle: "Milestones from national tech competitions, hackathons, and verified professional certifications.",
        cert_verified: "VERIFIED",
        cert_zoom_hint: "Click to Enlarge Certificate",
        ach1_title: "SERTIFIKAT HTML",
        ach1_desc: "Awarded first place for creating a real-time AI-driven cybersecurity early detection system.",
        ach2_title: "SERTIFIKST CSS",
        ach2_desc: "Global certification in designing scalable, secure, and cost-optimized cloud infrastructures with high availability.",
        ach3_title: "PIAGAM PRAMUKA KECAMATAN SAAT SD",
        ach3_desc: "Recognized for user experience (UX) design innovation and interactive web performance optimization across Southeast Asia.",
        ach4_title: "SERTIFIKAT PRAMUKA SAAT SMP",
        ach4_desc: "Contributed to over 30+ open-source JavaScript repositories and modern component libraries with thousands of GitHub stars.",
        contact_title: 'Contact & <span class="text-cyan-400">Social Media</span>',
        contact_subtitle: "Ready to launch a futuristic project together? Send a direct message or connect via my social networks.",
        connect_heading: "Direct Communication Channels",
        connect_desc: "Click the copy button to instantly copy my email address, or visit my official social media profiles below.",
        btn_copy: "Copy",
        social_label: "Social & Code Networks:",
        form_name_label: "Full Name",
        form_email_label: "Email Address",
        form_subject_label: "Project / Collaboration Subject",
        form_msg_label: "Your Message",
        form_submit: "Send Message Transmission",
        footer_rights: "Designed & Developed with Modern Web Technologies.",
        back_to_top: "Back to Top",
        modal_features_label: "CORE SYSTEM FEATURES:",
        modal_live_btn: "Open Live Preview",
        modal_close_btn: "Close"
    }
};

// Typing Roles Dictionary
const typingRoles = {
    id: [
        "Pelajar X RPL 4",
        "Web Developer & Graphic Designer",
        "HTML, CSS & JavaScript Enthusiast",
        "Future Tech Creator"
    ],
    en: [
        "Grade 10 RPL 4 Student",
        "Web Developer & Graphic Designer",
        "HTML, CSS & JavaScript Enthusiast",
        "Future Tech Creator"
    ]
};

// Detailed Modal Data (HTML, CSS & JS Core Boxes)
const projectDetailsData = [
    {
        category: "HTML5 // STRUCTURE & SEMANTICS",
        title: { id: "HTML", en: "HTML" },
        desc: {
            id: "Berisi latihan dan proyek penyusunan struktur halaman web menggunakan elemen semantik HTML5, tabel, formulir input, dan struktur dokumen yang rapi.",
            en: "Contains exercises and projects for structuring web pages using semantic HTML5 elements, tables, input forms, and clean document layout."
        },
        features: {
            id: ["Struktur tag semantik HTML5 yang rapi", "Formulir input & validasi dasar", "Fondasi halaman yang mudah dipadukan dengan CSS & JS"],
            en: ["Clean HTML5 semantic tag structure", "Input forms & basic validation", "Solid page foundation ready for CSS & JS"]
        }
    },
    {
        category: "CSS3 // STYLING & ANIMATION",
        title: { id: "CSS", en: "CSS" },
        desc: {
            id: "Berisi eksplorasi tampilan visual menggunakan CSS3 seperti Flexbox, Grid, efek glassmorphism, gradasi warna, serta animasi transisi dan keyframes.",
            en: "Contains visual styling explorations using CSS3 such as Flexbox, Grid, glassmorphism effects, color gradients, and transitions or keyframe animations."
        },
        features: {
            id: ["Tata letak responsif dengan Flexbox & Grid", "Efek glassmorphism, bayangan & gradasi neon", "Animasi transisi dan keyframes halus"],
            en: ["Responsive layouts with Flexbox & Grid", "Glassmorphism, shadows & neon gradients", "Smooth transition and keyframe animations"]
        }
    },
    {
        category: "JAVASCRIPT // INTERACTIVITY & LOGIC",
        title: { id: "JS", en: "JS" },
        desc: {
            id: "Berisi proyek interaktif berbasis JavaScript untuk mengatur logika aplikasi, manipulasi DOM, event listener, dan pembaruan konten secara langsung.",
            en: "Contains JavaScript-powered interactive projects to handle application logic, DOM manipulation, event listeners, and live content updates."
        },
        features: {
            id: ["Manipulasi DOM & event interaktif pengguna", "Logika perhitungan, kondisi & perulangan", "Pembaruan tampilan dinamis tanpa muat ulang halaman"],
            en: ["DOM manipulation & interactive user events", "Calculation logic, conditionals & loops", "Dynamic UI updates without page reloads"]
        }
    }
];

let currentLang = 'id';
let currentTheme = 'dark';

// Switch active language and update DOM text elements
function setLanguage(lang) {
    try {
        currentLang = lang;
        document.documentElement.lang = lang;

        const langLabel = document.getElementById('lang-label');
        const langAlt = document.getElementById('lang-alt');
        if (langLabel && langAlt) {
            if (lang === 'id') {
                langLabel.textContent = 'ID';
                langLabel.className = 'tracking-wider text-cyan-400 font-bold';
                langAlt.textContent = 'EN';
                langAlt.className = 'text-slate-400';
            } else {
                langLabel.textContent = 'EN';
                langLabel.className = 'tracking-wider text-cyan-400 font-bold';
                langAlt.textContent = 'ID';
                langAlt.className = 'text-slate-400';
            }
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        const nameInput = document.getElementById('sender-name');
        const subjectInput = document.getElementById('sender-subject');
        const msgInput = document.getElementById('sender-message');

        if (lang === 'en') {
            if (nameInput) nameInput.placeholder = "John Doe";
            if (subjectInput) subjectInput.placeholder = "Web Development / Design Collaboration";
            if (msgInput) msgInput.placeholder = "Tell me about your digital project or idea...";
        } else {
            if (nameInput) nameInput.placeholder = "Budi Santoso";
            if (subjectInput) subjectInput.placeholder = "Pengembangan Web / Desain Grafis";
            if (msgInput) msgInput.placeholder = "Ceritakan detail ide atau kebutuhan digital Anda...";
        }
    } catch (error) {
        console.error('Language switch error:', error);
    }
}

const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'id' ? 'en' : 'id';
        setLanguage(nextLang);
        showToast(nextLang === 'id' ? 'Bahasa diubah ke Bahasa Indonesia' : 'Language switched to English', 'info');
    });
}

// 1B. DARK / LIGHT THEME ENGINE
function applyTheme(theme, notify = false) {
    try {
        currentTheme = theme === 'light' ? 'light' : 'dark';
        const isLight = currentTheme === 'light';

        document.body.classList.toggle('light-theme', isLight);
        document.documentElement.setAttribute('data-theme', currentTheme);

        const themeIcon = document.getElementById('theme-icon');
        const themeLabel = document.getElementById('theme-label');

        if (themeIcon) {
            themeIcon.classList.remove('fa-moon', 'fa-sun');
            themeIcon.classList.add(isLight ? 'fa-sun' : 'fa-moon');
        }

        if (themeLabel) {
            themeLabel.textContent = isLight ? 'LIGHT' : 'DARK';
        }

        try {
            localStorage.setItem('eka_portfolio_theme', currentTheme);
        } catch (_) {}

        initParticles();

        if (notify) {
            const msg = currentLang === 'id'
                ? (isLight ? 'Tema Terang aktif' : 'Tema Gelap aktif')
                : (isLight ? 'Light Theme enabled' : 'Dark Theme enabled');
            showToast(msg, 'info');
        }
    } catch (error) {
        console.error('Theme switch error:', error);
    }
}

const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
    });
}

// 2. TYPING EFFECT ENGINE
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function typeLoop() {
    if (!typingEl) return;
    const currentList = typingRoles[currentLang] || typingRoles.id;
    const fullText = currentList[roleIndex % currentList.length];

    if (isDeleting) {
        typingEl.textContent = fullText.substring(0, Math.max(0, charIndex - 1));
        charIndex--;
    } else {
        typingEl.textContent = fullText.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 85;

    if (!isDeleting && charIndex === fullText.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex++;
        speed = 350;
    }

    setTimeout(typeLoop, speed);
}

// 3. INTERACTIVE NEURAL PARTICLE NETWORK CANVAS
const canvas = document.getElementById('neural-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
}

class Particle {
    constructor() {
        this.x = Math.random() * (canvas ? canvas.width : 800);
        this.y = Math.random() * (canvas ? canvas.height : 600);
        this.size = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        if (currentTheme === 'light') {
            this.color = Math.random() > 0.5 ? '#0284c7' : '#7c3aed';
        } else {
            this.color = Math.random() > 0.5 ? '#00f3ff' : '#8b5cf6';
        }
    }

    update() {
        if (!canvas) return;
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
                this.x -= dx * 0.015;
                this.y -= dy * 0.015;
            }
        }
    }

    draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function initParticles() {
    if (!canvas) return;
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 85);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateCanvas() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
                ctx.beginPath();
                if (currentTheme === 'light') {
                    ctx.strokeStyle = `rgba(2, 132, 199, ${0.16 * (1 - dist / 130)})`;
                } else {
                    ctx.strokeStyle = `rgba(0, 243, 255, ${0.18 * (1 - dist / 130)})`;
                }
                ctx.lineWidth = 0.8;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateCanvas);
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }
});

window.addEventListener('resize', resizeCanvas);

// 4. 3D TILT EFFECT ON PROJECT CARDS
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});

// 5. PROJECT MODAL CONTROLS
function openProjectModal(index) {
    const data = projectDetailsData[index];
    const modal = document.getElementById('project-modal');
    if (!data || !modal) return;

    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-title').textContent = data.title[currentLang];
    document.getElementById('modal-desc').textContent = data.desc[currentLang];

    const featuresList = document.getElementById('modal-features');
    featuresList.innerHTML = '';
    data.features[currentLang].forEach(feat => {
        const li = document.createElement('li');
        li.textContent = feat;
        featuresList.appendChild(li);
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

const projectModalEl = document.getElementById('project-modal');
if (projectModalEl) {
    projectModalEl.addEventListener('click', (e) => {
        if (e.target.id === 'project-modal') closeProjectModal();
    });
}

// 5B. CERTIFICATE LIGHTBOX MODAL CONTROLS
const certificateData = [
    {
        badge: "2025 // NATIONAL HACKATHON",
        title: {
            id: "SERTIFIKAT HTML",
            en: "SERTIFIKAT HTML"
        },
        issuer: {
            id: "Diterbitkan oleh Kementerian Digital & AI Indonesia • ID Kredensial: AI-2025-001",
            en: "Issued by Indonesia Digital & AI Ministry • Credential ID: AI-2025-001"
        }
    },
    {
        badge: "2025 // CLOUD ARCHITECTURE",
        title: {
            id: "SERTIFIKST CSS",
            en: "SERTIFIKST CSS"
        },
        issuer: {
            id: "Diterbitkan oleh Amazon Web Services (AWS) • ID Kredensial: AWS-SAA-8842",
            en: "Issued by Amazon Web Services (AWS) • Credential ID: AWS-SAA-8842"
        }
    },
    {
        badge: "2024 // DESIGN AWARD",
        title: {
            id: "PIAGAM PRAMUKA KECAMATAN SAAT SD",
            en: "PIAGAM PRAMUKA KECAMATAN SAAT SD"
        },
        issuer: {
            id: "Diterbitkan oleh Southeast Asia UI/UX Summit • ID Kredensial: UX-SEA-2024",
            en: "Issued by Southeast Asia UI/UX Summit • Credential ID: UX-SEA-2024"
        }
    },
    {
        badge: "2023 - 2026 // OPEN SOURCE",
        title: {
            id: "SERTIFIKAT PRAMUKA SAAT SMP",
            en: "SERTIFIKAT PRAMUKA SAAT SMP"
        },
        issuer: {
            id: "Diterbitkan oleh GitHub Open Source Community • ID Kredensial: OSS-GH-904",
            en: "Issued by GitHub Open Source Community • Credential ID: OSS-GH-904"
        }
    }
];

function openCertModal(index) {
    const cert = certificateData[index];
    const imgEl = document.getElementById(`cert-img-${index}`);
    const modal = document.getElementById('cert-modal');
    if (!cert || !imgEl || !modal) return;

    document.getElementById('cert-modal-badge').textContent = cert.badge;
    document.getElementById('cert-modal-image').src = imgEl.src;
    document.getElementById('cert-modal-title').textContent = cert.title[currentLang];
    document.getElementById('cert-modal-issuer').textContent = cert.issuer[currentLang];

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCertModal() {
    const modal = document.getElementById('cert-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

const certModalEl = document.getElementById('cert-modal');
if (certModalEl) {
    certModalEl.addEventListener('click', (e) => {
        if (e.target.id === 'cert-modal') closeCertModal();
    });
}

// 6. COPY EMAIL & CONTACT FORM SUBMISSION
function copyEmail() {
    try {
        const emailEl = document.getElementById('email-text');
        if (!emailEl) return;
        const emailText = emailEl.textContent;

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(emailText).catch(() => {});
        } else {
            const tempInput = document.createElement('textarea');
            tempInput.value = emailText;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
        }

        showToast(currentLang === 'id' ? 'Alamat email berhasil disalin!' : 'Email address copied to clipboard!', 'success');
    } catch (error) {
        console.error('Copy failed:', error);
    }
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('sender-name');
        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) return;

        showToast(
            currentLang === 'id'
                ? `Terima kasih ${name}! Transmisi pesan Anda telah diterima.`
                : `Thank you ${name}! Your message transmission has been received.`,
            'success'
        );
        e.target.reset();
    });
}

// 7. CUSTOM TOAST NOTIFICATION
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const borderColor = type === 'success' ? 'border-emerald-400/60 text-emerald-300' : 'border-cyan-400/60 text-cyan-300';
    const icon = type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-info text-cyan-400';

    toast.className = `pointer-events-auto glass-panel border ${borderColor} px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-mono transform translate-y-4 opacity-0 transition-all duration-300`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-base"></i><span>${message}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

// 8. NAVBAR SCROLL SPY & MOBILE MENU
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');

if (mobileMenuBtn && mobileMenu && mobileMenuIcon) {
    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            mobileMenuIcon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.classList.replace('fa-xmark', 'fa-bars');
        }
    });
}

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu && mobileMenuIcon) {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.classList.replace('fa-xmark', 'fa-bars');
        }
    });
});

window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 30) {
            navbar.classList.add('bg-[#060913]/85', 'backdrop-blur-lg', 'border-cyan-500/20', 'shadow-lg');
        } else {
            navbar.classList.remove('bg-[#060913]/85', 'backdrop-blur-lg', 'border-cyan-500/20', 'shadow-lg');
        }
    }

    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 140;

    sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('text-cyan-400', 'bg-cyan-400/10');
                link.classList.add('text-slate-300');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('text-cyan-400', 'bg-cyan-400/10');
                    link.classList.remove('text-slate-300');
                }
            });
        }
    });
});

// 9. SCROLL REVEAL OBSERVER
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Initialize Application on Load
window.addEventListener('DOMContentLoaded', () => {
    let savedTheme = 'dark';
    try {
        savedTheme = localStorage.getItem('eka_portfolio_theme') || 'dark';
    } catch (_) {}
    applyTheme(savedTheme, false);
    resizeCanvas();
    animateCanvas();
    typeLoop();
});