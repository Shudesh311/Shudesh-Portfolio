"use client";

import { useEffect, useState } from "react";

const navItems = ["Home", "About", "Skills", "Education", "Work", "Experience", "Contact"];

const heroRoles = ["Web Development", "Frontend Development", "Backend Development"];

const skills = [
  {
    name: "Python",
    logo: "https://cdn.simpleicons.org/python/3776AB",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.simpleicons.org/javascript/F7DF1E",
  },
  { name: "Django", logo: "https://cdn.simpleicons.org/django/092E20" },
  { name: "FastAPI", logo: "https://cdn.simpleicons.org/fastapi/009688" },
  { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/000000" },
  { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Flask", logo: "https://cdn.simpleicons.org/flask/000000" },
  { name: "Streamlit", logo: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
  { name: "TensorFlow", logo: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
  { name: "spaCy", logo: "https://cdn.simpleicons.org/spacy/09A3D5" },
  { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
  { name: "AWS", logo: "https://cdn.simpleicons.org/amazonwebservices/232F3E" },
  { name: "Linux", logo: "https://cdn.simpleicons.org/linux/FCC624" },
  { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
  { name: "VS Code", logo: "https://cdn.simpleicons.org/visualstudiocode/007ACC" },
];

const projects = [
  {
    title: "AI Voice Chatbot with 3D Avatar Lip Sync",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    description:
      "An intelligent chatbot with a 3D animated avatar, speech recognition, text-to-speech, NLP response matching, and backend API integration.",
    stack: ["Python", "Django", "FastAPI", "NLP"],
    date: "11.2024 - 03.2025",
  },
  {
    title: "Full Stack API Systems",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    description:
      "Backend architecture, REST APIs, database integrations, and server-side components for production-oriented web applications.",
    stack: ["Django", "REST API", "Database"],
    date: "2025",
  },
  {
    title: "Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    description:
      "A modern personal portfolio built with Next.js and Tailwind CSS to present profile, skills, education, experience, and projects.",
    stack: ["Next.js", "Tailwind", "TypeScript"],
    date: "2026",
  },
  {
    title: "Netflix Website Clone",
    image:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=900&q=80",
    description:
      "A responsive Netflix-inspired website clone with modern UI design, movie sections, banner layout, hover effects, and clean frontend structure.",
    stack: ["React.js", "CSS", "JavaScript"],
    date: "2025",
  },
];

const routeMap = [
  {
    place: "Prince Capital",
    role: "Full Stack Developer",
    date: "May 2025 - Present",
    detail:
      "I worked using React.js, contributing to the development of trading platforms such as Market Foresee and Aerobotech, where I played a key role in building dynamic, responsive, and high-performance user interfaces. I was responsible for delivering seamless user experiences by developing reusable and maintainable components, optimizing rendering performance, and ensuring cross-browser compatibility. I handled end-to-end development, taking ownership of features from initial design and requirement analysis to development, testing, and deployment. This included integrating RESTful APIs, managing application state efficiently, and ensuring smooth data flow across the application. In addition to frontend development, I expanded my role into backend development using the Django framework, where I designed and developed scalable RESTful APIs, handled business logic implementation, and managed database interactions to support application functionality. I worked on improving system efficiency by optimizing queries, enhancing API performance, and ensuring secure data handling practices. I collaborated closely with cross-functional teams, including designers, backend developers, and stakeholders, to translate business requirements into technical solutions and deliver features on time. Furthermore, I actively contributed to improving code quality by following best practices, conducting code reviews, and maintaining clean, well-documented code. I worked in an agile development environment, participated in sprint planning and daily stand-ups, and adapted quickly to changing requirements. I also focused on debugging complex issues, performance tuning, and implementing scalable architecture patterns to support future growth. This experience strengthened my expertise in full-stack development, system design, and problem-solving, while enhancing my ability to build robust, scalable, and production-ready applications in a collaborative and fast-paced environment.",
  },
];

export default function Home() {
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveRole((currentRole) => (currentRole + 1) % heroRoles.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="text-xl font-black tracking-tight text-slate-950">
            Portfolio | Shudesh A
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace("-", "")}`} className="transition hover:text-orange-500">
                {item}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
          >
            Hire Me
          </a>
        </nav>
      </header>

      <section id="home" className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.16),transparent_30%)]" />
        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="mb-4 text-lg font-bold text-orange-500">Hi there,</p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-7xl">
              I&apos;m Shudesh A
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-slate-700">
              I am into{" "}
              <span key={heroRoles[activeRole]} className="inline-block animate-role-change font-black text-orange-500">
                {heroRoles[activeRole]}
              </span>
              .
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#about"
                className="rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                About Me
              </a>
              <a
                href="#work"
                className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-600"
              >
                View Work
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-orange-500/20 blur-3xl" />
            <img
              src="/profile.jpeg"
              alt="Shudesh A portrait"
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-slate-950/20"
            />
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Based in</p>
              <p className="mt-1 text-2xl font-black text-slate-950">Chennai, India</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85"
            alt="Developer workspace"
            className="h-full min-h-[420px] rounded-3xl object-cover shadow-xl"
          />
          <div>
            <p className="section-kicker">About Me</p>
            <h2 className="section-title">I&apos;m Shudesh A, a Full Stack Developer</h2>
            <div className="mt-6 text-base leading-8 text-slate-700">
              <p>
                I&apos;m Shudesh, a Full Stack Developer based in Chennai, India. I hold a B.Tech degree in Information
                Technology from Meenakshi Sundararajan Engineering College, Kodambakkam. I specialize in building
                modern, scalable web applications using technologies such as HTML, CSS, JavaScript, TypeScript, React,
                Next.js, Python, and the Django framework. I also have experience working with SQL and PostgreSQL for
                efficient database management. I actively use AI-powered tools like Codex and Claude to enhance
                development speed, optimize code, and build smarter applications. One of my key projects involves
                developing an AI voice chatbot with a 3D avatar that supports real-time interaction and accurate
                lip-syncing, reflecting my interest in combining AI with interactive user experiences. I am passionate
                about learning new technologies, solving real-world problems, and building high-performance,
                user-friendly applications. I continuously challenge myself by working on innovative projects and
                improving my full-stack development skills.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Role", "Full Stack Developer"],
                ["Phone", "+91 9677154131"],
                ["Email", "shudeshv@gmail.com"],
                ["Place", "Chennai, India"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
                  <p className="mt-2 font-bold text-slate-950">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-kicker text-center">Skills & Abilities</p>
          <h2 className="section-title mx-auto text-center">Technologies I Work With</h2>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center font-black shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
              >
                <img src={skill.logo} alt={`${skill.name} logo`} className="h-10 w-10 object-contain" />
                <span className="text-slate-800 group-hover:text-orange-600">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-kicker text-center">My Education</p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              [
                "Bachelor of Technology in Information Technology",
                "Meenakshi Sundararajan Engineering College, Chennai",
                "2022 - 2025 | 80%",
              ],
              [
                "Diploma in Computer Science and Engineering",
                "Government Polytechnic College, R.K. Nagar, Chennai",
                "2019 - 2022 | 80%",
              ],
              [
                "High School",
                "KC Sankaralinga Nadar Higher Secondary School, Chennai",
                "2018 - 2019 | 60%",
              ],
            ].map(([degree, school, date]) => (
              <article key={degree} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-500">{date}</p>
                <h3 className="mt-4 text-2xl font-black text-slate-950">{degree}</h3>
                <p className="mt-3 text-slate-700">{school}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-kicker text-center">Projects Made</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img src={project.image} alt={`${project.title} project`} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-black text-slate-950">{project.title}</h3>
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.16em] text-orange-500">{project.date}</p>
                  <p className="mt-3 min-h-24 text-sm leading-6 text-slate-700">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href="#" className="rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-white">
                      View
                    </a>
                    <a href="#" className="rounded-full border border-slate-300 px-5 py-2 text-sm font-bold text-slate-800">
                      Code
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <p className="section-kicker text-center text-orange-400">Work Experience</p>
          <h2 className="section-title mx-auto text-center text-white">Professional Timeline</h2>
          <div className="mt-12 space-y-5">
            {routeMap.map((item) => (
              <article key={`${item.place}-${item.date}`} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-black">{item.place}</h3>
                    <p className="mt-2 font-bold text-orange-300">{item.role}</p>
                  </div>
                  <p className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-slate-200">{item.date}</p>
                </div>
                <p className="mt-4 leading-7 text-slate-300">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="section-kicker">Get In Touch</p>
            <h2 className="section-title">Let&apos;s Build Something Useful</h2>
            <p className="mt-5 leading-8 text-slate-700">
              Have a project, collaboration, or role in mind? Send a message and I will get back to you.
            </p>
            <div className="mt-8 space-y-4 text-sm font-bold text-slate-700">
              <p>Phone: +91 9677154131</p>
              <p>Email: shudeshv@gmail.com</p>
              <p>GitHub: https://github.com/Shudesh311</p>
              <p>LinkedIn: www.linkedin.com/in/shudesh</p>
              <p>Location: Chennai, India</p>
            </div>
          </div>
          <form className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="form-field" placeholder="Your name" />
              <input className="form-field" placeholder="Your email" type="email" />
            </div>
            <input className="form-field mt-4" placeholder="Subject" />
            <textarea className="form-field mt-4 min-h-40 resize-none" placeholder="Your message" />
            <button className="mt-5 w-full rounded-full bg-slate-950 px-6 py-3.5 font-black text-white transition hover:bg-orange-500">
              Submit
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-slate-950 px-5 py-10 text-center text-sm text-slate-300">
        <p className="font-bold text-white">Portfolio | Shudesh A</p>
        <p className="mt-2">Thank you for visiting my personal portfolio website. Keep rising and keep building.</p>
      </footer>
    </main>
  );
}
