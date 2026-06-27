import Link from "next/link";
import { cx } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  href?: string;
};

const buttonClassName =
  "inline-flex items-center justify-center rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60";

export function Button({
  asChild = false,
  className,
  href,
  ...props
}: ButtonProps) {
  if (asChild && href) {
    return (
      <Link href={href} className={cx(buttonClassName, className)}>
        {props.children}
      </Link>
    );
  }

  if (asChild) {
    return <span className={cx(buttonClassName, className)}>{props.children}</span>;
  }

  return <button className={cx(buttonClassName, className)} {...props} />;
}
