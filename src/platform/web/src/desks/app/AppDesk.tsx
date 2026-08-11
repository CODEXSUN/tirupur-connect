import { lazy, Suspense, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BoxesIcon,
  Building2Icon,
  CalendarDaysIcon,
  HeartIcon,
  LayoutDashboardIcon,
  MailIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShirtIcon,
  TrendingUpIcon,
  UsersRoundIcon
} from "lucide-react";
import { GlobalLoader } from "@codexsun/ui/components/global-loader";
import { ApplicationLayout } from "@codexsun/ui/layouts/application-layout";
import type { SidemenuItem } from "@codexsun/ui/blocks/menu/sidemenu/sub/sidemenu-section";
import { AuthGate } from "../../shared/auth/AuthGate";
import { getToken, logout } from "../../shared/api/platform-api";
import { canAccessAdministratorSettings, canSelectApplicationTheme } from "./app-shell-access";

const Marketplace = lazy(() =>
  import("../../modules/connect-marketplace").then((module) => ({
    default: module.ConnectMarketplaceWorkspace
  }))
);
const SourcingRequirements = lazy(() =>
  import("../../modules/sourcing-requirement").then((module) => ({
    default: module.SourcingRequirementWorkspace
  }))
);
const Suppliers = lazy(() =>
  import("../../modules/supplier").then((module) => ({ default: module.SupplierWorkspace }))
);
const ProductCategories = lazy(() =>
  import("../../modules/product-category").then((module) => ({
    default: module.ProductCategoryWorkspace
  }))
);
const Engagement = lazy(() =>
  import("../../modules/client-engagement").then((module) => ({
    default: module.ClientEngagementWorkspace
  }))
);
const UserWorkspace = lazy(() =>
  import("../../modules/user").then((module) => ({ default: module.UserWorkspace }))
);
const RoleWorkspace = lazy(() =>
  import("../../modules/role").then((module) => ({ default: module.RoleWorkspace }))
);
const PermissionWorkspace = lazy(() =>
  import("../../modules/permission").then((module) => ({ default: module.PermissionWorkspace }))
);
const UserRoleWorkspace = lazy(() =>
  import("../../modules/user-role").then((module) => ({ default: module.UserRoleWorkspace }))
);
const RolePermissionWorkspace = lazy(() =>
  import("../../modules/role-permission").then((module) => ({
    default: module.RolePermissionWorkspace
  }))
);
const UserProfileWorkspace = lazy(() =>
  import("../../modules/user/user.profile.workspace").then((module) => ({
    default: module.UserProfileWorkspace
  }))
);
const BusinessDirectory = lazy(() =>
  import("../../modules/business-directory").then((module) => ({
    default: module.BusinessDirectoryWorkspace
  }))
);
const BusinessVerification = lazy(() =>
  import("../../modules/business-verification").then((module) => ({
    default: module.BusinessVerificationWorkspace
  }))
);

type Page =
  | "connect.overview"
  | "connect.categories"
  | "connect.suppliers"
  | "connect.requirements"
  | "connect.orders"
  | "connect.leads"
  | "connect.messages"
  | "connect.events"
  | "connect.company"
  | "connect.verification"
  | "connect.saved"
  | "identity.users"
  | "identity.roles"
  | "identity.permissions"
  | "identity.user-roles"
  | "identity.role-permissions"
  | "identity.profile";
type Claims = { email: string; name?: string; role?: string };

export function AppDesk() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const claims = readClaims();
  const administrator = canAccessAdministratorSettings(claims.role);
  const requestedPage = pageFromPath(pathname);
  const page =
    isIdentityAdminPage(requestedPage) && !administrator ? "connect.overview" : requestedPage;
  const select = (next: Page) => void navigate({ to: `/app/${next.replaceAll(".", "/")}` });
  useEffect(() => {
    if (page !== requestedPage)
      void navigate({ replace: true, to: `/app/${page.replaceAll(".", "/")}` });
  }, [navigate, page, requestedPage]);

  return (
    <AuthGate>
      <ApplicationLayout
        brand={{ subtitle: "Tirupur knitwear · global reach", title: "Tirupur Connect" }}
        headerTitle={titleFor(page)}
        menuItems={buildMenu(page, select, administrator)}
        onLogout={async () => {
          await logout();
          await navigate({ to: "/login" });
        }}
        profileHref="/app/identity/profile"
        showHomeAction={false}
        showSidebarUser={false}
        showThemeAction={canSelectApplicationTheme(claims.role)}
        subtitle={null}
        title={null}
        user={{
          email: claims.email,
          fallback: initials(claims.name ?? claims.email),
          name: claims.name ?? claims.email
        }}
        versionLabel={`v ${__APP_VERSION__}`}
        workspaceItems={[
          {
            active: page.startsWith("connect."),
            description: "Buyers, manufacturers and knitted garments.",
            icon: ShirtIcon,
            title: "Client Portal",
            url: "/app/connect/overview"
          },
          ...(administrator
            ? [
                {
                  active: page.startsWith("identity."),
                  description: "Users, roles and marketplace access.",
                  icon: ShieldCheckIcon,
                  title: "Identity",
                  url: "/app/identity/users"
                },
                {
                  active: false,
                  description: "Network governance and intelligence.",
                  icon: ShieldCheckIcon,
                  title: "Super Admin",
                  url: "/sa"
                }
              ]
            : []),
          ...(["admin", "manager"].includes(claims.role ?? "")
            ? [
                {
                  active: false,
                  description: "Leads, verification and member support.",
                  icon: Building2Icon,
                  title: "Back Office",
                  url: "/backoffice"
                }
              ]
            : [])
        ]}
      >
        <main className="mx-auto w-[calc(100%-2rem)] max-w-[92rem] space-y-5 py-4 lg:w-[calc(100%-3rem)] lg:py-5">
          <Suspense fallback={<GlobalLoader />}>
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderPage(page, claims.email)}
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>
      </ApplicationLayout>
    </AuthGate>
  );
}

