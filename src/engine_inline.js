/* ===== Motor: colecciones Java simuladas con semántica fiel ===== */
class JavaEx extends Error{constructor(type,msg){super(msg);this.jtype=type;this.jmsg=msg||'';}}
const strHash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(Math.imul(31,h)+s.charCodeAt(i))|0;return h};
const hashOf=x=>x===null?0:typeof x==='string'?strHash(x):typeof x==='number'?(x|0):typeof x==='boolean'?(x?1231:1237):0;
const jcmp=(a,b)=>typeof a==='string'?(a<b?-1:a>b?1:0):a-b;
const jeq=(a,b)=>a===b;
function jstr(x){
  if(x===null||x===undefined)return 'null';
  if(x instanceof JColl)return '['+x.toArray().map(jstr).join(', ')+']';
  if(x instanceof JArray)return x.ref;
  if(x instanceof JMap)return '{'+x._ord().map(o=>jstr(o.k)+'='+jstr(o.v)).join(', ')+'}';
  if(x instanceof JEntry)return jstr(x.k)+'='+jstr(x.v);
  return String(x);
}
let modSeq=0;
class JColl{
  constructor(kind){this.kind=kind;this.mod=0;this.id=++modSeq;}
  size(){return this.toArray().length}
  isEmpty(){return this.size()===0}
  contains(x){return this.toArray().some(e=>jeq(e,x))}
  iterator(){return new JIterator(this)}
  toString(){return jstr(this)}
  removeIf(f){const it=this.iterator();let ch=false;while(it.hasNext()){if(f(it.next())){it.remove();ch=true}}return ch}
  addAll(c){let ch=false;for(const e of c.toArray())ch=this.add(e)||ch;return ch}
}
class JList extends JColl{
  constructor(kind,init){super(kind||'ArrayList');this.a=init?[...init]:[];this.fixed=false;}
  toArray(){return [...this.a]}
  size(){return this.a.length}
  _chk(i,n){if(i<0||i>=n)throw new JavaEx('IndexOutOfBoundsException',`Index ${i} out of bounds for length ${n}`)}
  _fix(){if(this.fixed)throw new JavaEx('UnsupportedOperationException','')}
  add(x){this._fix();this.a.push(x);this.mod++;return true}
  addAt(i,x){this._fix();if(i<0||i>this.a.length)this._chk(i,this.a.length);this.a.splice(i,0,x);this.mod++}
  get(i){this._chk(i,this.a.length);return this.a[i]}
  set(i,x){this._chk(i,this.a.length);const o=this.a[i];this.a[i]=x;return o}
  removeAt(i){this._fix();this._chk(i,this.a.length);this.mod++;return this.a.splice(i,1)[0]}
  remove(x){this._fix();const i=this.a.findIndex(e=>jeq(e,x));if(i<0)return false;this.a.splice(i,1);this.mod++;return true}
  removeAll(c){let ch=false;for(let i=this.a.length-1;i>=0;i--)if(c.contains(this.a[i])){this.a.splice(i,1);ch=true}if(ch)this.mod++;return ch}
  indexOf(x){return this.a.findIndex(e=>jeq(e,x))}
  clear(){this._fix();this.a=[];this.mod++}
  offer(x){return this.add(x)}
  poll(){return this.a.length?this.removeAt(0):null}
  peek(){return this.a.length?this.a[0]:null}
  element(){if(!this.a.length)throw new JavaEx('NoSuchElementException','');return this.a[0]}
  removeHead(){if(!this.a.length)throw new JavaEx('NoSuchElementException','');return this.removeAt(0)}
  subList(f,t){const l=new JList('SubList',this.a.slice(f,t));return l}
}
class JSet extends JColl{
  // HashSet: reproduce la tabla hash real de Java (capacidad 16, factor 0.75, hash^(hash>>>16))
  constructor(kind){super(kind||'HashSet');this.e=[];this.cap=16;this.seq=0;}
  _b(x){const h=hashOf(x);return ((h^(h>>>16))&(this.cap-1))>>>0}
  toArray(){
    if(this.kind==='TreeSet')return this.e.map(o=>o.v).sort(jcmp);
    if(this.kind==='LinkedHashSet')return this.e.map(o=>o.v);
    return [...this.e].sort((p,q)=>this._b(p.v)-this._b(q.v)||p.s-q.s).map(o=>o.v);
  }
  size(){return this.e.length}
  contains(x){return this.e.some(o=>jeq(o.v,x))}
  add(x){if(this.contains(x))return false;if(this.kind==='TreeSet'&&x===null)throw new JavaEx('NullPointerException','');this.e.push({v:x,s:this.seq++});this.mod++;if(this.e.length>this.cap*0.75)this.cap*=2;return true}
  remove(x){const i=this.e.findIndex(o=>jeq(o.v,x));if(i<0)return false;this.e.splice(i,1);this.mod++;return true}
  removeAll(c){let ch=false;for(const v of c.toArray())ch=this.remove(v)||ch;return ch}
  clear(){this.e=[];this.mod++}
}

