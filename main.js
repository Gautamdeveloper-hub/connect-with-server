
const express = require('express')
const app = express()
const port = 3000

const mongoose = require('mongoose');
const Employee = require("./models/Employee")

  mongoose.connect('mongodb://27017/Company');  // this is imports connect to mongodb 

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index', { foo: 'FOO' });
})
app.get('/generate', async (req, res) => {

  for (let index = 0; index < 10; index++) {
    let e = await Employee.create({
      name: "gautam",
      salary: 20000,
      languages: "Python",
      city: "Ktm",
      isManager: true

    })
    console.log(e)

  
  }
 res.render('index', { foo: 'FOO' });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})