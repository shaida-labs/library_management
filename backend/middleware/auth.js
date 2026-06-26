const authMiddleware =(req,res,next)=>{

    if(req.headers.authorization){
        next();
    } 
    else{
        res.status(401).json({
            message:"Access denied!sow your ID"
        });
    }
};

module.exports =authMiddleware;