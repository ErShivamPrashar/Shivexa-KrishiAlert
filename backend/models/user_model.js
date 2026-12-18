const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name:{
        type: String,
        require:true
    },

      phone:{
         type: String,
  required: true,
  unique: true,
  trim: true
    },

      email:{
        type: String,
        require:true,
        unique :true
    },
      
        password:{
        type: String,
        require:true
    },
    
      village:{
        type: String,
        default: null
    },
    
    city:{
        type: String,
        default: null
    },

      state:{
        type: String,
        default: null
    },

  
},{timestamps:true})

const User = mongoose.model("User",userSchema)

module.exports = User