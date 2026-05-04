const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/upload' && req.method === 'POST') {
    const filePath = path.join(process.cwd(), 'upload.txt');

    const writeStream = fs.createWriteStream(filePath);

    req.pipe(writeStream);

    writeStream.on('finish', () => {
      res.writeHead(200);
      res.end('Upload successful');
    });

    writeStream.on('error', (err) => {
      res.writeHead(500);
      res.end('Internal Server Error');
    });

    req.on('error', (err) => {
      res.writeHead(400);
      res.end('Request error');
    });

  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});