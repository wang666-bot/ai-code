import request from '../utils/request'

export const getUser = (params: any)=>{
    return request.get('/user/home', params);
}

export const registerUser = (params : any) => {
    return request.post('/user/register', params)
}