function renderPage(page: Page, actorEmail: string) {
  if (["connect.leads", "connect.messages", "connect.events", "connect.saved"].includes(page))
    return (
      <Engagement
        view={page.split(".")[1] as "leads" | "messages" | "events" | "company" | "saved"}
      />
    );
  if (page === "connect.requirements") return <SourcingRequirements />;
  if (page === "connect.suppliers") return <Suppliers />;
  if (page === "connect.categories") return <ProductCategories />;
  if (page === "connect.company") return <BusinessDirectory />;
  if (page === "connect.verification") return <BusinessVerification />;
  if (page.startsWith("connect."))
    return (
      <Marketplace
        view={
          page.split(".")[1] as "overview" | "categories" | "suppliers" | "requirements" | "orders"
        }
      />
    );
  if (page === "identity.users") return <UserWorkspace actorEmail={actorEmail} />;
  if (page === "identity.roles") return <RoleWorkspace />;
  if (page === "identity.permissions") return <PermissionWorkspace />;
  if (page === "identity.user-roles") return <UserRoleWorkspace />;
  if (page === "identity.role-permissions") return <RolePermissionWorkspace />;
  return <UserProfileWorkspace />;
}

function buildMenu(
  page: Page,
  select: (page: Page) => void,
  administrator: boolean
): SidemenuItem[] {
  const item = (title: string, target: Page, icon?: typeof ShirtIcon) => ({
    ...(icon ? { icon } : {}),
    isActive: page === target,
    onSelect: () => select(target),
    title
  });
  if (!administrator || page.startsWith("connect."))
    return [
      {
        icon: ShirtIcon,
        isActive: true,
        items: [
          item("Market overview", "connect.overview", LayoutDashboardIcon),
          item("Product categories", "connect.categories", ShirtIcon),
          item("Find suppliers", "connect.suppliers", UsersRoundIcon),
          item("Buyer requirements", "connect.requirements", SearchIcon),
          item("Saved & alerts", "connect.saved", HeartIcon)
        ],
        title: "Discover"
      },
      {
        icon: TrendingUpIcon,
        isActive: true,
        items: [
          item("Leads", "connect.leads", TrendingUpIcon),
          item("Messages", "connect.messages", MailIcon),
          item("Orders", "connect.orders", BoxesIcon),
          item("Events", "connect.events", CalendarDaysIcon)
        ],
        title: "Business"
      },
      {
        icon: Building2Icon,
        isActive: true,
        items: [
          item("Company profile", "connect.company", Building2Icon),
          item("Verification", "connect.verification", ShieldCheckIcon)
        ],
        title: "Presence"
      }
    ];
  return [
    {
      icon: ShieldCheckIcon,
      isActive: true,
      items: [
        item("Users", "identity.users"),
        item("Roles", "identity.roles"),
        item("Permissions", "identity.permissions"),
        item("User Roles", "identity.user-roles"),
        item("Role Permissions", "identity.role-permissions")
      ],
      title: "Platform"
    }
  ];
}

function isIdentityAdminPage(page: Page) {
  return page.startsWith("identity.") && page !== "identity.profile";
}
function pageFromPath(pathname: string): Page {
  const value = pathname.replace(/^\/app\/?/u, "").replaceAll("/", ".");
  const allowed: Page[] = [
    "connect.overview",
    "connect.categories",
    "connect.suppliers",
    "connect.requirements",
    "connect.orders",
    "connect.leads",
    "connect.messages",
    "connect.events",
    "connect.company",
    "connect.verification",
    "connect.saved",
    "identity.users",
    "identity.roles",
    "identity.permissions",
    "identity.user-roles",
    "identity.role-permissions",
    "identity.profile"
  ];
  return allowed.includes(value as Page) ? (value as Page) : "connect.overview";
}
function titleFor(page: Page) {
  const labels: Partial<Record<Page, string>> = {
    "connect.overview": "Marketplace",
    "connect.categories": "Product Categories",
    "connect.suppliers": "Supplier Directory",
    "connect.requirements": "Buyer Requirements",
    "connect.orders": "Orders",
    "connect.leads": "Leads & Opportunities",
    "connect.messages": "Messages",
    "connect.events": "Events",
    "connect.company": "Company Profile",
    "connect.verification": "Business Verification",
    "connect.saved": "Saved & Alerts"
  };
  return labels[page] ?? page.split(".").at(-1)!.replaceAll("-", " ");
}
function readClaims(): Claims {
  const token = getToken();
  if (!token) return { email: "" };
  try {
    return JSON.parse(
      atob((token.split(".")[1] ?? "").replace(/-/g, "+").replace(/_/g, "/"))
    ) as Claims;
  } catch {
    return { email: "" };
  }
}
function initials(value: string) {
  return value
    .trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
