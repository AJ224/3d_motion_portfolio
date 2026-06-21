import FadeIn from './FadeIn'

const services = [
  {
    num: '01',
    name: 'SaaS Product Development',
    desc: 'End-to-end SaaS product development — from MVP to production-ready platforms with scalable architecture and polished user experiences.',
  },
  {
    num: '02',
    name: 'PropTech & Real Estate Software',
    desc: 'Digital layout systems, real estate ERPs, and inventory management platforms built for modern plot developers and property businesses.',
  },
  {
    num: '03',
    name: 'AI-Powered Applications',
    desc: 'Intelligent business applications powered by AI — voice tools, automation workflows, and data-driven features that drive real outcomes.',
  },
  {
    num: '04',
    name: 'React / Next.js Engineering',
    desc: 'High-performance frontends with React and Next.js — interactive 3D experiences, smooth animations, and optimized render patterns.',
  },
  {
    num: '05',
    name: 'Full-Stack Architecture',
    desc: 'Full-stack architecture and consulting — PostgreSQL, Node.js, API design, and system design for products built to scale.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{
        background: '#FFFFFF',
        borderRadius: '40px 40px 0 0',
      }}
    >
      <h2
        className="font-black uppercase text-center"
        style={{
          color: '#0C0C0C',
          fontSize: 'clamp(3rem, 12vw, 160px)',
          marginBottom: 'clamp(4rem, 7vw, 7rem)',
          lineHeight: 1,
        }}
      >
        Services
      </h2>

      <div className="max-w-5xl mx-auto">
        {services.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} y={20}>
            <div
              className="flex items-start gap-4 sm:gap-6 md:gap-8 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : undefined,
                borderBottom: '1px solid rgba(12,12,12,0.15)',
              }}
            >
              <span
                className="font-black leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)', color: '#0C0C0C', lineHeight: 0.9 }}
              >
                {service.num}
              </span>
              <div className="flex flex-col gap-2 pt-2">
                <span
                  className="font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)', color: '#0C0C0C' }}
                >
                  {service.name}
                </span>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    color: '#0C0C0C',
                    opacity: 0.6,
                  }}
                >
                  {service.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
