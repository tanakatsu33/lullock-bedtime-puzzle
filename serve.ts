// Local convenience only: the game itself works with any plain static server.
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('./game/',import.meta.url));
const port=Number(process.argv[process.argv.indexOf('--port')+1])||8080;
const mime:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json'};
createServer((req,res)=>{
 try {
  const url=new URL(req.url||'/', 'http://localhost');
  const name=decodeURIComponent(url.pathname);
  const file=resolve(root,'.'+(name.endsWith('/')?name+'index.html':name));
  if(!file.startsWith(resolve(root)+sep)){res.writeHead(403).end();return;}
  if(!statSync(file).isFile())throw new Error('not a file');
  res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream','cache-control':'no-store'});res.end(readFileSync(file));
 }catch{res.writeHead(404).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`Lullock ready on http://localhost:${port}`));
