import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const e=v=>v&&v.e,fin=x=>isFinite(x)?x:U,fl=Math.floor;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const dfc=(y,m,d)=>{y-=m<=2?1:0;const a=fl(y/400),o=y-a*400;return a*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const EP=-25569;
let m;
const toNum=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const toText=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+Number(v.toPrecision(15));
const toBool=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a=+a)<(b=+b)?-1:a>b?1:0};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h,rect=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
function parse(s){const ts=[];let q;TR.lastIndex=0;while(TR.lastIndex<s.length&&(q=TR.exec(s)))ts.push(q);let i=0;const op=v=>ts[i]&&ts[i][5]==v,LV=['=<>','&','+-','*/','^'],bp=l=>{const nx=()=>l==4?pr():bp(l+1);let a=nx();while(ts[i]&&LV[l].includes(ts[i][5][0])){const o=ts[i++][5];a=[5,o,a,nx()]}return a};
function pr(){let a;if(op('-')||op('+')){const o=ts[i++][5];a=pr();return o=='+'?a:[3,'-',a]}const t=ts[i++];if(t[1])a=[0,+t[1]];else if(t[2])a=[0,t[2].slice(1,-1).replaceAll('""','"')];else if(t[3]){const p=t[3].replaceAll('$','').split(':').map(cl),[c,r]=p[0],[d,s]=p[1]||p[0];a=p[1]?[2,Math.min(c,d),Math.min(r,s),Math.max(c,d),Math.max(r,s)]:[1,c,r]}else if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const g=[];for(let k=0;!op(')');k++){if(k)i++;g.push(bp(0))}if(!op(')'))throw 0;i++;a=[6,w,g]}else a=w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[7,w]}else{a=bp(0);if(!op(')'))throw 0;i++}while(op('%')){i++;a=[4,a]}return a}
const t=bp(0);if(ts[i])throw 0;return t}
function run(text){const cells={},fr=[];for(const ln of text.split('\n')){if(!ln)continue;const tb=ln.indexOf('\t'),ref=ln.slice(0,tb),s=ln.slice(tb+1),f=s[0]=='=';const x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),f,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};if(f){x.a=parse(s.slice(1));fr.push(ref)}cells[x.r*32+x.c]=x}
const F=Object.values(cells).filter(x=>x.f);
F.forEach((x,i)=>x.i=i);
const dp=F.map(()=>[]);
const ae=(n,i)=>{const k=n[0];if(k==1){const y=cells[n[2]*32+n[1]];if(y&&y.f)dp[i].push(y.i)}else if(k==2){for(const y of F)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])dp[i].push(y.i)}else{const c=k==5?[n[2],n[3]]:k==3?[n[2]]:k==4?[n[1]]:k==6?n[2]:[];for(const a of c)ae(a,i)}};
F.forEach((x,i)=>ae(x.a,i));
const circ=new Set();for(let i=0;i<F.length;i++){const sn=new Set([i]),st=[...dp[i]];while(st.length){const u=st.pop();if(u==i){circ.add(i);break}if(sn.has(u))continue;sn.add(u);for(const w of dp[u])st.push(w)}}
for(const i of circ)F[i].v=C;
const val=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v!=undefined)return x.v;const v=ev(x.a);return x.v=v==null?0:v==undefined?V:v};
const cellsOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const nums=as=>{const o=[];for(const a of as){const q=rect(a);if(q){for(const v of cellsOf(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toNum(ev(a));if(e(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!=rv)continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sm=a=>{const x=nums(a);return e(x)?x:[x.reduce((s,y)=>s+y,0),x.length]};
const ex=(a,h)=>{const x=nums(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const co=(a,i)=>{const v=toNum(ev(a[i]));return e(v)?v:Math.trunc(v)};
const side=(a,l)=>{if(!cnt(a,1,2))return V;const t=toText(ev(a[0]));if(e(t))return t;const n=a.length==2?co(a,1):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(!cnt(a,1,1))return V;let n=toNum(ev(a[0]));if(e(n))return n;n=fl(n);if(n<61||n>2958465)return U;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={SUM:a=>{const s=sm(a);return e(s)?s:fin(s[0])},AVERAGE:a=>{const s=sm(a);if(e(s))return s;return s[1]?fin(s[0]/s[1]):D},MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cellsOf(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(v!=null&&!e(toNum(v)))n++}}return n},IF:a=>{if(!cnt(a,2,3))return V;const c=toBool(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(!cnt(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;const col=co(a,2);if(e(col))return col;const ap=a.length==4?toBool(ev(a[3])):true;if(e(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=look(v,cellsOf([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return A;return val(q[1]+col-1,q[2]+k)},INDEX:a=>{if(!cnt(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let row=co(a,1);if(e(row))return row;let col=1;if(a.length==3){col=co(a,2);if(e(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return val(q[1]+col-1,q[2]+row-1)},MATCH:a=>{if(!cnt(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;let t=1;if(a.length==3){t=co(a,2);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,cellsOf(q),t);return k<0?A:k+1},CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cellsOf(q):[ev(x)]){const t=toText(v);if(e(t))return t;s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(!cnt(a,1,1))return V;const t=toText(ev(a[0]));return e(t)?t:t.length},DATE:a=>{if(!cnt(a,3,3))return V;const p=[];for(let i=0;i<3;i++){const v=co(a,i);if(e(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+(m-1),yy=fl(mo/12),s=dfc(yy,mo-yy*12+1,1)+(d-1)-EP;return s<61||s>2958465?U:s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];if(k==0)return n[1];if(k==1)return val(n[1],n[2]);if(k==2)return V;if(k==7)return N;if(k==3){const v=ev(n[2]);if(n[1]=='+')return v;const x=toNum(v);return e(x)?x:x==0?0:-x}if(k==4){const x=toNum(ev(n[1]));return e(x)?x:x/100}if(k==6){const f=FN[n[1]];return f?f(n[2]):N}const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){const s=toText(a);if(e(s))return s;const t=toText(b);return e(t)?t:s+t}if(/^[<>=]/.test(o)){if(e(a))return a;if(e(b))return b;const d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}const x=toNum(a);if(e(x))return x;const y=toNum(b);if(e(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?D:fin(x/y);if(x==0&&y==0)return U;if(x==0&&y<0)return D;return fin(x**y)}
const fmt=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v==0?0:v);
return fr.map(ref=>`${ref}\t${fmt(val(ref.charCodeAt(0)-64,+ref.slice(1)))}\n`).join('')}
for(const id of f.readdirSync(I).sort()){f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',run(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
