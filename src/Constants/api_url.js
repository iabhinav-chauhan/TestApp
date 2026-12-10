const BASE_URL = 'https://dummyjson.com/';

const GET_TASK_LIST = 'todos?limit=10&skip=0';

const GET_TASK_DETAIL = (id)=> `todos/${id}`;

const CREATE_TASK = 'todos/add';

const UPDATE_TASK = (id) => `todos/${id}`

const DELETE_TASK = (id) => `todos/${id}`

const GET_USER_PROFILE= 'users/1'

export default{ BASE_URL,
    GET_TASK_LIST,
    GET_TASK_DETAIL,
    CREATE_TASK,
    UPDATE_TASK,
    DELETE_TASK,
    GET_USER_PROFILE
};