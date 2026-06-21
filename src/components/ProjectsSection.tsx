import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import FadeIn from './FadeIn'
import LiveProjectButton from './LiveProjectButton'
import ContactButton from './ContactButton'

const ASSET = 'https://www.jainabhinandan.com/assets'

const projects = [
  {
    num: '01',
    category: 'Real Estate / SaaS',
    name: 'Layouts360',
    url: 'https://layouts360.com',
    col1img1: `${ASSET}/layouts360.png`,
    col1img2: `${ASSET}/layouts360_layout.png`,
    col2img: `${ASSET}/megaconnect.png`,
  },
  {
    num: '02',
    category: 'Developer Tools',
    name: 'React Performance Lab',
    url: 'https://react.jainabhinandan.com',
    col1img1: `${ASSET}/reactlab.png`,
    col1img2: `${ASSET}/dsavisualizer.png`,
    col2img: `${ASSET}/3dportfolio.png`,
  },
  {
    num: '03',
    category: 'Productivity / Analytics',
    name: 'TradeInsight',
    url: 'https://tradeinsight.jainabhinandan.com',
    col1img1: `${ASSET}/tradeinsight.png`,
    col1img2: `${ASSET}/pixpoc.png`,
    col2img: `${ASSET}/digitalcrash.png`,
  },
]

const TOTAL = projects.length
const BORDER_RADIUS = 'clamp(2.5rem, 5vw, 3.75rem)'
const STICKY_TOP = 96
const CARD_OFFSET = 28

interface ProjectCardProps {
  project: (typeof projects)[0]
  index: number
  totalCards: number
  containerRef: React.RefObject<HTMLDivElement>
}

function ProjectCard({ project, index, totalCards, containerRef }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress: enterProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  })

  const { scrollYProgress: stackProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const slideY = useTransform(enterProgress, [0, 1], ['100vh', '0vh'])

  const targetScale = 1 - (totalCards - 1 - index) * 0.04
  const stackStart = index / totalCards
  const stackScale = useTransform(stackProgress, [stackStart, 1], [1, targetScale])

  return (
    <div ref={cardRef} style={{ height: '100vh' }}>
      <div
        style={{
          position: 'sticky',
          top: STICKY_TOP + index * CARD_OFFSET,
          height: `calc(85vh - ${index * CARD_OFFSET}px)`,
          zIndex: index + 1,
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            y: slideY,
            scale: stackScale,
            borderRadius: BORDER_RADIUS,
            border: '2px solid #D7E2EA',
            background: '#0C0C0C',
            height: '100%',
            padding: 'clamp(1rem, 2vw, 2rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(0.75rem, 1.5vw, 1.25rem)',
            transformOrigin: 'top center',
            overflow: 'hidden',
            isolation: 'isolate',
          }}
        >
          <div className="flex items-center justify-between gap-4 flex-wrap flex-shrink-0">
            <div className="flex items-baseline gap-4 sm:gap-6">
              <span
                className="font-black leading-none hero-heading"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)' }}
              >
                {project.num}
              </span>
              <div className="flex flex-col">
                <span
                  className="font-light uppercase tracking-widest"
                  style={{ color: '#D7E2EA', opacity: 0.6, fontSize: 'clamp(0.6rem, 1.2vw, 0.85rem)' }}
                >
                  {project.category}
                </span>
                <span
                  className="font-medium uppercase"
                  style={{ color: '#D7E2EA', fontSize: 'clamp(0.9rem, 2vw, 1.5rem)' }}
                >
                  {project.name}
                </span>
              </div>
            </div>
            <LiveProjectButton url={project.url} />
          </div>

          <div
            className="grid flex-1 min-h-0 overflow-hidden gap-3 sm:gap-4"
            style={{ gridTemplateColumns: '2fr 3fr' }}
          >
            <div
              className="grid min-h-0 overflow-hidden gap-3 sm:gap-4"
              style={{ gridTemplateRows: '2fr 3fr' }}
            >
              <div className="overflow-hidden min-h-0" style={{ borderRadius: BORDER_RADIUS }}>
                <img
                  src={project.col1img1}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className="block w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden min-h-0" style={{ borderRadius: BORDER_RADIUS }}>
                <img
                  src={project.col1img2}
                  alt={`${project.name} detail`}
                  loading="lazy"
                  className="block w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden min-h-0" style={{ borderRadius: BORDER_RADIUS }}>
              <img
                src={project.col2img}
                alt={`${project.name} showcase`}
                loading="lazy"
                className="block w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="projects"
      className="-mt-10 sm:-mt-12 md:-mt-14 relative z-10"
      style={{
        background: '#0C0C0C',
        borderRadius: '40px 40px 0 0',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.25rem, 4vw, 2.5rem) clamp(4rem, 8vw, 8rem)',
      }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{
            fontSize: 'clamp(3rem, 12vw, 160px)',
            marginBottom: 'clamp(2rem, 4vw, 4rem)',
          }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} style={{ position: 'relative' }}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.num}
            project={project}
            index={i}
            totalCards={TOTAL}
            containerRef={containerRef as React.RefObject<HTMLDivElement>}
          />
        ))}
      </div>

      <div id="contact" className="flex flex-col items-center gap-8 pt-16 sm:pt-20">
        <FadeIn delay={0} y={30}>
          <p
            className="font-light text-center leading-relaxed max-w-lg"
            style={{ color: '#D7E2EA', fontSize: 'clamp(0.9rem, 1.8vw, 1.2rem)', opacity: 0.7 }}
          >
            Ready to work together? Reach out at jainabhi1005@gmail.com
          </p>
        </FadeIn>
        <FadeIn delay={0.15} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
