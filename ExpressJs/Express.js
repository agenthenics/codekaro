const express = require('express')
const app = express();
app.set('view engine','ejs')
// Middleware for Express to receive the post values
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{    
    res.send('Welcome To Express JS');
})

app.get('/form',(req,res)=>{
    res.render('form');
})
app.get('/submit',(req,res)=>{    
    res.render('welcomeForm')
})

app.post('/submit',(req,res)=>{    
    res.render('welcomeForm',{ formData: req.body })
})
app.listen(5000,(req,res)=>{
    console.log('Express is running');
})