// Cờ Tỷ Phú Việt Nam - server (chơi qua điểm phát sóng / wifi): node server.js
const http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');
const E=require('./engine'),rooms=E.rooms,act=E.act,J='application/json',rd=f=>fs.readFileSync(path.join(__dirname,f));
let dev=[]; // quét thiết bị trong điểm phát sóng ở nền, không làm đứng server
function scan(){try{cp.execFile('ip',['neigh'],{timeout:2000},(er,out)=>{if(er||!out)return;const seen={},v=[];
 out.split('\n').forEach(l=>{const a=l.trim().split(/\s+/),ip=a[0],i=a.indexOf('lladdr'),mac=i>0?a[i+1]:null,st=a[a.length-1];
  if(/^\d+\.\d+\.\d+\.\d+$/.test(ip)&&mac&&/REACHABLE|DELAY|STALE/.test(st)&&!seen[mac]){seen[mac]=1;v.push({ip,mac})}});dev=v})}catch(_){}}
scan();setInterval(scan,3000);
const hot=()=>{const nm={},seen={};Object.values(rooms).forEach(r=>r.cl.forEach(c=>{if(c.ip&&c.ip.includes('.')&&c.ip!='127.0.0.1'){const n=r.s.pl.filter(p=>p.cid==c.cid).map(p=>p.n).join(', ');nm[c.ip]=n||nm[c.ip]||''}}));
 const v=dev.map(d=>({...d,name:nm[d.ip]||undefined}));v.forEach(d=>seen[d.ip]=1);Object.keys(nm).forEach(ip=>{if(!seen[ip])v.push({ip,name:nm[ip]||undefined})});return v};
http.createServer((q,r)=>{const u=new URL(q.url,'http://x'),p=u.pathname;
 r.setHeader('Access-Control-Allow-Origin','*');r.setHeader('Access-Control-Allow-Private-Network','true');
 if(q.method=='OPTIONS'){r.writeHead(204,{'Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST'});return r.end()}
 if(p=='/info'){const ips=[];try{for(const l of Object.values(os.networkInterfaces()))for(const a of l)if(a.family=='IPv4'&&!a.internal)ips.push(a.address)}catch(e){}r.writeHead(200,{'Content-Type':J});return r.end(JSON.stringify({ips,port:3000}))}
 if(p=='/ver'){r.writeHead(200,{'Content-Type':J});return r.end(JSON.stringify({ver:E.ver}))}
 if(p=='/hotspot'){r.writeHead(200,{'Content-Type':J});return r.end(JSON.stringify(hot()))}
 if(p=='/rooms'){r.writeHead(200,{'Content-Type':J});return r.end(JSON.stringify(Object.values(rooms).filter(x=>x.s.st=='lobby').map(x=>({c:x.s.code,h:x.s.pl[0]&&x.s.pl[0].n,n:x.s.pl.length}))))}
 if(p=='/ev'){const rm=rooms[u.searchParams.get('room')];if(!rm){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache'});r.write('retry: 2000\n\n');
  const ip=(q.socket.remoteAddress||'').replace('::ffff:',''),c={res:r,ip,cid:u.searchParams.get('cid')};rm.cl.push(c);console.log('📶 '+ip+' vào phòng '+rm.s.code);E.out(rm);
  const hb=setInterval(()=>r.write(': ping\n\n'),15000);
  return q.on('close',()=>{clearInterval(hb);rm.cl=rm.cl.filter(x=>x!=c);E.out(rm)})}
 if(p=='/do'&&q.method=='POST'){let t='';q.on('data',d=>t+=d);
  return q.on('end',()=>{let j;try{j=act(JSON.parse(t))}catch(e){j={err:'Lỗi server'}}
   r.writeHead(200,{'Content-Type':J});r.end(JSON.stringify(j))})}
 if(p=='/engine.js'){r.writeHead(200,{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-store'});return r.end(rd('engine.js'))}
 r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});r.end(rd('index.html'))
}).listen(3000,()=>{
 console.log('Cờ Tỷ Phú bản '+E.ver+' — server chạy. Máy chủ mở: http://127.0.0.1:3000');
 try{for(const l of Object.values(os.networkInterfaces()))for(const a of l)if(a.family=='IPv4'&&!a.internal)console.log('Máy khác mở: http://'+a.address+':3000')}
 catch(e){console.log('Máy khác mở: http://<IP điểm phát sóng>:3000 (thường 192.168.x.1)')}});
