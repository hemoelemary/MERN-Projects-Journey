const { ratelimit } = require("../src/config/upstash")

const rateLimiter = async(req,res,next)=>{
    try{
        // every user will be rate limited specifically id in rate limit

        const {success}=await ratelimit.limit('my limit key');
        if(!success){
            return res.status(429).json({
                message:'too many requests'
            })
        }
        next()
    }catch(err){
        console.log(err)
    }
}
module.exports = rateLimiter