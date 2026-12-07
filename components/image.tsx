import NextImage, { type ImageProps as NextImageProps } from "next/image";

type ImageProps = Omit<NextImageProps, "alt"> & {
  /**
   * Required. Describe what the image shows for someone who can't see it.
   * Pass an empty string only for purely decorative images, and say so with
   * `decorative` so the intent is explicit in review.
   */
  alt: string;
  decorative?: boolean;
};

/**
 * Use this instead of next/image directly so alt text is always considered.
 */
export function Image({ alt, decorative = false, ...props }: ImageProps) {
  if (process.env.NODE_ENV !== "production" && alt.trim() === "" && !decorative) {
    console.warn(
      `Image ${String(props.src)} has empty alt text. Add a description, or set decorative if it conveys nothing.`,
    );
  }
  return <NextImage alt={decorative ? "" : alt} {...props} />;
}
