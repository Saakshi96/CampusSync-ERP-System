import { formatDate } from "../../hooks/useFormattedDate";
import myrouter from "../AxiosInitializer";

const getAllTeachersAPI = async (data) =>   myrouter.get(`/api/faculty?${data?.key}=${data?.value}`);

 
const getTeacherByIdAPI = async(id) => myrouter.get(`/api/faculty/${id}`);
const addTeacherAPI = async (data) => myrouter.post("api/faculty/add", data);
const updateTeacherAPI = async(id ,data)=>myrouter.put(`/api/faculty/${id}` , data);
const refactorTeacherData = (data) => {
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
    designation: data.designation || "N/A",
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

const getAllFaculties = async (data) => {
  try {
    const res = await getAllTeachersAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Teachers fetched successfully",
        data: res.data.data.map(refactorTeacherData),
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

const addFaculty = async (data) => {
  try {
    const res = await addTeacherAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Faculty added successfully",
        data: refactorDepartmentData(res.data.data),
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
export { addFaculty, getAllFaculties, getFacultyById, updateFaculty };

