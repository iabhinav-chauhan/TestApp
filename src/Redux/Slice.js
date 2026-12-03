import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import { getData , getTask, createTask, updateTask, deleteTask, getProfile} from '../Services/api'

export const fetchData = createAsyncThunk(
    'todos/fetchData',
    async(_,{rejectWithValue})=>{
        try {
            const dataResponse = await getData();
            console.log(dataResponse)
            if(dataResponse.ok){
                return dataResponse.data;
            }else{
                return rejectWithValue(dataResponse.problem);
            }
            
        } catch (error) {
            console.log(error)
        }
    },
);

export const fetchTask = createAsyncThunk(
    'task/fetchTask',
    async(_,{rejectWithValue})=>{
        const taskResponse = await getTask();
        if(taskResponse.ok){
            return taskResponse.api;
        }else{
            return rejectWithValue(taskResponse.problem);
        }
    },
);

export const postTask = createAsyncThunk(
    'createTask/postTask',
    async(_,{rejectWithValue})=>{
        const createTaskResponse = await createTask();
        if(createTaskResponse.ok){
            return createTaskResponse.api;
        }else{
            return rejectWithValue(createTaskResponse.problem);
        }
    },
);

export const putTask = createAsyncThunk(
    'updateTask/putTask',
    async (_,{rejectWithValue})=>{
        const updateTaskResponse = await updateTask();
        if(updateTaskResponse.ok){
            return updateTaskResponse.api;
        }else{
            return rejectWithValue(updateTaskResponse.problem);
        }
    },
);

export const removeTask = createAsyncThunk(
    'remove/removeTask',
    async(_,{rejectWithValue})=>{
        const deleteTaskResponse = await deleteTask();
        if(deleteTaskResponse.ok){
            return deleteTaskResponse.api;
        }else{
            return rejectWithValue(deleteTaskResponse.problem);
        }
    },
);

export const fetchProfile = createAsyncThunk(
    'profile/fetchProfile',
    async(_,{rejectWithValue})=>{
        const fetchProfileResponse = await getProfile();
        console.log(getProfile)
        if (fetchProfileResponse.ok){
            return fetchProfileResponse.api;
        }else{
            return rejectWithValue(fetchProfileResponse.problem);
        }
    },
);

const initialState = {
   taskList:[],
   taskListLoading:false,
   taskListError:null,
   profileData:{},
   profileLoading:false,
   profileError:null
};

const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers:{},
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
            state.taskList=action.payload;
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
            state.taskList=action.payload;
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
            state.profileData=action.payload;
        }).addCase(putTask.rejected, (state, action)=>{
            state.profileLoading=false;
            state.taskListError=action.payload;
        });


        //delete the task
        builder.addCase(removeTask.pending, (state)=>{
            state.taskListLoading= true;
            state.taskListError= null;
        }).addCase(removeTask.fulfilled, (state,action)=>{
            state.taskListLoading=false;
            state.taskList=action.payload;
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

export default dataSlice.reducer;