const express = require('express');
const app = express();
const cors = require('cors');
const doctorroute = require('./doctorroute');
const patientrout = require('./patientrout');

const port = 6000;
const mongoose = require('mongoose');
const url=require(".env");




mongoose.connect('url', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((error) => {
    console.error('MongoDB connection error:', error);
});

  app.use(cors());
  app.use(express.json());  
  


app.use('/doctors', doctorroute);
app.use('/patients', patientrout);

app.get('/', (req, res) => {            

    res.send('Hello World!');
});

app.listen(port, () => {
    console.log("Example app listening at localhost");
});
