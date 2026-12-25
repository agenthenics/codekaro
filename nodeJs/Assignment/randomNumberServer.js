const http = require('http')
const fs = require('fs')

const os = require('os')
const localDate = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
}).format(Date.now());


function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      // Skip internal (i.e. 127.0.0.1) and non-IPv4 addresses
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}
// console.log('Local IP:', getLocalIP());


// function create to generate random number
function generateRandomNumber(){
    return Math.floor(Math.random() * (9 - 2 + 1) + 4);
}
// initially calling the function
let randomNumber = generateRandomNumber(); 


// setInterval to call the random values after 2 secs.
setInterval(() => {
 randomNumber = generateRandomNumber();
  console.log('New number:', randomNumber);
}, 2000);


// created server to call the page referesh changes with meta refresh
const server = http.createServer((req,res)=>{
        let log = `${localDate} request received from '${req.url}'\n`
        let server_req = `Reqested from IP: `+getLocalIP();
        fs.appendFile('server.log',`${server_req} \n ${log}`,(err)=>{
                if(err){
                    console.log(err);
                }                
        })

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`<!DOCTYPE html>
        <html>
        <head>
            <meta http-equiv="refresh" content="2"> 
            <title>Random Number</title>
        </head>
        <body>
            <h1>Random Number: ${randomNumber}</h1>
        </body>
        </html>`);
})

server.listen(3000,()=>{
    console.log('server is running in port 3000')
})