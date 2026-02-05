const express =require('express');
const router=express.Router();

router.get("/",(req,res)=>{
    res.send("hey pro");
})

module.exports=router;