class JEntry{constructor(k,v){this.k=k;this.v=v}getKey(){return this.k}getValue(){return this.v}}
class JMap{
  /* HashMap reproduce el orden real de Java (misma tabla que HashSet); LinkedHashMap, orden de inserción; TreeMap, ordenado por clave */
  constructor(kind){this.kind=kind||'HashMap';this.e=[];this.cap=16;this.seq=0;}
  _b(k){const h=hashOf(k);return ((h^(h>>>16))&(this.cap-1))>>>0}
  _i(k){return this.e.findIndex(o=>jeq(o.k,k))}
  _ord(){if(this.kind==='TreeMap')return [...this.e].sort((p,q)=>jcmp(p.k,q.k));if(this.kind==='LinkedHashMap')return [...this.e];return [...this.e].sort((p,q)=>this._b(p.k)-this._b(q.k)||p.s-q.s)}
  put(k,v){const i=this._i(k);if(i>=0){const o=this.e[i].v;this.e[i].v=v;return o}if(this.kind==='TreeMap'&&k===null)throw new JavaEx('NullPointerException','');this.e.push({k,v,s:this.seq++});if(this.e.length>this.cap*0.75)this.cap*=2;return null}
  get(k){const i=this._i(k);return i>=0?this.e[i].v:null}
  getOrDefault(k,d){const i=this._i(k);return i>=0?this.e[i].v:d}
  containsKey(k){return this._i(k)>=0}
  containsValue(v){return this.e.some(o=>jeq(o.v,v))}
  remove(k){const i=this._i(k);if(i<0)return null;return this.e.splice(i,1)[0].v}
  size(){return this.e.length}
  isEmpty(){return this.e.length===0}
  clear(){this.e=[]}
  keySet(){return this._ord().map(o=>o.k)}
  values(){return this._ord().map(o=>o.v)}
  entrySet(){return this._ord().map(o=>new JEntry(o.k,o.v))}
}
class JIterator{
  constructor(c){this.c=c;this.cur=0;this.last=-1;this.exp=c.mod;this.snapArr=null;}
  _chk(){if(this.c.mod!==this.exp)throw new JavaEx('ConcurrentModificationException','')}
  hasNext(){return this.cur!==this.c.size()}
  next(){this._chk();const arr=this.c.toArray();if(this.cur>=arr.length)throw new JavaEx('NoSuchElementException','');this.last=this.cur;return arr[this.cur++]}
  remove(){if(this.last<0)throw new JavaEx('IllegalStateException','');this._chk();const v=this.c.toArray()[this.last];
    if(this.c instanceof JList)this.c.a.splice(this.last,1);else this.c.e.splice(this.c.e.findIndex(o=>jeq(o.v,v)),1);
    this.c.mod++;this.exp=this.c.mod;this.cur=this.last;this.last=-1;}
}
class JArray{constructor(n,init,type){this.a=init?[...init]:Array(n).fill(null);this.type=type||'String';this.ref=type+'[]@'+(0x1b6d3586+modSeq++*977).toString(16)}
  get length(){return this.a.length}
  get(i){if(i<0||i>=this.a.length)throw new JavaEx('ArrayIndexOutOfBoundsException',`Index ${i} out of bounds for length ${this.a.length}`);return this.a[i]}
  set(i,v){this.get(i);this.a[i]=v}}
