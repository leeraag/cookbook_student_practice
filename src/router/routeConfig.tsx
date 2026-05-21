import { HomePage } from "@/pages";
import type { RouteProps } from "react-router-dom";

enum AppRouters {
    HOME = 'home',
    RECIPE = 'recipe',
    RECIPES = 'recipes',
    TIPS = 'tips',
    ABOUT = 'about'
};

export const RouteBasePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: '/',
    [AppRouters.RECIPE]: '/recipe/',
    [AppRouters.RECIPES]: '/recipes',
    [AppRouters.TIPS]: '/tips',
    [AppRouters.ABOUT]: '/about',
};

const RoutePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: RouteBasePath[AppRouters.HOME],
    [AppRouters.RECIPE]: `${RouteBasePath[AppRouters.RECIPE]}:id`,
    [AppRouters.RECIPES]: RouteBasePath[AppRouters.RECIPES],
    [AppRouters.TIPS]: RouteBasePath[AppRouters.TIPS],
    [AppRouters.ABOUT]: RouteBasePath[AppRouters.ABOUT],
}

export const routeConfig: Record<AppRouters, RouteProps> = {
    [AppRouters.HOME]: {
        path: RoutePath.home,
        element: <HomePage />,
    },
    [AppRouters.RECIPE]: {
        path: RoutePath.recipe,
        element: <p>RECIPE</p>,
    },
    [AppRouters.RECIPES]: {
        path: RoutePath.recipes,
        element: <p>RECIPES</p>,
    },
    [AppRouters.TIPS]: {
        path: RoutePath.tips,
        element: <p>TIPS</p>,
    },
    [AppRouters.ABOUT]: {
        path: RoutePath.about,
        element: <p>ABOUT</p>,
    },
};