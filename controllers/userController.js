import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function createUser(req, res) {

    try{
        const user =   await User.findOne({email : req.body.email});

        if(user != null){
            res.json({message : "User already exists"})
            return; // if eken kiayawena de unoth meathanin yata tika (else) execute wenne nathi wenna retun keywrd eka use karananwa.
        }

        const passwordHash = bcrypt.hashSync(req.body.password, 10);

        const newUser = new User({  // new user kenek create karanna ona nam mehema karanna puluwan.
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : passwordHash,

        })

        await newUser.save();  // new user kenek save unata passe , 
        res.json({message : "User created successfully"}) //user saved kiyala mssage eka yawanna
            
    }catch(err){
        res.json({message : err.message})
        }

    
}


export async function loginUser(req, res) {
    try{
        const email = req.body.email;
        const password = req.body.password;


        if(email == null || password == null)
        {
            res.status(400).json({message : "Email and password are required"})  // user ge paththen karana waradi walata -> 400
            return;
        }

        const user = await User.findOne({email : email});

        if(user == null){
            res.status(404).json({message : "User not found"})   // user kenek ilana de system ekata di ganna barinam -> 404
            return;
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password); // parameers - .compareSync(user ewapu password eka, database eke thiyana password eka)

        if(isPasswordValid){

            const token = jwt.sign( // token ekak create karanna jwt.sign() method eka use karanwa, meka 3 parameters ganna puluwan, 1st parameter - token eke data, 2nd parameter - token eka sign karanna use karana key eka, 3rd parameter - token eke expiration time eka.
                {
                    email : user.email,
                    firstName : user.firstName,
                    lastName : user.lastName,
                    isAdmin : user.isAdmin,
                    isBlocked : user.isBlocked,
                    isEmailVerified : user.isEmailVerified,
                    image : user.image
                } ,
                "secretkey99!!!!!" ,  // meken token eka sign karanna use karana key eka, meka env file ekakata danna one.
            )


             res.json(
                {
                    message : "Login successful" , 
                    token : token
                }
            )  // login successful kiyala message ekak awith token eka yawanna.


        }else{
            res.status(401).json({message : "Invalid password"})
        }


    }catch(err){
        res.json({message : err.message})
    }
} 