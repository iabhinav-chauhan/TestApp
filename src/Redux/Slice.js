import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import { getData , getTask, createTask, updateTask, deleteTask, getProfile} from '../Services/api'


//Read Data
export const fetchData = createAsyncThunk(
    'todos/fetchData',
    async(_,{rejectWithValue})=>{
        try {
            const dataResponse = await getData();
            if(dataResponse.ok){
                return dataResponse.data.todos;
            }else{
                return rejectWithValue(dataResponse.problem);
            }
            
        } catch (error) {
            console.log(error.message)
        }
    },
);

//Read a task
export const fetchTask = createAsyncThunk(
    'task/fetchTask',
    async(id,{rejectWithValue})=>{
        const taskResponse = await getTask({id});
        if(taskResponse.ok){
            return taskResponse.data;
        }else{
            return rejectWithValue(taskResponse.problem);
        }
    },
);

//create Task
export const postTask = createAsyncThunk(
    'createTask/postTask',
    async(newTask,{rejectWithValue})=>{
        const createTaskResponse = await createTask(newTask);
        if(createTaskResponse.ok){
            return createTaskResponse.data;
        }else{
            return rejectWithValue(createTaskResponse.problem);
        }
    },
);

//Update task
export const putTask = createAsyncThunk(
    'updateTask/putTask',
    async ({id, ...changes},{rejectWithValue})=>{
        const updateTaskResponse = await updateTask({id, ...changes});
        if(updateTaskResponse.ok){
            return updateTaskResponse.data;
        }else{
            return rejectWithValue(updateTaskResponse.problem);
        }
    },
);


//remove task
export const removeTask = createAsyncThunk(
    'remove/removeTask',
    async(id,{rejectWithValue})=>{
        const deleteTaskResponse = await deleteTask({id});
        if(deleteTaskResponse.ok){
            return deleteTaskResponse.data;
        }else{
            return rejectWithValue(deleteTaskResponse.problem);
        }
    },
);

// get profile
export const fetchProfile = createAsyncThunk(
    'profile/fetchProfile',
    async(_,{rejectWithValue})=>{
        const fetchProfileResponse = await getProfile();
        if (fetchProfileResponse.ok){
            return fetchProfileResponse.data;
        }else{
            return rejectWithValue(fetchProfileResponse.problem);
        }
    },
);

const initialState = {
   taskList:[],
   taskListLoading:false,
   taskListError:null,
   selectedTask:null,
   profileData:{},
   profileLoading:false,
   profileError:null
};

const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers:{
        toggleCompleted: (state, action)=>{
            const task = state.taskList.find(t => t.id === action.payload);
            if (task) task.completed = !task.completed;
        },
    },
    extraReducers: builder=>{
        //get all the data
        builder.addCase(fetchData.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(fetchData.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.taskList=action.payload;
        }).addCase(fetchData.rejected, (state, action)=>{
            state.taskListLoading=false;
            state.taskListError=action.payload;
        });

        //get perticular task data
        builder.addCase(fetchTask.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(fetchTask.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.selectedTask=action.payload;
        }).addCase(fetchTask.rejected, (state, action)=>{
            state.taskListLoading=false;
            state.taskListError=action.payload;
        });

        //post task/Add new task
        builder.addCase(postTask.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(postTask.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.taskList.push({ ...action.payload, id: Date.now()});
        }).addCase(postTask.rejected, (state, action)=>{
            state.taskListLoading=false;
            state.taskListError=action.payload;
        });
        
        //update the task
        builder.addCase(putTask.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(putTask.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.taskList=action.payload;
        }).addCase(putTask.rejected, (state, action)=>{
            state.taskListLoading=false;
            state.taskListError=action.payload;
        });

        //delete the task
        builder.addCase(removeTask.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(removeTask.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.taskList=state.taskList.filter(t => t.id !== action.meta.arg)
        }).addCase(removeTask.rejected, (state, action)=>{
            state.taskListLoading=false;
            state.taskListError=action.payload;
        });

        // Get Profile data
        builder.addCase(fetchProfile.pending, (state)=>{
            state.profileLoading= true;
            state.profileError= null;
        }).addCase(fetchProfile.fulfilled, (state,action)=>{
            state.profileLoading=false;
            state.profileData=action.payload;
        }).addCase(fetchProfile.rejected, (state, action)=>{
            state.profileLoading=false;
            state.profileError=action.payload;
        });
    },
});

export const {toggleCompleted} = dataSlice.actions;
export default dataSlice.reducer;