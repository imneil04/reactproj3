import React from "react";
import { motion } from "motion/react"; //updated version 
//import { Github, Linkedin, Mail } from "lucide-react";

export default function Resume() {
    return (
       <>
            <div className="min-h-screen bg-gray-950 text-white font-sans">
                {/**NAVBAR */}
                <nav className="fixed top-0 w-full bg-gray-950 backdrop-blur border-b border-gray-800">
                    <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                        <h1 className="text-lg font-semibold">Mark DR</h1>
                        <div className="space-x-6 text-sm">
                            <a href="#about" className="hover:text-blue-400">About Me</a>
                            <a href="#projects" className="hover:text-blue-400">Projects</a>
                            <a href="#experience" className="hover:text-blue-400">Professional Experience</a>
                            <a href="#education" className="hover:text-blue-400">Education</a>
                            <a href="#certificates" className="hover:text-blue-400">Certificates</a>
                            <a href="#contact" className="hover:text-blue-400">Contact</a>
                        </div>
                    </div>
                </nav>

                {/**HERO */}
                <section className="pt-32 pb-20 text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} 
                               animate={{ opacity: 1, y: 0 }} 
                               className="text-3xl md:text-6xl font-bold mb-4">
                        Hi, I'm Mark
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: 20 }} 
                              animate={{ opacity: 1, y: 0 }} 
                              transition={{ delay: 0.2 }} 
                              className="text-gray-400 text-lg mb-6">
                        Full-Stack Software Developer         
                    </motion.p>

                    <motion.div initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                transition={{ delay: 0.4 }}
                                className="space-x-4">
                        <a href="#projects" className="px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition">View Projects</a>
                        <a href="#contact" className="px-6 py-3 border border-gray-700 rounded-xl hover:border-blue-400 transition">Contact</a>
                    </motion.div>

                    {/**ABOUT */}
                    <section id="about" className="max-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-6">About Me <i className="fa-solid fa-circle-info"></i></h2>
                        <p className="text-gray-400 text-center leading-relaxed">
                            A dedicated and motivated full-stack software developer with 4+ years of progressive coding experience seeking to contribute to your company’s success through my expertise in web programming, system design, database programming, and UI/UX design. 
                            A reliable team player with strong problem-solving skills, hands-on coding experience, and excellent communication abilities.
                        </p>
                    </section>

                    {/**TECH STACK */}
                    <section className="mx-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-6">Tech Stack Highlights <i className="fa-solid fa-star"></i></h2>
                        
                        <div className ="grid md:grid-cols-3 gap-4">

                            {/**FRONT-END */}
                            <div className="bg-gray-900 p-6 rounded-2xl mx-auto border border-gray-800">
                                <div className="flex justify-center items-center mx-auto 
                                w-12 h-12 
                                rounded-full 
                                bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-display"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-cyan-400">Front-end</h3>
                                <div className="grid grid-cols-4 md:grid-cols-6 gap-2 cursor-pointer">
                                    {["HTML5","CSS3","Javascript",
                                    "Typescript",
                                    "Tailwind CSS",
                                    "Bootstrap"].map((tech) => (
                                        <span key={tech} className="px-1 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            {/**Frameworks & Architecture */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-center items-center mx-auto w-12 h-12 
                                rounded-full bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-cube"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-amber-500">Frameworks & Architecture</h3>
                                <div className="flex flex-wrap gap-2 cursor-pointer">
                                    {["React","Next.js","MVC Architecture","ASP.NET MVC"].map((tech) => (
                                        <span key={tech} className="px-2 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>


                             {/**BACK-END */}
                            <div className="bg-gray-900 p-6 rounded-2xl mx-auto border border-gray-800">
                                <div className="flex justify-center items-center mx-auto w-12 h-12 rounded-full 
                                bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-gears"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-green-400">Back-end</h3>
                                <div className="flex flex-wrap gap-2 cursor-pointer">
                                    {["Node.js",
                                    "C#",
                                    "Python",
                                    "Java",
                                    "ASP.NET",
                                    ".NET Core",
                                    "JSP","Apache","Firebase","Supabase",
                                    "Firestore"].map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            {/**DBMS */}
                            <div className="bg-gray-900 p-6 rounded-2xl mx-auto border border-gray-800">
                                <div className="flex justify-center items-center mx-auto w-12 h-12 rounded-full 
                                bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-laptop-code"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-red-300">Databases</h3>
                                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 cursor-pointer">
                                    {["SQL",
                                    "MySQL","NoSQL","PostgreSQL","Oracle"
                                    ].map((tech) => (
                                        <span key={tech} className="px-2 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            {/**Development Tools & Platforms */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-center items-center mx-auto w-12 h-12 rounded-full 
                                bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-code-fork"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-blue-400">Development Tools & Platforms</h3>
                                <div className="flex flex-wrap gap-2 cursor-pointer">
                                    {["Github","Git", "Vite", "Vercel", "Turbopack", "Webpack", "Visual Studio IDE", "Visual Studio Code",
                                    "Eclipse IDE",
                                    "Figma",
                                    "Powershell", "ChatGPT / Codex", "TFS / Azure DevOps", "Claude AI"].map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            {/**API Dev */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-center items-center mx-auto w-12 h-12 rounded-full 
                                bg-gray-700 shadow-md shadow-cyan-400">
                                    <i className="fa-solid fa-code"></i>
                                </div>
                                <h3 className="text-lg font-semibold mb-4 text-gray-300">API Development</h3>
                                <div className="flex flex-wrap gap-2 cursor-pointer">
                                    {["REST API","Web API", "JSON/XML", "Web Services", "CRUD Operations" ].map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-sm hover:bg-cyan-600 transition">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                    </section>

                    {/**PROJECTS */}
                    <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-10">Passion Projects <i className="fa-solid fa-list-check"></i></h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            
                            {/**PROJ 10 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Shift Management Web App (Next.js)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A modern full-stack web application that can help healthcare and clinic teams manage schedule changes, 
                                    letting staff trade or pick up shifts while admins approve requests from one dashboard. 
                                    Built with React, Next.js, TypeScript, Tailwind CSS and Supabase, it features a role-based access, 
                                    with a foundation designed to scale as teams and needs grow.
                                </p>
                                <div className="mt-5">
                                    <a href="https://reactproj10.vercel.app/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 9 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Travel Planner website app (Next.js)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A modern full-stack travel planning platform built with React, Next.js, Tailwind CSS, and Supabase. It helps users discover destinations, and manage their trips in one place.
                                    Next.js provides fast, SEO-friendly rendering and a clean routing structure, while Tailwind CSS keeps the interface responsive and 
                                    consistent across devices. Supabase handles authentication, the PostgreSQL database, and secure data access.
                                </p>
                                <div className="mt-5">
                                    <a href="https://reactproj8.vercel.app/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 8 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Inventory Management System (Next.js)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    Developed a scalable inventory management web application using Next.js, Tailwind CSS, and Supabase, with a strong focus on security, user authentication, and a modern, intuitive user experience. 
                                    Designed the application with maintainability and future scalability in mind, enabling it to support new features over time.
                                </p>
                                <div className="mt-5">
                                    <a href="https://reactproj7.vercel.app/login" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>
                            
                            {/**PROJ 7 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Expense Tracker website app (Python+Flask)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    Developed an Expense Tracker web application using Python, Flask, and Tailwind CSS as a hands-on step in learning a new technology stack. 
                                    The application features an intuitive, easy-to-use interface that allows users to enter, calculate, and manage expense data.
                                </p>
                                <div className="mt-5">
                                    <a href="https://project-3t7sv.vercel.app/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 6 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Childcare website app (Next.js)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    Built a scalable full-stack childcare management web application using Next.js and Supabase,
                                    designed to streamline daycare operations such as child attendance tracking, appointment scheduling, and messaging. The project focuses on responsive UI/UX, reusable component architecture, API integration, 
                                    and database-driven functionality while emphasizing scalability, maintainability, and long-term growth to support future feature expansion.
                                </p>
                                <div className="mt-5">
                                    <a href="https://project-nn7sb.vercel.app/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 5 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Childcare website app (Sidebar Nav)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A modern childcare web app built with React, Vite, and TypeScript, featuring a clean and intuitive sidebar navigation for seamless access to key sections. 
                                    Designed with simplicity and ease-of-use in mind, the interface offers a responsive layout that adapts smoothly across all devices. 
                                    Subtle animations and transitions enhance the user experience, making interactions feel fluid and engaging without being distracting. 
                                    Overall, the app delivers a fast, organized, and user-friendly experience for both parents and admins.
                                </p>
                                <div className="mt-5">
                                    <a href="https://imneil04.github.io/reactproj5/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 2 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Café bookish website app</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A website app that offers a clean and inviting digital experience that reflects the atmosphere 
                                    of the café itself. It allows customers to browse the menu, view featured items, and place orders online
                                    with ease. Key features include category-based menus, a simple cart system, books to read (in works), and quick access to location, hours, and contact details.
                                    With a focus on minimal design, smooth interactions, and mobile responsiveness, the app makes it easy for customers to explore and enjoy
                                    the café anytime, and anywhere.  
                                </p>
                                <div className="mt-5">
                                    <a href="https://imneil04.github.io/reactproj2/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                    </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                    <p className="text-gray-300 text-sm mt-7 p-2">
                                    <span className="text-cyan-500
                                        font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.</p>
                                </div>
                            </motion.div>
                            
                            {/**PROJ 3 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Portfolio website app</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A modern single-page app that is designed to showcase Mark's work, skills, and experience in a simple and engaging way. 
                                    It features a sleek, intuitive layout where visitors can easily navigate through the website, view details, and learn more about the Mark. 
                                    Key elements include a hero (name) section, about me section, project highlights, experience, education, tech stack, and contact options. 
                                    With smooth animations, responsive design, and a minimalist aesthetic.
                                </p>
                                <div className="mt-5">
                                    <a href="https://imneil04.github.io/reactproj3/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 4 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Childcare website app (React + Vite)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                    A modern childcare web app built with React, Vite, and Bootstrap delivers a fast, clean, and highly responsive experience for both parents and administrators. 
                                    It features a simple, intuitive interface that makes it easy to navigate through services, enroll children, and access important information. 
                                    Designed with a mobile-first approach, the app ensures seamless usability across all devices, while Bootstrap provides consistent styling and layout. 
                                    With its focus on user-friendly interactions, smooth performance, and organized structure, the platform makes managing childcare both efficient and stress-free.
                                </p>
                                <div className="mt-5">
                                    <a href="https://imneil04.github.io/reactproj4/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                </a>
                                </div>
                                <div className="rounded-full bg-gray-600">
                                     <p className="text-gray-300 text-sm mt-7 p-2">
                                        <span className="text-cyan-500
                                         font-semibold">Please note</span>: refresh website page after clicking button for better viewing experience.
                                    </p>
                                </div>
                            </motion.div>

                            {/**PROJ 1 */}
                            <motion.div whileHover={{ scale: 1.03 }}
                                        className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h3 className="text-xl font-semibold mb-2">Childcare website app (React)</h3>
                                <p className="text-gray-400 text-justify leading-relaxed mb-4">
                                   A project designed to create a safe, seamless, and reassuring experience for both parents and child directors. 
                                   It features a clean, user-friendly interface where parents can 
                                   easily explore services, enroll their children, and stay connected in real time. 
                                   With a focus on simplicity and trust, the app uses soft visuals, 
                                   intuitive navigation, and mobile-friendly design to make managing childcare feel effortless and transparent. 
                                </p>
                                <div className="mt-5">
                                    <a href="https://imneil04.github.io/reactproj1/" target="_blank" rel="noopener noreferrer" 
                                        className="
                                        px-4 py-3 
                                        bg-black 
                                        text-white rounded-lg hover:bg-emerald-700 transition-all">
                                    View Project
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/**EXPERIENCE */}
                    <section id="experience" className="max-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-6">Experience <i className="fa-solid fa-industry"></i></h2>
                       
                        <div className="space-y-8">
                             {/**EXP 1 */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">Software Developer</h3>
                                        <p className="text-sm text-gray-400">AGAT Laboratories</p>
                                    </div>
                                        <span className="text-sm text-gray-500">Feb 2023 – Jan 2026</span>
                                </div>

                                <ul className="space-y-3 text-justify">
                                    {[
                                    "Developed new and maintained existing custom-made report generator applications called exports for various clients.",
                                    "Participated in weekly meetings to review project timelines, and address any coding concerns, providing support to team members.",
                                        "Refractored legacy code to align with modern standards, enhancing application performance, maintainability, and overall stability.",
                                        "Test and deploy various web applications through different phases of software development to ensure overall standards is met.",
                                        "Played a key role in developing and designing a file management system to streamline file organization, tracking, and overall monitoring efficiency.",
                                    ].map((point, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-400">
                                            <span className="mt-2 w-2 h-2 bg-blue-400 rounded-full"></span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/**EXP 2 */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">Systems Consultant</h3>
                                        <p className="text-sm text-gray-400">Long View Systems</p>
                                    </div>
                                        <span className="text-sm text-gray-500">May 2021 – Dec 2021</span>
                                </div>

                                <ul className="space-y-3 text-justify">
                                    {[
                                        "Performed daily backlog ticket checks via ServiceNow for any outstanding ticket works.",
                                        "Provided troubleshooting support with regards to any technical issues to local and remote clients.",
                                        "Participated in team daily SCRUM meetings to go over team goals and work updates.",
                                    ].map((point, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-400">
                                            <span className="mt-2 w-2 h-2 bg-blue-400 rounded-full"></span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/**EXP 3 */}
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">IT Technical Support</h3>
                                        <p className="text-sm text-gray-400">Sysgen Solutions Group</p>
                                    </div>
                                        <span className="text-sm text-gray-500">May 2019 – Aug 2020</span>
                                </div>

                                <ul className="space-y-3 text-justify">
                                    {[
                                        "Provided consultation to clients with regards to best practices in maintaining a secure and optimal system infrastructure.",
                                        "Performed weekly and monthly SLA checks for client’s system infrastructure.",
                                        "Provided desktop support, account setup, account management, and mobile device setup for various clients.",
                                    ].map((point, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-400">
                                            <span className="mt-2 w-2 h-2 bg-blue-400 rounded-full"></span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/**EDUCATION */}
                    <section id="education" className="max-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-6">Education <i className="fa-solid fa-graduation-cap"></i></h2>

                        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                            <div className="flex flex-col justify-center items-center mb-4">
                                <div>
                                    <h3 className="font-semibold text-lg">IT Software Development</h3>
                                    <p className="text-sm text-gray-400">Southern Alberta Institute of Technology (SAIT)</p>
                                    <span className="text-sm text-gray-500">Sept 2021 – Oct 2022</span>
                                </div>
                                
                                <div className="mt-10">
                                    <h3 className="font-semibold text-lg">IT Computer Systems</h3>
                                    <p className="text-sm text-gray-400">Southern Alberta Institute of Technology (SAIT)</p>
                                    <span className="text-sm text-gray-500">Sept 2017 – Jun 2019</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/**CERTS */}
                    <section id="certificates" className="max-w-5xl mx-auto px-6 py-16">
                        <h2 className="text-2xl font-semibold mb-6">Certifications <i className="fa-solid fa-pen-to-square"></i></h2>

                        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                            <div className="flex flex-col justify-center items-center mb-4">
                                <div>
                                    <h3 className="font-semibold text-lg">Front-End Development Libraries</h3>
                                    <p className="text-sm text-gray-400">Freecodecamp</p>
                                    <span className="text-sm text-gray-500">Mar 13, 2022</span>
                                </div>
                                
                                <div className="mt-10">
                                    <h3 className="font-semibold text-lg">Responsive Web Design</h3>
                                    <p className="text-sm text-gray-400">Freecodecamp</p>
                                    <span className="text-sm text-gray-500">Feb 21, 2022</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/**CONTACT */}
                    <section id="contact" className="max-w-5xl mx-auto px-6 py-16 text-center">
                        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">

                            <h2 className="text-2xl font-semibold mb-6">Contact <i className="fa-solid fa-mobile-screen-button"></i></h2>

                            <p className="text-gray-400 mb-4">
                                Feel free to reach out for opportunities or collaborations.
                            </p>

                            <div className="flex justify-center items-center mb-4">
                                <p className="text-blue-500">+1 (403)-400-7427 | neildelrosario47@gmail.com</p>
                            </div>

                            <div className="flex justify-center gap-6">
                                <a href="https://github.com/imneil04" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-github text-3xl"></i>
                                </a>
                                <a href="https://www.linkedin.com/in/mark-neil-del-rosario-0a7b7a83/?skipRedirect=true" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-linkedin text-3xl"></i>
                                </a>
                            </div>
                        </div>
                    </section>
                </section>
            </div>
       </>     
    );
};