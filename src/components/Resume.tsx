"use client";

import { motion } from "framer-motion";
import { Download, Award, GraduationCap } from "lucide-react";
import { useLanguage } from "./providers";

export default function Resume() {
  const { t } = useLanguage();

  return (
    <section id="resume" className="section-padding bg-white dark:bg-neutral-900 transition-colors duration-300">
      <div className="container-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-2 font-display">{t.resume.title}</h2>
            <p className="text-neutral-500 dark:text-neutral-400">{t.resume.subtitle}</p>
          </div>
          <a
            href="/resume.pdf"
            className="flex items-center gap-2 px-6 py-3 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-neutral-900 dark:text-white"
          >
            <Download size={18} />
            <span>{t.resume.download}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-neutral-400" />
              <h3 className="text-xl font-semibold font-display">{t.resume.education}</h3>
            </div>
            <div className="space-y-8 border-l border-neutral-200 dark:border-neutral-800 pl-8 ml-3">
              <div className="relative">
                <div className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <h4 className="text-lg font-medium text-neutral-900 dark:text-white">Data Science & Analytics</h4>
                <p className="text-neutral-600 dark:text-neutral-400">University of Ibn Zohr</p>
                <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-1">2024 - Present</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <h4 className="text-lg font-medium text-neutral-900 dark:text-white">ALX Data Science Program</h4>
                <p className="text-neutral-600 dark:text-neutral-400">ALX Africa</p>
                <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-1">2023 - Present</p>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-neutral-400" />
              <h3 className="text-xl font-semibold font-display">{t.resume.certifications}</h3>
            </div>
            <div className="space-y-6">
              <div className="p-6 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <h4 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">Data Science Professional</h4>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">ALX / Holberton School</p>
              </div>
              <div className="p-6 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <h4 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">Meta Back-End Developer</h4>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">Coursera</p>
              </div>
              <div className="p-6 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <h4 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">Advanced Python & SQL</h4>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">HackerRank</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
