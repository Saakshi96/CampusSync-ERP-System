import myrouter from "../AxiosInitializer";

const loginAPI = async(data)=> await myrouter.post('/api/login' , data)
const verifyAuth = async() =>await myrouter.get('/api/verify/auth')

export { loginAPI, verifyAuth };

