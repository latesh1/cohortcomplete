const bcrypt = require("bcrypt");
const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "password";
const {UserModel,TodoModel}=require("./db");
const mongoose= require("mongoose");
const {z} = require("zod");
mongoose.connect("mongodb+srv://admin:admin@cluster0.jpgkeae.mongodb.net/todo-app-database");
const app = express();
app.use(express.json());
app.post("/signup", async function(req,res){
  const requiredbody = z.object({
    email:z.string().min(3).max(100).email(),
    name:z.string().min(3).max(100),
    password:z.string().min(3).max(50)
  })
  const  parseddatawithsuccess = requiredbody.safeParse(req.body);
  if(!parseddatawithsuccess.success){
    res.json({
      message:"incorrect format",
      error:parseddatawithsuccess.error 
    })
    return
  }
  const email = req.body.email;
  const password = req.body.password;
  const name = req.body.name;

  // if(typeof email !== "string" || email.length<5 ||  !email.includes("@")){
  //   res.json({
  //     message:"incorrect email"
  //   })
  //   return 
  // }
  let errthrown = false;
 try{
  const hashedpassword = await bcrypt.hash(password,5);
  console.log(hashedpassword);

 await UserModel.create({
    email:email,
    password:hashedpassword,
    name:name
  });
}catch(e){
  res.json({
    message:"user already exist"
  })
errthrown = true;
}
if(!errthrown){
  res.json({
    message:"you are logged in"
  })
}
});
app.post("/signin",async function(req,res){
  const email = req.body.email;
  const password = req.body.password;
  const response = await UserModel.findOne({
    email:email
  })
  if(!response){
    res.status(403).json({
      message :"user does not exist in our db "
    })
    return 
  }
  const passwordmatch =  await bcrypt.compare(password,response.password);
  
  if(passwordmatch){
    const token =jwt.sign({
    id : response._id.toString()
  },JWT_SECRET);
    res.json({
      token:token
    });

  }else{
    res.status(403).json({
      message:"incorrect credentials"
    })
  }
    
});
app.post("/todo",auth, async function(req,res){
    const userid = req.userid;
    const title = req.body.title;
    await TodoModel.create({
      title,
      userid
    })
    res.json({
      userid:userid 
    })
});
app.post("/todos",auth, async function(req,res){
  const userid = req.userid;
  const todos = await TodoModel.find({
    userid:userid
  })
  res.json({
    todos
  })
});
function auth(req,res,next){
  const token = req.headers.token;
  const decodeddata = jwt.verify(token,JWT_SECRET);
  if(decodeddata){
    req.userid =decodeddata.id;
    next();
  }else{
    res.status(403).json({
      message:"incorrect credentials"
    })
  }
}

app.listen(3000);