import React from 'react';
import Layout from '@theme/Layout';
import './resume-home.css';

export default function Home() {
  return (
    <Layout
      title="Bi Congcong — Senior Frontend Engineer"
      description="Resume of Bi Congcong, a Senior Frontend Engineer with 11 years of web development experience.">
      <div className="resume-root">
        <div className="page">

          <header>
            <div className="left">
              <div className="name">Bi Congcong</div>
              <div className="title">Senior Frontend Engineer</div>
            </div>
            <div className="contact">
              <div><span className="label">Phone:</span><span className="value">13691564328</span></div>
              <div><span className="label">Email:</span><span className="value">bicongcong88@163.com</span></div>
              <div><span className="label">Hometown:</span><span className="value">Hengshui, Hebei</span></div>
              <div><span className="label">Experience:</span><span className="value">11 years of web development</span></div>
            </div>
          </header>

          <div className="rule" />

          <section>
            <h2>Professional Skills</h2>

            <div className="skill">
              <div className="skill-title">Frontend Fundamentals &amp; Frameworks</div>
              <div className="skill-body">
                Proficient in JavaScript / TypeScript with deep knowledge of browser rendering mechanisms and performance-optimization principles. Skilled in React and Vue2 / Vue3, with a solid grasp of mainstream frameworks&rsquo; reactivity systems, component architecture, and update scheduling. Experienced in architecture design and module development for complex frontend applications.
              </div>
            </div>

            <div className="skill">
              <div className="skill-title">Engineering &amp; Standardization</div>
              <div className="skill-body">
                Familiar with build tools such as Webpack, Vite, and Rollup and their Plugin / Loader mechanisms, with experience building engineering systems, scaffolding, and abstracting complex business modules. Hands-on with Monorepo practices; able to drive standardization of code style, module boundaries, and development workflows.
              </div>
            </div>

            <div className="skill">
              <div className="skill-title">Server-Side &amp; Full-Stack</div>
              <div className="skill-body">
                Familiar with Node.js / Express server-side development, with experience in RESTful API design and frontend&ndash;backend collaboration. Knowledgeable in data storage and retrieval technologies including MySQL, MongoDB, Redis, and Elasticsearch.
              </div>
            </div>

            <div className="skill">
              <div className="skill-title">AI Engineering</div>
              <div className="skill-body">
                Proficient with AI coding assistants such as Cursor / Claude / Codex, integrating AI across the entire development lifecycle (coding, refactoring, debugging, and solution research). Through custom Skills and prompt templates, standardizes coding conventions, debugging patterns, and repetitive work &mdash; covering code review, test generation, and documentation &mdash; to build team-level AI efficiency workflows.
              </div>
            </div>
          </section>

          <section>
            <h2>Projects</h2>

            <div className="project">
              <div className="project-head">
                <span className="project-title">Online Table &mdash; Real-time Collaborative Editing</span>
                <span className="company">Zoom Shumu Software</span>
                <span className="date">2024.08 &ndash; 2026.09</span>
              </div>
              <div className="tech"><b>Tech Stack:</b> TypeScript, React, Monorepo, WebSocket, IndexedDB</div>
              <div className="desc">
                A multi-user real-time collaborative spreadsheet (benchmarked against Notion Database / Airtable) supporting data entry, statistics, formula calculation, and chart analysis, with strict requirements for rendering smoothness, low collaboration latency, and formula accuracy. Core challenge: a single user operation must remain consistent across five layers &mdash; model, collaboration, routing, computation, and rendering.
              </div>
              <ul className="bullets">
                <li>Led the user-behavior tracking SDK: unified the event model and field specifications, encapsulated automatic / manual tracking capabilities, and designed batch reporting + failure retry + offline compensation strategies &mdash; consolidating tracking from repeated per-business-line development into a one-time integration.</li>
                <li>Owned the Table Agent frontend interaction layer: rendered and displayed LLM responses (text, structured tool calls, and data results), with custom visualization for defined tool calls. Developed a mini-table component with interactive linkage to the main table, visualizing AI-generated operation results and integrating them into the main table data pipeline.</li>
                <li>Led mobile capability completion for the table: extracted a shared core data layer across PC / mobile (sorting, filtering, grouping, column visibility), with mobile serving only as a view projection &mdash; ensuring consistent behavior and data across platforms and avoiding duplicated logic.</li>
                <li>Implemented the Jira Table linked view and Jira Action automation: established bidirectional data sync between Data Table and Jira, supporting sync / edit / create of Jira items within the table to consolidate cross-system collaboration workflows.</li>
                <li>Contributed to core modules including the Button column, Dashboard view, and multi-table architecture evolution: adopted a phased evolution strategy (incremental validation before architecture consolidation) to extend feature boundaries while preserving engineering stability.</li>
              </ul>
            </div>

            <div className="project">
              <div className="project-head">
                <span className="project-title">BDP Management System</span>
                <span className="company">NIO</span>
                <span className="date">2022.09 &ndash; 2023.11</span>
              </div>
              <div className="tech"><b>Tech Stack:</b> Vue2, ElementUI; Express; MongoDB, Redis, Elasticsearch</div>
              <ul className="bullets">
                <li>Completed the role-permission upgrade, decoupling roles from permissions and enabling dynamic configuration for permission management.</li>
                <li>Provisioned virtual server resources to install and configure Logstash, consuming uploaded bd2 log data and storing it into Elasticsearch.</li>
                <li>Completed development and routine maintenance of modules including battery pack management and Tis package management.</li>
              </ul>
            </div>

            <div className="project">
              <div className="project-head">
                <span className="project-title">EOL Server Management System</span>
                <span className="company">NIO</span>
                <span className="date">2022.09 &ndash; 2023.11</span>
              </div>
              <div className="tech"><b>Tech Stack:</b> Vue3, Vite; AntV/X6</div>
              <ul className="bullets">
                <li>Built a secondary development on AntV/X6 to implement an electrolysis process editor. Encapsulated custom toolbars, draggable components, and property configuration to generate protocol-compliant electrolysis processes; parsed XML to generate flow diagrams and complete node configuration.</li>
                <li>Implemented routine business requirements and iterations such as alarm query, FOTA package management, and flashing-result display.</li>
              </ul>
            </div>

            <div className="project">
              <div className="project-head">
                <span className="project-title">Intelligent Decision-Making Platform</span>
                <span className="company">Xiaomi</span>
                <span className="date">2020.05 &ndash; 2022.08</span>
              </div>
              <div className="tech"><b>Tech Stack:</b> Vue2, AntDesign, Webpack, Less, Bpmn.io</div>
              <ul className="bullets">
                <li>Independently owned business requirements and version iterations; later led new graduates in requirement allocation and business development.</li>
                <li>Built a secondary development on bpmn.io to implement visual process editing (custom node properties, extended action bar), fully decoupling product workflows from third-party platforms after launch.</li>
                <li>Implemented complex rule parsing and generation based on @babel/parse / @babel/generator, enabling configuration-driven rule management and reducing configuration error rates.</li>
              </ul>
            </div>

            <div className="project">
              <div className="project-head">
                <span className="project-title">Xiaomi Loan H5</span>
                <span className="company">Xiaomi</span>
                <span className="date">2018.04 &ndash; 2022.08</span>
              </div>
              <div className="tech"><b>Tech Stack:</b> Vue2, Webpack, Less</div>
              <ul className="bullets">
                <li>Owned the complete frontend flow for authentication / disbursement / repayment, supporting product forms such as loan marketplace / pre-qualification / credit-line+, integrating 15+ loan marketplace institutions, 5 pre-qualification institutions, and 4 credit-line+ institutions.</li>
                <li>Established project standards, developed shared components, and automated business-module generation scripts.</li>
                <li>Led configuration-driven auto-generation of contract document pages in the admin console, transforming institution onboarding from manual generation to configuration-based.</li>
                <li>Introduced commitlint to define Git conventions, combined with Prettier + ESLint + husky + lint-staged to implement code-style validation and automatic formatting.</li>
              </ul>
            </div>
          </section>

          <section className="keep">
            <h2>Work Experience</h2>

            <div className="row">
              <span className="org">Zoom Shumu Software</span>
              <span className="role">Frontend Engineer</span>
              <span className="date">2024.08 &ndash; 2026.09</span>
            </div>
            <div className="row">
              <span className="org">NIO</span>
              <span className="role">Full-Stack Engineer</span>
              <span className="date">2022.09 &ndash; 2023.11</span>
            </div>
            <div className="row">
              <span className="org">Xiaomi</span>
              <span className="role">Frontend Engineer</span>
              <span className="date">2018.03 &ndash; 2022.08</span>
            </div>
            <div className="row">
              <span className="org">Kingsoft Office</span>
              <span className="role">Frontend Engineer</span>
              <span className="date">2015.07 &ndash; 2018.03</span>
            </div>
          </section>

          <section className="keep">
            <h2>Education</h2>

            <div className="row edu">
              <span className="org">Northeast Petroleum University</span>
              <span className="role">Master&rsquo;s &middot; Computer Science and Technology</span>
              <span className="date">2012.09 &ndash; 2015.07</span>
            </div>
            <div className="row edu">
              <span className="org">Northeast Petroleum University</span>
              <span className="role">Bachelor&rsquo;s &middot; Electronic Information Science and Technology</span>
              <span className="date">2008.09 &ndash; 2012.07</span>
            </div>
          </section>

          <section className="keep">
            <h2>Summary</h2>
            <div className="summary">
              <p>
                11 years of web development experience, with the past 2 years focused on real-time collaborative spreadsheets. Deep understanding of consistency guarantees in collaboration systems (conflict transformation / offline reconnection / dual-core routing) and performance optimization for large-scale tables (virtual scrolling / incremental computation / render scheduling). A complete closed loop spanning architectural trade-offs, engineering delivery, and observability. Strong ownership mindset, proactively driving standardization and efficiency.
              </p>
            </div>
          </section>

        </div>
      </div>
    </Layout>
  );
}
