interface LiveProjectButtonProps {
  url?: string
}

export default function LiveProjectButton({ url }: LiveProjectButtonProps) {
  const className =
    'rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors'

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={{ fontFamily: 'Kanit, sans-serif', cursor: 'pointer', background: 'transparent', textDecoration: 'none' }}
      >
        Live Project
      </a>
    )
  }

  return (
    <button
      className={className}
      style={{ fontFamily: 'Kanit, sans-serif', cursor: 'pointer', background: 'transparent' }}
    >
      Live Project
    </button>
  )
}
