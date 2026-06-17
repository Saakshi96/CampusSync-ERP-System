import { formatDate } from "../../hooks/useFormattedDate";
import myrouter from "../AxiosInitializer";

const getAllStudentAPI = async (data) =>   myrouter.get(`/api/student?${data?.key}=${data?.value}`);

 
const getTeacherByIdAPI = async(id) => myrouter.get(`/api/faculty/${id}`);
const addStudentAPI = async (data) => myrouter.post("api/student/add", data);
const updateTeacherAPI = async(id ,data)=>myrouter.put(`/api/faculty/${id}` , data);
const refactorStudentData = (data) => {
  if (!data) return null;  
  return {
    id: data.id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    department: data.department
      ? {
          id: data.department.id,
          name: data.department.name,
          code: data.department.code,
        }
      : null,
    rollNumber: data.rollNumber,
    photoUrl: data.photo || null,
    uidi: data.uidi || null,
    status: data.status || "inactive",
  };
};
const refactorTeacherDetails = (data) => {
  if (!data) return null;
  return {
    id:data?.id,
    photoUrl: data?.photo,
    name: data?.name,
        email: data.email,
    designation: data?.facultyDetails?.designation,
    empCode: data?.empCode,
    department: data?.department,
    status: data?.status,
    joinDate: formatDate(data?.facultyDetails?.joinDate),
    experienceYears: data?.facultyDetails?.experienceYears,
    qualifications: data?.facultyDetails?.qualifications,
    contacts: data?.facultyDetails?.contacts,
    workloadLimits: data?.facultyDetails?.workloadLimits,
    specializations: data?.facultyDetails?.specializations,
  };
};

const getAllStudents = async (data) => {
  try {
    const res = await getAllStudentAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Teachers fetched successfully",
        data: res.data.data.map(refactorStudentData),
      };
    }

    return {
      status: res?.status || 500,
      success: false,
      message: res?.data?.message || "Failed to fetch teachers",
      data: [],
    };
  } catch (error) {
    console.error("Error while getting teachers:", error);
    return {
      status: 500,
      success: false,
      message: error.message || "Something went wrong",
      data: [],
    };
  }
};

const getFacultyById = async (id) => {
  try {
    const res = await getTeacherByIdAPI(id);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Teacher fetched successfully",
        data: refactorTeacherDetails(res.data.data),
      };
    }

    return {
      status: res?.status || 500,
      success: false,
      message: res?.data?.message || "Failed to fetch teacher",
      data: null,
    };
  } catch (error) {
    console.error("Error while getting teacher:", error);
    return {
      status: 500,
      success: false,
      message: error.message || "Something went wrong",
      data: null,
    };
  }
};

const addStudent = async (data) => {
  try {
    const res = await addStudentAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Student added successfully",
   
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to add Student",
      data: null,
    };
  } catch (error) {
    console.error("Error while adding Student:", error);
    return {
      status: false,
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
      data: null,
    };
  }
};

const updateFaculty = async(id , data, )=>{
 try {
    const res = await updateTeacherAPI(id, data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Faculty added successfully",
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to add faculty",
      data: null,
    };
  } catch (error) {
    console.error("Error while adding faculty:", error);
    return {
      status: false,
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
      data: null,
    };
  }
  
}
export { addStudent, getAllStudents };

