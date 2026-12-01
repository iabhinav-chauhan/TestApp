import {create} from 'apisauce';

const api = create({
    baseURL: 'https://dummyjson.com/'
})

export const getData = () => api.get('todos?limit=10&skip=0');
export const getTask = ({id}) => api.get(`todos/${id}`);
export const createTask = ({ todo,completed,userId }) => api.post('todos/add', {todo,completed,userId})
export const updateTask = ({id}) => api.put(`todos/${id}`, { "completed": true });
export const deleteTask = ({id}) => api.delete(`todos/${id}`);
export const getProfile = () => api.get('users/1');