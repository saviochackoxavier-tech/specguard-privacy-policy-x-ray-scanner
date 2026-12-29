"use client";
import { motion } from "framer-motion";
import { IMAGES } from "../lib/images";

const CARDS = [
  {
    src: IMAGES.people,
    alt: "People going about their day",
    title: "Everyday users",
    text: "Most of us tap “I agree” in seconds. SpecGuard shows what you actually agreed to.",
  },
  {
    src: IMAGES.metro,
    alt: "Commuters in a city metro",
    title: "Always on the move",
    text: "Location, device and browsing data follow you around. See who is allowed to keep it.",
  },
  {
    src: IMAGES.business,
    alt: "A small local business storefront",
    title: "Small teams & founders",
    text: "Vet every SaaS vendor before you sign up, and spot billing traps before they bill you.",
  },
];

export default function TrustGallery() {
  return (
    <section className="border-t border-bg-border">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
            Who reads the fine print?
          </p>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            Nobody does. So we built a scanner that does.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group overflow-hidden rounded-2xl border border-bg-border bg-bg-surface"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 grayscale-[30%] transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="mb-1.5 font-sans text-base font-semibold text-slate-100">{card.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-slate-400">{card.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
