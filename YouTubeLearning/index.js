// const http = require('http');
// const fs = require('fs');
// const url = require('url');

// const myServer = http.createServer((req,res)=>{
//     if(req.url === '/favicon.ico') return res.end();
//     const log = `${Date.now()}: ${req.method} path=> ${req.url} New Request Received\n`;
//     const myUrl = url.parse(req.url,true);
    
//     fs.appendFile('./log.txt', log, (err, data)=>{
//         switch(req.url){
//             case '/': 
//             if(req.method === 'GET') res.end("Home Page");
//             break;
//             case '/about': res.end('About Page');
//                 res.end(`Hi about page`);
//             break;
//             default: res.end('404 Page Not Found');
//         }
        
//     })
    
// })

// myServer.listen(8000, ()=> console.log("Server Started"));

////////////////////// By using express ///////////////////////////////

const express = require('express');
const app = express();

app.get('/',(req,res)=>{
    return res.send('Hello from Home Page');
})

app.get('/about', (req,res)=>{
    return res.send("Hello from About Page" + " hey " + req.query.name + " your age is " + req.query.age);
});

app.listen(8000, ()=> console.log("Server Started on port 8000"));