/* java.util.Random exacto */
class JRandom{
  constructor(seed){this.s=(BigInt(seed)^0x5DEECE66Dn)&((1n<<48n)-1n)}
  next(bits){this.s=(this.s*0x5DEECE66Dn+0xBn)&((1n<<48n)-1n);return Number(BigInt.asIntN(32,this.s>>BigInt(48-bits)))}
  nextInt(bound){let r=this.next(31);const m=bound-1;
    if((bound&m)===0)return Number((BigInt(bound)*BigInt(r))>>31n);
    for(let u=r;((u-(r=u%bound)+m)|0)<0;u=this.next(31));return r}
}
const Collections={
  sort(l){l.a.sort(jcmp);l.mod++},
  reverse(l){l.a.reverse()},
  shuffle(l,rnd){for(let i=l.a.length;i>1;i--){const j=rnd.nextInt(i);[l.a[i-1],l.a[j]]=[l.a[j],l.a[i-1]]}},
  rotate(l,d){const n=l.a.length;if(!n)return;d=((d%n)+n)%n;const o=[...l.a];o.forEach((v,i)=>l.a[(i+d)%n]=v)},
  swap(l,i,j){[l.a[i],l.a[j]]=[l.a[j],l.a[i]]},
  max(c){return c.toArray().reduce((a,b)=>jcmp(a,b)>=0?a:b)},
  min(c){return c.toArray().reduce((a,b)=>jcmp(a,b)<=0?a:b)},
  fill(l,v){l.a=l.a.map(()=>v)},
  binarySearch(l,k){let lo=0,hi=l.a.length-1;while(lo<=hi){const m=(lo+hi)>>>1,c=jcmp(l.a[m],k);if(c<0)lo=m+1;else if(c>0)hi=m-1;else return m}return -(lo+1)},
  replaceAll(l,o,n){let r=false;l.a=l.a.map(e=>jeq(e,o)?(r=true,n):e);return r},
  frequency(c,x){return c.toArray().filter(e=>jeq(e,x)).length}
};
const asList=(...xs)=>{const l=new JList('Arrays$ArrayList',xs);l.fixed=true;return l};
/* Ejecuta un programa-generador y produce la traza completa */
function trace(prog,args){
  const vars={},order=[],out=[],steps=[];let note='',cur=null;
  const rt={
    v(name,val,type){if(!(name in vars))order.push(name);vars[name]={val,type:type||vars[name]?.type}},
    set(name,val){vars[name].val=val},
    drop(name){delete vars[name];const i=order.indexOf(name);if(i>=0)order.splice(i,1)},
    out(x){out.push(jstr(x))},
    note(t){note=t},
    args
  };
  const snap=(line,extra)=>{
    const vs=order.map(n=>({name:n,type:vars[n].type,...ser(vars[n].val)}));
    steps.push({line,prev:cur,vars:vs,out:[...out],note,...extra});note='';cur=line;
  };
  const g=prog(rt);let r;
  try{
    while(!(r=g.next()).done){snap(r.value)}
    snap(null,{end:true});
  }catch(e){
    if(e instanceof JavaEx){snap(cur,{end:true,exAt:cur,ex:e.jtype+(e.jmsg?': '+e.jmsg:'')})}
    else throw e;
  }
  return steps;
}
function ser(v){
  if(v instanceof JList)return {k:'list',items:v.toArray().map(jstr),raw:v.toArray(),cls:v.kind,fixed:v.fixed};
  if(v instanceof JSet)return {k:'set',items:v.toArray().map(jstr),raw:v.toArray(),cls:v.kind};
  if(v instanceof JArray)return {k:'array',items:v.a.map(jstr),raw:v.a};
  if(v instanceof JIterator){const arr=v.c.toArray().map(jstr);return {k:'iter',items:arr,pos:v.cur,last:v.last}}
  if(v instanceof JRandom)return {k:'prim',text:'Random(seed)'};
  if(v instanceof JMap)return {k:'map',rows:v._ord().map(o=>[jstr(o.k),jstr(o.v)]),cls:v.kind};
  if(v instanceof JEntry)return {k:'prim',text:jstr(v)};
  if(typeof v==='string')return {k:'prim',text:'"'+v+'"'};
  return {k:'prim',text:jstr(v)};
}
