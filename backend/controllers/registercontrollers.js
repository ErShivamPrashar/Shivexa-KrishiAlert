const User = require("../models/user_model")


exports.feedback = async(req,res)=>{
  try {
    const {name,phone,ratting,email,feedbackType, feedbackDesc} = req.body
    const [rows] = await pool.query("select * from User where phone=?",[req.params.phone])
   
    if(rows){
      await pool.query("insert into feedback (userId,name,phone,ratting,email,feedbackType, feedbackDesc) values(?,?,?,?,?,?,?)",[rows.id,name,phone,ratting,email,feedbackType, feedbackDesc])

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



exports.report = async(req,res)=>{
  try {
    const {fasalType,location,selectProblem,problemDesc,alertType} = req.body
    const [rows] = await pool.query("select * from User where phone=?",[req.params.phone])
   
    if(rows){
      await pool.query("insert into KisanReport (userId,fasalType,location,selectProblem,problemDesc,alertType) values(?,?,?,?,?,?)",[rows[0].id,fasalType,location,selectProblem,problemDesc,alertType])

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



exports.getreport = async(req,res)=>{
  try {
  
    const [rows] = await pool.query("select * from User where phone=?",[req.params.phone])
   
   const [rows1] = await pool.query("select * from KisanReport")

      res.json({
        status:true,
        message:"sucess",
        data:rows1
      })
    
  } catch (error) {
    console.log(error);
    
      res.json({
        status:false,
        message:"server errors"
      })
  }
}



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



exports.fasalType = async (req, res) => {
  try {
    console.log("hlo");

    const { fasalType } = req.body;

    const [rows] = await pool.query(
      "SELECT * FROM User WHERE phone = ?",
      [req.params.phone]
    );

    if(rows.length>0){

      const [rows1] = pool.query("update from ActiveFasal where UserId=?",[rows[0].id])
         return res.json({
        status: true,
        message: "data update successfully",
        data:rows1
      });
   

    }
    else{
    const [rows2] =  await pool.query(
        "INSERT INTO ActiveFasal (userId, fasalType) VALUES (?, ?)",
        [rows[0].id, fasalType]
      );

          return res.json({
        status: true,
        message: "data added successfully",
        data:rows2
      });

    }
   

  } catch (error) {
    console.log(error);

    return res.json({
      status: false,
      message: "server error"
    });
  }
};


exports.getfasalType = async (req, res) => {
  try {

    const [rows] = await pool.query(
      "SELECT * FROM User WHERE phone = ?",
      [req.params.phone]
    );


    const [rows1] = await pool.query("select * from ActiveFasal where userId=?"[rows[0].id])
     return res.json({
      status: true,
      message: "sucess",
      data:rows1
    });

  } catch (error) {
    console.log(error);

    return res.json({
      status: false,
      message: "server error"
    });
  }
};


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

    // Create user
    const register = await User.create({
      name,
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


exports.PostOTPControllers = async(req, res) => {
  try {
    const {otp1,otp2,otp3,otp4,otp5,otp6} = req.body
    const newotp = otp1+otp2+otp3+otp4+otp5+otp6
    console.log(newotp);

if(!otp1 || !otp2 || !otp3 || !otp4 || !otp5 || !otp6){
     return res.json({
        status:false,
        message:"all fields are required"
      });

}
    if(req.session.otp!=newotp){
       return res.json({
        status:false,
        message:"otp not verified"
      });
    }

      const  phone =  req.session.phone 
  const name = req.session.name
   const email = req.session.email
   const  password = req.session.password
  
 
   const [insert] = await pool.query(
      "INSERT INTO User (name, phone, email, password) VALUES (?, ?, ?, ?)",
      [`${usernamehex}`, name, email, password])
    
      // req.session.destroy()

       return res.json({
        status:true,
        message:"user registered"
      });

  } catch (error) {
  return res.json({
        status:false,
        message:"something went wrong"
      });
    
  }
};
