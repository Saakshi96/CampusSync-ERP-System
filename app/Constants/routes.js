// src/constants/routes.js
export const ROUTES = {
  HOME: "/",
  LOGIN:  "src/auth/login",
  LOGOUT: "src/auth/logout",
  FORGET: "src/auth/forget",



  
  STUDENT_DASHBOARD: "src/student/dashboard",
  STUDENT_DEVICE_VERIFICATION:'src/verification/device',
  STUDENT_ATTENDENCE:'src/student/attendence',
  STUDENT_LECTURE_ATTENDENCE:'src/student/attendence/[lecture_id]',




  FACULTY_DASHBOARD: "src/faculty/dashboard",
  FACULTY_ATTENDENCE:'src/faculty/attendence',
  FACULTY_LECTURE_ATTENDENCE:'src/faculty/attendence/[lecture_id]',

  FACULTYS: "src/faculty/faculty",
  FACULTYS_VIEW: "src/faculty/faculty/[faculty_id]",

  FACULTY_STUDENT_LIST: "src/faculty/student",
  FACULTY_STUDENT_VIEW: "src/faculty/student/[student_id]",



  ADMIN_DASHBOARD: "src/admin/dashboard",
  ADMIN_DEPARTMENTS: "src/admin/department",
  ADMIN_DEPARTMENTS_VIEW: "src/admin/department/[dept_id]",
  ADMIN_DEPARTMENTS_NEW:"src/admin/department/new",

  ADMIN_FACULTYS: "src/admin/faculty",
  ADMIN_FACULTYS_VIEW: "src/admin/faculty/[faculty_id]",
  ADMIN_FACULTYS_NEW:"src/admin/faculty/new",

  ADMIN_SCHEME: "src/admin/scheme",
  ADMIN_SCHEMES_VIEW: "src/admin/scheme/[scheme_id]",
  ADMIN_SCHEMES_NEW:"src/admin/scheme/create",

  ADMIN_STUDENT_LIST: "src/admin/student",
  ADMIN_STUDENT_VIEW: "src/admin/student/[student_id]",
  ADMIN_STUDENT_NEW:"src/admin/student/create",

  ADMIN_ROOM_LIST: "src/admin/room",
  ADMIN_ROOM_VIEW: "src/admin/room/[room_id]",
  ADMIN_ROOM_NEW:"src/admin/room/add"

  
};
