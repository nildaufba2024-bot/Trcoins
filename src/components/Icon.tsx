import type { SVGProps } from "react";

export function Icon({ name, className, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return <svg className={`icon ${className ?? ""}`.trim()} aria-hidden="true" {...props}><use href={`#${name}`} /></svg>;
}
