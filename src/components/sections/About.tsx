"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { useContent } from "@/components/i18n/ContentProvider";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { EducationTimeline } from "@/components/ui/EducationTimeline";

const SPEC_KIT_URL =
  "https://github.com/panaversity/spec-kit-plus/tree/4eea6aeca52814cd2f08a89e6351f9a6b4223ebb";

export function About() {
  const { personal, ui } = useContent();
  const [imgOk, setImgOk] = useState(true);
  const bioParts = personal.aboutBio.split("Spec-Kit Plus");

  return (
    <FadeInSection id="about" className="py-24">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <SectionHeader title={ui.about.title} kanji={ui.about.accent} />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[240px_1fr]">
          <div className="flex justify-center md:justify-start">
            <m.div
              className="h-60 w-60"
              initial={{ opacity: 0, rotateY: -70, scale: 0.85, transformPerspective: 900 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <TiltCard max={{ x: 10, y: 14 }}>
                <div className="portrait h-60 w-60">
                  <span className="portrait-ring" aria-hidden />
                  {imgOk ? (
                    <Image
                      src="/qas.jpg"
                      alt={ui.about.portrait}
                      width={240}
                      height={240}
                      priority={false}
                      className="relative h-full w-full rounded-2xl object-cover"
                      onError={() => setImgOk(false)}
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="relative h-full w-full rounded-2xl bg-gradient-to-br from-[var(--color-accent-pink)] via-[var(--color-accent-purple)] to-[var(--color-accent-cyan)]"
                    />
                  )}
                  <span className="portrait-shine" aria-hidden />
                </div>
              </TiltCard>
            </m.div>
          </div>
          <div className="flex flex-col gap-8">
            <p className="text-base leading-relaxed text-[var(--color-text)] md:text-lg">
              {bioParts.map((part, i) => (
                <Fragment key={i}>
                  {part}
                  {i < bioParts.length - 1 ? (
                    <a
                      href={SPEC_KIT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-accent-purple)] underline-offset-4 hover:underline hover:text-[var(--color-accent-pink)]"
                    >
                      Spec-Kit Plus
                    </a>
                  ) : null}
                </Fragment>
              ))}
            </p>
            <EducationTimeline entries={personal.education} />
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
