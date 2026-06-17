import { ROUTES } from "@constants/routes";

const StudentMenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
    link: ROUTES.STUDENT_DASHBOARD,
    activeLinks: [ROUTES.STUDENT_DASHBOARD],
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
    link: ROUTES.STUDENT_ATTENDENCE,
    activeLinks: [ROUTES.STUDENT_ATTENDENCE, ROUTES.STUDENT_LECTURE_ATTENDENCE],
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
    link: ROUTES.STUDENT_DEVICE_VERIFICATION,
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
    link: ROUTES.FACULTY_DASHBOARD,
    activeLinks: [ROUTES.FACULTY_DASHBOARD],
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
    link: ROUTES.FACULTY_ATTENDENCE,
    activeLinks: [ROUTES.FACULTY_ATTENDENCE, ROUTES.FACULTY_LECTURE_ATTENDENCE],
  },
  {
    icon: "school-outline", // students icon (graduation/learning)
    activeIcon: "school",
    label: "Students",
    link: ROUTES.FACULTY_STUDENT_LIST,
    activeLinks: [ROUTES.FACULTY_STUDENT_LIST, ROUTES.FACULTY_STUDENT_VIEW],
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Analytics",
    activeLinks: [],
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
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
const HOD_MenuItems = [
  {
    icon: "home-outline",
    activeIcon: "home",
    label: "Dashboard",
    active: true,
    link: ROUTES.FACULTY_DASHBOARD,
    activeLinks: [ROUTES.FACULTY_DASHBOARD],
  },
  {
    icon: "people-outline", // faculty icon (group of people)
    activeIcon: "people",
    label: "Faculty",
    link: ROUTES.FACULTYS,
    activeLinks: [ROUTES.FACULTYS, ROUTES.FACULTYS_VIEW],
  },
  {
    icon: "school-outline", // students icon (graduation/learning)
    activeIcon: "school",
    label: "Students",
    link: ROUTES.FACULTY_STUDENT_LIST,
    activeLinks: [ROUTES.FACULTY_STUDENT_LIST, ROUTES.FACULTY_STUDENT_VIEW],
  },

  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Attendance",
    link: ROUTES.FACULTY_ATTENDENCE,
    activeLinks: [ROUTES.FACULTY_ATTENDENCE, ROUTES.FACULTY_LECTURE_ATTENDENCE],
  },
  {
    icon: "analytics-outline",
    activeIcon: "analytics",
    label: "Analytics",
    activeLinks: [],
  },
  {
    icon: "settings-outline",
    activeIcon: "settings",
    label: "Settings",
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

const AdminMenuItem = [
  {
    icon: "speedometer-outline", // dashboard icon
    activeIcon: "speedometer",
    label: "Dashboard",
    link: ROUTES.ADMIN_DASHBOARD,
    activeLinks: [ROUTES.ADMIN_DASHBOARD],
  },
  {
    icon: "business-outline", // department / building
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
    icon: "school-outline", // classroom icon
    activeIcon: "school",
    label: "Class Rooms",
    link: ROUTES.ADMIN_ROOM_LIST,
    activeLinks: [
      ROUTES.ADMIN_ROOM_LIST,
      ROUTES.ADMIN_ROOM_VIEW,
      ROUTES.ADMIN_ROOM_NEW,
    ],
  },
  {
    icon: "people-outline", // faculty icon (group of people)
    activeIcon: "people",
    label: "Faculty",
    link: ROUTES.ADMIN_FACULTYS,
    activeLinks: [
      ROUTES.ADMIN_FACULTYS,
      ROUTES.ADMIN_FACULTYS_VIEW,
      ROUTES.ADMIN_FACULTYS_NEW,
    ],
  },
  {
    icon: "school-outline", // students icon (graduation/learning)
    activeIcon: "school",
    label: "Students",
    link: ROUTES.ADMIN_STUDENT_LIST,
    activeLinks: [
      ROUTES.ADMIN_STUDENT_LIST,
      ROUTES.ADMIN_STUDENT_VIEW,
      ROUTES.ADMIN_STUDENT_NEW,
    ],
  },
  {
    icon: "book-outline", // courses / scheme
    activeIcon: "book",
    label: "Courses / Scheme",
    link: ROUTES.ADMIN_SCHEME,
    activeLinks: [
      ROUTES.ADMIN_SCHEME,
      ROUTES.ADMIN_SCHEMES_VIEW,
      ROUTES.ADMIN_SCHEMES_NEW,
    ],
  },
  {
    icon: "calendar-outline", // timetable
    activeIcon: "calendar",
    label: "Timetable",
    link: ROUTES.ADMIN_TIMETABLE,
    activeLinks: [],
  },
  {
    icon: "checkmark-done-outline", // attendance
    activeIcon: "checkmark-done",
    label: "Attendance",
    link: ROUTES.ADMIN_ATTENDANCE,
    activeLinks: [],
  },
  {
    icon: "stats-chart-outline", // analytics
    activeIcon: "stats-chart",
    label: "Analytics",
    link: ROUTES.ADMIN_ANALYTICS,
    activeLinks: [],
  },
  {
    icon: "settings-outline", // settings
    activeIcon: "settings",
    label: "Settings",
    link: ROUTES.ADMIN_SETTINGS,
    activeLinks: [],
  },
  {
    icon: "log-out-outline", // logout
    activeIcon: "log-out",
    label: "Logout",
    link: ROUTES.LOGOUT,
    activeLinks: [],
  },
];

export const getMenuItems = (role, designation) => {
  if (role == "student") return StudentMenuItems;
  if (role == "faculty") {
    if (designation && designation.toLowerCase() === "hod")
      return HOD_MenuItems;
    return TeacherMenuItems;
  }
  if (role == "admin") return AdminMenuItem;
};
