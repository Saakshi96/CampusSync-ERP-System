import myrouter from "../AxiosInitializer";
const getAllRoomsAPI = async (data) =>
  myrouter.get(`/api/room?${data?.key}=${data?.value}`);
const getRommById = async (id) => myrouter.get(`/api/room/${id}`);
const addRoomAPI = async (data) => myrouter.post("api/room/add", data);
const updateRoomAPI = async (id, data) => myrouter.put(`/api/room/${id}`, data);

const roomDataRefractory = (room) => {
  if (!room) return null;
  return {
    id: room._id,
    name: room.name || "",
    roomNumber: room.roomCode,
    department: room.deptId,
    type: room.type,
    capacity: room.capacity,
    resources: room.resources || [],
  };
};
const getRoomById = async (id) => {
  try {
    const res = await getRommById(id);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Room fetched successfully",
        data: roomDataRefractory(res.data.data),
      };
    }

    return {
      status: res?.status || 500,
      success: false,
      message: res?.data?.message || "Failed to fetch Room",
      data: null,
    };
  } catch (error) {
    console.error("Error while getting Room:", error);
    return {
      status: 500,
      success: false,
      message: error.message || "Something went wrong",
      data: null,
    };
  }
};

const getAllRooms = async (data) => {
  try {
    const res = await getAllRoomsAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Teachers fetched successfully",
        data: res.data.data.map(roomDataRefractory),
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

const addRoom = async (data) => {
  try {
    const res = await addRoomAPI(data);

    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Room added successfully",
      };
    }

    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to add Room",
      data: null,
    };
  } catch (error) {
    console.error("Error while adding Room:", error);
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

const updateRoom = async (id, data) => {
  try {
    const res = await updateRoomAPI(id, data);
    if (res?.data?.success) {
      return {
        status: res.status,
        success: res.data.success,
        message: res.data.message || "Room updated successfully",
      };
    }
    return {
      status: res.status,
      success: res.data?.success || false,
      message: res?.data?.message || "Failed to update Room",
      data: null,
    };
  } catch (error) {
    console.error("Error while updating Room:", error);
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

export { addRoom, getAllRooms, getRoomById, updateRoom };

//   if (!room) return <Text style={styles.loadingText}>Loading room data...</Text>;
