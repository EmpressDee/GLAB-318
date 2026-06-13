	
  const http = require("http");
const hostname = "127.0.0.1";
const port = 3000;
    
//     const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello World!\n');
// });
// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.write('<h1 style="color: purple">With Your Powers Combined...</h1>');
  res.write('<p style="color: blue">I Am Captain Planet!!!</p>');
  res.end();
});