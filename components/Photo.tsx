export default function Photo({ src, alt, className, w = 400, h = 240 }: { src: string; alt: string; className?: string; w?: number; h?: number }) {
  const resolvedSrc = /^https?:\/\//i.test(src)
    ? src
    : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={resolvedSrc} alt={alt} width={w} height={h} loading="lazy" />;
}
