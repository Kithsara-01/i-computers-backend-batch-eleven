import jwt from "jsonwebtoken";

export default function authenticate(req, res, next) {

        const header = req.header("Authorization"); // frontend/postman eke header eken ena value eka ganna
        
        if(header == null){
            next()

        }else{
            const token = header.replace("Bearer ", ""); // header eken ena value eka token ekata convert karanwa, Bearer word eka replace karanwa, meka frontend/postman eke header e

            jwt.verify(token, "secretkey99!!!!!" , 
                (err, decoded)=>{

                    if(decoded == null){
                        res.status(401).json({message: "Invalid token, please login again"})  // token eka invalid unoth 401 error ekak yawanna.
                    }else{

                        req.user = decoded; // token eka valid unoth req object ekata user data eka add karanwa, meka controllers eke use karanna puluwan.
                        next()
                    }
                }
            )   

        }

    }