import React, {useState} from 'react';
import Layout from '@theme/Layout';
import styles from './resume.module.css';

const ICONS = {
  mail: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
    </svg>
  ),
};

const EXPERIENCE = [
  {
    company: 'Zoom',
    role: 'Front-End Developer',
    location: 'Wuhan, China',
    period: 'Aug 2024 – Sep 2026',
    bullets: [
      'Worked as a Front-End Engineer on the real-time collaborative data table team, independently delivering high-value core modules such as Button Column, Jira Link Table, and user-behavior analytics instrumentation.',
      'Collaborated with cross-functional teammates to implement AI integration features for the data table product.',
    ],
  },
  {
    company: 'NIO',
    role: 'Full-Stack Developer',
    location: 'Beijing, China',
    period: 'Aug 2022 – Nov 2023',
    bullets: [
      'Designed and built an internal navigation SDK end-to-end, using LitElement on the front end and Node.js for backend configuration.',
      'Integrated the SDK with 5+ internal systems to enable cross-system navigation association and seamless system switching for downstream consumers.',
      'Owned requirement iterations and delivery for two full-stack projects built with Vue, ElementUI, and Express, backed by MongoDB, Redis, and Elasticsearch for persistence and search.',
    ],
  },
  {
    company: 'Xiaomi Inc.',
    role: 'Front-End Developer',
    location: 'Beijing, China',
    period: 'Mar 2017 – Aug 2022',
    bullets: [
      'Took full ownership of an intelligent decision-making platform, implementing rule configuration management and visual process editing features to improve efficiency for internal decision-makers.',
      'Drove team engineering standardization by developing reusable components, defining project specifications, and creating automation scripts for business module generation, reducing repetitive development work.',
    ],
  },
  {
    company: 'Kingsoft Office',
    role: 'Front-End Developer',
    location: 'Beijing, China',
    period: 'Sep 2015 – Mar 2017',
    bullets: [
      'Developed WPS Classic Course front ends across H5, PC Web, and WeChat Mini-Program platforms.',
      'Built interactive UI components and ensured cross-platform compatibility for course business scenarios.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'Zoom Data Table Editor',
    bullets: [
      'Architected an in-house user-behavior tracking SDK with standardized event schemas, optimized reporting strategies, and automatic plus manual tracking modes, unifying data collection and eliminating duplicate tracking work across teams.',
      'Delivered advanced mobile table capabilities (sorting, filtering, grouping, column visibility) by reusing core PC-side data logic for consistent behavior across mobile and desktop platforms.',
      'Contributed to Table Agent, an AI table assistant, defining custom operation protocols with autonomous execution, runtime validation, and exception handling for natural-language-driven table management.',
      'Built the Jira-linked table view with Jira action automation, letting users sync, update, and create Jira issues directly inside the data table.',
      'Implemented Button Column, Dashboard View, multi-table, and other modules to extend overall product functionality.',
    ],
  },
  {
    name: 'EOL Server',
    bullets: [
      'Took end-to-end ownership of a factory workshop equipment inspection system that guarantees vehicle quality and functionality before roll-off, covering requirement review, page design, and feature implementation.',
      'Extended AntV/X6 to build an electrolysis process editor with custom toolbars, component dragging, and attribute configuration for generating protocol-compliant workflows, plus XML parsing to render process diagrams with full node configuration.',
    ],
  },
  {
    name: 'BDP',
    bullets: [
      'Built a full-stack service platform for after-sales staff to manage and query business data, independently owning the full lifecycle from user-facing frontend interfaces to backend data forwarding and persistent storage.',
      'Applied for virtual server resources, deployed and configured Logstash to consume uploaded bd2 logs, and ingested records into Elasticsearch for subsequent query and analysis.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Master of Science in Computer Science and Technology',
    school: 'Northeast Petroleum University',
    period: 'Sep 2012 – Jul 2015',
  },
  {
    degree: 'Bachelor of Science in Electronic Information Science and Technology',
    school: 'Northeast Petroleum University',
    period: 'Sep 2008 – Jul 2012',
  },
];

const SKILLS = [
  {label: 'Languages & Web', text: 'JavaScript, TypeScript, HTML5, CSS3, Modern ECMAScript'},
  {label: 'Front-end', text: 'React, Vue2, Vue3, framework internals'},
  {label: 'Back-end & Storage', text: 'Node.js, Express, MySQL, MongoDB, Redis, Elasticsearch'},
  {label: 'AI Tools', text: 'Proficient with AI coding tools: Codex, Claude, Cursor'},
  {label: 'Tools & Others', text: 'Git, Nginx, Docker · English (reading & writing)'},
];

function SectionTitle({children}) {
  return <h2 className={styles.sectionTitle}>{children}</h2>;
}

function ExperienceItem({item}) {
  return (
    <li className={styles.timelineItem}>
      <span className={styles.timelineDot} />
      <h3 className={styles.itemTitle}>
        {item.role} <span className={styles.itemSub}>· {item.company}</span>
      </h3>
      <div className={styles.meta}>
        <span>{item.location}</span>
        <span className={styles.metaDot}>•</span>
        <span>{item.period}</span>
      </div>
      <ul className={styles.bullets}>
        {item.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </li>
  );
}

function ProjectItem({project}) {
  return (
    <div className={styles.projectItem}>
      <h3 className={styles.projectName}>{project.name}</h3>
      <ul className={styles.bullets}>
        {project.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function ResumeHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerText}>
        <h1 className={styles.name}>Congcong Bi</h1>
        <p className={styles.title}>Senior Front-End Developer / Full-Stack Developer</p>
        <div className={styles.contact}>
          <a className={styles.contactItem} href="mailto:bicongcong8866@gmail.com">
            {ICONS.mail}
            <span>bicongcong8866@gmail.com</span>
          </a>
          <a
            className={styles.contactItem}
            href="https://github.com/bixiaocong"
            target="_blank"
            rel="noreferrer"
          >
            {ICONS.github}
            <span>github.com/bixiaocong</span>
          </a>
          <span className={styles.contactItem}>
            {ICONS.pin}
            <span>Beijing / Wuhan, China</span>
          </span>
        </div>
      </div>
    </header>
  );
}

async function exportPdf() {
  const card = document.getElementById('resume-card');
  if (!card) return;
  card.classList.add(styles.exportMode);
  try {
    const {default: html2pdf} = await import('html2pdf.js');
    await html2pdf()
      .set({
        margin: 0,
        filename: 'Congcong_Bi_Resume.pdf',
        image: {type: 'jpeg', quality: 0.95},
        html2canvas: {scale: 2, backgroundColor: '#ffffff', logging: false},
        jsPDF: {unit: 'mm', format: 'a4', orientation: 'portrait'},
        pagebreak: {
          mode: ['css', 'legacy'],
          avoid: [`.${styles.timelineItem}`, `.${styles.projectItem}`, `.${styles.header}`],
        },
      })
      .from(card)
      .save();
  } catch (e) {
    console.error('PDF export failed:', e);
  } finally {
    card.classList.remove(styles.exportMode);
  }
}

export default function Resume() {
  const [exporting, setExporting] = useState(false);

  const onExport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await exportPdf();
    } finally {
      setExporting(false);
    }
  };

  return (
    <Layout title="简历 Resume" description="Congcong Bi — Senior Front-End Developer / Full-Stack Developer">
      <main className={styles.page}>
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.exportBtn}
            onClick={onExport}
            disabled={exporting}
          >
            {ICONS.download}
            <span>{exporting ? '正在生成 PDF…' : '导出 PDF'}</span>
          </button>
        </div>

        <div id="resume-card" className={styles.resume}>
          <ResumeHeader />

          <div className={styles.main}>
            <section className={styles.section}>
              <SectionTitle>Experience</SectionTitle>
              <ul className={styles.timeline}>
                {EXPERIENCE.map((item) => (
                  <ExperienceItem key={item.company} item={item} />
                ))}
              </ul>
            </section>

            <section className={styles.section}>
              <SectionTitle>Projects</SectionTitle>
              {PROJECTS.map((p) => (
                <ProjectItem key={p.name} project={p} />
              ))}
            </section>

            <section className={styles.section}>
              <SectionTitle>Skills</SectionTitle>
              <div className={styles.skillsGrid}>
                {SKILLS.map((g) => (
                  <div key={g.label} className={styles.skillRow}>
                    <span className={styles.skillLabel}>{g.label}:</span>{' '}
                    <span className={styles.skillText}>{g.text}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <SectionTitle>Education</SectionTitle>
              {EDUCATION.map((e) => (
                <div key={e.degree} className={styles.eduLine}>
                  <span className={styles.eduDegree}>{e.degree}</span>
                  <span className={styles.eduMeta}>
                    {e.school} · {e.period}
                  </span>
                </div>
              ))}
            </section>
          </div>
        </div>
      </main>
    </Layout>
  );
}
