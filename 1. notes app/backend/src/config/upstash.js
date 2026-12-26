const {Ratelimit} = require('@upstash/ratelimit')
const {Redis} = require('@upstash/redis')
const dotenv = require('dotenv');
dotenv.config()


// create a rate limiter allows 10 request per 20 s
const ratelimit = new Ratelimit(
    {
        redis:Redis.fromEnv(),
        limiter : Ratelimit.slidingWindow(100,'120 s')

    }
)
module.exports = {ratelimit}