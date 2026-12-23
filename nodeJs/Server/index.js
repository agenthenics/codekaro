const fs = require('fs');
const http = require('http');

// http.createServer((req, res) => {
//   res.end('Hello from server 2');
// }).listen(8000, () => console.log(`Running on port 8000`));

const server = http.createServer((req,res)=>{
        let log = `${Date.now()} request received from '${req.url}'\n`
        fs.appendFile('log.txt',log,()=>{
            switch(req.url){
                case '/':
                    res.end('<h1>This is homepage</h1>')
                break
                case '/about':
                    res.end('<h1>This is about page to know about my website</h1>')
                break
                default:
                    res.end('<h1>404, page not found</h1>')
            }
        })
})

server.listen(8000,()=>{
    console.log('server is running in port 8000')
})