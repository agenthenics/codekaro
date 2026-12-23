const http = require('http');
const port=4000;
http.createServer(async (req,res)=>{
    try{
        const response = await fetch('https://sinister-shadow-g67gr6gw66gh9vr-3000.app.github.dev/');
        const products = await response.json();
        res.end('Products are: ' + products.join(', '));
    }catch(err){
        res.statusCode = 503;
          res.end('Products server is not running');
    }
}).listen(port, () => console.log('Main server on '+port));