import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import { getData } from '../Services/api'

export const fetchData = createAsyncThunk(
    'todos/random/fetchData',
    async(_,{rejectWithValue})=>{
        const response = await getData();
        console.log("RESPONSE",response)
        if(response.ok){
            return response.data;
        }else{
            return rejectWithValue(response.problem);
        }
    },
);

const dataSlice = createSlice({
    name: 'data',
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers:{},
    extraReducers: builder=>{
        builder.addCase(fetchData.pending, (state)=>{
            state.loading= true;
            state.error= null;
        }).addCase(fetchData.fulfilled, (state,action)=>{
            state.loading=false;
            state.list=action.payload;
        }).addCase(fetchData.rejected, (state, action)=>{
            state.loading=false;
            state.error=action.payload;
        })
    },
});

export default dataSlice.reducer;