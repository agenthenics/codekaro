const http = require('http')
const fs = require('fs')
const url = require('url')

const port = 3000;

const localDate = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
}).format(Date.now());

const myServer = http.createServer((req,res)=>{
    if(req.url === '/favicon.ico') {
                res.end('');
    }else{ 
        
        // const parsed = url.parse(req.url, true);
         res.setHeader('Content-Type', 'text/plain');
        let log = `${localDate} request received from '${req.url}'\n`    
        fs.appendFile('Log.txt',`${log}`,()=>{
            switch(req.url){
                case '/':                    
                    res.end('<h1>You are at / so called nowhere page</h1>');
                break
                 case '/home':
                    res.end('<h1>You are at '+parsed.pathname+' page</h1>');
                break
                case '/profile':
                    res.end('<h1>You are at users profile page</h1>');
                break
                // case '/search':
                case '/search':
                    console.log(parsed.pathname);
                    console.log(JSON.stringify(parsed.query));
                    // console.log(parsed.query);
                res.end('Searching: ' + parsed.pathname);
                break;             
                default:
                    res.end('<h1>404, Page not Found</h1>')
            }
        })
    }   
})


myServer.listen(port,()=>{
     console.log('Your server is running on Port no ' + port);
})
