const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();

app.use(
  cors({
    origin: [
      "https://student-enquiry.vercel.app",
      "https://kamal-studentenquiry.vercel.app",
      "https://kamal-student-enquiry.vercel.app",
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

mongoose
  .connect(
    "mongodb://kamaljeetkaur78144_db_user:Ty5jjV7Dskv9naPa@ac-ogrurtz-shard-00-00.w46tf9k.mongodb.net:27017,ac-ogrurtz-shard-00-01.w46tf9k.mongodb.net:27017,ac-ogrurtz-shard-00-02.w46tf9k.mongodb.net:27017/student-enquiry?ssl=true&replicaSet=atlas-uwy0od-shard-0&authSource=admin&appName=projectCluster"
  )
  .then(() => {
    console.log("mongodb connected");
  })
  .catch((err) => {
    console.log("mongodb connection error:", err.message);
  });

// Schema & model for registration page
const detail = mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  course: String,
  gender: String,
  password: String,
  role: String,
});

const reg = mongoose.model("reg", detail, "reg");

app.post("/api/register", async (req, res) => {
  try {
    const finduser = await reg.findOne({ email: req.body.email });
    if (finduser) {
      return res.send({ statuscode: 0, msg: "email is already registered" });
    }

    const hashpass = bcrypt.hashSync(req.body.password, 10);
    const result = new reg({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      password: hashpass,
      role: req.body.role || "student",
      course: req.body.course,
      gender: req.body.gender,
    });

    const response = await result.save();
    if (response) {
      res.send({ statuscode: 1, msg: "registration successfull" });
    } else {
      res.send({ statuscode: 2, msg: "an error occured" });
    }
  } catch (err) {
    res.send({ statuscode: 2, msg: "an error occured" });
  }
});


// login post api model from registration folder

app.post("/api/login",async(req,res)=>{
    if(req.body.email=="Admin@gmail.com"&& req.body.password=="Admin@123"){
        res.send({statuscode:1,msg:"Welcome Admin"})
    }
    else{
        const userfind= await reg.findOne({email:req.body.email})
        if(userfind){
            const hashpass=userfind.password
            const matchpass=bcrypt.compareSync(req.body.password,hashpass)
            if(matchpass){
                res.send({statuscode:2,msg:"Login successful", role:"user",id:userfind._id})
            }
            else{
                res.send({statuscode:3,msg:"incorrect password"})
            }
        }
        else{
            res.send({statuscode:4,msg:"No user find register first "})
        }
        
    }
})

// enquiry model,schema new 

const enq=mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    city:String,
    course:String,
    topic:String,
    mode:String,
    message:String,
    userid:String,
    status:{
      type:String,
      default:"pending"
    }

})

const enqmodel=mongoose.model("enquiry",enq,"enquiry")

app.post("/api/enquiry",async(req,res)=>{
  try{
      const result=new enqmodel({
        name:req.body.name,
        email:req.body.email,
        phone:req.body.phone,
        city:req.body.city,
        course:req.body.course,
        topic:req.body.topic,
        mode:req.body.mode,
        message:req.body.message,
        userid:req.body.userid,
        status:req.body.status
    })
    const response=await result.save()
    if(response){
        res.send({statuscode:1,msg:"Enquiry is submitted successfully"})
    }
    else{
        res.send({statuscode:0,msg:"an error occurred"})
    }
  }
  catch(err){
    res.send({statuscode:2,msg:"an error occurred "})
  }
})





// admin dash all enquires use model schema of enquiry.jsx to make get api 

app.get("/api/allenquires",async(req,res)=>{
  const enq=await enqmodel.find()
  if(enq){
    res.send({statuscode:1,enquirydata:enq})
  }
  else{
    res.send({statuscode:0})
  }
})




// get api from enquiry model to update status or show enquiry count

app.get("/api/status",async(req,res)=>{
  const total=await enqmodel.countDocuments()

  const pending=await enqmodel.countDocuments(
 { status:"pending"})

 const progress=await enqmodel.countDocuments(
 {status:"progress"})

 const resolved=await enqmodel.countDocuments(
{ status:"resolved"})
res.send({
  total:total,
  pending:pending,
  progress:progress,
  resolved:resolved
})

})

// delete api of detail page model took from enquiry.jsx 
app.delete("/api/deletedata/:id",async(req,res)=>{
  const del= await enqmodel.deleteOne({_id:req.params.id})
  if(del){
     res.send({statuscode:1,msg:"Data is deleted"})
  }
  else{
    res.send({statuscode:0,msg:"an error occurred"})
  }
})

// update api of detail same like delete 

app.put("/api/updatedata/:id", async(req,res)=>{
  const up=await enqmodel.findByIdAndUpdate(req.params.id,
    { $set:{
      name:req.body.name,
      email:req.body.email,
      phone:req.body.phone,
      city:req.body.city,
      course:req.body.course,
      topic:req.body.topic,
      mode:req.body.mode,
      message:req.body.message,
      status:req.body.status

    }})
    if(up){
      res.send({statuscode:1})
    }
    else{res.send({statuscode:0})}
})


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});