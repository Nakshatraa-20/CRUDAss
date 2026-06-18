const {Router} = require("express")
const db= require("./data")
const router = Router()

router.post("/",(req,res)=>{
     const username= req.body.username
     const email= req.body.password

     const user = db.users.find(
        u=> u.username === username &&
        u.password===password
     )


if (!user){
    return res.status(401).json({
        success: false,
        message: "Invalid credentials"
    })
}

const token=Math.random().toString();

user.token=token;

 res.status(200).json({
    success: true,
    message: "Signin successful",
    token: token
  });

})





module.exports = router