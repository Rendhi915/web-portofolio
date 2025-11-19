"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "./providers";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding bg-white dark:bg-neutral-900 transition-colors duration-300 relative">
      <div className="container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Bio & Skills */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-semibold mb-8 font-display"
            >
              {t.about.title.split("Precision")[0]} <br />
              <span className="text-neutral-400 dark:text-neutral-500">Precision {t.about.title.split("Precision")[1]}</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="prose prose-neutral dark:prose-invert prose-lg text-neutral-600 dark:text-neutral-400 mb-12"
            >
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {t.about.skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-neutral-900 dark:text-white w-5 h-5" />
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 md:left-8" />
            <div className="space-y-12">
              {t.about.timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 * index }}
                  className="relative pl-8 md:pl-16"
                >
                  <div className="absolute left-[-5px] md:left-[27px] top-2 w-3 h-3 rounded-full bg-neutral-900 dark:bg-white border-4 border-white dark:border-neutral-900" />
                  <span className="text-sm font-mono text-neutral-500 dark:text-neutral-400 mb-2 block">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-1 font-display">
                    {item.role}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 font-medium mb-2">{item.company}</p>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
