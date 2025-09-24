import { formatDate } from "../../hooks/useFormattedDate";
import myrouter from "../AxiosInitializer";

const addSchemeAPI = async (data) => myrouter.post("/api/scheme", data);
const getAllSchemesAPI = async (data) =>
  myrouter.get(`/api/scheme?${data?.key}=${data?.value}`);
const getSchemeByIdAPI = async (id) => myrouter.get(`/api/scheme/${id}`);
const updateSchemeAPI = async (id, data) =>
  myrouter.put(`/api/scheme/${id}`, data);

const refactorSchemeData = (data) => {
  if (!data) return null;
  return {
    id: data._id,
    name: data.name,
    code: data.code,
    durationYears: data.durationYears,
    startYear: data.startYear,
    status: data.status || "inactive",
    createdAt: formatDate(data.createdAt, "dd-mm-yyyy"), // ✅ Fixed
  };
};
const refactorSchemeDetails = (data) => {
  if (!data) return null;
  return {
    id: data._id,
    name: data.name,
    code: data.code,
    durationYears: data.durationYears,
    startYear: data.startYear,
    status: data.status || "inactive",
    createdAt: formatDate(data.createdAt, "dd-mm-yyyy"), // ✅ Fixed
  };
};

const getScheme = async (id) => {
  try {
    const res = await getSchemeByIdAPI(id);    
    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Schemes fetched successfully",
        data: refactorSchemeDetails(res.data.data), // ✅ Returns real values
      };
    }

    return {
      status: res?.status || 500,
      success: false,
      message: res?.data?.message || "Failed to fetch schemes",
      data: [],
    };
  } catch (error) {
    console.error("Error while getting schemes:", error);
    return {
      status: 500,
      success: false,
      message: error.message || "Something went wrong",
      data: [],
    };
  }
};

const getAllSchemes = async (data) => {
  try {
    const res = await getAllSchemesAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Schemes fetched successfully",
        data: res.data.data.map(refactorSchemeData), // ✅ Returns real values
      };
    }

    return {
      status: res?.status || 500,
      success: false,
      message: res?.data?.message || "Failed to fetch schemes",
      data: [],
    };
  } catch (error) {
    console.error("Error while getting schemes:", error);
    return {
      status: 500,
      success: false,
      message: error.message || "Something went wrong",
      data: [],
    };
  }
};

const addScheme = async (data) => {
  try {
    const res = await addSchemeAPI(data);
    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Scheme added successfully",
        data: refactorSchemeData(res.data.data), // ✅ Clean
      };
    } else {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Failed to add scheme",
        data: null,
      };
    }
  } catch (error) {
    console.error("Error in addScheme:", error);
    return {
      status: 500,
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
      data: null,
    };
  }
};
const updateScheme = async (id, data) => {
     try {
    const res = await updateSchemeAPI(id, data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Schme added successfully",
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Schme to add faculty",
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

export { addScheme, getAllSchemes, getScheme, updateScheme };

