import { FaFileAlt, FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

export default function SocialLinks({
  githubUser = 'tfishhy',
  linkedinUrl = 'https://www.linkedin.com/in/lucasbigas4',
  email = 'lucasbigas24@gmail.com',
}) {
  return (
    <div className="social-row">
      <a
        className="social-pill"
        href="/Lucas_Bigas_Resume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        <FaFileAlt aria-hidden="true" /> Resume
      </a>
      <a className="social-pill" href={`https://github.com/${githubUser}`} target="_blank" rel="noreferrer">
        <FaGithub aria-hidden="true" /> GitHub
      </a>
      <a className="social-pill" href={linkedinUrl} target="_blank" rel="noreferrer">
        <FaLinkedinIn aria-hidden="true" /> LinkedIn
      </a>
      <a className="social-pill" href={`mailto:${email}`}>
        <MdEmail aria-hidden="true" /> Email
      </a>
    </div>
  )
}
