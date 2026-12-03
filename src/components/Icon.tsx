import type { SVGProps } from "react";

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return <svg className={`icon ${props.className ?? ""}`.trim()} aria-hidden="true" {...props}><use href={`#${name}`} /></svg>;
}
