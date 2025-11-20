"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./providers";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  summary: string;
  specs: { label: string; value: string }[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { t } = useLanguage();

  const projects: Project[] = [
    {
      id: 1,
      title: "YMovies",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
      summary: "A comprehensive platform for film lovers to discover their next favourite movies. Features include personalized recommendations, detailed movie info, and user reviews.",
      specs: [
        { label: t.projects.labels.location, value: "Web App" },
        { label: t.projects.labels.length, value: "Full Stack Dev" },
        { label: t.projects.labels.budget, value: "React / TMDB API" },
        { label: t.projects.labels.year, value: "2024" },
      ],
    },
    {
      id: 2,
      title: "PulsePoint",
      category: "AI Tool",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2073&auto=format&fit=crop",
      summary: "An intelligent news summarizer designed to provide concise, accurate summaries of any article. Leverages NLP to extract key insights for quick consumption.",
      specs: [
        { label: t.projects.labels.location, value: "AI Tool" },
        { label: t.projects.labels.length, value: "Developer" },
        { label: t.projects.labels.budget, value: "Python / NLP" },
        { label: t.projects.labels.year, value: "2024" },
      ],
    },
    {
      id: 3,
      title: "Monday News",
      category: "News Platform",
      image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=2070&auto=format&fit=crop",
      summary: "A curated news platform that aggregates personalized news content, delivering the most relevant stories to users every Monday morning.",
      specs: [
        { label: t.projects.labels.location, value: "Web Platform" },
        { label: t.projects.labels.length, value: "Lead Dev" },
        { label: t.projects.labels.budget, value: "Next.js" },
        { label: t.projects.labels.year, value: "2024" },
      ],
    },
  ];

  return (
    <section id="projects" className="section-padding bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <div className="container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 font-display">{t.projects.title}</h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-xl">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`project-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer relative aspect-4/3 overflow-hidden bg-neutral-200 dark:bg-neutral-800"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA3gAA//9k="
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm p-6">
                  <span className="text-xs font-mono uppercase text-neutral-500 dark:text-neutral-400 mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white flex items-center justify-between font-display">
                    {project.title}
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              className="bg-white dark:bg-neutral-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/50 dark:bg-black/50 rounded-full hover:bg-white dark:hover:bg-black transition-colors text-neutral-900 dark:text-white"
              >
                <X size={24} />
              </button>

              <div className="relative h-[40vh] md:h-[50vh] w-full">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover"
                />
              </div>

              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-1">
                    <span className="text-sm font-mono uppercase text-neutral-500 dark:text-neutral-400 mb-2 block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6 font-display text-neutral-900 dark:text-white">
                      {selectedProject.title}
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-lg">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div className="w-full md:w-72 shrink-0">
                    <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 border-b border-neutral-200 dark:border-neutral-800 pb-2 text-neutral-900 dark:text-white">
                      {t.projects.specs}
                    </h3>
                    <div className="space-y-4">
                      {selectedProject.specs.map((spec) => (
                        <div key={spec.label} className="grid grid-cols-2 gap-4">
                          <span className="text-neutral-500 dark:text-neutral-400 text-sm">{spec.label}</span>
                          <span className="text-neutral-900 dark:text-white font-medium text-sm text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
