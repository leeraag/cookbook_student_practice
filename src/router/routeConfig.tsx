import type { RouteProps } from "react-router-dom";

enum AppRouters {
    HOME = 'home',
    RECIPE = 'recipe',
};

export const RouteBasePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: '/',
    [AppRouters.RECIPE]: '/recipe/',
};

const RoutePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: RouteBasePath[AppRouters.HOME],
    [AppRouters.RECIPE]: `${RouteBasePath[AppRouters.RECIPE]}:id`,
}

export const routeConfig: Record<AppRouters, RouteProps> = {
    [AppRouters.HOME]: {
        path: RoutePath.home,
        element: <p>HOME</p>,
    },
    [AppRouters.RECIPE]: {
        path: RoutePath.recipe,
        element: <p>RECIPE</p>,
    },
};