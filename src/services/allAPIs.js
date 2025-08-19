import { serverURL } from "./serverURL";
import { commonAPI } from "./commonAPI";
// 1. Add resume details ton the server - POST -reqBody
export const addResumeAPI = async(reqBody)=>{
    return await commonAPI('post',`${serverURL}/resumes`,reqBody)
}

// 2. History added to the server - post,reqbody

export const addResumeHistoryAPI = async(reqbody)=>{
    return await commonAPI('post',`${serverURL}/history`,reqbody)
}

// 3. History added to the server - post,reqbody

export const getResumeHistoryAPI = async()=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

// 4. Delete history from the server - delete

export const deleteResumeHistoryAPI = async(id)=>{
    return await commonAPI('delete',`${serverURL}/history/${id}`,"")
}
// 5. Get resume for edit from the server - get,""

export const getResumeEditHistoryAPI = async(id)=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

// 5. Edit resume history - put,""

export const updateHistoryAPI = async(id,reqBody)=>{
    return await commonAPI('put',`${serverURL}/history${id}`,reqBody)
}