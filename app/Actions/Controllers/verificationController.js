import myrouter from "../AxiosInitializer";

const loginAPI = async(data)=> await myrouter.post('/api/auth/login' , data)
const verifyAuth = async() =>await myrouter.get('/api/auth/verify')
const forgetPasswordAPI = async (data)=>await myrouter.post('/api/auth/verify/email' , data)
const verifyTokenAPI = async(data) => await myrouter.post('/api/auth/verify/token', data)
const updateUserAPI = async(data) => await myrouter.post('/api/user/update/password' , data)

const verifyDeviceAPI = async(data) => await myrouter.post('/api/auth/verify/device', data)

const getMylectureAPI =  async(id) => await myrouter.get(`/lecture/today/${id}`)
const startAttendenceAPI =  async(id, data) => await myrouter.post(`/attendence/start/${id}` , data)
const closeAttendenceAPI =  async(id) => await myrouter.put(`/attendence/stop/${id}`)
const markStudentAttMAPI =  async(data) => await myrouter.put('/attendence/mark', data)

const markStudentAttAPI =  async(data) => await myrouter.post('/attendence/ble-mark', data)
export { closeAttendenceAPI, forgetPasswordAPI, getMylectureAPI, loginAPI, markStudentAttAPI, markStudentAttMAPI, startAttendenceAPI, updateUserAPI, verifyAuth, verifyDeviceAPI, verifyTokenAPI };

