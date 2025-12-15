const express = require("express");
const atmRoutes = require("../routes/atm.routes.js");
const app = express;
app.use(express.json());
app.use("/atm",atmRoutes);
app.listen(3000,()=>{
    console.log("Atm sever is running on https://localhost:3000")
});
