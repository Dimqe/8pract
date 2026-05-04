const http = require('http');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/count' && req.method === 'POST') {
    let totalBytes = 0;
    let chunksCount = 0;

    req.on('data', (chunk) => {
      chunksCount++;
      totalBytes += chunk.length;
    });

    req.on('end', () => {
      const result = {
        bytes: totalBytes,
        chunks: chunksCount
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    });

    req.on('error', (err) => {
      res.writeHead(500);
      res.end(JSON.stringify({ error: err.message }));
    });

  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Counter server listening on port ${PORT}`);
});