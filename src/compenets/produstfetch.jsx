import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { datafetch } from "../redux/productslice";


export function Productfetch(){


let dispatch = useDispatch();

let {data,err,loading}= useSelector((state)=>state.products)
// console.log(res)

useEffect(()=>{
dispatch(datafetch())
// datafetch()


},[])

    return (

<>
<h1>redux toolkit session</h1>

{data.map((v,i)=>{
return <div key={i}>
<h1>{v.title}</h1>
</div>
})}

</>

    )
}