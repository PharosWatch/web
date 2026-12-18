/** A pixel-art SVG from /public/logo/pixel. The images animate on their own and stop for reduced-motion visitors. */
export function Pixel({ name, size = 88, alt = "", className = "" }: { name: string; size?: number; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- static SVG, animated by its own CSS
  return <img className={`px ${className}`} src={`/logo/pixel/${name}.svg`} width={size} height={size} alt={alt} aria-hidden={alt === "" ? true : undefined} />;
}
