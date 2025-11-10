import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    token:localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) :  null,
}

export const  authSlice =  createSlice({
    name:"auth",
    initialState,
    reducers:{
        setToken:(state,value)=>{
            state.token = value.payload;
                localStorage.setItem("token",JSON.stringify(state.token))
        }
    }

})

export const {setToken} = authSlice.actions;
 export default authSlice.reducer;