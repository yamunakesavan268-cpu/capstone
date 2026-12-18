import jwt from "jsonwebtoken";
export default function auth(req,res,next){const h=req.headers.authorization||"",t=h.startsWith("Bearer ")?h.slice(7):null;if(!t)return res.status(401).json({message:"Login required"});try{req.userId=jwt.verify(t,process.env.JWT_SECRET).userId;next();}catch{return res.status(401).json({message:"Invalid or expired token"});}}
