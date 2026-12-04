import { FiFileText } from 'react-icons/fi'
import Reflection from './Reflection.jsx'
import { TagNotes } from './Tags.jsx'

const AS_OF = 'Dec 3, 2026'

// SMART goals from Module 3. status: 'done' | 'on-track' | 'behind' | 'not-started'
const competencies = [
  {
    name: 'Critical Thinking and Problem Solving',
    goals: [
      {
        goal: 'Solve problems on my own first, and log one problem and my steps each week.',
        due: 'Jan 1, 2027',
        status: 'behind',
        pct: 50,
        count: 'About half logged',
        progress:
          'I now give a bug a real attempt first: reading the error, checking the docs and testing a fix before asking. When I do ask, I bring what I already tried.',
      },
      {
        goal: 'Reflect on 2 mistakes I got feedback on, and how to prevent them next time.',
        due: 'Jan 1, 2027',
        status: 'on-track',
        pct: 50,
        count: '1 of 2',
        progress:
          'A change of mine needed rework after review because I had not checked how it fit the rest of the code. I now read the surrounding code before I start.',
      },
    ],
  },
  {
    name: 'Agility and Adaptability',
    goals: [
      {
        goal: 'Take on one unfamiliar task every week and write down what I learned.',
        due: 'Jan 1, 2027',
        status: 'on-track',
        count: 'Every week so far',
        progress:
          'Fine-tuning a computer vision model was new to me when I started. Taking it on taught me to audit image data, and the model reached 98% test accuracy.',
      },
      {
        goal: 'Adjust my schedule when priorities change, and log one example a week.',
        due: 'Dec 1, 2026',
        status: 'done',
        pct: 100,
        count: 'Every week',
        progress:
          'When priorities shift between front-end work and model work, I re-plan my day and tell my team what moves back, so nothing gets dropped quietly.',
      },
    ],
  },
  {
    name: 'Communication Skills',
    goals: [
      {
        goal: 'Review every important message for clarity and tone, and apply feedback.',
        due: 'Jan 1, 2027',
        status: 'on-track',
        progress:
          'Before sending an important message I reread it once for tone and put the main point in the first line, so people know what I need right away.',
      },
      {
        goal: 'Take notes and ask follow-up questions, logging 5 times it cleared things up.',
        due: 'Jan 1, 2027',
        status: 'on-track',
        pct: 60,
        count: '3 of 5',
        progress:
          'I take notes in every task handoff and repeat the request back in my own words. That has already caught a few misunderstandings before I started building.',
      },
    ],
  },
  {
    name: 'Security and Technical Growth',
    goals: [
      {
        goal: 'Complete a security review of one PhotoAI feature and document what I find.',
        due: 'Jan 1, 2027',
        status: 'not-started',
        progress:
          'Added after peer feedback, to connect my goals to my vision of apps people can trust. Findings will stay internal.',
      },
    ],
  },
]

const STATUS_LABEL = {
  done: 'Done',
  'on-track': 'On track',
  behind: 'Behind',
  'not-started': 'Not started',
}

function Portfolio({ n, title, intro, children }) {
  return (
    <article className="entry portfolio">
      <header className="portfolio-head">
        <span className="portfolio-num" aria-hidden="true">
          {n}
        </span>
        <div>
          <h3 className="portfolio-title">{title}</h3>
          <p className="portfolio-intro">{intro}</p>
        </div>
      </header>
      {children}
    </article>
  )
}

function GoalTile({ g }) {
  return (
    <li className="goal-tile">
      <div className="goal-tile-top">
        <span className={`goal-status goal-status--${g.status}`}>{STATUS_LABEL[g.status]}</span>
        <span className="goal-due">Due {g.due}</span>
      </div>
      <p className="goal-tile-name">{g.goal}</p>
      {g.count ? <p className="goal-tile-count">{g.count}</p> : null}
      {g.pct != null ? (
        <div className="goal-bar" aria-hidden="true">
          <span style={{ width: `${g.pct}%` }} />
        </div>
      ) : null}
      <p className="goal-tile-update">{g.progress}</p>
    </li>
  )
}

function PdfButton({ href, children }) {
  return (
    <a className="goals-btn" href={href} target="_blank" rel="noreferrer">
      <FiFileText aria-hidden="true" /> {children}
    </a>
  )
}

const values = [
  'Independence',
  'Creative problem solving',
  'Continuous learning',
  'Honesty',
  'Responsibility',
  'Perseverance',
]

