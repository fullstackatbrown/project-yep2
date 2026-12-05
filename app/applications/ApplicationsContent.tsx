"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { accentButton } from "../layout/shared/buttons";
import { collegeCopy, highSchoolCopy, type Faq } from "./applications-copy";
import type { ApplicationsContent as Content, CurriculumWeek } from "./applications-types";
import styles from "./page.module.css";

type Audience = "high-school" | "college";
const audiences: { id: Audience; label: string }[] = [
  { id: "high-school", label: "High school student" },
  { id: "college", label: "College student" },
];

/** Application forms open in a new tab so the page stays open behind them. */
function linkProps(href: string) {
  return /^https?:\/\//.test(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}

function FrequentlyAskedQuestions({ audience, faqs }: { audience: Audience; faqs: Faq[] }) {
  return (
    <section aria-labelledby={`faq-heading-${audience}`} className={styles.faqSection}>
      <div className={styles.faqTitle}><h2 id={`faq-heading-${audience}`}>Frequently Asked Questions</h2></div>
      <div className={styles.faqLabels} aria-hidden="true"><span>Q</span><span>A</span></div>
      <dl className={styles.faqList}>
        {faqs.map((faq) => (
          <div key={faq.question} className={styles.faqRow}>
            <dt>{faq.question}</dt>
            <dd><p>{faq.answer}</p></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function CurriculumItem({ week, content }: { week: number; content: CurriculumWeek }) {
  const [open, setOpen] = useState(false);
  const pointerType = useRef("");
  const detailsId = `week-${week}-details`;

  // A mouse opens the week while hovering. Touch and keyboard can't hover, so a tap or
  // Enter/Space still toggles it (a keyboard click has detail 0).
  const hover = (isOpen: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setOpen(isOpen);
  };
  const toggle = (event: MouseEvent) => {
    if (event.detail === 0 || pointerType.current !== "mouse") setOpen(!open);
  };

  return (
    <li className={styles.week}>
      <div className={styles.weekCard} data-open={open} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
        <h3>
          <button
            type="button"
            className={styles.weekToggle}
            aria-expanded={open}
            aria-controls={detailsId}
            onPointerDown={(event) => (pointerType.current = event.pointerType)}
            onClick={toggle}
          >
            Week {week}
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 6l4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </h3>
        <div id={detailsId} className={styles.weekDetails}>
          <div className={styles.weekDetailsInner}>
            <div className={styles.weekBody}>
              {content.title && <p className={styles.weekTitle}>{content.title}</p>}
              {content.description && <p>{content.description}</p>}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function CollegeSection({ content }: { content: Content }) {
  return (
    <>
      <div className={styles.heroStatement}>
        <p>{collegeCopy.header}</p>
      </div>
      <section aria-labelledby="team-heading">
        <div className={styles.teamHeader}>
          <div>
            <h2 id="team-heading">{collegeCopy.sectionTitle}</h2>
            <p className={styles.teamLead}>
              {collegeCopy.description.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}
            </p>
          </div>
          {(content.collegeLink || content.collegeDeadline) && (
            <div className={styles.teamApply}>
              {content.collegeLink && <a className={`${accentButton} ${styles.applyButton}`} {...linkProps(content.collegeLink)}>Apply</a>}
              {content.collegeDeadline && <p>{content.collegeDeadline}</p>}
            </div>
          )}
        </div>
        <div className={styles.gallery} aria-hidden="true">
          <div className={styles.galleryTrack}>
            {[0, 1, 2].map((index) => <div key={index} className={`${styles.photoPlaceholder} ${styles.galleryPhoto}`} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function HighSchoolSection({ content }: { content: Content }) {
  const programs = [
    { prompt: highSchoolCopy.yep1Prompt, label: "Apply for YEP! 1.0", href: content.yep1Link },
    { prompt: highSchoolCopy.yep2Prompt, label: "Apply for YEP! 2.0", href: content.yep2Link },
  ].filter((program) => program.href);

  return (
    <>
      <div className={`${styles.heroStatement} ${styles.highSchoolStatement}`}>
        <p>{highSchoolCopy.header}</p>
      </div>
      <section aria-labelledby="incubator-heading" className={styles.incubatorSection}>
        <h2 id="incubator-heading">{highSchoolCopy.sectionTitle}</h2>
        <div className={styles.incubator}>
          <div className={`${styles.photoPlaceholder} ${styles.incubatorPhoto}`} aria-hidden="true" />
          <div className={styles.incubatorCopy}>
            {highSchoolCopy.description.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {programs.length > 0 && (
              <div className={styles.programApplications}>
                {programs.map((program) => (
                  <div key={program.label}>
                    <p>{program.prompt}</p>
                    <a className={`${accentButton} ${styles.applyButton}`} {...linkProps(program.href!)}>{program.label}</a>
                  </div>
                ))}
              </div>
            )}
            {content.highSchoolDeadline && <p className={styles.studentDeadline}>{content.highSchoolDeadline}</p>}
          </div>
        </div>
      </section>
      <section aria-labelledby="curriculum-heading" className={styles.curriculumSection}>
        <h2 id="curriculum-heading">Our Curriculum</h2>
        <ol className={styles.timeline}>
          {content.curriculum.map((week, index) => (
            <CurriculumItem key={index} week={index + 1} content={week} />
          ))}
        </ol>
      </section>
    </>
  );
}

export default function ApplicationsContent({ content }: { content: Content }) {
  const [audience, setAudience] = useState<Audience>("high-school");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") nextIndex = (index + 1) % audiences.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = audiences.length - 1;
    else return;
    event.preventDefault();
    setAudience(audiences[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className={styles.page} data-audience={audience}>
      <header className={`${styles.intro} ${styles.container}`}><h1>Get involved with YEP</h1></header>
      <div className={`${styles.audiencePicker} ${styles.container}`}>
        <p id="audience-label">I am a...</p>
        <div className={styles.tabs} role="tablist" aria-labelledby="audience-label">
          {audiences.map((option, index) => (
            <button
              key={option.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`tab-${option.id}`}
              aria-selected={audience === option.id}
              aria-controls={`panel-${option.id}`}
              tabIndex={audience === option.id ? 0 : -1}
              onClick={() => setAudience(option.id)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >{option.label}</button>
          ))}
        </div>
      </div>
      {audiences.map((option) => (
        <div
          key={option.id}
          role="tabpanel"
          id={`panel-${option.id}`}
          aria-labelledby={`tab-${option.id}`}
          hidden={audience !== option.id}
          tabIndex={0}
          className={`${styles.panel} ${styles.container}`}
        >
          {option.id === "college" ? <CollegeSection content={content} /> : <HighSchoolSection content={content} />}
          <FrequentlyAskedQuestions audience={option.id} faqs={option.id === "college" ? collegeCopy.faqs : highSchoolCopy.faqs} />
        </div>
      ))}
    </div>
  );
}
