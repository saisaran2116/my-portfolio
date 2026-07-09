import ElectricBorder from './ElectricBorder';

interface ContactButtonProps {
  onClick?: () => void;
  href?: string;
  className?: string;
}

export default function ContactButton({ onClick, href, className = '' }: ContactButtonProps) {
  const style = {
    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
    boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
    outline: '2px solid white',
    outlineOffset: '-3px',
  };

  const inner = (
    <ElectricBorder color="#ffffff" speed={1.5} chaos={0.15} borderRadius={999} className="inline-block rounded-full h-full w-full">
      <span
        className={`inline-block rounded-full text-white font-medium uppercase tracking-widest cursor-pointer
          px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4
          text-xs sm:text-sm md:text-base
          transition-opacity duration-200 hover:opacity-90
          ${className}`}
        style={style}
      >
        Contact Me
      </span>
    </ElectricBorder>
  );

  if (href) {
    const isInternal = href.startsWith('#');
    return (
      <a 
        href={href} 
        target={isInternal ? '_self' : '_blank'} 
        rel={isInternal ? '' : 'noopener noreferrer'} 
        className="inline-block rounded-full"
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className="inline-block border-0 bg-transparent p-0 rounded-full"
    >
      {inner}
    </button>
  );
}