const credentials = [
  { href: '#coop', title: 'Co-op work', text: 'PhotoAI, Government of Ontario' },
  { href: '#work', title: 'Projects', text: 'Security, full-stack and databases' },
  { href: '#career', title: 'Activities', text: 'Toronto Tech Week × Cursor Hackathon' },
]

export default function Goals() {
  return (
    <section id="goals" className="section">
      <h2 className="section-heading">Goals</h2>
      <p className="section-lede">
        <strong className="point-label">Discover Myself:</strong> who I am, what I am working on
        and what I have done. Updated {AS_OF}.
      </p>

      <div className="entry-list mt-8">
        <Portfolio
          n="1"
          title="Dreams and Goals"
          intro="Why I chose this field, and what kind of engineer I want to be."
        >
          <p className="portfolio-text">
            Growing up playing video games online made me curious about how the internet works and
            how it gets attacked. That led me to cybersecurity, and to my goal of becoming a
            software engineer or penetration tester.
          </p>
          <div className="portfolio-callout">
            <h4>My vision as an engineer</h4>
            <p>
              I want to build apps that anyone can use on their own and trust with their
              information: clear instructions, errors that explain how to fix them, and security
              that gives people peace of mind. My co-op building a government service showed me how
              much that matters.
            </p>
            <PdfButton href="/vision-as-an-engineer.pdf">Full vision statement (PDF)</PdfButton>
          </div>
          <TagNotes
            items={[
              { tag: 'Ethics and Equity', why: 'I want apps that anyone can use and trust.' },
              {
                tag: 'Communication Skills',
                why: 'My vision depends on clear instructions and errors.',
              },
            ]}
          />
          <Reflection
            className="reflection--grid"
            did="I wrote about the kind of apps I want to build."
            relate="It connects to self-awareness from EQ and to engineering ethics."
            learned="Giving a demo showed me I assume users know more than they do, so I need to listen to their questions."
            goal="It is why I added a security goal: people should be able to trust what I build."
          />
        </Portfolio>

        <Portfolio
          n="2"
          title="Interests and Skills"
          intro="My SMART goals, and the work habits I need to improve."
        >
          {competencies.map((c) => (
            <div key={c.name} className="goal-set">
              <h4 className="goal-set-title">{c.name}</h4>
              <ul className={`goal-tiles${c.goals.length === 1 ? ' goal-tiles--one' : ''}`}>
                {c.goals.map((g) => (
                  <GoalTile key={g.goal} g={g} />
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-5">
            <PdfButton href="/smart-goals.pdf">Full SMART goals (PDF)</PdfButton>
          </div>
          <TagNotes
            items={[
              { tag: 'Problem Analysis', why: 'I try to work out a problem before asking for help.' },
              { tag: 'Communication Skills', why: 'I check my messages and ask follow-up questions.' },
              { tag: 'Life-Long Learning', why: 'I take on something new every week.' },
            ]}
          />
          <Reflection
            className="reflection--grid"
            did="I set goals for my co-op term and tracked my progress."
            relate="It uses growth mindset: I improve by tracking what I do and adjusting."
            learned="Counting my progress shows me what I keep up with and what I skip, like my problem logs."
            goal="These habits help me grow into a full-stack or security role."
          />
        </Portfolio>

        <Portfolio
          n="3"
          title="Values and Personality"
          intro="My values and EQ, and how they shape the way I work with others."
        >
          <ul className="value-chips" aria-label="My values">
            {values.map((v) => (
              <li key={v} className="chip">
                {v}
              </li>
            ))}
          </ul>
          <p className="portfolio-text">
            I learn best through hands-on practice, so at work I like worked examples and small,
            supportive teams.
          </p>
          <div className="portfolio-callout">
            <h4>EQ competency: Influence (4 out of 5)</h4>
            <p>
              My team had to decide whether choosing a camera and granting camera permission should
              share one page or have their own. I argued for separate pages, since each is a major
              step that needs its own instructions, and the team agreed. This showed me influence
              comes from explaining an idea clearly and tying it to a shared goal. Next time I will
              ask for my coworkers’ views first, because influence also means listening and
              building a better idea together.
            </p>
          </div>
        </Portfolio>

        <Portfolio
          n="4"
          title="Building Credentials"
          intro="Proof of what I can do, and how it supports my career goals."
        >
          <ul className="cred-links">
            {credentials.map((c) => (
              <li key={c.href}>
                <a href={c.href}>
                  <strong>{c.title}</strong>
                  <span>{c.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Portfolio>
      </div>
    </section>
  )
}
