//root file

require('dotenv').config();     //TO GET PORT OR ANYTHINGS FROM .ENV FILE
const PORT=process.env.PORT || 3000;       //GET THE PORT FROM ENV
const express=require('express');      //GET EXPRESS TO MAKE API CALLS
const cors=require('cors');            //ALLOW CROSS ORIGIN REQUESTS FROM THE REACT APP
const app=express();     //ASSIGN EXPRESS TO APP FOR FUTURE USE
const connectToDB=require('./database/db')       //COONECT TO MONGODB DATABASE
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());        //USE EXPRESS JSON FOR READING THE PAYLOAD BODY WHILE MAKING API CALLS
const authRoutes=require('./routes/auth-routes')    //READ ROUTES FOR THE PARTICULAR API METHODS
const homeRoutes=require('./routes/home-routes') 
const adminRoutes=require('./routes/admin-routes') 
const uploadImageRoutes=require('./routes/image-routes')
app.use('/api/auth',authRoutes);              //USE IT FOR DYNAMIC ROUTING  A collection of routes that itself behaves like middleware
app.use('/api/home',homeRoutes);
app.use('/api/admin',adminRoutes);
app.use('/api/image',uploadImageRoutes);
connectToDB();            //CALL THE DB CONNECT METHOD
app.listen(PORT,()=>{       //MAKE APP TO LISTEN FOR PORT.
console.log(`server is now listening to PORT ${PORT}`)
})