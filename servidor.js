const http = require('http');
const fs = require('fs');
const path = require('path');

const servidor = http.createServer((req, res) => {
  let url = req.url === '/' ? '/index.html' : req.url;
  const archivo = path.join(__dirname, url);
  
  try {
    const datos = fs.readFileSync(archivo);
    const ext = path.extname(archivo);
    
    let tipoContenido = 'text/html';
    if (ext === '.mp3' || ext === '.mpeg') tipoContenido = 'audio/mpeg';
    else if (ext === '.png') tipoContenido = 'image/png';
    else if (ext === '.js') tipoContenido = 'application/javascript';
    else if (ext === '.css') tipoContenido = 'text/css';
    
    res.writeHead(200, { 'Content-Type': tipoContenido });
    res.end(datos);
  } catch (err) {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

servidor.listen(8000, () => {
  console.log('✓ Servidor corriendo en http://localhost:8000');
});
