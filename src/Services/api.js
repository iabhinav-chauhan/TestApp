import {create} from 'apisauce';

const api = create({
    baseURL: 'https://dummyjson.com/'
})

export const getData = () => api.get('todos/random', {limit:10});