import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    profileData:localStorage.getItem("profileData") ? JSON.parse(localStorage.getItem("profileData")) :  null,
}

export const  profileSlice =  createSlice({
    name:"profile",
    initialState,
    reducers:{
        setProfileData:(state,value)=>{
            state.profileData = value.payload;
            localStorage.setItem("profileData",JSON.stringify(state.profileData))
        }
    }

})

export const {setProfileData} = profileSlice.actions;
 export default profileSlice.reducer;