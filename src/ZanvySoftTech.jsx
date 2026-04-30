import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── STYLES ─────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;0,900;1,700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Plus Jakarta Sans',sans-serif;background:#f8f9fc;color:#0f1117;overflow-x:hidden}

:root{
  --blue:#2563eb;
  --blue-dark:#1d4ed8;
  --blue-light:#eff6ff;
  --green:#10b981;
  --orange:#f59e0b;
  --ink:#0f1117;
  --body:#374151;
  --muted:#6b7280;
  --border:#e5e7eb;
  --white:#ffffff;
  --bg:#f8f9fc;
  --card:#ffffff;
}

/* NAV */
.nav{position:fixed;top:0;left:0;right:0;z-index:200;background:rgba(255,255,255,0.95);backdrop-filter:blur(16px);border-bottom:1px solid var(--border);transition:box-shadow .3s}
.nav.shadow{box-shadow:0 4px 24px rgba(0,0,0,.07)}
.nav-inner{max-width:1200px;margin:0 auto;padding:0 32px;height:68px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none}
.logo-mark{width:36px;height:36px;background:var(--blue);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:'Fraunces',serif;font-weight:900;font-size:1.1rem}
.logo-text{font-family:'Fraunces',serif;font-weight:700;font-size:1.2rem;color:var(--ink);letter-spacing:-.3px}
.logo-text span{color:var(--blue)}
.nav-links{display:flex;gap:32px;list-style:none}
.nav-links a{font-size:.88rem;font-weight:600;color:var(--muted);text-decoration:none;transition:color .2s;letter-spacing:.2px}
.nav-links a:hover{color:var(--blue)}
.nav-apply{background:var(--blue);color:#fff;border:none;padding:10px 22px;border-radius:8px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:.85rem;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-block}
.nav-apply:hover{background:var(--blue-dark);transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,99,235,.35)}
.hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:4px}
.hamburger span{display:block;width:22px;height:2px;background:var(--ink);border-radius:2px;transition:.3s}
.mobile-menu{display:none;position:fixed;top:68px;left:0;right:0;background:#fff;border-bottom:1px solid var(--border);padding:20px 32px;z-index:199;flex-direction:column;gap:16px;box-shadow:0 12px 32px rgba(0,0,0,.08)}
.mobile-menu.open{display:flex}
.mobile-menu a{font-size:.95rem;font-weight:600;color:var(--ink);text-decoration:none;padding:8px 0;border-bottom:1px solid var(--border)}

/* HERO */
.hero{min-height:100vh;padding:0 32px;max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:60px;padding-top:68px}
.hero-content{padding:60px 0}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:var(--blue-light);border:1px solid #bfdbfe;border-radius:100px;padding:6px 14px;font-size:.78rem;font-weight:700;color:var(--blue);letter-spacing:.5px;text-transform:uppercase;margin-bottom:24px}
.hero-badge::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--green);display:inline-block;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.3)}}
.hero h1{font-family:'Fraunces',serif;font-weight:900;font-size:clamp(2.4rem,4.5vw,3.8rem);line-height:1.1;letter-spacing:-1.5px;color:var(--ink);margin-bottom:20px}
.hero h1 .highlight{color:var(--blue);font-style:italic}
.hero-sub{font-size:1.05rem;color:var(--body);line-height:1.75;margin-bottom:36px;font-weight:400;max-width:480px}
.hero-btns{display:flex;gap:14px;flex-wrap:wrap}
.btn-primary{background:var(--blue);color:#fff;border:2px solid var(--blue);padding:14px 28px;border-radius:10px;font-weight:700;font-size:.9rem;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-block}
.btn-primary:hover{background:var(--blue-dark);border-color:var(--blue-dark);transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,99,235,.35)}
.btn-outline{background:transparent;color:var(--ink);border:2px solid var(--border);padding:14px 28px;border-radius:10px;font-weight:700;font-size:.9rem;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-block}
.btn-outline:hover{border-color:var(--blue);color:var(--blue)}
.hero-stats{display:flex;gap:32px;margin-top:48px;padding-top:36px;border-top:1px solid var(--border)}
.stat-val{font-family:'Fraunces',serif;font-weight:700;font-size:1.9rem;color:var(--ink);line-height:1}
.stat-val span{color:var(--blue)}
.stat-lbl{font-size:.76rem;color:var(--muted);text-transform:uppercase;letter-spacing:.8px;margin-top:4px}
.hero-image{position:relative}
.hero-img-wrap{border-radius:24px;overflow:hidden;position:relative;box-shadow:0 32px 80px rgba(0,0,0,.12);border:4px solid #fff}
.hero-img-wrap img{width:100%;height:440px;object-fit:cover;display:block}
.hero-float{position:absolute;background:#fff;border-radius:14px;padding:14px 18px;box-shadow:0 12px 40px rgba(0,0,0,.12);border:1px solid var(--border)}
.hero-float-1{top:24px;left:-24px;animation:floatY 3s ease-in-out infinite}
.hero-float-2{bottom:40px;right:-20px;animation:floatY 3s ease-in-out infinite;animation-delay:1.5s}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.float-label{font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px}
.float-val{font-family:'Fraunces',serif;font-weight:700;font-size:1.2rem;color:var(--ink)}
.float-val span{color:var(--green)}

/* TECH STRIP */
.tech-strip{background:#fff;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:40px 0}
.tech-strip-inner{max-width:1200px;margin:0 auto;padding:0 32px}
.tech-strip h3{text-align:center;font-family:'Fraunces',serif;font-weight:700;font-size:1.5rem;color:var(--ink);margin-bottom:28px}
.tech-logos{display:flex;justify-content:center;flex-wrap:wrap;gap:24px;align-items:center}
.tech-logo-item{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 20px;border:1px solid var(--border);border-radius:14px;background:var(--bg);transition:all .2s;min-width:80px;cursor:default}
.tech-logo-item:hover{border-color:var(--blue);background:var(--blue-light);transform:translateY(-3px);box-shadow:0 8px 24px rgba(37,99,235,.1)}
.tech-logo-item img{width:40px;height:40px;object-fit:contain}
.tech-logo-item span{font-size:.72rem;font-weight:700;color:var(--muted);letter-spacing:.5px;text-transform:uppercase}

/* ACCREDITATION */
.accred{max-width:1200px;margin:0 auto;padding:40px 32px 0;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
.accred-label{font-size:.8rem;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:1px}
.accred-logos{display:flex;gap:16px;align-items:center}
.accred-badge{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--border);padding:10px 18px;border-radius:100px;font-size:.78rem;font-weight:700;color:var(--ink)}
.accred-badge img{width:28px;height:28px;object-fit:contain}

/* SECTION COMMONS */
.section{padding:88px 0}
.section-inner{max-width:1200px;margin:0 auto;padding:0 32px}
.section-eyebrow{display:inline-block;font-size:.75rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--blue);background:var(--blue-light);padding:5px 14px;border-radius:100px;margin-bottom:16px}
.section-title{font-family:'Fraunces',serif;font-weight:900;font-size:clamp(1.8rem,3.5vw,2.8rem);letter-spacing:-1px;line-height:1.15;color:var(--ink);margin-bottom:14px}
.section-sub{font-size:1rem;color:var(--muted);line-height:1.7;max-width:560px}

/* COURSES */
.courses-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:52px}
.course-card{background:var(--card);border:1px solid var(--border);border-radius:20px;overflow:hidden;transition:all .3s;cursor:pointer;position:relative}
.course-card:hover{transform:translateY(-6px);box-shadow:0 24px 60px rgba(0,0,0,.1);border-color:#bfdbfe}
.course-thumb{position:relative;overflow:hidden;height:200px}
.course-thumb img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.course-card:hover .course-thumb img{transform:scale(1.05)}
.course-badges{position:absolute;top:12px;left:12px;display:flex;gap:6px}
.badge{padding:4px 10px;border-radius:100px;font-size:.7rem;font-weight:700;letter-spacing:.3px;backdrop-filter:blur(8px)}
.badge-live{background:rgba(16,185,129,.9);color:#fff}
.badge-online{background:rgba(37,99,235,.85);color:#fff}
.course-body{padding:20px 22px 22px}
.course-body h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.1rem;color:var(--ink);margin-bottom:6px;line-height:1.3}
.course-instructor{display:flex;align-items:center;gap:8px;margin-bottom:14px}
.instructor-avatar{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--blue),#6366f1);display:flex;align-items:center;justify-content:center;color:#fff;font-size:.7rem;font-weight:700}
.course-instructor span{font-size:.82rem;color:var(--muted);font-weight:500}
.syllabus-btn{display:inline-flex;align-items:center;gap:6px;font-size:.8rem;font-weight:700;color:var(--blue);text-decoration:none;border:1px solid #bfdbfe;padding:7px 14px;border-radius:8px;transition:all .2s;background:var(--blue-light)}
.syllabus-btn:hover{background:var(--blue);color:#fff;border-color:var(--blue)}

/* INTERNSHIPS */
.internships-section{background:#fff}
.internships-grid{display:flex;flex-direction:column;gap:32px;margin-top:52px}
.intern-card{display:grid;grid-template-columns:360px 1fr;border:1px solid var(--border);border-radius:20px;overflow:hidden;background:#fff;transition:all .3s}
.intern-card:hover{box-shadow:0 20px 56px rgba(0,0,0,.09);transform:translateY(-3px)}
.intern-card:nth-child(even){direction:rtl}
.intern-card:nth-child(even) .intern-body{direction:ltr}
.intern-thumb{height:260px;overflow:hidden;position:relative}
.intern-thumb img{width:100%;height:100%;object-fit:cover;transition:transform .4s;direction:ltr}
.intern-card:hover .intern-thumb img{transform:scale(1.04)}
.intern-body{padding:36px 40px;display:flex;flex-direction:column;justify-content:center;direction:ltr}
.intern-body h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.35rem;color:var(--ink);margin-bottom:12px;line-height:1.3}
.intern-body p{font-size:.9rem;color:var(--body);line-height:1.7;margin-bottom:20px}
.skills-label{font-size:.74rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:10px}
.skills-tags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.skill-tag{background:var(--blue-light);color:var(--blue);font-size:.76rem;font-weight:700;padding:5px 12px;border-radius:8px;border:1px solid #bfdbfe}
.intern-duration{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:600;color:var(--muted);background:var(--bg);padding:8px 14px;border-radius:8px;border:1px solid var(--border)}
.intern-duration::before{content:'⏱';font-size:.9rem}

/* PLACEMENTS */
.placements-section{background:linear-gradient(160deg,#0f172a 0%,#1e3a8a 100%);color:#fff}
.placements-section .section-title{color:#fff}
.placements-section .section-sub{color:rgba(255,255,255,.6)}
.placement-categories{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:52px;margin-bottom:64px}
.placement-cat{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:32px 28px;transition:all .3s}
.placement-cat:hover{background:rgba(255,255,255,.12);transform:translateY(-3px)}
.placement-cat-icon{font-size:2rem;margin-bottom:16px}
.placement-cat h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.05rem;margin-bottom:8px}
.placement-cat p{font-size:.85rem;color:rgba(255,255,255,.55);line-height:1.6}

/* TESTIMONIALS */
.testimonials-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:56px}
.testi-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:28px;transition:all .3s}
.testi-card:hover{background:rgba(255,255,255,.1)}
.testi-quote{font-size:2.5rem;color:rgba(255,255,255,.2);line-height:1;margin-bottom:8px;font-family:'Fraunces',serif}
.testi-text{font-size:.88rem;line-height:1.7;color:rgba(255,255,255,.8);margin-bottom:20px}
.testi-author{display:flex;align-items:center;gap:12px}
.testi-avatar{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--blue),#6366f1);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;color:#fff;flex-shrink:0}
.testi-name{font-weight:700;font-size:.88rem;color:#fff}
.testi-role{font-size:.76rem;color:rgba(255,255,255,.5);margin-top:2px}

/* PARTNERS */
.partners-label{text-align:center;font-size:.8rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.4);margin-bottom:24px}
.partners-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;align-items:center}
.partner-logo-card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 22px;display:flex;align-items:center;justify-content:center;transition:all .2s;min-width:100px}
.partner-logo-card:hover{background:rgba(255,255,255,.14);transform:translateY(-2px)}
.partner-logo-card img{height:32px;object-fit:contain;filter:brightness(0) invert(1);opacity:.7;transition:opacity .2s}
.partner-logo-card:hover img{opacity:1}
.partner-logo-card span{font-size:.85rem;font-weight:700;color:rgba(255,255,255,.7);letter-spacing:.5px}

/* FOOTER */
.footer{background:#020617;color:rgba(255,255,255,.5);padding:48px 0 32px}
.footer-inner{max-width:1200px;margin:0 auto;padding:0 32px}
.footer-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:32px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.08);flex-wrap:wrap;gap:20px}
.footer-logo{font-family:'Fraunces',serif;font-weight:700;font-size:1.4rem;color:#fff}
.footer-logo span{color:var(--blue)}
.footer-tagline{font-size:.82rem;color:rgba(255,255,255,.35);margin-top:4px}
.footer-links{display:flex;gap:24px}
.footer-links a{font-size:.82rem;color:rgba(255,255,255,.4);text-decoration:none;transition:color .2s}
.footer-links a:hover{color:#fff}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.footer-bottom p{font-size:.8rem}
.footer-legal{display:flex;gap:16px}
.footer-legal span{font-size:.78rem;color:rgba(255,255,255,.25)}

/* RESPONSIVE */
@media(max-width:900px){
  .nav-links,.nav-apply{display:none}
  .hamburger{display:flex}
  .hero{grid-template-columns:1fr;padding:24px;padding-top:68px;min-height:auto}
  .hero-content{padding:40px 0 0}
  .hero-image{display:none}
  .hero-stats{gap:20px}
  .courses-grid{grid-template-columns:1fr}
  .intern-card{grid-template-columns:1fr}
  .intern-card:nth-child(even){direction:ltr}
  .intern-thumb{height:200px}
  .placement-categories{grid-template-columns:1fr}
  .testimonials-grid{grid-template-columns:1fr}
  .footer-top{flex-direction:column;text-align:center}
  .footer-bottom{flex-direction:column;text-align:center}
  .section{padding:64px 0}
  .tech-logos{gap:12px}
  .tech-logo-item{min-width:68px;padding:12px 14px}
}
@media(max-width:600px){
  .hero h1{font-size:2.2rem}
  .courses-grid{grid-template-columns:1fr}
  .placement-categories{grid-template-columns:1fr}
  .testimonials-grid{grid-template-columns:1fr}
  .partners-logos{gap:10px}
}
`;

/* ─────────────────────────── DATA ─────────────────────────── */
const TECH_STACK = [
  { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "SQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "AI / ML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "Angular", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
];

const COURSES = [
  { title: "Full-Stack Java Developer", instructor: "Vimalraj", initials: "VR", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80" },
  { title: "Full-Stack Python Developer", instructor: "Sathish Kumar", initials: "SK", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80" },
  { title: "AI & Machine Learning", instructor: "Sathish Kumar", initials: "SK", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkUmjc10OK_06y5eOynvj_EmBoJkAW7wHzPQ&s" },
  { title: "JavaScript Developer", instructor: "Vimalraj", initials: "VR", img: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&q=80" },
  { title: "React Developer", instructor: "Vimalraj", initials: "VR", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80" },
  { title: "SQL Developer", instructor: "Sathish Kumar", initials: "SK", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
];

const INTERNSHIPS = [
  {
    title: "Real-Time E-commerce Platform",
    desc: "Develop a full-featured e-commerce web application from scratch, including product catalog, shopping cart, and payment gateway integration.",
    skills: ["React", "Node.js", "MongoDB", "Stripe API", "Agile"],
    duration: "3 Months",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
  {
    title: "AI-Powered Recommendation Engine",
    desc: "Build and train a machine learning model to provide personalized recommendations for a content delivery platform.",
    skills: ["Python", "Pandas", "Scikit-learn", "Flask", "REST APIs"],
    duration: "4 Months",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
  {
    title: "Cloud-Native Microservices App",
    desc: "Design and deploy a scalable, resilient application using a microservices architecture on the AWS cloud platform.",
    skills: ["Docker", "Kubernetes", "AWS Lambda", "API Gateway", "CI/CD"],
    duration: "3 Months",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
  },
];

const PLACEMENTS = [
  { icon: "🎓", title: "Freshers", desc: "Kickstart your career with our dedicated support for recent graduates. Resume building, mock interviews & direct referrals." },
  { icon: "🚀", title: "Experienced Professionals", desc: "Level up your career with opportunities that match your expertise. Senior roles at top MNCs and fast-growing startups." },
  { icon: "🔁", title: "Career Gap Returners", desc: "We help you confidently re-enter the workforce after a break. Refresher modules and dedicated counselling included." },
];

const TESTIMONIALS = [
  { name: "Mugesh", role: "Frontend Developer @ TechCorp", initials: "MU", text: "Zanvy Soft Tech's placement team was phenomenal. The mock interviews were tough but incredibly helpful. They helped me polish my resume and prepared me for every possible question, which landed me my dream job!" },
  { name: "Kiran", role: "Python Fullstack Developer @ DataDriven Inc.", initials: "KI", text: "The real-time project internship was a game-changer. It gave me the confidence and practical skills that employers were looking for. I could speak about my work with authority during interviews." },
  { name: "Ragu", role: "AI & ML Developer @ CloudNine", initials: "RA", text: "From learning to certification and finally to getting a job, Zanvy Soft Tech supported me at every step. 100% genuine assistance as promised." },
];

const PARTNERS = ["HCL", "Wipro", "TCS", "Cognizant", "Zoho", "Sutherland", "Infosys", "Photon"];

const PARTNER_LOGOS = {
  HCL: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/HCL_Technologies_logo.svg/320px-HCL_Technologies_logo.svg.png",
  Wipro: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/320px-Wipro_Primary_Logo_Color_RGB.svg.png",
  TCS: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Tata_Consultancy_Services_Logo.svg/320px-Tata_Consultancy_Services_Logo.svg.png",
  Cognizant: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Cognizant_logo_2022.svg/320px-Cognizant_logo_2022.svg.png",
  Zoho: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Zoho_Primary_logo.svg/320px-Zoho_Primary_logo.svg.png",
  Sutherland: null,
  Infosys: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/320px-Infosys_logo.svg.png",
  Photon: null,
};

/* ─────────────────────────── COMPONENTS ─────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label: "Courses", href: "#courses" },
    { label: "Internships", href: "#internships" },
    { label: "Placements", href: "#placements" },
  ];

  return (
    <>
      <nav className={`nav${scrolled ? " shadow" : ""}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <div className="logo-mark">Z</div>
            <div className="logo-text">ZANVY <span>Soft Tech</span></div>
          </a>
          <ul className="nav-links">
            {links.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
          <a className="nav-apply" href="https://docs.google.com/forms/d/e/1FAIpQLSf3xa3ERYgpgsVZzmgYGUYC7rSgK33Tg_hK0r5ZFx_gVtEbbQ/viewform" target="_blank" rel="noreferrer">Apply Now</a>
          <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {links.map(l => <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a className="btn-primary" href="https://docs.google.com/forms/d/e/1FAIpQLSf3xa3ERYgpgsVZzmgYGUYC7rSgK33Tg_hK0r5ZFx_gVtEbbQ/viewform" target="_blank" rel="noreferrer" style={{ textAlign: "center" }}>Apply Now</a>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">Live Online · Industry Experts</div>
        <h1>Elevate Your IT Career with <span className="highlight">Expert-Led</span> Training & Placement!</h1>
        <p className="hero-sub">
          Join Zanvy Soft Tech for live online courses, hands-on internships with real-time projects,
          and guaranteed placement assistance to launch your tech career.
        </p>
        <div className="hero-btns">
          <a className="btn-primary" href="https://forms.gle/YvRxatgVsWdZAK7K9" target="_blank" rel="noreferrer">Apply Now →</a>
          <a className="btn-outline" href="#courses">Explore Courses</a>
        </div>
        <div className="hero-stats">
          {[["100%", "Placement Assistance"], ["6+", "Live Courses"], ["3+", "Real Projects"]].map(([v, l]) => (
            <div key={l}>
              <div className="stat-val">{v.replace("%", "").replace("+", "")}<span>{v.includes("%") ? "%" : "+"}</span></div>
              <div className="stat-lbl">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-img-wrap">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80" alt="Students learning at Zanvy Soft Tech" />
        </div>
        <div className="hero-float hero-float-1">
          <div className="float-label">Placement Rate</div>
          <div className="float-val"><span>100%</span> Genuine</div>
        </div>
        <div className="hero-float hero-float-2">
          <div className="float-label">Students Placed</div>
          <div className="float-val">500<span>+</span></div>
        </div>
      </div>
    </section>
  );
}

function TechStrip() {
  return (
    <div className="tech-strip">
      <div className="tech-strip-inner">
        <h3>Technologies We Teach</h3>
        <div className="tech-logos">
          {TECH_STACK.map(t => (
            <div className="tech-logo-item" key={t.name}>
              <img src={t.img} alt={t.name} />
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Accreditations() {
  return (
    <div className="accred">
      <span className="accred-label">Accredited by</span>
      <div className="accred-logos">
        <div className="accred-badge">🏛 MSME · Udyam Registered</div>
        <div className="accred-badge">📋 NCS Certified</div>
      </div>
    </div>
  );
}

function Courses() {
  return (
    <section className="section" id="courses" style={{ background: "#fff" }}>
      <div className="section-inner">
        <div className="section-eyebrow">Live Courses</div>
        <h2 className="section-title">Our Online Courses</h2>
        <p className="section-sub">Interactive, live online courses taught by industry experts to provide you with the most in-demand IT skills.</p>
        <div className="courses-grid">
          {COURSES.map(c => (
            <div className="course-card" key={c.title}>
              <div className="course-thumb">
                <img src={c.img} alt={c.title} />
                <div className="course-badges">
                  <span className="badge badge-live">Live</span>
                  <span className="badge badge-online">Online</span>
                </div>
              </div>
              <div className="course-body">
                <h4>{c.title}</h4>
                <div className="course-instructor">
                  <div className="instructor-avatar">{c.initials}</div>
                  <span>{c.instructor}</span>
                </div>
                <a className="syllabus-btn" href="https://forms.gle/YvRxatgVsWdZAK7K9" target="_blank" rel="noreferrer">📄 Syllabus</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Internships() {
  return (
    <section className="section internships-section" id="internships">
      <div className="section-inner">
        <div className="section-eyebrow">Internships</div>
        <h2 className="section-title">Gain Real-World Experience</h2>
        <p className="section-sub">Our internships provide hands-on experience with real-time projects, allowing you to build a strong portfolio and apply your skills.</p>
        <div className="internships-grid">
          {INTERNSHIPS.map(i => (
            <div className="intern-card" key={i.title}>
              <div className="intern-thumb">
                <img src={i.img} alt={i.title} />
              </div>
              <div className="intern-body">
                <h4>{i.title}</h4>
                <p>{i.desc}</p>
                <div className="skills-label">Skills Gained</div>
                <div className="skills-tags">
                  {i.skills.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
                <div className="intern-duration">Duration: {i.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Placements() {
  return (
    <section className="section placements-section" id="placements">
      <div className="section-inner">
        <div className="section-eyebrow" style={{ background: "rgba(255,255,255,.15)", color: "#fff" }}>Placement Assistance</div>
        <h2 className="section-title">Launch Your Career with Confidence</h2>
        <p className="section-sub">We offer 100% genuine placement assistance for everyone — whether you're a fresher, an experienced professional, or returning from a career gap.</p>

        <div className="placement-categories">
          {PLACEMENTS.map(p => (
            <div className="placement-cat" key={p.title}>
              <div className="placement-cat-icon">{p.icon}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="testi-quote">"</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        {/* </div>

        <div className="partners-label">Our Hiring Partners</div>
        <div className="partners-logos">
          {PARTNERS.map(p => (
            <div className="partner-logo-card" key={p}>
              {PARTNER_LOGOS[p]
                ? <img src={PARTNER_LOGOS[p]} alt={p} />
                : <span>{p}</span>
              }
            </div>
          ))} */}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-logo">ZANVY <span>Soft Tech</span></div>
            <div className="footer-tagline">Zanvy Soft Tech Private Limited</div>
          </div>
          <div className="footer-links">
            <a href="#courses">Courses</a>
            <a href="#internships">Internships</a>
            <a href="#placements">Placements</a>
            <a href="https://forms.gle/YvRxatgVsWdZAK7K9" target="_blank" rel="noreferrer">Apply Now</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Zanvy Soft Tech. All rights reserved.</p>
          <div className="footer-legal">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────── APP ─────────────────────────── */
export default function App() {
  return (
    <>
      <style>{css}</style>
      <Nav />
      <main>
        <Hero />
        <TechStrip />
        <Accreditations />
        <Courses />
        <Internships />
        <Placements />
      </main>
      <Footer />
    </>
  );
}
