import myrouter from "../AxiosInitializer";

const getAllDepartmentAPI = () => myrouter.get("/api/department");
const getAllDepartmentByIdAPI = (id) => myrouter.get(`/api/department/${id}`);
const addDepartmentAPI = (data) => myrouter.post("/api/department", data);
const updateDepartmentAPI = (id, data) => myrouter.put(`/api/department/${id}` , data);

const refactorDepartmentData = (data) => {
  if (!data) return null;

  return {
    _id: data._id,
    name: data.name,
    code: data.code,
    teacherCount: data.facultyCount || 0,
    studentCount: data.studentCount || 0,
    status: data.status,
    hod: data.hod ? { name: data.hod.name ,id:data.hod._id } : null,
    contactEmail: data.contactEmail,
    contactPhone: data.contactPhone,
  };
};


const getAllDepartment = async () => {
  try {
    const res = await getAllDepartmentAPI();

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Departments fetched successfully",
        data: res.data.data.map(refactorDepartmentData),
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to fetch departments",
      data: [],
    };
  } catch (error) {
    console.error("Error while getting departments:", error);
    return {
      status: false,
      success: false,
      message: error.response?.data?.message || error.message || "Something went wrong",
      data: [],
    };
  }
};


const getDepartmentById = async (id) => {
  try {
    const res = await getAllDepartmentByIdAPI(id);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Department fetched successfully",
        data: refactorDepartmentData(res.data.data),
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to fetch department",
      data: null,
    };
  } catch (error) {
    console.error("Error while getting department:", error);
    return {
      status: false,
      success: false,
      message: error.response?.data?.message || error.message || "Something went wrong",
      data: null,
    };
  }
};

const addDepartment = async (data) => {
  try {
    const res = await addDepartmentAPI(data);


    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Department added successfully",
        data: refactorDepartmentData(res.data.data),
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to add department",
      data: null,
    };
  } catch (error) {
    console.error("Error while adding department:", error);
    return {
      status: false,
      success: false,
      message: error.response?.data?.message || error.message || "Something went wrong",
      data: null,
    };
  }
};

const updateDepartment= async(id , data)=>{

 try {
    const res = await updateDepartmentAPI(id, data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Departemnt added successfully",
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to add Departemnt",
      data: null,
    };
  } catch (error) {
    console.error("Error while adding Departemnt:", error);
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
export { addDepartment, getAllDepartment, getDepartmentById, updateDepartment };

