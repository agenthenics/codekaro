const http = require('http');
const { json } = require('stream/consumers');
const port = 3000;
http.createServer((req,res)=>{
    let products = JSON.stringify(['PEN','Books','Apsara','Nataraj']);    
    res.setHeader('Content-Type', 'application/json');    
    res.end(products);
    // res.end(JSON.stringify(['PEN','BOOKS','PENCIL']));
}).listen(port, () => console.log('Products server on '+ port));