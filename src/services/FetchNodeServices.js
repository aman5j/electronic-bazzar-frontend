import axios from "axios";
const localserverURL='http://localhost:5000'
const serverURL='https://electronic-bazzar-backend.onrender.com'

const postData=async (url,body)=>{
try{    
var response=await axios.post(`${serverURL}/${url}`,body)
var data=response.data
return data
}
catch(e)
{
    return null
}
}

const getData=async (url,body)=>{
    try{    
    var response=await axios.get(`${serverURL}/${url}`)
    var data=response.data
    return data
    }
    catch(e)
    {
        return null
    }
    }
    
export {serverURL,postData,getData}
