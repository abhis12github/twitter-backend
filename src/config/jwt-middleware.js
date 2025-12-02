const User = require('../models/user');

const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;

const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: 'twitter_secret'
}

const passportAuth = (passport) => {
    try {
        passport.use(new JwtStrategy(opts, async(jwt_payload, done)=>{
            const user=await User.findById(jwt_payload.id);
            if(!user){
                done(null,false);
            }else{
                done(null,user);
            }
        })); 
    } catch (error) {
        console.log(error);
    }
    
}

module.exports=passportAuth;