const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name:{
        type: String,
        require:true
    },

      phone:{
        type: Number,
        require:true,
        unique :true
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