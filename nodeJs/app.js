console.log("hello world");

let fs = require('node:fs');
// fs.writeFile('backup/log.txt','Testing the File Details',(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log('File created');
// })

// fs.appendFile('log.txt','\n Log the new data',(err)=>{
//         if(err){
//             console.log(err);
//         }
//         console.log('data');
// })

// fs.rename('log.txt','logged.txt',(err)=>{
//         if(err){
//             console.log(err);
//         }
//         console.log('data');
// })

// fs.copyFile('logged.txt','backup/data.txt',(err)=>{
//      if(err){
//             console.log(err);
//         }
//         else{
//             console.log('backed up!');
//         }
// })

// delete the file
// fs.unlink('logged.txt',(err)=>{
//          if(err){
//             console.log(err);
//         }
//         else{
//             console.log('Deleted!');
//         }
// })

// remove the folder with files
// fs.rmdir('backup',{recursive:true},(err)=>{
//          if(err){
//             console.log(err);
//         }
//         else{
//             console.log('backup folder Deleted!');
//         }
// })