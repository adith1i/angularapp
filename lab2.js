const http1 = require('http');

http1.createServer(function(req, res) {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.write('<marquee><p style="color:purple;">WELCOME HOME</p></marquee>');
  res.end();  
}).listen(8090);
