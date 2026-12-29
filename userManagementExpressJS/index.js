const express = require('express')
const app = express();
const port=6500;
app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));

let users=[];





app.get('/',(req,res)=>{
     let usersCount = users.length;    
    res.render('addUser',{users,usersCount})    
})


app.post('/save', (req,res)=>{
    let {username, email, age,mobile,url} = req.body;
    user = {
        username: username,
        email: email,
        age: age,
        mobile: mobile,
        url:url
    }
  
    users.push(user);
    res.redirect('/')
})
app.get('/edit/:id/post',async (req,res)=>{
    let editData = [];
    let id = req.params.id;    
    let user = users[id];
    editData.push(user);
    console.log(editData);       
    res.render('editUser',{id,editData})  
    
})

app.post('/updateUser/:id',async (req,res)=>{
    let id = req.params.id;
    const { username, email, age, mobile, url } = req.body;
    users[id] = { ...users[id], username, email, age, mobile, url };   
    res.redirect('/')    
})

app.post('/delete',(req,res)=>{
    let {id} = req.body;    
    users.splice(id,1);
    res.redirect('/')
})

app.get('/{*splat}', (req,res)=>{
    res.render('404')
})

app.listen(port,(req,res)=>{
    console.log('Running on port no: '+port);
})
