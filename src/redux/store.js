import { configureStore } from "@reduxjs/toolkit";
import productslice from "../redux/productslice"

export let store= configureStore({

reducer:{
    products:productslice
}

})