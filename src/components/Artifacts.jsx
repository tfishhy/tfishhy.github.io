import Tags from './Tags.jsx'

const WHY_ME_VIDEO_FILE = '/why-me.mp4' // file in /public
const WHY_ME_CAPTION = 'Who I am, what drives me, and why an employer should work with me.'
const ECCO_VIDEO_ID = 'xPTh0Ndk-UY' // Ecco2k - Security! (Official Video)
const BOULDERING_PHOTO = '/bouldering.jpg'

function Reflection({ did, relate, learned }) {
  return (
    <dl className="reflection">
      <div>
        <dt>What I did</dt>
        <dd>{did}</dd>
      </div>
      <div>
        <dt>How it connects</dt>
        <dd>{relate}</dd>
      </div>
      <div>
        <dt>What I learned</dt>
        <dd>{learned}</dd>
      </div>
    </dl>
  )
}

export default function Artifacts() {
  return (
    <section id="artifacts" className="section">
      <h2 className="section-heading">Artifacts</h2>
      <p className="section-lede">
        Each artifact is tagged with the York Lassonde School of Engineering undergraduate
        competencies it shows.
      </p>
      <div className="entry-list mt-8">
        <article className="entry">
          <h3 className="entry-title">Why Me video</h3>
          <video
            className="artifact-media aspect-video bg-black"
            src={WHY_ME_VIDEO_FILE}
            controls
            playsInline
            preload="metadata"
            aria-label="Why Me video"
          />
          <p className="entry-body">{WHY_ME_CAPTION}</p>
          <Tags items={['Communication Skills', 'Professionalism']} />
          <Reflection
            did="I made a short video introducing myself and explaining why an employer should work with me."
            relate="It ties into what we covered on personal branding: an employer remembers a clear story about you more than a list of skills."
            learned="Talking on camera pushed me out of my comfort zone. I'm a reflective communicator, so I do my best when I plan what I want to say first."
          />
        </article>
        <article className="entry">
          <h3 className="entry-title">Security!</h3>
          <div className="artifact-media aspect-video overflow-hidden">
            <iframe
              title="Ecco2k - Security! (Official Video)"
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${ECCO_VIDEO_ID}`}
              loading="lazy"
              allowFullScreen
            />
          </div>
          <p className="entry-body">
            By Ecco2k, my favourite artist. I admire his experimental approach and attention to
            detail, which mirror my own appreciation for creativity and my perfectionism.
          </p>
          <Tags items={['Life-Long Learning']} />
          <Reflection
            did="I chose this video as my life story artifact because music and creative work are a big part of who I am."
            relate="It fits my values exercise, where creative and mentally challenging work ranked among my top work values."
            learned="My perfectionism helps me notice small details, but it can slow me down, so I need to balance it with deadlines when I build projects."
          />
        </article>
        <article className="entry">
          <h3 className="entry-title">Bouldering</h3>
          <img
            src={BOULDERING_PHOTO}
            alt="A climber bouldering on a large outdoor rock"
            width="1000"
            height="1499"
            loading="lazy"
            className="artifact-media aspect-[4/5] max-w-sm object-cover"
          />
          <p className="entry-body">
            Bouldering stands for perseverance, independence and growth. Repeating the same
            problem until I find the route is how I approach new things at school and work.
          </p>
          <Tags items={['Life-Long Learning', 'Problem Analysis']} />
          <Reflection
            did="I chose a bouldering photo as my values artifact because it shows how I handle hard problems."
            relate="It matches the growth mindset idea from class: you improve by trying again, not by getting it right the first time."
            learned="Retrying a climb until I find the route taught me patience, which helps when I debug code or learn a new framework."
          />
        </article>
      </div>
    </section>
  )
}
