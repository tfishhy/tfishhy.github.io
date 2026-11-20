import SocialLinks from './SocialLinks.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-heading">Contact</h2>
      <p className="section-lede">Open to co-op, internship and full-stack or security roles.</p>
      <div className="mt-8">
        <SocialLinks />
      </div>
      <img
        src="/monchicchi.png"
        alt=""
        width="96"
        height="96"
        className="mt-10 h-24 w-24 object-contain"
      />
    </section>
  )
}
