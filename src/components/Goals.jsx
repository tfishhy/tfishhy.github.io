import { FiFileText } from 'react-icons/fi'
import Reflection from './Reflection.jsx'
import Tags from './Tags.jsx'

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
        progress:
          'About half of the weekly logs done. I now give a bug a real attempt first: reading the error, checking the docs and testing a fix before asking. When I do ask, I bring what I already tried.',
      },
      {
        goal: 'Reflect on 2 mistakes I got feedback on, and how to prevent them next time.',
        due: 'Jan 1, 2027',
        status: 'on-track',
        progress:
          '1 of 2 reflections done. A change of mine needed rework after review because I had not checked how it fit the rest of the code. I now read the surrounding code before I start.',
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
        progress:
          'Done every week so far. Fine-tuning a computer vision model was new to me when I started. Taking it on taught me to audit image data, and the model reached 98% test accuracy.',
      },
      {
        goal: 'Adjust my schedule when priorities change, and log one example a week.',
        due: 'Dec 1, 2026',
        status: 'done',
        progress:
          'Logged an example every week. When priorities shift between front-end work and model work, I re-plan my day and tell my team what moves back, so nothing gets dropped quietly.',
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
        progress:
          '3 of 5 logged. I take notes in every task handoff and repeat the request back in my own words. That has already caught a few misunderstandings before I started building.',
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

export default function Goals() {
  return (
    <section id="goals" className="section">
      <h2 className="section-heading">Goals</h2>
      <p className="section-lede">
        My SMART goals for this co-op term, with an honest update on each.
      </p>
      <p className="goals-asof">Updated {AS_OF}</p>

      {competencies.map((c) => (
        <div key={c.name} className="goals-group">
          <h3 className="goals-group-title">{c.name}</h3>
          <ul className="goals-rows">
            {c.goals.map((g) => (
              <li key={g.goal} className="goal-row">
                <div className="goal-text">
                  <p className="goal-name">{g.goal}</p>
                  <p className="goal-update">{g.progress}</p>
                </div>
                <div className="goal-meta">
                  <span className={`goal-status goal-status--${g.status}`}>
                    {STATUS_LABEL[g.status]}
                  </span>
                  <span className="goal-due">Due {g.due}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="goals-foot">
        <Tags items={['Problem Analysis', 'Communication Skills', 'Life-Long Learning']} />
        <a className="goals-btn" href="/smart-goals.pdf" target="_blank" rel="noreferrer">
          <FiFileText aria-hidden="true" /> Full SMART goals (PDF)
        </a>
      </div>

      <Reflection
        did="I set goals for my co-op term and tracked my progress."
        learned="Counting my progress shows me what I keep up with and what I skip, like my problem logs."
        goal="These habits help me grow into a full-stack or security role."
      />

      <h3 className="subheading">EQ competency: Influence</h3>
      <div className="prose-left">
        <p>
          My team had to decide whether choosing a camera and granting camera permission should
          share one page or have their own. I argued for separate pages, since each is a major step
          that needs its own instructions, and the team agreed. I rated myself 4 out of 5 on
          influence, and this showed me it comes from explaining an idea clearly and tying it to a
          shared goal. Next time I will ask for my coworkers’ views first, because influence also
          means listening and building a better idea together.
        </p>
      </div>

      <h3 className="subheading">My vision as an engineer</h3>
      <div className="prose-left vision">
        <p>
          I want to build apps that anyone can use on their own and trust with their information:
          clear instructions, errors that explain how to fix them, and security that gives people
          peace of mind. My co-op building a government service showed me how much that matters.
        </p>
      </div>
      <div className="goals-foot">
        <a
          className="goals-btn"
          href="/vision-as-an-engineer.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <FiFileText aria-hidden="true" /> Full vision statement (PDF)
        </a>
      </div>
      <Reflection
        did="I wrote about the kind of apps I want to build."
        learned="Giving a demo showed me I assume users know more than they do, so I need to listen to their questions."
        goal="It is why I added a security goal: people should be able to trust what I build."
      />
    </section>
  )
}
