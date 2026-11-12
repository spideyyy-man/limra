import logo from '../../assets/brand/limra-logo.webp';

/** The official crest, always at its original proportions. */
export function Logo({ size, className = '' }: { size: number; className?: string }) {
  return (
    <img
      src={logo}
      width={size}
      height={size}
      alt="Limra Nursery & Primary School crest"
      className={`shrink-0 rounded-full bg-paper ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
