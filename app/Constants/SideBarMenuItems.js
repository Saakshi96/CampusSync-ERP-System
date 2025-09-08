import { ROUTES } from "@constants/routes";

const StudentMenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
  },
  {
    icon: "calendar-outline",
    activeIcon: "calendar",
    label: "Timetable",
  },
  {
    icon: "book-outline",
    activeIcon: "book",
    label: "Syllabus",
  },
  {
    icon: "school-outline",
    activeIcon: "school",
    label: "Exams",
  },
    {
    icon: "ribbon-outline",
    activeIcon: "ribbon",
    label: "Academic Reports",   
  },
  {
    icon: "notifications-outline",
    activeIcon: "notifications",
    label: "Notifications",
  },
  {
    icon: "document-text-outline",
    activeIcon: "document-text",
    label: "Study Material",
  },
  {
    icon: "chatbubble-ellipses-outline",
    activeIcon: "chatbubble-ellipses",
    label: "Messages",
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
  },
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
  },
];
const TeacherMenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
  },
  { icon: "analytics-outline", activeIcon: "analytics", label: "Analytics" },
  { icon: "settings-outline", activeIcon: "settings", label: "Settings" },
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
  },
];

const AdminMenuItem = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    link: ROUTES.ADMIN_DASHBOARD,

  },
  {
    icon: "business-outline",
    activeIcon: "business",
    label: "Departments",
    link: ROUTES.ADMIN_DEPARTMENTS,
  },
  {
    icon: "people-outline",
    activeIcon: "people",
    label: "Students",
    link: ROUTES.ADMIN_STUDENTS,
  },
  {
    icon: "school-outline",
    activeIcon: "school",
    label: "Faculty",
    link: ROUTES.ADMIN_FACULTY,
  },
  {
    icon: "book-outline",
    activeIcon: "book",
    label: "Courses / Scheme",
    link: ROUTES.ADMIN_SCHEME,
  },
  {
    icon: "calendar-outline",
    activeIcon: "calendar",
    label: "Timetable",
    link: ROUTES.ADMIN_TIMETABLE,
  },
  {
    icon: "checkbox-outline",
    activeIcon: "checkbox",
    label: "Attendance",
    link: ROUTES.ADMIN_ATTENDANCE,
  },
  {
    icon: "stats-chart-outline",
    activeIcon: "stats-chart",
    label: "Analytics",
    link: ROUTES.ADMIN_ANALYTICS,
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
    link: ROUTES.ADMIN_SETTINGS,
  },
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
  },
];


export const getMenuItems = (role) => {
  if (role == "student") return StudentMenuItems;
  if (role == "teacher") return TeacherMenuItems;
  if(role == "admin") return AdminMenuItem;
};
