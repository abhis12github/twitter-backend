const express=require("express");
const v1Routes =require("./v1/index");

const Router=express.Router();

Router.use('/v1',v1Routes);

module.exports=Router;