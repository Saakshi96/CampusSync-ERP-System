import myrouter from "../AxiosInitializer";

const loginAPI = async(data)=> await myrouter.post('/api/auth/login' , data)
const verifyAuth = async() =>await myrouter.get('/api/auth/verify')

export { loginAPI, verifyAuth };

