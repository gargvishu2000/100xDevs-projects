
const jwt=require("jsonwebtoken")

function auth(req,res,next){
    const token = req.headers.token;
    const decoded = jwt.verify(token,"secretKey123")

    if(decoded.userId){
        req.userId = decoded.userId
        next();
    }else{
        res.status(403).json({
            message:"Invalid token"
        })
    }
}

module.exports = {
    auth
}