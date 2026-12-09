"use client"; // if you are planing to use it in the component which is not marker with use client directive this is a must

import { Link, usePathname } from "@/navigation";
import { useLocale } from "next-intl";
import { LinkProps } from "next/link";

const ActiveLink = ({
    children,
    ...rest
}: { children: React.ReactNode } & LinkProps) => {
    const { href } = rest;
    const pathName = usePathname();
    const locale = useLocale();

    const isActive = pathName === href;

    return (
        // you get a global isActive class name, it is better than 
        // nothing, but it means you do not have scoping ability in 
        // certain cases
        <Link {...rest} className={isActive ? "active" : ""} locale={locale}>
            {children}
        </Link>
    );
};

export default ActiveLink;