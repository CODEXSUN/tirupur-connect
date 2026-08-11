import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { lazy } from "react";

const AppDesk = lazy(() =>
  import("../desks/app/AppDesk").then((module) => ({ default: module.AppDesk }))
);
const HealthPage = lazy(() =>
  import("../public/health/HealthPage").then((module) => ({ default: module.HealthPage }))
);
const LoginPage = lazy(() =>
  import("../public/login/LoginPage").then((module) => ({ default: module.LoginPage }))
);
const AdminLoginPage = lazy(() =>
  import("../public/login/LoginPage").then((module) => ({ default: module.AdminLoginPage }))
);
const SuperAdminLoginPage = lazy(() =>
  import("../public/login/LoginPage").then((module) => ({ default: module.SuperAdminLoginPage }))
);
const PublicMarketplace = lazy(() =>
  import("../public/marketplace").then((module) => ({ default: module.PublicMarketplace }))
);
const JoinMarketplace = lazy(() =>
  import("../public/marketplace").then((module) => ({ default: module.JoinMarketplace }))
);
const BackOfficeDesk = lazy(() =>
  import("../desks/management/ManagementDesk").then((module) => ({
    default: module.BackOfficeDesk
  }))
);
const SuperAdminDesk = lazy(() =>
  import("../desks/management/ManagementDesk").then((module) => ({
    default: module.SuperAdminDesk
  }))
);

const rootRoute = createRootRoute();
const routeTree = rootRoute.addChildren([
  createRoute({ component: PublicMarketplace, getParentRoute: () => rootRoute, path: "/" }),
  createRoute({ component: JoinMarketplace, getParentRoute: () => rootRoute, path: "/join" }),
  createRoute({ component: HealthPage, getParentRoute: () => rootRoute, path: "/status" }),
  createRoute({ component: LoginPage, getParentRoute: () => rootRoute, path: "/login" }),
  createRoute({ component: AdminLoginPage, getParentRoute: () => rootRoute, path: "/admin/login" }),
  createRoute({
    component: SuperAdminLoginPage,
    getParentRoute: () => rootRoute,
    path: "/sa/login"
  }),
  createRoute({
    component: BackOfficeDesk,
    getParentRoute: () => rootRoute,
    path: "/backoffice/$"
  }),
  createRoute({ component: SuperAdminDesk, getParentRoute: () => rootRoute, path: "/sa/$" }),
  createRoute({ component: AppDesk, getParentRoute: () => rootRoute, path: "/app/$" })
]);

export const router = createRouter({ routeTree });
