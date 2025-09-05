import myrouter from "../AxiosInitializer";

const loginAPI = async(data)=> await myrouter.post('/api/auth/login' , data)
const verifyAuth = async() =>await myrouter.get('/api/auth/verify')
const forgetPasswordAPI = async (data)=>await myrouter.post('/api/auth/verify/email' , data)
const verifyTokenAPI = async(data) => await myrouter.post('/api/auth/verify/token', data)
const updateUserAPI = async(data) => await myrouter.post('/api/user/update/password' , data)
export { forgetPasswordAPI, loginAPI, updateUserAPI, verifyAuth, verifyTokenAPI };

