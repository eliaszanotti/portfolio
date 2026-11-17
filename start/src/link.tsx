import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    children?: ReactNode;
};

export default function Link({ href, ...props }: LinkProps) {
    return <a href={href} {...props} />;
}
