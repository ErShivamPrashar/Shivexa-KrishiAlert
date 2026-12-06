const User = require("../models/user_model")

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

/*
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
*/