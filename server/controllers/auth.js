const OTP = require("../models/otpModel");
const User = require("../models/userModel");
const otpGenerator = require("otp-generator");
const bacrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



// create and send otp
exports.createOpt = async(req,res)=>{
  try {

    // fetch email
    const {email} = req.body;

    // validation 
    if(!email){
        return res.status(400).json({
            success:false,
            message:"please fill all the input fileds",
        });
    }

    // check is user allready have an account
    const userDetails = await User.findOne({email:email});

    if(userDetails){
        return res.status(400).json({
            success:false,
            message:"User allready have an account",
        })
    }
     
    // generate otp
const newOtp = otpGenerator.generate(4, {
  upperCaseAlphabets: false,
  lowerCaseAlphabets: false,
  specialChars: false,
 
});


    // create entry in db
    const newOpt = await OTP.create({
        email:email,
        otp:newOtp,
    });


    // return response
    return res.status(200).json({
        success:true,
        message:"Otp send successfully",
        newOpt,      
    });

  
    } catch (error) {
       console.log(error);
       return res.status(500).json({
        success:false,
        message:"Internal Setver error",
       })
        
    }

}


// Sign Up
exports.signUp =async(req,res)=>{
    try {
        // fetch data
        const {fullName,password,otp,email} = req.body;

        // validation
        if(!fullName  || !password  || !otp || !email){
            return res.status(400).json({
                success:false,
                message:"Please fill all the input fields.",
            })
        }

     

        // check user allready registered or not
        const userExistence = await User.findOne({email:email});

        if(userExistence){
            return res.status(400).json({
                success:false,
                message:"User allready registered"
            })
        }

        // find latest otp
        const latestOtp = await OTP.findOne({email:email}).sort({createdAt:-1});

        if(!latestOtp){
            return res.status(404).json({
                success:false,
                message:"Otp not found"
            })
        }

        // verfiy otp
        if(otp !== latestOtp.otp){
            return res.status(400).json({
                success:false,
                message:"Otp not matched"
            })
        }

      
        // hash the password
        const hashedPassword = await bacrypt.hash(password,10);



        // create entry in db
        const newUser = await User.create({
           name:fullName,
            email:email,
            password:hashedPassword,
          
        })

        // return response
        return res.status(200).json({
            success:true,
            message:"Account created successfully",
            newUser:newUser,
        })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server error",
        })
        
    }
}


// login
exports.login = async(req,res)=>{
    try {
        // fetch data
        const {email,password} = req.body;

        // validation
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Please fill all the input fields",
            })
        }

        // check is email regeistered or not
        const userDeatails = await User.findOne({email:email});

        if(!userDeatails){
            return res.status(404).json({
                success:false,
                message:"email not registered",
            })
        }

        // check password
        const isMatched = await bacrypt.compare(password,userDeatails.password);

        // password sahi hai
        if(isMatched){

            const payload = {
                userId:userDeatails._id,
                userEmail:userDeatails.email,
            }
         
            // create token
            const token = jwt.sign(payload,"sourabh",{
                expiresIn:"2h"
            });

           const user1 = userDeatails.toObject();
           user1.password = undefined;

           user1.token = token;

            // return response
            return res.status(200).json({
                success:true,
                message:"Login successfully",
                userDeatails:user1,
            })
        }

        // password galat hai 
        else{
            return res.status(403).json({
                success:false,
                message:"Password not matched"
            });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error",
        })
        
    }
}