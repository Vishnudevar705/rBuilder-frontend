import React, { useState } from 'react'
import Steps from './Steps'
import Preview from './Preview'

const Form = () => {
  const [formData,setFormData] = useState({
    personalData:{
      name:"",
      jobTitle:"",
      location:"",
      email:"",
      phonenumber:"",
      github:"",
      linkedin:"",
      portfolio:""
    },
    education:{
      course:"",
      college:"",
      university:"",
      year:""
    },
    experience:{
      jobRole:"",
      company:"",
      location:"",
      duration:"",
    },
    skills:[],
    summary:""
  })
  const [isFinished,setIsFinished] = useState(false);
  return (
    <div>
      {
        isFinished ? (
          <div className="row p-5">
        <div className="col-6">
          <Preview formData={formData} setFormData={setFormData}/>
        </div>
      </div>
        ) : (
          <div className="row p-5">
        <div className="col-6">
          <Steps formData={formData} setFormData={setFormData}/>
        </div>
        <div className="col-6">
          <Preview formData={formData} setFormData={setFormData}/>
        </div>
      </div>
        )
      } 
    </div>
    )
}

export default Form
