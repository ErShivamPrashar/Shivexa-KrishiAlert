
const User = require("../models/user_model")





exports.PostloginControllers = async(req,res)=>{
    try {
        const {phone,password} = req.body

        if(!phone || !password){
       return res.json({
        status:false,
        message:"fields are required"
      });
        }

        const exist = await User.findOne({phone})
        if(!exist){
            return res.json({
        status: false,
        message: "farmer not registered"
      })
        }

         if (!(password === exist.password)) {
      return res.json({
        status: false,
        message: "Invalid phone or password"
      });
    }


    // req.session.phone = phone
    // req.session.userId = user.id
 
console.log(exist._id,);


        
   return res.json({
    status:true,
    message:"login Successful",
    id:exist._id,
      });
        
    } catch (error) {
      console.log(error);
     return res.json({
        status:false,
        message:"something went wrong"
      });

        
    }
}

