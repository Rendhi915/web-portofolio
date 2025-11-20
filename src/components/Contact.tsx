"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import { useLanguage } from "./providers";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-padding bg-neutral-900 dark:bg-black text-white transition-colors duration-300">
      <div className="container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-semibold mb-8 font-display"
            >
              {t.contact.title}
            </motion.h2>
            <p className="text-neutral-400 text-lg mb-12 max-w-md">
              {t.contact.subtitle}
            </p>

            <div className="space-y-6">
              <a
                href="mailto:hello@yerradouani.me"
                className="flex items-center gap-4 text-xl hover:text-neutral-300 transition-colors"
              >
                <Mail className="w-6 h-6" />
                heloo@inicumaporto.com
              </a>
              <div className="flex gap-6 pt-4">
                <a href="https://linkedin.com/in/yerradouani" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://github.com/yerradouani" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm text-neutral-400">{t.contact.form.name}</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-neutral-800 border border-neutral-700 p-3 focus:outline-none focus:border-white transition-colors"
                  placeholder="Yassine Erradouani"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-neutral-400">{t.contact.form.email}</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-neutral-800 border border-neutral-700 p-3 focus:outline-none focus:border-white transition-colors"
                  placeholder="hello@yerradouani.me"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm text-neutral-400">{t.contact.form.message}</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-neutral-800 border border-neutral-700 p-3 focus:outline-none focus:border-white transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="bg-white text-neutral-900 px-8 py-3 font-medium hover:bg-neutral-200 transition-colors w-full md:w-auto"
            >
              {t.contact.form.send}
            </button>
          </motion.form>
        </div>

        <div className="mt-24 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>{t.contact.footer.rights}</p>
          <p>{t.contact.footer.built}</p>
        </div>
      </div>
    </section>
  );
}
