(function(){
const D='Cao Bằng|1|60;Lai Châu|1|60;Điện Biên|1|70;Sơn La|1|70;Lạng Sơn|2|100;Lào Cai|2|100;Tuyên Quang|2|120;Thái Nguyên|2|120;Phú Thọ|3|140;Thanh Hóa|3|140;Nghệ An|3|160;Hà Tĩnh|3|160;Quảng Trị|4|180;Quảng Ngãi|4|180;Gia Lai|4|200;Đắk Lắk|4|200;Lâm Đồng|5|220;Khánh Hòa|5|220;Ninh Bình|5|240;Hưng Yên|5|240;Tây Ninh|6|260;Đồng Tháp|6|260;Vĩnh Long|6|280;An Giang|6|280;Cà Mau|6|280;Quảng Ninh|7|300;Bắc Ninh|7|300;Đồng Nai|7|320;Huế|7|320;Cần Thơ|7|320;Hải Phòng|8|350;Đà Nẵng|8|350;TP. Hồ Chí Minh|8|400;Hà Nội|8|400';
const O='Bắt đầu,Cao Bằng,Khí vận,Lai Châu,Thuế thu nhập,Bến tàu,Điện Biên,Cơ hội,Sơn La,Lạng Sơn,Lào Cai,Nhà máy điện,Tuyên Quang,Thái Nguyên,Phú Thọ,Vận xui,Thanh Hóa,Nghệ An,Thăm tù,Nhà ga Bắc,Hà Tĩnh,Khí vận,Quảng Trị,Quảng Ngãi,Bệnh viện,Gia Lai,Đắk Lắk,Cơ hội,Đậu xe,Lâm Đồng,Khánh Hòa,Nhà máy nước,Ninh Bình,Hưng Yên,Vận xui,Tây Ninh,Đồng Tháp,Nhà ga Nam,Vĩnh Long,An Giang,Viettel,Cà Mau,Quảng Ninh,Khí vận,Bắc Ninh,Đồng Nai,Vào tù,Cơ hội,Huế,Cần Thơ,Thuế cao cấp,Hải Phòng,Vận xui,Đà Nẵng,TP. Hồ Chí Minh,Hà Nội';
const SP={'Bắt đầu':['S'],'Thăm tù':['J'],'Đậu xe':['P'],'Vào tù':['G'],'Khí vận':['K'],'Cơ hội':['C'],'Vận xui':['V'],'Thuế thu nhập':['T',100],'Thuế cao cấp':['T',200],'Bệnh viện':['T',100],'Bến tàu':['r',200],'Nhà ga Bắc':['r',200],'Nhà ga Nam':['r',200],'Nhà máy điện':['u',150],'Nhà máy nước':['u',150],'Viettel':['u',150]};
const PR={};D.split(';').forEach(x=>{const[a,g,p]=x.split('|');PR[a]=['p',+p,+g]});
const B=O.split(',').map(n=>{const a=PR[n]||SP[n];return{n,t:a[0],p:a[1]||0,g:a[2]||0}});
// m: tiền (+nhận/-trả), g: đi tới ô, n: ô gần nhất (u nhà máy, r bến/ga), b: lùi bước, f: tới ô có chủ gần nhất, pe/ce: trả/thu mỗi người, jf: thẻ ra tù, sk: nghỉ lượt, j: vào tù
const CARDS={
 C:[{t:'Tiến thẳng về ô Bắt đầu, nhận 200 triệu',g:0},{t:'Tiến tới Hà Nội. Qua ô Bắt đầu thì nhận 200 triệu',g:55},{t:'Tiến tới TP. Hồ Chí Minh. Qua ô Bắt đầu thì nhận 200 triệu',g:54},
  {t:'Tiến tới nhà máy gần nhất. Có chủ thì gieo xúc xắc, trả gấp 10 lần số điểm',n:'u'},{t:'Tiến tới bến tàu/nhà ga gần nhất. Có chủ thì trả gấp đôi tiền thuê',n:'r'},{t:'Tiến tới bến tàu/nhà ga gần nhất. Có chủ thì trả gấp đôi tiền thuê',n:'r'},
  {t:'Ngân hàng trả cổ tức 50 triệu',m:50},{t:'Thẻ ra tù miễn phí (giữ lại, tự dùng khi vào tù)',jf:1},{t:'Lùi lại 3 bước',b:3},{t:'Đi thẳng vào tù, không nhận 200 triệu',j:1},
  {t:'Sửa chữa nhà cửa: 25 triệu mỗi nhà, 100 triệu mỗi khách sạn',rp:[25,100]},{t:'Nộp phạt vi phạm giao thông 15 triệu',m:-15},{t:'Đi tới Bến tàu. Qua ô Bắt đầu thì nhận 200 triệu',g:5},
  {t:'Tiến thẳng tới ô đắt nhất bàn cờ: Hà Nội',g:55},{t:'Bạn làm Chủ tịch hội đồng quản trị: trả mỗi người chơi khác 50 triệu',pe:50},{t:'Khoản đầu tư xây dựng đáo hạn, nhận 150 triệu',m:150}],
 K:[{t:'Tiến thẳng về ô Bắt đầu, nhận 200 triệu',g:0},{t:'Ngân hàng tính nhầm có lợi cho bạn, nhận 200 triệu',m:200},{t:'Trả phí khám bác sĩ 50 triệu',m:-50},{t:'Bán cổ phiếu thu lời 50 triệu',m:50},
  {t:'Thẻ ra tù miễn phí (giữ lại, tự dùng khi vào tù)',jf:1},{t:'Đi thẳng vào tù, không nhận 200 triệu',j:1},{t:'Nhận lãi từ quỹ nghỉ lễ 100 triệu',m:100},{t:'Hoàn thuế thu nhập, nhận 20 triệu',m:20},
  {t:'Sinh nhật bạn: thu của mỗi người chơi khác 10 triệu',ce:10},{t:'Bảo hiểm nhân thọ đáo hạn, nhận 100 triệu',m:100},{t:'Đóng viện phí 100 triệu',m:-100},{t:'Đóng học phí 50 triệu',m:-50},
  {t:'Nhận phí tư vấn dịch vụ 25 triệu',m:25},{t:'Thuế sửa đường: 40 triệu mỗi nhà, 115 triệu mỗi khách sạn',rp:[40,115]},{t:'Giải nhì cuộc thi sắc đẹp, nhận 10 triệu',m:10},{t:'Bạn được thừa kế gia tài 100 triệu',m:100}],
 V:[{t:'Công an thổi phạt vì quên mũ bảo hiểm: nộp 50 triệu',m:-50},{t:'Bị giật túi xách: mất 100 triệu',m:-100},{t:'Xe hỏng phải dắt đi sửa: trả 40 triệu',m:-40},{t:'Ốm nặng nhập viện: nghỉ 1 lượt và trả viện phí 50 triệu',m:-50,sk:1},
  {t:'Đi tiệc sang quên mang ví: trả 80 triệu',m:-80},{t:'Bão làm tốc mái: trả 30 triệu mỗi căn nhà (khách sạn tính 150 triệu)',rp:[30,150]},{t:'Làm vỡ đồ trong trung tâm thương mại: đền 100 triệu',m:-100},{t:'Đầu tư tiền ảo thua lỗ: mất 150 triệu',m:-150},
  {t:'Trộm đột nhập vào nhà: mất 100 triệu',m:-100},{t:'Kẹt xe giờ cao điểm: lùi lại 4 bước',b:4},{t:'Chơi game quá giờ bị sếp trừ lương: mất 50 triệu',m:-50},{t:'Mất chìa khóa nhà, gọi thợ phá khóa: trả 30 triệu',m:-30},
  {t:'Mời cả nhóm uống trà sữa: trả mỗi người chơi khác 20 triệu',pe:20},{t:'Bị chó hàng xóm rượt: chạy tới ô có chủ gần nhất phía trước (trả tiền thuê)',f:1},{t:'Mua hàng online gặp shop lừa đảo: mất 60 triệu',m:-60},{t:'Nghi ngờ trốn thuế, bị mời lên làm việc: đi thẳng vào tù',j:1}]};
const rooms={};
const log=(s,t)=>{s.log.push(t);s.log=s.log.slice(-6)};
const out=r=>{r.s.dv=r.cl.map(c=>({ip:c.ip,cid:c.cid}));const m='data:'+JSON.stringify(r.s)+'\n\n';r.cl.forEach(c=>c.res.write(m))};
function pay(s,i,a,to){const p=s.pl[i];p.m-=a;if(to!=null)s.pl[to].m+=a;
 if(p.m<0){if(to!=null)s.pl[to].m+=p.m;p.m=0;p.out=true;log(s,p.n+' phá sản!');
  for(const k in s.own)if(s.own[k]==i){delete s.own[k];delete s.hs[k]}
  const al=s.pl.filter(x=>!x.out);if(al.length<2){s.st='over';s.win=al[0]&&al[0].n}}}
const nxt=s=>{for(;;){s.turn=(s.turn+1)%s.pl.length;const q=s.pl[s.turn];if(q.out)continue;if(q.sk){q.sk--;log(s,q.n+' nghỉ 1 lượt');continue}break}s.ph='roll';s.dbl=0};
const fin=s=>{if(s.st!='play')return;const p=s.pl[s.turn];if(s.dbl&&!p.j)s.ph='roll';else nxt(s)};
function go(s,p,pos){if(pos<p.pos){p.m+=200;log(s,p.n+' qua Bắt đầu, nhận 200 triệu')}p.pos=pos}
function jail(s,p){p.pos=18;p.j=3;log(s,p.n+' vào tù!')}
const bc=(s,i)=>Math.max(5,Math.round(B[i].p/10))*2**(s.hs[i]||0);
function rent(s,i,o,dc){const q=B[i];
 if(q.t=='p'){const r=Math.max(2,Math.round(q.p/10));return(B.every((b,j)=>b.g!=q.g||s.own[j]===o)?r*2:r)*2**(s.hs[i]||0)}
 const c=B.filter((b,j)=>b.t==q.t&&s.own[j]===o).length;
 return q.t=='r'?25*2**(c-1):dc*(c>1?10:4)}
function card(s,i,c){const p=s.pl[i];
 if(c.m>0)p.m+=c.m;else if(c.m<0)pay(s,i,-c.m);
 s.pl.forEach((q,j)=>{if(j==i||q.out||p.out)return;if(c.pe)pay(s,i,c.pe,j);if(c.ce)pay(s,j,c.ce,i)});
 if(c.jf)p.jf=(p.jf||0)+1;if(c.sk)p.sk=1;
 if(c.rp){let h=0,H=0;for(const k in s.own)if(s.own[k]==i){const L=s.hs[k]||0;if(L>=6)H++;else h+=L}const a=h*c.rp[0]+H*c.rp[1];if(a){log(s,p.n+' trả '+a+' triệu tiền sửa chữa');pay(s,i,a)}}
 if(p.out||s.st!='play')return;
 if(c.j)return jail(s,p);
 if(c.b){p.pos=(p.pos-c.b+56)%56;return land(s,i)}
 let to=c.g,o2=null;
 if(c.n){let k=p.pos;do k=(k+1)%56;while(B[k].t!=c.n);to=k;o2=c.n=='u'?{u:1}:{r:1}}
 if(c.f)for(let n=1;n<56;n++){const x=(p.pos+n)%56;if(s.own[x]!=null){to=x;break}}
 if(to!=null){go(s,p,to);land(s,i,o2)}}
function land(s,i,o2){const p=s.pl[i],q=B[p.pos];s.ph='end';if(p.out||s.st!='play')return;
 if('pru'.includes(q.t)){const o=s.own[p.pos];
  if(o==null){s.ph='buy';return}
  if(o!=i){let a=rent(s,p.pos,o,s.dice[0]+s.dice[1]);
   if(o2&&o2.u)a=((1+Math.random()*6|0)+(1+Math.random()*6|0))*10;if(o2&&o2.r)a*=2;
   log(s,`${p.n} trả ${a} triệu cho ${s.pl[o].n} (${q.n})`);pay(s,i,a,o)}else if(q.t=='p'&&(s.hs[p.pos]||0)<6&&p.m>=bc(s,p.pos)){s.ph='build';return}}
 else if(q.t=='T'){log(s,`${p.n} nộp ${q.p} triệu (${q.n})`);pay(s,i,q.p)}
 else if(q.t=='G')jail(s,p);
 else if('KCV'.includes(q.t)){const dk=s.dk=s.dk||{};
  if(!dk[q.t]||!dk[q.t].length)dk[q.t]=CARDS[q.t].map((_,k)=>k).sort(()=>Math.random()-.5);
  const c=CARDS[q.t][dk[q.t].pop()];log(s,p.n+': '+c.t);s.cd={k:q.t,x:c.t,n:p.n,id:(s.cd?s.cd.id:0)+1};card(s,i,c)}}
function roll(s,i){const p=s.pl[i],d=[1+Math.random()*6|0,1+Math.random()*6|0],dbl=d[0]==d[1];s.dice=d;
 if(p.j&&p.jf>0){p.jf--;p.j=0;log(s,p.n+' dùng thẻ ra tù miễn phí')}
 if(p.j){if(!dbl){p.j--;log(s,p.n+' còn ở tù');if(!p.j){pay(s,i,50);log(s,p.n+' nộp phạt 50 triệu, được ra tù')}return nxt(s)}
  p.j=0;log(s,p.n+' tung đôi, ra tù');s.dbl=0}else s.dbl=dbl?1:0;
 go(s,p,(p.pos+d[0]+d[1])%56);land(s,i);if(s.ph!='buy'&&s.ph!='build')fin(s)}
function quit(s,i){const p=s.pl[i];p.out=true;p.m=0;log(s,p.n+' đã thoát');for(const k in s.own)if(s.own[k]==i){delete s.own[k];delete s.hs[k]}
 const al=s.pl.filter(x=>!x.out);if(al.length<2){s.st='over';s.win=al[0]&&al[0].n}}
function act(b){
 if(b.a=='create'){let c;do c=String(1000+Math.random()*9000|0);while(rooms[c]);
  rooms[c]={cl:[],s:{code:c,host:b.cid,st:'lobby',pl:[],own:{},hs:{},log:[],turn:0,ph:'',dice:[0,0]}};b.room=c}
 const r=rooms[b.room];if(!r)return{err:'Không có phòng này'};const s=r.s;
 if(b.a=='create'||b.a=='add'){if(s.st!='lobby')return{err:'Ván đã bắt đầu'};if(s.pl.length>=8)return{err:'Phòng đủ 8 người'};
  s.pl.push({n:(b.n||'').trim().slice(0,12)||'Người '+(s.pl.length+1),cid:b.cid,pos:0,m:1500,j:0,av:/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(b.av||'')&&b.av.length<14000?b.av:undefined})}
 else if(b.a=='start'){if(b.cid!=s.host||s.st!='lobby'||s.pl.length<2)return{err:'Cần ít nhất 2 người và chỉ chủ phòng được bắt đầu'};
  s.st='play';s.pz=0;s.ph='roll';s.turn=Math.random()*s.pl.length|0;s.dbl=0;log(s,'Bắt đầu! '+s.pl[s.turn].n+' đi trước (ngẫu nhiên)')}
 else if(b.a=='leave'){
  if(b.cid==s.host){s.st='closed';out(r);r.cl.forEach(c=>{try{c.res.end()}catch(_){}});delete rooms[b.room];return{ok:1,closed:1}}
  if(s.st=='lobby')s.pl=s.pl.filter(p=>p.cid!=b.cid);
  else if(s.st=='play'){const was=s.pl[s.turn]&&s.pl[s.turn].cid==b.cid;s.pl.forEach((p,i)=>{if(p.cid==b.cid&&!p.out)quit(s,i)});if(s.st=='play'&&was)nxt(s)}}
 else if(b.a=='pause'){if(b.cid!=s.host||s.st!='play')return{err:'Chỉ chủ phòng được tạm dừng'};s.pz=!s.pz;log(s,s.pz?'⏸ Chủ phòng tạm dừng ván':'▶ Ván tiếp tục')}
 else if(b.a=='end'){if(b.cid!=s.host)return{err:'Chỉ chủ phòng được kết thúc'};s.st='over'}
 else if(['roll','buy','skip'].includes(b.a)){if(s.st!='play')return{err:'Ván chưa chạy'};if(s.pz)return{err:'Ván đang tạm dừng'};
  const i=s.turn,p=s.pl[i];if(p.cid!=b.cid)return{err:'Chưa tới lượt bạn'};
  if(b.a=='roll'){if(s.ph!='roll')return{err:'Không thể tung'};roll(s,i)}
  else{if(s.ph!='buy'&&s.ph!='build')return{err:'Không có gì để mua'};const q=B[p.pos];
   if(b.a=='buy'){const bd=s.ph=='build',c=bd?bc(s,p.pos):q.p;if(p.m<c)return{err:'Không đủ tiền'};p.m-=c;
    if(bd){s.hs[p.pos]=(s.hs[p.pos]||0)+1;log(s,`${p.n} ${s.hs[p.pos]>=6?'nâng khách sạn':'xây nhà thứ '+s.hs[p.pos]} ở ${q.n} (${c} triệu)`)}else{s.own[p.pos]=i;log(s,`${p.n} mua ${q.n}`)}}
   fin(s)}}
 else return{err:'?'};
 out(r);return{ok:1,room:b.room}}

const E={B,rooms,act,out,ver:'09.12-d'};if(typeof module!="undefined")module.exports=E;else window.E=E;
})();
