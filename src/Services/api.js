import {create} from 'apisauce';
import api_url from '../Constants/api_url'

const api = create({
    baseURL: api_url.BASE_URL
})

export const getData = () => api.get(api_url.GET_TASK_LIST);
export const getTask = ({id}) => api.get(api_url.GET_TASK_DETAIL(id));
export const createTask = ({ todo,completed,userId }) => api.post(api_url.CREATE_TASK, {todo,completed,userId})
export const updateTask = ({id}) => api.put(api_url.UPDATE_TASK, { "completed": true });
export const deleteTask = ({id}) => api.delete(api_url.DELETE_TASK(id));
export const getProfile = () => api.get(api_url.GET_USER_PROFILE);