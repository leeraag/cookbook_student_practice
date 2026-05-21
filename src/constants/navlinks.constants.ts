import type { TNavLink } from "../types";
import { RouteBasePath } from "../router";

export const NAV_LINKS: TNavLink[] = [
    { id: 1, label: "Home", href: RouteBasePath.home },
    { id: 2, label: "Recipes", href: RouteBasePath.recipes },
    { id: 3, label: "Cooking Tips", href: RouteBasePath.tips },
    { id: 4, label: "About us", href: RouteBasePath.about },
];