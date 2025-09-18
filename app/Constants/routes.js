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


  ADMIN_DASHBOARD: "src/admin/dashboard",
  ADMIN_DEPARTMENTS: "src/admin/department",
  ADMIN_DEPARTMENTS_VIEW: "src/admin/department/[dept_id]",
  ADMIN_DEPARTMENTS_NEW:"src/admin/department/new"
};
