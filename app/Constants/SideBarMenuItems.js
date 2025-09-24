import { ROUTES } from "@constants/routes";

const StudentMenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
    link: ROUTES.STUDENT_DASHBOARD,
    activeLinks: [ROUTES.STUDENT_DASHBOARD ],
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
    link:ROUTES.STUDENT_ATTENDENCE,
    activeLinks: [ROUTES.STUDENT_ATTENDENCE , ROUTES.STUDENT_LECTURE_ATTENDENCE] ,
  },
  {
    icon: "calendar-outline",
    activeIcon: "calendar",
    label: "Timetable",
    activeLinks: [],
  },
  {
    icon: "book-outline",
    activeIcon: "book",
    label: "Syllabus",
    activeLinks: [],
  },
  {
    icon: "school-outline",
    activeIcon: "school",
    label: "Exams",
    activeLinks: [],
  },
  {
    icon: "ribbon-outline",
    activeIcon: "ribbon",
    label: "Academic Reports",
    activeLinks: [],
  },
  {
    icon: "notifications-outline",
    activeIcon: "notifications",
    label: "Notifications",
    activeLinks: [],
  },
  {
    icon: "document-text-outline",
    activeIcon: "document-text",
    label: "Study Material",
    activeLinks: [],
  },
  {
    icon: "chatbubble-ellipses-outline",
    activeIcon: "chatbubble-ellipses",
    label: "Messages",
    activeLinks: [],
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
    link:ROUTES.STUDENT_DEVICE_VERIFICATION,
    activeLinks: [ROUTES.STUDENT_DEVICE_VERIFICATION],
  },
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
    activeLinks: [],
  },
];
const TeacherMenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
    link:ROUTES.FACULTY_DASHBOARD,
      activeLinks: [ROUTES.FACULTY_DASHBOARD],
  },
    {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
    link:ROUTES.FACULTY_ATTENDENCE,
    activeLinks: [ROUTES.FACULTY_ATTENDENCE , ROUTES.FACULTY_LECTURE_ATTENDENCE] ,
  },
  { icon: "analytics-outline", activeIcon: "analytics", label: "Analytics" ,  activeLinks: [],},
  { icon: "settings-outline", activeIcon: "settings", label: "Settings" ,  activeLinks: [],},
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
      activeLinks: [],
  },
];

const AdminMenuItem = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    link: ROUTES.ADMIN_DASHBOARD,
    activeLinks: [ROUTES.ADMIN_DASHBOARD],
  },
  {
    icon: "business-outline",
    activeIcon: "business",
    label: "Departments",
    link: ROUTES.ADMIN_DEPARTMENTS,
    activeLinks: [
      ROUTES.ADMIN_DEPARTMENTS,
      ROUTES.ADMIN_DEPARTMENTS_VIEW,
      ROUTES.ADMIN_DEPARTMENTS_NEW,
    ],
  },
    {
    icon: "school-outline",
    activeIcon: "school",
    label: "Faculty",
    link: ROUTES.ADMIN_FACULTYS,
    activeLinks: [ROUTES.ADMIN_FACULTYS ,ROUTES.ADMIN_FACULTYS_VIEW , ROUTES.ADMIN_FACULTYS_NEW],
  },
  {
    icon: "people-outline",
    activeIcon: "people",
    label: "Students",
    link: ROUTES.ADMIN_STUDENT_LIST,
    activeLinks: [ROUTES.ADMIN_STUDENT_LIST, ROUTES.ADMIN_STUDENT_VIEW , ROUTES.ADMIN_STUDENT_NEW  ],
  },

  {
    icon: "book-outline",
    activeIcon: "book",
    label: "Courses / Scheme",
    link: ROUTES.ADMIN_SCHEME,
    activeLinks: [ROUTES.ADMIN_SCHEME, ROUTES.ADMIN_SCHEMES_VIEW , ROUTES.ADMIN_SCHEMES_NEW ],
  },
  {
    icon: "calendar-outline",
    activeIcon: "calendar",
    label: "Timetable",
    link: ROUTES.ADMIN_TIMETABLE,
    activeLinks: [],
  },
  {
    icon: "checkbox-outline",
    activeIcon: "checkbox",
    label: "Attendance",
    link: ROUTES.ADMIN_ATTENDANCE,
    activeLinks: [],
  },
  {
    icon: "stats-chart-outline",
    activeIcon: "stats-chart",
    label: "Analytics",
    link: ROUTES.ADMIN_ANALYTICS,
    activeLinks: [],
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
    link: ROUTES.ADMIN_SETTINGS,
    activeLinks: [],
  },
  {
    icon: "log-out-outline",
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
    activeLinks: [],
  },
];

export const getMenuItems = (role) => {
  if (role == "student") return StudentMenuItems;
  if (role == "faculty") return TeacherMenuItems;
  if (role == "admin") return AdminMenuItem;
};
