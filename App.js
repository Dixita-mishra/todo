const express=require('express');
const mongoose=require('mongoose');
const cookieParser=require('cookie-parser');

const authRoutes=require('./routes/AuthRoutes');
const todoRoutes=require('./routes/TodoRoutes');

require('dotenv').config();

const app=express();
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(express.json());
app.use(express.static('public'));

app.set('view engine','ejs');

mongoose.connect(process.env.MONGO_URI).then(()=>{
    app.listen(3000,()=>{
        console.log("Connected to DB and Server is running on port 3000");
    })
});
app.use('/',authRoutes);
app.use('/todos',todoRoutes);