import { Image, type ImageProps } from "@/components/image";

type FigureProps = Omit<ImageProps, "children"> & {
  caption?: React.ReactNode;
};

/**
 * Image with an optional caption. Alt text is required (via components/image)
 * and is separate from the caption: alt describes the image, the caption
 * adds context everyone sees.
 */
export function Figure({ alt, caption, className, sizes, ...imageProps }: FigureProps) {
  return (
    <figure className="my-10">
      <Image
        {...imageProps}
        alt={alt}
        sizes={sizes ?? "(min-width: 42.5rem) 42.5rem, 100vw"}
        className={`h-auto w-full rounded-sm border border-rule ${className ?? ""}`}
      />
      {caption && (
        <figcaption className="mt-3 font-mono text-meta text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}
