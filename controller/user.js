const Usermodel=require("../model/user")
const bcrypt = require("bcrypt")
const createacc=async (req,res)=>{
    try{
        const {name,email,password}=req.body
        const hashpassword = await bcrypt.hash(password,10);
        const response=await Usermodel.create({name,email,password:hashpassword})
        res.json({
            message:`account created successfully ${response.name}`,response
        })
    }
    catch(e){
        res.status(401).send(e.message)
    }
}

const loginacc= async (req,res) => {
    try {
        const {email,password}=req.body
        const usercheck= await Usermodel.findOne({email})
        if(!usercheck){
            throw new Error("Email is not found");
        }

        const passwordcheck= await bcrypt.compare(password,usercheck.password)
        if(!passwordcheck){
            throw new Error("password is invalid");
        }
        res.send("Successfully login")
    } catch (e) {
        res.status(401).send(e.message)
    }
}
module.exports={createacc,loginacc}