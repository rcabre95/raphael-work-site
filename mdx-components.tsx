import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { Callout } from "@/components/case-study/callout";
import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { Figure } from "@/components/case-study/figure";
import { Image } from "@/components/image";

/**
 * Prose styles for MDX content. Hand-rolled on the tokens in app/globals.css
 * (no @tailwindcss/typography). Width comes from the surrounding layout
 * (max-w-measure), so case studies match the home page.
 *
 * Heading rule: the page's only <h1> is rendered by <CaseStudyHeader>.
 * In MDX, start sections at ## (h2) and use ### (h3) below them.
 */

const prose = {
  h2: "mt-16 mb-4 text-h2 font-medium text-balance scroll-mt-8",
  h3: "mt-10 mb-3 text-h3 font-medium text-balance scroll-mt-8",
  h4: "mt-8 mb-2 font-medium",
  p: "my-5 text-pretty",
  ul: "my-5 list-disc space-y-2 pl-6 marker:text-muted",
  ol: "my-5 list-decimal space-y-2 pl-6 marker:font-mono marker:text-meta marker:text-muted",
  li: "pl-1",
  blockquote: "my-8 border-l-2 border-rule pl-5 text-muted [&>p]:my-3",
  hr: "my-14 border-0 border-t border-rule",
  code: "rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[0.875em]",
  pre: "my-6 overflow-x-auto rounded-sm border border-rule bg-surface p-4 font-mono text-meta leading-relaxed [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em]",
};

function MdxLink({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className="link" {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className="link" {...props}>
      {children}
    </a>
  );
}

/**
 * Markdown images: ![alt text](/path.png). Markdown carries no dimensions, so
 * this renders at full width with intrinsic height (no reserved space).
 * Prefer <Figure> with width/height for anything above the fold.
 */
function MdxImage({ src, alt, title }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") {
    throw new Error("Markdown image is missing a src.");
  }
  return (
    <Image
      src={src}
      alt={alt as string}
      title={title}
      width={0}
      height={0}
      sizes="(min-width: 42.5rem) 42.5rem, 100vw"
      className="my-8 h-auto w-full rounded-sm border border-rule"
    />
  );
}

const components: MDXComponents = {
  // `#` in MDX would add a second <h1>; render it as h2 and flag it in dev.
  h1: ({ children }) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("MDX: use ## for sections. The page <h1> comes from <CaseStudyHeader>.");
    }
    return <h2 className={prose.h2}>{children}</h2>;
  },
  h2: (props) => <h2 className={prose.h2} {...props} />,
  h3: (props) => <h3 className={prose.h3} {...props} />,
  h4: (props) => <h4 className={prose.h4} {...props} />,
  p: (props) => <p className={prose.p} {...props} />,
  ul: (props) => <ul className={prose.ul} {...props} />,
  ol: (props) => <ol className={prose.ol} {...props} />,
  li: (props) => <li className={prose.li} {...props} />,
  blockquote: (props) => <blockquote className={prose.blockquote} {...props} />,
  hr: () => <hr className={prose.hr} />,
  code: (props) => <code className={prose.code} {...props} />,
  // tabIndex lets keyboard users scroll wide code blocks.
  pre: (props) => <pre className={prose.pre} tabIndex={0} {...props} />,
  a: MdxLink,
  img: MdxImage,

  // Available in every case study without an import.
  CaseStudyHeader,
  Callout,
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
