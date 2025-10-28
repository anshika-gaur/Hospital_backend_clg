const mongoose=require('mongoose');
const Schemadoctor= new mongoose.Schema({
    name:string,
    email:string,
    password:string
});
const doctor =mongoose.model("doc",Schemadoctor);
module.exports=doctor;