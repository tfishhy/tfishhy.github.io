import Reflection from './Reflection.jsx'
import { TagNotes } from './Tags.jsx'

// Only post what your supervisor has approved. No internal names, data, code or screenshots.
const tasks = [
  {
    title: 'Building the renewal flow',
    did: 'Developed 25+ production features in React/TypeScript and Node.js/.NET REST APIs, turning Figma designs and business analyst requirements into reusable pages with the Ontario Design System.',
    result: 'Reusable pages cut UI build time by 80% across our 2-week Agile sprints.',
    tags: [
      {
        tag: 'Use of Engineering Tools',
        why: 'I worked across React, TypeScript, Node.js, .NET and a government design system inside a real Agile team.',
      },
      {
        tag: 'Design',
        why: 'I argued for putting camera selection and camera permission on separate pages so each step has its own clear instructions. The team agreed.',
      },
    ],
    reflection: {
      relate: 'It uses influence, the EQ competency I am working on.',
      learned: 'Clear pages start with clear reasons. Explaining mine helped the team decide.',
      goal: 'It supports my communication goals.',
      critique:
        'Splitting the camera steps worked because each page had one job. Next time I would ask for my coworkers’ views before sharing mine. It taught me that a good engineer listens before arguing for a design.',
    },
  },
  {
    title: 'Real-time face guidance and photo checks',
    did: 'Built a guidance UI that captures webcam frames every 200 ms and scores them with FastAPI computer vision services, and connected a MediaPipe service that checks each photo against 20+ government photo standards.',
    result: 'Invalid submissions dropped by 90%, with validation responses under 100 ms.',
    tags: [
      {
        tag: 'Problem Analysis',
        why: 'Most bad submissions came from people not knowing what was wrong with their photo, so the fix was live feedback, not more rejections.',
      },
      {
        tag: 'Impact on Society and the Environment',
        why: 'Clear guidance means residents get their photo right the first time instead of being turned away.',
      },
    ],
    reflection: {
      relate: 'It uses empathy from our EQ module: seeing the page as a resident would.',
      learned: 'Telling people what to fix right away beats rejecting them later.',
      goal: 'It supports my vision of apps that explain errors and how to fix them.',
    },
  },
  {
    title: 'Training the model and stopping spoofing',
    did: 'Fine-tuned a pretrained EfficientNet-B0 to detect obstructed faces after auditing 12,000+ images, and combined Azure AI Face liveness with an in-house presentation attack detection model.',
    result:
      'Reached 98% test accuracy after removing 880+ mislabelled images, and caught 100% of printed photo, screen replay and mask attacks across 50+ QA tests.',
    tags: [
      {
        tag: 'Investigation',
        why: 'Cleaning the dataset first mattered more than tuning the model. The mislabelled images were holding accuracy back.',
      },
      {
        tag: 'Professionalism',
        why: 'This is a government ID service, so security against fake photos is a responsibility to the public, not an extra.',
      },
    ],
    reflection: {
      relate: 'It connects to engineering ethics: protecting the public comes first.',
      learned: 'Good data matters as much as a good model.',
      goal: 'It supports my adaptability goal and my interest in security.',
    },
  },
]

export default function WorkPortfolio() {
  return (
    <section id="coop" className="section">
      <h2 className="section-heading">Work portfolio</h2>
      <p className="section-lede">
        My first co-op term, building Ontario’s first AI-powered ID renewal service.
      </p>

      <dl className="facts">
        <div>
          <dt>Role</dt>
          <dd>Software Developer Intern (co-op)</dd>
        </div>
        <div>
          <dt>Organization</dt>
          <dd>Government of Ontario · Toronto, ON</dd>
        </div>
        <div>
          <dt>Term</dt>
          <dd>September 2026 to present</dd>
        </div>
        <div>
          <dt>The work</dt>
          <dd>
            PhotoAI, a service that lets residents renew their ID photo and signature online with
            any webcam, or by turning their phone into a live camera. It is built for 10 million+
            Ontarians. I work across the front end, the backend APIs and the AI models.
          </dd>
        </div>
      </dl>

      <h3 className="subheading">What I worked on</h3>
      <div className="entry-list">
        {tasks.map((t) => (
          <article key={t.title} className="entry">
            <h4 className="entry-title">{t.title}</h4>
            <ul className="entry-points">
              <li>
                <strong className="point-label">What I did:</strong> {t.did}
              </li>
              <li>
                <strong className="point-label">Result:</strong> {t.result}
              </li>
            </ul>
            <TagNotes items={t.tags} />
            <Reflection {...t.reflection} />
          </article>
        ))}
      </div>

      <h3 className="subheading">What I learned</h3>
      <div className="prose-left">
        <p>
          This is my first time on a professional development team, and the biggest change was
          working inside a real codebase, design system and sprint process instead of building
          alone. Working on an AI product also showed me that the model is only part of the job:
          the data behind it and the interface around it matter just as much. Cleaning 880+ bad
          labels did more for accuracy than any model setting.
        </p>
        <p>
          It also tested my adaptability goal right away. Training computer vision models was new
          to me, and learning it on the job taught me to stay calm with unfamiliar work: break it
          into small steps, try things, and ask good questions once I have done my part.
        </p>
      </div>
    </section>
  )
}
