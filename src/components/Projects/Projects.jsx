import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import './Projects.css'

const projects = [
  {
    n: '01',
    title: 'CodeSprint',
    tag: 'MERN · Docker',
    desc: 'A coding-judge platform with a self-hosted execution engine and a spaced-repetition Revision Contest built from a user\'s solved history. JWT auth with Redis blocklist, admin bulk-import, AI doubt assistant.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Redis', 'Docker', 'Nginx', 'Judge0'],
    live: 'https://codesprint.harekrishn.me',
    code: 'https://github.com/Harekrishn-1/CodesprintProject',
    highlights: [
      'Self-hosted Judge0 execution engine',
      'Revision contest via MongoDB aggregation',
      'Live in production',
    ],
  },
  {
    n: '02',
    title: 'Goals Tracker',
    tag: 'MERN · Redis',
    desc: 'Daily goal planner with categories, time slots, monthly view, and a guest mode that migrates data to a real account on signup. Admin dashboard with user activity stats.',
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Tailwind CSS'],
    live: 'https://goalstracker.harekrishn.me',
    code: 'https://github.com/Harekrishn-1/GoalsTracker',
    highlights: [
      'Guest → user data migration',
      'Category, time-slot & progress tracking',
      'Admin dashboard with activity stats',
    ],
  },
  {
    n: '03',
    title: 'AI Video Assistant',
    tag: 'Python · LangChain · RAG',
    desc: 'Turns a YouTube link or a local audio/video file into a transcript, summary, action items, key decisions and open questions, then lets you chat with it. English runs on Whisper; Hinglish goes through Sarvam AI.',
    stack: ['Python', 'LangChain', 'Mistral AI', 'Whisper', 'Sarvam AI', 'HuggingFace', 'ChromaDB', 'Streamlit'],
    code: 'https://github.com/Harekrishn-1/AI-Video-Assistant',
    highlights: [
      'RAG chat over the transcript',
      'Map-reduce summarisation for long recordings',
      'Separate vector collection per meeting',
    ],
  },
  {
    n: '04',
    title: 'Music Blend',
    tag: 'Machine Learning · Recommendation',
    desc: 'A content-based music recommender built on audio features from 5,000+ songs. It builds a taste fingerprint from listening history and recommends songs from one user\'s library to another, similar to Spotify Blend.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'K-Means'],
    code: 'https://github.com/Harekrishn-1/Music-Blend',
    highlights: [
      'K-Means vibe clusters from audio features',
      'Taste fingerprint using predict_proba',
      'Blend recommendations between two users',
    ],
  },
]

function Projects() {
  useGSAP(() => {
    gsap.from('.proj-title', {
      y: 40, opacity: 0, duration: 0.8,
      scrollTrigger: { trigger: '.proj-title', start: 'top 85%' },
    })
    gsap.from('.proj-heading', {
      y: 40, opacity: 0, duration: 0.8, delay: 0.1,
      scrollTrigger: { trigger: '.proj-heading', start: 'top 85%' },
    })
    gsap.utils.toArray('.proj-card').forEach((card, i) => {
      gsap.from(card, {
        y: 60, opacity: 0, duration: 0.8, delay: i * 0.1,
        scrollTrigger: { trigger: card, start: 'top 85%' },
      })
    })
  })

  // Mouse-follow tilt effect
  const handleMove = (e) => {
    const card = e.currentTarget
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.style.transform = `perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`
  }
  const handleLeave = (e) => {
    e.currentTarget.style.transform = ''
  }

  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <div className="proj-title section-title">02 // Projects</div>
        <h2 className="proj-heading section-heading">
          Built end to end. <em>Web and AI.</em>
        </h2>

        <div className="proj-list">
          {projects.map((p) => (
            <article
              key={p.n}
              className="proj-card"
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
            >
              <div className="proj-card-top">
                <span className="proj-num">{p.n}</span>
                {p.live && (
                  <span className="proj-live">
                    <span className="live-dot"></span>
                    LIVE
                  </span>
                )}
              </div>

              <h3 className="proj-name">{p.title}</h3>
              <div className="proj-tag">{p.tag}</div>
              <p className="proj-desc">{p.desc}</p>

              <ul className="proj-highlights">
                {p.highlights.map((h, i) => (
                  <li key={i}><span className="tick">▸</span> {h}</li>
                ))}
              </ul>

              <div className="proj-stack">
                {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>

              <div className="proj-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="pl-primary">
                    <FiExternalLink /> Visit live
                  </a>
                )}
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="pl-ghost">
                  <FiGithub /> Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
