const account = require("../data/account.data");

exports.getbalance = (req,res)=>{
    try{
        if (!account){
            return res.status(404).json({
                success : false,
                message : "No account"
            });
        }
        if (account.blance===0){
            return res.status(400).json({
                success : false,
                message : "no money in the account"    
            })
        }
        return res.status(200).json({
            success : true,
            message : "your account balnce is ",
            Data : account.blance
        });

    }catch(err){
        return res.status(500).json({
            success: false,
            message :"internal server error!",
            Error : err.message 
        });
    }
}


exports.depositeMoney =(req,res)=>{
    try {
        const ammount =Number(req.body.Number);
    if(!ammount){
        res.status(400).json({
            success:false,
            message:"money is require"

        })
    }

    if(ammount<=0 ){
        return req.status(400).json({
            success: false,
            message: "plz enter the valide number"
        })
    }
    account.blance+=ammount;
    return req.status(200).json({
        success : true,
        message: "money deposide succefully!",
        Data: account.blance
    });
    }catch(err){
        return res.status(500).json({
            success : false,
            message : "internal server error!",
            error : err.message

        })
    }
};

exports.withdraw=(req,res)=>{
    try{
        const ammount =Number(req.body.ammount);
    if(!ammount){
        return res.status(400).json({
            success:false,
            message : "money is require",
        });
    }
    if(ammount<=0){
        return res.status(400).json({
            success : false,
            message: "please enters the valide number"

        });
    }
    if(ammount>ammount.blance){
        res.status(404).json({
            success: false,
            message : "paise nay mitra tejashree la call kar"
        })
    }
    account.blance -= account.blance;
    return res.status(200).json({
        success: true,
        message : "amout withdraw suceefully!",
        Data : account.blance
    })


    }catch(err){
        return res.status(500).json({
            success: false,
            message: "internal server error!",
            error :err.message
        })
    }
}
