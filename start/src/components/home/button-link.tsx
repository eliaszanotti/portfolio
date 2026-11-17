import { Button } from "@/components/ui/button";
import type { NavLink } from "@/data/types";
import { iconMap } from "@/lib/icons";

export type ButtonLinkProps = {
    link: NavLink;
    index?: number;
};

export function getButtonProps(link: NavLink, index: number) {
    const buttonSize = link.buttonSize;

    return {
        variant: link.buttonVariant ?? "outline",
        className: `scale-60 -translate-x-1/5  sm:scale-80 sm:-translate-x-1/10 md:scale-100 md:translate-x-0 flex flex-col items-center justify-center gap-2 rounded-full absolute hover:cursor-pointer transition-transform`,
        style: {
            top: link.positionTop ?? "50%",
            left: link.positionLeft ?? "50%",
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            animation: `float ${4 + index * 0.5}s ease-in-out infinite`,
        },
    };
}

export function ButtonContent({ link }: { link: NavLink }) {
    const Icon = iconMap[link.icon];
    return (
        <>
            <Icon className="size-6" />
            <span className="font-semibold text-sm">{link.title}</span>
        </>
    );
}

export function ButtonLink({ link, index = 0 }: ButtonLinkProps) {
    const buttonProps = getButtonProps(link, index);

    return (
        <Button {...buttonProps} nativeButton={true}>
            <ButtonContent link={link} />
        </Button>
    );
}
