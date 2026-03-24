require('dotenv').config({quiet:true});
const path= require('path');
const express = require('express');

const app = express();

app.use(express.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname,'public')));

app.set("view engine","ejs");
app.set("views","views");





const port = process.env.PORT || 8000;

const server = app.listen(port, () => {
    console.log(`server is working on port ${port}`);
});


server.on('error',(err)=>{
    if(err.code === 'EADDRINUSE'){
        console.error("Your port is busy");
        return process.exit(0);
    }else{
        console.error(err);
    }
});