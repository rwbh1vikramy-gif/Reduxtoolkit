import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from "axios"
export let datafetch = createAsyncThunk("Products/datafetch", async (_, thunkapi)=>{
try{
let res= await axios.get("https://fakestoreapi.com/products")

let final = await res.data;
// console.log(final)
console.log(thunkapi.getState())
return final
}catch(e){
return thunkapi.rejectWithValue(e.message)

}

})


let initialState={
    data:[],
    err:"",
    loading:false

}


let productslice= createSlice({
name:"Products",
initialState,

extraReducers:(builder)=>{
builder
.addCase(datafetch.pending, (state)=>{
state.loading=true
})
.addCase(datafetch.fulfilled, (state,action)=>{
state.loading=false
state.data=action.payload
})
.addCase(datafetch.rejected, (state,action)=>{
state.loading=false
state.err=action.payload
})

}


})

export default productslice.reducer;