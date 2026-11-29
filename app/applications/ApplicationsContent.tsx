"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { accentButton } from "../layout/shared/buttons";
import { CONTACT } from "../layout/shared/nav-links";
import styles from "./page.module.css";

type Audience = "high-school" | "college";
const audiences: { id: Audience; label: string }[] = [
  { id: "high-school", label: "High school student" },
  { id: "college", label: "College student" },
];

const curriculumLineCounts = [6, 4, 4, 5, 5, 3, 4, 3];
const faqQuestion = "Lorem ipsum dolor sit amet consectetur adipiscing elit atque. Voluptas corrupti fuga eiusmod?";
const faqAnswer = "Lorem ipsum dolor sit amet consectetur adipiscing elit atque. Voluptas corrupti fuga eiusmod nostrud eiusmod id cillum qui deserunt fugiat occaecat assumenda.";

function applicationInquiry(subject: string) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
}

function FrequentlyAskedQuestions({ audience }: { audience: Audience }) {
  return (
    <section aria-labelledby={`faq-heading-${audience}`} className={styles.faqSection}>
      <div className={styles.faqTitle}><h2 id={`faq-heading-${audience}`}>Frequently Asked Questions</h2></div>
      <div className={styles.faqLabels} aria-hidden="true"><span>Q</span><span>A</span></div>
      <dl className={styles.faqList}>
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className={styles.faqRow}>
            <dt>{faqQuestion}</dt>
            <dd><p>{faqAnswer}</p>{index === 2 && <p>{faqAnswer}</p>}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function CurriculumWeek({ week, lineCount }: { week: number; lineCount: number }) {
  const [open, setOpen] = useState(false);
  const detailsId = `week-${week}-details`;

  return (
    <li className={styles.week}>
      <div className={styles.weekCard} data-open={open}>
        <h3>
          <button type="button" className={styles.weekToggle} aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)}>
            Week {week}
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 6l4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </h3>
        <div id={detailsId} className={styles.weekDetails}>
          <div className={styles.weekDetailsInner}>
            <div className={styles.weekBody}>
              {Array.from({ length: lineCount }, (_, line) => <p key={line}>description description</p>)}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function CollegeContent() {
  return (
    <>
      <div className={styles.heroStatement}>
        <p>Are you a student interested in and helping teach and empower young entrepreneurs?</p>
      </div>
      <section aria-labelledby="team-heading">
        <div className={styles.teamHeader}>
          <div>
            <h2 id="team-heading">The YEP Team</h2>
            <p className={styles.teamLead}>No entrepreneurship required!<br />We are hiring for all positions!</p>
          </div>
          <div className={styles.teamApply}>
            <a className={`${accentButton} ${styles.applyButton}`} href={applicationInquiry("College student team application")}>Apply</a>
            <p>Applications are rolling!&nbsp; APPLY BY: September 12th, 2026</p>
          </div>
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

function HighSchoolContent() {
  return (
    <>
      <div className={`${styles.heroStatement} ${styles.highSchoolStatement}`}>
        <p>Are you a high school student interested in starting your own business?</p>
      </div>
      <section aria-labelledby="incubator-heading" className={styles.incubatorSection}>
        <h2 id="incubator-heading">YEP Fall Incubator</h2>
        <div className={styles.incubator}>
          <div className={`${styles.photoPlaceholder} ${styles.incubatorPhoto}`} aria-hidden="true" />
          <div className={styles.incubatorCopy}>
            <p>NO entrepreneurship experience required!</p>
            <p>Our semester incubator is an 8-10 week program that teaches entrepreneurship concepts and skills, helping students start their own ventures. We bring in guest speakers and provide venture support!</p>
            <p>Our program culminates in a Sales Night where our students pitch their ventures they worked on in the program!</p>
            <div className={styles.programApplications}>
              <div>
                <p>No prior entrepreneurship experience?</p>
                <a className={`${accentButton} ${styles.applyButton}`} href={applicationInquiry("YEP 1.0 application")}>Apply for YEP 1.0</a>
              </div>
              <div>
                <p>Already started a business and want to scale it?</p>
                <a className={`${accentButton} ${styles.applyButton}`} href={applicationInquiry("YEP 2.0 application")}>Apply for YEP 2.0</a>
              </div>
            </div>
            <p className={styles.studentDeadline}>APPLY BY:&nbsp; September 16th, 2026</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="curriculum-heading" className={styles.curriculumSection}>
        <h2 id="curriculum-heading">Our Curriculum</h2>
        <ol className={styles.timeline}>
          {curriculumLineCounts.map((lineCount, index) => (
            <CurriculumWeek key={index} week={index + 1} lineCount={lineCount} />
          ))}
        </ol>
      </section>
    </>
  );
}

export default function ApplicationsContent() {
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
          {option.id === "college" ? <CollegeContent /> : <HighSchoolContent />}
          <FrequentlyAskedQuestions audience={option.id} />
        </div>
      ))}
    </div>
  );
}
