import mongoose from 'mongoose'
import React from 'react'

const connect = async() => {
  await mongoose.connect("mongodb://localhost:27017/jobportal");
  console.log("mongodb connected successfully")
}

export default connect