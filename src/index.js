const express=require("express");
const connect=require("./config/database");
const bodyParser=require("body-parser");

const apiRoutes=require("./routes/index");
const userRepository=require("./repository/user-repository");
const userRepo=new userRepository();
const likeService=require("./services/like-service");
const likeservice=new likeService();
const passport=require("passport");
const passportAuth=require("./config/jwt-middleware");

const app=express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

app.use('/api',apiRoutes);

app.use(passport.initialize());
passportAuth(passport);


app.listen(3000, async()=>{
    console.log("server started");
    await connect();
    console.log('Mongo db connected');
});
