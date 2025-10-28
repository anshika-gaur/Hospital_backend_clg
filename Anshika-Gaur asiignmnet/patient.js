const mongoose=require('mongoose');
const Schemapatient= new mongoose.Schema({
    name:string,
   disease: string,
   wardNumber:Number,
   admittedDate:Date

});
const patt =mongoose.model("patient",Schemapatient);
module.exports=patt;