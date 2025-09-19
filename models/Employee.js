 const mongoose = require( "mongoose")


const employeeSchema = new mongoose.Schema({
  name: String,
  Salary:Number,
  languages:String,
 City: String,
 isManager:Boolean

});

const Employee = mongoose.model('Employee', employeeSchema);
module.export=Employee 
