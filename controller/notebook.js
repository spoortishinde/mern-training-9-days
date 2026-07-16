const { response } = require("express")
const Note=require("../model/notebook") 
const createnotebook=async (req,res)=>{
    try {
        const {imageid,name,author,price}=req.body
        const response=await Note.create({imageid,name,author,price})
        res.send("notebook created successfully😎")
    } catch (e) {
        res.status(401).send(e.message)
    }
}

const getallnotes=async (req,res) => {
    try {
        const allnotebooks=await Note.find()
        res.send(allnotebooks)
    } catch (e) {
        res.status(401).send(e.message)
    }
}

const updatenotebook=async (req,res) => {
    try {
        const {imageid,name,author,price}=req.body
        const id = req.params.id
        const response=await Note.findByIdAndUpdate({_id:id},{imageid,name,author,price},{new:true})
        res.send(response)
    } catch (e) {
        res.status(401).send(e.message)
    }
}

const deletenotebook=async (req,res) => {
    try {
        const id = req.params.id
        const response = await Note.findByIdAndDelete({_id:id})
        if(!response){
            throw new Error("notebook not found")
        }

        res.send("notebook successfully deleted")
        
    } catch (e) {
        res.status(401).send(e.message)
    }
}

module.exports={createnotebook,getallnotes,updatenotebook,deletenotebook}
