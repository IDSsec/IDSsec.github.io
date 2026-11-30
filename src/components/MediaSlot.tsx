interface Props {
  /** Image URL. When missing, a labelled placeholder holds the space. */
  src?: string;
  alt: string;
  /** Text shown in the placeholder, e.g. "Paper figure". */
  placeholder: string;
  className?: string;
  /** How the image sits in the frame; project screenshots read best from the top. */
  position?: string;
  /** "cover" fills the frame (photos); "contain" shows the whole image on a white plate (paper figures). */
  fit?: "cover" | "contain";
}

/** A framed picture slot: the image when there is one, otherwise a quiet placeholder of the same size. */
export default function MediaSlot({ src, alt, placeholder, className = "", position = "center", fit = "cover" }: Props) {
  if (src && fit === "contain") {
    return (
      <div className={`flex items-center justify-center overflow-hidden bg-white p-2 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-contain" />
      </div>
    );
  }
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={`block object-cover ${className}`} style={{ objectPosition: position }} />;
  }
  return (
    <div role="img" aria-label={`${alt} (image not added yet)`} className={`lg-media ${className}`}>
      {placeholder}
    </div>
  );
}
