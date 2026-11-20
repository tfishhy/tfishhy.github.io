export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-heading">About me</h2>
      <div className="prose-left">
        <p>
          I am Lucas Bigas, a cybersecurity student at York University and a full stack developer
          on co-op with the Ontario Public Service. I grew up online playing video games, which
          made me curious about how the internet works and how it gets attacked, and that
          curiosity led me to cybersecurity.
        </p>
        <p>
          I learn best by building, so I spend my time shipping React and Node applications and
          designing databases. I do my best work independently or in a small, supportive team, on
          tasks that are creative and intellectually stimulating.
        </p>
      </div>

      <dl className="facts">
        <div>
          <dt>Program</dt>
          <dd>Bachelor of Arts in Cybersecurity, York University. Expected graduation February 2028.</dd>
        </div>
        <div>
          <dt>Career goals</dt>
          <dd>
            Software engineer or cybersecurity penetration tester. Right now I am most interested
            in full-stack development combined with security: applications that are useful and
            hard to break.
          </dd>
        </div>
        <div>
          <dt>Values</dt>
          <dd>
            Independence, creative problem solving and continuous learning, guided by honesty,
            responsibility and perseverance.
          </dd>
        </div>
        <div>
          <dt>How I work</dt>
          <dd>
            Hands-on practice and worked examples. A reflective communication style that suits
            small teams and remote work.
          </dd>
        </div>
      </dl>
    </section>
  )
}
