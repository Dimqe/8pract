const http = require('http');
const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/missing-file' && req.method === 'GET') {
    const fileName = url.searchParams.get('fileName');

    if (!fileName) {
      res.writeHead(400);
      return res.end('Bad Request: fileName parameter is required');
    }

    const filePath = path.join(process.cwd(), fileName);

    fs.access(filePath, fs.constants.F_OK, (accessErr) => {
      if (accessErr) {
        res.writeHead(500);
        return res.end('Internal Server Error: File not found');
      }

      const source = fs.createReadStream(filePath);

      pipeline(source, res, (err) => {
        if (err && !res.headersSent) {
          res.writeHead(500);
          res.end('Internal Server Error');
        }
      });
    });
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});