'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, Variants, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, ArrowRight, ExternalLink, ChevronDown } from 'lucide-react';
import { PROJECTS, SKILLS, TECH_STACK } from '../constants';

const IntroOverlay = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-dark flex items-center justify-center"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ delay: 2.5, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onComplete}
    >
      <div className="overflow-hidden relative">
         <motion.h1
            className="font-display text-4xl md:text-7xl font-bold text-white tracking-tight"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
         >
            Prajeeth Channa
         </motion.h1>
         {/* Accent line revealing */}
         <motion.div
            className="absolute bottom-0 left-0 h-2 bg-accent"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.8, duration: 0.8, ease: "circOut" }}
         />
      </div>
    </motion.div>
  );
};

export default function Page() {
  const [showIntro, setShowIntro] = useState(true);

  // Refs for parallax sections
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const techStackRef = useRef(null);
  const workRef = useRef(null);
  const contactRef = useRef(null);

  // Scroll to top on page load/reload
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Hero section parallax with smooth spring - minimal movement for foreground
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroTextYRaw = useTransform(heroScrollProgress, [0, 1], [0, -30]); // Foreground - moves less
  const heroButtonYRaw = useTransform(heroScrollProgress, [0, 1], [0, -50]); // Slightly more
  const heroOpacityRaw = useTransform(heroScrollProgress, [0, 0.5, 1], [1, 0.5, 0]); // Fade out as scrolling away

  const heroTextY = useSpring(heroTextYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const heroButtonY = useSpring(heroButtonYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const heroOpacity = useSpring(heroOpacityRaw, { stiffness: 50, damping: 20, mass: 0.5 });

  // About section parallax - content in foreground moves less
  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });
  const aboutHeadingYRaw = useTransform(aboutScrollProgress, [0, 1], [50, -50]); // Foreground
  const aboutContentYRaw = useTransform(aboutScrollProgress, [0, 1], [80, -80]); // Mid-ground

  const aboutHeadingY = useSpring(aboutHeadingYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const aboutContentY = useSpring(aboutContentYRaw, { stiffness: 50, damping: 20, mass: 0.5 });

  // Tech Stack section parallax
  const { scrollYProgress: techStackScrollProgress } = useScroll({
    target: techStackRef,
    offset: ["start end", "end start"]
  });
  const techStackHeadingYRaw = useTransform(techStackScrollProgress, [0, 1], [50, -50]);
  const techStackContentYRaw = useTransform(techStackScrollProgress, [0, 1], [80, -80]);

  const techStackHeadingY = useSpring(techStackHeadingYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const techStackContentY = useSpring(techStackContentYRaw, { stiffness: 50, damping: 20, mass: 0.5 });

  // Work section parallax - cards move more than heading
  const { scrollYProgress: workScrollProgress } = useScroll({
    target: workRef,
    offset: ["start end", "end start"]
  });
  const workHeadingYRaw = useTransform(workScrollProgress, [0, 1], [40, -40]); // Foreground
  const workCardsYRaw = useTransform(workScrollProgress, [0, 1], [70, -70]); // Background - moves more

  const workHeadingY = useSpring(workHeadingYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const workCardsY = useSpring(workCardsYRaw, { stiffness: 50, damping: 20, mass: 0.5 });

  // Contact section parallax
  const { scrollYProgress: contactScrollProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  });
  const contactHeadingYRaw = useTransform(contactScrollProgress, [0, 1], [40, -40]); // Foreground
  const contactContentYRaw = useTransform(contactScrollProgress, [0, 1], [70, -70]); // Background

  const contactHeadingY = useSpring(contactHeadingYRaw, { stiffness: 50, damping: 20, mass: 0.5 });
  const contactContentY = useSpring(contactContentYRaw, { stiffness: 50, damping: 20, mass: 0.5 });

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroOverlay onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-surface-50"
      >
        {/* Clean grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E5E5_1px,transparent_1px),linear-gradient(to_bottom,#E5E5E5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showIntro ? 4.5 : 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">Scroll</span>

          {/* Circle with downward chevron moving together */}
          <motion.div
            animate={{
              y: [0, 10, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-10 h-10 border-2 border-secondary/40 rounded-full flex items-center justify-center shadow-lg hover:border-accent hover:shadow-xl transition-all"
          >
            <ChevronDown className="w-5 h-5 text-secondary" />
          </motion.div>

          {/* Accent indicator at bottom */}
          <div className="w-[2px] h-2 bg-accent" />
        </motion.div>

        <div className="max-w-6xl mx-auto z-10 text-center relative">
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: showIntro ? 3.2 : 0.2, duration: 1, ease: "easeOut" }}
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-dark opacity-20"
           />

          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: showIntro ? 3.3 : 0.3, duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: showIntro ? 3.3 : 0.3, duration: 0.8 }}
              className="inline-block mb-8 px-4 py-2 border border-dark rounded-full bg-white shadow-sm"
            >
                <span className="text-xs font-bold tracking-widest uppercase text-dark flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                  Available for new projects
                </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: showIntro ? 3.4 : 0.4, duration: 0.8 }}
              className="font-display font-bold text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.9] tracking-tight text-dark"
            >
              Full Stack<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-dark to-secondary relative inline-block pb-2">
                Developer
                <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: showIntro ? 3.8 : 0.8, duration: 0.8 }}
                    className="absolute bottom-4 left-0 h-6 bg-accent/20 -z-10 -rotate-1"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: showIntro ? 3.5 : 0.5, duration: 0.8 }}
              className="text-secondary text-lg md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
            >
              I build digital products with precise engineering and
              <span className="text-dark font-semibold border-b-2 border-accent/50 mx-1">impactful design</span>.
            </motion.p>
          </motion.div>

          <motion.div
            style={{ y: heroButtonY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: showIntro ? 3.7 : 0.7, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <a
              href="#work"
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-dark text-white font-bold rounded-none hover:bg-accent transition-all duration-300 shadow-xl shadow-dark/10"
            >
              View Selected Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex gap-8 px-6">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-secondary hover:text-accent transition-all hover:-translate-y-1">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About / Skills Section */}
      <motion.section
        ref={aboutRef}
        id="about"
        className="relative min-h-screen flex items-center justify-center px-6 bg-white border-t border-secondary/10 overflow-hidden"
      >
        {/* Background decorative grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F5F5_1px,transparent_1px),linear-gradient(to_bottom,#F5F5F5_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-50 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          {/* Header with decorative element */}
          <motion.div
            style={{ y: aboutHeadingY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="relative inline-block mb-8">
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight text-dark">
                  Background &<br/>
                  <span className="text-accent">Expertise.</span>
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '60%' }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-1 bg-accent/20"
              />
            </div>

            {/* Professional summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="max-w-5xl"
            >
              <p className="text-dark text-base md:text-lg leading-relaxed border-l-2 border-accent/30 pl-6">
                  Graduate student in Computer Science at <span className="font-semibold text-dark">Georgia State University</span> with <span className="font-semibold text-accent">2+ years</span> of professional experience
                  developing full-stack web applications, cloud-native solutions, and scalable enterprise systems. Proficient in <span className="font-semibold">Java,
                  JavaScript, React.js, Node.js, and Python</span>, with hands-on expertise across <span className="font-semibold text-accent">AWS, Azure, and GCP</span>. Skilled
                  in building responsive user interfaces, RESTful APIs, and automated CI/CD pipelines. Experienced in EdTech,
                  financial services, and MLOps workflows, consistently delivering solutions that enhance system performance,
                  reliability, and user engagement. Seeking software engineering opportunities to apply technical expertise and
                  problem-solving skills toward creating innovative, high-impact solutions.
              </p>
            </motion.div>

            {/* Stats section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-5xl"
            >
              {[
                { value: '2+', label: 'Years Experience' },
                { value: '5', label: 'Certifications' },
                { value: '10+', label: 'Technologies' },
                { value: '100%', label: 'Commitment' }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                  className="text-center p-4 bg-white border border-secondary/10 hover:border-accent/50 transition-all group"
                >
                  <div className="text-3xl md:text-4xl font-bold text-accent font-display group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-secondary font-medium mt-2 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: aboutContentY }}
            className="grid md:grid-cols-2 gap-16 items-start mb-24"
          >
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
             >
                <h3 className="text-xs font-bold text-dark uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-accent"></span>
                  Philosophy
                </h3>
                <p className="text-secondary text-xl leading-relaxed mb-6 font-light">
                    My approach is rooted in the belief that code should be as clean as the design it powers.
                </p>
                <p className="text-secondary text-lg leading-relaxed">
                    Specializing in the React ecosystem, I bridge the gap between complex backend logic and fluid frontend interactivity.
                </p>
             </motion.div>
             <div className="grid grid-cols-2 gap-4">
                {SKILLS.slice(0, 4).map((skill, i) => (
                    <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.15 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-surface-50 p-8 border border-secondary/10 hover:border-accent hover:shadow-lg transition-all group cursor-pointer"
                    >
                        <motion.div
                          whileHover={{ rotate: 5, scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <skill.icon className="w-8 h-8 text-dark group-hover:text-accent mb-4 transition-colors" />
                        </motion.div>
                        <h3 className="text-dark font-bold font-display text-lg">{skill.name}</h3>
                    </motion.div>
                ))}
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-xs font-bold text-dark uppercase tracking-widest mb-8 pb-4 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-accent"></span>
              Technical Arsenal
              <span className="flex-1 h-[1px] bg-secondary/10"></span>
            </h3>
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
            >
                {SKILLS.map((skill) => (
                <motion.div
                    key={skill.name}
                    variants={item}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-5 py-2 bg-white border border-secondary/20 text-secondary text-sm font-medium hover:text-white hover:bg-dark hover:border-dark hover:shadow-md transition-all cursor-default"
                >
                    {skill.name}
                </motion.div>
                ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator to next section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 cursor-pointer"
          onClick={() => document.getElementById('techstack')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 h-8 border-2 border-secondary/40 rounded-full flex items-center justify-center hover:border-accent transition-all"
          >
            <ChevronDown className="w-4 h-4 text-secondary" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Tech Stack Section */}
      <motion.section
        ref={techStackRef}
        id="techstack"
        className="relative min-h-screen flex items-center justify-center px-6 bg-surface-50 border-t border-secondary/10 overflow-hidden"
      >
        {/* Background decorative grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E5E5_1px,transparent_1px),linear-gradient(to_bottom,#E5E5E5_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10 py-24">
          {/* Header */}
          <motion.div
            style={{ y: techStackHeadingY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="relative inline-block mb-8">
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight text-dark">
                My Tech<br/>
                <span className="text-accent">Stack.</span>
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '50%' }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-1 bg-accent/20"
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-secondary text-lg max-w-2xl"
            >
              Technologies and tools I work with to build modern, scalable applications.
            </motion.p>
          </motion.div>

          {/* Tech Stack Categories */}
          <motion.div
            style={{ y: techStackContentY }}
            className="space-y-16"
          >
            {TECH_STACK.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              >
                {/* Category Header */}
                <h3 className="text-xs font-bold text-dark uppercase tracking-widest mb-8 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-accent"></span>
                  {category.category}
                </h3>

                {/* Tech Grid */}
                <motion.div
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
                >
                  {category.items.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      variants={item}
                      whileHover={{ y: -8, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="group bg-white border border-secondary/10 p-8 flex flex-col items-center justify-center gap-4 hover:border-accent hover:shadow-xl transition-all cursor-pointer"
                    >
                      <div className="w-16 h-16 flex items-center justify-center">
                        <img
                          src={tech.logo}
                          alt={tech.name}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <span className="text-dark font-semibold text-sm text-center group-hover:text-accent transition-colors">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator to next section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 cursor-pointer"
          onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 h-8 border-2 border-secondary/40 rounded-full flex items-center justify-center hover:border-accent transition-all"
          >
            <ChevronDown className="w-4 h-4 text-secondary" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        ref={workRef}
        id="work"
        className="relative py-32 px-6 bg-surface-50 border-t border-secondary/10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            style={{ y: workHeadingY }}
            className="mb-20 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-secondary/10 pb-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-4 text-dark">Selected Works</h2>
            </motion.div>
            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              href="#" className="text-dark hover:text-accent transition-colors font-bold flex items-center gap-2 pb-2"
            >
                View Archive <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.div
            style={{ y: workCardsY }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative flex flex-col h-full"
              >
                <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-white border border-secondary/10">
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500 z-10 mix-blend-multiply" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  />
                  <a
                    href={project.link}
                    className="absolute bottom-0 right-0 p-4 bg-dark text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <ExternalLink className="w-6 h-6" />
                  </a>
                </div>

                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-2xl font-bold text-dark group-hover:text-accent transition-colors">
                    {project.title}
                    </h3>
                </div>
                <p className="text-secondary mb-6 line-clamp-3 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-bold uppercase tracking-wider text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Footer / Contact */}
      <motion.section
        ref={contactRef}
        id="contact"
        className="relative py-32 px-6 bg-dark text-white overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.h2
            style={{ y: contactHeadingY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl md:text-8xl font-bold mb-12 tracking-tighter leading-none"
          >
            Let&apos;s start a <br />
            <span className="text-accent">conversation.</span>
          </motion.h2>

          <motion.div
            style={{ y: contactContentY }}
            className="grid md:grid-cols-2 gap-16"
          >
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
             >
                <p className="text-xl text-secondary mb-8 max-w-md">
                    I&apos;m currently available for freelance projects and open to full-time opportunities.
                </p>
                <a
                    href="mailto:hello@prajeeth.dev"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-dark font-bold text-lg hover:bg-accent hover:text-white transition-all"
                >
                    <Mail className="w-5 h-5" />
                    hello@prajeeth.dev
                </a>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2, duration: 0.6 }}
               className="flex flex-col gap-4"
             >
                <h3 className="text-sm font-bold text-secondary uppercase tracking-widest">Connect</h3>
                <a href="#" className="text-2xl font-display hover:text-accent transition-colors">LinkedIn</a>
                <a href="#" className="text-2xl font-display hover:text-accent transition-colors">GitHub</a>
                <a href="#" className="text-2xl font-display hover:text-accent transition-colors">Twitter</a>
             </motion.div>
          </motion.div>

          <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-secondary">
            <p>© {new Date().getFullYear()} Prajeeth Channa.</p>
            <p>Designed & Engineered with <span className="text-accent">♥</span></p>
          </div>
        </div>
      </motion.section>
    </>
  );
}