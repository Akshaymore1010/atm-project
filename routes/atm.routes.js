const express = require("express")
const router= express.Router();
const {getbalance, depositeMoney, withdraw} = require("../controllers/atm.controller");

router.get("/balance",(req,res)=>{
    getbalance (req,res);
});

router.post("/deposite",(req,res)=>{
    depositeMoney (req,res);
});

router.put("/withdraw",(req,res)=>{
    withdraw (req,res);
});


module.exports = router;
