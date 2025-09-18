import myrouter from "../AxiosInitializer";

const getAllTeachersAPI = (data) => myrouter.get(`/api/teacher?${data.key}= ${data.value}`);
const getTeacherByIdAPI = (id) => myrouter.get(`/api/teacher/${id}`);

const refactorTeacherData = (data) => {
  if (!data) return null;

  return {
    _id: data._id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    department: data.department
      ? { _id: data.department._id, name: data.department.name }
      : null,
    designation: data.designation || "N/A",
    status: data.status || "inactive",
  };
};


const getAllTeachers = async (data) => {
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

const getTeacherById = async (id) => {
  try {
    const res = await getTeacherByIdAPI(id);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Teacher fetched successfully",
        data: refactorTeacherData(res.data.data),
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

export { getAllTeachers, getTeacherById };
