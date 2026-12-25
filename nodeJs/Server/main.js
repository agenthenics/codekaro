const http = require('http');
const port=4000;
http.createServer(async (req,res)=>{
    try{
        let url = "https://sinister-shadow-g67gr6gw66gh9vr-3000.app.github.dev/";        
        const response = await fetch(url);   
        const product = await response.json();        
        res.end('Products are: ' + product.join(','));
               
    }catch(err){
        res.statusCode = 503;       
        res.end('Products server is not running: '+err);
    }
}
).listen(port, () => console.log('Main server on '+port));