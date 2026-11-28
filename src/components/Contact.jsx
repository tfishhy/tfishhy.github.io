import SocialLinks from './SocialLinks.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          <h2 className="section-heading">Contact</h2>
          <p className="section-lede">Open to co-op, internship and full-stack or security roles.</p>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
        <img
          src="/monchicchi.png"
          alt=""
          width="96"
          height="96"
          className="h-24 w-24 shrink-0 object-contain max-sm:hidden"
        />
      </div>
    </section>
  )
}
