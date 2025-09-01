import { ROUTES } from "@constants/routes";

  export const StudentMenuItems = [
    {
      icon: "home-outline",
      activeIcon: "home",
      label: "Dashboard",
      active: true,
    },
    { icon: "analytics-outline", activeIcon: "analytics", label: "Analytics" },
    { icon: "people-outline", activeIcon: "people", label: "Users" },
    { icon: "mail-outline", activeIcon: "mail", label: "Messages" },
    { icon: "settings-outline", activeIcon: "settings", label: "Settings" },
    { icon: "log-out-outline", activeIcon: "log-out", label: "Logout" ,link:ROUTES.LOGOUT },
  ];