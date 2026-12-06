const User = require("../models/user_model")
const Report = require("../models/report")
const feedback = require("../models/feedback")
const {translate} = require("../module/translator")


exports.PostAlert = async(req,res)=>{
  try {
    const {fasalType,temp,rain,humidity,wind, risk,riskDesc} = req.body
    const [rows] = await pool.query("select * from User where phone=?",[req.params.phone])
   console.log(rows);
   
    if(rows){
      await pool.query("insert into Alert (userId,fasalType,temp,rain,humidity,wind,risk,riskDesc) values(?,?,?,?,?,?,?,?)",[rows.id,fasalType,temp,rain,humidity,wind,risk,riskDesc])

      res.json({
        status:true,
        message:"data added sucessfull"
      })
    }
  } catch (error) {
    console.log(error);
    
      res.json({
        status:false,
        message:"server errors"
      })
  }
}


exports.Postkisaninput = async(req,res)=>{
  try {
    console.log("ggg");
    
    const {fasalType,temp,rain,humidity,wind, risk,lakshan} = req.body
    const [rows] = await pool.query("select * from User where phone=?",[req.params.phone])
   
    if(rows){
      await pool.query("insert into KisanInput (userId,fasalType,temp,rain,humidity,wind,risk,lakshan) values(?,?,?,?,?,?,?,?)",[rows.id,fasalType,temp,rain,humidity,wind,risk,lakshan])

      res.json({
        status:true,
        message:"data added sucessfull"
      })
    }
  } catch (error) {
    console.log(error);
    
      res.json({
        status:false,
        message:"server errors"
      })
  }
}




exports.PostregisterControllers = async (req, res) => {
  try {
    console.log("hlo");

    const { name, phone, email, password } = req.body;

    // Required fields
    if (!name || !phone || !email || !password) {
      return res.json({
        status: false,
        message: "All fields are required"
      });
    }

    // Check phone
    const phoneExists = await User.findOne({ phone });

    if (phoneExists) {
      return res.json({
        status: false,
        message: "Phone already registered"
      });
    }

    // Check email
    const emailExists = await User.findOne({ email });

    if (emailExists) {
      return res.json({
        status: false,
        message: "Email already registered"
      });
    }
        const newname = await translate(name)
    // Create user
    const register = await User.create({
      name:newname,
      phone,
      email,
      password
    });

    return res.json({
      status: true,
      message: "User registered successfully",
        id: register._id,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};


// exports.PostOTPControllers = async(req, res) => {
//   try {
//     const {otp1,otp2,otp3,otp4,otp5,otp6} = req.body
//     const newotp = otp1+otp2+otp3+otp4+otp5+otp6
//     console.log(newotp);

// if(!otp1 || !otp2 || !otp3 || !otp4 || !otp5 || !otp6){
//      return res.json({
//         status:false,
//         message:"all fields are required"
//       });

// }
//     if(req.session.otp!=newotp){
//        return res.json({
//         status:false,
//         message:"otp not verified"
//       });
//     }

//       const  phone =  req.session.phone 
//   const name = req.session.name
//    const email = req.session.email
//    const  password = req.session.password
  
 
//    const [insert] = await pool.query(
//       "INSERT INTO User (name, phone, email, password) VALUES (?, ?, ?, ?)",
//       [`${usernamehex}`, name, email, password])
    
//       // req.session.destroy()

//        return res.json({
//         status:true,
//         message:"user registered"
//       });

//   } catch (error) {
//   return res.json({
//         status:false,
//         message:"something went wrong"
//       });
    
//   }
// };


exports.history = async (req, res) => {
  try {
  const userId = req.params.id;
    const user = await User.findById(userId);
    const report = await Report.find();
    

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // 4. Send everything in one response
    return res.status(200).json({
      status: true,
      message: "Home data fetched successfully",
      user:user,
      report:report.length

    });

  } catch (error) {
    console.error("Home Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};




exports.profile = async (req, res) => {
  try {
  const userId = req.params.id;
    const user = await User.findById(userId);
    const report = await Report.find();
    

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // 4. Send everything in one response
    return res.status(200).json({
      status: true,
      message: "Home data fetched successfully",
      user:user,
      report:report.length

    });

  } catch (error) {
    console.error("Home Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};



exports.postReport = async (req, res) => {
  try {
    console.log("hlo");
const userId = req.params.id;
    const { fasalType, alertType, selectProblem, problemDesc } = req.body;

     const user = await User.findById(userId);
    
        if (!user) {
          return res.status(404).json({
            status: false,
            message: "User not found"
          });
        }

    // Required fields
    if (!fasalType || !alertType || !selectProblem || !problemDesc) {
      return res.json({
        status: false,
        message: "All fields are required"
      });
    }
    const newproblemdesc = await translate(problemDesc)

    // Create user
    const report = await Report.create({
      userId:userId,
      location:user.village,
      fasalType,
      alertType,
      selectProblem,
      problemDesc:newproblemdesc
    });
    
    return res.json({
      status: true,
      message: "Report added successfully",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};



exports.Report = async (req, res) => {
  try {
  const userId = req.params.id;
    const user = await User.findById(userId);
    const report = await Report.find();

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // 4. Send everything in one response
    return res.status(200).json({
      status: true,
      message: "report data fetched successfully",
      report,
      user
    });

  } catch (error) {
    console.error("Home Controller Error:", error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};




exports.postUpdate_profile = async (req, res) => {
  try {
    console.log("hlo");
const userId = req.params.id;
    const { name,mobile,state,distric,village } = req.body;

     const user = await User.findById(userId);
    
        if (!user) {
          return res.status(404).json({
            status: false,
            message: "User not found"
          });
        }

    // Required fields
    if (!name) {
      return res.json({
        status: false,
        message: "All fields are required"
      });
    }

        const newname = await translate(name)
    const update = await User.findByIdAndUpdate(userId,{$set:{
            name:newname,phone:mobile,state,village,city:distric
    }},
    {new: true},
    )


    return res.json({
      success: true,
      message: "Profile updated successfully",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};



exports.postfeedback = async (req, res) => {
  try {
    console.log("hlo");
const userId = req.params.id;
    const { rating, type, message, contactNumber } = req.body;

     const user = await User.findById(userId);
    
        if (!user) {
          return res.status(404).json({
            status: false,
            message: "User not found"
          });
        }

    // Required fields
    if (!rating || !type || !message || !contactNumber) {
      return res.json({
        status: false,
        message: "All fields are required"
      });
    }

    const newmessage = await translate(message)
    // Create user
    await feedback.create({
      userId:userId,
      rating,
      type,
      message:newmessage,
      contactNumber
    });

    return res.json({
      success: true,
      message: "feedback successfully",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: "Something went wrong"
    });
  }
};


