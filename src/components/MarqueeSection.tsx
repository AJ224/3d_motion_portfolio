import { useEffect, useRef, useState } from 'react'

const ASSET = 'https://www.jainabhinandan.com/assets'

const allImages = [
  `${ASSET}/layouts360.png`,
  `${ASSET}/reactlab.png`,
  `${ASSET}/dsavisualizer.png`,
  `${ASSET}/tradeinsight.png`,
  `${ASSET}/pixpoc.png`,
  `${ASSET}/megaconnect.png`,
  `${ASSET}/3dportfolio.png`,
  `${ASSET}/digitalcrash.png`,
  `${ASSET}/pokemon.png`,
  `${ASSET}/gaiai.png`,
  `${ASSET}/layouts360_layout.png`,
  `${ASSET}/layouts360.png`,
  `${ASSET}/reactlab.png`,
  `${ASSET}/tradeinsight.png`,
  `${ASSET}/pixpoc.png`,
  `${ASSET}/dsavisualizer.png`,
  `${ASSET}/megaconnect.png`,
  `${ASSET}/digitalcrash.png`,
  `${ASSET}/pokemon.png`,
  `${ASSET}/gaiai.png`,
  `${ASSET}/3dportfolio.png`,
]

const row1 = allImages.slice(0, 11)
const row2 = allImages.slice(11)

const tripled = (arr: string[]) => [...arr, ...arr, ...arr]

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(200)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(scrollOffset)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      style={{ background: '#0C0C0C' }}
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}
        >
          {tripled(row1).map((src, i) => (
            <img
              key={i}
              src={src}
              loading="lazy"
              alt=""
              style={{ width: 420, height: 270, borderRadius: 16, objectFit: 'cover', flexShrink: 0 }}
            />
          ))}
        </div>

        <div
          className="flex gap-3"
          style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}
        >
          {tripled(row2).map((src, i) => (
            <img
              key={i}
              src={src}
              loading="lazy"
              alt=""
              style={{ width: 420, height: 270, borderRadius: 16, objectFit: 'cover', flexShrink: 0 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
