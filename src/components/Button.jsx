import Link from "next/link";
import Icon from "./icons";

// variant: pink (main action), ink, white, outline
export default function Button({ href, variant = "pink", children, ...rest }) {
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-dot">
        <Icon name="arrow" size={16} />
        <Icon name="arrow" size={16} />
      </span>
    </>
  );
  const className = `btn btn-${variant}`;
  if (!href) return <button className={className} {...rest}>{inner}</button>;
  if (href.startsWith("http"))
    return <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...rest}>{inner}</a>;
  return <Link className={className} href={href} {...rest}>{inner}</Link>;
}
