var e=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`],t=new Uint32Array(256),n=0;function r(e){let r=Math.floor(4294967296/e)*e;for(;;){n||=(globalThis.crypto.getRandomValues(t),t.length);let i=t[--n];if(i<r)return i%e}}var i=()=>r(4294967296)/4294967296;function a(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function o(e=r){let t=Array.from({length:52},(e,t)=>t);for(let n=51;n>0;n--){let r=e(n+1);[t[n],t[r]]=[t[r],t[n]]}return t}var s=new Uint8Array(8192);for(let e=0;e<8192;e++){for(let t=12;t>=4;t--)if((e>>t-4&31)==31){s[e]=t+1;break}!s[e]&&(e&4111)==4111&&(s[e]=4)}var c=e=>31-Math.clz32(e);function l(e,t){let n=0;for(let r=0;r<t;r++)if(e){let t=c(e);n=n<<4|t,e^=1<<t}else n<<=4;return n}var u=new Uint8Array(13),d=new Uint16Array(4),f=new Uint8Array(4);function p(e){u.fill(0),d.fill(0),f.fill(0);let t=0;for(let n=0;n<e.length;n++){let r=e[n]>>2,i=e[n]&3;u[r]++,d[i]|=1<<r,f[i]++,t|=1<<r}let n=-1;for(let e=0;e<4;e++)f[e]>=5&&(n=e);if(n>=0&&s[d[n]])return 8<<20|s[d[n]]-1<<16;let r=-1,i=-1,a=-1,o=-1,c=-1;for(let e=12;e>=0;e--)u[e]===4?r<0&&(r=e):u[e]===3?i<0?i=e:a<0&&(a=e):u[e]===2&&(o<0?o=e:c<0&&(c=e));return r>=0?7<<20|r<<16|l(t&~(1<<r),1)<<12:i>=0&&(a>=0||o>=0)?6<<20|i<<16|Math.max(a,o)<<12:n>=0?5<<20|l(d[n],5):s[t]?4<<20|s[t]-1<<16:i>=0?3<<20|i<<16|l(t&~(1<<i),2)<<8:c>=0?2<<20|o<<16|c<<12|l(t&~(1<<o)&~(1<<c),1)<<8:o>=0?1<<20|o<<16|l(t&~(1<<o),3)<<4:l(t,5)}function m(t){let n=p(t),r=n>>20,i=e[n>>16&15],a=e[n>>12&15];switch(r){case 8:return i===`A`?`thùng phá sảnh lớn nhất`:`thùng phá sảnh tới ${i}`;case 7:return`tứ quý ${i}`;case 6:return`cù lũ ba ${i} hai ${a}`;case 5:return`thùng, cao nhất ${i}`;case 4:return`sảnh tới ${i}`;case 3:return`ba lá ${i}`;case 2:return`hai đôi ${i} và ${a}`;case 1:return`đôi ${i}`;default:return`bài lẻ, cao nhất ${i}`}}function h(e,t,n,r,i){let a=new Uint8Array(52);for(let t of e)a[t]=1;for(let e of t)a[e]=1;for(let e of n)for(let t of e)a[t]=1;let o=[];for(let e=0;e<52;e++)a[e]||o.push(e);let s=[...e,...t],c=5-t.length,l=o.length,u=0;for(let e=0;e<r;e++){let e=0,r=()=>{let t=e+Math.floor(i()*(l-e)),n=o[t];return o[t]=o[e],o[e++]=n,n},a=[];for(let e=0;e<c;e++)a.push(r());let d=p([...s,...a]),f=1,m=!1;for(let e of n){let n=[...e];for(;n.length<2;)n.push(r());let i=p([...n,...t,...a]);if(i>d){m=!0;break}i===d&&f++}m||(u+=1/f)}return u/r}var g=[`nuot`,`run`,`tayAo`,`gaiDau`],_={nuot:`nuốt nước bọt`,run:`tay run`,tayAo:`liếc tay áo`,gaiDau:`gãi đầu`,thoTay:`thò tay xuống gầm bàn`,nghieng:`nghiêng người dòm bài`,sotSoat:`sột soạt trong tối`},v={chip:1e3,soVan:12,mu:[20,30,50,80],tangMu:3,muChot:2,toToiDa:2,laTrao:3,phat:1,san:4,thuongBo:.25,nghiKeu:3,vanToi:8,cupDien:.3,cupToiDa:2,tatGian:.26,tatSach:.015,giaBo:.04,hanhViSach:.02,soiGian:1.8,soiSach:1.25,ngoaiVi:.3,sotGian:.85,sotSach:.25},y={de:{ten:`Dễ`,chuY:.3,gian:.7,lan:40,lech:.4,cho:.4},vua:{ten:`Vừa`,chuY:.6,gian:1,lan:90,lech:.25,cho:.6},kho:{ten:`Khó`,chuY:.95,gian:1.1,lan:140,lech:.03,cho:.85}},b=[{ma:`sep`,ten:`Út`},{ma:`tam`,ten:`Bà Tám`,lieu:.07,hang:.55,xao:.14,gian:.55,nguong:.7},{ma:`ba`,ten:`Chú Ba`,lieu:-.03,hang:.4,xao:.05,gian:.45,nguong:.78},{ma:`tu`,ten:`Cô Tư`,lieu:.01,hang:.45,xao:.08,gian:.22,nguong:.55}],x=(e,t=v)=>Math.max(0,Math.min(1,(e-3)/(t.vanToi-3))),S=class{#e=[];#t=[];#n=[];#r=[];#i=[];#a=[];#o=[];#s;#c;#l=[];constructor({so:e=4,rng:t=i,nguyen:n,luat:r={},chip:a,nguoi:o=0}={}){this.nguoi=o,this.L={...v,...r},this.so=e,this.#s=t,this.#c=n,this.chip=a?[...a]:Array(e).fill(this.L.chip),this.tong=this.chip.reduce((e,t)=>e+t,0),this.van=0,this.cai=Math.floor(t()*e),this.lanCup=0,this.keuCuoi=-9,this.xong=!0,this.nhin=Array(e).fill(-1),this.log=[];for(let n=0;n<e;n++){let e=[...g],n=e.splice(Math.floor(t()*4),1)[0];this.#o.push([n,e[Math.floor(t()*3)]])}}get bb(){let e=this.L.mu;return e[Math.min(e.length-1,Math.floor(Math.max(0,this.van-1)/this.L.tangMu))]*(this.van>=this.L.soVan?this.L.muChot:1)}get pot(){return this.gop.reduce((e,t)=>e+t,0)}get mucTren(){return Math.max(this.pot,this.L.san*this.bb)}tongChip(){return this.chip.reduce((e,t)=>e+t,0)+(this.xong?0:this.pot+this.treo.reduce((e,t)=>e+t,0))}conChoi(e){return this.trong[e]&&!this.boBai[e]}ke(e){do e=(e+1)%this.so;while(!this.trong[e]);return e}batDau(){if(!this.xong)throw Error(`ván chưa xong`);let e=this.so;if(this.trong=this.chip.map(e=>e>0),this.trong.filter(Boolean).length<2)throw Error(`không đủ người`);this.van++,this.xong=!1,this.ketQua=null,this.boBai=this.trong.map(e=>!e),this.nhin=this.nhin.map((e,t)=>this.trong[t]&&this.trong[e]?e:-1),this.gop=Array(e).fill(0),this.cuoc=Array(e).fill(0),this.treo=Array(e).fill(0),this.no=[],this.daHo=Array(e).fill(!1),this.daSoi={},this.ban=[],this.vong=0,this.nhip=0,this.log=[],this.#t=o(this.#c),this.#e=Array.from({length:e},()=>[]),this.#n=Array(e).fill(null),this.#i=Array(e).fill(null),this.#r=Array.from({length:e},()=>this.#s()<this.L.giaBo),this.#a=Array.from({length:e},()=>({})),this.#l=Array.from({length:e},()=>[]),this.cai=this.ke(this.cai);for(let t=0;t<2;t++)for(let t=0;t<e;t++)this.trong[t]&&this.#e[t].push(this.#t.pop());let t=this.trong.filter(Boolean).length===2;this.nho=t?this.cai:this.ke(this.cai),this.lon=this.ke(this.nho),this.#u(this.nho,this.bb/2),this.#u(this.lon,this.bb),this.nhipCup=this.van>=this.L.vanToi&&this.lanCup<this.L.cupToiDa&&this.#s()<this.L.cupDien?3+Math.floor(this.#s()*6):-1,this.#d(this.ke(this.lon),this.bb)}#u(e,t){return t=Math.min(t,this.chip[e]),this.chip[e]-=t,this.cuoc[e]+=t,this.gop[e]+=t,t}#d(e,t){this.muc=t,this.buoc=this.bb,this.soTo=0,this.can=this.boBai.map((e,t)=>!e&&this.chip[t]>0),this.duocTo=this.can.map(()=>!0),this.luot=e,this.#f()}#f(){if(this.boBai.reduce((e,t,n)=>e+ +!!this.conChoi(n),0)===1){this.cho={loai:`het`};return}let e=this.can.map((e,t)=>this.conChoi(t)&&this.chip[t]>0);e.filter(Boolean).length<=1&&(this.can=this.can.map((t,n)=>t&&e[n]&&this.cuoc[n]<this.muc));for(let e=0;e<this.so;e++){let t=(this.luot+e)%this.so;if(this.can[t]&&this.conChoi(t)&&this.chip[t]>0){this.luot=t,this.cho={loai:`danh`,ghe:t};return}}this.cho=this.vong<2?{loai:`lat`}:{loai:`chot`}}lat(){if(this.cho.loai!==`lat`)throw Error(`chưa tới lúc lật`);this.vong++;for(let e=this.vong===1?3:2;e--;)this.ban.push(this.#t.pop());return this.cuoc.fill(0),this.#d(this.ke(this.cai),0),[...this.ban]}luaChon(e){let t=Math.min(this.chip[e],this.muc-this.cuoc[e]),n=this.cuoc[e]+this.chip[e],r=this.duocTo[e]&&this.soTo<this.L.toToiDa&&n>this.muc,i=this.pot+t,a=this.muc+this.buoc,o=e=>Math.min(n,Math.max(a,Math.round(e/10)*10));return{canTheo:t,to:r,it:Math.min(n,a),nho:o(this.muc+i*.5),lon:o(this.muc+i),het:n}}danh(e,t,n=0){if(this.xong||this.cho.loai!==`danh`||this.cho.ghe!==e)throw Error(`chưa tới lượt`);let r=this.luaChon(e),i;if(t===`bo`)this.boBai[e]=!0,i={ghe:e,viec:t};else if(t===`to`&&r.to){(n=Math.min(r.het,Math.max(Math.round(n),this.muc+1)))<this.muc+this.buoc&&n<r.het&&(n=Math.min(r.het,this.muc+this.buoc));let a=n-this.muc,o=a>=this.buoc,s=this.#u(e,n-this.cuoc[e]);this.muc=n;for(let t=0;t<this.so;t++)t!==e&&this.conChoi(t)&&this.chip[t]>0&&(o&&(this.duocTo[t]=!0),this.can[t]=!0);o&&(this.buoc=a,this.soTo++),this.duocTo[e]=!1,i={ghe:e,viec:t,x:s,toi:n,het:this.chip[e]===0}}else{let t=this.#u(e,r.canTheo);this.duocTo[e]=!1,i={ghe:e,viec:t?`theo`:`xem`,x:t,het:this.chip[e]===0}}return this.can[e]=!1,this.log.push({...i,vong:this.vong}),this.luot=(e+1)%this.so,this.#f(),i}duocGian(e){return!this.xong&&this.conChoi(e)&&!this.#n[e]}#p(e,t,n){this.#n[e]={kieu:t,nhip:this.nhip},n||this.#m(e,t===`trao`?`thoTay`:`nghieng`,.5)}moTrao(e,t){return this.duocGian(e)?(this.#p(e,`trao`,t),this.#i[e]=this.#t.slice(0,this.L.laTrao),[...this.#i[e]]):null}chonTrao(e,t,n){let r=this.#i[e];if(!r||this.xong||!(n in r)||!(t in this.#e[e]))return!1;let i=this.#t.indexOf(r[n]);return i<0?(this.#i[e]=null,!1):(this.#t[i]=this.#e[e][t],this.#e[e][t]=r[n],this.#i[e]=null,!0)}liec(e,t,n){if(!this.duocGian(e)||t===e||!this.conChoi(t))return null;this.#p(e,`liec`,n);let r=this.#e[t][Math.floor(this.#s()*2)];return(this.#a[e][t]??=[]).push(r),r}duocKeu(e){return!this.xong&&this.conChoi(e)&&this.van-this.keuCuoi>=this.L.nghiKeu}keuMeo(e){if(!this.duocKeu(e))return!1;this.keuCuoi=this.van;for(let t=0;t<this.so;t++)t!==e&&(this.nhin[t]=-1);return!0}#m(e,t,n=1){this.cuChi?.push({ghe:e,g:t});for(let r=0;r<this.so;r++)r!==e&&this.trong[r]&&(this.nhin[r]===e||this.#s()<this.L.ngoaiVi*n)&&this.#l[r].push({ghe:e,g:t})}#h(e,t){let n=this.L,r=this.#n[e],i=r&&r.nhip<this.nhip,a=t&&!i?[...g].sort(()=>this.#s()-.5):g;if(e!==this.nguoi)for(let r of a){let a=this.#o[e].includes(r),o=n.tatSach*(t?n.soiSach:1);if(a&&i?o=n.tatGian*(t?n.soiGian:1):a&&this.#r[e]&&(o=n.tatGian*.6),this.#s()<o&&(this.#m(e,r),t&&!i))break}for(let t of[`thoTay`,`nghieng`])this.#s()<n.hanhViSach&&this.#m(e,t,.5)}nhipMoi(){return this.nhip++,this.cuChi=[],this.#l[0].length=0,this.nhip===this.nhipCup}xoaThay(e){this.#l[e].length=0}sinhCuChi(){for(let e=0;e<this.so;e++)this.conChoi(e)&&this.#h(e,!1);return this.cuChi}soi(e,t){let n=`${e}-${t}`;return this.xong||this.daSoi[n]||!this.conChoi(t)?null:(this.daSoi[n]=!0,this.cuChi=[],this.#h(t,!0),this.cuChi)}cupDien(){this.lanCup++;let e=[];for(let t=0;t<this.so;t++)this.conChoi(t)&&this.#s()<(this.#n[t]?.nhip===this.nhip?this.L.sotGian:this.L.sotSach)&&e.push(t);for(let t of e)for(let e=0;e<this.so;e++)e!==t&&this.#l[e].push({ghe:t,g:`sotSoat`});return e}duocHo(e,t){return!this.xong&&this.cho.loai!==`het`&&this.trong[e]&&!this.daHo[e]&&this.chip[e]>0&&e!==t&&this.conChoi(t)&&this.nhip>0}duocHoAi(e){return this.chip.some((t,n)=>this.duocHo(e,n))}ho(e,t){if(!this.duocHo(e,t))return null;this.daHo[e]=!0;let n=this.#n[t],r=this.mucTren;if(!n){let n=Math.round(this.L.phat*r),i=Math.min(this.chip[e],n);return this.chip[e]-=i,this.treo[t]+=i,n>i&&this.no.push({i:e,ai:t,con:n-i}),this.chip[e]===0&&(this.can[e]=!1),this.cho.loai===`danh`&&!this.can[this.cho.ghe]&&this.#f(),{ghe:e,ai:t,dung:!1,den:i}}let i=Math.min(this.chip[t],r-this.pot),a=this.pot+i;this.chip[t]-=i;let o=Array(this.so).fill(0);if(this.boBai[e]){o[e]=Math.floor(a*this.L.thuongBo);let n=this.chip.map((e,t)=>t).filter(e=>this.conChoi(e)&&e!==t).sort((e,t)=>this.gop[e]-this.gop[t]),r=a-o[e];n.forEach((e,t)=>{let i=Math.min(Math.floor(r/(n.length-t)),this.gop.reduce((t,n)=>t+Math.min(n,this.gop[e]),0));o[e]+=i,r-=i}),o[e]+=r}else o[e]=a;return this.#g({kieu:`bip`,chia:o,batDuoc:t}),{ghe:e,ai:t,dung:!0,an:o[e],gian:n.kieu}}ketThuc(){let e=this.chip.map((e,t)=>t).filter(e=>this.conChoi(e)),t=Array(this.so).fill(0);if(this.cho.loai===`het`)return t[e[0]]=this.pot,this.#g({kieu:`bo`,chia:t}),this.ketQua;if(this.cho.loai!==`chot`)throw Error(`chưa tới lúc lật bài`);let n=this.chip.map((e,t)=>this.conChoi(t)?p([...this.#e[t],...this.ban]):-1);this.phan=C(this.gop,this.boBai,n,this.cai);for(let e of this.phan)for(let[n,r]of e.chia)t[n]+=r;let r={};for(let t of e)r[t]={tay:[...this.#e[t]],ta:m([...this.#e[t],...this.ban])};return this.#g({kieu:`lat`,chia:t,bai:r}),this.ketQua}#g(e){e.pot=this.pot,e.gian=this.#n.map((e,t)=>e&&{ghe:t,kieu:e.kieu}).filter(Boolean),e.giaBo=this.#r.map((e,t)=>e&&!this.#n[t]?t:-1).filter(e=>e>=0),e.trungTroi=e.gian.filter(t=>t.ghe!==e.batDuoc),e.thang=e.chia.map(e=>e>0),e.tru=[];for(let t of this.no){let n=Math.min(t.con,e.chia[t.i]);e.chia[t.i]-=n,e.chia[t.ai]+=n,n&&e.tru.push({i:t.i,ai:t.ai,x:n})}for(let t=0;t<this.so;t++)this.chip[t]+=e.chia[t]+this.treo[t];if(this.xong=!0,this.cho={loai:`xong`},this.ketQua=e,this.tongChip()!==this.tong)throw Error(`lệch chip: ${this.tongChip()} / ${this.tong}`)}get hetTran(){return this.xong&&(this.van>=this.L.soVan||this.chip.filter(e=>e>0).length<2)}xem(e){let t={};for(let[n,r]of Object.entries(this.#a[e]))this.conChoi(+n)&&(t[n]=[...r]);return{ghe:e,tay:[...this.#e[e]],ban:[...this.ban],vong:this.vong,nhip:this.nhip,van:this.van,soVan:this.L.soVan,chip:[...this.chip],cuoc:[...this.cuoc],gop:[...this.gop],pot:this.pot,mucTren:this.mucTren,bb:this.bb,muc:this.muc,soTo:this.soTo,trong:[...this.trong],boBai:[...this.boBai],cai:this.cai,nhin:[...this.nhin],log:this.log.map(e=>({...e})),biet:t,toiGian:this.#n[e]?.kieu??null,daHo:[...this.daHo],thay:this.#l[e].map(e=>({...e})),chon:this.cho.loai===`danh`&&this.cho.ghe===e?this.luaChon(e):null}}};function C(e,t,n,r){let i=e.length,a=[],o=0,s=[...new Set(e.filter((e,n)=>e>0&&!t[n]))].sort((e,t)=>e-t);return s.forEach((c,l)=>{let u=l===s.length-1,d=0;for(let t of e)d+=Math.max(0,(u?t:Math.min(t,c))-o);let f=e.map((e,t)=>t).filter(n=>!t[n]&&e[n]>=c),p=Math.max(...f.map(e=>n[e])),m=f.filter(e=>n[e]===p).sort((e,t)=>(e-r-1+i)%i-(t-r-1+i)%i),h=Math.floor(d/m.length),g=d-h*m.length;a.push({tien:d,vao:f,chia:m.map(e=>[e,h+ +(g-->0)])}),o=c}),a}var w=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)w.push([g[e],g[t]]);var T=class{constructor(e,t,n=.25,r=v,i=0){this.L=r,this.toi=t,this.nguoi=i,this.n=[];for(let t=0;t<e;t++)this.n.push({cap:w.map(()=>1/6),gian:n*6,van:6,a:null})}vanMoi(){for(let e of this.n)e.a=e.cap.map(()=>[1,0])}tiLe(e){return Math.min(.92,this.n[e].gian/this.n[e].van)}nhip(e){let t=this.L;for(let n=0;n<this.n.length;n++){if(n===this.toi||!e.trong[n]||e.boBai[n])continue;let r=e.thay.filter(e=>e.ghe===n).map(e=>e.g);if(e.nhin[this.toi]!==n&&!r.length){this.#e(n,null,1,1,1);continue}let i=r.some(e=>e===`thoTay`||e===`nghieng`),a=r.includes(`sotSoat`),o=(i?2*t.hanhViSach:1)*(a?t.sotSach:1),s=(i?1:.12)*(a?t.sotGian/.12:1);this.#e(n,n===this.nguoi?null:r,o,o,s,a)}}#e(e,t,n,r,i,a=!1){let o=this.n[e],s=a?Math.max(.35,this.tiLe(e)):1-(1-this.tiLe(e))**(1/7),c=this.L,l=0;o.a=o.a.map(([e,a],u)=>{let d=1,f=1;if(t)for(let e of g){let n=t.includes(e),r=w[u].includes(e),i=c.tatSach+(r?c.giaBo*c.tatGian*.6:0),a=r?c.tatGian:c.tatSach;d*=n?i:1-i,f*=n?a:1-a}let p=a*r*f+e*s*i*d,m=e*(1-s)*n*d;return l+=(p+m)*o.cap[u],[m,p]}),l>0&&(o.a=o.a.map(([e,t])=>[e/l,t/l]))}nghi(e){let t=this.n[e],n=0,r=0;return t.a.forEach(([e,i],a)=>{n+=i*t.cap[a],r+=(e+i)*t.cap[a]}),r?n/r:0}biet(e,t){let n=this.n[e];if(!n.a)return;n.van=n.van*.92+1,n.gian=n.gian*.92+ +!!t;let r=0;n.cap=n.cap.map((e,i)=>{let a=e*(n.a[i][+!!t]+1e-9);return r+=a,a}).map(e=>Math.max(.004,e/r))}sach(e){let t=this.n[e];t.a=t.a.map(([e,t])=>[e+t,0])}},E=(e,t,n)=>Math.min(n,Math.max(t,e)),D=class{constructor(e,t,n,r,i=null,a=v,o=0){Object.assign(this,{ghe:e,tinh:t,muc:n,rng:r}),this.cay=0,this.doc=new T(4,e,.25,a,o),i?.gian&&(this.doc.n[0].gian=i.gian,this.doc.n[0].van=i.van),this.hang0=i?.hang??.3}get nhoSep(){let e=this.doc.n[0];return{gian:e.gian,van:e.van,hang:this.hang0}}vanMoi(e){this.doc.vanMoi(),this.chipDau=e.chip[this.ghe]+e.gop[this.ghe];let t=this.tinh.gian*this.muc.gian*(1+.6*this.cay);this.dinhGian=this.rng()<t?{nhip:2+Math.floor(this.rng()*7),kieu:this.rng()<.6?`trao`:`liec`,han:5}:null,this.suc=null}nhinAi(e){let t=[0,1,2,3].filter(t=>t!==this.ghe&&e.trong[t]&&!e.boBai[t]);if(!t.length||this.rng()>(.4+.5*this.muc.chuY)*(e.boBai[this.ghe]?.5:1))return-1;let n=t.map(t=>.25+this.doc.nghi(t)+(e.log.at(-1)?.ghe===t?.3:0)),r=this.rng()*n.reduce((e,t)=>e+t,0);for(let e=0;e<t.length;e++)if((r-=n[e])<=0)return t[e];return t[0]}xemXet(e){this.rng()<this.muc.chuY?this.doc.nhip(e):this.doc.nhip({...e,thay:[],nhin:[-1,-1,-1,-1]})}gian(e,t){let n=this.dinhGian;return e.toiGian||e.boBai[this.ghe]?null:t?this.rng()>(n?.9:this.tinh.gian*this.muc.gian*.8)?null:(this.dinhGian=null,this.#e(e,n?.kieu??`trao`)):!n||e.nhip<n.nhip?null:e.nhin.some(e=>e===this.ghe)&&this.rng()<this.muc.cho?(--n.han<0&&(this.dinhGian=null),null):(this.dinhGian=null,this.#e(e,n.kieu))}#e(e,t){if(t===`trao`)return this.#t(e)>.8?null:{kieu:t};let n=[0,1,2,3].filter(t=>t!==this.ghe&&e.trong[t]&&!e.boBai[t]);return{kieu:t,ai:n[Math.floor(this.rng()*n.length)]}}chonLa(e,t){return O(e,t,this.rng)}ho(e){if(e.daHo[this.ghe])return-1;let t=-1,n=0;for(let r=0;r<4;r++)if(r!==this.ghe&&e.trong[r]&&!e.boBai[r]){let e=this.doc.nghi(r);e>n&&(n=e,t=r)}let r=this.tinh.nguong-.06*this.cay+(e.boBai[this.ghe]?.06:0);return!e.boBai[this.ghe]&&this.suc>.75&&(r+=.08),n>r&&this.rng()<.7?t:-1}#t(e){let t=[0,1,2,3].filter(t=>t!==this.ghe&&e.trong[t]&&!e.boBai[t]).map(t=>e.biet[t]??[]);return this.suc=E(h(e.tay,e.ban,t,this.muc.lan,this.rng)+(this.rng()-.5)*2*this.muc.lech,0,1),this.doiThu=t.length,this.suc}danh(e){return this.#t(e),k(e,this.suc,this.doiThu,{lieu:this.tinh.lieu+.05*this.cay,hang:this.tinh.hang+.15*this.cay,xao:this.tinh.xao+.06*this.cay,tinSep:this.hang0},this.rng)}ketVan(e,t,n){let r=(e.chip[this.ghe]-this.chipDau)/Math.max(1,this.chipDau);this.cay=E(this.cay*.7+(r<-.25?.7:0)-(r>.25?.4:0),0,1);for(let t=0;t<4;t++)t!==this.ghe&&e.trong[t]&&(n.chac||n.ds.includes(t))&&this.doc.biet(t,n.ds.includes(t));let i=e.log.filter(e=>e.ghe===0);i.length&&(this.hang0=this.hang0*.85+.15*(i.filter(e=>e.viec===`to`).length/i.length))}};function O(e,t,n){let r=[0,1,2,3].filter(t=>t!==e.ghe&&e.trong[t]&&!e.boBai[t]).map(t=>e.biet[t]??[]),i={p:-1};for(let a=0;a<2;a++)for(let o=0;o<t.length;o++){let s=[...e.tay];s[a]=t[o];let c=h(s,e.ban,r,60,n);c>i.p&&(i={p:c,bo:a,lay:o})}return i}function k(e,t,n,{lieu:r=0,hang:i=.45,xao:a=.05,tinSep:o=.3},s){let c=e.chon,l=1/(n+1),u=c.canTheo/(e.pot+c.canTheo||1),d=e.log.filter(t=>t.viec===`to`&&t.vong===e.vong&&t.ghe!==e.ghe).at(-1),f=t-(d?(d.ghe===0?E(.11-.1*(o-.3),.03,.14):.09)+(e.soTo>1?.05:0)+(c.canTheo>e.pot*.6?.03:0):0),p=f/l;if(c.to){if(f>.82&&s()<.45+i*.6)return{viec:`to`,toi:s()<.35?c.het:c.lon};if(p>1.55&&f>.42&&s()<.35+i)return{viec:`to`,toi:f>.65||s()<.3?c.lon:c.nho};if(s()<a*(c.canTheo?.5:1)&&n<=2)return{viec:`to`,toi:s()<.4?c.lon:c.nho}}return c.canTheo?f+r>u+(c.canTheo>=e.chip[e.ghe]*.6?.06:.01)?{viec:`theo`}:{viec:`bo`}:{viec:`theo`}}var A=class{#e;#t;constructor({muc:e=`vua`,rng:t=i,nguyen:n,luat:r,nho:a={},nguoi:o=0}={}){this.muc=y[e],this.rng=t,this.#e=new S({rng:t,nguyen:n,luat:r,nguoi:o}),this.#t=b.map((e,n)=>n?new D(n,e,this.muc,t,a[e.ma],this.#e.L,o):null)}get ban(){return this.#e}get cay(){return this.#t.map(e=>e?.cay??0)}sucMay(e){return this.#t[e].suc}get nho(){return Object.fromEntries(b.slice(1).map((e,t)=>[e.ma,this.#t[t+1].nhoSep]))}#n(e){for(let t=1;t<4;t++)if(this.#e.trong[t]){let n=e(this.#t[t],t);if(n)return n}return null}batDau(){this.#e.batDau(),this.#n((e,t)=>{e.vanMoi(this.#e.xem(t))})}nhip(e){let t=this.nhipDau();return e?.(t),this.nhipSau(t)}nhipDau(){let e=this.#e,t=e.nhipMoi();return this.#n((n,r)=>{e.nhin[r]=t?-1:n.nhinAi(e.xem(r))}),t}nhipSau(e){let t=this.#e;this.#n((t,n)=>{this.#r(t,n,e)});let n=null;return e?n=t.cupDien():t.sinhCuChi(),{cup:e,nghe:n,cuChi:[...t.cuChi]}}#r(e,t,n){let r=this.#e;if(!n&&(r.cho.loai!==`danh`||!r.chip[t]))return;let i=e.gian(r.xem(t),n);if(!i)return;if(i.kieu===`liec`){n||r.liec(t,i.ai);return}let a=r.moTrao(t,n);if(a){let n=e.chonLa(r.xem(t),a);r.chonTrao(t,n.bo,n.lay)}}suyDoan(){this.#n((e,t)=>{e.xemXet(this.#e.xem(t)),this.#e.xoaThay(t)})}mayHo(){let e=this.#e,t=Math.floor(this.rng()*3);for(let n=0;n<3;n++){let r=1+(t+n)%3;if(!e.trong[r])continue;let i=this.#t[r].ho(e.xem(r));if(i>=0&&e.duocHo(r,i))return this.ho(r,i)}return null}ho(e,t){let n=this.#e.ho(e,t);return n&&!n.dung&&this.#n((e,n)=>{n!==t&&e.doc.sach(t)}),n}mayDanh(e){let t=this.#t[e].danh(this.#e.xem(e));return this.#e.danh(e,t.viec,t.toi)}tongKet(){let e=this.#e.ketQua,t=e.trungTroi,n=[...t.map(e=>e.ghe)];e.batDuoc!=null&&n.push(e.batDuoc);let r={ds:n,chac:!0};return this.#n((t,n)=>{t.ketVan(this.#e.xem(n),e,r)}),{...e,khoe:t,lo:r}}};async function j(e,t){let n=e.ban;e.batDau(),await t.su({loai:`vanMoi`});let r=async()=>{let r=e.nhipDau();if(r&&(await t.su({loai:`cup`}),n.conChoi(0)&&await t.toi(),n.xong))return;let i=e.nhipSau(r);if(await t.su({loai:r?`coDien`:`cuChi`,nghe:i.nghe,cuChi:i.cuChi}),n.xong)return;e.suyDoan();let a=e.mayHo();a&&await t.su({loai:`ho`,...a})};for(;!n.xong;){let i=n.cho;if(i.loai===`danh`){if(await r(),n.xong)break;if(n.cho.loai!==`danh`||n.cho.ghe!==i.ghe)continue;if(i.ghe!==0){if(await t.su({loai:`nghi`,ghe:i.ghe}),n.xong)break;if(n.cho!==i)continue;await t.su({loai:`danh`,...e.mayDanh(i.ghe)});continue}let a=await t.luot();if(n.xong)break;if(n.cho.loai!==`danh`||n.cho.ghe!==0)continue;await t.su({loai:`danh`,...n.danh(0,a.viec,a.toi)})}else if(i.loai===`lat`){let e=n.ban.length;n.lat(),await t.su({loai:`lat`,moi:n.ban.slice(e)})}else{if(i.loai===`chot`&&(await r(),n.xong||n.duocHoAi(0)&&(await t.chot(),n.xong)))break;n.ketThuc()}}let i=e.tongKet();return await t.su({loai:`ket`,k:i}),i}var M=1e3,N=1001,ee=1002,P=1003,te=1004,ne=1005,F=1006,re=1007,ie=1008,ae=1009,oe=1010,I=1011,se=1012,ce=1013,le=1014,ue=1015,de=1016,fe=1017,pe=1018,me=1020,he=35902,ge=35899,_e=1021,ve=1022,ye=1023,be=1026,xe=1027,L=1028,Se=1029,Ce=1030,we=1031,Te=1033,Ee=33776,et=33777,tt=33778,nt=33779,rt=35840,it=35841,R=35842,at=35843,ot=36196,st=37492,z=37496,ct=37488,B=37489,lt=37490,ut=37491,dt=37808,ft=37809,pt=37810,mt=37811,ht=37812,gt=37813,_t=37814,vt=37815,yt=37816,bt=37817,xt=37818,St=37819,Ct=37820,wt=37821,Tt=36492,Et=36494,en=36495,tn=36283,nn=36284,rn=36285,an=36286,on=2300,sn=2301,cn=2302,ln=2303,un=2400,dn=2401,fn=2402,pn=3200,mn=3201,hn=`srgb`,gn=`srgb-linear`,_n=`linear`,vn=`srgb`,yn=7680,bn=35044,xn=2e3;function Sn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tn(){let e=wn(`canvas`);return e.style.display=`block`,e}var En={};function er(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function nr(...e){e=tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rr(...e){let t=e.join(` `);t in En||(En[t]=!0,nr(...e))}function ir(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ar={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cr=1234567,lr=Math.PI/180,ur=180/Math.PI;function dr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+`-`+sr[t&255]+sr[t>>8&255]+`-`+sr[t>>16&15|64]+sr[t>>24&255]+`-`+sr[n&63|128]+sr[n>>8&255]+`-`+sr[n>>16&255]+sr[n>>24&255]+sr[r&255]+sr[r>>8&255]+sr[r>>16&255]+sr[r>>24&255]).toLowerCase()}function fr(e,t,n){return Math.max(t,Math.min(n,e))}function pr(e,t){return(e%t+t)%t}function mr(e,t,n){return(1-n)*e+n*t}function hr(e){return 2**Math.floor(Math.log2(e))}function gr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _r(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yr={DEG2RAD:lr,RAD2DEG:ur,generateUUID:dr,clamp:fr,euclideanModulo:pr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mr,damp:function(e,t,n,r){return mr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cr=e);let t=cr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*lr},radToDeg:function(e){return e*ur},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:nr(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vr,denormalize:_r},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},br=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:nr(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this.z=fr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this.z=fr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xr.copy(this).projectOnVector(e),this.sub(xr)}reflect(e){return this.sub(xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xr=new U,Sr=new br,Cr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wr.makeScale(e,t)),this}rotate(e){return rr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return rr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Cr,Tr=new Cr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Er=new Cr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ei=function(){let e={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ti(e.r),e.g=ti(e.g),e.b=ti(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_n:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:r,transfer:vn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),e}();function ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ni(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ri,ii=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=wn(`canvas`)),ri.width=e.width,ri.height=e.height;let t=ri.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ti(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ti(t[e]/255)*255):t[e]=ti(t[e]);return{data:t,width:e.width,height:e.height}}return nr(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ai=0,oi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(si(r[t].image)):e.push(si(r[t]))}else e=si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ii.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(nr(`Texture: Unable to serialize Texture.`),{})}var ci=0,li=new U,ui=class e extends or{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=N,i=N,a=F,o=ie,s=ye,c=ae,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=dr(),this.name=``,this.source=new oi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(li).x}get height(){return this.source.getSize(li).y}get depth(){return this.source.getSize(li).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nr(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nr(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case M:e.x-=Math.floor(e.x);break;case N:e.x=e.x<0?0:1;break;case ee:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case M:e.y-=Math.floor(e.y);break;case N:e.y=e.y<0?0:1;break;case ee:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null,ui.DEFAULT_MAPPING=300,ui.DEFAULT_ANISOTROPY=1;var di=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=fr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this.z=fr(this.z,e.z,t.z),this.w=fr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this.z=fr(this.z,e,t),this.w=fr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fi=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:F,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new di(0,0,e,t),this.scissorTest=!1,this.viewport=new di(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ui({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:F,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=class extends fi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=N,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hi=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=N,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),i=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yi,e,bi)}lookAt(e,t,n){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),xi.crossVectors(n,Ci),xi.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),xi.crossVectors(n,Ci)),xi.normalize(),Si.crossVectors(Ci,xi),r[0]=xi.x,r[4]=Si.x,r[8]=Ci.x,r[1]=xi.y,r[5]=Si.y,r[9]=Ci.y,r[2]=xi.z,r[6]=Si.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),s=_i.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vi.copy(this);let c=1/a,l=1/o,u=1/s;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new U,vi=new gi,yi=new U(0,0,0),bi=new U(1,1,1),xi=new U,Si=new U,Ci=new U,wi=new gi,Ti=new br,Ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:nr(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ti.setFromEuler(this),this.setFromQuaternion(Ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER=`XYZ`;var ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ta=0,na=new U,ra=new br,ia=new gi,aa=new U,oa=new U,sa=new U,ca=new br,la=new U(1,0,0),ua=new U(0,1,0),da=new U(0,0,1),fa={type:`added`},pa={type:`removed`},ma={type:`childadded`,child:null},ha={type:`childremoved`,child:null},ga=!0,_a=!0,va=class e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ta++}),this.uuid=dr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Ei,r=new br,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gi},normalMatrix:{value:new Cr}}),this.matrix=new gi,this.matrixWorld=new gi,this.matrixAutoUpdate=ga,this.matrixWorldAutoUpdate=_a,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(la,e)}rotateY(e){return this.rotateOnAxis(ua,e)}rotateZ(e){return this.rotateOnAxis(da,e)}translateOnAxis(e,t){return na.copy(e).applyQuaternion(this.quaternion),this.position.add(na.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(la,e)}translateY(e){return this.translateOnAxis(ua,e)}translateZ(e){return this.translateOnAxis(da,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(oa,aa,this.up):ia.lookAt(aa,oa,this.up),this.quaternion.setFromRotationMatrix(ia),r&&(ia.extractRotation(r.matrixWorld),ra.setFromRotationMatrix(ia),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,sa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,ca,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a=e}};va.DEFAULT_UP=new U(0,1,0);var W=class extends va{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ya={type:`move`},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ya)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new W;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,ei.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ei.workingColorSpace){if(e=pr(e,1),t=fr(t,0,1),n=fr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return ei.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(t){t!==void 0&&parseFloat(t)<1&&nr(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:nr(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);nr(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=xa[e.toLowerCase()];return n===void 0?nr(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ei.workingToColorSpace(Ta.copy(this),e),Math.round(fr(Ta.r*255,0,255))*65536+Math.round(fr(Ta.g*255,0,255))*256+Math.round(fr(Ta.b*255,0,255))}getHexString(e=hn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ei.workingColorSpace){ei.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ei.workingColorSpace){return ei.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=hn){ei.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca),Sa.s===0&&(Sa.h=Ca.h),Ca.s===0&&(Ca.h=Sa.h);let n=mr(Sa.h,Ca.h,t),r=mr(Sa.s,Ca.s,t),i=mr(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new G;G.NAMES=xa;var Ea=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},eo=class extends va{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=new U,no=new U,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=new U,lo=new U,uo=new U,fo=new di,po=new di,mo=new di,ho=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),to.subVectors(e,t),r.cross(to);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){to.subVectors(r,t),no.subVectors(n,t),ro.subVectors(e,t);let a=to.dot(to),o=to.dot(no),s=to.dot(ro),c=no.dot(no),l=no.dot(ro),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)!==null&&io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,io)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,io.x),s.addScaledVector(a,io.y),s.addScaledVector(o,io.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,i.x),a.addScaledVector(po,i.y),a.addScaledVector(mo,i.z),a}static isFrontFacing(e,t,n,r){return to.subVectors(n,t),no.subVectors(e,t),to.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return to.subVectors(this.c,this.b),no.subVectors(this.a,this.b),to.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ao.subVectors(r,n),oo.subVectors(i,n),co.subVectors(e,n);let s=ao.dot(co),c=oo.dot(co);if(s<=0&&c<=0)return t.copy(n);lo.subVectors(e,r);let l=ao.dot(lo),u=oo.dot(lo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ao,a);uo.subVectors(e,i);let f=ao.dot(uo),p=oo.dot(uo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return so.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(so,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ao,a).addScaledVector(oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vo):vo.fromBufferAttribute(r,t),vo.applyMatrix4(e.matrixWorld),this.expandByPoint(vo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,vo),vo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),es.subVectors(this.max,Eo),bo.subVectors(e.a,Eo),xo.subVectors(e.b,Eo),So.subVectors(e.c,Eo),!is(rs,bo,xo,So,es)))return!1;Co.subVectors(xo,bo),wo.subVectors(So,xo),To.subVectors(bo,So);let t=[0,-Co.z,Co.y,0,-wo.z,wo.y,0,-To.z,To.y,Co.z,0,-Co.x,wo.z,0,-wo.x,To.z,0,-To.x,-Co.y,Co.x,0,-wo.y,wo.x,0,-To.y,To.x,0];return is(t,bo,xo,So,es)?(ts.crossVectors(Co,wo),t=[ts.x,ts.y,ts.z],is(t,bo,xo,So,es)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_o[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_o[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_o[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_o[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_o[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_o[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_o[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_o[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_o)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_o=[new U,new U,new U,new U,new U,new U,new U,new U],vo=new U,yo=new go,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=new U,ns=new U,rs=[1,0,0,0,1,0,0,0,1];function is(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ns.fromArray(e,a);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),s=t.dot(ns),c=n.dot(ns),l=r.dot(ns);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var as=new U,os=new H,ss=0,cs=class extends or{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bn,this.updateRanges=[],this.gpuType=ue,this.version=0,this._normalizationScale=e===void 0?void 0:gr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXYZ(t,as.x,as.y,as.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix4(e),this.setXYZ(t,as.x,as.y,as.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyNormalMatrix(e),this.setXYZ(t,as.x,as.y,as.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.transformDirection(e),this.setXYZ(t,as.x,as.y,as.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.array):Math.round(e*t)}},ls=class extends cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},us=class extends cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ds=class extends cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},fs=new go,ps=new U,ms=new U,hs=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ps,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ms.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(ms)),this.expandByPoint(ps.copy(e.center).sub(ms))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gs=0,_s=new gi,vs=new va,ys=new U,bs=new go,xs=new go,Ss=new U,Cs=new U,ws=new U,Ts=class e extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=dr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Sn(e)?us:ls)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _s.makeRotationFromQuaternion(e),this.applyMatrix4(_s),this}rotateX(e){return _s.makeRotationX(e),this.applyMatrix4(_s),this}rotateY(e){return _s.makeRotationY(e),this.applyMatrix4(_s),this}rotateZ(e){return _s.makeRotationZ(e),this.applyMatrix4(_s),this}translate(e,t,n){return _s.makeTranslation(e,t,n),this.applyMatrix4(_s),this}scale(e,t,n){return _s.makeScale(e,t,n),this.applyMatrix4(_s),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ds(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&nr(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(this.boundingBox.min,bs.min),ws.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Cs),this.boundingBox.expandByPoint(ws)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(bs.min,xs.min),ws.addVectors(bs.max,xs.max),bs.expandByPoint(Cs),bs.expandByPoint(ws)):(bs.expandByPoint(xs.min),bs.expandByPoint(xs.max))}bs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ss.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ss));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ss.fromBufferAttribute(a,t),o&&(ys.fromBufferAttribute(e,t),Ss.add(ys)),r=Math.max(r,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ss.fromBufferAttribute(e,t),Ss.normalize(),e.setXYZ(t,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new cs(a,r,i)}if(this.index===null)return nr(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bn,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ec(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var tc=new U,nc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix4(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyNormalMatrix(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.transformDirection(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){er(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new cs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){er(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.data.array):Math.round(e*t)}},rc=new U,ic=new U,ac=new Cr,oc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rc.subVectors(n,t).cross(ic.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ac.getNormalMatrix(e),r=this.coplanarPoint(rc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sc=0,cc=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=dr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nr(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nr(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new oc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},lc=class extends cc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uc,dc=new U,fc=new U,pc=new U,mc=new H,hc=new H,gc=new gi,_c=new U,vc=new U,yc=new U,bc=new H,xc=new H,Sc=new H,Cc=class extends va{constructor(e=new lc){if(super(),this.isSprite=!0,this.type=`Sprite`,uc===void 0){uc=new Ts;let e=new Es(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);uc.setIndex([0,1,2,0,2,3]),uc.setAttribute(`position`,new nc(e,3,0,!1)),uc.setAttribute(`uv`,new nc(e,2,3,!1))}this.geometry=uc,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fc.setFromMatrixScale(this.matrixWorld),gc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fc.multiplyScalar(-pc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;wc(_c.set(-.5,-.5,0),pc,a,fc,r,i),wc(vc.set(.5,-.5,0),pc,a,fc,r,i),wc(yc.set(.5,.5,0),pc,a,fc,r,i),bc.set(0,0),xc.set(1,0),Sc.set(1,1);let o=e.ray.intersectTriangle(_c,vc,yc,!1,dc);if(o===null&&(wc(vc.set(-.5,.5,0),pc,a,fc,r,i),xc.set(0,1),(o=e.ray.intersectTriangle(_c,yc,vc,!1,dc))===null))return;let s=e.ray.origin.distanceTo(dc);s<e.near||s>e.far||t.push({distance:s,point:dc.clone(),uv:ho.getInterpolation(dc,_c,vc,yc,bc,xc,Sc,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function wc(e,t,n,r,i,a){mc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hc.copy(mc):(hc.x=a*mc.x-i*mc.y,hc.y=i*mc.x+a*mc.y),e.copy(t),e.x+=hc.x,e.y+=hc.y,e.applyMatrix4(gc)}var Tc=new U,Ec=new U,el=new U,tl=new U,nl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tc.copy(this.origin).addScaledVector(this.direction,t),Tc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ec.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Ec);let i=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),s=-tl.dot(el),c=tl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ec).addScaledVector(el,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tc.subVectors(e.center,this.origin);let n=Tc.dot(this.direction),r=Tc.dot(Tc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,F=E-P*D,re=O-ee*A,ie=k-P*A,ae=j-ee*N,oe=M-P*N,I=ae*ie-oe*re,se=ne*oe-F*ae,ce=re*F-ie*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rl=class extends cc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},il=new gi,al=new nl,ol=new hs,sl=new U,cl=new U,ll=new U,ul=new U,dl=new U,fl=new U,pl=new U,ml=new H,hl=new H,gl=new H,_l=new di,vl=new di,yl=new U,bl=new U,K=class extends va{constructor(e=new Ts,t=new rl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_l.fromBufferAttribute(a[e],t),o?vl.addScaledVector(_l,r):vl.addScaledVector(_l.sub(n),r))}n.add(vl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(i),al.copy(e.ray).recast(e.near),ol.containsPoint(al.origin)===!1&&(al.intersectSphere(ol,sl)===null||al.origin.distanceToSquared(sl)>(e.far-e.near)**2)||(il.copy(i).invert(),al.copy(e.ray).applyMatrix4(il),(n.boundingBox===null||al.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,al)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Sl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Sl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Sl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Sl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bl.copy(s),bl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bl);return c<n.near||c>n.far?null:{distance:c,point:bl.clone(),object:e}}function Sl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cl),e.getVertexAttribute(`position`,c,ll),e.getVertexAttribute(`position`,l,ul);let u=xl(e,t,n,r,cl,ll,ul,yl);if(u){let t=new U;ho.getBarycoord(yl,cl,ll,ul,t),i&&(e.getVertexAttribute(`uv`,s,ml),e.getVertexAttribute(`uv`,c,hl),e.getVertexAttribute(`uv`,l,gl),u.uv=new H().addScaledVector(ml,t.x).addScaledVector(hl,t.y).addScaledVector(gl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ml),e.getVertexAttribute(`uv1`,c,hl),e.getVertexAttribute(`uv1`,l,gl),u.uv1=new H().addScaledVector(ml,t.x).addScaledVector(hl,t.y).addScaledVector(gl,t.z)),o&&(e.getVertexAttribute(`normal`,s,dl),e.getVertexAttribute(`normal`,c,fl),e.getVertexAttribute(`normal`,l,pl),u.normal=new U().addScaledVector(dl,t.x).addScaledVector(fl,t.y).addScaledVector(pl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ho.getNormal(cl,ll,ul,n.normal),u.face=n,u.barycoord=t}return u}var Cl=class extends ui{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wl=class extends cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tl=new gi,El=new gi,eu=[],tu=new go,nu=new gi,ru=new K,iu=new hs,au=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new go),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tl),tu.copy(e.boundingBox).applyMatrix4(Tl),this.boundingBox.union(tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tl),iu.copy(e.boundingSphere).applyMatrix4(Tl),this.boundingSphere.union(iu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ru.geometry=this.geometry,ru.material=this.material,ru.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(n),e.ray.intersectsSphere(iu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tl),El.multiplyMatrices(n,Tl),ru.matrixWorld=El,ru.raycast(e,eu);for(let e=0,n=eu.length;e<n;e++){let n=eu[e];n.instanceId=i,n.object=this,t.push(n)}eu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(r*this.count),r,this.count,L,ue));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ou=new hs,su=new H(.5,.5),cu=new U,lu=class{constructor(e=new oc,t=new oc,n=new oc,r=new oc,i=new oc,a=new oc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ou.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ou.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ou)}intersectsSprite(e){return ou.center.set(0,0,0),ou.radius=.7071067811865476+su.distanceTo(e.center),ou.applyMatrix4(e.matrixWorld),this.intersectsSphere(ou)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cu.x=r.normal.x>0?e.max.x:e.min.x,cu.y=r.normal.y>0?e.max.y:e.min.y,cu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new gi,du=class e{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lu),n[e].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fu=class extends cc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new gi,mu=new nl,hu=new hs,gu=new U,_u=class extends va{constructor(e=new Ts,t=new fu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(r),hu.radius+=i,e.ray.intersectsSphere(hu)===!1)return;pu.copy(r).invert(),mu.copy(e.ray).applyMatrix4(pu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gu.fromBufferAttribute(l,n),vu(gu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gu.fromBufferAttribute(l,a),vu(gu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vu(e,t,n,r,i,a,o){let s=mu.distanceSqToPoint(e);if(s<n){let n=new U;mu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yu=class extends ui{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bu=class extends ui{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xu=class extends ui{constructor(e,t,n=le,r,i,a,o=P,s=P,c,l=be,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Su=class extends xu{constructor(e,t=le,n=301,r,i,a=P,o=P,s,c=be){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cu=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wu=class e extends Ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ds(c,3)),this.setAttribute(`normal`,new ds(l,3)),this.setAttribute(`uv`,new ds(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tu=class e extends Ts{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ds(o,3)),this.setAttribute(`normal`,new ds(s,3)),this.setAttribute(`uv`,new ds(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Eu=class e extends Ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ds(a,3)),this.setAttribute(`normal`,new ds(o,3)),this.setAttribute(`uv`,new ds(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ed=class e extends Ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ds(u,3)),this.setAttribute(`normal`,new ds(d,3)),this.setAttribute(`uv`,new ds(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},td=class e extends ed{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nr(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new gi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rd=class extends nd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},id=class extends rd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ad(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var od=new U,sd=new U,cd=new ad,ld=new ad,ud=new ad,dd=class extends nd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(sd.subVectors(r[0],r[1]).add(r[0]),c=sd);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(od.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=od),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ld.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ud.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(cd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ld.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ud.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(cd.calc(s),ld.calc(s),ud.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function md(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var hd=class extends nd{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(md(e,r.x,i.x,a.x,o.x),md(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gd=class extends nd{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(md(e,r.x,i.x,a.x,o.x),md(e,r.y,i.y,a.y,o.y),md(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_d=class extends nd{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends nd{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yd=class extends nd{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pd(e,r.x,i.x,a.x),pd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends nd{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pd(e,r.x,i.x,a.x),pd(e,r.y,i.y,a.y),pd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends nd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fd(o,s.x,c.x,l.x,u.x),fd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Sd=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:dd,CubicBezierCurve:hd,CubicBezierCurve3:gd,EllipseCurve:rd,LineCurve:_d,LineCurve3:vd,QuadraticBezierCurve:yd,QuadraticBezierCurve3:bd,SplineCurve:xd}),Cd=class extends nd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wd=class extends Cd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _d(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hd(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Td=class extends wd{constructor(e){super(e),this.uuid=dr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wd().fromJSON(n))}return this}};function Ed(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ef(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=cf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return nf(a,o,n,s,c,l,0),o}function ef(e,t,n,r,i){let a;if(i===ap(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=np(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=np(i/r|0,e[i],e[i+1],a);return a&&xf(a,a.next)&&(rp(a),a=a.next),a}function tf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xf(n,n.next)||bf(n.prev,n,n.next)===0)){if(rp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function nf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&pf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?af(e,r,i,a):rf(e))t.push(c.i,e.i,l.i),rp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=of(tf(e),t),nf(e,t,n,r,i,a,2)):o===2&&sf(e,t,n,r,i,a):nf(tf(e),t,n,r,i,a,1);break}}}function rf(e){let t=e.prev,n=e,r=e.next;if(bf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&vf(i,s,a,c,o,l,m.x,m.y)&&bf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function af(e,t,n,r){let i=e.prev,a=e,o=e.next;if(bf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=hf(p,m,t,n,r),v=hf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vf(s,u,c,d,l,f,y.x,y.y)&&bf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vf(s,u,c,d,l,f,b.x,b.y)&&bf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vf(s,u,c,d,l,f,y.x,y.y)&&bf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vf(s,u,c,d,l,f,b.x,b.y)&&bf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function of(e,t){let n=e;do{let r=n.prev,i=n.next.next;!xf(r,i)&&Sf(r,n,n.next,i)&&Ef(r,i)&&Ef(i,r)&&(t.push(r.i,n.i,i.i),rp(n),rp(n.next),n=e=i),n=n.next}while(n!==e);return tf(n)}function sf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yf(o,e)){let s=tp(o,e);o=tf(o,o.next),s=tf(s,s.next),nf(o,t,n,r,i,a,0),nf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ef(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gf(o))}i.sort(lf);for(let e=0;e<i.length;e++)n=uf(i[e],n);return n}function lf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function uf(e,t){let n=df(e,t);if(!n)return t;let r=tp(n,e);return tf(r,r.next),tf(n,n.next)}function df(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(xf(e,n))return n;do{if(xf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_f(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ef(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ff(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ff(e,t){return bf(e.prev,e,t.prev)<0&&bf(t.next,e,e.next)<0}function pf(e,t,n,r){let i=e;do i.z===0&&(i.z=hf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,mf(i)}function mf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function hf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _f(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function vf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_f(e,t,n,r,i,a,o,s)}function yf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Tf(e,t)&&(Ef(e,t)&&Ef(t,e)&&ep(e,t)&&(bf(e.prev,e,t.prev)||bf(e,t.prev,t))||xf(e,t)&&bf(e.prev,e,e.next)>0&&bf(t.prev,t,t.next)>0)}function bf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xf(e,t){return e.x===t.x&&e.y===t.y}function Sf(e,t,n,r){let i=wf(bf(e,t,n)),a=wf(bf(e,t,r)),o=wf(bf(n,r,e)),s=wf(bf(n,r,t));return!!(i!==a&&o!==s||i===0&&Cf(e,n,t)||a===0&&Cf(e,r,t)||o===0&&Cf(n,e,r)||s===0&&Cf(n,t,r))}function Cf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wf(e){return e>0?1:e<0?-1:0}function Tf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Sf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ef(e,t){return bf(e.prev,e,e.next)<0?bf(e,t,e.next)>=0&&bf(e,e.prev,t)>=0:bf(e,t,e.prev)<0||bf(e,e.next,t)<0}function ep(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function tp(e,t){let n=ip(e.i,e.x,e.y),r=ip(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function np(e,t,n,r){let i=ip(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function rp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ip(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ap(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var op=class{static triangulate(e,t,n=2){return Ed(e,t,n)}},sp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];cp(e),lp(n,e);let a=e.length;t.forEach(cp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lp(n,t[e]);let o=op.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function cp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var up=class e extends Ts{constructor(e=new Td([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ds(r,3)),this.setAttribute(`uv`,new ds(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?dp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;sp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];sp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=sp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=sp.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return fp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sd[i.type]().fromJSON(i)),new e(r,t.options)}},dp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function fp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var pp=class e extends Ts{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ds(a,3)),this.setAttribute(`uv`,new ds(o,2)),this.setAttribute(`normal`,new ds(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},mp=class e extends Ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ds(p,3)),this.setAttribute(`normal`,new ds(m,3)),this.setAttribute(`uv`,new ds(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hp=class e extends Ts{constructor(e=new Td([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ds(r,3)),this.setAttribute(`normal`,new ds(i,3)),this.setAttribute(`uv`,new ds(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;sp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];sp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=sp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return gp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function gp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var _p=class e extends Ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ds(p,3)),this.setAttribute(`normal`,new ds(m,3)),this.setAttribute(`uv`,new ds(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vp=class e extends Ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ds(c,3)),this.setAttribute(`normal`,new ds(l,3)),this.setAttribute(`uv`,new ds(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},yp=class e extends Ts{constructor(e=new bd(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ds(u,3)),this.setAttribute(`normal`,new ds(d,3)),this.setAttribute(`uv`,new ds(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Sd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sp(i))i.isRenderTargetTexture?(nr(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xp(e){let t={};for(let n=0;n<e.length;n++){let r=bp(e[n]);for(let e in r)t[e]=r[e]}return t}function Sp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ei.workingColorSpace}var Tp={clone:bp,merge:xp},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tm=class extends cc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bp(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new di().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nm=class extends tm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rm=class extends cc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},im=class extends cc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},am=class extends cc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},om=class extends cc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function cm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var lm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},um=class extends lm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:un,endingEnd:un}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dn:i=e,o=2*t-n;break;case fn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dn:a=e,s=2*n-t;break;case fn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},dm=class extends lm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fm=class extends lm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pm=class extends lm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=gm(n,t,g,y,r);i[p]=mm(x,o,_,b,m)}return i}};function mm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function hm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function gm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=mm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=hm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _m=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=sm(t,this.TimeBufferType),this.values=sm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sm(e.times,Array),values:sm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),cm(e.settings)&&(n.settings={inTangents:sm(e.settings.inTangents,Array),outTangents:sm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case on:t=this.InterpolantFactoryMethodDiscrete;break;case sn:t=this.InterpolantFactoryMethodLinear;break;case cn:t=this.InterpolantFactoryMethodSmooth;break;case ln:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return nr(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return on;case this.InterpolantFactoryMethodLinear:return sn;case this.InterpolantFactoryMethodSmooth:return cn;case this.InterpolantFactoryMethodBezier:return ln}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;cm(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;cm(this.settings)&&(ym(this.settings.inTangents,e),ym(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Cn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,cm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function vm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ym(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_m.prototype.ValueTypeName=``,_m.prototype.TimeBufferType=Float32Array,_m.prototype.ValueBufferType=Float32Array,_m.prototype.DefaultInterpolation=sn;var bm=class extends _m{constructor(e,t,n){super(e,t,n)}};bm.prototype.ValueTypeName=`bool`,bm.prototype.ValueBufferType=Array,bm.prototype.DefaultInterpolation=on,bm.prototype.InterpolantFactoryMethodLinear=void 0,bm.prototype.InterpolantFactoryMethodSmooth=void 0;var xm=class extends _m{constructor(e,t,n,r){super(e,t,n,r)}};xm.prototype.ValueTypeName=`color`;var Sm=class extends _m{constructor(e,t,n,r){super(e,t,n,r)}};Sm.prototype.ValueTypeName=`number`;var Cm=class extends lm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)br.slerpFlat(i,0,a,c-o,a,c,s);return i}},wm=class extends _m{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cm(this.times,this.values,this.getValueSize(),e)}};wm.prototype.ValueTypeName=`quaternion`,wm.prototype.InterpolantFactoryMethodSmooth=void 0;var Tm=class extends _m{constructor(e,t,n){super(e,t,n)}};Tm.prototype.ValueTypeName=`string`,Tm.prototype.ValueBufferType=Array,Tm.prototype.DefaultInterpolation=on,Tm.prototype.InterpolantFactoryMethodLinear=void 0,Tm.prototype.InterpolantFactoryMethodSmooth=void 0;var Em=class extends _m{constructor(e,t,n,r){super(e,t,n,r)}};Em.prototype.ValueTypeName=`vector`;var eh=class extends va{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},th=class extends eh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nh=new gi,rh=new U,ih=new U,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=ae,this.map=null,this.mapPass=null,this.matrix=new gi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lu,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new di(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ih),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oh=new U,sh=new br,ch=new U,lh=class extends va{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gi,this.projectionMatrix=new gi,this.projectionMatrixInverse=new gi,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oh,sh,ch),ch.x===1&&ch.y===1&&ch.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oh,sh,ch.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oh,sh,ch),ch.x===1&&ch.y===1&&ch.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oh,sh,ch.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},uh=new U,dh=new H,fh=new H,ph=class extends lh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uh.x,uh.y).multiplyScalar(-e/uh.z),uh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uh.x,uh.y).multiplyScalar(-e/uh.z)}getViewSize(e,t){return this.getViewBounds(e,dh,fh),t.subVectors(fh,dh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mh=class extends ah{constructor(){super(new ph(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hh=class extends eh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gh=class extends ah{constructor(){super(new ph(90,1,.5,500)),this.isPointLightShadow=!0}},_h=class extends eh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vh=class extends lh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends ah{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bh=class extends eh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xh=-90,Sh=1,Ch=class extends va{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ph(xh,Sh,e,t);r.layers=this.layers,this.add(r);let i=new ph(xh,Sh,e,t);i.layers=this.layers,this.add(i);let a=new ph(xh,Sh,e,t);a.layers=this.layers,this.add(a);let o=new ph(xh,Sh,e,t);o.layers=this.layers,this.add(o);let s=new ph(xh,Sh,e,t);s.layers=this.layers,this.add(s);let c=new ph(xh,Sh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wh=class extends ph{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Th=RegExp(`[\\[\\]\\.:\\/]`,`g`),Eh=`[^\\[\\]\\.:\\/]`,eg=`((?:WC+[\\/:])*)`.replace(`WC`,Eh),tg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Eh),ng=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Eh),rg=RegExp(`^`+eg+`([^\\[\\]:\\/]+)?`+tg+ng+`$`),ig=[`material`,`materials`,`bones`,`map`],ag=[`__proto__`,`constructor`,`prototype`],og=class{constructor(e,t,n){let r=n||sg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Th,``)}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ig.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nr(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ag.includes(r)||ag.includes(n.objectIndex)||ag.includes(i)||ag.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sg.Composite=og,sg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sg.prototype.GetterByBindingType=[sg.prototype._getValue_direct,sg.prototype._getValue_array,sg.prototype._getValue_arrayElement,sg.prototype._getValue_toArray],sg.prototype.SetterByBindingTypeAndVersioning=[[sg.prototype._setValue_direct,sg.prototype._setValue_direct_setNeedsUpdate,sg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sg.prototype._setValue_array,sg.prototype._setValue_array_setNeedsUpdate,sg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sg.prototype._setValue_arrayElement,sg.prototype._setValue_arrayElement_setNeedsUpdate,sg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sg.prototype._setValue_fromArray,sg.prototype._setValue_fromArray_setNeedsUpdate,sg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cg=new gi,lg=class{constructor(e,t,n=0,r=1/0){this.ray=new nl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return cg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cg),this}intersectObject(e,t=!0,n=[]){return dg(e,this,n,t),n.sort(ug),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dg(e[r],this,n,t);return n.sort(ug),n}};function ug(e,t){return e.distance-t.distance}function dg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var fg=new U,pg=new U,mg=new U,hg=new U,gg=new U,_g=new U,vg=new U,yg=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){fg.subVectors(e,this.start),pg.subVectors(this.end,this.start);let n=pg.dot(pg);if(n===0)return 0;let r=pg.dot(fg)/n;return t&&(r=fr(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=_g,n=vg){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;mg.subVectors(c,o),hg.subVectors(l,s),gg.subVectors(o,s);let u=mg.dot(mg),d=hg.dot(hg),f=hg.dot(gg);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=fr(a,0,1);else{let e=mg.dot(gg);if(d<=r)a=0,i=fr(-e/u,0,1);else{let t=mg.dot(hg),n=u*d-t*t;i=n===0?0:fr((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=fr(-e/u,0,1)):a>1&&(a=1,i=fr((t-e)/u,0,1))}}return t.copy(o).addScaledVector(mg,i),n.copy(s).addScaledVector(hg,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function bg(e,t,n,r){let i=xg(r);switch(n){case _e:return e*t;case L:case Se:return e*t/i.components*i.byteLength;case Ce:case we:return e*t*2/i.components*i.byteLength;case ve:return e*t*3/i.components*i.byteLength;case ye:case Te:return e*t*4/i.components*i.byteLength;case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case it:case at:return Math.max(e,16)*Math.max(t,8)/4;case rt:case R:return Math.max(e,8)*Math.max(t,8)/2;case ot:case st:case ct:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case lt:case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ft:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _t:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tt:case Et:case en:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xg(e){switch(e){case ae:case oe:return{byteLength:1,components:1};case se:case I:case de:return{byteLength:2,components:1};case fe:case pe:return{byteLength:2,components:4};case le:case ce:case ue:return{byteLength:4,components:1};case he:case ge:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?nr(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var wg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Tg=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wu(5,5,5),i=new tm({name:`CubemapFromEquirect`,uniforms:bp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=F),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ch(1,10,null),this._boxMesh=new K(new wu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function e_(e,t,n){return new Tg(e,{minFilter:ie,generateMipmaps:t,type:de,colorSpace:gn,depthBuffer:n})}function t_(e,t,n){return new tm({name:e,uniforms:t,vertexShader:wg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function n_(e){return t_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r_(e){return t_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,a_=256,o_=512,s_=class{constructor(e){this._cubeMapGenerator=new Eg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hr(6/i),16),i_),o=Math.min(2*a,a_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=e_(a,!1,!1),n.texture.minFilter=F);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hr(n),a_),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=e_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c_(){return t_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cr}},envmap:{envMap:{value:null},envMapRotation:{value:new Cr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cr},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0},uvTransform:{value:new Cr}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}}},l_={basic:{uniforms:xp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:wg.meshbasic_vert,fragmentShader:wg.meshbasic_frag},lambert:{uniforms:xp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:wg.meshlambert_vert,fragmentShader:wg.meshlambert_frag},phong:{uniforms:xp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wg.meshphong_vert,fragmentShader:wg.meshphong_frag},standard:{uniforms:xp([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wg.meshphysical_vert,fragmentShader:wg.meshphysical_frag},toon:{uniforms:xp([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:wg.meshtoon_vert,fragmentShader:wg.meshtoon_frag},matcap:{uniforms:xp([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:wg.meshmatcap_vert,fragmentShader:wg.meshmatcap_frag},points:{uniforms:xp([q.points,q.fog]),vertexShader:wg.points_vert,fragmentShader:wg.points_frag},dashed:{uniforms:xp([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wg.linedashed_vert,fragmentShader:wg.linedashed_frag},depth:{uniforms:xp([q.common,q.displacementmap]),vertexShader:wg.depth_vert,fragmentShader:wg.depth_frag},normal:{uniforms:xp([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:wg.meshnormal_vert,fragmentShader:wg.meshnormal_frag},sprite:{uniforms:xp([q.sprite,q.fog]),vertexShader:wg.sprite_vert,fragmentShader:wg.sprite_frag},background:{uniforms:{uvTransform:{value:new Cr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wg.background_vert,fragmentShader:wg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cr}},vertexShader:wg.backgroundCube_vert,fragmentShader:wg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wg.cube_vert,fragmentShader:wg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wg.equirect_vert,fragmentShader:wg.equirect_frag},distance:{uniforms:xp([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wg.distance_vert,fragmentShader:wg.distance_frag},shadow:{uniforms:xp([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:wg.shadow_vert,fragmentShader:wg.shadow_frag}};l_.physical={uniforms:xp([l_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cr},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cr},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cr},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cr},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cr},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cr}}]),vertexShader:wg.meshphysical_vert,fragmentShader:wg.meshphysical_frag};var u_={r:0,b:0,g:0},d_=new gi,f_=new Cr;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new s_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(u_,wp(e)),n.buffers.color.setClear(u_.r,u_.g,u_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new wu(1,1,1),new tm({name:`BackgroundCubeMaterial`,uniforms:bp(l_.backgroundCube.uniforms),vertexShader:l_.backgroundCube.vertexShader,fragmentShader:l_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f_),l.material.toneMapped=ei.getTransfer(i.colorSpace)!==vn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new mp(2,2),new tm({name:`BackgroundMaterial`,uniforms:bp(l_.background.uniforms),vertexShader:l_.background.vertexShader,fragmentShader:l_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ei.getTransfer(i.colorSpace)!==vn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function h_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(nr(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&nr(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&nr(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function __(e){let t=this,n=null,r=0,i=!1,a=!1,o=new oc,s=new Cr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v_=256,y_=3,b_=20,x_=256,S_=16,C_=3,w_=new U,T_=new G,E_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T_));let h=new Ch(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v_,hr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e_(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function e1(){return t_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return t_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n1(){return t_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function r1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?us:ls)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function c1(e,t,n){let r=new WeakMap,i=new di;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mi(h,p,m,u);g.type=ue,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d1(e,t,n,r,i,a){let o=new pi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ts;u.setAttribute(`position`,new ds([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ds([0,2,0,0,2,0],2));let d=new nm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new vh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pi(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}),c=new pi(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xu(t,n),a===!0&&(l.format=xe,l.type=me)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ei.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f1=new ui,p1=new xu(1,1),m1=new Su(1),h1=new mi,g1=new hi,_1=new yu,v1=[],y1=[],b1=new Float32Array(16),x1=new Float32Array(9),S1=new Float32Array(4);function C1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v1[i];if(a===void 0&&(a=new Float32Array(i),v1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E1(e,t){let n=y1[t];n===void 0&&(n=new Int32Array(t),y1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2fv(this.addr,t),T1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w1(n,t))return;e.uniform3fv(this.addr,t),T1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4fv(this.addr,t),T1(n,t)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;S1.set(r),e.uniformMatrix2fv(this.addr,!1,S1),T1(n,r)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;x1.set(r),e.uniformMatrix3fv(this.addr,!1,x1),T1(n,r)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;b1.set(r),e.uniformMatrix4fv(this.addr,!1,b1),T1(n,r)}}function s0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2iv(this.addr,t),T1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3iv(this.addr,t),T1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4iv(this.addr,t),T1(n,t)}}function d0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2uiv(this.addr,t),T1(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3uiv(this.addr,t),T1(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4uiv(this.addr,t),T1(n,t)}}function h0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1,n.setTexture2D(t||a,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g1,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1,n.setTextureCube(t||a,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h1,i)}function b0(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}function x0(e,t){e.uniform1fv(this.addr,t)}function S0(e,t){let n=C1(t,this.size,2);e.uniform2fv(this.addr,n)}function C0(e,t){let n=C1(t,this.size,3);e.uniform3fv(this.addr,n)}function w0(e,t){let n=C1(t,this.size,4);e.uniform4fv(this.addr,n)}function T0(e,t){let n=C1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E0(e,t){let n=C1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ev(e,t){let n=C1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tv(e,t){e.uniform1iv(this.addr,t)}function nv(e,t){e.uniform2iv(this.addr,t)}function rv(e,t){e.uniform3iv(this.addr,t)}function iv(e,t){e.uniform4iv(this.addr,t)}function av(e,t){e.uniform1uiv(this.addr,t)}function ov(e,t){e.uniform2uiv(this.addr,t)}function sv(e,t){e.uniform3uiv(this.addr,t)}function cv(e,t){e.uniform4uiv(this.addr,t)}function lv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g1,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h1,a[e])}function pv(e){switch(e){case 5126:return x0;case 35664:return S0;case 35665:return C0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return rv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return ov;case 36295:return sv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var mv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b0(t.type)}},hv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},gv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_v=/(\w+)(\])?(\[|\.)?/g;function vv(e,t){e.seq.push(t),e.map[t.id]=t}function yv(e,t,n){let r=e.name,i=r.length;for(_v.lastIndex=0;;){let a=_v.exec(r),o=_v.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vv(n,l===void 0?new mv(s,e,t):new hv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gv(s),vv(n,e)),n=e}}}var bv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sv=37297,Cv=0;function wv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tv=new Cr;function Ev(e){ei._getMatrix(Tv,ei.workingColorSpace,e);let t=`mat3( ${Tv.elements.map(e=>e.toFixed(4))} )`;switch(ei.getTransfer(e)){case _n:return[t,`LinearTransferOETF`];case vn:return[t,`sRGBTransferOETF`];default:return nr(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wv(e.getShaderSource(t),r)}return i}var ty={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ny=new U;function ry(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ay(e){return e!==``}function oy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ly(e){return e.replace(cy,uy)}function uy(e,t){let n=wg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ly(n)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fy(e){return e.replace(dy,py)}function py(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function my(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gy={302:`ENVMAP_MODE_REFRACTION`},_y={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_y[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ay).join(`
`),p=ry(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(g+=`
`)):(h=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ay).join(`
`),g=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ty[t];return n===void 0?(nr(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wg.colorspace_pars_fragment,function(e,t){let n=Ev(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ei.getLuminanceCoefficients(ny),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ny.x.toFixed(4)}, ${ny.y.toFixed(4)}, ${ny.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ay).join(`
`)),o=ly(o),o=oy(o,n),o=sy(o,n),s=ly(s),s=oy(s,n),s=sy(s,n),o=fy(o),s=fy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xv(i,i.VERTEX_SHADER,v),x=xv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ey(i,b,`vertex`),n=ey(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):nr(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bv(i,m),w=iy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yy=0,by=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xy(e),t.set(e,n)),n}},xy=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function Sy(e,t,n,r,i,a){let o=new ea,s=new by,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&nr(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=_e&&!!i.transmissionMap,rt=_e&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ei.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ct.length-1:null,envMapSize:F?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:I,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:_e,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ei.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ei.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l_[t];n=Tp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wy),r.length>1&&r.sort(t||Ty),i.length>1&&i.sort(t||Ty)}}}function e2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ey,e.set(t,[i])):n>=r.length?(i=new Ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function n2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var r2=0;function i2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a2(e){let t=new t2,n=n2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new gi,o=new gi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o2(e){let t=new a2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o2(e),t.set(n,[a])):r>=i.length?(a=new o2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],d2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],f2=new gi,p2=new U,m2=new U;function h2(e,t,n){let r=new lu,i=new H,a=new H,o=new di,s=new am,c=new om,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new tm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:c2,fragmentShader:l2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ts;m.setAttribute(`position`,new cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(nr(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){nr(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){nr(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pi(i.x,i.y,{format:Ce,type:de,minFilter:F,magFilter:F,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xu(i.x,i.y,ue),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=be,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new Tg(i.x),d.map.depthTexture=new Su(i.x,le)):(d.map=new pi(i.x,i.y),d.map.depthTexture=new xu(i.x,i.y,le)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=be,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p2.setFromMatrixPosition(l.matrixWorld),e.position.copy(p2),m2.copy(e.position),m2.add(u2[t]),e.up.copy(d2[t]),e.lookAt(m2),e.updateMatrixWorld(),n.makeTranslation(-p2.x,-p2.y,-p2.z),f2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pi(i.x,i.y,{format:Ce,type:de}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g2(e,t){let n=new function(){let t=!1,n=new di,r=null,i=new di(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ar[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new di().fromArray(P),F=new di().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wn(`canvas`)}function v(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),nr(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&nr(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];nr(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||nr(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_n:ei.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,nr(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),oe(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)nr(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)nr(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[M]:e.REPEAT,[N]:e.CLAMP_TO_EDGE,[ee]:e.MIRRORED_REPEAT},de={[P]:e.NEAREST,[te]:e.NEAREST_MIPMAP_NEAREST,[ne]:e.NEAREST_MIPMAP_LINEAR,[F]:e.LINEAR,[re]:e.LINEAR_MIPMAP_NEAREST,[ie]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=P,s=s!==1003&&s!==1006&&a.mipmaps.length>0?te:P),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ee(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===xe,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ge(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=bg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else nr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?nr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=bg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=et(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=et(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===xe,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?nr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)L(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?L(i.__webglFramebuffer[0],t,0):L(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&nr(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=I;return e>=i.maxTextures&&nr(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function v2(e,t){return{convert:function(n,r=``){let i,a=ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tm({vertexShader:y2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new mp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S2=class extends or{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new ph;T.viewport=new di;let E=new ph;E.viewport=new di;let D=[T,E],O=new wh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&nr(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&nr(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xe:be,a=_.stencil?me:le);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pi(d.textureWidth,d.textureHeight,{format:ye,type:ae,depthTexture:new xu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:ye,type:ae,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ur*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new Sg;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ph,o.layers.enable(n),o.viewport=new di,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},C2=new gi,w2=new Cr;w2.set(-1,0,0,0,1,0,0,0,1);function T2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?nr(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):nr(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t4=null;function n4(){return t4===null&&(t4=new Cl(e4,16,16,Ce,de),t4.name=`DFG_LUT`,t4.minFilter=F,t4.magFilter=F,t4.wrapS=N,t4.wrapT=N,t4.generateMipmaps=!1,t4.needsUpdate=!0),t4}var r4=class{constructor(e={}){let{canvas:t=Tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ae}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Te,we,Se]),g=new Set([ae,le,se,me,fe,pe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hn;let j=0,M=0,N=null,ee=-1,P=null,te=new di,ne=new di,F=null,re=new G(0),oe=0,I=t.width,ce=t.height,ue=1,he=null,ge=null,_e=new di(0,0,I,ce),ve=new di(0,0,I,ce),ye=!1,be=new lu,xe=new du,L=!1,Ce=!1,Ee=new gi,et=new U,tt=new di,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return N===null?ue:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,B,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),V(`WebGLRenderer: `+e.message),e}function en(){ot=new i1(R),ot.init(),wt=new v2(R,ot),st=new g_(R,ot,e,wt),z=new g2(R,ot),st.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ct=new s1(R),B=new Cy,lt=new _2(R,ot,z,B,st,wt,ct),ut=new r1(T),dt=new Cg(R),Tt=new m_(R,dt),ft=new a1(R,dt,ct,Tt),pt=new l1(R,ft,dt,Tt,ct),xt=new c1(R,st,lt),vt=new __(B),mt=new Sy(T,ut,ot,st,Tt,vt),ht=new T2(T,B),gt=new e2,_t=new s2(ot),bt=new p_(T,ut,z,pt,p,s),yt=new h2(T,pt,st),Et=new E2(R,ct,st,z),St=new h_(R,ot,ct),Ct=new o1(R,ot,ct),ct.programs=mt.programs,T.capabilities=st,T.extensions=ot,T.properties=B,T.renderLists=gt,T.shadowMap=yt,T.state=z,T.info=ct}m!==1009&&(w=new d1(m,t.width,t.height,o,r,i));let tn=new S2(T,R);this.xr=tn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(I,ce,!1))},this.getSize=function(e){return e.set(I,ce)},this.setSize=function(e,n,r=!0){tn.isPresenting?nr(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,ce=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*ue,ce*ue).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,ce=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){nr(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),z.viewport(te.copy(_e).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),z.scissor(ne.copy(ve).multiplyScalar(it()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){z.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),lt.dispose(),B.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,ln),tn.removeEventListener(`sessionend`,un),dn.stop()};function nn(e){e.preventDefault(),er(`WebGLRenderer: Context Lost.`),E=!0}function rn(){er(`WebGLRenderer: Context Restored.`),E=!1;let e=ct.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),ct.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function an(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=dt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),L===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ce=this.localClippingEnabled,(L=vt.init(this.clippingPlanes,Ce))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new Sg;dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,ln),tn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=lt.getTextureUnits(),C.push(x),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(Ee,xn,t.reversedDepth),Ce=this.localClippingEnabled,L=vt.init(this.clippingPlanes,Ce),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(he,ge),(rt=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),L===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);rt&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),rt&&bt.render(e),pn(b,e,t)}N!==null&&M===0&&(lt.updateMultisampleRenderTarget(N),lt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],lt.setTextureUnits(x.state.textureUnits),L===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,tt.z,s,t)}}else a.visible&&b.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),L===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pi(1,1,{generateMipmaps:!0,type:e?de:ae,minFilter:ie,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ei.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),rt&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),L===!0&&vt.setGlobalState(T.clippingPlanes,r),gn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=nt);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=nt),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ei.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(L===!0&&(Ce===!0||e!==P)){let t=e===P&&r.id===ee;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bn(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,lt),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,lt),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,lt),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,lt)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,lt),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,lt),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=n4()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&En(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,ue,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bv.upload(R,Sn(v),j,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bv.upload(R,Sn(v),j,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}function En(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),F=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(F),ee=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),F=e.scissorTest}else te.copy(_e).multiplyScalar(ue).round(),ne.copy(ve).multiplyScalar(ue).round(),F=ye;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(F),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function tr(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ir(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=ei._getUnpackColorSpace()}},i4=`pokerbip.may`,a4=6048e5,o4=(()=>{try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n}catch{return``}})(),s4=()=>{try{let e=JSON.parse(localStorage.getItem(i4));return e&&e.card===o4&&Date.now()-e.luc<a4?e:null}catch{return null}},c4=o4,l4=/swiftshader|llvmpipe|basic render|software/i.test(o4),u4=l4||/intel|radeon\(tm\) (r\d )?graphics|radeon graphics|vega \d+ |mali|powervr/i.test(o4)?`nhe`:s4()?.muc??`cao`,d4=e=>{try{return localStorage.setItem(i4,JSON.stringify({card:o4,muc:e,luc:Date.now()})),s4()?.muc===e}catch{return!1}};function f4(e={}){if(u4!==`nhe`)return new rm(e);let{roughness:t,metalness:n,...r}=e;return new im(r)}function p4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ue:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new cs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var h4=new U;function g4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;h4.copy(t),h4[r]=0,h4.normalize();let l=.5*o/(o+s),u=1-h4.angleTo(e)/c;return Math.sign(h4[n])===1?u*l:s/(o+s)+l+l*(1-u)}var _4=class e extends wu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=g4(m,c,`z`,`y`,i,n),f[a+1]=1-g4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-g4(m,c,`z`,`y`,i,n),f[a+1]=1-g4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-g4(m,c,`x`,`z`,i,e),f[a+1]=g4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-g4(m,c,`x`,`z`,i,e),f[a+1]=1-g4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-g4(m,c,`x`,`y`,i,e),f[a+1]=1-g4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=g4(m,c,`x`,`y`,i,e),f[a+1]=1-g4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},v4=U,y4=class{constructor(){this.kho={mo:[],bong:[],sang:[]}}them(e,t,n=`mo`,r=null){e=e.index?e.toNonIndexed():e,r&&e.applyMatrix4(r);for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);let i=new G(t),a=e.attributes.position.count,o=new Float32Array(a*3),s=n===`sang`?this.do??1:1;for(let e=0;e<a;e++)o[e*3]=i.r*s,o[e*3+1]=i.g*s,o[e*3+2]=i.b*s;return e.setAttribute(`color`,new cs(o,3)),this.kho[n].push(e),this}hop(e,t,n,r,i,a,o,s,c=0){let l=new wu(r,i,a);return c&&l.rotateY(c),this.them(l.translate(e,t,n),o,s)}tru(e,t,n,r,i,a,o,s,c=12,l){let u=new ed(r,i,a,c);return l&&u.applyMatrix4(new gi().makeRotationFromEuler(new Ei(...l))),this.them(u.translate(e,t,n),o,s)}cau(e,t,n,r,i,a,o=1){return this.them(new _p(r,16,12).scale(1,o,1).translate(e,t,n),i,a)}day(e,t,n,r,i,a=14){let o=[];for(let r=0;r<=a;r++){let i=r/a;o.push(new v4().lerpVectors(e,t,i).add(new v4(0,-n*4*i*(1-i),0)))}return this.them(new yp(new dd(o),a,r,4),i)}xong(e,t=!1){let n={mo:new im({vertexColors:!0}),bong:new f4({vertexColors:!0,roughness:.3,metalness:.1}),sang:new rl({vertexColors:!0,toneMapped:!0})},r={};for(let i in this.kho)if(this.kho[i].length){let a=new K(p4(this.kho[i]),n[i]);a.castShadow=t&&i!==`sang`,a.receiveShadow=t&&i!==`sang`,e.add(a),r[i]=a}return r}},b4=new Map;function x4(e,{giu:t=[],nham:n=null}={}){e.updateMatrixWorld(!0);let r=e.matrixWorld.clone().invert(),i=new Map,a=new gi,o=new Set(t),s=t=>{if(o.has(t))return;let r=t.material;if(t.isMesh&&!t.isInstancedMesh&&!Array.isArray(r)&&!r.isMeshBasicMaterial&&(t===e||!t.children.length||t.children.every(e=>e.isMesh&&!e.children.length&&!o.has(e)))){let e=!!r.map||Object.hasOwn(r,`onBeforeCompile`),a=n??r.roughness??0,o=e?r.uuid:[a,r.metalness??0,r.emissive?.getHexString(),r.emissiveIntensity,r.side,r.transparent,r.opacity,r.depthWrite,t.renderOrder].join();i.has(o)||i.set(o,{rieng:e,nh:a,m:r,ds:[]}),i.get(o).ds.push(t)}for(let e of t.children)s(e)};s(e);for(let[t,{rieng:n,nh:o,m:s,ds:c}]of i){if(c.length<2)continue;let i=p4(c.map(e=>{let t=e.geometry.clone();if(a.multiplyMatrices(r,e.matrixWorld),t.applyMatrix4(a),t.index||t.setIndex([...Array(t.attributes.position.count).keys()]),a.determinant()<0){let e=t.index.array;for(let t=0;t<e.length;t+=3){let n=e[t];e[t]=e[t+1],e[t+1]=n}}if(!n){for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);let n=t.attributes.position.count,r=new Float32Array(n*3),i=e.material.color;for(let e=0;e<n;e++)r.set([i.r,i.g,i.b],e*3);t.setAttribute(`color`,new cs(r,3))}return t}));if(!i)continue;let l=s;if(!n){if(!b4.has(t)){let e=s.clone();e.color.set(`#fff`),e.vertexColors=!0,e.roughness!=null&&(e.roughness=o),b4.set(t,e)}l=b4.get(t)}i.computeBoundingSphere();let u=c.includes(e)?e:new K,d=c[0];u.geometry=i,u.material=l,u.castShadow=c.some(e=>e.castShadow)&&i.boundingSphere.radius>.05,u.receiveShadow=c.some(e=>e.receiveShadow),u.renderOrder=d.renderOrder;for(let t of c)if(t!==e){for(let n of[...t.children])c.includes(n)||e.attach(n);t.removeFromParent()}u!==e&&e.add(u)}return e}function S4(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new bu(i);return a.colorSpace=hn,a.anisotropy=8,r&&(a.wrapS=a.wrapT=M,a.repeat.set(...r)),a}var C4;function w4(e,t,n,r,i,a,o=1){C4??=S4(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.12,`rgba(255,255,255,.5)`),t.addColorStop(.4,`rgba(255,255,255,.11)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)});let s=new Cc(new lc({map:C4,color:new G(a).multiplyScalar(o),blending:2,depthWrite:!1,transparent:!0,fog:!1}));return s.scale.setScalar(i*2),s.position.set(t,n,r),e.add(s),s}function T4(e,t,n,r,i,a){let o=new gi().makeRotationY(a).setPosition(r,0,i),s=(n,r,i)=>(i===`sang`?t:e).them(n,r,i,o),c=(e,t,n,r,i,a,o,c)=>s(new wu(r,i,a).translate(e,t,n),o,c),l=(e,t,n,r,i,a,o,c,l=16)=>s(new ed(r,i,a,l).translate(e,t,n),o,c);c(0,.52,0,1.5,.62,.6,`#2f6f8f`,`bong`),c(0,.52,.305,1.4,.5,.012,`#e6d9b8`),c(0,.845,0,1.62,.035,.72,`#b9bfc2`,`bong`);for(let e of[-.5,.5])s(new vp(.16,.03,8,24).translate(e,.18,.3),`#181818`);let u=new K(new mp(1.36,.46),new im({map:S4(1024,346,(e,t,n)=>{e.fillStyle=`#e6d9b8`,e.fillRect(0,0,t,n),e.textAlign=`center`,e.fillStyle=`#b32417`,e.font=`700 118px Arial`,e.fillText(`TRÀ ĐÁ BÀ SÁU`,t/2,142),e.fillStyle=`#1f5673`,e.font=`italic 700 62px "Times New Roman"`,e.fillText(`nhân trần · sữa đậu · hạt dưa`,t/2,236),e.fillStyle=`#5b4a36`,e.font=`700 46px Arial`,e.fillText(`ngồi lâu không tính tiền ghế`,t/2,306)})}));u.applyMatrix4(new gi().makeTranslation(0,.52,.314).premultiply(o)),n.add(u);for(let[e,t]of[[-.62,`#c98a2a`],[-.42,`#a83a24`],[-.22,`#6f8f3a`]])l(e,.98,.1,.082,.082,.22,t,`bong`),l(e,1.1,.1,.066,.074,.035,`#c9ced1`,`bong`),l(e,1.03,.1,.084,.084,.09,`#e8dcc0`,`bong`);l(.12,1.03,-.05,.13,.13,.34,`#c5452f`,`bong`,24),l(.12,1.22,-.05,.075,.12,.07,`#d8dde0`,`bong`,24),l(.12,1.27,-.05,.05,.05,.06,`#efe7d2`,`bong`);for(let e=0;e<6;e++)l(.38+e%3*.1,.91,-.05+Math.floor(e/3)*.12,.036,.028,.095,`#cfe0dd`,`bong`,12);for(let e=0;e<7;e++){let t=.3+e*.075;l(t,.96,-.25,.028,.03,.19,[`#2f7d4f`,`#d97a1f`,`#7a2a20`][e%3],`bong`,12),l(t,1.09,-.25,.01,.02,.08,[`#2f7d4f`,`#d97a1f`,`#7a2a20`][e%3],`bong`,10)}for(let e of[-.76,.76])for(let t of[-.32,.32])l(e,1.45,t,.013,.013,1.2,`#8f979b`,`bong`,8);for(let e=0;e<9;e++){let t=-.88+e*.22,n=e%2?`#e9e2cf`:`#c23a28`;s(new wu(.22,.02,1.15).rotateX(.16).translate(t,2.07,.02),n),s(new ed(.11,.11,.02,14,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(t,1.98,.59),n)}return t.do=3,s(new ed(.016,.016,1.05,10).rotateZ(Math.PI/2).translate(0,1.93,.2),`#dff2ff`,`sang`),t.do=1,new v4(0,1.93,.25).applyMatrix4(o)}function E4(e=`#c8321f`){let t=new W,n=new f4({color:e,roughness:.42}),r=e=>{let r=new K(e,n);r.castShadow=r.receiveShadow=!0,t.add(r)};r(new _4(.33,.032,.33,4,.014).translate(0,.265,0)),r(new _4(.3,.05,.3,3,.014).translate(0,.235,0));for(let e of[-1,1])for(let t of[-1,1]){let n=new _4(.05,.25,.05,3,.012);n.applyMatrix4(new gi().makeShear(0,e*-.14,0,0,0,t*-.14).transpose()),r(n.translate(e*.137,.122,t*.137))}for(let e of[-1,1])r(new wu(.27,.028,.02).translate(0,.1,e*.143)),r(new wu(.02,.028,.27).translate(e*.143,.1,0));return x4(t)}var e3=.52;function t3(){let e=new W,t=S4(1024,1024,(e,t)=>{e.fillStyle=`#1d63a0`,e.fillRect(0,0,t,t);let n=a(4);e.strokeStyle=`rgba(255,255,255,.16)`,e.lineWidth=5,e.strokeRect(58,58,t-116,t-116),e.lineWidth=2,e.strokeRect(74,74,t-148,t-148),e.save(),e.translate(t/2,t/2);for(let t=0;t<16;t++)e.rotate(Math.PI/8),e.beginPath(),e.ellipse(0,-150,26,92,0,0,7),e.stroke();e.beginPath(),e.arc(0,0,54,0,7),e.stroke(),e.restore();for(let r=0;r<520;r++){e.strokeStyle=`rgba(${n()<.5?`255,255,255`:`6,20,40`},${.03+n()*.09})`,e.lineWidth=.6+n()*1.3;let r=n()*t,i=n()*t,a=n()*6.3,o=10+n()*90;e.beginPath(),e.moveTo(r,i),e.lineTo(r+Math.cos(a)*o,i+Math.sin(a)*o),e.stroke()}for(let r=0;r<9;r++)e.strokeStyle=`rgba(210,235,245,${.06+n()*.1})`,e.lineWidth=3+n()*3,e.beginPath(),e.arc(120+n()*(t-240),120+n()*(t-240),36,n()*6,n()*6+4.6),e.stroke()}),n=new f4({color:`#1c5c94`,roughness:.38}),r=(t,r=n)=>{let i=new K(t,r);return i.castShadow=i.receiveShadow=!0,e.add(i),i},i=1.12;r(new _4(i,.03,i,5,.014).translate(0,.5045000000000001,0));let o=new Td,s=i/2-.018;o.moveTo(-.49200000000000005,-.542),o.lineTo(.49200000000000005,-.542),o.quadraticCurveTo(s,-.542,s,-.49200000000000005),o.lineTo(s,.49200000000000005),o.quadraticCurveTo(s,s,.49200000000000005,s),o.lineTo(-.49200000000000005,s),o.quadraticCurveTo(-.542,s,-.542,.49200000000000005),o.lineTo(-.542,-.49200000000000005),o.quadraticCurveTo(-.542,-.542,-.49200000000000005,-.542);let c=new hp(o,8),l=c.attributes.uv,u=c.attributes.position;for(let e=0;e<l.count;e++)l.setXY(e,u.getX(e)/(2*s)+.5,u.getY(e)/(2*s)+.5);r(c.rotateX(-Math.PI/2).translate(0,.5205,0),new f4({map:t,roughness:.34})).castShadow=!1;for(let e of[-1,1]){r(new _4(1.06,.055,.02,3,.008).translate(0,.465,e*(i/2-.035))),r(new _4(.02,.055,1.06,3,.008).translate(e*(i/2-.035),.465,0));for(let t of[-1,1])r(new _4(.055,.48,.055,3,.014).translate(e*(i/2-.075),.24,t*(i/2-.075)))}return x4(e)}function n3(){let e=new W,t=e=>new pp(e.map(e=>new H(...e)),32),n=new K(t([[0,.008],[.0265,.008],[.0345,.083],[0,.083]]),new f4({color:`#b8701c`,transparent:!0,opacity:.86,roughness:.08,emissive:`#6b3500`,emissiveIntensity:.32}));n.castShadow=!0,e.add(n);let r=new K(t([[0,0],[.028,0],[.0385,.11],[.0405,.112],[.0395,.108],[.036,.108],[.0275,.008]]),new f4({color:`#dff2f2`,transparent:!0,opacity:.24,roughness:.04,metalness:.15,side:2,depthWrite:!1}));r.renderOrder=3,e.add(r);let i=new f4({color:`#f3fbff`,transparent:!0,opacity:.72,roughness:.08,emissive:`#9fb7c0`,emissiveIntensity:.12});[[.008,.084,.006,.4],[-.012,.082,-.008,1.1],[.004,.071,-.013,2]].forEach(([t,n,r,a])=>{let o=new K(new _4(.02,.018,.019,3,.004),i);o.position.set(t,n,r),o.rotation.set(a,a*2,a*.6),o.renderOrder=2,e.add(o)});let o=new au(new _p(.0013,6,5),new f4({color:`#fff`,transparent:!0,opacity:.55,roughness:.02}),60),s=a(3),c=new gi;for(let e=0;e<60;e++){let t=s()*6.28,n=.01+s()*.08,r=.0285+n/.11*.0105;c.makeTranslation(Math.cos(t)*r,n,Math.sin(t)*r),o.setMatrixAt(e,c)}return e.add(o),x4(e)}function r3(){let e=e=>S4(512,e?716:160,(t,n,r)=>{t.fillStyle=`#b8973c`,t.fillRect(0,0,n,r);let i=t.createLinearGradient(0,0,0,r);if(i.addColorStop(0,`#0b2a6b`),i.addColorStop(.42,`#3f93cf`),i.addColorStop(.47,`#0f5fa0`),i.addColorStop(1,`#08214f`),t.fillStyle=i,t.fillRect(16,16,n-32,r-32),t.textAlign=`center`,!e){t.fillStyle=`#ffcf3a`,t.font=`700 70px Arial`,t.fillText(`HAI GIÀ`,n/2,r/2+24);return}let a=t.createRadialGradient(150,235,6,150,235,110);a.addColorStop(0,`#fff`),a.addColorStop(.24,`#f4f8ff`),a.addColorStop(.3,`rgba(255,255,255,.4)`),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.fillRect(16,100,n-32,240),t.strokeStyle=`rgba(190,230,255,.28)`,t.lineWidth=3;for(let e=0;e<26;e++){let n=345+e*13,r=40+e*97%330;t.beginPath(),t.moveTo(r,n),t.quadraticCurveTo(r+40,n-6,r+90,n),t.stroke()}t.fillStyle=`#ffb021`,t.font=`700 98px Arial`,t.fillText(`HAI GIÀ`,n/2,128),t.fillStyle=`#9fe0ff`,t.font=`italic 700 34px "Times New Roman"`,t.fillText(`bài tây chơi đêm`,n/2+60,178),t.save(),t.translate(n/2,500),t.transform(1,-.1,-.12,1,0,0),t.font=`700 250px Arial`;for(let e=16;e>0;e--)t.fillStyle=e>13?`#7a4a06`:`#c98508`,t.fillText(`KK`,e*.9,e*1.5);let o=t.createLinearGradient(0,-190,0,10);o.addColorStop(0,`#fff3a0`),o.addColorStop(.5,`#ffc91f`),o.addColorStop(1,`#f0a010`),t.fillStyle=o,t.fillText(`KK`,0,0),t.restore(),t.fillStyle=`#f5d98a`,t.font=`700 27px Arial`,t.fillText(`52 LÁ - KHÔNG BẢO HÀNH ĐỎ ĐEN`,n/2,668)}),t=t=>new f4({map:e(t),roughness:.25}),n=t(!0),r=t(!1),i=new f4({color:`#b8973c`,roughness:.3}),a=new wu(.098,.137,.03),o=new K(a,[i,r,n]);return a.clearGroups(),[0,1,2].forEach(e=>a.addGroup(e*12,12,e)),o.castShadow=o.receiveShadow=!0,o}var i3={1:`#8b8a84`,5:`#7a4fb0`,10:`#c99a1e`,20:`#2467bd`,50:`#d9517f`,100:`#2f9150`,200:`#b8432a`,500:`#0f9db5`},a3,o3,s3={},c3={};function l3(e,t,n=.0016,r=1){if(!a3){let e=[],t=[],n=[[0,.0066],[.0118,.0066],[.0136,.0056],[.0148,.003],[.0162,0]];n.forEach(([t,n],r)=>{for(let i=0;i<=84;i++){let a=i/84*Math.PI*2,o=r<3?0:(r-2)*52e-5*(Math.round(i/84*21*4)%4==0?1:Math.round(i/84*21*4)%4==2?-1:0)*1.3;e.push(Math.cos(a)*(t+o),n,Math.sin(a)*(t+o))}});for(let e=0;e<n.length-1;e++)for(let n=0;n<84;n++){let r=e*85+n,i=r+84+1;t.push(r,r+1,i,i,r+1,i+1)}(a3=new Ts).setAttribute(`position`,new ds(e,3)),a3.setIndex(t),a3.computeVertexNormals()}let i=new W,o=a(r*97+e),s=new au(a3,c3[e]??=new f4({color:i3[e],roughness:.3,metalness:.45,side:2}),t),c=new gi,l=[0,0];for(let e=0;e<t;e++)l=[(o()-.5)*2*n,(o()-.5)*2*n],c.makeRotationY(o()*6).setPosition(l[0],e*.0056,l[1]),s.setMatrixAt(e,c);s.castShadow=s.receiveShadow=!0,i.add(s),s3[e]??=new f4({roughness:.35,map:S4(128,128,t=>{t.fillStyle=i3[e],t.fillRect(0,0,128,128),t.fillStyle=`#fffaf0`,t.beginPath(),t.arc(64,64,56,0,7),t.lineWidth=5,t.strokeStyle=t.fillStyle,t.stroke(),t.font=`700 ${e>99?41:50}px Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`${e}k`,64,68)})});let u=new K(o3??=new Eu(.0117,28).rotateX(-Math.PI/2),s3[e]);return u.position.set(l[0],(t-1)*.0056+.0067,l[1]),u.rotation.y=(o()-.5)*1.2,u.receiveShadow=!0,i.add(u),i}function u3(e=460){let t=Object.keys(i3).map(Number),n=t.map(e=>new G(i3[e])),r=l3(10,1).children[0],i=r.material.clone();i.color.set(`#fff`);let a=new au(r.geometry,i,e),o=S4(128*t.length,128,e=>t.forEach((t,n)=>{l3(t,1),e.drawImage(s3[t].map.image,n*128,0)})),s=o3.clone(),c=new wl(new Float32Array(e),1);s.setAttribute(`oSo`,c);let l=new f4({roughness:.35,map:o});l.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float oSo;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv = vec2((uv.x + oSo) / ${t.length}.0, uv.y);`)},l.customProgramCacheKey=()=>`soChip`;let u=new au(s,l,e),d=new gi,f=new v4(1.38,1.38,1.38),p=new W;return a.setColorAt(0,n[0]),a.castShadow=a.receiveShadow=u.receiveShadow=!0,a.frustumCulled=u.frustumCulled=!1,p.add(a,u),p.dat=(r,i)=>{r.length=Math.min(r.length,e),i.length=Math.min(i.length,e),r.forEach(([e,r,i,o,s],c)=>{a.setMatrixAt(c,d.makeRotationY(s).scale(f).setPosition(r,i,o)),a.setColorAt(c,n[t.indexOf(e)])}),i.forEach(([e,n,r,i,a],o)=>{u.setMatrixAt(o,d.makeRotationY(a).scale(f).setPosition(n,r+.0093,i)),c.setX(o,t.indexOf(e))}),a.count=r.length,u.count=i.length,a.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=c.needsUpdate=!0},p.dat([],[]),p}var d3=(e,t,n)=>new U(e,t,n),f3=(e,t)=>new f4({color:e,roughness:t}),p3=e=>-e*e*5,m3=(e,t,n,r=!1)=>new K(new yp(new dd(e.map(([e,t,n=0])=>d3(e,t,p3(e)+n)),r),r?56:20,t,8,r),n),h3=(e,t,n)=>{let r=new hp(new Td(e.map(([e,t])=>new H(e,t)))),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setZ(e,p3(i.getX(e))+t);return r.computeVertexNormals(),new K(r,n)};function g3(e,t,n){let r=new W,i=n=>t*(.28+.3*(n/e)**2),a=n=>t*(.58-1.5*Math.sqrt(Math.max(0,1-(n/e)**2))),o=Array.from({length:17},(t,n)=>-e+2*e*n/16),s=[...o.map(e=>[e,i(e)]),...o.slice(1,-1).reverse().map(e=>[e,a(e)])];r.add(h3(s,0,f3(`#3a0a10`,.9)));let c=o.filter(t=>Math.abs(t)<e*.86);r.add(h3([...c.map(e=>[e,i(e)]),...[...c].reverse().map(e=>[e,Math.max(a(e),i(e)-t*.42)])],.0016,f3(`#fff6e4`,.25)));let l=new K(new _p(1,18,12),f3(`#e0605f`,.45));return l.scale.set(e*.5,t*.28,.004),l.position.set(0,-t*.6,.0015),r.add(l,m3(s.map(([e,t])=>[e,t,.001]),t*.1,n,!0)),r}function _3(e,t,n){let r=new W,i=n=>-t*.75*(n/e)**2,a=n=>t*.62*Math.sqrt(Math.max(0,1-(n/e)**4)),o=Array.from({length:15},(t,n)=>-e+2*e*n/14),s=f3(`#3a0a10`,.9),c=[...o.map(e=>[e,i(e)+a(e)]),...o.slice(1,-1).reverse().map(e=>[e,i(e)-a(e)])];r.add(h3(c,0,f3(`#fff6e4`,.25))),r.add(m3(o.map(e=>[e*.96,i(e),.0012]),t*.055,s));for(let n=-2;n<=2;n++){let o=n*e*.31,c=a(o)*.9;r.add(m3([[o,i(o)+c,.0012],[o,i(o),.0014],[o,i(o)-c,.0012]],t*.045,s))}return r.add(m3(c.map(([e,t])=>[e,t,.001]),t*.15,n,!0)),r}var v3=(e,t,n)=>new U(e,t,n);async function y3(e){setTimeout(()=>dispatchEvent(new CustomEvent(`nap`,{detail:e})));let t=await(await fetch(`./mau/${u4===`nhe`&&e!==`tay_sep`?`nhe/`:``}${e}.bin`)).arrayBuffer(),n=new Uint8Array(t,0,3);n[0]===31&&n[1]===139&&n[2]===8&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let r=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,r))),a=4+r,o={};for(let e of i){let n=new Ts,r=new Uint16Array(t,a+e.p,e.n*4),i=new Float32Array(e.n*3),s=new Uint8Array(t,a+e.c,e.n*4),c=new Float32Array(e.n*3);for(let t=0;t<e.n;t++)for(let n=0;n<3;n++)i[t*3+n]=e.lo[n]+r[t*4+n]/65535*e.rong,c[t*3+n]=(s[t*4+n]/255)**2;n.setAttribute(`position`,new cs(i,3)),n.setAttribute(`color`,new cs(c,3)),n.setAttribute(`normal`,new nc(new Es(new Int8Array(t,a+e.no,e.n*4),4),3,0,!0)),e.s0!=null&&(n.setAttribute(`sangA`,new cs(new Uint8Array(t,a+e.s0,e.n*4),4,!0)),n.setAttribute(`sangB`,new cs(new Uint8Array(t,a+e.s1,e.n*4),4,!0))),e.u!=null&&n.setAttribute(`uv`,new cs(new Float32Array(t,a+e.u,e.n*2),2)),n.setIndex(new cs(new(e.to?Uint32Array:Uint16Array)(t,a+e.i,e.ni),1)),o[e.ten]={g:n,chat:e.chat}}return o}var b3=`
vec2 oVai(vec3 p, vec3 n) { vec3 a = abs(n); return a.z > a.x && a.z > a.y ? p.xy : (a.x > a.y ? p.zy + 7.3 : p.xz + 3.1); }
vec2 bam(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }`,x3={bong:`{ vec2 u = vVai * 15.0; vec3 v = vec3(0.012, 0.21, 0.24); float wv = min(0.16, length(fwidth(vGoc)) * 9.0 + 0.012);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = floor(u) + vec2(i, j), h = bam(o), d = u - o - 0.28 - 0.44 * h; float r = length(d), a = atan(d.y, d.x) + h.x * 6.28, R = 0.36 + 0.12 * h.y, w = wv;
      float la = R * 1.22 * (0.62 + 0.38 * cos(a * 2.0 + 1.0)); v = mix(v, vec3(0.10, 0.42, 0.12), (1.0 - smoothstep(la - w, la + w, r)) * step(0.3, h.y));
      float b = R * (0.76 + 0.24 * cos(a * 5.0)); vec3 m = h.x < 0.4 ? vec3(0.93, 0.13, 0.22) : h.x < 0.75 ? vec3(1.0, 0.48, 0.55) : vec3(1.0, 0.86, 0.70); v = mix(v, m * (0.72 + 0.5 * r / R), 1.0 - smoothstep(b - w, b + w, r)); v = mix(v, vec3(1.0, 0.62, 0.05), 1.0 - smoothstep(0.24 * R - w, 0.24 * R + w, r)); }
    diffuseColor.rgb *= v; }`,ran:`{ vec2 u = oVai(vGoc, vHuong) * 62.0, w = vec2(min(0.24, length(fwidth(vGoc)) * 38.0)), k = abs(fract(u) - 0.5), s = 1.0 - smoothstep(0.25 - w, 0.25 + w, k); float t = (s.x + s.y) * 0.5; diffuseColor.rgb *= mix(vec3(0.94, 0.92, 0.88), vec3(0.035, 0.035, 0.05), t); }`},S3={value:new G(1,1,1)};function C3(e,{vien:t=.25,mau:n=`#ffb27a`,soc:r=null,truc:i=`y`,van:a=``}){return e.onBeforeCompile=e=>{e.uniforms.uMauVien=S3,e.uniforms.uVien={value:new G(n).multiplyScalar(t)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGoc; varying vec3 vHuong; varying vec2 vVai;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGoc = position; vHuong = normal; vVai = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGoc; varying vec3 vHuong; varying vec2 vVai; uniform vec3 uVien; uniform vec3 uMauVien;
${a?b3:``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${r?`
        float t = ${{y:`atan(abs(vGoc.x), vGoc.z + 0.03) * 5.093`,z:`atan(vGoc.y, vGoc.x) * 2.546`,q:`vVai.x * 38.0`}[i]};
        float w = fwidth(t) * 0.8, k = abs(fract(t) - 0.5), a = 1.0 - smoothstep(0.17 - w, 0.17 + w, k), b = 1.0 - smoothstep(0.03 - w * 0.5, 0.03 + w, abs(k - 0.36));
        diffuseColor.rgb *= mix(mix(vec3(0.80, 0.84, 0.86), vec3(${r.b}), b * 0.8), vec3(${r.a}), a);`:``}${x3[a]??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float f = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0); totalEmissiveRadiance += (uMauVien.r > 0.9 ? uVien * diffuseColor.rgb : uMauVien * (0.25 + 0.75 * diffuseColor.rgb)) * f; }`)},e.customProgramCacheKey=()=>`${r?r.a+i:``}${a}`,e}var w3={da:()=>C3(new f4({vertexColors:!0,roughness:.56}),{vien:1.15,mau:`#ff9a55`}),ni:()=>C3(new f4({vertexColors:!0,roughness:.95}),{vien:1.5,mau:`#ffb866`}),toc:()=>C3(new f4({vertexColors:!0,roughness:.7}),{vien:1.1,mau:`#ffcf8a`}),vai:()=>C3(new f4({vertexColors:!0,roughness:.9}),{vien:.3}),bong:()=>C3(new f4({vertexColors:!0,roughness:.85}),{vien:1,mau:`#ffc070`,van:`bong`}),ran:()=>C3(new f4({vertexColors:!0,roughness:.92}),{vien:.8,mau:`#ffc070`,van:`ran`}),lua:()=>C3(new f4({vertexColors:!0,roughness:.86}),{vien:.55,mau:`#e79ad0`}),son:()=>C3(new f4({vertexColors:!0,roughness:.24}),{vien:.3}),nhua:()=>C3(new f4({vertexColors:!0,roughness:.45}),{vien:.2}),soc:e=>C3(new f4({vertexColors:!0,roughness:.88}),{vien:1.1,mau:`#ffc070`,soc:{a:`0.085, 0.20, 0.40`,b:`0.30, 0.46, 0.62`},truc:e})};function T3(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#f2eadb`,t.fillRect(0,0,512,256);let n=(e,n)=>{t.fillStyle=n,t.beginPath(),t.arc(384,128,e,0,7),t.fill()};n(48,`#2a140a`);let r=t.createLinearGradient(384,84,384,172);r.addColorStop(0,`#2c150a`),r.addColorStop(1,`#a8642c`),n(44,r),n(26,`#0c0504`),t.fillStyle=`#fff`,t.beginPath(),t.arc(369,108,12.5,0,7),t.fill(),t.beginPath(),t.arc(401,149,6,0,7),t.fill();let i=new bu(e);return i.colorSpace=hn,i}var E3;function e6(e,t){E3??=T3();let n=new W,r=new K(new _p(e,32,24).rotateY(Math.PI),new f4({map:E3,roughness:.12}));r.geometry.rotateY(Math.PI/2*0),n.add(r);let i=r=>{let i=new K(new _p(e*1.075,28,14,0,Math.PI*2,0,Math.PI/2),new f4({color:t,roughness:.6,side:2})),a=new K(new vp(e*1.075,e*.034,8,40).rotateX(Math.PI/2),i.material);return i.add(a),r||(i.rotation.x=Math.PI),n.add(i),i},a=i(!0),o=i(!1);return{g:n,cau:r,tren:a,duoi:o,gop(){x4(a,{nham:.6}),x4(o,{nham:.6})}}}var t6=(e,t,n,r=!1)=>{let i=new K(new yp(new dd(e.map(e=>v3(...e)),r),r?48:24,t,10,r),n);return i.castShadow=!0,i};function n6(e,t,n,r){let i=.205,a=.215,o=n.clone().sub(t),s=Math.min(o.length(),.4179);o.normalize();let c=(i*i-a*a+s*s)/(2*s),l=Math.sqrt(Math.max(0,i*i-c*c)),u=r.clone().addScaledVector(o,-r.dot(o)).normalize(),d=t.clone().addScaledVector(o,c).addScaledVector(u,l);e.tren.position.copy(t),e.duoi.position.copy(d);let f=(e,t,n)=>e.quaternion.setFromUnitVectors(v3(0,0,1),n.clone().sub(t).normalize());f(e.tren,t,d),f(e.duoi,d,n)}async function r6(){let e=await y3(`chu_ba`),t=new W,n=new W,r=new W;t.add(n);let i=(t,n,r={})=>{let{g:i,chat:a}=e[t],o=new K(i,w3[a](r.truc??`y`));return o.castShadow=o.receiveShadow=!0,n.add(o),o};[`quan`,`chan`,`dep`].forEach(e=>i(e,t,{truc:e===`quan`?`q`:`y`})),[`nguc`,`balo`,`ao`,`tui`].forEach(e=>i(e,n)),r.scale.setScalar(1.24),r.position.set(0,1.11,.012),r.rotation.order=`YXZ`,n.add(r),[`dau`,`mu`,`vanh`,`toc`,`ria`].forEach(e=>i(e,r));let a=new f4({color:`#15110f`,roughness:.28}),o=[],s=[];for(let e of[-1,1]){let t=e6(.044,`#e2a478`);t.g.position.set(e*.063,.012,.1165),r.add(t.g),o.push(t);let n=i(`may`,r);n.scale.x=e,s.push(n);let c=Array.from({length:20},(t,n)=>{let r=n/20*Math.PI*2,i=2.2,a=Math.cos(r),o=Math.sin(r),s=(Math.abs(a)**i+Math.abs(o)**i)**(-1/i),c=a*s*.056,l=o*s*.052;return[e*(.066+c),-.004+l,.196-(.066+c)**2*2.1+l*.1]});r.add(t6(c,.0046,a,!0));let l=new K(new hp(new Td(c.map(e=>new H(e[0],e[1])))),new f4({color:`#cfe4ff`,transparent:!0,opacity:.13,roughness:.05,metalness:.4,side:2,depthWrite:!1}));l.geometry.attributes.position.array.forEach((e,t,n)=>{t%3==2&&(n[t]=.196-n[t-2]**2*2.1+(n[t-1]+.004)*.1)}),r.add(l),r.add(t6([[e*.121,.006,.165],[e*.164,.014,.09],[e*.184,.026,.01],[e*.186,.012,-.025]],.0042,a))}r.add(t6([[-.012,.002,.196],[0,.008,.2],[.012,.002,.196]],.0048,a));let c=new W,l=(e,t,n,r,i)=>{let a=new K(new ed(e,t,n,14),new f4({color:i,roughness:.35}));a.position.y=r,a.castShadow=!0,c.add(a)};l(.0068,.0068,.13,0,`#1f5fb4`),l(.0074,.0074,.042,-.05,`#123a77`),l(.0068,.002,.016,.073,`#e8e3d6`),c.position.set(.181,.036,.018),c.rotation.set(1.5,0,-.16),r.add(c);let u=new f4({color:`#4a1a14`,roughness:.6}),d=new f4({color:`#a4503f`,roughness:.5}),f=new f4({color:`#efe3c4`,roughness:.3}),p={};p.thuong=t6([[-.034,-.121,.136],[-.015,-.134,.133],[.015,-.134,.133],[.034,-.121,.136]],.0038,u),p.gian=new W,p.gian.add(t6([[-.022,-.131,.134],[.004,-.136,.132],[.03,-.13,.133],[.056,-.112,.13]],.0042,u)),p.bat=new W;{let e=new K(new _p(1,28,20),new f4({color:`#2a0906`,roughness:.9}));e.scale.set(.029,.026,.012),e.position.set(0,-.139,.1445);let t=new K(new vp(.0285,.0056,12,40),d);t.scale.set(1,.92,1),t.position.set(0,-.139,.148);let n=new K(new Tu(.0062,.026,6,14).rotateZ(Math.PI/2),f);n.position.set(0,-.1225,.151);let r=new K(new _p(.013,18,12),new f4({color:`#b5483f`,roughness:.4}));r.scale.set(1.25,.6,.6),r.position.set(0,-.154,.1515),p.bat.add(e,t,n,r),p.bat.position.set(0,0,-.018)}p.cuoi=g3(.052,.042,d),p.cuoi.position.set(0,-.142,.137),p.nhan=_3(.04,.02,d),p.nhan.position.set(0,-.139,.137),Object.values(p).forEach(e=>r.add(e));let m=new W,h=new f4({color:`#4fc3ff`,roughness:.03,transparent:!0,opacity:.92,emissive:`#1c6fb0`,emissiveIntensity:.4});for(let[e,t,n,r]of[[.137,.036,.106,.0125],[.156,-.04,.078,.01],[-.139,.03,.105,.0115]]){let i=new K(new pp([[0,1.9],[.3,1.1],[.72,.35],[.95,-.3],[.7,-.85],[0,-1.05]].map(([e,t])=>new H(e*r,t*r)),16),h);i.position.set(e,t,n),m.add(i)}r.add(m);let g=[-1,1].map(t=>{let r={s:t,tren:new W,duoi:new W,ban:new W};i(`tayAo`,r.tren,{truc:`z`}),e.ongTay&&i(`ongTay`,r.tren),i(`cangTay`,r.duoi).scale.x=-t,r.the={};for(let e of[`nghi`,`cam`,`chi`,`kep`]){let n=i(`tay_${e}`,r.ban);n.scale.setScalar(1.3),n.scale.x*=-t,r.the[e]=n}return n.add(r.tren,r.duoi,r.ban),r}),_=(e,{co:t,xoay:n=[0,0,0],the:r=`nghi`,khuyu:i})=>{let a=g[e];n6(a,v3(a.s*.165,.79,-.035),v3(...t),v3(...i??[a.s*.75,-.7,-.35])),a.ban.position.set(...t),a.ban.rotation.set(n[0],n[1],n[2],`YXZ`);for(let e in a.the)a.the[e].visible=e===r},v={thuong:{mi:[-.62,.85],nhin:[0,.02],may:[[0,0],[0,0]],mieng:`thuong`,dau:[.03,0,0],ho:0},gian:{mi:[-.2,.42],nhin:[.62,.06],may:[[-.013,.2],[.001,-.24]],mieng:`gian`,dau:[.1,-.2,-.06],ho:1},bat:{mi:[-1.15,1.1],nhin:[0,0],may:[[.008,-.3],[.008,-.3]],mieng:`bat`,dau:[-.09,0,.05],ho:3},nhan:{mi:[-.12,.38],nhin:[0,.1],may:[[-.014,.36],[-.014,.36]],mieng:`nhan`,dau:[0,0,-.1],ho:2},cuoi:{mi:[-.5,-.3],nhin:[0,0],may:[[.016,-.2],[.016,-.2]],mieng:`cuoi`,dau:[-.14,0,.05],ho:0}},y=e=>{let t=v[e]??v.thuong;o.forEach(e=>{e.tren.rotation.x=t.mi[0],e.duoi.rotation.x=Math.PI+t.mi[1],e.cau.rotation.set(t.nhin[1],t.nhin[0],0)}),s.forEach((e,n)=>{let r=n?1:-1;e.position.set(r*.066,.078+t.may[n][0],.142),e.rotation.set(-.1,r*.38,r*t.may[n][1])});for(let e in p)p[e].visible=e===t.mieng;m.children.forEach((e,n)=>{e.visible=n<t.ho}),r.rotation.set(...t.dau)},b={goc:t,tren:n,dau:r,tay:g,veMat:y,dat:_,K:e,mats:o,mCuoi:p.cuoi},x=e=>{e===`bat`?(b.dat(0,{co:[-.2,.86,.3],xoay:[-1.35,.25,.1],the:`nghi`,khuyu:[-.6,-.9,-.1]}),b.dat(1,{co:[.2,.86,.3],xoay:[-1.35,-.25,-.1],the:`nghi`,khuyu:[.6,-.9,-.1]}),n.rotation.x=-.06):e===`nhan`?(b.dat(1,{co:[.12,.6,.31],xoay:[-.98,-.12,.1],the:`kep`}),b.dat(0,{co:[-.225,1.17,.07],xoay:[-.9,1.35,.2],the:`cam`,khuyu:[-1,.1,.2]}),n.rotation.x=.1):e===`gian`?(b.dat(1,{co:[.12,.6,.31],xoay:[-.98,-.12,.1],the:`kep`}),b.dat(0,{co:[-.29,.5,.2],xoay:[.75,-.15,.3],the:`cam`,khuyu:[-1,-.2,-.5]}),n.rotation.x=.07):(b.dat(1,{co:[.12,.6,.31],xoay:[-.98,-.12,.1],the:`kep`}),b.dat(0,{co:[-.19,.578,.37],xoay:[.12,.35,0],the:`nghi`}),n.rotation.x=.04)};for(let e of[`gian`,`bat`,`nhan`,`cuoi`])x4(p[e],{nham:.45});return o.forEach(e=>e.gop()),x4(r,{giu:[...o.map(e=>e.g),...s,...Object.values(p),m],nham:.32}),y(`thuong`),x(`thuong`),b.dang=x,b}var i6=()=>{let e=new pp([[.036,-.05],[.046,-.044],[.0475,-.05],[.0475,-.088],[.045,-.094],[.047,-.11],[.05,-.16],[.0535,-.23],[.056,-.32],[.062,-.5],[.075,-.95]].map(([e,t])=>new H(e,-t)),40).rotateX(-Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.045*Math.sin(i*62+2.2*Math.sin(Math.atan2(r,n)*2))*(i<-.1);t.setXY(e,n*a,r*a)}e.computeVertexNormals();let n=t.count,r=new Float32Array(n*3).fill(1);e.setAttribute(`color`,new cs(r,3));let i=new K(e,w3.vai());i.material.color.set(`#e9e2d0`),i.material.side=2,i.castShadow=i.receiveShadow=!0;let a=new K(new _p(.0055,12,8),new f4({color:`#2467bd`,roughness:.3}));return a.position.set(.012,.0465,-.07),a.scale.y=.5,i.add(a),i},a6=v3(-.3,-.87,.39).normalize(),o6=async()=>{let e=await y3(`tay_sep`),t=new W,n=new K(e.tay_ta.g,w3.da()),r=i6();return n.material.color.set(`#fff0e2`),n.castShadow=n.receiveShadow=!0,r.position.set(-.066,-.206,.006).addScaledVector(a6,-.026),r.quaternion.setFromUnitVectors(v3(0,0,-1),a6),t.add(n,r),t};async function s6(e){let t=t=>{let n=new K(e[t].g,w3[e[t].chat](`z`));return n.material.color.set(`#fff0e2`),n.castShadow=n.receiveShadow=!0,n},n=new W,r=t(`cangTay`),i=t(`tay_nghi`);return i.scale.setScalar(1.3),r.position.z=-.213,n.add(r,i,i6()),[await o6(),n]}var c6=[-.066,-.206,.006];async function l6(e){u6??=y3(`tay_sep`);let t=new K((await u6).tay_ta.g,w3.da());return t.material.color.set(e),t.castShadow=t.receiveShadow=!0,t}var u6,d6=U,f6=-2.15,p6=2.25,m6=(e,t,n)=>[.055*Math.sin(t*.9+n*.55)*Math.min(1,t),.045*Math.sin(n*.8+e*.7)*Math.min(1,t*.6),0],h6=(e,t,n)=>S4(1024,1024,(r,i)=>{let o=a(e);r.fillStyle=t,r.fillRect(0,0,i,i);for(let e=0;e<90;e++){let e=o()*i,t=o()*i,n=30+o()*170,a=r.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,o()<.5?`rgba(255,240,200,.13)`:`rgba(140,90,40,.09)`),a.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=a,r.fillRect(e-n,t-n,n*2,n*2)}let s=(e,t,n,i)=>{r.fillStyle=i,r.beginPath();let a=Array.from({length:11},(r,i)=>{let a=i/11*6.283,s=n*(.65+o()*.55);return[e+Math.cos(a)*s*1.3,t+Math.sin(a)*s]});a.forEach((e,t)=>{let n=a[(t+1)%11],i=(e[0]+n[0])/2,o=(e[1]+n[1])/2;if(t)r.quadraticCurveTo(e[0],e[1],i,o);else{let t=a[10];r.moveTo((t[0]+e[0])/2,(t[1]+e[1])/2),r.quadraticCurveTo(e[0],e[1],i,o)}}),r.fill()};r.globalAlpha=.72;for(let e=0;e<13;e++){let e=o()*i,t=o()**.45*i,r=16+o()*52,a=o();s(e,t,r+4,`rgba(255,246,218,.4)`);let c=r*.96;s(e,t+2,c,n),a<.3&&s(e+r*.2,t,c*.4,`rgba(165,101,74,.55)`)}r.globalAlpha=1;for(let e=0;e<26;e++){let e=o()*i,t=o()*i*.4,n=60+o()*320,a=r.createLinearGradient(0,t,0,t+n);a.addColorStop(0,`rgba(96,66,36,.2)`),a.addColorStop(1,`rgba(96,66,36,0)`),r.fillStyle=a,r.fillRect(e,t,5+o()*20,n)}r.strokeStyle=`rgba(90,60,35,.4)`;for(let e=0;e<7;e++){let e=o()*i,t=o()*i;r.lineWidth=1.5+o()*1.5,r.beginPath(),r.moveTo(e,t);for(let n=0;n<7;n++)r.lineTo(e+=(o()-.5)*60,t+=14+o()*34);r.stroke()}let c=r.createLinearGradient(0,i*.86,0,i);c.addColorStop(0,`rgba(90,96,60,0)`),c.addColorStop(1,`rgba(82,80,50,.5)`),r.fillStyle=c,r.fillRect(0,0,i,i)}),g6={t:{value:0},m:{value:new G(1,1,1)}},_6=e=>(e.onBeforeCompile=e=>{e.uniforms.uNt=g6.t,e.uniforms.uNm=g6.m,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 sangA; attribute vec3 sangB; varying vec3 vNuong; uniform float uNt; uniform vec3 uNm;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vNuong = mix(sangA * sangA, sangB * sangB, uNt) * 4.0 * uNm;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vNuong;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
irradiance = vNuong * PI;`)},e.customProgramCacheKey=()=>`nuong`,e);async function v6(e){let t=a(47),n=new W;n.rotation.y=-.085,e.add(n);let r=await y3(`hem`);new y4;let i={},o=h6(3,`#edc979`,`#b9a386`),s=h6(8,`#f2d590`,`#bda98b`),c=h6(12,`#a9cdb3`,`#b7ab93`),l=h6(21,`#eeb090`,`#b9a28c`);for(let e of[o,s,c,l])e.wrapS=M;let u=S4(1024,2048,(e,t,n)=>{let r=a(6);for(let t=0;t<8;t++)for(let n=0;n<4;n++){let i=.88+r()*.2;if(e.fillStyle=`rgb(${206*i},${180*i},${142*i})`,e.fillRect(n*256,t*256,256,256),e.strokeStyle=`rgba(255,240,205,.35)`,e.lineWidth=7,e.strokeRect(n*256+7,t*256+7,242,242),e.strokeStyle=`rgba(92,66,42,.85)`,e.lineWidth=8,e.beginPath(),e.roundRect(n*256+1,t*256+1,254,254,18),e.stroke(),r()<.4){let i=n*256+r()*256,a=t*256+6;e.strokeStyle=`rgba(92,66,42,.6)`,e.lineWidth=2.6,e.beginPath(),e.moveTo(i,a);for(let t=0;t<6;t++)e.lineTo(i=Math.min(n*256+256-8,Math.max(n*256+8,i+(r()-.5)*80)),a+=20+r()*22);e.stroke()}}for(let i=0;i<90;i++)e.fillStyle=`rgba(${r()<.4?`116,122,70`:`100,70,44`},${r()*.13})`,e.beginPath(),e.ellipse(r()*t,r()*n,10+r()*70,8+r()*50,r()*3,0,7),e.fill()},[1.35,3.4]),d={mo:()=>new im({vertexColors:!0}),la:()=>new im({vertexColors:!0,side:2}),bong:()=>new f4({vertexColors:!0,roughness:.32,metalness:.1}),kem:()=>new im({map:o}),kem2:()=>new im({map:s}),xanh:()=>new im({map:c}),hong:()=>new im({map:l}),nen:()=>new f4({map:u,roughness:.85})};for(let e in r){let{g:t,chat:a}=r[e],o=new K(t,a===`sang`?new rl({vertexColors:!0}):_6(d[a]()));o.receiveShadow=a!==`sang`,o.castShadow=a===`mo`||a===`bong`||a===`la`,o.renderOrder=2,n.add(o),i[e]=o}let f=(e,t,r,i,a,o,s,c=400)=>{let l=new K(new mp(i,a),new f4({map:S4(Math.round(i*c),Math.round(a*c),s),roughness:.4,transparent:!0})),[u,d]=m6(e,t,r);return l.position.set(e+u,t+d,r),l.rotation.y=o*Math.PI/2,l.receiveShadow=!0,n.add(l),l},p=(e,t,n,r,i)=>{e.fillStyle=r,e.beginPath(),e.roundRect(4,4,t-8,n-8,n*.17),e.fill(),e.strokeStyle=i,e.lineWidth=n*.045,e.beginPath(),e.roundRect(n*.09,n*.09,t-n*.18,n-n*.18,n*.12),e.stroke()};f(2.2,1.98,-3.2,.5,.33,-1,(e,t,n)=>{p(e,t,n,`#2360ad`,`#fff`),e.fillStyle=`#fff`,e.textAlign=`center`,e.font=`700 ${n*.46}px Arial`,e.fillText(`12/7B`,t/2,n*.66)},800),f(2.2,1.42,-1.5,.56,.38,-1,(e,t,n)=>{p(e,t,n,`#fff3d2`,`#d24a30`),e.textAlign=`center`,e.fillStyle=`#d24a30`,e.font=`700 ${n*.24}px Arial`,e.fillText(`HẺM CÓ`,t/2,n*.38),e.fillText(`CHÓ HIỀN`,t/2,n*.63),e.fillStyle=`#5b4a36`,e.font=`700 ${n*.13}px Arial`,e.fillText(`(chủ dữ hơn)`,t/2,n*.83)},700);{let e=new K(new mp(.84,.42),new f4({map:S4(840,420,(e,t,n)=>{p(e,t,n,`#d9583a`,`#ffe9b0`),e.textAlign=`center`,e.fillStyle=`#fff6da`,e.font=`700 122px Arial`,e.fillText(`HỚT TÓC`,t/2,178),e.fillStyle=`#ffe08a`,e.font=`italic 700 74px "Times New Roman"`,e.fillText(`đẹp trai từ từ`,t/2,300)}),roughness:.5}));e.position.set(-1.5699999999999998,2.02,-4.018),n.add(e)}let m=new y4,h=T4(m,m,n,-1.43,-8.35,1.12),g=new d6(f6,2.35,-1.9),_=new d6(p6,2.3,-2.3),v=[],y=[];for(let e=1;e<10;e++){let t=e/10,r=new d6().lerpVectors(g,_,t);r.y-=.8*t*(1-t)+.05;let i=[`#ffc468`,`#ff8a5a`,`#ffe08a`,`#8fdcb0`][e%4],a=new K(new _p(.036,14,10),new rl({color:i}));a.position.copy(r),n.add(a),y.push([a,new G(i)]),v.push([w4(n,r.x,r.y,r.z,.26,i,1),.55])}let b=[i.sang.material],x=new K(new _p(60,24,16),new tm({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new G},b:{value:new G}},vertexShader:`varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 v; uniform vec3 a, b; void main(){ gl_FragColor = vec4(mix(a, b, smoothstep(0.0, 0.55, v.y)), 1.0);
#include <colorspace_fragment>
}`}));x.renderOrder=3,n.add(x);let S=[[w4(n,.9,5.1,-18,12,`#ffc46e`,1),.8],[w4(n,.8,4.6,-17,4.6,`#ffefc4`,1.3),.9],[w4(n,.4,2.6,-12,6,`#ffdc9c`,1),.4]],C=S4(64,256,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`rgba(255,255,255,.9)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,256),e.globalCompositeOperation=`destination-in`;let n=e.createLinearGradient(0,0,64,0);n.addColorStop(0,`rgba(0,0,0,0)`),n.addColorStop(.5,`#000`),n.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=n,e.fillRect(0,0,64,256)});for(let[e,t,r,i]of[[-.9,-5.2,1.1,.15],[.5,-7.4,1.5,.17],[-.2,-10.5,2,.2],[1.2,-4,.7,.1]]){let a=new K(new mp(r,6.2),new rl({map:C,color:`#ffcf86`,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2}));a.position.set(e,2.3,t),a.rotation.z=.5,n.add(a),S.push([a,i])}let w=new _u(new Ts().setAttribute(`position`,new ds(Array.from({length:480},(e,n)=>[(t()-.5)*4,.3+t()*2.4,-1.8-t()*8][n%3]),3)),new fu({color:`#ffe3ae`,size:.02,transparent:!0,opacity:.6,blending:2,depthWrite:!1}));n.add(w);let T=new bh(`#ffb866`,4);T.position.set(-4.6,4.7,-9),T.target.position.set(.1,.3,-.9),T.castShadow=!0,T.shadow.mapSize.setScalar(u4===`nhe`?1024:2048),Object.assign(T.shadow.camera,{left:-4.6,right:4.6,top:4.2,bottom:-3.4,near:.5,far:20}),T.shadow.bias=-6e-4,T.shadow.normalBias=.012,T.shadow.radius=4,n.add(T,T.target);let E=new th(`#ffe6bd`,`#c98a55`,1.5);n.add(E);let D=new _h(`#cfe6ff`,3,5,1.7);D.position.copy(h),u4!==`nhe`&&n.add(D);let O=new _h(`#ffa850`,10,7,1.7);O.position.set(.8,2.5,-4.6),u4!==`nhe`&&n.add(O);let k=w4(n,h.x,h.y,h.z,1,`#cfe8ff`,1);v.push([k,.4]),e.fog=new Ea(`#f0c07a`,.03);let A=(e,t,n)=>new G(e).lerp(new G(t),n),j=t=>{g6.t.value=t,g6.m.value.setRGB(1,1,1),b.forEach(e=>e.color.set(`#ffffff`)),T.color.copy(A(`#ffbe70`,`#7f95e6`,t)),T.intensity=4.6*(1-t)+.5*t,E.color.copy(A(`#ffe6c4`,`#6f7fc4`,t)),E.groundColor.copy(A(`#d99a62`,`#5a3a34`,t)),E.intensity=1.25*(1-t)+.85*t,D.intensity=6*t,O.intensity=9*t,e.fog.color.copy(A(`#f3c581`,`#2b2547`,t)),e.fog.density=.034-.006*t,x.material.uniforms.a.value.copy(A(`#ffe0a0`,`#4a3a66`,t)),x.material.uniforms.b.value.copy(A(`#f6b56a`,`#161a3c`,t));for(let[e,n]of S)e.material.opacity=n*Math.max(0,1-1.4*t),e.visible=t<.7;for(let[e,n]of v)e.material.opacity=n*t;for(let[e,n]of y)e.material.color.copy(n).multiplyScalar(.7+2.6*t);w.material.opacity=.6*(1-t)};return j(0),{goc:n,luoi:i,datGio:j,cupDien:()=>{j(1),g6.m.value.set(`#4a62b8`).multiplyScalar(.42),b.forEach(e=>e.color.set(`#2a3058`)),D.intensity=O.intensity=0;for(let[e]of v)e.material.opacity=0;for(let[e]of y)e.material.color.set(`#20233a`);T.color.set(`#8fa8ff`),T.intensity=1,E.color.set(`#5a70c8`),E.groundColor.set(`#1a1c38`),E.intensity=.34,e.fog.color.set(`#141a3a`)},bui:w}}var y6=(e=0,t=0,n=0)=>new U(e,t,n),b6=(e,t,n)=>Math.min(n,Math.max(t,e)),x6=1/120;function S6(e,t){let n=e.geometry,r=n.attributes.position,i=new Float32Array(r.count*2),a={uLac:{value:y6()},uXoan:{value:0}},o=y6();for(let e=0;e<r.count;e++){let[n,a]=t(o.fromBufferAttribute(r,e),e);i[e*2]=n,i[e*2+1]=a}n.setAttribute(`aLac`,new cs(i,2));let s=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aLac; uniform vec3 uLac; uniform float uXoan;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ float gx = uXoan * aLac.y, cx = cos(gx), sx = sin(gx); transformed.xz = vec2(cx * transformed.x + sx * transformed.z, cx * transformed.z - sx * transformed.x); vec3 dl = uLac * aLac.x; transformed += dl; transformed.y += dot(dl, dl) * 1.4; }`)},c=e.material,l=c.onBeforeCompile,u=c.customProgramCacheKey();c.onBeforeCompile=(e,t)=>{l?.call(c,e,t),s(e)},c.customProgramCacheKey=()=>`${u}|lac`;let d=new am({depthPacking:mn});return d.onBeforeCompile=s,d.customProgramCacheKey=()=>`bong|lac`,e.customDepthMaterial=d,a}function C6(e,t,n,{nhip:r,tat:i,nang:a,xa:o}){let s=y6(),c=y6(),l=y6(),u=y6(),d=y6(),f=new br,p=new Ei(0,0,0,`YXZ`),m=new gi,h=y6(),g=!1;return(_,v=0)=>{e.updateWorldMatrix(!0,!1),l.copy(n).applyMatrix4(e.matrixWorld),u.copy(t).applyMatrix4(e.matrixWorld),e.getWorldQuaternion(f),p.setFromQuaternion(f),p.x=p.z=0,d.copy(n).sub(t).multiplyScalar(e.scale.x).applyEuler(p).add(u),l.lerp(d,a),l.x+=v,(!g||s.distanceToSquared(l)>.25)&&(s.copy(l),c.set(0,0,0),g=!0);for(let e=Math.min(_,.1);e>1e-5;e-=x6){let t=Math.min(e,x6);c.addScaledVector(d.copy(l).sub(s),r*r*t).multiplyScalar(Math.exp(-2*i*r*t)),s.addScaledVector(c,t)}h.copy(s).applyMatrix4(m.copy(e.matrixWorld).invert()).sub(n);let y=h.length();return y>o&&h.multiplyScalar((o+(1-Math.exp(-(y-o)/o))*o*.35)/y),h}}var w6=(e,t)=>{let n=0,r=0;return(i,a)=>{for(let o=Math.min(a,.1);o>1e-5;o-=x6){let a=Math.min(o,x6);r=(r+(i-n)*e*e*a)*Math.exp(-2*t*e*a),n+=r*a}return n}};function T6(e){let t=e.index.array,n=e.attributes.position,r=Int32Array.from({length:n.count},(e,t)=>t),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e};for(let e=0;e<t.length;e+=3){let n=i(t[e]);r[i(t[e+1])]=n,r[i(t[e+2])]=n}let a=new Map;for(let e=0;e<n.count;e++){let t=i(e),r=a.get(t);r||a.set(t,r=new go),r.expandByPoint(y6().fromBufferAttribute(n,e))}return e=>a.get(i(e))}var E6=[[.075,.175,-.1],[.13,.218,-.12],[.196,.185,-.108],[.232,.085,-.08],[.232,-.04,-.052],[.206,-.145,-.03],[.222,-.225,-.008]].map(e=>y6(...e));function eb(e,t){let n=[0];for(let e=1;e<E6.length;e++)n.push(n[e-1]+E6[e].distanceTo(E6[e-1]));let r=n.at(-1),i=T6(t.geometry),a=new yg,o=y6(),s=S6(t,(e,t)=>{let s=i(t);if(s.max.x>.2){let t=9,i=0;for(let r=1;r<E6.length;r++){a.set(E6[r-1],E6[r]);let s=a.closestPointToPointParameter(e,!0),c=a.at(s,o).distanceTo(e);c<t&&(t=c,i=n[r-1]+s*(n[r]-n[r-1]))}return[b6((i/r-.18)/.82,0,1)**1.5,0]}return[s.min.y<-.12?.25*b6((s.max.y-.06-e.y)/Math.max(.1,s.max.y-.06-s.min.y),0,1)**2:0,0]}),c=C6(e,E6[1],E6.at(-1),{nhip:8.5,tat:.2,nang:.45,xa:.1});return(e,t)=>{let n=c(e,Math.sin(t*1.3)*.004);s.uLac.value.set(Math.max(-.035,n.x),b6(n.y,-.03,.03),n.z)}}function tb(e,t,n){let r=yr.smoothstep,i=S6(n,e=>[e.z>0?b6((.8-e.y)/.2,0,1)**1.4:0,r(e.y,.76,.88)]),a=w6(7,.45),o=w6(7.5,.16),s=w6(6.5,.2);return(n,r)=>{let c=b6(t.rotation.y,-.9,.9),l=a(c*.42,n);i.uXoan.value=l,i.uLac.value.set(b6(o(c*.12-e.rotation.z*.3,n)+Math.sin(r*1.1)*.002,-.08,.08),0,Math.max(0,s(Math.max(0,t.rotation.x)*.05,n)))}}function nb(e,t,n){let r=t.position.clone(),i=.065,a=C6(e,r,r.clone().setY(r.y-i),{nhip:13,tat:.1,nang:.9,xa:.05}),o=t.rotation.y;return(e,r)=>{let s=a(e,Math.sin(r*3.4+n)*.0015),c=n*Math.max(-.008,n*s.x),l=i-Math.min(s.y,i*.6);t.rotation.set(Math.atan2(-s.z,l),o,Math.atan2(c,l))}}var rb=(e,t,n)=>new U(e,t,n),ib=(e,t=.4,n={})=>new f4({color:e,roughness:t,...n}),ab=(e,t)=>{let n=new K(e,t);return n.castShadow=!0,n};function ob(e,t,n,r=.6){let i=new W,a=ab(new _p(1,28,20),ib(`#3a0a10`,.9));a.scale.set(e,t,.012),a.castShadow=!1,i.add(a);let o=ab(new vp(1,.17,12,44),n);o.scale.set(e,t,.03),o.position.z=.004,i.add(o);let s=ab(new Tu(t*.24,e*1.1*r,6,14).rotateZ(Math.PI/2),ib(`#fff6e4`,.25));s.scale.z=.5,s.position.set(0,t*.6,.008),i.add(s);let c=ab(new _p(1,18,12),ib(`#e0605f`,.45));return c.scale.set(e*.62,t*.4,.008),c.position.set(0,-t*.5,.008),i.add(c),i}function sb(e){let t=new W,n=ib(`#4fc3ff`,.03,{transparent:!0,opacity:.92,emissive:`#1c6fb0`,emissiveIntensity:.4});for(let[r,i,a,o]of e){let e=ab(new pp([[0,1.9],[.3,1.1],[.72,.35],[.95,-.3],[.7,-.85],[0,-1.05]].map(([e,t])=>new H(e*o,t*o)),16),n);e.position.set(r,i,a),t.add(e)}return t}function cb(){let e=new W,t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#e2b765`,n.fillRect(0,0,512,512);for(let e=0;e<32;e++)for(let t=0;t<32;t++)n.fillStyle=(e+t)%2?`#f3d58f`:`#cf9a48`,n.fillRect(e*16+1,t*16+1,14,14);n.strokeStyle=`#d63a3a`,n.lineWidth=16,n.beginPath(),n.arc(256,256,150,0,7),n.stroke(),n.fillStyle=`#d63a3a`,n.font=`900 170px "Times New Roman"`,n.textAlign=`center`,n.fillText(`8`,256,316);let r=new bu(t);r.colorSpace=hn;let i=new Td;i.moveTo(-.022,0),i.bezierCurveTo(-.15,.02,-.135,.2,0,.205),i.bezierCurveTo(.135,.2,.15,.02,.022,0),i.closePath();let a=new up(i,{depth:.003,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:24}),o=a.attributes.position,s=a.attributes.uv;for(let e=0;e<o.count;e++)s.setXY(e,o.getX(e)/.24+.5,o.getY(e)/.21);let c=ab(a,ib(`#ffffff`,.85,{map:r}));return c.position.set(0,.075,-.0015),e.add(c,ab(new ed(.0075,.009,.17,12).translate(0,.045,0),ib(`#8a5426`,.6))),e.add(t6([[-.02,.076,0],[-.115,.125,0],[-.1,.24,0],[0,.281,0],[.1,.24,0],[.115,.125,0],[.02,.076,0]],.0045,ib(`#b8443a`,.7))),e}var lb=ib(`#d21f3c`,.22),ub=ib(`#e2566e`,.28),db=ib(`#ffc93d`,.2,{metalness:.75}),fb=ib(`#3fae7e`,.15),pb=ib(`#1c1015`,.5),mb={ba_tam:{da:`#ffeedd`,dep:`#ff7fa8`,vai:[.2,.775,-.03],tayK:1.32,dauK:1.24,dauY:1.105,than:[`nguc`,`ao`,`nut`],tayPhan:[[`tayAo`,`bapTay`],[`cangTay`]],dauPhan:[`dau`,`toc`,`lo`],miDuoi:`#eeb48c`,mat:[.063,.014,.1125,.045,`#35b5b0`],mayO:[.066,.074,.137],ve(e){let t=new W;t.add(t6([[-.05,-.083,.146],[-.026,-.1,.143],[0,-.106,.142],[.026,-.1,.143],[.05,-.083,.146]],.0085,lb),t6([[-.046,-.082,.1525],[-.022,-.0965,.151],[0,-.1,.1505],[.022,-.0965,.151],[.046,-.082,.1525]],.0022,pb));let n=ob(.042,.021,lb,.8);n.position.set(.012,-.099,.139),n.rotation.set(.2,.06,.16);let r=ob(.036,.038,lb);r.position.set(0,-.112,.134),r.rotation.x=.2;let i=ab(new _p(.0052,14,10),pb);i.position.set(.062,-.062,.147),e.add(i,t6([[.063,-.063,.152],[.068,-.072,.158],[.076,-.077,.157]],9e-4,pb));for(let t of[-1,1]){let n=ab(new vp(.03,.0062,12,30),db),r=new W;r.name=`khoen`,r.userData.s=t,r.position.set(t*.197,-.08,.01),n.position.y=-.032,n.rotation.y=t*.7,r.add(n),e.add(r);let i=ab(new _p(.0085,14,10),db);i.position.set(t*.197,-.077,.014),e.add(i)}let a=g3(.06,.047,lb);a.position.set(0,-.103,.1465),a.rotation.x=.2;let o=_3(.045,.02,lb);return o.position.set(0,-.098,.1465),o.rotation.x=.2,{thuong:t,gian:n,bat:r,cuoi:a,nhan:o}},hoi:[[.137,-.012,.118,.0135],[.1,.082,.118,.011],[-.137,-.008,.118,.0125]],VE:{thuong:{mi:[-.55,.75],nhin:[0,.02],may:[[0,0],[0,0]],mieng:`thuong`,dau:[.02,0,.04],ho:0},gian:{mi:[-.62,.55],nhin:[-.75,.05],may:[[.013,-.18],[.02,-.24]],mieng:`gian`,dau:[0,.2,.1],ho:1},bat:{mi:[-1.2,1.12],nhin:[0,0],may:[[.009,-.34],[.009,-.34]],mieng:`bat`,dau:[-.1,0,-.06],ho:3},nhan:{mi:[-.12,.38],nhin:[0,.1],may:[[-.012,.34],[-.012,.34]],mieng:`nhan`,dau:[0,0,.1],ho:2},cuoi:{mi:[-.48,-.28],nhin:[0,0],may:[[.017,-.24],[.017,-.24]],mieng:`cuoi`,dau:[-.12,0,-.05],ho:0}},dang(e,t){e===`bat`?(t.dat(0,{co:[-.22,.88,.27],xoay:[-1.35,.3,.15],the:`nghi`,khuyu:[-.7,-.9,-.1]}),t.dat(1,{co:[.22,.88,.27],xoay:[-1.35,-.3,-.15],the:`nghi`,khuyu:[.7,-.9,-.1]}),t.quat.visible=!1,t.tren.rotation.x=-.05):(t.quat.visible=e!==`nhan`,t.dat(1,{co:[.12,.6,.33],xoay:[-.98,-.12,.1],the:`kep`}),e===`nhan`?(t.dat(0,{co:[-.225,1.17,.07],xoay:[-.9,1.35,.2],the:`cam`,khuyu:[-1,.1,.2]}),t.tren.rotation.x=.09):(e===`gian`?t.dat(0,{co:[-.25,.71,.32],xoay:[-.45,.4,1],the:`cam`,khuyu:[-.8,-.7,.1]}):t.dat(0,{co:[-.27,.65,.31],xoay:[-.35,.35,1.15],the:`cam`,khuyu:[-.9,-.6,-.1]}),t.tren.rotation.x=.03))}},co_tu:{da:`#fff4ea`,dep:`#ffffff`,vai:[.148,.79,-.035],tayK:1.1,dauK:1.24,dauY:1.115,than:[`nguc`,`ao`,`nut`,`khan`],tayPhan:[[`tayAo`],[`cangAo`,`cangTay`]],dauPhan:[`dau`,`toc`,`no`],miDuoi:`#f3bd98`,mat:[.06,.01,.1055,.0432,`#e0a0ac`],mayO:[.063,.074,.13],ve(e){let t=new W;t.add(t6([[-.026,-.093,.13],[-.01,-.0965,.131],[.012,-.093,.131],[.03,-.083,.133]],.0058,ub),t6([[-.026,-.0915,.1345],[-.008,-.095,.1365],[.012,-.0915,.1365],[.031,-.081,.137]],.0016,pb));let n=new W,r=ab(new vp(.0095,.0055,12,26),ub),i=ab(new _p(.009,16,10),ib(`#3a0a10`,.9));i.scale.z=.4,n.add(r,i),n.position.set(-.014,-.096,.131),n.rotation.x=.25;let a=ob(.024,.033,ub);a.position.set(0,-.105,.122),a.rotation.x=.25;for(let t of[-1,1]){let n=ab(new _p(.0095,16,12),ib(`#fff3ee`,.12));n.position.set(t*.168,-.072,.012),e.add(n)}let o=g3(.044,.04,ub);o.position.set(0,-.097,.1325),o.rotation.x=.25;let s=_3(.03,.015,ub);return s.position.set(0,-.094,.1325),s.rotation.x=.25,{thuong:t,gian:n,bat:a,cuoi:o,nhan:s}},mi:!0,hoi:[[.128,-.028,.112,.0125],[0,.05,.15,.0095],[-.128,-.028,.112,.0115]],VE:{thuong:{mi:[-.5,.9],nhin:[0,.02],may:[[-.008,.2],[.014,-.1]],mieng:`thuong`,dau:[.05,0,-.07],ho:0},gian:{mi:[-.75,.85],nhin:[.35,-.5],may:[[.013,-.22],[.013,-.22]],mieng:`gian`,dau:[-.06,-.22,.08],ho:1},bat:{mi:[-1.2,1.12],nhin:[0,0],may:[[.016,-.36],[.016,-.36]],mieng:`bat`,dau:[-.08,0,.05],ho:3},nhan:{mi:[-.1,.42],nhin:[0,.1],may:[[-.016,.36],[-.016,.36]],mieng:`nhan`,dau:[0,0,-.12],ho:2},cuoi:{mi:[-.46,-.26],nhin:[0,0],may:[[.015,-.22],[.015,-.22]],mieng:`cuoi`,dau:[-.1,0,.06],ho:0},ngo:{mi:[-.12,.45],nhin:[0,.02],may:[[-.016,.34],[-.016,.34]],mieng:`bat`,dau:[.1,0,-.08],ho:0}},dang(e,t){t.tren.rotation.x=.04,e===`bat`?(t.dat(0,{co:[-.17,.86,.28],xoay:[-1.35,.25,.1],the:`nghi`,khuyu:[-.6,-.9,-.1]}),t.dat(1,{co:[.17,.86,.28],xoay:[-1.35,-.25,-.1],the:`nghi`,khuyu:[.6,-.9,-.1]}),t.tren.rotation.x=-.06):(t.dat(1,{co:[.12,.6,.31],xoay:[-.98,-.12,.1],the:`kep`}),e===`nhan`?(t.dat(0,{co:[-.225,1.17,.07],xoay:[-.9,1.35,.2],the:`cam`,khuyu:[-1,.1,.2]}),t.tren.rotation.x=.1):e===`ngo`?(t.dat(0,{co:[-.13,.8,.36],xoay:[-.02,.1,.2],the:`chi`,khuyu:[-.9,-.6,-.2]}),t.tren.rotation.x=.12):e===`gian`?t.dat(0,{co:[-.24,.5,.2],xoay:[.75,-.15,.3],the:`cam`,khuyu:[-1,-.2,-.5]}):t.dat(0,{co:[-.18,.572,.36],xoay:[.12,.35,0],the:`nghi`}))}}};async function hb(e,t){let n=mb[e],r=await y3(e),i=new W,a=new W,o=new W;i.add(a);let s=(e,t,n)=>{let r=new K(e.g,w3[e.chat](`y`));return n&&r.material.color.set(n),r.castShadow=r.receiveShadow=!0,t.add(r),r};s(r.quan,i),s(t.chan,i,n.da),s(t.dep,i,n.dep);let c={};n.than.forEach(e=>{c[e]=s(r[e],a)}),o.scale.setScalar(n.dauK),o.position.set(0,n.dauY,.012),o.rotation.order=`YXZ`,a.add(o),n.dauPhan.forEach(e=>{c[e]=s(r[e],o)});let l=[],u=[],[d,f,p,m,h]=n.mat;for(let e of[-1,1]){let t=e6(m,h);t.g.position.set(e*d,f,p),o.add(t.g),l.push(t),t.duoi.material.color.set(n.miDuoi);let i=s(r.may,o);i.scale.x=e,u.push(i);let a=m*1.09;t.tren.add(t6(Array.from({length:13},(e,t)=>{let n=.35+t/12*2.44;return[Math.cos(n)*a,0,Math.sin(n)*a]}),m*(n.mi?.06:.045),pb));let c=n.mi?3:2;for(let n=0;n<c;n++){let r=Math.PI/2-e*(.75+n*.27),i=m*(.42-n*.05),o=[Math.cos(r)*a,0,Math.sin(r)*a];t.tren.add(t6([o,[o[0]+Math.cos(r)*i*.6,i*.12,o[2]+Math.sin(r)*i*.4],[o[0]+Math.cos(r)*i*1.05,i*.62,o[2]+Math.sin(r)*i*.5]],m*.04,pb))}}let g=n.ve(o);r.mieng&&(g.thuong=new W,s(r.mieng,g.thuong)),Object.values(g).forEach(e=>o.add(e));let _=sb(n.hoi);o.add(_);let v=[-1,1].map(i=>{let o={s:i,tren:new W,duoi:new W,ban:new W,the:{}};n.tayPhan[0].forEach(e=>s(r[e],o.tren)),n.tayPhan[1].forEach(e=>{s(r[e],o.duoi).scale.x=-i});for(let e of[`nghi`,`cam`,`chi`,`kep`]){let r=s(t[`tay_${e}`],o.ban,n.da);r.scale.setScalar(n.tayK),r.scale.x*=-i,o.the[e]=r}if(e===`ba_tam`){let e=ab(new vp(.0365,.0068,12,32),i>0?fb:db);e.position.z=.182,o.duoi.add(e)}return a.add(o.tren,o.duoi,o.ban),o}),y={ten:e,goc:i,tren:a,dau:o,tay:v,mats:l,K:r,mCuoi:g.cuoi};y.dat=(e,{co:t,xoay:r=[0,0,0],the:i=`nghi`,khuyu:a})=>{let o=v[e],[s,c,l]=n.vai;n6(o,rb(o.s*s,c,l),rb(...t),rb(...a??[o.s*.75,-.7,-.35])),o.ban.position.set(...t),o.ban.rotation.set(r[0],r[1],r[2],`YXZ`);for(let e in o.the)o.the[e].visible=e===i},e===`ba_tam`&&(y.quat=cb(),y.quat.position.set(.035,-.052,.098),y.quat.rotation.set(.25,0,-1.25),y.quat.scale.setScalar(1.15),v[0].ban.add(y.quat)),y.veMat=e=>{let t=n.VE[e]??n.VE.thuong;y.v=t,l.forEach(e=>{e.tren.rotation.x=t.mi[0],e.duoi.rotation.x=Math.PI+t.mi[1],e.cau.rotation.set(t.nhin[1],t.nhin[0],0)}),u.forEach((e,r)=>{let i=r?1:-1,[a,o,s]=n.mayO;e.position.set(i*a,o+t.may[r][0],s),e.rotation.set(-.1,i*.4,i*t.may[r][1])});for(let e in g)g[e].visible=e===t.mieng;_.children.forEach((e,n)=>{e.visible=n<t.ho}),o.rotation.set(...t.dau)};let b=e===`co_tu`?[eb(o,c.toc),tb(a,o,c.khan)]:o.children.filter(e=>e.name===`khoen`).map(e=>nb(o,e,e.userData.s));y.dungDua=(e,t)=>{for(let n of b)n(e,t)},l.forEach(e=>e.gop());for(let e in g)x4(g[e],{nham:.35});return x4(o,{giu:[...l.map(e=>e.g),...u,...Object.values(g),_,...o.children.filter(e=>e.name===`khoen`)]}),y.quat&&x4(y.quat),y.dang=e=>n.dang(e,y),y.veMat(`thuong`),y.dang(`thuong`),y}var gb=`#17181f`,_b=`#d0222b`,vb=`#f4bb22`,yb=`#2456a6`,bb=`#ffffff`,xb=`#fdeedd`,Sb=(e=4)=>`stroke="${gb}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,J=(e,t=`none`,n=4)=>`<path d="${e}" fill="${t}" ${Sb(n)}/>`,Cb=(e,t,n,r,i=3)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" ${Sb(i)}/>`,wb=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),Tb=e=>`${e}<g transform="translate(500 0) scale(-1 1)">${e}</g>`,Eb=[{a:yb,b:_b,toc:`#ffffff`,luon:gb},{a:_b,b:yb,toc:`#ffffff`,luon:gb},{a:_b,b:yb,toc:vb,luon:gb},{a:yb,b:_b,toc:vb,luon:gb}],e8=(e,t=0)=>`${J(`M209 130H291V184C291 214 272 240 250 242C228 240 209 214 209 184Z`,xb)}
  ${J(`M217 163Q229 155 242 161M258 161Q271 155 283 163`,`none`,e?3:4.5)}
  ${J(`M218 175Q230 166 242 175Q230 182 218 175ZM258 175Q270 166 282 175Q270 182 258 175Z`,bb,2.6)}<circle cx="${231+t}" cy="174" r="4.6" fill="${gb}"/><circle cx="${271+t}" cy="174" r="4.6" fill="${gb}"/>
  ${J(`M219 185Q230 190 240 185M260 185Q270 190 281 185`,`none`,1.6)}${J(`M254 166C254 184 260 192 257 199Q250 205 243 199`,`none`,3)}`,t8=e=>`<path d="M238 ${e}Q244 ${e-5} 250 ${e-1}Q256 ${e-5} 262 ${e}Q250 ${e+9} 238 ${e}Z" fill="${_b}" ${Sb(1.8)}/>`,n8=e=>Tb(`${J(`M210 124C186 140 184 178 188 204C174 200 164 214 170 228C176 242 198 242 204 228C214 214 210 170 212 130Z`,e.toc)}${J(`M203 138C195 160 196 190 199 212M196 146C189 170 191 192 193 206`,`none`,2.4)}${J(`M192 226C184 230 178 222 183 216C190 210 200 220 195 229`,`none`,2.8)}`),r8=e=>`${J(`M209 184C206 226 214 262 232 284Q250 300 268 284C286 262 294 226 291 184C286 204 272 212 250 212C228 212 214 204 209 184Z`,e.toc)}
  ${J(`M217 214C216 240 226 262 238 280M230 224C230 246 238 266 246 284M283 214C284 240 274 262 262 280M270 224C270 246 262 266 254 284M250 236V288`,`none`,2.4)}
  ${J(`M250 205C238 200 222 206 212 220C226 224 242 220 250 212C258 220 274 224 288 220C278 206 262 200 250 205Z`,e.toc,3)}${t8(221)}`,i8=e=>`${J(`M206 112Q250 74 294 112Z`,e.b)}${J(`M194 122L178 64L212 92L228 54L250 86L272 54L288 92L322 64L306 122Q250 108 194 122Z`,vb)}${[[178,62],[228,52],[272,52],[322,62]].map(([e,t])=>Cb(e,t,6.5,_b)).join(``)}
  ${J(`M192 121Q250 106 308 121V139Q250 124 192 139Z`,e.a)}${wb(5,e=>Cb(206+e*22,128.5-Math.sin((e+.35)*.7)*4.5,4.6,e%2?bb:vb,2))}`,a8=e=>Tb(`${J(`M250 112C206 110 192 146 196 184C200 214 184 222 180 246C196 256 214 248 218 232C212 212 208 196 210 172C216 150 236 146 250 134Z`,e.toc)}${J(`M240 124C212 130 202 152 203 182C206 210 196 226 192 246M246 129C220 136 208 156 209 184`,`none`,2.4)}`),o8=e=>`${J(`M200 118Q194 82 222 88Q226 60 250 72Q274 60 278 88Q306 82 300 118Q250 102 200 118Z`,vb)}${J(`M214 108Q212 94 224 98M240 104Q238 84 250 84Q262 84 260 104M286 108Q288 94 276 98`,e.b,3)}${Cb(250,64,7.5,_b)}${Cb(220,84,5,e.a,2.6)}${Cb(280,84,5,e.a,2.6)}
  ${J(`M198 117Q250 101 302 117V130Q250 114 198 130Z`,e.a)}${wb(7,e=>`<circle cx="${208+e*14}" cy="${122.5-Math.sin((e+.5)/7*3.14)*6.5}" r="3.1" fill="${bb}"/>`)}${Cb(250,131,5.5,_b,2.4)}`,s8=e=>Tb(`${J(`M208 124C190 132 184 164 186 196C176 206 180 226 196 226C212 226 216 210 210 196C212 176 212 150 214 130Z`,e.toc)}${J(`M200 136C194 158 195 182 198 200M207 134C202 156 203 180 204 194M190 214C194 220 204 218 204 209`,`none`,2.4)}`),c8=e=>`${J(`M298 104C330 100 352 74 346 48C324 48 296 64 288 92Z`,bb)}${J(`M292 100C312 90 332 70 344 50M306 88L302 74M318 78L316 62M314 94L328 92`,`none`,2.4)}
  ${J(`M190 116C178 84 214 66 250 68C286 66 322 84 310 116Z`,e.b)}${J(`M220 110Q214 88 232 72M250 108V69M280 110Q286 88 268 72`,`none`,2.6)}${J(`M190 114Q250 96 310 114V133Q250 116 190 133Z`,vb)}${wb(6,t=>J(`M${203+t*18} ${117-Math.sin((t+.5)/6*3.14)*9}l9 6-9 6-7-6z`,t%2?e.a:e.b,1.8))}`,l8=(e,t,n)=>{let r=`v${t}${n}`,i=`<defs><pattern id="${r}" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45 250 300)"><rect width="26" height="26" fill="${e.a}"/><path d="M0 0H26M0 0V26" stroke="${vb}" stroke-width="5"/><rect x="10" y="10" width="7" height="7" fill="${bb}"/></pattern><pattern id="${r}s" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(${t===`Q`?0:28} 180 300)"><rect width="17" height="17" fill="${e.b}"/><rect width="6" height="17" fill="${vb}"/><rect x="5" width="1.8" height="17" fill="${gb}"/><rect x="0" width="1.8" height="17" fill="${gb}"/><circle cx="11.8" cy="8.5" r="2.2" fill="${bb}"/></pattern></defs>`,a=Tb(`${J(`M100 350V306C106 282 132 264 170 250C188 280 190 318 186 350Z`,`url(#${r}s)`)}${J(`M170 250C190 280 194 318 190 350H206C210 312 204 272 186 243Z`,vb)}${wb(5,e=>`<circle cx="${187+Math.sin(e*.8)*9+1}" cy="${262+e*20}" r="3.6" fill="${_b}" ${Sb(1.6)}/>`)}`),o=`${J(`M222 252L228 350H272L278 252L250 272Z`,e.b)}${wb(4,e=>J(`M250 ${276+e*20}l11 9-11 9-11-9z`,e%2?bb:vb,2.4))}`,s=``;return t===`K`&&(s=`${J(`M204 234C184 242 172 252 164 262C190 286 226 292 250 292C274 292 310 286 336 262C328 252 316 242 296 234L250 262Z`,bb)}${[[186,258],[204,268],[222,276],[278,276],[296,268],[314,258],[202,250],[298,250]].map(([e,t])=>`<path d="M${e} ${t-6}l3.5 10h-7z" fill="${gb}"/>`).join(``)}`),t===`Q`&&(s=`${J(`M222 226H278L282 262Q250 284 218 262Z`,xb)}${Tb(J(`M218 226C196 232 180 244 172 254C186 260 198 272 206 284C216 270 222 262 226 250Z`,bb))}${Tb(J(`M212 236L190 252M218 242L202 266`,`none`,2.2))}${wb(7,e=>Cb(224+e*8.7,250+Math.sin((e+.5)/7*3.14)*12,4,vb,1.8))}${J(`M250 268l7 9-7 10-7-10z`,_b,2.4)}`),t===`J`&&(s=`${J(`M226 226H274V252L250 266L226 252Z`,xb)}${Tb(J(`M224 230C204 236 188 246 182 254L224 290L250 268Z`,vb))}${Tb(J(`M214 240L236 276M202 246L228 283`,`none`,2.6))}`),i+J(`M100 350V306C108 276 148 254 204 236L250 270L296 236C352 254 392 276 400 306V350Z`,`url(#${r})`)+a+o+s},u8=(e,t)=>`<g transform="translate(${e} ${t})">${J(`M-24 26L-20 48H20L24 26Z`,bb,3.4)}${J(`M-20-14C-22-24-8-28 2-26C16-26 24-16 24-2C26 16 16 28 0 28C-16 28-24 16-22 2C-24-4-24-10-20-14Z`,xb)}${J(`M-21-2H8M-22 9H8M-18 19H6M8-12Q14 6 7 22`,`none`,2.8)}</g>`,d8={kiem:()=>`${J(`M356 246V84L366 58L376 84V246Z`,bb)}${J(`M366 76V240`,`none`,2.2)}${J(`M332 244Q366 232 400 244V258Q366 248 332 258Z`,vb)}`,truong:()=>`${J(`M360 260V112H372V260Z`,vb)}${Cb(366,92,20,_b)}${J(`M347 92H385M366 72V112`,`none`,3)}${J(`M366 72V52M356 60H376`,`none`,6)}${J(`M352 118H380V130H352Z`,f8)}`,riu:()=>`${J(`M360 260V64H372V260Z`,vb)}${J(`M360 76C342 74 330 66 322 58C314 84 314 110 322 134C332 124 344 118 360 116Z`,bb)}${J(`M330 74C326 90 326 104 330 118`,`none`,2.4)}${J(`M372 84L392 96L372 108Z`,bb)}`,bua:()=>`${J(`M360 260V64H372V260Z`,vb)}${J(`M366 48L382 84L366 100L350 84Z`,bb)}${J(`M366 100C346 98 334 110 330 126C346 130 358 124 366 114C374 124 386 130 400 126C396 110 386 98 366 100Z`,_b)}`,la:()=>`${J(`M366 262C362 220 372 180 364 140`,`none`,6)}${J(`M364 142C340 126 342 88 366 62C390 88 390 126 364 142ZM366 196C346 194 336 178 334 162C352 162 364 174 366 196ZM367 214C386 210 396 196 398 180C380 182 368 194 367 214Z`,`#3f8f4d`)}${J(`M365 136V80`,`none`,2.4)}`},f8=yb,p8=(e,t)=>`${J(`M366 262C360 226 372 190 366 150`,`none`,6)}${J(`M366 214C346 212 338 198 336 184C354 184 364 194 366 214ZM367 196C384 194 392 182 394 170C378 170 368 180 367 196Z`,`#3f8f4d`,3)}<g transform="translate(366 118)">${wb(t,n=>`<g transform="rotate(${n*360/t})">${J(`M0-6C-17-14-17-38 0-42C17-38 17-14 0-6Z`,e,3)}</g>`)}${Cb(0,0,11,vb)}</g>`;function m8(e,t){let n=Eb[t],r=e===`K`,i=e===`Q`,a,o;r?(a=[d8.kiem,d8.truong,d8.riu,d8.bua][t](),o=n8(n)+e8(!1)+r8(n)+i8(n)):i?(a=p8([_b,vb,bb,_b][t],[5,6,7,6][t]),o=a8(n)+e8(!0)+t8(216)+`<circle cx="222" cy="200" r="8" fill="${_b}" opacity=".3"/><circle cx="278" cy="200" r="8" fill="${_b}" opacity=".3"/>`+o8(n)):(a=[d8.riu,d8.la,d8.bua,d8.la][t](),o=s8(n)+e8(!1,3)+t8(217)+c8(n));let s=`${l8(n,e,t)}${a}${u8(366,268)}${o}`;return t===1||t===3?`<g transform="translate(500 0) scale(-1 1)">${s}</g>`:s}var h8=e=>`${J(`M100 336H400V364H100Z`,vb)}${wb(10,t=>J(`M${115+t*30} 338l13 12-13 12-13-12z`,t%2?Eb[e].a:Eb[e].b,2.4))}`,g8={giay:`#fdfdfa`,muc:`#15181f`,son:`#cf2027`,hoe:`#e9a823`,cham:`#28518a`,la:`#3f7a4d`,da:`#e2a878`,trang:`#fffaf0`},_8=500,v8=700,y8=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`],b8=[g8.muc,g8.muc,g8.son,g8.son],x8=[`<path d="M0-48C10-28 44-14 44 12C44 34 18 40 6 24C7 36 12 43 20 48H-20C-12 43-7 36-6 24C-18 40-44 34-44 12C-44-14-10-28 0-48Z"/>`,`<path d="M0-48A22 22 0 0 1 19-15A22 22 0 1 1 7 20C8 34 13 42 21 48H-21C-13 42-8 34-7 20A22 22 0 1 1-19-15A22 22 0 0 1 0-48Z"/>`,`<path d="M0-50Q14-22 37 0Q14 22 0 50Q-14 22-37 0Q-14-22 0-50Z"/>`,`<path d="M0 48C-10 24-46 10-46-16C-46-42-12-50 0-24C12-50 46-42 46-16C46 10 10 24 0 48Z"/>`],S8=(e,t,n,r,i=``)=>`<g transform="translate(${t} ${n}) scale(${r}) ${i}" fill="${b8[e]}">${x8[e]}</g>`,C8=e=>`${e}<g transform="rotate(180 ${_8/2} ${v8/2})">${e}</g>`,w8=(e,t,n)=>C8(n?`<text ${e===`10`?`transform="translate(62 140) scale(.56 1)"`:`x="74" y="140"`} font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${{10:140,J:150,Q:120,K:134,A:138}[e]??156}" letter-spacing="${e===`10`?-8:0}" text-anchor="middle" fill="${b8[t]}">${e}</text>${S8(t,74,210,1.08)}`:`<text ${e===`10`?`transform="translate(49 100) scale(.76 1)" letter-spacing="-7"`:`x="54" y="100"`} font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${e===`10`?96:e===`Q`?90:100}" text-anchor="middle" fill="${b8[t]}">${e}</text>${S8(t,54,152,.62)}`),T8=(e,t=g8.giay)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${_8} ${v8}" width="${_8}" height="${v8}"><rect width="${_8}" height="${v8}" fill="${t}"/>${e}</svg>`,E8={2:[[0,-1],[0,1]],3:[[0,-1],[0,0],[0,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]]};E8[5]=[...E8[4],[0,0]],E8[6]=[...E8[4],[-1,0],[1,0]],E8[7]=[...E8[6],[0,-.5]],E8[8]=[...E8[7],[0,.5]],E8[9]=[...[-1,1].flatMap(e=>[-1,-.34,.34,1].map(t=>[e,t])),[0,0]],E8[10]=[...E8[9].slice(0,8),[0,-.67],[0,.67]];var ex=e=>e?S8(e,_8/2,v8/2,1.9):`${S8(0,_8/2,v8/2,3.7)}<g transform="translate(250 356) scale(2.5)" fill="none" stroke="${g8.giay}" stroke-width="1.8">${x8[0].replace(`/>`,` transform="translate(0 -3) scale(.86)"/>`)}</g><g fill="${g8.giay}" transform="translate(250 360)">${Array.from({length:8},(e,t)=>`<path transform="rotate(${t*45})" d="M0-12C-13-26-9-46 0-56C9-46 13-26 0-12Z"/>`).join(``)}<circle r="8"/></g>`;function tx(e,t=!1){let n=e>>2,r=e&3,i=y8[n],a=w8(i,r,t);if(n<=8){let e=n+2,t=e<=3?1.15:e<=6?1:.84;for(let[n,i]of E8[e])a+=S8(r,_8/2+n*82,v8/2+i*222,t,i>0?`rotate(180)`:``);return T8(a)}if(n===12)return T8(a+ex(r));let o=r===1||r===3,s=`<g clip-path="url(#nua)">${m8(i,r)}${S8(r,o?366:134,88,.62)}</g>`;return T8(`<defs><clipPath id="nua"><rect x="100" y="48" width="300" height="302"/></clipPath></defs><rect x="98" y="46" width="304" height="608" fill="${g8.trang}"/>${C8(s)}${h8(r)}<rect x="98" y="46" width="304" height="608" rx="4" fill="none" stroke="#24478f" stroke-width="4.5"/>${a}`)}function nx(){let e=`#1d3a38`,t=`#ffffff`,n=`<rect x="44" y="44" width="412" height="612" fill="${e}"/><rect x="49" y="49" width="402" height="602" fill="none" stroke="${t}" stroke-width="2.5"/>`,r=(n,r)=>{let i=n/r,a=``;for(let n=0;n<r;n++){let r=(n+.5)*i;a+=`<path d="M${r-i/2} 34L${r} 10L${r+i/2} 34Z" fill="${t}"/><path d="M${r-i/2+6} 34L${r} 17L${r+i/2-6} 34Z" fill="${e}"/><path d="M${r-i/2+11} 34L${r} 24L${r+i/2-11} 34Z" fill="${t}"/>`,a+=`<g transform="translate(${r} 51)" fill="${t}"><circle r="3.4"/><ellipse cy="-8" rx="3" ry="5"/><ellipse cy="8" rx="3" ry="5"/><ellipse cx="-8" rx="5" ry="3"/><ellipse cx="8" rx="5" ry="3"/></g><path d="M${r+i/2} 42l4 9-4 9-4-9z" fill="${t}"/>`}return a+`<path d="M0 37H${n}M0 65H${n}" stroke="${t}" stroke-width="2.5"/>`};n+=`<g transform="translate(110 44)">${r(280,8)}</g><g transform="translate(390 656) rotate(180)">${r(280,8)}</g><g transform="translate(44 590) rotate(-90)">${r(480,14)}</g><g transform="translate(456 110) rotate(90)">${r(480,14)}</g>`;for(let[r,i]of[[80,80],[420,80],[80,620],[420,620]])n+=`<g transform="translate(${r} ${i})"><rect x="-26" y="-26" width="52" height="52" fill="${t}"/><rect x="-21" y="-21" width="42" height="42" fill="${e}"/><path d="M0-18L5-5L18 0L5 5L0 18L-5 5L-18 0L-5-5Z" fill="${t}"/><circle r="4" fill="${e}"/></g>`;n+=`<rect x="110" y="110" width="280" height="480" fill="${t}"/>`;let i=``,a=``;for(let e=0;e<14;e++)for(let t=0;t<24;t++){let n=110+(e+.5)*20,r=110+(t+.5)*20;i+=`M${n} ${r-7.4}l2.6 4.8 4.8 2.6-4.8 2.6-2.6 4.8-2.6-4.8-4.8-2.6 4.8-2.6z`}for(let e=0;e<=14;e++)a+=`M${110+e*20} 110v480`;for(let e=0;e<=24;e++)a+=`M110 ${110+e*20}h280`;n+=`<path d="${a}" stroke="${e}" stroke-width="2.6"/><path d="${i}" fill="${e}"/>`;let o=(e,t,n,r=``)=>`<path d="${Array.from({length:16},(n,r)=>{let i=r*Math.PI/8,a=r%2?t:e;return`${r?`L`:`M`}${(Math.sin(i)*a).toFixed(1)} ${(-Math.cos(i)*a).toFixed(1)}`}).join(``)}Z" fill="${n}" ${r}/>`;return n+=`<g transform="translate(250 350)">${o(92,66,e)}${o(84,60,t)}${o(76,54,e)}${o(62,43,`none`,`stroke="${t}" stroke-width="3"`)}${o(46,19,t)}${o(27,12,e)}<circle r="6" fill="${t}"/></g>`,T8(n)}var rx=new Map,ix=7,ax=u4!==`nhe`&&innerHeight*devicePixelRatio>1400?640:384,ox=Math.round(ax*1.4);function sx(e,t){if(rx.has(e))return rx.get(e);let n=new Promise((e,n)=>{let r=new Image;r.onerror=n,r.onload=()=>{let t=document.createElement(`canvas`);t.width=ax,t.height=ox+ix;let n=t.getContext(`2d`);n.fillStyle=`#b9aa8b`,n.fillRect(0,0,ax,ox+ix),n.drawImage(r,0,0,ax,ox);let i=new bu(t);i.colorSpace=hn,i.anisotropy=8,e(i)},r.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(t)});return rx.set(e,n),n}var cx=.082,lx=.115,ux,dx,fx=(e=.004,t=.0013)=>{let n=cx/2,r=lx/2,i=cx*.066,a=[0,30,60,90].map(e=>e*Math.PI/180).map(e=>[-.041+i*(1-Math.cos(e)),r-i*(1-Math.sin(e))]),o=[...a,...[-.6,-.3,0,.3,.6].map(e=>[e*n,r]),...a.map(([e,t])=>[-e,t]).reverse()],s=o.length,c=ix/(ox+ix),l=t=>e*(1-(t/n)**2),u=r=>{let i=[],a=[],u=[],d=[];for(let[s,d]of o){let o=2*e*s/(n*n),f=Math.hypot(o,1);for(let e of[d,-d])i.push(s,e,l(s)+r*t/2),a.push(r*o/f,0,r/f),u.push(.5+r*s/cx,c+(.5+e/lx)*(1-c))}for(let e=0;e<s-1;e++){let t=e*2;r>0?d.push(t,t+1,t+2,t+2,t+1,t+3):d.push(t,t+2,t+1,t+2,t+3,t+1)}return{P:i,N:a,U:u,I:d}},d=u(1),f=u(-1),p=[...o,...o.map(([e,t])=>[e,-t]).reverse()],m=p.length;return p.forEach(([e,n],r)=>{let i=p[(r+m-1)%m],a=p[(r+1)%m],o=-(a[1]-i[1]),s=a[0]-i[0],u=Math.hypot(o,s)||1,f=d.P.length/3,h=l(e);d.P.push(e,n,h+t/2,e,n,h-t/2),d.N.push(o/u,s/u,0,o/u,s/u,0),d.U.push(.5,c*.4,.5,c*.4);let g=r===m-1?f-(m-1)*2:f+2;d.I.push(f,g,f+1,g,g+1,f+1)}),[d,f].map(({P:e,N:t,U:n,I:r})=>{let i=new Ts;return i.setAttribute(`position`,new ds(e,3)),i.setAttribute(`normal`,new ds(t,3)),i.setAttribute(`uv`,new ds(n,2)),i.setIndex(r),i})},px=5e-4,mx=new Map,hx=async(e,t)=>(mx.has(e)||mx.set(e,new f4({map:await sx(e,t()),roughness:.42,shadowSide:2})),mx.get(e));async function gx(e,t=!1,n=!1){ux??=fx(),dx??=fx(0,px);let r=t?`${e}t`:`${e}`,i=new W;i.userData={c:e,ma:r};for(let[a,o]of(await Promise.all([hx(r,()=>tx(e,t)),hx(`lung`,nx)])).entries()){let e=new K((n?dx:ux)[a],o);e.castShadow=!a,e.receiveShadow=!0,i.add(e)}return i}function _x(e,t){return e.children[+!t].visible=!0,e.children[+!!t].visible=!1,e.children[+!t].castShadow=!0,e}function vx(e,t){let{ma:n}=e.userData;if(t&&!mx.has(`${n}d`)){let e=mx.get(n).clone();e.color.set(`#a59c8f`),mx.set(`${n}d`,e)}e.children[0].material=mx.get(t?`${n}d`:n)}async function yx(e,t,n=!1){let r=await gx(0,!1,n),i=new W,a=new va;return r.children.forEach((n,r)=>{let o=new au(n.geometry,n.material,e);for(let n=0;n<e;n++)t(n,a),a.updateMatrix(),o.setMatrixAt(n,a.matrix);o.castShadow=!r,o.receiveShadow=!0,i.add(o)}),i}var bx=(e,t)=>{let n=document.createElement(`canvas`);n.width=192+e*2,n.height=269+e*2;let r=n.getContext(`2d`);r.shadowOffsetX=2e3,r.fillStyle=`#000`,t(r);let i=new bu(n);return i.colorSpace=hn,new rl({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})},xx;function Sx(){xx??=bx(0,e=>{e.shadowColor=`rgba(46,22,8,.42)`,e.shadowBlur=14,e.translate(-1768.8975609756098,164.7048780487805),e.rotate(.26),e.beginPath(),e.roundRect(-96,-134.5,192,269,14),e.fill()});let e=new K(ux[0],xx);return e.position.z=4e-4,e}var Cx=75e-5,wx=new Map,Tx=new G(`#fffaf0`),Ex=new G(`#f4e8d0`),e5=Tx.clone(),t5=new G(`#b3a899`),n5,r5,i5=async(e,t)=>{if(!wx.has(e)){let n=await sx(e,t());wx.has(e)||wx.set(e,new rl({map:n,color:e5,toneMapped:!1,fog:!1}))}return wx.get(e)},a5=e=>e.replace(`</svg>`,`<rect x="3" y="3" width="494" height="694" rx="32" fill="none" stroke="#8d7d68" stroke-width="6"/></svg>`);async function o5(e){dx??=fx(0,px);let t=`${e}v`,n=new W,r=await Promise.all([i5(t,()=>a5(tx(e,!0))),i5(`lungv`,()=>a5(nx()))]);n.userData={c:e,ma:t},r.forEach((e,t)=>{let r=new K(dx[t],e);r.castShadow=!0,r.visible=!t,n.add(r)}),n5??=Object.assign(bx(24,e=>{e.shadowColor=`rgba(38,20,8,.62)`,e.shadowBlur=20,e.beginPath(),e.roundRect(-1976,24,192,269,14),e.fill()}),{polygonOffset:!1,toneMapped:!1,fog:!1}),r5??=new mp(cx*1.25,317/269*lx);let i=new K(r5,n5);return i.position.set(-.0022,-8e-4,-4e-4),i.raycast=()=>{},i.visible=!1,n.add(i),n}var s5;function c5(e,t,n){let{ma:r}=e.userData,[i,,a]=e.children,o=wx.get(r);n&&!wx.has(r+`b`)&&wx.set(r+`b`,Object.assign(o.clone(),{transparent:!0,depthTest:!1,depthWrite:!1})),s5??=Object.assign(n5.clone(),{depthTest:!1}),i.material=n?wx.get(r+`b`):o,a.material=n?s5:n5,i.renderOrder=n?11+t*2:0,a.renderOrder=n?10+t*2:0}var l5=(e,t)=>{e.children[2].visible=t};function u5(e){let{ma:t}=e.userData;if(!wx.has(t+`d`)){let e=wx.get(t).clone();e.color.copy(e5).multiply(t5),wx.set(t+`d`,e)}e.children[0].material=wx.get(t+`d`)}var d5=5,f5=[-.5,.75];function p5(e,{y:t,rong:n=1.1,cao:r=.15,co:i=384,dam:a=.85}){let o=[0,1].map(()=>new pi(i,i,{depthBuffer:!0})),s=n/2,c=new vh(-s,s,s,-s,0,r);c.position.y=t,c.rotation.x=Math.PI/2,c.layers.set(d5),c.updateMatrixWorld();{let e=new gi().set(1,0,-f5[0],0,0,1,-f5[1],0,0,0,1,0,0,0,0,1);c.projectionMatrix.multiply(e),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}let l=new am({side:2,blending:0});l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/,`float g = 1.0 - fragCoordZ; gl_FragColor = vec4(vec3(0.0), g * sqrt(g));`)};let u=new tm({uniforms:{t:{value:null},d:{value:new H}},depthTest:!1,depthWrite:!1,blending:0,vertexShader:`varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D t; uniform vec2 d; varying vec2 v; void main() { float a = texture2D(t, v).a * 0.16; for (int i = 1; i < 5; i++) { float w = i == 1 ? 0.15 : i == 2 ? 0.12 : i == 3 ? 0.09 : 0.06; a += (texture2D(t, v + d * float(i)).a + texture2D(t, v - d * float(i)).a) * w; } gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`}),d=new K(new mp(2,2),u),f=new eo,p=new vh(-1,1,1,-1,0,1);d.frustumCulled=!1,f.add(d);let m=new K(new mp(n,n).rotateX(-Math.PI/2),new rl({map:o[0].texture,color:`#04101f`,transparent:!0,opacity:a,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-1}));m.position.y=t+4e-4,m.renderOrder=1,e.add(m);{let e=m.geometry.attributes.uv;for(let t=0;t<e.count;t++)e.setY(t,1-e.getY(t))}let h=new G(0,0,0),g=new G;return{nen:m,rt:o,them(...e){for(let t of e)t.traverse(e=>e.isMesh&&!(e.material.transparent&&e.material.opacity<.5)&&e.layers.enable(d5))},ve(t){let n=e.background,r=t.shadowMap.autoUpdate,a=t.getClearAlpha(),s=t.toneMapping;t.getClearColor(g),e.background=null,e.overrideMaterial=l,t.shadowMap.autoUpdate=!1,t.toneMapping=0,t.setClearColor(h,0),t.setRenderTarget(o[0]),t.clear(),t.render(e,c),e.overrideMaterial=null;for(let[,e]of[[0,2.4],[1,1.2]])for(let n of[0,1])u.uniforms.t.value=o[n].texture,u.uniforms.d.value.set(n?0:e/i,n?e/i:0),t.setRenderTarget(o[1-n]),t.render(f,p);t.setRenderTarget(null),e.background=n,t.shadowMap.autoUpdate=r,t.toneMapping=s,t.setClearColor(g,a)}}}var m5=[500,200,100,50,20,10,5,1],h5=[50,50,20,20,20,10,10,10,5,5],g5=e=>e.reduce((e,t)=>e+t.m,0),_5=e=>{let t=[];for(let n of m5)for(;e>=n;)t.push(n),e-=n;return t},v5=e=>{let t=h5.reduce((e,t)=>e+t,0);return e>=t*2?[..._5(e-t),...h5]:_5(e)};function y5(e,t){let n=Array(t+1).fill(1/0),r=Array(t+1).fill(null);if(n[0]=0,e.forEach((e,i)=>{for(let a=t;a>=e.m;a--)n[a-e.m]+1<n[a]&&(n[a]=n[a-e.m]+1,r[a]=[i,r[a-e.m]])}),n[t]===1/0)return null;let i=[];for(let n=r[t];n;n=n[1])i.push(e[n[0]]);return i}var b5=class{constructor(e=8){this.dong=Array.from({length:e},()=>[]),this.id=0}#e(e,t=null){return{m:e,id:++this.id,goc:t}}tong(e){return g5(this.dong[e])}#t(e,t){let n=this.dong[e],r=y5(n,t);if(!r){r=[];let i=t;for(let e of[...n].sort((e,t)=>t.m-e.m))e.m<=i&&(r.push(e),i-=e.m);let a=n.filter(e=>!r.includes(e)).sort((e,t)=>e.m-t.m)[0],o=_5(i).map(e=>this.#e(e,a));r.push(...o),this.dong[e]=[...n.filter(e=>e!==a),...o,..._5(a.m-i).map(e=>this.#e(e,a))]}return this.dong[e]=this.dong[e].filter(e=>!r.includes(e)),r}khop(e){let t=e.map((e,t)=>this.tong(t));if(t.reduce((e,t)=>e+t,0)!==e.reduce((e,t)=>e+t,0))return this.dong=e.map(e=>v5(e).map(e=>this.#e(e))),[];let n=e.map((e,n)=>e-t[n]),r=[];for(let e=0;e<n.length;e++)for(let t=0;t<n.length&&n[e]>0;t++)if(n[t]<0){let i=Math.min(n[e],-n[t]),a=this.#t(t,i);this.dong[e].push(...a),n[e]-=i,n[t]+=i,r.push(...a)}return r}gon(e,t=20){for(let t;(t=this.dong[e].filter(e=>e.m===1)).length>=5;)this.dong[e]=[...this.dong[e].filter(e=>!t.slice(0,5).includes(e)),this.#e(5,t[0])];if(this.dong[e].length>t){let t=v5(this.tong(e));t.length<this.dong[e].length&&(this.dong[e]=t.map(e=>this.#e(e)))}}};function x5(e,[t,n],{hang:r=3,cach:i=.049,cao:a=.0077,oRieng:o=!1}={}){let s=m5.map(t=>e.filter(e=>e.m===t)).filter(e=>o||e.length),c=Math.ceil(s.length/r),l=new Map;return s.forEach((e,u)=>{let d=Math.floor(u/r),f=o?r:Math.min(r,s.length-d*r),p=t+(u%r-(f-1)/2)*i,m=n+(d-(c-1)/2)*i*.96;e.forEach((t,n)=>l.set(t,[p+Math.sin(t.id*12.9)*.0018,n*a,m+Math.cos(t.id*7.7)*.0018,n===e.length-1]))}),l}var S5=1024,C5=(e,t=.05,n=.06)=>{for(let r=0;r<S5;r+=4)e.fillStyle=`rgba(255,255,255,${t})`,e.fillRect(r,0,1,S5),e.fillStyle=`rgba(0,0,0,${n})`,e.fillRect(0,r,S5,1)},w5=(e,t)=>{e.fillStyle=t,e.fillRect(0,0,S5,S5)},T5=(e,t,n,r)=>{e.strokeStyle=t,e.lineWidth=r,e.strokeRect(n,n,S5-2*n,S5-2*n)},E5=(e,t,n,r,i,a,o=1,s=.36)=>{e.fillStyle=a;for(let a=0;a<i;a++)e.save(),e.translate(t,n),e.rotate(a*2*Math.PI/i),e.beginPath(),e.ellipse(0,-r*.6*o,r*s,r*.52*o,0,0,7),e.fill(),e.restore()},e7=[{ten:`Khăn rằn miền Tây`,loi:`Khăn rằn quấn bàn, vía xui chạy tán loạn.`,ve(e){w5(e,`#d9d3c4`);for(let t=0;t<16;t++)t%2&&(e.fillStyle=`rgba(34,40,52,.42)`,e.fillRect(t*64,0,64,S5),e.fillRect(0,t*64,S5,64));e.strokeStyle=`rgba(30,34,44,.35)`,e.lineWidth=3;for(let t=0;t<=16;t++)e.beginPath(),e.moveTo(t*64,0),e.lineTo(t*64,S5),e.moveTo(0,t*64),e.lineTo(S5,t*64),e.stroke();C5(e,.08,.08)}},{ten:`Ca rô quán cơm`,loi:`Khăn quán cơm bụi: no bụng trước, no túi sau.`,ve(e){w5(e,`#efe2c8`),e.fillStyle=`rgba(176,42,34,.46)`;for(let t=0;t<16;t+=2)e.fillRect(t*64,0,64,S5),e.fillRect(0,t*64,S5,64);C5(e)}},{ten:`Nỉ xanh sòng lớn`,loi:`Trải nỉ xanh cho sang, thua cũng thấy sang.`,ve(e){w5(e,`#1c6a48`);let t=a(11);for(let n=0;n<26e3;n++)e.fillStyle=t()<.5?`rgba(255,255,255,.045)`:`rgba(0,20,10,.09)`,e.fillRect(t()*S5,t()*S5,2,2);T5(e,`#d6b25a`,120,7),T5(e,`rgba(214,178,90,.6)`,138,2.5),e.save(),e.translate(S5/2,S5/2),e.rotate(Math.PI/4),e.strokeStyle=`rgba(214,178,90,.34)`,e.lineWidth=4,e.strokeRect(-150,-150,300,300),e.strokeRect(-128,-128,256,256),e.restore()}},{ten:`Gấm đỏ hên cả năm`,loi:`Gấm đỏ đồng tiền, ngồi xuống là thấy hên.`,ve(e){w5(e,`#98201d`);for(let t=0;t<=8;t++)for(let n=0;n<=8;n++){let r=t*128+(n%2?64:0),i=n*128,a=Math.max(Math.abs(r-S5/2),Math.abs(i-S5/2))/(S5/2);e.strokeStyle=e.fillStyle=`rgba(240,196,92,${.16+.5*Math.max(0,a-.45)})`,e.lineWidth=6,e.beginPath(),e.arc(r,i,38,0,7),e.stroke(),e.lineWidth=3,e.strokeRect(r-12,i-12,24,24);for(let t=0;t<4;t++)e.beginPath(),e.arc(r+Math.cos(t*1.571)*25,i+Math.sin(t*1.571)*25,4,0,7),e.fill()}T5(e,`#e2b655`,74,9),T5(e,`#e2b655`,94,3),C5(e,.035,.05)}},{ten:`Gạch bông nhà ngoại`,loi:`Mát như nền nhà ngoại, nóng máu cũng nguội.`,ve(e){for(let t=0;t<8;t++)for(let n=0;n<8;n++){let r=t*128,i=n*128,a=r+64,o=i+64;e.fillStyle=`#e4dcc6`,e.fillRect(r,i,128,128),e.fillStyle=`#5f9694`;for(let[t,n]of[[r,i],[r+128,i],[r,i+128],[r+128,i+128]])e.beginPath(),e.moveTo(t,n),e.arc(t,n,44,Math.atan2(o-n,a-t)-Math.PI/4,Math.atan2(o-n,a-t)+Math.PI/4),e.fill();E5(e,a,o,40,8,`#c99348`,.95,.2),e.fillStyle=`#a5503a`,e.beginPath(),e.arc(a,o,9,0,7),e.fill(),e.strokeStyle=`rgba(70,60,44,.28)`,e.lineWidth=2,e.strokeRect(r,i,128,128)}}},{ten:`Ni lông bông cúc`,loi:`Lau một cái là sạch, xui cũng trôi theo.`,ve(e){w5(e,`#e9c25a`);let t=a(23),n=[];for(let r=0;r<900&&n.length<46;r++){let r=t()*S5,i=t()*S5,a=30+t()*26;if(!n.some(([e,t,n])=>Math.hypot(e-r,t-i)<(n+a)*1.12)){n.push([r,i,a]),e.fillStyle=`#6f8d4a`;for(let t of[.6,2.4])e.save(),e.translate(r,i),e.rotate(t+a),e.beginPath(),e.ellipse(0,-a*1.05,a*.2,a*.42,0,0,7),e.fill(),e.restore();E5(e,r,i,a,11,`#fbf4e2`,.95,.2),e.fillStyle=`#c9782a`,e.beginPath(),e.arc(r,i,a*.24,0,7),e.fill()}}}}];function t7(){let e=.055,t=[],n=[],r=[],i=[];for(let n=0;n<4;n++){let[r,i]=[[.5109999999999999,.5109999999999999],[-.5109999999999999,.5109999999999999],[-.5109999999999999,-.5109999999999999],[.5109999999999999,-.5109999999999999]][n],a=n*Math.PI/2;for(let n=0;n<=8;n++){let o=a+n/8*Math.PI/2;t.push([r+Math.cos(o)*e,i+Math.sin(o)*e,Math.cos(o),Math.sin(o)])}let o=t[t.length-1],[s,c]=[[-1,0],[0,-1],[1,0],[0,1]][n];for(let e=1;e<30;e++)t.push([o[0]+s*1.0219999999999998*(e/30),o[1]+c*1.0219999999999998*(e/30),o[2],o[3]])}let a=t.length,o=1.392,s=(e,t,i,a,s)=>{n.push(e,t,i),r.push(.5+a/o,.5-s/o)};s(0,0,0,0,0);let c=[[0,0],[.006,.004],[.009,.02],[.013,.06],[.018,.115]];for(let[e,n]of c)t.forEach(([t,r,i,a],o)=>{let c=Math.sin(o*.62)*.011*(n/.115)+Math.sin(o*.23+1)*.004*(n/.115),l=e+c+(n>.05?.004:0);s(t+i*l,-n*(1+.1*Math.sin(o*.35)),r+a*l,t+i*(e+n),r+a*(e+n))});for(let e=0;e<a;e++){let t=(e+1)%a;i.push(0,1+t,1+e);for(let n=0;n<c.length-1;n++){let r=1+n*a+e,o=1+n*a+t;i.push(r,o,r+a,o,o+a,r+a)}}let l=new Ts;return l.setAttribute(`position`,new ds(n,3)),l.setAttribute(`uv`,new ds(r,2)),l.setIndex(i),l.computeVertexNormals(),l}function n7(e){let t=t7(),n=e3+7e-4,r=[0,1].map(()=>{let n=new K(t,new f4({color:`#ffffff`,roughness:.78,side:2}));return n.receiveShadow=!0,n.castShadow=!1,n.visible=!1,e.add(n),n}),i=new Map,a=-1,o=0,s=e=>(i.has(e)||i.set(e,S4(S5,S5,t=>e7[e].ve(t))),i.get(e));return{get so(){return a},async doi(e,t=null){if(t==null)do t=Math.floor(Math.random()*e7.length);while(t===a);let i=r[o],c=r[o=1-o],l=a<0;return a=t,c.material.map=s(t),c.material.needsUpdate=!0,c.visible=!0,c.position.set(0,n,0),c.scale.set(1,1,1),l||(c.renderOrder=1,i.renderOrder=0,await e(.55,e=>{let t=1-(1-e)**3;c.scale.z=Math.max(.001,t),c.scale.y=1+(1-t)*.2,c.position.set(0,n+2e-4+(1-t)*.004,.57*(1-t))},!1),i.visible=!1,c.position.y=n),e7[t]}}}var r7=(e,t,n)=>new U(e,t,n),i7=(e,t,n)=>Math.min(n,Math.max(t,e)),a7=.43,o7=Math.PI/180,s7=[-.152,-.052,.048],c7=[.02,.012,.004],l7=.1,u7=.572,d7=-.166,f7=.178,p7=e=>e<5?0:e<10?1:2,m7=e=>{let t=p7(e),n=t===2?3:5;return[(e-t*5-(n-1)/2)*l7,s7[t]+lx/2,c7[t]]};function h7({s:e,cam:t}){let n=new W,r=new W;n.add(r),n.visible=!1,e.add(n);let i=Array(13).fill(null),a=null,o=null,s=0,c=0,l=0,u=0,d=1,f=r7(0,0,0),p=!1,m=(()=>{let e=cx/2+.005,t=lx/2+.005,r=.011,i=new Td;i.moveTo(-e+r,-t),i.lineTo(e-r,-t),i.quadraticCurveTo(e,-t,e,-t+r),i.lineTo(e,t-r),i.quadraticCurveTo(e,t,e-r,t),i.lineTo(-e+r,t),i.quadraticCurveTo(-e,t,-e,t-r),i.lineTo(-e,-t+r),i.quadraticCurveTo(-e,-t,-e+r,-t);let a=new K(new hp(i),new rl({color:`#ffc21f`,toneMapped:!1,fog:!1}));return a.visible=!1,n.add(a),a})(),h=new lg,g=new H,_=new oc,v=r7(0,0,0),y=r7(0,0,0),b=(e,n)=>(g.set(e/innerWidth*2-1,1-n/innerHeight*2),h.setFromCamera(g,t),h),x={khay:n,get bat(){return n.visible},get la(){return i.filter(Boolean)},get chon(){return a},get dangKeo(){return!!o?.di},async nap(){if(p)return;p=!0;let e=await y3(`khay`);for(let{g:t,chat:r}of Object.values(e)){let e=new K(t,w3[r]());e.receiveShadow=!0,n.add(e)}},doKho(){let e=innerHeight/innerWidth,r=2*a7*Math.tan((t.userData.fov0??53)*o7/2)/innerHeight,i=Math.max(.92,Math.min(innerHeight/420,innerWidth/912,2.6)),a=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--anTrai`))||0,o=Math.max(a,12*i)+4,s=e>1.2?12*i:e>.72?150*i:256*i;d=Math.min(innerHeight*(e>.72?.5:.6),(innerWidth-o-s)*.344/u7)/.344*r;let c=o+u7/2*d/r,l=e>1.2?innerHeight-(118*i+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--anDuoi`))||0))+d7*d/r:innerHeight-6+d7*d/r;f.set((c-innerWidth/2)*r,(innerHeight/2-l)*r,-.43),n.scale.setScalar(d)},mo(){x.doKho()},hienRa(e){c=+!!e,e&&(n.visible=!0),a=o=null},haXuong(e){u=+!!e},don(){r.clear(),i=Array(13).fill(null),a=o=null,s=c=l=u=0,n.visible=!1},async them(e,t){let n=await o5(e),[a,o,s]=m7(t);n.position.set(a+.12,o+.34,s+.05),n.rotation.z=-.5,l5(n,!0),r.add(n),i[t]=n},get thuTu(){return i.map(e=>e?.userData.c??null)},get chi(){let e=x.thuTu;return[e.slice(0,5),e.slice(5,10),e.slice(10)]},xep(e){let t=new Map(x.la.map(e=>[e.userData.c,e]));i=e.map(e=>t.get(e)),a=null},doi(e,t){let n=i.findIndex(t=>t?.userData.c===e),r=i.findIndex(e=>e?.userData.c===t);n<0||r<0||([i[n],i[r]]=[i[r],i[n]],a=null)},laTai(e,t,r=null){if(!n.visible||c<1||l>.5)return null;let i=b(e,t).intersectObjects(x.la.filter(e=>e.userData.c!==r),!0)[0];return i?i.object.parent.userData.c:null},de(e,t){let n=x.laTai(e,t);return n!=null&&(o={c:n,x:e,y:t,di:!1},!0)},qua(e,t){o&&(!o.di&&Math.hypot(e-o.x,t-o.y)>9&&(o.di=!0,a=null),o.di&&(n.updateMatrixWorld(),y.set(0,0,1).transformDirection(n.matrixWorld),_.setFromNormalAndCoplanarPoint(y,v.set(0,0,.055).applyMatrix4(n.matrixWorld)),b(e,t).ray.intersectPlane(_,v)&&(n.worldToLocal(v),o.p=[i7(v.x,-.3,.3),i7(v.y-.01,-.2,.22)],o.toi=x.laTai(e,t,o.c))))},tha(){let e=o;return o=null,e?e.di?e.toi==null?`thoi`:(x.doi(e.c,e.toi),`doi`):a==null||a===e.c?(a=a===e.c?null:e.c,`chon`):(x.doi(a,e.c),`doi`):``},diem(e){return v.set(u7/2-.012,s7[e]+lx*.62,.02).applyMatrix4(n.matrixWorld).project(t),[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,n.visible&&s>.9&&l<.3]},oDiem(e){let[r,a,o]=m7(e);return v.set(r,a+.012,o).applyMatrix4(n.matrixWorld).project(t),[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,i[e]?.userData.c]},khung(e,{Qn:r}){if(!n.visible)return;let p=1-Math.exp(-e*8);if(s+=(c-s)*p,l+=(u-l)*p,!c&&s<.02){n.visible=!1;return}n.position.copy(f),n.position.y-=(1-s)*.4+l*d*.45,n.position.applyQuaternion(r).add(t.position),n.quaternion.copy(r),n.rotateX(-.09);let h=1-Math.exp(-e*13);i.forEach((t,n)=>{if(!t)return;let r=t.userData.c,i=o?.di&&o.c===r&&o.p,[s,c,l]=m7(n);i?([s,c]=o.p,l=.06):(r===a&&(c+=.02,l+=.026),o?.di&&o.toi===r&&(c+=.008,l+=.014));let u=t.position,d=Math.hypot(s-u.x,c-u.y);u.x+=(s-u.x)*(i?1-Math.exp(-e*30):h),u.y+=(c-u.y)*(i?1-Math.exp(-e*30):h);let f=i?l:l+(d>.004?i7(d*.6,.026,.045)+n*9e-4:0);u.z+=(f-u.z)*(f>u.z?1-Math.exp(-e*40):1-Math.exp(-e*16)),d<5e-4&&Math.abs(l-u.z)<4e-4&&(u.z=l),t.rotation.z+=((i?-.06:0)-t.rotation.z)*h,t.scale.setScalar(i||r===a?1.06:1)});let g=a!=null&&!o?.di&&i.find(e=>e?.userData.c===a);m.visible=!!g,g&&(m.position.copy(g.position),m.position.z-=.0012,m.rotation.z=g.rotation.z,m.scale.copy(g.scale))},vung(){if(!n.visible||l>.5)return[];let e=1e9,r=1e9,i=-1e9,a=-1e9;for(let[o,s]of[[-.286,d7],[u7/2,d7],[-.286,f7],[u7/2,f7]]){v.set(o,s,0).applyMatrix4(n.matrixWorld).project(t);let c=(v.x+1)/2*innerWidth,l=(1-v.y)/2*innerHeight;e=Math.min(e,c),i=Math.max(i,c),r=Math.min(r,l),a=Math.max(a,l)}return[[`khay`,0,e,r,i,a]]}};return x}var g7=(e,t,n)=>new U(e,t,n),_7=(e,t,n)=>Math.min(n,Math.max(t,e)),v7=e=>e*e*(3-2*e),y7=e=>1-(1-e)**3,b7=e3+.0015,x7=Math.PI/180,S7=.43,C7=[72*x7,-45*x7],w7=.65,T7={x:.2,y:.36,goc:-.42,to:1.15},E7=[.29,-.37],e9={nhac:.085,bay:.22,bayManh:.32,dung:.15,gom:.08,gat:.22};function t9(e,t){let n=e=>{let t=document.createElement(`canvas`);t.width=t.height=128,e(t.getContext(`2d`));let n=new bu(t);return n.colorSpace=hn,n},r=(e,t)=>{let n=e.createRadialGradient(64,64,0,64,64,64);for(let[e,r]of t)n.addColorStop(e,`rgba(255,255,255,${r})`);e.fillStyle=n,e.fillRect(0,0,128,128)},i={transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,opacity:0},a=new K(new mp(1,1).rotateX(-Math.PI/2),new rl({...i,map:n(e=>r(e,[[0,0],[.72,0],[.86,1],[.92,.5],[1,0]]))})),o=new Ts,s=new Float32Array(78);o.setAttribute(`position`,new cs(s,3));let c=new _u(o,new fu({...i,size:.024,map:n(e=>r(e,[[0,1],[.4,.75],[1,0]]))}));a.visible=c.visible=!1,c.frustumCulled=!1,a.renderOrder=2,c.renderOrder=3,e.add(a,c);let l=0;return(e,n,r,i,u)=>{let d=++l,f=[14,18,26][u],p=Array.from({length:f},()=>{let t=Math.random()*Math.PI*2,a=.5+Math.random()*.7;return[e+Math.cos(t)*r*.5,n+Math.sin(t)*i*.5,Math.cos(t)*a*(.1+u*.06),Math.sin(t)*a*(.08+u*.05),(.03+u*.035)*(.5+Math.random())]}),m=u===2?`#ffc93c`:`#fff3dc`;return a.material.color.set(m),c.material.color.set(m),c.material.size=[.02,.026,.03][u],o.setDrawRange(0,f),a.position.set(e,b7+.0025,n),a.visible=c.visible=!0,t.chay([.3,.42,.62][u],e=>{if(d!==l)return;let t=y7(e),n=1.15+t*[.3,.42,.5][u];a.scale.set(r*n+.04,1,i*n+.04),a.material.opacity=[.72,.85,1][u]*(1-e)**1.3,c.material.opacity=[.8,.95,1][u]*(1-e*e),p.forEach(([n,r,i,a,o],c)=>{s[c*3]=n+i*t,s[c*3+1]=b7+.004+Math.sin(Math.min(1,e*1.15)*Math.PI)*o,s[c*3+2]=r+a*t}),o.attributes.position.needsUpdate=!0,e>=1&&(a.visible=c.visible=!1)})}}async function n9(e,{s:t,cam:n,tay:r,baiTa:i,nguoi:a,giu:o,xap:s,vatBan:c,chip:l,xuTa:u,tayDai:d}){let f=new W,p=new W;f.visible=p.visible=!1,t.add(f,p);let m=!1,h=[],g=new Set,_=0,v=0,y=0,b=0,x=0,S=-1,C=0,w=0,T=`tl`,E=null,D=[],O=null,k=h7({s:t,cam:n}),A=g7(.02,1.52,.95),j=g7(.03,.5,-.56),M=new br,N=g7(0,0,0),ee=g7(0,1,0),P=g7(1,0,0),te=g7(0,0,1),ne=new lg,F=new H,re=t9(t,e),ie=[null];for(let e=1;e<4;e++){let t=await yx(13,()=>{},!0);t.visible=!1,t.traverse(e=>{e.frustumCulled=!1}),a[e].up.add(t),ie.push(t)}let ae=new va,oe=(e,t)=>{let n=ie[e],r=Math.min(8,66/Math.max(1,t-1))*x7,i=.15;for(let e=0;e<t;e++){let a=((t-1)/2-e)*r;ae.position.set(-.012-Math.sin(a)*i,Math.cos(a)*i-i+.008,e*.0011),ae.rotation.set(0,0,a),ae.scale.setScalar(.98),ae.updateMatrix();for(let t of n.children)t.setMatrixAt(e,ae.matrix)}for(let e of n.children)e.count=t,e.instanceMatrix.needsUpdate=!0},I=1,se=lx,ce=[.03,-.1],le=3,ue=``,de=0,fe=0,pe=(C7[0]-C7[1])/12,me=()=>{let e=2*S7*Math.tan((n.userData.fov0??53)*x7/2),t=e/innerHeight,r=Math.max(.92,Math.min(innerHeight/420,innerWidth/912,2.6)),i=Math.max(parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--anTrai`))||0,14*r),a=innerHeight/innerWidth,o=_7((1/a-1.1)/.7,0,1);ce=[.03+.14*o,.02+.045*o],le=3.2,ue=[innerWidth,innerHeight,n.userData.fov0].join(),se=Math.min(162*r*_7(a/.6,1,1.04),innerHeight*.46)*t*(T===`ct`?.85:1),I=se/lx,de=Math.max((i+4)*t+se*1.2,innerWidth*.27*t)-innerWidth/2*t,fe=-e/2+se*.23},he=(e,t)=>{let n=T===`ct`&&g.size?h.findIndex(e=>g.has(e.userData.c)):-1,r=(n<0||e===n?0:e<n?.05:-.09)+(C7[0]+C7[1])/2*(t-1)/12+((t-1)/2-e)*Math.min(pe*1.6,t>1?(C7[0]-C7[1])/(t-1):1),i=se*(w7+(g.has(h[e]?.userData.c)?T===`ct`?.34:.24:0));return[-Math.sin(r)*i,Math.cos(r)*i,e*Cx*I,r]},ge=()=>{me();let e=new gi().lookAt(A,j,g7(0,1,0));M.setFromRotationMatrix(e),ee.set(0,1,0).applyQuaternion(M),P.set(1,0,0).applyQuaternion(M),te.set(0,0,1).applyQuaternion(M),N.set(de,fe,-.43).applyQuaternion(M).add(A)},_e=e=>{let t=Math.max(1,h.length),n=h.length?he(t-1,t):null;if(!n)return-.3;let r=-9;for(let[e,t]of[[.5,.5],[.5,-.5]])r=Math.max(r,n[0]+(e*cx*Math.cos(n[3])-t*lx*Math.sin(n[3]))*I);let i=g7(de+r,fe+se*.6,-.43).applyQuaternion(M),a=new U(0,b7-A.y,e-A.z).dot(te)/i.dot(te);return A.x+i.x*a+.012},ve=()=>h.forEach((e,t)=>{e.scale.setScalar(I);let[n,r,i,a]=he(t,h.length);e.userData.toi={x:n,y:r,z:i,a},l5(e,t>0)}),ye={p:r[0].position.clone(),q:r[0].quaternion.clone(),s:r[0].scale.x,r1:r[1].position.clone(),e1:r[1].rotation.clone()},be=()=>{s.visible=x>0,s.position.set(E7[0],b7,E7[1]),s.scale.y=1.05*_7(x/20,.2,2.2)},xe=g7(0,0,0),L=new br,Se=new br,Ce=new br().setFromAxisAngle(g7(1,0,0),-Math.PI/2),we=async(t=!1)=>{let n=p.children.filter(e=>!e.userData.di);if(!n.length)return;let r=n.map(e=>{e.userData.di=!0;let t=e.userData.la.map((e,t)=>(u5(e),t&&l5(e,!1),[e,e.position.x,e.position.y,e.rotation.z]));return{o:e,la:t,p:e.position.clone(),sc:e.scale.x,ng:e.userData.nghieng,day:t.length*Cx}});t||await e.chay(e9.gom,e=>{let t=v7(e);for(let{la:e}of r)for(let[n,r,i,a]of e)n.position.x=r*(1-t),n.position.y=i*(1-t),n.rotation.z=a*(1-t)});for(let{la:e}of r)for(let[t]of e)t.children[1].visible=!0,l5(t,!1);await e.chay(t?.62:e9.gat,e=>{let n=t?y7(e):v7(e);for(let{o:e,la:i,p:a,sc:o,ng:s,day:c}of r){if(t)for(let[e,t,r,a]of i)e.position.x=t*(1-n),e.position.y=r*(1-n),e.rotation.z=a*(1-n);let r=t?n:v7(_7((n-.55)/.45,0,1)),l=o+(1.05-o)*n;e.scale.setScalar(l),e.position.set(a.x+(E7[0]-a.x)*n,a.y+(b7+.006-a.y)*n+c*l*n+Math.sin(r*Math.PI)*+!e.userData.up*(t?.36:cx*l*.42),a.z+(E7[1]-a.z)*n),e.quaternion.setFromAxisAngle(xe.set(0,1,0),s+(.25+(t?Math.PI*2:0)-s)*n).multiply(Ce).multiply(Se.setFromAxisAngle(xe.set(0,1,0),e.userData.up?Math.PI:Math.PI*r))}});for(let{o:e,la:t}of r)e.parent===p&&(p.remove(e),x+=t.length);m&&be()},Te=new br().setFromAxisAngle(g7(0,0,1),T7.goc),Ee=g7(0,0,0),et=[],tt=g7(0,0,0),nt=new br,rt=new br,it=(e,t)=>{let n=e.tay[0].ban.localToWorld(Ee.set(0,0,d(e))),[r,i]=t.userData.dich??ce,a=r-n.x,o=i-n.z,s=Math.hypot(a,o)||1,c=lx*t.scale.x*.5+.012;t.position.set(n.x+a/s*c,n.y+.014,n.z+o/s*c)},R=g7(.75,.62,.95),at=t=>{t===2&&e.chay(.36,e=>{n.rotateX(Math.sin(e*Math.PI*7)*(1-e)**2*-.006),n.rotateZ(Math.sin(e*Math.PI*5)*(1-e)**2*.003)}),t>=1?n.rotateX(-.007*t):t=.45;let r=[l,c[0],c[1],c[2],s],i=[0,b7,b7,b7,b7];e.chay(.34,e=>r.forEach((n,r)=>{n.position.y=i[r]+(e<1?Math.abs(Math.sin(e*Math.PI*2))*(1-e)*(r?.007:.014)*t:0)}))},ot=()=>{if(T===`binh`)return[[.03,.252],[-.205,.012,2.1],[.03,-.208,2],[.305,.012,2.1]].map(([e,t,n=2.3])=>({x:e,z:t,to:n,rong:.36}));let e=Math.max(-.27,_e(.06)),t=(.42-e)/3,n=Math.min(2.7,(t-.01)/cx);return[[1,.137],[0,-.02],[1,-.18],[2,-.02]].map(([r,i])=>({x:e+t*(r+.5),z:i,to:n,rong:cx*n}))},st=[[.25,.28,.1],[-.29,-.2,-.1],[-.09,-.36,-.1],[.44,-.19,.085]],z=g7(.03,1.43,.93),ct=g7(.03,.5,-.37),B=!1,lt=async()=>{if(!B){B=!0;for(let t=0;t<52;t++){let n=await o5(t);e.r.initTexture(n.children[0].material.map),await new Promise(e=>setTimeout(e,24))}}},ut={get bat(){return m},get dangVung(){return b>0},khay:k,gan:!1,get soCay(){return D.filter(e=>e.parent&&e.visible).length},get gocNhin(){return ut.gan?z:A},get dichNhin(){return ut.gan?ct:j},get kieu(){return T},get doThu(){return{bay:et,nam:p.children.flatMap(e=>e.userData.la),tay:r,nguoi:a,bo:p.children,quat:f,laTay:h}},async mo(t=`tl`){T=t,m=!0,e.don(),i.visible=!1,f.visible=p.visible=!0,ge(),_=v=0;for(let e=1;e<4;e++)a[e].up.children.forEach(t=>{t.visible=t===ie[e]}),oe(e,0);if(a[3].lui=.085,a[3].dang(a[3].tam),c[3].visible=!1,u(!0),r[1].visible=!1,r[1].position.copy(R),r[1].rotation.set(.12,Math.PI+.45,0,`YXZ`),lt(),T===`binh`&&(k.mo(),await k.nap()),T===`ct`&&!O){let e=await y3(`tung`);O=new W;for(let{g:t,chat:n}of Object.values(e)){let e=new K(t,w3[n]());e.castShadow=e.receiveShadow=!0,e.layers.enable(5),O.add(e)}}},dongLai(){if(m){m=!1,a[3].lui=0,ut.don(),a[3].dang(a[3].tam),f.visible=p.visible=!1;for(let e=1;e<4;e++)a[e].up.children.forEach(t=>{t.visible=t!==ie[e]});c[3].visible=!0,u(!1),r[1].visible=!0,s.visible=!0,s.position.set(.4,b7,.13),s.scale.y=1.05,r[0].position.copy(ye.p),r[0].quaternion.copy(ye.q),r[0].scale.setScalar(ye.s),r[1].position.copy(ye.r1),r[1].rotation.copy(ye.e1)}},don(){ut.gan=!1,k.don(),D.splice(0).forEach(e=>t.remove(e)),E=null,p.clear(),f.clear(),h=[],g.clear(),y=x=0,v=0,s.visible=!1;for(let e=1;e<4;e++)o(e,!1)},async chia(n,r,i=null){let a=n.length,c=i?[]:await Promise.all(n.map(o5));s.scale.y=1.05,s.visible=!0,s.position.set(.03,b7,-.12);let l=await yx(16,()=>{},!0);l.traverse(e=>{e.frustumCulled=!1}),t.add(l);let u=[[-.12,.55],[-.62,-.26],[0,-.66],[.62,-.26]],d=0;g.clear(),v=+!i,await e.chay(.75+1.15*a/13,e=>{let t=a*4,n=e*(t+7);s.scale.y=1.05*Math.max(.15,2*(1-n/t));for(let e=0;e<16;e++){let r=Math.floor(n)-e,i=_7((n-r)/7,0,1),a=y7(i),[o,s]=u[(r%4+4)%4];ae.scale.setScalar(r<0||r>=t||i>=1?1e-4:1.15),ae.position.set(.03+(o-.03)*a,b7+.03+Math.sin(a*2.4)*.09,-.12+(s+.12)*a),ae.rotation.set(Math.PI/2,0,a*6+r),ae.updateMatrix();for(let t of l.children)t.setMatrixAt(e,ae.matrix)}for(let e of l.children)e.instanceMatrix.needsUpdate=!0;let p=Math.min(a,Math.floor(Math.max(0,n-3)/4));if(p!==d){for(;d<p;d++){if(i){i(d);continue}let e=c[d];e.scale.setScalar(I),e.position.set(se*1.25,se*1.5,d*Cx*I),e.rotation.z=-1,f.add(e),h.push(e)}ve(),r();for(let e=1;e<4;e++)o(e,!0),oe(e,p)}}),t.remove(l),x=0,be(),await e.nghi(.35),T!==`tl`&&(E=ot())},chon(e){g=new Set(e),ve()},get dangChon(){return h.map(e=>e.userData.c).filter(e=>g.has(e))},diem(e){let t=h[e].localToWorld(g7(-cx*.36,lx*.36,0)).project(n);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight,h[e].userData.c]},lat(e,t){t?g.add(e):g.delete(e),ve()},laTai(e,t){if(!m||!h.length)return null;F.set(e/innerWidth*2-1,1-t/innerHeight*2),ne.setFromCamera(F,n);let r=ne.intersectObjects(h,!0)[0];return r?r.object.parent.userData.c:null},async danh(i,s,c,{manh:l=!1,chat:u=!1,up:d=!1,keu:f=()=>{}}={}){let _=E?.[i];b++;let x=a[i],S=u?2:+!!l,C=s.length,w=_?0:_e(ce[1]-lx*le*.4),T=_?_.rong:Math.max(.3,.415-w),D=_?_.to:Math.min(le,T/(cx+Math.min(.0235*(C-1),.17))),O=Math.min(.031,(T/D-cx)/Math.max(1,C-1)),k=(cx+O*(C-1))*D,j=[0,.07,0,-.07][i]+(Math.random()-.5)*.05,N=_?g7(_.x,b7+.004,_.z):g7(_7(ce[0],w+k/2,Math.max(w+k/2,.415-k/2)),b7+.004,ce[1]),ne=new br().setFromAxisAngle(xe.set(0,1,0),j).multiply(Ce),F=new W;d&&ne.multiply(Se.setFromAxisAngle(xe.set(0,1,0),Math.PI)),F.userData.dich=[N.x,N.z];let ie=!1,ae=!1,ue=!1;!u&&!_&&we();let de=r[1],fe=g7(0,0,0),pe=new br().setFromEuler(new Ei(.12,Math.PI+.45,0,`YXZ`)),me=pe.clone().premultiply(L.setFromAxisAngle(P,.62)),he=(e,t)=>[(e-(C-1)/2)*O*t,e*Cx,-(e-(C-1)/2)*.012*t],ge;if(i){ge=await Promise.all(s.map(o5)),x.dat(0,x.quat?{co:[-.19,.76,.42],xoay:[-.1,.3,.9],the:`cam`}:{co:[-.08,.85,.37],xoay:[-.35,.3,0],the:`kep`}),x.ngaToi=-.03,await e.nghi(.2);for(let[e,t]of ge.entries()){let[n,r,i]=he(e,.35);t.position.set(n,0,r),t.rotation.set(0,0,i),l5(t,e>0),F.add(t)}if(F.scale.setScalar(_?Math.min(1.9,D):1.9),F.quaternion.copy(ne),d)for(let e of ge)e.children[1].visible=!0;t.add(F),it(x,F),et=ge,oe(i,c),x.ngaToi=(S?.26:.16)*(i===3?.55:1),x.dat(0,x.quat?{co:[-.17,.76,.46],xoay:[0,.3,.9],the:`cam`}:{co:[-.1,.8,.46],xoay:[.1,.25,0],the:`kep`}),c||o(i,!1),x.ngaToi=-.07,x.dat(0,x.quat?{co:[-.2,.93,.4],xoay:[-.5,.3,.9],the:`cam`}:{co:[-.13,.98,.37],xoay:[-.55,.25,0],the:`kep`}),await e.chay([.15,.2,.3][S],()=>it(x,F)),x.ngaToi=(S?.28:.2)*(i===3?.7:1)}else{let n=!h.length,r=g7(0,0,0);if(ge=n?await Promise.all(s.map(o5)):h.filter(e=>s.includes(e.userData.c)),n)r.set(.03,-.37,-.43).applyQuaternion(M).add(A);else{for(let e of ge)r.add(e.getWorldPosition(xe));r.divideScalar(C).addScaledVector(te,.035)}F.position.copy(r),F.quaternion.copy(M),F.scale.setScalar(I),t.add(F),F.updateMatrixWorld();for(let[e,t]of ge.entries())if(n){let[n,r,i]=he(e,.5);t.position.set(n,0,r),t.rotation.z=i,F.add(t)}else F.attach(t);h=h.filter(e=>!ge.includes(e)),g.clear(),et=ge,ge.forEach((e,t)=>{l5(e,t>0),c5(e,t,!0)});let i=ge.map(e=>[e,e.position.x,e.position.y,e.position.z,e.rotation.z]);fe.set(0,0,0).addScaledVector(P,(cx+O*.8*(C-1))*I*.36+.035).addScaledVector(ee,-se*.5-.085).addScaledVector(te,-.012),de.visible=!0,await e.chay(e9.nhac,e=>{let t=y7(e);i.forEach(([e,n,r,i,a],o)=>{let[s,c,l]=he(o,.8);e.position.set(n+(s-n)*t,r*(1-t),i+(c-i)*t),e.rotation.set(0,0,a+(l-a)*t),e.scale.setScalar(1)}),F.position.copy(r).addScaledVector(ee,se*.24*t).addScaledVector(P,se*.6*t),de.position.copy(F.position).add(fe).addScaledVector(ee,-.3*(1-t)),de.quaternion.copy(me)}),ve(),h.length||(v=0)}for(let e of ge)e.children[0].layers.enable(5),d&&(e.children[1].visible=!0,l5(e,!1));let ye=F.position.clone(),be=F.quaternion.clone(),Te=F.scale.x,Ee=ge.map(e=>[e.position.x,e.rotation.z]),nt=g7(0,0,0),rt=g7(N.x+.17,.615,N.z+lx*D/2+.255),ot=g7(N.x-ye.x,0,N.z-ye.z).setLength(.014+S*.006),st=N.clone().sub(ot);if(y=C,i)nt.lerpVectors(ye,N,.45).y+=S?.38:.2;else{let e=_?n.position:A;nt.copy(N).sub(e).setLength(.6).add(e).addScaledVector(ee,S?.15:.08).addScaledVector(P,.05)}if(await e.chay(S?e9.bayManh:i?e9.bay:e9.bay*.86,e=>{let t=S?e**2.3:i?e**2:e**1.6,n=(1-t)**2,r=2*t*(1-t),a=t*t;if(F.position.set(ye.x*n+nt.x*r+st.x*a,ye.y*n+nt.y*r+st.y*a,ye.z*n+nt.z*r+st.z*a),u&&e>.84&&!ie&&(ie=!0,we(!0)),F.quaternion.slerpQuaternions(be,ne,v7(t)),i||F.quaternion.multiply(L.setFromAxisAngle(xe.set(1,0,0),Math.sin(t*Math.PI)*.35)),F.scale.setScalar(Te+(D-Te)*t),i){e>.45&&!x.quat&&!ue&&(ue=!0,x.dat(0,{co:i===3?[-.1,.68,.42]:[-.06,.64,.5],xoay:[.2,.05,0],the:`nghi`}));let t=_7((e-.4)/.6,0,1),n=t*t*(3-2*t);tt.copy(F.position),it(x,F),F.position.lerp(tt,n)}let o=y7(e);ge.forEach((e,t)=>{let[n,,r]=he(t,.86);e.position.x=Ee[t][0]+(n-Ee[t][0])*o,e.rotation.z=Ee[t][1]+(r-Ee[t][1])*o}),i?ae||(ae=!0,x.dat(0,x.quat?{co:_?[-.2,.7,.34]:[-.13,.66,.52],xoay:[.25,.3,.5],the:`cam`}:{co:i===3?[-.1,.72,.42]:[-.06,.68,.5],xoay:[.3,.2,0],the:`kep`})):(de.position.copy(rt).sub(N).sub(fe).multiplyScalar(t).add(fe).add(F.position),de.quaternion.slerpQuaternions(me,pe,v7(t)))}),p.attach(F),F.userData={la:ge,nghieng:j,up:d,ghe:i},l5(ge[0],!d),i?(x.ngaToi=0,x.dang(x.tam)):ge.forEach((e,t)=>c5(e,t,!1)),f(),re(N.x,N.z,k,lx*D,S),at(S),u&&await e.nghi(.08),await e.chay(S?e9.dung*1.7:e9.dung,e=>{if(F.userData.di)return;let t=Math.sin(e*Math.PI)*(1-e),n=y7(e);F.position.copy(st).addScaledVector(ot,n),F.position.y=N.y+t*[.011,.02,.028][S],ge.forEach((e,t)=>{let[r,,i]=he(t,.86+.14*n);e.position.x=r,e.rotation.z=i}),i||de.position.addScaledVector(ot,.02),F.quaternion.copy(ne).multiply(L.setFromAxisAngle(xe.set(1,0,0),t*[.06,.08,.1][S]))}),i&&(x.ngaToi=0,x.dang(x.tam)),b--,et=[],!i){let t=de.position.clone();e.chay(.2,e=>{m&&(de.position.lerpVectors(t,R,v7(e)),de.position.y+=Math.sin(e*Math.PI)*.08,e>=1&&(de.visible=!1))})}S&&await e.nghi(.12)},diu(e){for(let t of p.children)for(let n of t.userData.la)e.includes(n.userData.c)&&!t.userData.up&&u5(n)},diemBo(e){let t=E?.[e];if(!t)return[0,0,!1];let r=g7(t.x+[0,-.13,0,.14][e],b7,t.z+lx*t.to*(e===2?-.68:e?-.54:.5)).project(n);return[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight,r.z<1]},async trong(n,r){let[i,a,o]=st[n],s=O.clone(),c=2.5;s.scale.setScalar(c),s.position.set(i+o*(n?r%2:r%3),b7+.3,a+(n?r>1?-.09:0:r>2?.09:0)),s.rotation.y=Math.random()*6,t.add(s),D.push(s),e.bongBan?.them(s),await e.chay(.5,e=>{let t=e<.5?1-(e/.5)**2:Math.abs(Math.sin((e-.5)*Math.PI*4))*(1-e)*.16;s.position.y=b7+t*.3;let n=e>.5?Math.sin((e-.5)*Math.PI*4)*(1-e)*.35:0;s.scale.set(c*(1+n),c*(1-n),c*(1+n))})},buongBai(e){if(e)return o(e,!1);h=[],f.clear(),g.clear(),v=0},async goBan(t){if(!t)return;let n=a[t];n.dat(0,{co:[-.17,.7,.36],xoay:[-.25,.3,0],the:`cam`}),await e.nghi(.13),n.dat(0,{co:[-.17,.575,.39],xoay:[.3,.3,0],the:`cam`}),await e.nghi(.1),n.dang(n.tam)},async gom(){await we(),p.children.some(e=>!e.userData.di)||(y=0)},khung(t){if(!m)return;S!==e.gioNay&&function(e){e5.lerpColors(Tx,Ex,e);for(let[e,t]of wx)t.color.copy(e5),e.endsWith(`d`)&&t.color.multiply(t5)}(S=e.gioNay??0),ue!==[innerWidth,innerHeight,n.userData.fov0].join()&&(ge(),ve(),k.doKho(),E&&T===`ct`&&(E=ot())),C+=t,w+=((e.can>0?2.4:e.ngam||Math.hypot(...e.huong)>.02?1:0)-w)*(1-Math.exp(-t*7)),_+=(v-_)*(1-Math.exp(-t*8)),rt.copy(M).invert().premultiply(n.quaternion),nt.copy(M).premultiply(rt),f.position.copy(N).addScaledVector(ee,-(1-_)*.32-w*(T===`ct`?.24:.062)+Math.sin(C*1.7)*.0012).sub(A).applyQuaternion(rt).add(n.position),f.quaternion.copy(nt),k.bat&&(k.haXuong(w>.4),k.khung(t,{Qn:nt}));let i=1-Math.exp(-t*15);for(let e of h){let t=e.userData.toi;t&&(e.position.x+=(t.x-e.position.x)*i,e.position.y+=(t.y-e.position.y)*i,e.position.z=t.z,e.rotation.z+=(t.a-e.rotation.z)*i)}r[0].visible=_>.03,r[0].quaternion.copy(nt).multiply(Te);let a=T7.to*se/.165;r[0].scale.setScalar(a);{let e=a/1.05,t=Math.cos(T7.goc),n=Math.sin(T7.goc),i=-.028*e,o=-.052*e;r[0].position.copy(f.position).add(Ee.set(se*T7.x-(i*t-o*n),se*T7.y-(i*n+o*t),.024).applyQuaternion(nt))}},vung(){let e=[],t=g7(0,0,0),r=(r,i,a)=>{let o=1e9,s=1e9,c=-1e9,l=-1e9;for(let e of i){a(t.set(...e)),t.project(n);let r=(t.x+1)/2*innerWidth,i=(1-t.y)/2*innerHeight;o=Math.min(o,r),c=Math.max(c,r),s=Math.min(s,i),l=Math.max(l,i)}e.push([r,0,o,s,c,l])};for(let[e,t]of[[-.47,-.17],[.03,-.38],[.508,-.075]])r(`quat`,[[e-.06,b7,t-.03],[e+.06,b7,t-.03],[e-.06,b7,t+.05],[e+.06,b7,t+.05]],e=>e);if(E){if(y||b)for(let e of E){let t=e.rong/2,n=lx*e.to/2;r(`chung`,[[e.x-t,b7,e.z-n],[e.x+t,b7,e.z-n],[e.x-t,b7,e.z+n],[e.x+t,b7,e.z+n]],e=>e)}e.push(...k.vung())}else if(y||b){let[e,t]=ce,n=.23,i=lx*le/2;r(`chung`,[[e-n,b7,t-i],[e+n,b7,t-i],[e-n,b7,t+i],[e+n,b7,t+i]],e=>e)}if(h.length)for(let[e,t,n]of[[-1.2,.95,.75],[-.85,.6,1.2]])r(`bai`,[[e,-.1],[t,-.1],[e,n],[t,n]].map(([e,t])=>[e*se,t*se,0]),e=>f.localToWorld(e));return e}};return ut}var r9=(e,t,n)=>new U(e,t,n),i9=(e,t,n)=>Math.min(n,Math.max(t,e)),a9=e=>e*e*(3-2*e),o9=e3+.0015,s9=[[.13,.235],[-.47,-.17],[.03,-.38],[.508,-.075]],c9=[[.03,.13],[-.24,-.235],[-.02,-.245],[.428,.02]],l9=[[-.125,-.15,.13],[.125,-.15,.13],[-.125,.1,.13],[.125,.1,.13]],u9=[[-.09,-.05],[.075,-.05],[-.09,.07],[.075,.07]],d9=[[-.11,.08,0],[.11,.08,0],[-.11,.28,0],[.11,.28,0]],f9=[r9(0,1.12,1.05),r9(-.8,1.13,-.32),r9(0,1.13,-.86),r9(.8,1.13,-.32),r9(-1.2,.6,-2.66)],p9=`
.gd{position:fixed;inset:0;pointer-events:none;color:#2b1a12;font:800 15px/1.15 ui-rounded,"Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;user-select:none;-webkit-user-select:none;
  --d:clamp(.92px,min(100vh/420,100vw/912),2.6px);--t:max(calc(14*var(--d)),env(safe-area-inset-left));--p:max(calc(14*var(--d)),env(safe-area-inset-right));--b:max(calc(10*var(--d)),calc(env(safe-area-inset-bottom)*.6));font-size:calc(15*var(--d))}
.gd *{box-sizing:border-box}.gd button{pointer-events:auto;font:inherit;border:0;cursor:pointer;touch-action:manipulation;color:inherit}
.gd .bien{background:#fff6e0;border:calc(2.5*var(--d)) solid #b3261e;border-radius:calc(10*var(--d));box-shadow:0 calc(3*var(--d)) 0 #0005}
.gd .tren{position:absolute;left:var(--t);top:calc(10*var(--d));padding:calc(5*var(--d)) calc(11*var(--d));font-size:calc(13*var(--d))}.gd .tren b{color:#b3261e;font-size:calc(16*var(--d))}
.gd .menu{position:absolute;right:var(--p);top:calc(10*var(--d));width:calc(44*var(--d));height:calc(44*var(--d));display:grid;place-items:center;font-size:calc(20*var(--d));color:#b3261e}
.gd .ten{position:absolute;transform:translate(-50%,0);background:#17120fd9;color:#fff6e0;border-radius:calc(13*var(--d));padding:calc(4*var(--d)) calc(11*var(--d)) calc(5*var(--d));white-space:nowrap;font-size:calc(14*var(--d));display:flex;gap:calc(7*var(--d));align-items:center;box-shadow:0 0 0 calc(2*var(--d)) #ffffff2e}
.gd .ten span{display:flex;flex-direction:column;line-height:1.12}.gd .ten i{font-style:normal;color:#ffd257;border-left:calc(1.5*var(--d)) solid #ffffff40;padding-left:calc(8*var(--d));font-size:calc(15*var(--d))}.gd .ten.luot{box-shadow:0 0 0 calc(3*var(--d)) #ffcf3f}.gd .ten small{font-size:calc(12*var(--d));color:#bfe6c4;font-weight:700}
.gd .ten.ho{background:#d21f2b;pointer-events:auto;font-size:calc(17*var(--d));padding:calc(10*var(--d)) calc(18*var(--d));min-height:calc(44*var(--d));box-shadow:0 0 0 calc(4*var(--d)) #ffe27a,0 calc(4*var(--d)) calc(14*var(--d)) #0008}
.gd .xu{display:inline-block;width:calc(11*var(--d));height:calc(11*var(--d));border-radius:50%;background:#ffc93d;border:calc(2*var(--d)) dashed #a86a00}
.gd .hu{position:absolute;transform:translate(-50%,-50%);background:#b3261e;color:#fff6e0;border-radius:calc(99*var(--d));padding:calc(4*var(--d)) calc(14*var(--d));font-size:calc(16*var(--d));white-space:nowrap;box-shadow:0 0 0 calc(2*var(--d)) #ffd257}
.gd .duoi{position:absolute;left:var(--t);right:var(--p);bottom:var(--b);display:flex;align-items:flex-end;gap:calc(8*var(--d))}
.gd .ngam{display:flex;gap:calc(7*var(--d));margin-right:auto}.gd .ngam button{width:calc(66*var(--d));height:calc(62*var(--d));border-radius:calc(16*var(--d));background:#3b2a66;color:#fff;font-size:calc(12.5*var(--d));box-shadow:0 calc(4*var(--d)) 0 #1f1440,inset 0 0 0 calc(2*var(--d)) #ffffff30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(3*var(--d))}
.gd .ngam svg{width:calc(27*var(--d));height:calc(27*var(--d))}
.gd .phai{display:flex;flex-direction:column;align-items:flex-end;gap:calc(8*var(--d))}
.gd .nut{display:flex;gap:calc(7*var(--d))}.gd .nut button{min-width:calc(74*var(--d));height:calc(48*var(--d));padding:0 calc(10*var(--d));border-radius:calc(13*var(--d));background:#fff6e0;box-shadow:0 calc(4*var(--d)) 0 #0006;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:calc(15*var(--d))}
.gd .nut small{font-size:calc(12.5*var(--d));opacity:.8}.gd .nut .bo{background:#5b6470;color:#fff}.gd .nut .theo{background:#1f8a4c;color:#fff}.gd .nut .to{background:#ffc93d}.gd .nut .het{background:#e8641b;color:#fff}
.gd .bip{width:calc(96*var(--d));height:calc(82*var(--d));border-radius:calc(26*var(--d));background:radial-gradient(circle at 50% 28%,#ff6a55,#d3121f 70%);color:#fff;font-size:calc(27*var(--d));letter-spacing:.02em;box-shadow:0 calc(6*var(--d)) 0 #7d0a12,0 0 0 calc(4*var(--d)) #fff6e0,0 calc(10*var(--d)) calc(18*var(--d)) #0007;transform:rotate(-4deg);text-shadow:0 calc(2*var(--d)) 0 #7d0a12;margin:0 calc(6*var(--d)) calc(4*var(--d)) 0}
.gd .bip.thoi{background:#5b6470;box-shadow:0 calc(6*var(--d)) 0 #333a44,0 0 0 calc(4*var(--d)) #fff6e0;text-shadow:none}.gd .bip small{display:block;font-size:calc(11.5*var(--d));letter-spacing:0;margin-top:calc(2*var(--d))}
.gd .co{position:absolute;transform:translate(-50%,-100%);background:#fff6e0;border-radius:calc(9*var(--d));padding:calc(4*var(--d)) calc(11*var(--d));white-space:nowrap;box-shadow:0 calc(2*var(--d)) calc(8*var(--d)) #0006;font-size:calc(14*var(--d))}.gd .co b{color:#b3261e}
.gd .hoi{position:absolute;left:50%;top:calc(12*var(--d));transform:translateX(-50%);background:#17120fe6;color:#fff6e0;border-radius:calc(12*var(--d));padding:calc(8*var(--d)) calc(18*var(--d));font-size:calc(17*var(--d));text-align:center;white-space:nowrap}.gd .hoi small{display:block;font-size:calc(12.5*var(--d));color:#ffd9a0;margin-top:calc(2*var(--d))}
.gd .den{position:absolute;left:50%;top:0;transform:translateX(-50%);text-align:center;color:#ffe9b8;background:#070918d9;border-radius:0 0 calc(12*var(--d)) calc(12*var(--d));padding:calc(3*var(--d)) calc(14*var(--d)) calc(5*var(--d));font-size:calc(17*var(--d));white-space:nowrap}.gd .den small{font-size:calc(13*var(--d));color:#cfd8ff;margin-left:calc(9*var(--d))}.gd .den .dem{margin-top:calc(3*var(--d));height:calc(4*var(--d))}
.gd .phu{position:absolute;transform:translateY(-50%);display:flex;align-items:center;gap:calc(9*var(--d));background:#0b0d1ecc;color:#fff;border-radius:calc(12*var(--d));padding:calc(8*var(--d)) calc(14*var(--d));font-size:calc(16*var(--d));white-space:nowrap;box-shadow:0 0 0 calc(2*var(--d)) #8fa2ff66}.gd .phu svg{width:calc(24*var(--d));height:calc(24*var(--d))}
.gd .nhanh{position:absolute;right:var(--p);bottom:var(--b);display:flex;flex-direction:column;gap:calc(10*var(--d))}.gd .nhanh button{height:calc(54*var(--d));padding:0 calc(20*var(--d));border-radius:calc(16*var(--d));background:#5b3fae;color:#fff;font-size:calc(16*var(--d));box-shadow:0 calc(4*var(--d)) 0 #22134f,inset 0 0 0 calc(2*var(--d)) #ffffff40}.gd .nhanh .yen{background:#2a3050}
@media (max-aspect-ratio:3/2){.gd{--d:clamp(1px,100vw/900,2.4px)}}
`,m9={trao:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="8.5" height="13" rx="1.6"/><path d="M13.5 4.5h5a2 2 0 0 1 2 2v7M18 11.5l2.5 2.5 2.5-2.5M14.5 18.5h5"/></svg>`,meo:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V4l4 3h8l4-3v7a8 8 0 0 1-16 0zM9 12v.5M15 12v.5M10.5 15.5l1.5 1 1.5-1M2 14h3M19 14h3"/></svg>`,liec:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="15.2" cy="12" r="3" fill="currentColor"/></svg>`,tai:`<svg viewBox="0 0 24 24" fill="none" stroke="#ffd257" stroke-width="2.4" stroke-linecap="round"><path d="M15 6a8 8 0 0 0 0 12M10.5 3.5a12 12 0 0 0 0 17M19 9a4.5 4.5 0 0 0 0 6"/></svg>`},h9=(e=0)=>`${e.toLocaleString(`vi-VN`)}k`,g9=(e,t)=>e.map(e=>t[e]).join(` và `);function _9(e){let t=p(e);for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e.filter((e,t)=>t!==n&&t!==r);if(i.length===5&&p(i)===t)return i}return[...e]}function v9(e,t){let n=[],r=[],i=0;for(let a of e){let e=Math.min(...a.vao.map(e=>t[e])),o=a.vao.length===1?a.vao[0]:-1;if(o>=0&&a.tien===t[o]-i)r.push({ghe:o,tien:a.tien});else{let e=a.chia.map(([e])=>e).sort(),t=n.at(-1);t&&t.an.join()===e.join()&&t.vao.join()===a.vao.join()?t.tien+=a.tien:n.push({tien:a.tien,vao:a.vao,an:e})}i=e}return{hu:n,tra:r}}function y9(e,t,n){if(e.kieu===`bip`)return{dau:`BỊP! ${t[e.nguoiHo]} bắt trúng ${t[e.batDuoc]}`,giai:[],an:[e.nguoiHo]};if(e.kieu===`bo`){let n=e.thang.indexOf(!0);return{dau:`${t[n]} ăn hũ, mọi người bỏ hết`,giai:[],an:[n]}}let{hu:r,tra:i}=v9(e.phan,e.gop),a=[],o=r.every(e=>e.an.join()===r[0].an.join()),s=e=>r.length<2?`hũ`:e?r.length>2?`hũ phụ ${e}`:`hũ phụ`:`hũ chính`,c=[...new Set(r.slice(1).flatMap(e=>e.an))].sort(),l=o?`${g9(r[0].an,t)} ${r[0].an.length>1?`chia hũ`:`ăn hũ`}`:`${g9(r[0].an,t)} ăn hũ chính, ${g9(c,t)} ăn hũ phụ`;r.forEach((e,i)=>{let c=s(i),l=i?r[i-1].vao.filter(t=>!e.vao.includes(t)):[];o||a.push(`${c[0].toUpperCase()}${c.slice(1)} ${n(e.tien)}: ${g9(e.an,t)} ăn.${l.length?` ${g9(l,t)} hết tiền sớm nên không được tranh.`:``}`),e.an.length>1&&!(o&&i)&&a.push(`${g9(e.an,t)} bài bằng nhau nên chia ${o?`hũ`:c}.`)}),r.some(t=>t.vao.some(n=>!t.an.includes(n)&&e.bai[n].ta===e.bai[t.an[0]].ta))&&a.push(`Bài ngang tên thì so tiếp lá lẻ cao nhất.`);for(let e of i)a.push(`${t[e.ghe]} được trả lại ${n(e.tien)} vì không ai theo tới đó.`);return{dau:l,giai:a,an:[...new Set(r.flatMap(e=>e.an))].sort(),chinh:r[0].an}}var b9=(e,t)=>[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`].indexOf(e)*4+t,x9=(e,t,n,r=116)=>`<div class="xoe" style="--to:${r}">${e.map((r,i)=>{let a=i-(e.length-1)/2;return`<span style="transform:translateX(${a*n}%) translateY(${Math.abs(a)**2*1.6}%) rotate(${a*t}deg)">${tx(r)}</span>`}).join(``)}</div>`,S9=`<svg class="cay" viewBox="0 0 60 64"><path d="M20 48h20l-3 13H23z" fill="#2f6fc4"/><path d="M17 45h26v5H17z" fill="#5b97e0"/><path d="M30 46c4-9-5-14 1-26M31 34c5-1 9-3 11-6" fill="none" stroke="#7a4a28" stroke-width="4" stroke-linecap="round"/><g fill="#2f7d3b"><ellipse cx="30" cy="15" rx="16" ry="9"/><ellipse cx="45" cy="27" rx="11" ry="6.5"/><ellipse cx="17" cy="28" rx="12" ry="6.5"/></g><g fill="#7cc04a"><ellipse cx="28" cy="11.5" rx="11" ry="4.5"/><ellipse cx="44" cy="24.5" rx="7" ry="3"/><ellipse cx="16" cy="25.5" rx="8" ry="3"/></g></svg>`,C9=[{v:`vao`,ten:`Poker Bịp`,ta:`Hai lá trên tay, ai cũng ăn gian`,hinh:()=>`${x9([b9(`A`,0),b9(`K`,3)],16,46)}<em>BỊP!</em>`},{v:`vaoTL`,ten:`Tiến Lên`,ta:`Miền Nam, mười ba lá, chơi thiệt`,hinh:()=>x9([b9(`10`,0),b9(`J`,1),b9(`Q`,2),b9(`K`,0),b9(`2`,3)],8,25,98)},{v:`vaoBinh`,ten:`Bài Binh`,ta:`Xếp ba chi, sập hầm, kèo đôi`,hinh:()=>`<div class="bachi">${[[`K`,`K`,`4`],[`9`,`9`,`9`,`5`,`5`],[`10`,`J`,`Q`,`K`,`A`]].map((e,t)=>`<div>${e.map((e,n)=>`<span>${tx(b9(e,t===2?3:(n+t)%4))}</span>`).join(``)}</div>`).join(``)}</div>`},{v:`vaoCT`,ten:`Cát Tê`,ta:`Sáu lá, giành tùng, lật lá chót`,hinh:()=>`${x9([b9(`9`,3),b9(`Q`,3),b9(`A`,3)],13,40)}${S9}`}],w9=({muc:e,MUC:t,dong:n,dh:r})=>`<div class="sanh"><div class="trai"><h1>Bài<br>Đầu Hẻm</h1><p>${n}</p><div class="muc" role="group" aria-label="Độ khó">${Object.entries(t).map(([t,n])=>`<button class="${t===e?`chon`:``}" data-v="muc" data-x="${t}">${n.ten}</button>`).join(``)}</div><div class="phu4"><button class="nho khan" data-v="khan">Đổi khăn xả xui</button>${r?`<button class="nho" data-v="soDH">Danh hiệu ${r}</button>`:``}</div></div><div class="mon">${C9.map(e=>`<button class="la" data-v="${e.v}">${e.hinh()}<b>${e.ten}</b><small>${e.ta}</small></button>`).join(``)}</div></div>`,T9=(e,t,n,r,i,a=9)=>i.some(([i,a])=>Math.hypot(i-e,a-t)<Math.hypot(n-e,r-t)*1.2)?a:0;function E9(e,t,n,r,i,a,o=-1,s=5){let c=0,l=1e9,u=[0,0];return n.forEach(([n,d,f],p)=>{let m=Math.max(s,Math.min(i-e-s,n-e/2)),h=Math.max(s,Math.min(a-t-s,d-t/2)),g=f+(Math.abs(m+e/2-n)+Math.abs(h+t/2-d))*.02-(p===o?.7:0);for(let[n,i,a,o,s]of r){let r=Math.min(m+e,a)-Math.max(m,n),c=Math.min(h+t,o)-Math.max(h,i);if(r>0&&c>0&&(g+=s*(.16+r*c/Math.max(1,Math.min(e*t,(a-n)*(o-i))))),g>l)return}g<l&&(l=g,c=p,u=[m,h])}),{i:c,x:u[0],y:u[1],phi:l}}var eS=(e,t,n,r,i=[])=>[0,.3,.6,1,1.35,1.7,2,-.3,-.6,2.6,-1,-1.4,3.2].flatMap(a=>[0,-.15,.15,-.3,.3,-.45,.45,-.6,.6,-.75,.75,-.95,.95,-1.3,1.3].map(o=>[e+o*n,t+a*r,Math.hypot(o*n,a*r)/26+T9(e+o*n,t+a*r,e,t,i,30)]));function tS([e,t,n,r],i,a,o=[]){let s=(e+n)/2,c=(t+r)/2,l=[];for(let e of[0,-.35,.35,-.7,.7])for(let n of[10,34,58])l.push([s+e*i,t-n-a/2,.3+Math.abs(e)*2+n/40]);for(let t of[-1,1])for(let r of[-.6,-.2,.2,.7,1.2,-1.1])for(let o of[12,40,80])l.push([(t<0?e:n)+t*(o+i/2),c+r*a*1.2,1.2+Math.abs(r)+o/30]);for(let e of[0,-.5,.5,-1,1])for(let t of[16,60,110])l.push([s+e*i,r+t+a/2,2.6+Math.abs(e)*1.5+t/30]);for(let e of l)e[2]+=T9(e[0],e[1],s,c,o);return l}function nS(e,t,n,r,i,a,o=14){let s=e+n/2,c=t+r/2,l=Math.max(e+o,Math.min(e+n-o,i)),u=Math.max(t+o,Math.min(t+r-o,a)),d=i<e||i>e+n,f=a<t||a>t+r;if(!d&&!f)return null;let p=f&&(!d||Math.abs(a-c)/r>Math.abs(i-s)/n),m=p?l:i<s?e:e+n,h=p?a<c?t:t+r:u;return{x:m-e,y:h-t,goc:Math.atan2(a-h,i-m)*180/Math.PI-90}}var rS=`<svg viewBox="0 0 60 64"><path d="M20 48h20l-3 13H23z" fill="#2f6fc4"/><path d="M17 45h26v5H17z" fill="#5b97e0"/><path d="M30 46c4-9-5-14 1-26M31 34c5-1 9-3 11-6" fill="none" stroke="#7a4a28" stroke-width="4" stroke-linecap="round"/><g fill="#2f7d3b"><ellipse cx="30" cy="15" rx="16" ry="9"/><ellipse cx="45" cy="27" rx="11" ry="6.5"/><ellipse cx="17" cy="28" rx="12" ry="6.5"/></g><g fill="#7cc04a"><ellipse cx="28" cy="11.5" rx="11" ry="4.5"/><ellipse cx="44" cy="24.5" rx="7" ry="3"/><ellipse cx="16" cy="25.5" rx="8" ry="3"/></g></svg>`,iS=`
.gd [hidden]{display:none!important}
.gd.nen{background:radial-gradient(ellipse 78% 88% at 52% 42%,transparent 48%,rgba(30,16,14,.55) 120%)}
.gd .nut button:disabled,.gd .ngam button:disabled,.gd .bip:disabled{filter:grayscale(.75) brightness(.72);cursor:default}.gd button:active:not(:disabled){transform:translateY(calc(2*var(--d)))}.gd .bip:active:not(:disabled){transform:rotate(-4deg) scale(.95)}
.gd button:focus-visible{outline:calc(3*var(--d)) solid #ffe27a;outline-offset:2px}
.gd .ten{transition:opacity .2s}.gd .ten.bo{opacity:.55}.gd .ten.ngam:not(.ho){box-shadow:0 0 0 calc(3*var(--d)) #7fd6ff}.gd .ten.luot.ngam{box-shadow:0 0 0 calc(3*var(--d)) #ffcf3f,0 0 0 calc(5*var(--d)) #7fd6ff}
.gd .loi{position:absolute;max-width:min(calc(210*var(--d)),46vw);background:#fffdf5;color:#2b1a12;border-radius:calc(14*var(--d));padding:calc(6*var(--d)) calc(12*var(--d));font-size:calc(14*var(--d));box-shadow:0 calc(3*var(--d)) calc(9*var(--d)) #0006;text-align:center;animation:nay .22s ease-out}
.gd .loi i{position:absolute;width:calc(15*var(--d));height:calc(17*var(--d));margin:calc(-2*var(--d)) 0 0 calc(-7.5*var(--d));background:#fffdf5;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% calc(2*var(--d))}
@keyframes nay{from{scale:.6;opacity:0}}
.gd .bao{position:absolute;z-index:3;left:50%;top:calc(8*var(--d));transform:translateX(-50%);background:#17120fe0;color:#fff6e0;border-radius:calc(12*var(--d));padding:calc(6*var(--d)) calc(16*var(--d));font-size:calc(15*var(--d));text-align:center;width:max-content;max-width:min(calc(470*var(--d)),max(calc(230*var(--d)),calc(100vw - 2*(var(--t) + 274*var(--d)))));animation:nay .2s}
@media (max-aspect-ratio:3/2){.gd .bao{top:calc(62*var(--d));max-width:86vw}}
.gd .co{left:var(--t);bottom:calc(var(--b) + 72*var(--d));transform:none;padding:calc(4*var(--d)) calc(8*var(--d));text-align:center}.gd .co div{display:flex;margin-bottom:calc(3*var(--d))}.gd .co .la1{flex:none;width:calc(31*var(--d));height:calc(43.5*var(--d))}
.gd .co small{display:block;font-size:calc(11.5*var(--d));color:#7a4a30;line-height:1.1;margin-bottom:calc(2*var(--d))}.gd .bao .la1{width:calc(46*var(--d));height:calc(65*var(--d))}.gd .ngam [data-v=meo]{background:#8a4b12;box-shadow:0 calc(4*var(--d)) 0 #4d2807,inset 0 0 0 calc(2*var(--d)) #ffffff30}
.gd .hu{transform:translate(-50%,-105%)}.gd .menu{min-width:44px;min-height:44px}.gd .sotay,.gd .muc button,.gd .ten.ho,.gd .bia .nho{min-height:max(44px,calc(44*var(--d)))}
.gd .ngam button{padding:0;white-space:nowrap}
.gd .to{white-space:nowrap}.gd .bang{position:absolute;inset:0;display:grid;place-items:center;background:#120b0a80;pointer-events:auto;padding:calc(8*var(--d)) max(calc(12*var(--d)),env(safe-area-inset-left)) }
.gd .khung{background:#fff6e0;border:calc(3*var(--d)) solid #b3261e;border-radius:calc(18*var(--d));padding:calc(12*var(--d)) calc(18*var(--d));max-width:min(calc(620*var(--d)),94vw);max-height:94vh;overflow:auto;box-shadow:0 calc(8*var(--d)) calc(26*var(--d)) #0009;text-align:center;animation:nay .22s}
.gd .khung h2{margin:0 0 calc(6*var(--d));font-size:calc(23*var(--d));color:#b3261e}.gd .khung p{margin:calc(5*var(--d)) 0;font-weight:700;line-height:1.35;font-size:calc(14*var(--d))}.gd .khung .hang{display:flex;gap:calc(10*var(--d));justify-content:center;flex-wrap:wrap;margin-top:calc(8*var(--d))}
.gd .khung button{min-height:calc(44*var(--d));padding:0 calc(20*var(--d));border-radius:calc(13*var(--d));background:#1f8a4c;color:#fff;font-size:calc(16*var(--d));box-shadow:0 calc(4*var(--d)) 0 #0005}.gd .khung button.phu2{background:#5b6470}.gd .khung button.chon{outline:calc(4*var(--d)) solid #ffb52e}
.gd .khung button.la{padding:0;min-height:0;width:calc(66*var(--d));height:calc(92*var(--d));background:#fff;overflow:hidden;border-radius:calc(7*var(--d))}.gd .khung button.la svg{width:100%;height:100%;display:block}
.gd .la1{display:inline-block;width:calc(30.5*var(--d));height:calc(43*var(--d));border-radius:calc(4*var(--d));overflow:hidden;box-shadow:0 1px calc(4*var(--d)) #0006;vertical-align:middle;margin:0 calc(1.5*var(--d))}.gd .la1 svg{width:100%;height:100%;display:block}
.gd table{border-collapse:collapse;margin:calc(6*var(--d)) auto;font-size:calc(13.5*var(--d));font-weight:700}.gd td,.gd th{padding:calc(3*var(--d)) calc(8*var(--d));border-bottom:1px solid #0002;text-align:left}.gd th{color:#7a4a30;font-size:calc(12*var(--d))}.gd td.n{text-align:center}.gd .nghi{color:#c01722}.gd .duong{color:#17733d}.gd .am{color:#b3261e}
.gd .dem{height:calc(5*var(--d));background:#ffd257;border-radius:9px;margin-top:calc(5*var(--d));transform-origin:left}
.gd .vong{position:absolute;width:calc(74*var(--d));height:calc(74*var(--d));transform:translate(-50%,-50%);border-radius:50%;background:conic-gradient(#7fd6ff var(--k),#0000 0);mask:radial-gradient(#0000 60%,#000 62%);-webkit-mask:radial-gradient(#0000 60%,#000 62%)}
.gd .sotay{position:absolute;right:calc(var(--p) + 54*var(--d));top:calc(10*var(--d));height:calc(44*var(--d));padding:0 calc(13*var(--d));color:#b3261e;font-size:calc(14*var(--d))}
.gd .bia{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(9*var(--d));background:linear-gradient(#120b0a55,#120b0a99);pointer-events:auto;text-align:center;color:#fff6e0}
.gd .bia h1{margin:0;font-size:calc(62*var(--d));line-height:1;color:#ffd257;text-shadow:0 calc(4*var(--d)) 0 #b3261e,0 calc(8*var(--d)) calc(18*var(--d)) #000;transform:rotate(-2deg)}.gd .bia .khe{font-size:calc(15*var(--d));text-shadow:0 1px 4px #000}.gd .bia .vao{min-width:calc(210*var(--d));height:calc(58*var(--d));border-radius:calc(18*var(--d));background:#d3121f;color:#fff;font-size:calc(24*var(--d));box-shadow:0 calc(5*var(--d)) 0 #7d0a12,0 0 0 calc(3*var(--d)) #fff6e0}
.gd .muc{display:flex;gap:calc(7*var(--d))}.gd .muc button{min-width:calc(76*var(--d));height:calc(44*var(--d));border-radius:calc(13*var(--d));background:#17120fcc;color:#fff6e0;font-size:calc(15*var(--d))}.gd .muc .chon{background:#ffc93d;color:#2b1a12}.gd .bia .nho{background:#17120fcc;color:#fff6e0;border-radius:calc(12*var(--d));min-height:calc(44*var(--d));padding:0 calc(16*var(--d));font-size:calc(14*var(--d))}
.gd .dh{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(165*var(--d)),1fr));gap:calc(6*var(--d))}.gd .dh div{background:#0000000d;border-radius:calc(9*var(--d));padding:calc(5*var(--d)) calc(8*var(--d));display:flex;flex-direction:column;opacity:.6}.gd .dh .co1{background:#ffd257;opacity:1}.gd .dh small{font-size:calc(12*var(--d));font-weight:700}.gd .dhm b{display:inline-block;background:#ffd257;color:#2b1a12;border-radius:9px;padding:calc(2*var(--d)) calc(9*var(--d));animation:nay .4s}
.gd .bia{justify-content:flex-end;box-sizing:border-box;padding:calc(12*var(--d)) var(--p) calc(var(--b) + 14*var(--d)) var(--t);background:linear-gradient(#120b0a66,#120b0a00 35%,#120b0a00 50%,#120b0ab0)}.gd .bia h1{margin-bottom:auto}
/* Bảng tên gọn, bài chung to ở giữa, một nút Ăn gian, kéo để tố */
.gd .ten{transform:none}.gd .ten:not(.ho){display:block;padding:calc(2.5*var(--d)) calc(9*var(--d)) calc(3*var(--d));text-align:center;line-height:1.15;font-size:calc(13*var(--d))}.gd .ten:not(.ho) i{border:0;padding:0;margin-left:calc(6*var(--d));font-size:calc(13*var(--d))}.gd .ten:not(.ho) small{display:block;font-size:calc(11.5*var(--d))}
.gd .tren.dangTua::after{content:'▶▶';margin-left:calc(7*var(--d));color:#1f8a4c;font-size:calc(11*var(--d));letter-spacing:-.15em}
.gd .loi{width:max-content}.gd.tl .loi{max-width:min(calc(168*var(--d)),40vw)}.gd .phu3 .bang{z-index:6}
.gd .khung .hang:last-child{position:sticky;bottom:calc(-12*var(--d));margin-bottom:calc(-12*var(--d));padding:calc(3*var(--d)) 0 calc(12*var(--d));background:#fff6e0}.gd .khung .bon{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 calc(18*var(--d))}.gd .khung .bon table{margin:calc(3*var(--d)) 0}

.gd .duoi>.ngam{position:relative}.gd .mogian{pointer-events:auto}.gd .duoi>.ngam>button{width:calc(82*var(--d));height:calc(52*var(--d));font-size:calc(15*var(--d));gap:0}.gd .mogian small{font-size:calc(11.5*var(--d));opacity:.85}
.gd .gian{position:absolute;left:0;bottom:calc(100% + 9*var(--d));display:flex;flex-direction:column;gap:calc(6*var(--d));padding:calc(8*var(--d));border-radius:calc(16*var(--d));background:#17120ff2;visibility:hidden;z-index:4;width:max-content}.gd .mo>.gian{visibility:visible}
.gd .gian button{width:calc(236*var(--d));height:calc(48*var(--d));display:grid;grid-template-columns:calc(30*var(--d)) 1fr;column-gap:calc(10*var(--d));justify-items:start;align-items:center;text-align:left;padding:0 calc(12*var(--d));font-size:calc(15*var(--d))}.gd .gian small{display:block;font-size:calc(12*var(--d));font-weight:700;opacity:.85}
.gd .co{bottom:calc(var(--b) + 62*var(--d))}.gd.moGian .co{visibility:hidden}
.gd .nut button{min-width:calc(78*var(--d));height:calc(52*var(--d))}
.gd .keo{position:absolute;left:var(--t);right:var(--p);bottom:var(--b);height:calc(60*var(--d));display:flex;align-items:center;gap:calc(10*var(--d));padding:0 calc(6*var(--d));border-radius:calc(16*var(--d));background:#17120ff2;visibility:hidden;z-index:4;pointer-events:none}.gd.moTo .keo{visibility:visible;pointer-events:auto}.gd.moTo .duoi{visibility:hidden}.gd.moTo .duoi *{visibility:hidden!important}
.gd .co .hai{display:flex;margin:0;justify-content:center}.gd .co .la1{width:calc(25*var(--d));height:calc(35*var(--d))}.gd .co .tayta{display:none;margin-right:calc(7*var(--d));padding-right:calc(6*var(--d));border-right:calc(2*var(--d)) solid #b3261e55}.gd.moTo .co .tayta{display:flex}.gd:not(.moTo) .co b{display:block}.gd.moTo .co{bottom:calc(var(--b) + 65*var(--d));z-index:4}
.gd .keo button{height:calc(48*var(--d));border-radius:calc(13*var(--d));padding:0 calc(14*var(--d));font-size:calc(15*var(--d));white-space:nowrap}.gd .keo .thoi{min-width:calc(78*var(--d));background:#5b6470;color:#fff}.gd .keo .het{min-width:calc(92*var(--d));background:#e8641b;color:#fff}.gd .keo .chac{background:#d3121f;color:#fff;box-shadow:0 0 0 calc(3*var(--d)) #ffe27a;line-height:1.1}.gd .keo .chac small{display:block;font-size:calc(12.5*var(--d))}.gd .keo .lam{min-width:calc(142*var(--d));background:#ffc93d;font-size:calc(17*var(--d))}
.gd .keo input{flex:1;min-width:0;height:calc(48*var(--d));margin:0;background:none;-webkit-appearance:none;appearance:none;pointer-events:auto;touch-action:none;cursor:pointer}.gd .keo input::-webkit-slider-runnable-track{height:calc(12*var(--d));border-radius:99px;background:linear-gradient(90deg,#ffd257,#e8641b)}.gd .keo input::-webkit-slider-thumb{-webkit-appearance:none;width:calc(36*var(--d));height:calc(36*var(--d));margin-top:calc(-12*var(--d));border-radius:50%;background:#fff6e0;border:calc(5*var(--d)) solid #b3261e}
.gd .keo input::-moz-range-track{height:calc(12*var(--d));border-radius:99px;background:linear-gradient(90deg,#ffd257,#e8641b)}.gd .keo input::-moz-range-thumb{width:calc(28*var(--d));height:calc(28*var(--d));border-radius:50%;background:#fff6e0;border:calc(5*var(--d)) solid #b3261e}.gd .khung .ben>p{max-width:calc(270*var(--d));margin-inline:auto}
@media (max-height:430px){.gd .khung table .la1{width:calc(23*var(--d));height:calc(32*var(--d))}.gd .khung td{padding-block:calc(1.5*var(--d))}.gd .khung h2{font-size:calc(19*var(--d));margin-bottom:calc(2*var(--d))}.gd .khung p{margin:calc(3*var(--d)) 0}}
:root{--anTrai:env(safe-area-inset-left,0px);--anPhai:env(safe-area-inset-right,0px);--anDuoi:env(safe-area-inset-bottom,0px)}
.gd:not(.tl) .tl2{display:none}.gd .tren:empty,.gd .tl2:has(.ra:empty){display:none}.gd.tl .duoi,.gd.tl .hu,.gd.tl .co,.gd.tl .sotay,.gd.tl .keo{display:none!important}.gd.tl .ten{cursor:default}
.gd .tl2 button{position:absolute;width:calc(98*var(--d));border-radius:calc(16*var(--d));display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:calc(16*var(--d));box-shadow:0 calc(4*var(--d)) 0 #0006;line-height:1.12}.gd .tl2 small{font-size:calc(11.5*var(--d));font-weight:700;opacity:.92}.gd .tl2 button:disabled{filter:grayscale(.75) brightness(.72);cursor:default}
.gd .tl2 .ra{right:var(--p);bottom:calc(var(--b) + 60*var(--d));height:calc(72*var(--d));background:radial-gradient(circle at 50% 25%,#ff6a55,#d3121f 72%);color:#fff;font-size:calc(23*var(--d));box-shadow:0 calc(5*var(--d)) 0 #7d0a12,0 0 0 calc(3*var(--d)) #fff6e0}.gd .tl2 .qua{right:var(--p);bottom:var(--b);height:calc(48*var(--d));background:#5b6470;color:#fff}.gd .tl2 .goi{right:calc(var(--p) + 108*var(--d));bottom:var(--b);height:calc(48*var(--d));background:#3b2a66;color:#fff}
.gd .tl2 .boqua{visibility:visible;right:var(--p);bottom:var(--b);width:calc(138*var(--d));height:calc(56*var(--d));background:#ffc93d;color:#2b1a12;font-size:calc(18*var(--d))}.gd .tl2 .boqua[hidden]{display:none}.gd.tl:has(.phu3 .khung) .menu{visibility:hidden}
.gd .tl2.toi .ra{box-shadow:0 calc(5*var(--d)) 0 #7d0a12,0 0 0 calc(3*var(--d)) #ffd257;animation:toiSep 1.1s ease-in-out infinite}.gd .tl2.toi .ra:disabled{filter:brightness(.9)}@keyframes toiSep{50%{outline:calc(5*var(--d)) solid #ffd25799}}
.gd .ten small:empty,.gd .tl2 .can:empty{display:none}.gd .tl2 .can{position:absolute;right:var(--p);bottom:calc(var(--b) + 144*var(--d));background:#fff6e0;color:#5a2a1c;border-radius:calc(10*var(--d));padding:calc(4*var(--d)) calc(8*var(--d)) calc(6*var(--d));text-align:center;box-shadow:0 2px 8px #0006}.gd .tl2 .can small{display:block;margin-bottom:calc(3*var(--d));font-size:calc(12*var(--d))}.gd .tl2 .can div{display:flex;justify-content:center}.gd .tl2 .can .la1{flex:none;width:calc(32*var(--d));height:calc(45*var(--d));margin:0}.gd .tl2 .can .la1+.la1{margin-left:calc(-13*var(--d))}
.gd .tlket td{vertical-align:middle}.gd .tlket .con{max-width:calc(300*var(--d))}.gd .tlket .con .la1{width:calc(21*var(--d));height:calc(29.5*var(--d));margin:0 calc(.5*var(--d))}.gd .tlket .con3{max-width:none;white-space:nowrap}.gd .tlket .con3>span+span{margin-left:calc(8*var(--d))}.gd .khung .nhon{font-size:calc(12.5*var(--d));max-width:calc(520*var(--d));margin-inline:auto}
.gd .tem{position:absolute;inset:0;pointer-events:none}.gd .tem>div{position:absolute;transform:translate(-50%,0);background:#17120fe0;color:#fff6e0;border-radius:calc(10*var(--d));padding:calc(3*var(--d)) calc(10*var(--d));font-size:calc(14*var(--d));font-weight:800;line-height:1.2;text-align:center;white-space:nowrap;box-shadow:0 2px 8px #0006}.gd .tem>.trai{transform:translate(0,-50%);text-align:left}@media (min-aspect-ratio:3/2){.gd.tl .bao{left:calc(50% + 36*var(--d))}}.gd.khay{background:none}.gd .tem>.tren{transform:translate(-50%,-100%)}.gd .tem>.phai{transform:translate(-100%,-50%)}.gd .tem small{display:block;font-size:calc(11.5*var(--d));font-weight:700;opacity:.85}.gd .tem .sai{background:#b3261e}.gd .tem .an{color:#8df0a8}.gd .tem .mat{color:#ff9d8f}.gd .tem i{font-style:normal;margin-left:calc(5*var(--d))}
.gd.tl .ten.bo{opacity:.85}.gd .baiut>span{display:block!important;white-space:nowrap}.gd .baiut .lato{display:inline-flex}@media (max-height:330px){.gd .tlket .them,.gd .tlket .dau:has(.con3){display:none!important}}.gd .baiut small{display:block;font-size:calc(12*var(--d));font-weight:700;line-height:1.3;opacity:.9}.gd .tlket td small.tong{display:block;font-size:calc(11*var(--d));font-weight:700;color:#8a5a00}.gd .tlket .dau td{padding-block:0;border:0;font-size:calc(11.5*var(--d));font-weight:800;color:#7a5a48;line-height:1.3}.gd .tlket .dau .con3 span{width:calc(142.5*var(--d));text-align:left}.gd .tlket .dau .con3 span:last-child{width:calc(85.5*var(--d))}.gd .tlket .dau .con6 span{display:inline-block;width:calc(31*var(--d));text-align:center;font-size:calc(10*var(--d));letter-spacing:-.05em}.gd .tem>.nhat{box-shadow:0 0 0 calc(2*var(--d)) #ffc93d,0 2px 8px #0006}.gd .lato{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:calc(27*var(--d));height:min(calc(37*var(--d)),9.4vh);margin:0 calc(.75*var(--d));background:#fffefa;color:#15181f;border-radius:calc(4*var(--d));box-shadow:0 0 0 1px #0002,0 1px calc(3*var(--d)) #0005;font-size:min(calc(17*var(--d)),4.4vh);font-weight:900;line-height:1;letter-spacing:-.04em;vertical-align:middle}.gd .tl2 .can .lato{width:calc(36*var(--d));height:calc(47*var(--d));font-size:calc(23*var(--d));margin:0}.gd .lato i{font-style:normal;font-weight:400;font-size:1.12em;line-height:.9;margin:0}.gd .lato.do{color:#cf2027}.gd .lato.up{background:#d9d2c2;opacity:.62;box-shadow:none}.gd .lato.an{box-shadow:0 0 0 calc(2.5*var(--d)) #e9a823}.gd .lato.an2{box-shadow:0 0 0 calc(2.5*var(--d)) #2f9e57}.gd .tlket .con3>span{display:inline-block}.gd .tlket .con3 small{display:block;font-size:calc(12*var(--d));font-weight:800;line-height:1.15;min-height:1.15em}.gd .tlket .con3 small i{font-style:normal;margin-left:calc(4*var(--d))}.gd .tlket .con3 .an{color:#1b7a3d}.gd .tlket .con3 .mat{color:#b3261e}.gd .tlket .con6{white-space:nowrap}.gd .tlket .con6 .lato{margin:0 calc(2*var(--d))}.gd .tren em,.gd .ten em{display:inline-flex;gap:calc(1*var(--d));margin-left:calc(5*var(--d));vertical-align:-.2em}.gd .tren em svg,.gd .ten em svg{width:calc(19*var(--d));height:calc(20*var(--d))}.gd.soBai .ten{opacity:0}.gd.tl:has(.phu3 .khung) .ten{opacity:0}.gd .keodoi .baiut{display:flex;justify-content:center;gap:calc(10*var(--d));width:100%}.gd .baiut span{display:flex;gap:calc(1*var(--d))}.gd .keodoi:empty{display:none}.gd .keodoi{position:absolute;left:50%;bottom:var(--b);transform:translateX(-50%);z-index:5;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:calc(8*var(--d));width:max-content;max-width:min(calc(470*var(--d)),calc(100vw - 2*var(--p)));background:#17120ff0;color:#fff6e0;border-radius:calc(16*var(--d));padding:calc(9*var(--d)) calc(12*var(--d));pointer-events:auto;font-size:calc(14.5*var(--d))}.gd .keodoi p{margin:0;font-weight:700;width:100%;text-align:center}.gd .keodoi button{min-height:max(44px,calc(48*var(--d)));padding:0 calc(18*var(--d));border-radius:calc(13*var(--d));background:#ffc93d;color:#2b1a12;font-size:calc(16*var(--d))}.gd .keodoi .phu2{background:#5b6470;color:#fff}

.gd .sanh{position:absolute;inset:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:calc(18*var(--d));padding:calc(12*var(--d)) var(--p) calc(var(--b) + 4*var(--d)) var(--t);pointer-events:auto;color:#fff6e0;background:linear-gradient(90deg,#140c0be0,#140c0b8c 46%,#140c0b59)}
.gd .sanh .trai{display:flex;flex-direction:column;gap:calc(10*var(--d));align-items:flex-start;min-width:0}.gd .sanh h1{margin:0;font:900 calc(44*var(--d))/1.02 "Arial Black",ui-rounded,system-ui,sans-serif;letter-spacing:-.02em;color:#ffd257;text-shadow:0 calc(3*var(--d)) 0 #8e1a16}.gd .sanh p{margin:0;font-size:calc(14*var(--d));line-height:1.35;max-width:30em;text-shadow:0 1px 3px #000}
.gd .sanh .muc button{min-width:calc(70*var(--d))}.gd .sanh .phu4{display:flex;flex-wrap:wrap;gap:calc(8*var(--d))}.gd .sanh .nho{background:#17120fd9;color:#fff6e0;border-radius:calc(13*var(--d));height:max(44px,calc(44*var(--d)));padding:0 calc(14*var(--d));font-size:calc(14*var(--d))}.gd .sanh .khan{background:#1f8a4c;color:#fff}
.gd .sanh .mon{display:grid;grid-template-columns:auto auto;gap:calc(12*var(--d))}.gd .sanh .la{position:relative;width:min(calc(226*var(--d)),45vw);height:min(calc(166*var(--d)),42vh);border-radius:calc(13*var(--d));background:#fdfdfa;color:#2b1a12;box-shadow:0 calc(8*var(--d)) calc(20*var(--d)) #0009;padding:calc(8*var(--d)) calc(8*var(--d)) calc(8*var(--d));display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:calc(3*var(--d));text-align:center;transition:transform .18s;overflow:hidden;animation:lat .5s cubic-bezier(.2,.8,.3,1) backwards}
.gd .sanh .la:nth-child(1){transform:rotate(-1.4deg)}.gd .sanh .la:nth-child(2){transform:rotate(1deg);animation-delay:.07s}.gd .sanh .la:nth-child(3){transform:rotate(.9deg);animation-delay:.14s}.gd .sanh .la:nth-child(4){transform:rotate(-1.2deg);animation-delay:.21s}.gd .sanh button.la:hover{transform:translateY(calc(-6*var(--d)))}.gd .sanh button.la:active{transform:translateY(calc(-2*var(--d))) scale(.98)!important}
@keyframes lat{from{transform:translateY(60%) rotate(9deg);opacity:0}}
.gd .sanh .la b{font-size:calc(22*var(--d));line-height:1.1;color:#b3261e;white-space:nowrap}.gd .sanh .la small{font-size:calc(12.5*var(--d));font-weight:700;line-height:1.25;text-wrap:balance;color:#5a4334}
.gd .sanh .xoe{flex:1;min-height:0;width:100%;display:grid;place-items:center}.gd .sanh .xoe span{grid-area:1/1;height:min(calc(var(--to)*.76*var(--d)),22vh);aspect-ratio:5/7;border-radius:calc(6*var(--d));overflow:hidden;box-shadow:0 1px calc(6*var(--d)) #0007}.gd .sanh .xoe svg{width:100%;height:100%;display:block}
.gd .sanh .la em{position:absolute;right:calc(12*var(--d));top:36%;font:900 calc(23*var(--d))/1 "Arial Black",system-ui,sans-serif;color:#fff;background:#d3121f;border-radius:calc(8*var(--d));padding:calc(5*var(--d)) calc(9*var(--d));transform:rotate(-9deg);box-shadow:0 calc(3*var(--d)) 0 #7d0a12}
.gd .sanh .bachi{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.gd .sanh .bachi div{display:flex;gap:calc(3*var(--d))}.gd .sanh .bachi div+div{margin-top:calc(-13*var(--d))}.gd .sanh .bachi span{width:calc(27*var(--d));height:calc(38*var(--d));border-radius:calc(3*var(--d));overflow:hidden;box-shadow:0 1px calc(4*var(--d)) #0007}.gd .sanh .bachi svg{width:100%;height:100%;display:block}.gd .sanh .cay{position:absolute;right:calc(14*var(--d));top:calc(26*var(--d));width:calc(52*var(--d));height:calc(56*var(--d));filter:drop-shadow(0 2px 3px #0005)}
@media (max-aspect-ratio:3/2){.gd .sanh{grid-template-columns:1fr;align-content:center;justify-items:center;background:#140c0ba6}.gd .sanh .trai{align-items:center;text-align:center}}

@media (prefers-reduced-motion:reduce){.gd *{animation:none!important}}
`,aS=[`Út`,`Bà Tám`,`Chú Ba`,`Cô Tư`],oS=e=>String(e).replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]),sS=e=>`<span class="la1">${tx(e)}</span>`,cS={bo:[0,[`Thôi, để dành tiền đi chợ!`,`Bài gì như rau héo, bỏ!`,`Nhường tụi bây đó nghen.`],[`Không chắc thì không theo.`,`Lỗ. Bỏ.`,`Tính rồi, bỏ là đúng.`],[`Chán, khỏi chơi.`,`Bỏ nè, ngó cái gì?`,`Thôi, uống trà.`]],theo:[0,[`Theo chớ sợ gì!`,`Coi thử thằng nào hù bà.`,`Theo nè, lẹ lẹ!`],[`Ừ. Theo.`,`Giá này theo được.`,`Để tui ghi sổ… theo.`],[`Theo, để coi ai láo.`,`Theo. Đừng có mà gian.`,`Ừ thì theo.`]],xem:[0,[`Khỏi, bà ngồi coi.`,`Tới lượt cưng đó.`],[`Xem.`,`Chưa vội.`],[`Xem thôi.`,`Qua lượt.`]],to:[0,[`Tố nè! Sợ chưa?`,`Bà chơi lớn cho biết mặt!`,`Bữa nay bà hên lắm!`],[`Tố. Tính kỹ rồi.`,`Lên chút nữa.`,`Ai theo thì ghi tên.`],[`Tố. Dám theo không?`,`Lên! Nhìn gì mà nhìn.`,`Tố đó, run chưa?`]],het:[0,[`TẤT TAY! Có chết cũng vui!`],[`Tất tay. Sáu chục năm mới liều một lần.`],[`Tất tay! Ngon thì theo!`]],ho:[0,[`Bịp! Bà thấy hết rồi nghen!`],[`Bịp. Có ghi trong sổ.`],[`BỊP! Tui biết ngay mà!`]],hoDung:[0,[`Cho chừa cái tật nghen con!`],[`Bằng chứng rành rành.`],[`Thấy chưa! Nói có sai đâu!`]],hoSai:[0,[`Ủa… bà quáng gà.`],[`Sổ ghi sai rồi.`],[`Xí, nhìn mặt là nghi rồi!`]],biBat:[0,[`Trời đất! Tay bà bị chuột rút!`],[`Lá này… gió thổi vô tay tui.`],[`Tui… tui lượm giùm thôi mà!`]],oan:[0,[`Oan bà nha! Đền đi!`],[`Vu khống. Đền theo luật.`],[`Dám nghi tui? Đền!`]],khoeTrao:[0,[`Hề hề, ván này bà tráo lá đó!`],[`Nói thiệt, tui có đổi một lá.`],[`Tui tráo bài đó, ai thấy đâu?`]],khoeLiec:[0,[`Bà dòm bài tụi bây hết trơn!`],[`Kính tui dày lắm, nhìn rõ lắm.`],[`Tui liếc bài đó, dở ẹc.`]],an:[0,[`Tiền chợ tháng này đây rồi!`],[`Đúng như tính toán.`],[`Dễ ẹc!`]],cup:[0,[`Á! Ai tắt đèn dzậy?`],[`Giữ bài. Giữ chip.`],[`Ngồi im hết coi!`]],meo:[0,[`Đâu? Mèo nào?`,`Trời, con cá kho của bà!`],[`Mèo nhà ai đó?`,`Đâu, tui có thấy gì đâu.`],[`Xạo hoài!`,`Ủa, có thiệt hả?`]],xau:[0,[`Hồi trưa bà ăn mắm hơi mặn…`,`Ê, con mèo nhà ai mập dữ!`,`Hôm nay trời nóng ha!`,`Cưng có người yêu chưa?`,`Cá lóc bữa nay lên giá ghê!`]],thu:[0,[`Bữa trước bà bắt cưng, nhớ hông?`],[`Sổ còn ghi: Út gian. Coi chừng.`],[`Lại tới nữa hả? Tui canh kỹ đó!`]],chao:[0,[`Vô đây ngồi, bà nhường ghế cho!`],[`Tui ghi sổ hết đó nghen.`],[`Bữa nay ai gian là chết với tui!`]]},lS=(e,t)=>{let n=cS[e]?.[t];return n?n[Math.floor(Math.random()*n.length)]:``},uS=()=>({hoDung:0,hoSai:0,thoat:0,biBat:0,biOan:0,toiThoat:0,meoThoat:0,soi:0,anLon:0,choi:0,manh:``,day:9999,thang:!1,chip:0,muc:`de`,hoTrung:{},batSep:{},thu:0}),dS=[[`mo`,`Khách quen`,`Chơi xong một trận`,()=>!0],[`trung`,`Trúng phóc`,`Hô Bịp trúng một lần`,e=>e.hoDung>0],[`han`,`Rửa hận`,`Bắt trúng người đã bắt Út nhiều nhất trận trước`,e=>!!e.hoTrung[e.thu]],[`ma`,`Ma cúp điện`,`Tráo lá trong tối mà không ai bắt được`,e=>e.toiThoat>0],[`meo`,`Mèo tha cá`,`Kêu mèo rồi gian trót lọt`,e=>e.meoThoat>0],[`anCa`,`Ăn cả hẻm`,`Thắng một trận`,e=>e.thang],[`than`,`Thần nhãn`,`Hô Bịp trúng 3 lần, không sai lần nào`,e=>e.hoDung>=3&&!e.hoSai],[`quang`,`Quáng gà`,`Hô oan 3 lần trong một trận`,e=>e.hoSai>=3],[`tay`,`Tay nhanh hơn mắt`,`Gian trót lọt 5 lần trong một trận`,e=>e.thoat>=5],[`sach`,`Sạch như nước mưa`,`Thắng mà không gian lần nào`,e=>e.thang&&!e.thoat&&!e.biBat],[`oan`,`Oan Thị Kính`,`Bị vu oan 2 lần trong một trận`,e=>e.biOan>=2],[`no`,`Nổ hũ`,`Ăn một ván từ 1.000k trở lên`,e=>e.anLon>=1e3],[`day`,`Từ đáy bò lên`,`Còn dưới 200k mà vẫn thắng trận`,e=>e.thang&&e.day<200],[`cu`,`Bài thần`,`Thắng ván bằng cù lũ trở lên`,e=>/cù lũ|tứ quý|phá sảnh/i.test(e.manh)],[`batHet`,`Bắt đủ mặt`,`Trong một trận bắt trúng cả ba người`,e=>[1,2,3].every(t=>e.hoTrung[t])],[`trum`,`Trùm hẻm`,`Thắng ở mức Khó`,e=>e.thang&&e.muc===`kho`],[`vua`,`Vua vỉa hè`,`Kết trận với 3.000k trở lên`,e=>e.chip>=3e3]],fS=(e,t)=>dS.filter(([n,,,r])=>!t.includes(n)&&r(e)),pS=(e,t=[])=>`<div class="dh">${dS.map(([n,r,i])=>`<div class="${e.includes(n)?`co1`:``} ${t.includes(n)?`moi`:``}"><b>${e.includes(n)?r:`???`}</b><small>${i}</small></div>`).join(``)}</div>`,mS={1:`bo`,2:`theo`,3:`moTo`,5:`het`," ":`bip`,q:`trao`,w:`liec`,e:`meo`},hS=[`trao`,`liec`,`meo`];function gS(e,t,n=!1){let r=mS[e.toLowerCase()];return!r||n?null:t(r)?r:hS.includes(r)&&t(`moGian`)?`moGian`:null}var _S={chip:1e3,soVan:8,cuoc:50,cuocChot:2},vS=e=>((e>>2)+12)%13*4+(e&3),yS=e=>((e>>2)+12)%13,bS=e=>[...e].sort((e,t)=>vS(e)-vS(t)),xS=[`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`,`2`];function SS(e){let t=e.length;if(!t)return null;let n=bS(e),r=n.map(yS),i=vS(n[t-1]);return r.every(e=>e===r[0])?t>4?null:{loai:[`le`,`doi`,`ba`,`tu`][t-1],n:t,cao:i}:r[t-1]===12?null:t>=3&&r.every((e,t)=>e===r[0]+t)?{loai:`sanh`,n:t,cao:i}:t>=6&&t%2==0&&r.every((e,t)=>e===r[0]+(t>>1))?{loai:`thong`,n:t/2,cao:i}:null}var CS=e=>e?.loai===`tu`||e?.loai===`thong`;function wS(e,t){if(!e||!t)return!!e;if(e.loai===t.loai&&e.n===t.n)return e.cao>t.cao;let n=Math.floor(t.cao/4)===12;return e.loai===`thong`&&e.n===3?t.loai===`le`&&n:e.loai===`tu`?(t.loai===`le`||t.loai===`doi`)&&n||t.loai===`thong`&&t.n===3:e.loai===`thong`&&e.n>=4?(t.loai===`le`||t.loai===`doi`)&&n||t.loai===`tu`||t.loai===`thong`&&t.n<e.n:!1}var TS=(e,t)=>e?.loai===`thong`&&e.n>=4&&wS(e,t);function ES(e){let t=SS(e);if(!t)return``;let n=bS(e),r=e=>xS[yS(e)],i=r(n[0]),a=r(n[n.length-1]);return{le:i===`2`?`Heo`:`Lá ${i}`,doi:i===`2`?`Đôi heo`:`Đôi ${i}`,ba:i===`2`?`Ba heo`:`Ba lá ${i}`,tu:`Tứ quý ${i}`,sanh:`Sảnh ${i} tới ${a}`,thong:`${t.n} đôi thông`}[t.loai]}var eC=e=>{let t=Array.from({length:13},()=>[]);for(let n of bS(e))t[yS(n)].push(n);return t};function tC(e){let t=eC(e),n=[];for(let e=0;e<13;e++){let r=t[e];for(let e of r)n.push([e]);for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){n.push([r[e],r[t]]);for(let i=t+1;i<r.length;i++)n.push([r[e],r[t],r[i]])}r.length===4&&n.push([...r])}for(let e=0;e<10;e++){let r=[];for(let i=e;i<12&&t[i].length;i++){if(r.length>=2)for(let e of t[i])n.push([...r,e]);r.push(t[i][0])}}for(let e=0;e<10;e++){let r=[];for(let i=e;i<12&&t[i].length>=2;i++){let e=t[i];r.length>=4&&n.push([...r,e[0],e[e.length-1]]),r.push(e[0],e[1])}}return n}function nC(e){let t=eC(e).map(e=>e.length);if(t[12]===4)return`Tứ quý heo`;if(t.slice(0,12).every(Boolean))return`Sảnh rồng`;let n=0;for(let e=0;e<12;e++)if((n=t[e]>=2?n+1:0)>=5)return`5 đôi thông`;return t.reduce((e,t)=>e+(t>>1),0)>=6?`6 đôi`:``}var rC=class{constructor({luat:e=_S,nguyen:t,chip:n}={}){this.L=e,this.nguyen=t,this.chip=n??[,,,,].fill(e.chip),this.van=0,this.dau=-1}get cuoc(){return this.L.cuoc*(this.van===this.L.soVan?this.L.cuocChot:1)}get hetTran(){return this.xong&&(this.van>=this.L.soVan||this.chip.some(e=>e<=0))}vanMoi(e){let t=e??o(this.nguyen);this.van++,this.tay=[0,1,2,3].map(e=>bS(t.slice(e*13,e*13+13))),this.xong=!1,this.hang=[],this.cong=[],this.daDanh=[0,0,0,0],this.lich=[],this.ban=null,this.chat=null,this.boLuot=[!1,!1,!1,!1],this.can3=this.dau<0,this.luot=this.can3?this.tay.findIndex(e=>e.includes(4)):this.dau,this.dauVan=[...this.chip],this.tra=[];let n=[0,1,2,3].map(e=>(this.luot+e)%4).find(e=>nC(this.tay[e]));if(n!=null){this.trang={ghe:n,ten:nC(this.tay[n])},this.hang=[n];for(let e=0;e<4;e++)e!==n&&this.#t(e,n,3*this.cuoc,`trang`);this.#i()}else this.trang=null;return this}con(e){return!this.hang.includes(e)&&!this.cong.includes(e)}xem(e){return{ghe:e,tay:[...this.tay[e]],so:this.tay.map(e=>e.length),con:[0,1,2,3].map(e=>this.con(e)),ban:this.ban&&{ghe:this.ban.ghe,la:[...this.ban.la],bo:{...this.ban.bo}},boLuot:[...this.boLuot],daRa:this.lich.flatMap(e=>e.la),can3:this.can3,luot:this.luot,cuoc:this.cuoc}}danhDuoc(e,t){if(this.xong||!this.con(e))return`Chưa tới lượt`;if(!t.length||!t.every(t=>this.tay[e].includes(t))||new Set(t).size!==t.length)return`Chọn lá để đánh`;let n=SS(t);return n?this.luot===e?this.can3&&!t.includes(4)?`Lượt đầu phải có 3 bích`:!this.ban||wS(n,this.ban.bo)?``:`Chưa chặn được`:this.ban&&this.ban.ghe!==e&&TS(n,this.ban.bo)?``:`Chưa tới lượt`:`Chưa thành bộ`}danh(e,t){let n=this.danhDuoc(e,t);if(n)throw Error(n);let r=SS(t),i=this.ban,a=this.cuoc,o=null;if(i&&CS(r)&&(CS(i.bo)||Math.floor(i.bo.cao/4)===12)){let t=CS(i.bo)?(i.bo.loai===`thong`&&i.bo.n===3?1.5:2)*a:iC(i.la,a);this.chat=o={an:e,chiu:i.ghe,tien:t+(this.chat?.tien??0),chong:!!this.chat}}this.tay[e]=this.tay[e].filter(e=>!t.includes(e)),this.daDanh[e]++,this.can3=!1,this.ban={ghe:e,la:bS(t),bo:r},this.lich.push({ghe:e,la:bS(t)}),this.luot=e,this.boLuot[e]&&(this.boLuot[e]=!1),this.tay[e].length||(this.hang.push(e),this.hang.length===1&&(this.cong=[0,1,2,3].filter(t=>t!==e&&!this.daDanh[t])));let s={chat:o,het:!this.tay[e].length,hetVong:!1},c=[0,1,2,3].filter(e=>this.con(e));return c.length<=1?(this.#n(),c.length&&this.hang.push(c[0]),this.#r(),{...s,hetVong:!0,xong:!0}):(s.hetVong=this.#e(),s)}bo(e){if(this.xong||this.luot!==e||!this.ban)throw Error(`Không bỏ lượt được`);return this.boLuot[e]=!0,{hetVong:this.#e()}}#e(){let{ghe:e}=this.ban;for(let t=1;t<4;t++){let n=(this.luot+t)%4;if(n===e)break;if(this.con(n)&&!this.boLuot[n])return this.luot=n,!1}for(let t=1;t<4;t++){let n=(this.luot+t)%4;if(n!==e&&this.con(n)&&!this.boLuot[n])return this.luot=n,!1}for(this.#n(),this.ban=null,this.boLuot=[!1,!1,!1,!1],this.luot=e;!this.con(this.luot);)this.luot=(this.luot+1)%4;return!0}#t(e,t,n,r){let i=Math.min(Math.round(n),this.chip[e]);i<=0||(this.chip[e]-=i,this.chip[t]+=i,this.tra.push({tu:e,toi:t,x:i,vi:r}))}#n(){this.chat&&this.#t(this.chat.chiu,this.chat.an,this.chat.tien,`chat`),this.chat=null}#r(){let e=this.cuoc,t=this.hang,n=(t,n)=>{let r=iC(this.tay[t],e);r&&this.#t(t,n,r,`thoi`)};for(let r of this.cong)this.#t(r,t[0],3*e,`cong`),n(r,t[0]);t.length===4?(this.#t(t[3],t[0],2*e,`bet`),this.#t(t[2],t[1],e,`ba`),n(t[3],t[0])):t.length===3?(this.#t(t[2],t[0],e,`bet`),n(t[2],t[0])):t.length===2&&this.tay[t[1]].length&&n(t[1],t[0]),this.#i()}#i(){this.xong=!0,this.dau=this.hang[0],this.doi=this.chip.map((e,t)=>e-this.dauVan[t])}},iC=(e,t)=>e.filter(e=>yS(e)===12).reduce((e,n)=>e+((n&3)>1?t:t/2),0),aC={le:1.12,leH:.937,mu:.931,doi:1.02,doiH:.85,ba:.8,baH:.6,sanh:.98,sanhN:0,sanhH:.35,raX:1.6,raCao:1.715,raDai:.1,nguong:-.049,heoSom:.156,heoMuon:.009,gap:.497,cao:.001,giuHang:1.2},oC=e=>{let t=e.cao/51;return e.loai===`le`?aC.le-aC.leH*t**aC.mu:e.loai===`doi`?aC.doi-aC.doiH*t:e.loai===`ba`?aC.ba-aC.baH*t:e.loai===`sanh`?Math.max(.05,aC.sanh-aC.sanhN*e.n-aC.sanhH*t):.05};function sC(e){let t=new Map,n=e=>{if(!e.length)return{x:0,bo:[]};let r=e.join();if(t.has(r))return t.get(r);let i=new Map;for(let t of e){let e=yS(t);i.has(e)?i.get(e).push(t):i.set(e,[t])}let a=yS(e[0]),o=i.get(a),s=[];for(let e=1;e<=o.length;e++)s.push(o.slice(0,e));if(a<12){let e=[];for(let t=a;t<12&&i.has(t);t++){let n=i.get(t);e.length>=2&&(s.push([...e,n[0]]),n.length>1&&s.push([...e,n[n.length-1]])),e.push(n[0])}let t=[];for(let e=a;e<12&&(i.get(e)?.length??0)>=2;e++)t.push(i.get(e)[0],i.get(e)[1]),t.length>=6&&s.push([...t])}let c=null;for(let t of s){let r=new Set(t),i=n(e.filter(e=>!r.has(e))),a=oC(SS(t))+i.x;(!c||a<c.x)&&(c={x:a,bo:[t,...i.bo]})}return t.set(r,c),c};return n(bS(e))}var cC=(e,t)=>{let n=new Set(t);return e.filter(e=>!n.has(e))};function lC(e){let t=Math.min(...e.so.filter((t,n)=>n!==e.ghe&&e.con[n])),n=[];if(e.ban){let r=sC(e.tay).x;for(let i of tC(e.tay)){let a=SS(i);if(!wS(a,e.ban.bo))continue;let o=cC(e.tay,i),s=Math.floor(a.cao/4)===12&&!CS(a),c=r-sC(o).x-aC.nguong;o.length||(c+=99),s&&(c-=o.length>6?aC.heoSom:aC.heoMuon),CS(a)&&(c+=1.6),t<=3&&(c+=aC.gap+(t===1&&a.loai===`le`?a.cao/51*.6:0)),c-=a.cao/51*aC.cao,n.push({la:i,d:c})}}else{let r=e.can3?tC(e.tay).filter(e=>e.includes(4)):[...sC(e.tay).bo,...t<=2?tC(e.tay):[]];for(let i of r){let r=SS(i),a=cC(e.tay,i),o=-sC(a).x*aC.raX-r.cao/51*aC.raCao+i.length*aC.raDai;a.length||(o+=99),CS(r)&&a.length>1&&(o-=aC.giuHang),r.loai===`le`&&t===1&&(o+=r.cao/51*3-4),r.loai===`doi`&&t===2&&(o+=r.cao/51*1.5-1.6),n.push({la:i,d:o})}}return n.sort((e,t)=>t.d-e.d)}var uC=class{constructor(e,t,n){Object.assign(this,{ghe:e,muc:t,rng:n})}danh(e){let t=lC(e);if(!t.length)return null;let n=this.muc.lech??0,r=t.map(e=>({...e,d:e.d+(this.rng()-.5)*n*6})).sort((e,t)=>t.d-e.d)[0];return!e.ban||r.d>0?r.la:null}chenNgang(e){return!e.ban||e.ban.ghe===this.ghe||e.luot===this.ghe?null:tC(e.tay).find(t=>TS(SS(t),e.ban.bo))??null}},dC=[`nuot`,`run`,`tayAo`,`gaiDau`,`thoTay`,`nghieng`],fC={heo:`có heo`,hang:`có hàng chặt heo`,rac:`bài rác`},pC={that:{heo:.045,hang:.17,rac:.07},nham:.0018,nhieu:.0085,nong:3,giaBo:[0,.12,.03,.08],giaBoLo:.22,ngoaiVi:.4,nghi:5,toiDa:4,soiThat:.72,soiSach:.22,noiThat:.02,noiXao:.004,tinMach:[.5,.75,.95]},mC={...pC,that:{at:.13,chung:.13,rac:.17},nham:.004,nhieu:.016,ngoaiVi:.55,nghi:4,toiDa:3},hC={...pC,that:{hang:.32,deu:.22,rac:.24},nham:.005,nhieu:.022,ngoaiVi:.55,nghi:3,toiDa:3},gC=e=>[e.heo?e.heo>1?`${e.heo} heo`:`heo`:``,e.tu?`tứ quý`:``,e.thong?`${e.thong} đôi thông`:``,e.rac?`bài rác`:``].filter(Boolean).join(`, `)||`không có gì`,_C={khoa:[`heo`,`hang`,`rac`],coGi:function(e){let t=Array(13).fill(0);for(let n of e)t[yS(n)]++;let n=0,r=0;for(let e=0;e<12;e++)n=t[e]>=2?n+1:0,r=Math.max(r,n);let i=t.slice(0,12).some(e=>e===4),a=t.slice(0,12).filter((e,n)=>e===1&&!(t[n-1]&&t[n-2])&&!(t[n-1]&&n+1<12&&t[n+1])&&!(n+2<12&&t[n+1]&&t[n+2])).length;return{heo:t[12],tu:i,thong:r>=3?r:0,hang:i||r>=3,rac:!t[12]&&!i&&r<3&&a>=3}}},vC=class{constructor(e,t=pC,n=_C){this.rng=e,this.P=t,this.K=n.khoa,this.coGi=n.coGi,this.tin=[0,...this.#e(t.tinMach)],this.doi()}#e(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(this.rng()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}doi(){this.nghia=[null,1,2,3].map(e=>{if(!e)return null;let t=this.#e(dC);return Object.fromEntries(this.K.map((e,n)=>[e,t[n]]))}),this.so={},this.mach=[],this.vanMoi()}vanMoi(){this.thay=[],this.truoc={},this.dem=[0,0,0,0],this.daSoi=[!1,!1,!1,!1],this.nhipSo=0,this.giaBo=this.P.giaBo.map(e=>this.rng()<e)}nhip({tay:e,con:t,luot:n=-1,nhin:r=0,heoTrenBan:i=!1}){let a=this.P,o=this.coGi,s=this.K[1];this.nhipSo++;for(let c of this.#e([1,2,3])){if(!t[c]||c===n||!e[c].length||this.dem[c]>=a.toiDa)continue;let l=o(e[c]),u=this.nghia[c];for(let e of this.#e(dC)){if(this.nhipSo-(this.truoc[`${c}${e}`]??-99)<a.nghi)continue;let t=Object.keys(u).find(t=>u[t]===e),n=t?l[t]?a.that[t]:t===s&&this.giaBo[c]?a.that[s]*a.giaBoLo:a.nham:a.nhieu;if(t===s&&i&&(l[s]||this.giaBo[c])&&(n*=a.nong),!(this.rng()>=n))return this.truoc[`${c}${e}`]=this.nhipSo,this.dem[c]++,r!==c&&this.rng()>=a.ngoaiVi?null:(this.thay.push({ghe:c,cc:e,co:l}),{ghe:c,cc:e})}}return null}soi(e,t){if(this.daSoi[e])return null;this.daSoi[e]=!0;let n=this.coGi(t),r=this.nghia[e],i=[this.K[1],this.K[0],this.K[2]].filter(e=>n[e]),a=``;if(i.length&&this.rng()<this.P.soiThat)a=r[i[0]];else if(this.giaBo[e]&&this.rng()<.6)a=r[this.K[1]];else if(this.rng()<this.P.soiSach){let e=dC.filter(e=>!Object.values(r).includes(e));a=e[Math.floor(this.rng()*e.length)]}return a&&this.thay.push({ghe:e,cc:a,co:n}),a}noiHo(e,t){let n=this.coGi(t);for(let e of this.#e(this.K))if(this.rng()<(n[e]?this.P.noiThat:this.P.noiXao))return e;return null}machLeo(){let e=[];for(let t of[1,2,3])for(let n of[1,2,3])if(t!==n)for(let r of this.K)this.mach.some(e=>e.ve===n&&e.m===r)||e.push({ai:t,ve:n,m:r});let t=this.mach.at(-1)?.ai,n=e.filter(e=>e.ai!==t),r=n.length?n:e;if(!r.length)return null;let i=r[Math.floor(this.rng()*r.length)],a=this.nghia[i.ve][i.m],o=dC.filter(e=>e!==a),s={...i,cc:this.rng()<this.tin[i.ai]?a:o[Math.floor(this.rng()*o.length)]};return this.mach.push(s),s}ketVan(){for(let{ghe:e,cc:t,co:n}of this.thay){let r=(this.so[e]??={})[t]??={lan:0,...Object.fromEntries(this.K.map(e=>[e,0]))};r.lan++;for(let e of this.K)n[e]&&r[e]++}let e=this.thay;return this.thay=[],e}};function yC(e){let t=new Map;return(n,r)=>{let i=t.get(n);if(!i?.con.length){let a=i?.cuoi;(i={con:[...r].sort(()=>e()-.5),cuoi:a}).con.length>1&&i.con.at(-1)===a&&i.con.unshift(i.con.pop()),t.set(n,i)}return i.cuoi=i.con.pop()}}var bC,xC,SC,CC=!1,wC={};function TC(){if(bC){bC.state!==`running`&&bC.resume();return}bC=new(window.AudioContext??window.webkitAudioContext),xC=bC.createGain(),xC.gain.value=CC?0:.5;let e=bC.createDynamicsCompressor();xC.connect(e).connect(bC.destination),SC=bC.createBuffer(1,bC.sampleRate*2,bC.sampleRate);let t=SC.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;nw(),bC.resume()}function EC(e){CC=e,xC&&xC.gain.setTargetAtTime(e?0:.5,bC.currentTime,.05)}document.addEventListener(`visibilitychange`,()=>{bC&&(document.hidden?bC.suspend():bC.resume())});var ew=(e,t,{t:n=0,loai:r=`sine`,to:i=.3,toi:a,lech:o=0}={})=>{let s=bC.createOscillator(),c=bC.createGain(),l=bC.createStereoPanner(),u=bC.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,u),a&&s.frequency.exponentialRampToValueAtTime(a,u+t),c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(i,u+.008),c.gain.exponentialRampToValueAtTime(1e-4,u+t),l.pan.value=o,s.connect(c).connect(l).connect(xC),s.start(u),s.stop(u+t+.02)},tw=(e,{t=0,f:n=2e3,q:r=1,to:i=.3,toi:a,lech:o=0,loai:s=`bandpass`}={})=>{let c=bC.createBufferSource(),l=bC.createBiquadFilter(),u=bC.createGain(),d=bC.createStereoPanner(),f=bC.currentTime+t;c.buffer=SC,c.loop=!0,l.type=s,l.frequency.setValueAtTime(n,f),a&&l.frequency.exponentialRampToValueAtTime(a,f+e),l.Q.value=r,u.gain.setValueAtTime(1e-4,f),u.gain.exponentialRampToValueAtTime(i,f+Math.min(.012,e/3)),u.gain.exponentialRampToValueAtTime(1e-4,f+e),d.pan.value=o,c.connect(l).connect(u).connect(d).connect(xC),c.start(f,Math.random()),c.stop(f+e+.02)};function nw(){let e=bC.createBufferSource(),t=bC.createBiquadFilter();wC.nen=bC.createGain(),e.buffer=SC,e.loop=!0,t.type=`lowpass`,t.frequency.value=260,wC.nen.gain.value=.05,e.connect(t).connect(wC.nen).connect(xC),e.start();let n=()=>{if(bC.state===`running`&&!CC&&!wC.toi){let e=2600+Math.random()*900,t=Math.random()*1.6-.8;for(let n=0;n<3;n++)ew(e,.09,{t:n*.13,toi:e*1.25,to:.018,lech:t})}else if(bC.state===`running`&&!CC)for(let e=0;e<5;e++)ew(4300,.03,{t:e*.055,to:.008,lech:.6});setTimeout(n,5e3+Math.random()*9e3)};n()}var rw=[0,-.75,0,.75],iw=(e,t)=>e+Math.random()*(t-e),aw=null,ow=[];function sw(){let e=bC.sampleRate,t=(t,n)=>{let r=bC.createBuffer(1,Math.ceil(e*t),e),i=r.getChannelData(0);n(i);let a=0;for(let e of i)a=Math.max(a,Math.abs(e));for(let e=0;e<i.length;e++)i[e]*=.9/a;return r},n=n=>t(n?.16:.12,t=>{let r=n?iw(1250,1900):iw(2300,3600),i=[1,1.47,2.09,2.56,3.39,4.08].map((t,i)=>({w:2*Math.PI*r*t*iw(.96,1.04)/e,a:iw(.35,1)/(1+i*(n?.9:.35)),t:e*iw(.006,n?.013:.024)/(1+i*.22),p:iw(0,6.28)})),a=2*Math.PI*iw(170,260)/e,o=e*iw(6e-4,.0016),s=0;for(let r=0;r<t.length;r++){let c=0;for(let e of i)c+=e.a*Math.exp(-r/e.t)*Math.sin(e.w*r+e.p);let l=Math.random()*2-1;s+=(l-s)*.5,c=c*Math.min(1,r/(e*3e-4))+l*1.6*Math.exp(-r/o)+s*.5*Math.exp(-r/(e*.006)),n&&(c+=1.7*Math.sin(a*r)*Math.exp(-r/(e*.014))),t[r]=c}});aw={ban:Array.from({length:7},()=>n(!0)),xu:Array.from({length:10},()=>n(!1)),truot:Array.from({length:4},()=>t(.34,e=>{let t=0,n=0,r=0,i=iw(.2,.34);for(let a=0;a<e.length;a++){let o=a/e.length,s=Math.random()*2-1;t+=(s-t)*i,n+=(t-n)*.05,Math.random()<.006&&(r=iw(.5,1)),r*=.985,e[a]=(t-n)*(.45+r)*Math.sin(Math.PI*o**.7)}}))}}function cw(e,{t=0,to:n=.2,cao:r=1,lech:i=0}){let a;do a=Math.floor(Math.random()*aw[e].length);while(ow.includes(e+a));ow.push(e+a),ow.length>3&&ow.shift();let o=bC.createBufferSource(),s=bC.createGain(),c=bC.createStereoPanner();o.buffer=aw[e][a],o.playbackRate.value=r*iw(.9,1.12),s.gain.value=n*2.1,c.pan.value=Math.max(-1,Math.min(1,i+iw(-.12,.12))),o.connect(s).connect(c).connect(xC),o.start(bC.currentTime+t)}function lw(e,t,n){aw??sw();let r=rw[e],i=n===`an`,a=Math.max(1,Math.min(16,t)),o=i?iw(.5,.75):.05+.028*a*iw(.8,1.3);cw(`truot`,{to:i?.2:iw(.1,.18),cao:iw(.8,1.2),lech:r}),i&&cw(`truot`,{t:.22,to:.14,lech:r});for(let e=0;e<a;e++){let t=.03+o*(e?Math.random()**1.3:0),n=iw(.12,.34)/Math.sqrt(1+a*.08),i=Math.random()<(a<3?.8:.4);cw(i?`ban`:`xu`,{t,to:n,lech:r});let s=iw(.045,.085);for(let e=0;e<+(Math.random()<.55)+(Math.random()<.3?2:0);e++)t+=s,s*=iw(.5,.7),n*=iw(.35,.55),cw(i?`ban`:`xu`,{t,to:n,cao:1.05,lech:r})}}var uw={nut:()=>ew(520,.06,{loai:`triangle`,to:.12}),chia:()=>{let e=.85+Math.random()*.3;tw(.09*e,{f:3200*e,toi:1500*e,to:.18+Math.random()*.08})},lat:()=>{tw(.07,{f:2600,to:.25}),ew(190,.06,{t:.05,to:.15})},chip:(e=0,t=3,n=`day`)=>lw(e,t,n),danhBai:(e=0,t=1,n=!1)=>{let r=rw[e]*.6,i=()=>.85+Math.random()*.3;tw(.07*i(),{f:1900*i(),toi:900*i(),to:.14,lech:r});for(let e=0;e<Math.min(4,t);e++)tw(.03*i(),{t:.03+e*.022*i(),f:2700*i(),q:.7,to:.2*i(),lech:r});ew((n?105:170)*i(),n?.16:.06,{t:.03,toi:70,to:n?.6:.2,lech:r}),n&&tw(.05,{t:.028,f:1300*i(),q:.5,to:.55,lech:r})},soat:()=>{for(let e=0;e<3;e++)tw(.045,{t:e*.036+Math.random()*.01,f:2500+Math.random()*1500,toi:1300,q:.8,to:.09+Math.random()*.06})},khan:()=>{tw(.5,{f:500,toi:1700,q:.5,to:.2}),tw(.2,{t:.42,f:900,toi:300,q:.5,to:.22})},chat:()=>{ew(70,.5,{toi:38,to:.6}),tw(.3,{f:700,toi:200,q:.4,to:.5}),[392,523,784].forEach((e,t)=>ew(e,.24,{t:.12+t*.07,loai:`square`,to:.07}))},go:e=>{for(let t of[0,.12])ew(150,.07,{t,toi:90,to:.3,lech:rw[e]})},bo:e=>tw(.16,{f:1400,toi:500,to:.16,lech:rw[e]}),bip:()=>{ew(220,.5,{loai:`sawtooth`,toi:110,to:.22}),ew(660,.35,{loai:`square`,toi:330,to:.1}),tw(.35,{f:900,to:.4,q:.6})},dung:()=>[523,659,784,1047].forEach((e,t)=>ew(e,.22,{t:t*.09,loai:`triangle`,to:.2})),sai:()=>[330,262,196].forEach((e,t)=>ew(e,.26,{t:t*.16,loai:`sawtooth`,to:.1})),thang:()=>[392,523,659,784,659,784,1047].forEach((e,t)=>ew(e,.28,{t:t*.11,loai:`triangle`,to:.2})),an:()=>{uw.chip(0,11,`an`),[523,784].forEach((e,t)=>ew(e,.2,{t:t*.1,loai:`triangle`,to:.14}))},cup:()=>{ew(120,.7,{loai:`sawtooth`,toi:30,to:.2}),tw(.08,{f:3e3,to:.35})},coDien:()=>{tw(.05,{f:4e3,to:.25}),ew(100,.5,{loai:`sawtooth`,to:.05})},sot:e=>{for(let t=0;t<4;t++)tw(.13,{t:t*.17+Math.random()*.05,f:2400+Math.random()*1200,to:.26,q:.8,lech:rw[e]})},meo:()=>{ew(520,.16,{loai:`triangle`,toi:900,to:.16,lech:-.5}),ew(900,.34,{t:.15,loai:`triangle`,toi:430,to:.16,lech:-.5})},soi:()=>ew(300,.4,{toi:420,to:.08})};function Y(e,...t){bC?.state===`running`&&!CC&&uw[e](...t)}function dw(e){if(bC?.state!==`running`||CC)return;let t=[0,330,165,400][e];for(let n=0;n<4;n++)ew(t*(.9+Math.random()*.35),.075,{t:n*.085,loai:e===2?`sawtooth`:`triangle`,to:e===2?.035:.06,lech:rw[e]})}function fw(e){if(bC?.state!==`running`||CC)return;let t=[0,392,196,494][e];for(let n=0;n<6;n++)ew(t*(1.2-n*.055+n%2*.05),.085,{t:n*.125,loai:e===2?`sawtooth`:`triangle`,to:(e===2?.035:.06)*(1-n*.1),lech:rw[e]})}function pw(e){if(bC?.state!==`running`||CC)return;let t=[0,330,165,400][e];for(let n=0;n<3;n++)ew(t*(1-n*.17),.2,{t:n*.2,loai:e===2?`sawtooth`:`triangle`,to:e===2?.035:.06,lech:rw[e]})}function mw(e){wC.toi=e}var hw=[`Út`,`Bà Tám`,`Chú Ba`,`Cô Tư`],gw=[`Nhất`,`Nhì`,`Ba`,`Bét`],_w=e=>e[0].toLowerCase()+e.slice(1),vw=yC(Math.random),yw={bo:[0,[`Bỏ, cho qua đó!`,`Khoan, bà nhịn đã.`,`Bà để dành!`,`Thôi, bà coi tụi bây đánh.`],[`Bỏ lượt.`,`Chưa tới lúc.`,`Cứ từ từ.`,`Qua.`],[`Bỏ.`,`Đi tiếp đi.`,`Hổng thèm chặn.`,`Nhường đó.`]],danh:[0,[`Nè, đỡ thử coi!`,`Bà ra nè!`,`Coi bà đánh nè!`,`Ăn miếng trầu cái đã… nè!`],[`Lá này vừa đẹp.`,`Đi con này.`,`Chắc cú.`,`Tính rồi mới ra.`],[`Đỡ đi.`,`Chặn thử coi.`,`Rồi sao?`,`Tới ai đó?`]],heo:[0,[`Heo nè, ai dám chặt?`,`Heo quay nóng hổi đây!`,`Né ra, heo bà tới!`],[`Heo. Tính kỹ rồi.`,`Heo. Chắc không ai chặt đâu.`,`Tới lúc thả heo.`],[`Heo đó. Sao?`,`Chặt đi, thử coi!`,`Heo nè, khóc chưa?`]],chat:[0,[`CHẶT! Heo quay tối nay!`,`Bà chờ nãy giờ nè!`],[`Chặt. Ghi sổ nghen.`,`Đợi mỗi con đó.`],[`Chặt nè! Khóc đi!`,`Dám ra heo với tui hả?`]],biChat:[0,[`Trời ơi con heo của bà!`,`Ác ôn! Ác ôn!`],[`Tính sai một nước…`,`Biết vậy giữ lại.`],[`Cái gì?! Chơi kỳ!`,`Nhớ mặt nghen!`]],cuoiChat:[0,[`Há há há! Cho chừa!`,`Trời đất ơi, vui quá xá!`,`Heo quay, bánh hỏi đâu?`],[`Hề hề. Đáng đời.`,`Ghi vô sổ: một con heo.`,`Cười đau cả bụng.`],[`Ha ha! Quê chưa?`,`Coi cái mặt kìa!`,`Chụp hình lại lẹ!`]],noi_heo:[0,[`Heo béo ghê ta… ủa, bà có nói gì đâu!`,`Tay bà hôm nay nặng ký lắm.`],[`Lá chót để dành.`,`Còn con này thì khỏi lo.`],[`Bài tui đẹp lắm nha.`,`Tui giữ con lớn nè.`]],noi_hang:[0,[`Ai có heo cứ ra, bà thương!`,`Bà thèm heo quay quá!`],[`Heo nên giữ kỹ nghen.`,`Ra heo coi chừng.`],[`Ra heo đi, tui năn nỉ đó.`,`Ai gan thì thả heo coi.`]],noi_rac:[0,[`Chia bài kiểu gì vầy nè!`,`Bài như lá đa.`],[`Ván này khó à.`,`Lẻ không à…`],[`Bài gì xấu hoắc.`,`Xui từ sáng tới giờ.`]],mach:[0,[`Bà nói nhỏ nghe: {ve} mà {cc} là {m} đó!`,`Suỵt! {ve} {cc} tức là {m}, bà rành quá!`],[`Để ý {ve}. {Cc} thì thường {m}.`,`{ve} {cc} là {m}. Tui đếm rồi.`],[`Mách cho nè: {ve} {cc} là {m}.`,`{ve} hả? {Cc} là {m} chớ gì.`]],ve:[0,[`Bà về rồi, tụi bây chơi tiếp!`],[`Xong. Đúng như tính.`],[`Tui về. Dễ ẹc!`]]},bw=[[`Hết bài trước là thắng`,`Mỗi người 13 lá. Đánh lá lẻ, đôi, ba lá, tứ quý, sảnh (từ 3 lá liền nhau) hoặc đôi thông. Người sau phải ra <b>cùng kiểu, lớn hơn</b>, không thì bỏ lượt và chờ hết vòng.`],[`Lá nào lớn?`,`3 nhỏ nhất, rồi lên tới A, <b>heo (lá 2) lớn nhất</b>. Cùng số thì so chất: ♠ &lt; ♣ &lt; ♦ &lt; ♥. Heo không nằm trong sảnh. Ván đầu ai có 3♠ đi trước, sau đó ai về nhất đi trước.`],[`Chặt heo`,`<b>3 đôi thông</b> chặt một heo. <b>Tứ quý</b> chặt một heo, đôi heo và 3 đôi thông. <b>4 đôi thông</b> chặt hết mấy thứ đó, khỏi chờ tới lượt. Bị chặt thì đền: heo đen nửa lần cược, heo đỏ một lần. Chặt chồng thì người bị chặt cuối chịu hết.`],[`Tính tiền`,`Bét đền Nhất 2 lần cược, Ba đền Nhì 1 lần. Còn heo trên tay lúc thua thì đền thêm. Chưa đánh được lá nào mà có người về là <b>cóng</b>, đền 3 lần. Được chia sảnh rồng, tứ quý heo, 6 đôi hay 5 đôi thông thì ăn trắng.`],[`Nhìn mặt đoán bài`,`Ai cũng có tật: <b>có heo</b>, <b>có hàng</b> hay <b>bài rác</b> thì hay làm một cử chỉ riêng. Chạm vào người để ngắm, <b>giữ 2 giây</b> để nhìn chằm chằm, kéo để nhìn quanh. Có cử chỉ chẳng nghĩa gì, có người giả bộ, lời mách chưa chắc thiệt. Hết ván sự thật vô <b>Sổ tật</b>. Ván 5 cả bàn đổi tật!`]];function xw({san:e,mh:t,luu:n,ghi:r,veSanh:a,doiKhan:o}){let s=e.tl,c=new rC,l=[null,...[1,2,3].map(e=>new uC(e,y[n.muc]??y.vua,i))],u=!0,d=!1,f=!1,p=null,m=[``,``,``,``],h=0,g=!1,v=0,b=null,x=!1,S=null,C=null,w=null,T=new vC(Math.random),E=[0,0,0,0],D=0,O=()=>{D=0,e.ngam=e.can=0,e.huong=[0,0],I()},k=e=>{D=performance.now()+e};n.tl??={tran:0,thang:0,daDay:!1};let A=!1,j=null,M=e=>A?0:Promise.race([E[e],new Promise(e=>{j=e})]),N=(n=g)=>{g=n,e.toc=d||g?0:A?14:f?3:1,t.tua(f||A)},ee=e=>{let t=p;p=null,t?.(e)},P=()=>new Promise(e=>{p=e,I()}),te=(e,n,r=1)=>{e&&Math.random()<r&&(t.noi(e,vw(n+e,yw[n][e]),1900),dw(e))},ne=(n,r)=>{E[n]=Promise.resolve(E[n]).then(()=>!u||c.xong?0:(t.chuY(n),e.cuChi(n,r)))},F=()=>[0,1,2,3].map(e=>c.con(e)),re=()=>{let t=T.nhip({tay:c.tay,con:F(),luot:c.luot,nhin:e.ngam,heoTrenBan:!!c.ban&&Math.floor(c.ban.bo.cao/4)===12});if(t){ne(t.ghe,t.cc);return}let n=1+Math.floor(Math.random()*3),r=c.con(n)&&n!==c.luot&&T.noiHo(n,c.tay[n]);r&&te(n,`noi_${r}`)},ie=()=>{let e=T.machLeo();if(!e)return;let n=_[e.cc];t.noi(e.ai,vw(`mach`+e.ai,yw.mach[e.ai]).replace(`{ve}`,hw[e.ve]).replace(`{cc}`,n).replace(`{Cc}`,n[0].toUpperCase()+n.slice(1)).replace(`{m}`,fC[e.m]),4600),dw(e.ai)},ae=(e=`dong`)=>{let t=[1,2,3].flatMap(e=>Object.entries(T.so[e]??{}).sort((e,t)=>t[1].lan-e[1].lan).slice(0,4).map(([t,n],r)=>`<tr><td>${r?``:`<b>${hw[e]}</b>`}</td><td>${_[t]}</td><td class="n">${n.lan}</td>${[`heo`,`hang`,`rac`].map(e=>`<td class="n ${n[e]&&n[e]/n.lan>=.6?`nghi`:``}">${n[e]||`–`}</td>`).join(``)}</tr>`)),n=T.mach.slice(-3).map(e=>`${hw[e.ai]} mách: ${hw[e.ve]} ${_[e.cc]} là ${fC[e.m]}`).join(`. `);return`<h2>Sổ tật</h2>${t.length?`<table><tr><th></th><th>cử chỉ</th><th>thấy</th><th>có heo</th><th>có hàng</th><th>bài rác</th></tr>${t.join(``)}</table>`:`<p>Chưa ghi được gì. Hết ván bài ngửa ra thì sổ mới biết lúc đó ai có gì.</p>`}${n?`<p>${n}. Tin hay không tùy Út.</p>`:``}<div class="hang"><button data-v="${e}">Đóng</button></div>`},oe=t=>{e.ngam=e.ngam===t?0:t,e.can=0,e.huong=[0,0],D=0,e.ngam&&p&&k(5e3),I()},I=()=>{if(!u||!c.tay)return;let n=s.dangChon,r=n.length?c.danhDuoc(0,n):`Tới Út!`,i=!!p&&!c.xong;t.veTL({ngam:e.ngam,van:c.van,soVan:c.L.soVan,cuoc:c.cuoc,chip:c.chip,can:C?.g&&!c.xong&&!e.ngam?`<small>${hw[C.g]} đánh ${m[C.g]}</small><div>${C.la.map(sS).join(``)}</div>`:``,lam:m,luot:c.xong?-1:c.luot,bo:c.boLuot,hang:c.hang,cong:c.cong,xong:c.xong,toi:i,duoc:i&&!r,loi:i?r:``,bo_:n.length?ES(n):``,boDuoc:i&&(!!c.ban||x),conBai:c.tay[0].length>0,qua:c.hang.includes(0)&&!c.xong&&!A}),N()},se=()=>e.chip([...c.chip,0,0,0,0]),ce=async e=>{let t=c.tra.slice(e);t.length&&(Y(`chip`,t[0].toi,9,`an`),await se())},le=0,ue=async(n,r)=>{let i=++le,a=()=>u&&i===le;!e.ngam&&!w&&(t._yen=performance.now()+2800);for(let t=1;t<4;t++)t!==r&&e.nhin(t,r);if(r&&e.tam(r,`bat`),await e.nghi(.4),!a())return;r&&(e.tam(r,`nhan`),e.nhin(r,0),pw(r),setTimeout(()=>a()&&te(r,`biChat`),260));let o=[1,2,3].filter(e=>e!==r).sort((e,t)=>(t===n)-(e===n));for(let[t,n]of o.entries())if(e.tam(n,`cuoi`),fw(n),await e.nghi(.16+t*.1),!a())return;let s=o.filter(e=>e!==n);if(s.length&&te(s[Math.floor(Math.random()*s.length)],`cuoiChat`,.8),await e.nghi(.35),a()){for(let t of o)e.nhin(t,0);if(await e.nghi(1.6),a())for(let t=1;t<4;t++)e.tam(t,`thuong`)}};async function de(n,r){let i=c.tra.length,a=SS(r),o=CS(a)||Math.floor(a.cao/4)===12,l=c.danh(n,r);if(m=m.map((e,t)=>c.boLuot[t]?`bỏ lượt`:``),m[n]=_w(ES(r)),C={g:n,la:r},I(),n&&te(n,l.chat?`chat`:o?`heo`:`danh`,l.chat||o?1:.16),await s.danh(n,r,c.tay[n].length,{manh:o,chat:!!l.chat,keu:()=>{Y(`danhBai`,n,r.length,o),l.chat&&Y(`chat`)}}),l.chat){let e=l.chat;t.bao(`<b style="font-size:1.45em;color:#ffd257">${e.chong?`CHẶT CHỒNG!`:`CHẶT!`}</b><br>${hw[n]} chặt ${hw[e.chiu]}, ${h9(e.tien)}`,2500),await ue(n,e.chiu)}return(l.het&&c.hang.length<=3&&c.hang[c.hang.length-1-!!l.xong]===n||l.het&&c.hang[0]===n)&&(t.bao(`<b style="color:#ffd257">${hw[n]} về ${gw[c.hang.indexOf(n)].toLowerCase()}!</b>`,1900),n?te(n,`ve`):Y(`dung`),await e.nghi(.7)),I(),fe(l,i)}async function fe(t,n){t.hetVong&&(C=null,await e.nghi(.45),c.tra.length>n&&!c.xong&&await ce(n),c.xong||(Y(`soat`),await s.gom(),m=[``,``,``,``],I()))}let pe=()=>{for(let e=0;e<500&&!c.xong;e++){let e=c.ban&&[1,2,3].find(e=>e!==c.luot&&c.con(e)&&l[e].chenNgang(c.xem(e)));if(e){c.danh(e,l[e].chenNgang(c.xem(e)));continue}let t=c.luot,n=l[t].danh(c.xem(t));n?c.danh(t,n):c.bo(t)}};async function me(){if(A=!1,m=[``,``,``,``],C=null,s.don(),c.vanMoi(),c.van===5?T.doi():T.vanMoi(),e.gio(Math.max(0,Math.min(1,(c.van-3)/4))),mw(c.van>=7),I(),await se(),c.van===c.L.soVan&&t.bao(`<b style="color:#ffd257">Ván chót!</b> Cược gấp đôi.`,2400),Y(`chia`),await s.chia(c.tay[0],()=>Y(`chia`)),u){if(c.trang){let n=c.trang.ghe;t.bao(`<b style="font-size:1.4em;color:#ffd257">ĂN TRẮNG!</b><br>${hw[n]} được chia ${_w(c.trang.ten)}`,3600),Y(n?`chat`:`thang`),n&&te(n,`ve`),await e.nghi(2.4)}else c.can3?t.bao(c.luot?`${hw[c.luot]} có 3♠, đi trước`:`Út đi trước, phải ra lá 3♠`,2600):c.van!==5&&t.bao(`${hw[c.luot]} ${c.luot?``:`được `}ra bài trước`,1800),c.van===5&&t.bao(`<b style="color:#ffd257">Nửa trận rồi, cả bàn đổi tật!</b><br>Sổ cũ hết xài.`,3e3),ie();for(;u&&!c.xong;){if(A){pe(),m=[``,``,``,``],C=null,t.im(),t.bao(``),await s.gom();break}let n=c.luot;for(let t=1;t<4;t++)e.nhin(t,c.con(n)&&n!==t?n:-1);if(re(),c.ban){let e=[1,2,3].find(e=>e!==n&&c.con(e)&&l[e].chenNgang(c.xem(e)));if(e){if(await M(e),!u)return;if(A)continue;await de(e,l[e].chenNgang(c.xem(e)));continue}if(n&&c.con(0)&&c.ban.ghe&&tC(c.tay[0]).some(e=>TS(SS(e),c.ban.bo))&&!x){x=!0,f=!1,t.bao(`Út có <b style="color:#ffd257">4 đôi thông</b>, chặt ngang được!`,3200),s.chon(tC(c.tay[0]).find(e=>TS(SS(e),c.ban.bo)));let e=await P();if(!u)return;if(e?.la){x=!1,await de(0,e.la);continue}s.chon([])}}if(n){if(I(),await e.nghi(.45+Math.random()*.55+(c.ban?0:.25)),!u||(await M(n),!u))return;if(A)continue;let t=l[n].danh(c.xem(n));t?await de(n,t):await he(n)}else{f=!1,h=0,x=!1;let n=lC(c.xem(0)).length;if(c.ban&&!n){if(t.bao(`Không có bài chặn`,1500),I(),await e.nghi(.75),!u)return;await he(0);continue}e.ngam&&!w&&oe(0),w||(e.huong=[0,0]),Y(`go`,0);let r=await P();if(!u)return;r?.la?await de(0,r.la):(s.chon([]),await he(0))}}if(u){for(let t=1;t<4;t++)e.nhin(t,-1);f=A,A=!1,I(),await e.nghi(.5),await ce(0),f=!1,N(),u&&await ge()}}}async function he(t){let n=c.tra.length,r=c.bo(t);m[t]=`bỏ lượt`,I(),te(t,`bo`,.22),t?(s.goBan(t),await e.nghi(.14),Y(`go`,t)):Y(`bo`,0),await e.nghi(.2),await fe(r,n)}async function ge(){e.ngam=e.can=0,e.huong=[0,0],t.vong(1,0),w=null;let n=c.trang?[]:T.ketVan(),r=[1,2,3].map(e=>{let t=n.filter(t=>t.ghe===e);return t.length?`<b>${hw[e]}</b> ${[...new Set(t.map(e=>`${_[e.cc]} lúc ${/^(không|bài)/.test(gC(e.co))?``:`đang có `}<b class="nghi">${gC(e.co)}</b>`))].slice(-2).join(`, `)}`:``}).filter(Boolean),i=c.doi[0];for(let t=1;t<4;t++)le++,e.tam(t,c.doi[t]<0?`nhan`:c.doi[t]>0?`cuoi`:`thuong`);Y(i>0?`dung`:i<0?`sai`:`go`,0);let a=c.trang?[c.trang.ghe,...[0,1,2,3].filter(e=>e!==c.trang.ghe)]:[...c.hang,...c.cong],o={trang:`bị ăn trắng`,cong:`cóng`,bet:`về bét`,ba:`về chót hai`,chat:`bị chặt`,thoi:`thối heo`},s=c.tra.map(e=>`${hw[e.tu]} ${e.vi===`bet`&&c.hang.length<4?`về sau`:e.vi===`ba`?`về ba`:o[e.vi]}, đền ${hw[e.toi]} ${h9(e.x)}`);t.khung(`<h2>${c.trang?`${hw[c.trang.ghe]} ăn trắng: ${c.trang.ten}`:`${hw[c.hang[0]]} về nhất!`}</h2><table class="tlket">${a.map((e,t)=>`<tr><td>${c.trang?t?``:`Nhất`:c.cong.includes(e)?`Cóng`:gw[t]}</td><td><b>${hw[e]}</b></td><td class="${c.doi[e]>0?`duong`:c.doi[e]?`am`:``}">${c.doi[e]>0?`+`:``}${c.doi[e]?h9(c.doi[e]):`huề`}</td><td class="con">${c.trang?``:c.tay[e].map(sS).join(``)}</td></tr>`).join(``)}</table><p class="nhon">${s.join(`. `)}.${r.length?`<br>Hồi nãy ${r.join(`; `)}.`:``}</p><div class="hang"><button class="phu2" data-v="khan">Đổi khăn xả xui</button><button data-v="tiep">${c.hetTran?`Xem kết quả`:`Ván tiếp`}</button></div>`),await new Promise(e=>{p=e,p.ket=!0}),t.khung(``);for(let t=1;t<4;t++)e.tam(t,`thuong`)}let _e=()=>{let[e,n]=bw[v];t.khung(`<h2>${e}</h2><p>${n}</p><p>${bw.map((e,t)=>t===v?`●`:`○`).join(` `)}</p><div class="hang"><button class="phu2" data-v="luatThoi">${b?`Bỏ qua`:`Đóng`}</button><button data-v="luatTiep">${v===bw.length-1?`Vô bàn!`:`Tiếp`}</button></div>`)},ve=(t,n)=>{let r=0,i=1e9;for(let[a,o,s,c,l,u]of e.vung())if(a===`mat`&&t>=s-8&&t<=l+8&&n>=c-8&&n<=u+8){let e=Math.hypot((s+l)/2-t,(c+u)/2-n);e<i&&(i=e,r=o)}return r},ye=e.r.domElement,be=n=>{if(!u||d||t.phuMo||c.xong)return;let r=s.laTai(n.clientX,n.clientY);if(r!=null){e.ngam&&oe(0);let t=!s.dangChon.includes(r);S={co:t,qua:new Set([r])},s.lat(r,t),Y(`lat`),ye.setPointerCapture(n.pointerId),I()}else w={x:n.clientX,y:n.clientY,h:[...e.huong],ai:ve(n.clientX,n.clientY),t:performance.now()},ye.setPointerCapture(n.pointerId)},xe=t=>{if(w){let n=t.clientX-w.x,r=t.clientY-w.y;!w.keo&&Math.hypot(n,r)>12&&(w.keo=!0),w.keo&&!w.soi&&(e.huong=[Math.max(-.75,Math.min(.75,w.h[0]+n/innerWidth*1.3)),Math.max(-.35,Math.min(.4,w.h[1]+r/innerHeight*.8))]);return}if(!S)return;let n=s.laTai(t.clientX,t.clientY);n==null||S.qua.has(n)||(S.qua.add(n),s.lat(n,S.co),Y(`lat`),I())},L=()=>{if(S=null,!w)return;let n=w;if(w=null,t.vong(1,0),e.can=0,n.keo||n.soi)return k(n.soi?2400:3500);n.ai?oe(n.ai):e.ngam||Math.hypot(...e.huong)>.02?(e.ngam=0,e.huong=[0,0],I()):!p&&!c.xong&&(f=!0,N())};ye.addEventListener(`pointerdown`,be),ye.addEventListener(`pointermove`,xe),ye.addEventListener(`pointerup`,L),ye.addEventListener(`pointercancel`,L);let Se=e=>{if(t.phuMo||e.repeat)return;if(`123`.includes(e.key)&&!c.xong)return oe(+e.key);let n={Enter:`danhTL`," ":`boTL`,g:`goiY`}[e.key],r=n&&t.hien(n);r&&(e.preventDefault(),r.click())};addEventListener(`keydown`,Se);let Ce={nhip:N,khung(){if(D&&!w&&!d&&performance.now()>D&&O(),!w||w.keo||!w.ai||w.soi||d||c.xong||!c.lich)return;let n=(performance.now()-w.t)/1e3-.35,r=w.ai;if(n<=0)return;if(T.daSoi[r]||!c.con(r)){w.soi=!0,t.bao(c.con(r)?`Ván này nhìn chằm chằm người này rồi.`:`Người này về rồi.`);return}if(e.ngam!==r&&(e.ngam=r,I()),e.can=Math.min(1,n/.8),t.vong(r,n/1.65),n<=1.65)return;w.soi=!0,t.vong(1,0);let i=T.soi(r,c.tay[r]);Y(`soi`),t.bao(i?`${hw[r]}: <b style="color:#ffd257">${_[i]}</b>`:`${hw[r]} tỉnh bơ, không thấy gì lạ.`,2600),i&&ne(r,i)},bam(i,a){if(i===`danhTL`){let t=s.dangChon;return p&&!c.danhDuoc(0,t)&&(e.ngam=e.can=0,e.huong=[0,0],ee({la:t})),!0}if(i===`boTL`)return p&&(c.ban||x)&&ee({}),!0;if(i===`goiY`){let e=x?[]:lC(c.xem(0));return e.length&&(s.chon(e[h++%Math.min(6,e.length)].la),I()),!0}if(i===`boQua`)return c.hang.includes(0)&&!c.xong&&(A=!0,j?.(),I()),!0;if(i===`tiep`)return ee(null),!0;if(i===`dung`)return d=!0,N(),t.khung(`<h2>Tạm dừng</h2><div class="hang"><button data-v="dong">Chơi tiếp</button><button class="phu2" data-v="soTL">Sổ tật</button><button class="phu2" data-v="luat">Luật chơi</button><button class="phu2" data-v="khan">Đổi khăn xả xui</button><button class="phu2" data-v="tieng">${n.tat?`Bật`:`Tắt`} tiếng</button><button class="phu2" data-v="nha">Bỏ trận</button></div>`),!0;if(i===`dong`)return p?.ket||(d=!1,t.khung(``),I(),N()),!0;if(i===`tieng`)return n.tat=!n.tat,EC(n.tat),r(),Ce.bam(`dung`);if(i===`luat`)return v=0,_e(),!0;if(i===`luatTiep`&&v<bw.length-1)return v++,_e(),!0;if(i===`luatTiep`||i===`luatThoi`){if(n.tl.daDay=!0,r(),b){t.khung(``);let e=b;b=null,e()}else Ce.bam(`dong`);return!0}return i===`soTL`?(t.khung(ae()),!0):i===`nguoi`&&(!c.xong&&!d&&oe(+a),!0)},dong(){u=!1,d=f=!1,w=null,e.ngam=e.can=0,e.huong=[0,0],t.vong(1,0),e.toc=1,t.tua(!1),s.dongLai(),t.tl(!1),t.ban(!1),t.im(),ye.removeEventListener(`pointerdown`,be),ye.removeEventListener(`pointermove`,xe),ye.removeEventListener(`pointerup`,L),ye.removeEventListener(`pointercancel`,L),removeEventListener(`keydown`,Se),ee(null)},b:c,tat:T,dienChat:ue};return async function(){for(s.mo(),t.ban(!0),t.tl(!0),n.tl.daDay&&n.tl.daTat||await new Promise(e=>{b=e,v=n.tl.daDay?bw.length-1:0,n.tl.daTat=!0,_e()});u&&!c.hetTran;)await me();if(!u)return;let e=c.chip.map((e,t)=>[e,t]).sort((e,t)=>t[0]-e[0]),i=c.chip[0]===e[0][0];n.tl.tran++,i&&n.tl.thang++,r(),Y(i?`thang`:`sai`),s.don(),t.ban(!1),t.khung(`<h2>${i?`Út ăn cả hẻm!`:c.chip[0]?`Hết trận rồi`:`Út cháy túi!`}</h2><table>${e.map(([e,t],n)=>`<tr><td>${n+1}</td><td><b>${hw[t]}</b></td><td>${h9(e)}</td></tr>`).join(``)}</table><p>Tiến Lên: đã chơi ${n.tl.tran} trận, thắng ${n.tl.thang}.</p><div class="hang"><button class="phu2" data-v="nha">Đổi món khác</button><button data-v="vaoTL">Trận nữa!</button></div>`)}(),Ce}var Sw={chip:1e3,soVan:8,cuoc:20,cuocChot:2,sapHam:2,sapLang:3,keo:2},Cw=[`Chi đầu`,`Chi giữa`,`Chi cuối`],ww=[5,5,3],Tw=3,Ew=6,eT=7,tT=8;function nT(e,t){let n=t>>20;return e===2?n===Tw?3:1:n===tT?e?10:5:n===eT?e?8:4:e&&n===Ew?2:1}var rT=e=>{let[t,n,r]=e.map(p);return t<n||n<r};function iT(t){let n=p(t),r=e[n>>16&15],i=e[n>>12&15];return[`Mậu thầu ${r}`,`Đôi ${r}`,`Thú ${r} ${i}`,`Xám ${r}`,`Sảnh ${r}`,`Thùng ${r}`,`Cù lũ ${r}`,`Tứ quý ${r}`,`Thùng phá sảnh`][n>>20]}function aT(e){let t=Array(13).fill(0),n=[0,0,0,0];for(let r of e)t[r>>2]++,n[r&3]++;if(t.every(e=>e===1))return n.includes(13)?{ten:`Rồng đồng hoa`,an:26}:{ten:`Sảnh rồng`,an:13};if(n[0]+n[1]===13||n[2]+n[3]===13)return{ten:`Đồng màu`,an:10};let r=t.reduce((e,t)=>e+(t>>1),0),i=t.filter(e=>e&1);if(r===6)return i.length===1&&t.some(e=>e===3)?{ten:`Năm đôi một xám`,an:8}:{ten:`Lục phé bôn`,an:6};let a=n.filter(Boolean).sort((e,t)=>e-t).join();return[`3,5,5`,`3,10`,`5,8`,`13`].includes(a)?{ten:`Ba thùng`,an:6}:lT(t)?{ten:`Ba sảnh`,an:6}:null}var oT=e=>[...Array.from({length:14-e},(t,n)=>Array.from({length:e},(e,t)=>n+t)),[12,...Array.from({length:e-1},(e,t)=>t)]],sT=oT(5),cT=oT(3);function lT(e){let t=(t,n)=>t.every(t=>e[t]>0)&&(t.forEach(t=>{e[t]--}),n()||(t.forEach(t=>{e[t]++}),!1));e=[...e];for(let e of cT)if(t(e,()=>sT.some(e=>t(e,()=>sT.some(e=>t(e,()=>!0))))))return!0;return!1}function uT(e,t){if(e.mau||t.mau)return{chi:null,sap:0,tong:(e.mau?.an??0)>(t.mau?.an??0)?e.mau.an:(e.mau?.an??0)<(t.mau?.an??0)?-t.mau.an:0};if(e.lung||t.lung){if(e.lung&&t.lung)return{chi:null,sap:0,tong:0};let n=e=>e.d.reduce((e,t,n)=>e+nT(n,t),0);return e.lung?{chi:t.d.map((e,t)=>-nT(t,e)),sap:-1,tong:-n(t)}:{chi:e.d.map((e,t)=>nT(t,e)),sap:1,tong:n(e)}}let n=e.d.map((e,n)=>e>t.d[n]?nT(n,e):e<t.d[n]?-nT(n,t.d[n]):0);return{chi:n,sap:n.every(e=>e>0)?1:n.every(e=>e<0)?-1:0,tong:n[0]+n[1]+n[2]}}var dT=class{constructor({luat:e=Sw,nguyen:t,chip:n}={}){this.L=e,this.nguyen=t,this.chip=n??[,,,,].fill(e.chip),this.van=0}get cuoc(){return this.L.cuoc*(this.van===this.L.soVan?this.L.cuocChot:1)}get hetTran(){return this.xong&&(this.van>=this.L.soVan||this.chip.some(e=>e<=0))}vanMoi(e){let t=e??o(this.nguyen);return this.van++,this.tay=[0,1,2,3].map(e=>t.slice(e*13,e*13+13).sort((e,t)=>(t>>2)-(e>>2)||t-e)),this.chi=[null,null,null,null],this.mau=this.tay.map(aT),this.keo=[-1,-1,-1,-1],this.xong=!1,this.dauVan=[...this.chip],this}xep(e,t){let n=t.flat();if(t.length!==3||t.some((e,t)=>e.length!==ww[t])||new Set(n).size!==13||!n.every(t=>this.tay[e].includes(t)))throw Error(`Xếp chưa đủ ba chi`);this.chi[e]=t.map(e=>[...e])}datKeo(e,t){if(t>=0&&(t===e||t>3))throw Error(`Kèo sai người`);this.keo[e]=t}coKeo(e,t){return this.keo[e]===t||this.keo[t]===e}so(){if(this.chi.some(e=>!e))throw Error(`Có người chưa xếp xong`);let e=this.chi.map((e,t)=>({d:e.map(p),lung:!this.mau[t]&&rT(e),mau:this.mau[t]})),t=this.L;this.o=e,this.cap=[];for(let t=0;t<4;t++)for(let n=t+1;n<4;n++)this.cap.push({i:t,j:n,...uT(e[t],e[n])});let n=e=>this.cap.filter(t=>t.i===e&&t.sap>0||t.j===e&&t.sap<0).length;this.sapLang=[0,1,2,3].find(t=>!e[t].mau&&n(t)===3)??-1;for(let e of this.cap){let n=e.tong>0?e.i:e.j;e.nhan=(e.sap?this.sapLang===n?t.sapLang:t.sapHam:1)*(this.coKeo(e.i,e.j)?t.keo:1),e.so=e.tong*e.nhan,e.keo=this.coKeo(e.i,e.j)}this.rong=[0,0,0,0];for(let e of this.cap)this.rong[e.i]+=e.so*this.cuoc,this.rong[e.j]-=e.so*this.cuoc;let r=this.rong.map((e,t)=>e<0?Math.min(-e,this.chip[t]):0),i=r.reduce((e,t)=>e+t,0),a=this.rong.reduce((e,t)=>e+Math.max(0,t),0),o=this.rong.map(e=>e>0?i===a?e:Math.floor(i*e/a/10)*10:0);return i&&(o[this.rong.indexOf(Math.max(...this.rong))]+=i-o.reduce((e,t)=>e+t,0)),this.chip=this.chip.map((e,t)=>e-r[t]+o[t]),this.doi=this.chip.map((e,t)=>e-this.dauVan[t]),this.xong=!0,this}anChi(e,t){return this.cap.reduce((n,r)=>n+(!r.chi||r.i!==e&&r.j!==e?0:(r.i===e?r.chi[t]:-r.chi[t])*(r.keo?this.L.keo:1)),0)}},fT=[[1684768,2164224,2363392,2427392,2494464,2557440,2565632,2623744,2633984,2692352,2720256,2766592,3756544,4390912,4456448,4521984,4587520,4587520,4653056,4653056,4718592,4718592,4718592,4784128,4784128,4849664,4849664,4915200,4915200,4980736,4980736,5727282,5796641,5857808,5866784,5923617,5928497,5932833,5936724,5985056,5993520,5997840,6001953,6002704,6006048,6006628,6007124,6054944,6059331,6063698,6067728,6068068,6071312,6071889,6072434,6072693,6075986,6076497,6076754,6077010,6295552,6316032,6356992,6373376,6393856,6438912,6455296,6496256,6524928,6557696,6561792,6582272,6623232,6643712,6688768,6705152,6758400,6766592,6787072,6823936,6840320,6885376,6893568,6909952,6950912,6967296,7012352,7024640,7053312,7086080,7098368,7360512,7626752,7888896,8163328,8912896],[754704,816434,1074480,1201152,1275168,1343744,1409824,1470976,1528320,1581312,1602336,1659408,1668352,1720848,1729536,1734176,1738528,1786112,1794848,1798672,1802496,1807648,1812480,1856512,1860368,1865232,1872640,1877552,1881104,1881904,2163712,2233088,2298368,2303744,2360832,2369792,2425856,2434560,2441216,2492160,2502912,2507520,2511872,2562048,2570496,2576384,2580992,2624e3,2633728,2638336,2646272,2688512,2699520,2707456,2712320,2753024,2761472,2772992,2781696,2819072,2827520,2842624,2891776,3183360,3249920,3315200,3429120,3506432,3624960,3744e3,3891712,4390912,4390912,4456448,4456448,4521984,4521984,4521984,4587520,4653056,4653056,4718592,4718592,4784128,4849664,4915200,4915200,4980736,5792784,5862979,5931792,5937265,6002496,6059314,6076516,6635520],[331776,462848,532480,545024,598272,611328,615680,620032,671744,675840,679936,688128,692736,693248,729088,737280,741632,749824,754176,754944,758016,758528,759552,762112,762880,763136,763904,764160,794624,806912,811008,815104,819200,820736,820992,823552,824832,825344,827904,828672,829184,829440,829696,831488,832256,833024,833280,833536,833792,833792,834048,834048,834048,1114112,1220608,1277952,1347584,1400832,1421312,1449984,1482752,1507328,1527808,1544192,1576960,1597440,1613824,1617920,1646592,1662976,1671168,1679360,1683456,1687552,1687552,1728512,1736704,1740800,1748992,1753088,1753088,1789952,1798144,1802240,1806336,1810432,1818624,1818624,1851392,1859584,1863680,1871872,1875968,1880064,1880064,3276800]];function pT(e,t){let n=fT[e],r=0,i=n.length;for(;r<i;){let e=r+i>>1;n[e]<t?r=e+1:i=e}let a=r;for(;a<n.length&&n[a]===t;)a++;return(r+a)/2/n.length}var mT=[];for(let e=0;e<8192;e++){let t=0;for(let n=e;n;n&=n-1)t++;t===5&&mT.push(e)}var hT=1.25;function gT(e){let t=t=>e.filter((e,n)=>t>>n&1),n=mT.map(e=>({m:e,d:p(t(e))})).sort((e,t)=>t.d-e.d);for(let e of n)e.p=pT(0,e.d),e.v=e.p*nT(0,e.d)-(1-e.p)*hT,e.p1=pT(1,e.d),e.v1=e.p1*nT(1,e.d)-(1-e.p1)*hT;let r=new Map,i=[];for(let e=0;e<n.length;e++){let a=n[e];for(let o=e;o<n.length;o++){let e=n[o];if(a.m&e.m)continue;let s=8191&~(a.m|e.m),c=r.get(s);if(!c){let e=p(t(s)),n=pT(2,e);r.set(s,c={m:s,d:e,p:n,v:n*nT(2,e)-(1-n)*hT})}c.d>e.d||i.push({a,b:e,c,x:a.v+e.v1+c.v+3*(a.p*e.p1*c.p-(1-a.p)*(1-e.p1)*(1-c.p))})}}return{la:t,ra:i}}var _T=(e,t)=>({chi:[e(t.a.m),e(t.b.m),e(t.c.m)],x:t.x});function vT(e,t=0,n=Math.random){let{la:r,ra:i}=gT(e),a=null,o=-1e9;for(let e of i){let r=e.x+(t?(n()-.5)*t:0);r>o&&(o=r,a=e)}return _T(r,a)}function yT(e){let{la:t,ra:n}=gT(e),r=e=>n.reduce((t,n)=>!t||e(n)>e(t)?n:t,null),i=[[`Đều ba chi`,r(e=>e.x)],[`Dồn chi cuối`,r(e=>e.c.d*.001+e.x)],[`Dồn chi đầu`,r(e=>e.a.d*.001+e.x)]],a=new Set;return i.filter(([,e])=>{let t=[e.a.d,e.b.d,e.c.d].join();return!a.has(t)&&a.add(t)}).map(([e,n])=>({ten:e,..._T(t,n)}))}function bT(e,t){let n=e.map(p),r=n.map((e,t)=>pT(t,e)),i=n.reduce((e,t,n)=>e+nT(n,t),0),a=(r[0]+r[1]+r[2])/3;return{hang:!!t||i>3,deu:!t&&i===3&&Math.min(...r)>.42,rac:!t&&i===3&&a<.36,manh:t?1:a+(i-3)*.04}}function xT(e,t,n,r){let i=.7+(r()-.5)*n*.6;return t.manh>i&&r()<.55?(e+1+Math.floor(r()*3))%4:-1}var ST=[`Út`,`Bà Tám`,`Chú Ba`,`Cô Tư`],CT=e=>`<b style="color:#ffd257">${e}</b>`,wT=e=>`<b style="font-size:1.45em;color:#ffd257">${e}</b>`,TT=e=>e[0].toUpperCase()+e.slice(1),ET=e=>`<td class="${e>0?`duong`:e?`am`:``}">${e>0?`+`:``}${e?h9(e):`huề`}</td>`,eE=(t,n=``)=>`<span class="lato${(t&3)>1?` do`:``}${n}">${e[t>>2]}<i>${`♠♣♦♥`[t&3]}︎</i></span>`;function tE(e){let{san:t,mh:n,luu:r,ghi:i,kho:a,LUAT:o,LOI:s,NGHIA:c,tat:l,T:u}=e,d=r[a]??={tran:0,thang:0,daDay:!1},f=yC(Math.random),p=[0,0,0,0],m=t.r.domElement,h={song:!0,dung:!1,tua:!1,cho:null,d:null,L:d},g=0,v=null,y=0,b=0,x=!1;h.nhay=!1,h.nhip=()=>{t.toc=h.dung?0:h.nhay?14:h.tua?3:1,n.tua(h.tua||h.nhay)},h.tra=e=>{let t=h.cho;h.cho=null,t?.(e)},h.hoi=()=>new Promise(t=>{h.cho=t,h.tua=h.nhay=!1,h.nhip(),e.ve()}),h.thang=()=>{y=0,t.ngam=t.can=0,t.huong=[0,0],e.ve()};let S=e=>{y=performance.now()+e};h.ngam=n=>{t.ngam=t.ngam===n?0:n,t.can=0,t.huong=[0,0],y=0,t.ngam&&h.cho&&S(5e3),e.ve()},h.cau=(e,t,r=1)=>{let i=s[t]?.[e];e&&i&&h.song&&Math.random()<r&&(n.noi(e,f(t+e,i),2e3),dw(e))};let C=(r,i)=>{p[r]=Promise.resolve(p[r]).then(()=>!h.song||e.xong()?0:(n.chuY(r),t.cuChi(r,i)))};h.doiTat=e=>p[e],h.nhipTat=e=>{let n=l.nhip({...e,nhin:t.ngam});if(n)return C(n.ghe,n.cc);let r=1+Math.floor(Math.random()*3),i=e.con[r]&&r!==e.luot&&l.noiHo(r,e.tay[r]);i&&h.cau(r,`noi_${i}`)},h.mach=()=>{let e=l.machLeo();if(!e)return;let t=_[e.cc];n.noi(e.ai,f(`mach`+e.ai,s.mach[e.ai]).replace(`{ve}`,ST[e.ve]).replace(`{cc}`,t).replace(`{Cc}`,TT(t)).replace(`{m}`,c[e.m]),4600),dw(e.ai)};let w=()=>{let e=[1,2,3].flatMap(e=>Object.entries(l.so[e]??{}).sort((e,t)=>t[1].lan-e[1].lan).slice(0,4).map(([t,n],r)=>`<tr><td>${r?``:`<b>${ST[e]}</b>`}</td><td>${_[t]}</td><td class="n">${n.lan}</td>${l.K.map(e=>`<td class="n ${n[e]&&n[e]/n.lan>=.6?`nghi`:``}">${n[e]||`–`}</td>`).join(``)}</tr>`)),t=l.mach.slice(-3).map(e=>`${ST[e.ai]} mách: ${ST[e.ve]} ${_[e.cc]} là ${c[e.m]}`).join(`. `);return`<h2>Sổ tật</h2>${e.length?`<table><tr><th></th><th>cử chỉ</th><th>thấy</th>${l.K.map(e=>`<th>${c[e]}</th>`).join(``)}</tr>${e.join(``)}</table>`:`<p>Chưa ghi được gì. Hết ván bài ngửa ra thì sổ mới biết lúc đó ai có gì.</p>`}${t?`<p>${t}. Tin hay không tùy Út.</p>`:``}<div class="hang"><button data-v="dong">Đóng</button></div>`};h.taTat=()=>{let e=l.ketVan();return[1,2,3].map(t=>{let n=e.filter(e=>e.ghe===t),r=new Map;for(let e of n){let t=l.K.filter(t=>e.co[t]).map(e=>c[e]),n=`${_[e.cc]} lúc <b class="nghi">${t.join(`, `)||`không có gì`}</b>`;r.set(n,(r.get(n)??0)+1)}return r.size?`<b>${ST[t]}</b> ${[...r].slice(-2).map(([e,t])=>e+(t>1?` (${t} lần)`:``)).join(`, `)}`:``}).filter(Boolean).join(`; `)},h.yenMat=()=>{b++;for(let e=1;e<4;e++)t.tam(e,`thuong`)},h.dienMat=async(e,r,i=`thua`,a=`cuoi`)=>{let o=++b,s=()=>h.song&&o===b;!t.ngam&&!h.d&&(n._yen=performance.now()+2800);for(let n of r)n&&e.length&&t.nhin(n,e[0]);for(let n of e)n&&t.tam(n,`bat`);if(await t.nghi(.4),!s())return;for(let[n,r]of e.filter(Boolean).entries())t.tam(r,`nhan`),t.nhin(r,0),pw(r),n||setTimeout(()=>s()&&h.cau(r,i),260);for(let[e,n]of r.filter(Boolean).entries())if(t.tam(n,`cuoi`),fw(n),await t.nghi(.16+e*.1),!s())return;let c=r.filter(Boolean);if(c.length&&h.cau(c[Math.floor(Math.random()*c.length)],a,.85),await t.nghi(.35),s()){for(let e of c)t.nhin(e,0);if(await t.nghi(1.5),s())for(let e=1;e<4;e++)t.tam(e,`thuong`)}};let T=()=>{let[e,t]=o[g];n.khung(`<h2>${e}</h2><p>${t}</p><p>${o.map((e,t)=>t===g?`●`:`○`).join(` `)}</p><div class="hang"><button class="phu2" data-v="luatThoi">${v?`Bỏ qua`:`Đóng`}</button><button data-v="luatTiep">${g===o.length-1?`Vô bàn!`:`Tiếp`}</button></div>`)};h.day=()=>d.daDay?null:new Promise(e=>{v=e,g=0,T()}),h.bangKet=async e=>{t.ngam=t.can=0,t.huong=[0,0],n.vong(1,0),h.d=null,h.tua=h.nhay=!1,h.nhip(),n.khung(e),await new Promise(e=>{h.cho=e,e.ket=!0}),n.khung(``),h.yenMat()},h.nutKet=e=>`<div class="hang"><button class="phu2" data-v="khan">Đổi khăn xả xui</button><button data-v="tiep">${e?`Xem kết quả`:`Ván tiếp`}</button></div>`,h.hetTran=t=>{let r=t.map((e,t)=>[e,t]).sort((e,t)=>t[0]-e[0]),a=t[0]===r[0][0];d.tran++,a&&d.thang++,i(),Y(a?`thang`:`sai`),u.don(),n.ban(!1),n.khung(`<h2>${a?`Út ăn cả hẻm!`:t[0]?`Hết trận rồi`:`Út cháy túi!`}</h2><table>${r.map(([e,t],n)=>`<tr><td>${n+1}</td><td><b>${ST[t]}</b></td><td>${h9(e)}</td></tr>`).join(``)}</table><p>${e.tenMon}: đã chơi ${d.tran} trận, thắng ${d.thang}.</p><div class="hang"><button class="phu2" data-v="nha">Đổi món khác</button><button data-v="${e.vao}">Trận nữa!</button></div>`)};let E=(e,n)=>{let r=0,i=1e9;for(let[a,o,s,c,l,u]of t.vung())if(a===`mat`&&e>=s-8&&e<=l+8&&n>=c-8&&n<=u+8){let t=Math.hypot((s+l)/2-e,(c+u)/2-n);t<i&&(i=t,r=o)}return r},D=r=>{!h.song||h.dung||n.phuMo||e.xong()||(m.setPointerCapture(r.pointerId),e.xuong(r.clientX,r.clientY)?x=!0:h.d={x:r.clientX,y:r.clientY,h:[...t.huong],ai:E(r.clientX,r.clientY),t:performance.now()})},O=n=>{let r=h.d;if(x)return void e.qua?.(n.clientX,n.clientY);if(!r)return;let i=n.clientX-r.x,a=n.clientY-r.y;!r.keo&&Math.hypot(i,a)>12&&(r.keo=!0),r.keo&&!r.soi&&(t.huong=[Math.max(-.75,Math.min(.75,r.h[0]+i/innerWidth*1.3)),Math.max(-.35,Math.min(.4,r.h[1]+a/innerHeight*.8))])},k=r=>{if(x){x=!1,e.buong?.(r.clientX,r.clientY);return}let i=h.d;if(i){if(h.d=null,n.vong(1,0),t.can=0,i.keo||i.soi)return S(i.soi?2400:3500);i.ai?h.ngam(i.ai):t.ngam||Math.hypot(...t.huong)>.02?h.thang():!h.cho&&!e.xong()&&(h.tua=!0,h.nhip())}},A=t=>{if(n.phuMo||t.repeat)return;if(`123`.includes(t.key)&&!e.xong())return h.ngam(+t.key);let r={Enter:`danhTL`," ":`boTL`,g:`goiY`}[t.key],i=r&&n.hien(r);i&&(t.preventDefault(),i.click())};return m.addEventListener(`pointerdown`,D),m.addEventListener(`pointermove`,O),m.addEventListener(`pointerup`,k),m.addEventListener(`pointercancel`,k),addEventListener(`keydown`,A),h.khung=()=>{let r=h.d;if(y&&!r&&!h.dung&&performance.now()>y&&h.thang(),!r||r.keo||!r.ai||r.soi||h.dung||e.xong())return;let i=(performance.now()-r.t)/1e3-.35,a=r.ai;if(i<=0)return;if(l.daSoi[a]||!e.con(a)){r.soi=!0,n.bao(e.con(a)?`Ván này nhìn chằm chằm người này rồi.`:`Người này bị loại rồi.`);return}if(t.ngam!==a&&(t.ngam=a,e.ve()),t.can=Math.min(1,i/.8),n.vong(a,i/1.65),i<=1.65)return;r.soi=!0,n.vong(1,0);let o=l.soi(a,e.tay(a));Y(`soi`),n.bao(o?`${ST[a]}: ${CT(_[o])}`:`${ST[a]} tỉnh bơ, không thấy gì lạ.`,2600),o&&C(a,o)},h.bam=(t,a)=>{if(t===`boQua`)return h.nhay=!0,h.nhip(),e.ve(),!0;if(t===`tiep`)return h.tra(null),!0;if(t===`dung`)return h.dung=!0,h.nhip(),n.khung(`<h2>Tạm dừng</h2><div class="hang"><button data-v="dong">Chơi tiếp</button><button class="phu2" data-v="soTL">Sổ tật</button><button class="phu2" data-v="luat">Luật chơi</button><button class="phu2" data-v="khan">Đổi khăn xả xui</button><button class="phu2" data-v="tieng">${r.tat?`Bật`:`Tắt`} tiếng</button><button class="phu2" data-v="nha">Bỏ trận</button></div>`),!0;if(t===`dong`)return h.cho?.ket||(h.dung=!1,n.khung(``),e.ve(),h.nhip()),!0;if(t===`tieng`)return r.tat=!r.tat,EC(r.tat),i(),h.bam(`dung`);if(t===`luat`)return g=0,T(),!0;if(t===`luatTiep`&&g<o.length-1)return g++,T(),!0;if(t===`luatTiep`||t===`luatThoi`){if(d.daDay=!0,i(),v){n.khung(``);let e=v;v=null,e()}else h.bam(`dong`);return!0}return t===`soTL`?(n.khung(w()),!0):t===`nguoi`&&(!e.xong()&&!h.dung&&h.ngam(+a),!0)},h.dong=()=>{h.song=h.dung=h.tua=h.nhay=!1,h.d=null,b++,t.ngam=t.can=0,t.huong=[0,0],n.vong(1,0),t.toc=1,n.tua(!1),n.tem([]),n.keoDoi(``),n.g.classList.remove(`khay`,`soBai`),u.dongLai(),n.tl(!1),n.ban(!1),n.im(),m.removeEventListener(`pointerdown`,D),m.removeEventListener(`pointermove`,O),m.removeEventListener(`pointerup`,k),m.removeEventListener(`pointercancel`,k),removeEventListener(`keydown`,A),h.tra(null)},h}var nE={deu:`đều ba chi`,hang:`có hàng to`,rac:`bài rác`},rE={de:5,vua:1.6,kho:0},iE={xong:[0,[`Bà xong rồi, lẹ lên con!`,`Xếp vầy là khéo lắm rồi.`,`Bà ngồi quạt chờ nè.`],[`Xong. Ba chi đâu ra đó.`,`Tui xếp xong rồi.`,`Từ từ, tui chờ được.`],[`Xong! Ai chậm vậy ta?`,`Tui xong nãy giờ.`,`Lẹ đi, buồn ngủ quá.`]],keo:[0,[`Bà chơi đôi với {ai}!`,`Kèo đôi, {ai} dám không?`],[`Tui bắt kèo đôi với {ai}.`,`Tính rồi, đôi với {ai}.`],[`{ai}, đôi luôn nha!`,`Chơi lớn với {ai} nè!`]],thua:[0,[`Trời ơi, thua sạch ba chi!`,`Ác ôn! Ba chi hổng ăn chi nào!`],[`Tính sai rồi…`,`Biết vậy dồn chi cuối.`],[`Cái gì?! Sập hả?`,`Bài gì kỳ cục!`]],cuoi:[0,[`Há há há! Sập hầm rồi!`,`Trời đất ơi, vui quá xá!`,`Bà cười rớt quạt luôn!`],[`Hề hề. Đáng đời.`,`Ghi vô sổ: sập hầm.`,`Cười đau cả bụng.`],[`Ha ha! Quê chưa?`,`Coi cái mặt kìa!`,`Chụp hình lại lẹ!`]],noi_hang:[0,[`Bài gì mà đẹp dữ… ủa, bà nói gì đâu!`,`Ván này ai cũng khóc cho coi!`],[`Ván này coi được à.`,`Hơi bị đẹp.`],[`Bài tui đẹp lắm nha.`,`Chuẩn bị tiền đi.`]],noi_deu:[0,[`Chi nào cũng ngon hết trơn!`,`Bài bà tròn vo.`],[`Chắc ba chi.`,`Đâu ra đó.`],[`Chi nào tui cũng chơi được.`,`Đều như vắt chanh.`]],noi_rac:[0,[`Chia bài kiểu gì vầy nè!`,`Bài như lá đa.`],[`Khó xếp à.`,`Lẻ không à…`],[`Bài gì xấu hoắc.`,`Xui từ sáng tới giờ.`]],mach:[0,[`Bà nói nhỏ nghe: {ve} mà {cc} là {m} đó!`,`Suỵt! {ve} {cc} tức là {m}, bà rành quá!`],[`Để ý {ve}. {Cc} thì thường {m}.`,`{ve} {cc} là {m}. Tui đếm rồi.`],[`Mách cho nè: {ve} {cc} là {m}.`,`{ve} hả? {Cc} là {m} chớ gì.`]]},aE=[[`Mười ba lá, ba chi`,`Xếp 13 lá lên khay: <b>chi đầu</b> 5 lá (hàng dưới) mạnh nhất, <b>chi giữa</b> 5 lá, <b>chi cuối</b> 3 lá (hàng trên) yếu nhất. Chạm hai lá để đổi chỗ, hoặc kéo lá này đè lên lá kia. Chi trên khay mà mạnh hơn chi dưới nó là <b>binh lủng</b>, phải xếp lại.`],[`Bài nào lớn?`,`Nhỏ tới lớn: mậu thầu, đôi, thú (hai đôi), xám (ba lá), sảnh, thùng, cù lũ, tứ quý, thùng phá sảnh. Chi cuối chỉ có mậu thầu, đôi và xám. A lớn nhất, nhưng A-2-3-4-5 là sảnh nhỏ nhất. Không so chất, bằng nhau thì huề.`],[`So từng chi`,`So với từng người, mỗi chi ăn thua một lần cược. Hàng khó ăn thêm: xám ở chi cuối ăn 3, cù lũ ở chi giữa ăn 2, tứ quý ăn 4 (chi giữa 8), thùng phá sảnh ăn 5 (chi giữa 10).`],[`Sập hầm, mậu binh`,`Thua một người cả ba chi là <b>sập hầm</b>, đền gấp đôi. Một người sập hầm cả bàn là <b>sập làng</b>, gấp ba. Chia ra mà có <b>sảnh rồng</b>, lục phé bôn (6 đôi), ba sảnh, ba thùng, đồng màu là <b>mậu binh</b>: ăn liền, khỏi so.`],[`Kèo đôi`,`Xếp xong, Út được chọn một người để bắt <b>kèo đôi</b>: ăn thua với người đó gấp đôi. Vậy nên phải nhìn mặt: ai <b>có hàng to</b>, <b>đều ba chi</b> hay <b>bài rác</b> thì hay làm một cử chỉ riêng. Chạm để ngắm, <b>giữ 2 giây</b> để nhìn chằm chằm. Có người giả bộ. Ván 5 cả bàn đổi tật!`]],oE=(e,t)=>{if(!t.length)return[];for(let n=-1;n<=13-t[0];n++){let r=[];for(let i=0;i<t[0];i++){let t=e.find(e=>e>>2===(n+i<0?12:n+i));if(t==null)break;r.push(t)}if(r.length<t[0])continue;let i=oE(e.filter(e=>!r.includes(e)),t.slice(1));if(i)return[r,...i]}return null},sE=(e,t)=>{let n=t.ten===`Ba sảnh`&&oE(e,[5,5,3]);if(n)return n;let r=[...e].sort((e,t)=>e-t);return t.ten===`Ba thùng`&&(r=[0,1,2,3].map(e=>r.filter(t=>(t&3)===e)).filter(e=>e.length).sort((e,t)=>(e.length%5==3)-(t.length%5==3)).flat()),[r.slice(0,5),r.slice(5,10),r.slice(10)]};function cE({san:e,mh:t,luu:n,ghi:r}){let a=e.tl,o=a.khay,s=new dT,c=rE[y[n.muc]?n.muc:`vua`]??1.6,l=new Map,u=new vC(Math.random,hC,{khoa:[`deu`,`hang`,`rac`],coGi:e=>l.get(e)}),d=[``,``,``,``],f=``,m=-1,h=0,g=null,_=null,v=!1,b=()=>!s.tay||f===`ket`||f===``,x=()=>{let e=o.chi;if(e.flat().some(e=>e==null))return[`chờ chia bài`,-1];let t=e.map(p);return t[0]<t[1]?[`Binh lủng!`,1]:t[1]<t[2]?[`Binh lủng!`,2]:[``,-1]},S=()=>{if(!C.song||!s.tay)return;t.g.classList.toggle(`khay`,f===`xep`||f===`chia`),t.g.classList.toggle(`soBai`,f===`so`&&a.gan);let n=f===`xep`&&!!C.cho&&!C.cho.ket,[r,i]=f===`xep`?x():[``,-1];_=f===`xep`&&o.chi.flat().every(e=>e!=null)?o.chi.map((e,t)=>({h:`${iT(e)}<small>${Cw[t]}${i===t?`, mạnh hơn ${Cw[t-1].toLowerCase()}`:``}</small>`,sai:i===t})):null,t.veTL({ngam:e.ngam,van:s.van,soVan:s.L.soVan,cuoc:s.cuoc,mot:`/chi`,chip:v?s.chip:s.dauVan,can:``,lam:d,luot:-1,bo:[!1,!1,!1,!1],hang:[],cong:[],xong:f!==`xep`,toi:n,duoc:n,loi:r,bo_:r?``:`nộp bài`,boDuoc:n,conBai:!0,qua:f===`so`&&!C.nhay,tenRa:`Xong`,tenQua:`Đổi hai chi`,tenGoi:`Xếp giùm`}),C.nhip()},C=tE({san:e,mh:t,luu:n,ghi:r,kho:`binh`,vao:`vaoBinh`,tenMon:`Bài Binh`,LUAT:aE,LOI:iE,NGHIA:nE,tat:u,T:a,xong:b,con:()=>!0,tay:e=>s.tay[e],ve:S,xuong:(t,n)=>f!==`xep`||!C.cho||!o.de(t,n)?!1:(e.ngam&&C.ngam(0),!0),qua:(e,t)=>o.qua(e,t),buong:()=>{o.tha()!==`thoi`&&Y(`lat`),S()}}),w=()=>e.chip([...s.chip,0,0,0,0]),T=e=>e?`<i class="${e>0?`an`:`mat`}">${e>0?`+`:``}${e}</i>`:`<i>±0</i>`,E=()=>f===`xep`&&_&&!e.ngam?_.map((e,t)=>{let[n,r,i]=o.diem(t);if(!i)return null;let a=n+150*Math.max(.92,Math.min(innerHeight/420,innerWidth/912,2.6))>innerWidth;return{x:a?innerWidth-8:n+6,y:r,h:e.h,k:`${a?`phai`:`trai`}${e.sai?` sai`:``}`}}).filter(Boolean):f===`so`&&m>=0?[0,1,2,3].map(e=>{let[t,n,r]=a.diemBo(e),i=s.mau[e];return r?{x:t,y:e?n-3:Math.min(n+3,innerHeight-26),k:`${e?`tren`:``}${(m>2?s.rong[e]===Math.max(...s.rong)&&s.rong[e]>0:!i&&s.anChi(e,m)>0&&s.anChi(e,m)===Math.max(...[0,1,2,3].map(e=>s.anChi(e,m))))?` nhat`:``}`,h:`${e?`<small>${ST[e]}${d[e]?`, ${d[e]}`:``}</small>`:``}${m>2?`Cả ván${T(s.rong[e]/s.cuoc)}${s.rong[e]?` chi`:``}`:i?i.ten:`${iT(s.chi[e][m])}${T(s.anChi(e,m))}`}`}:null}).filter(Boolean):[];async function D(){f=`xep`,h=0,g=null;let n=[0,...[1,2,3].map(()=>5+Math.random()*13)],r=0,i=1.6+Math.random(),c=C.hoi(),l=!1;c.then(()=>{l=!0}),(async()=>{for(;C.song&&!l;){if(await e.nghi(.5),l||!C.song)return;r+=.5;for(let e=1;e<4;e++)!d[e]&&r>n[e]&&(d[e]=`xếp xong`,a.goBan(e),Y(`go`,e),C.cau(e,`xong`,.6),S());r>i&&r<45&&(i=r+1.8+Math.random()*1.6,C.nhipTat({tay:s.tay,con:[!1,!0,!0,!0],luot:-1}))}})();let u=await c;C.song&&(s.xep(0,u.chi),t.bao(``),Y(`dung`),d=[``,`xếp xong`,`xếp xong`,`xếp xong`],o.hienRa(!1),f=`keo`,S())}async function O(){if(f=`keo`,S(),await e.nghi(.35),!C.song)return;t.keoDoi(`<div class="baiut">${s.mau[0]?`<span><small>MẬU BINH! ${s.mau[0].ten}, ăn mỗi người ${s.mau[0].an} chi, khỏi xếp</small>${s.chi[0].flat().map(e=>eE(e)).join(``)}</span>`:s.chi[0].map((e,t)=>`<span><small>${Cw[t]}: ${iT(e)}</small>${e.map(e=>eE(e)).join(``)}</span>`).join(``)}</div><p>Bắt kèo đôi với ai? Ăn thua với người đó gấp đôi.</p>${[1,2,3].map(e=>`<button data-v="keo" data-x="${e}">${ST[e]}</button>`).join(``)}<button class="phu2" data-v="keo" data-x="-1">Thôi</button>`);let n=!1,r=C.hoi();r.then(()=>{n=!0}),(async()=>{let t=0;for(;C.song&&!n&&t++<9;)await e.nghi(1.7),!n&&C.song&&C.nhipTat({tay:s.tay,con:[!1,!0,!0,!0],luot:-1})})();let a=await r;if(t.keoDoi(``),C.song){C.thang(),s.datKeo(0,a.ai),a.ai>0&&(d[a.ai]=`đôi với Út`,t.bao(`Út bắt kèo đôi với ${CT(ST[a.ai])}!`,1900),Y(`chip`,0,5),S(),await e.nghi(.7));for(let n=1;n<4;n++){let r=xT(n,l.get(s.tay[n]),c,i);r<0||!C.song||(s.datKeo(n,r),d[n]=d[n]===`đôi với Út`&&r?`đôi với Út, ${ST[r]}`:`đôi với ${ST[r]}`,S(),t.noi(n,iE.keo[n][Math.floor(Math.random()*2)].replace(`{ai}`,ST[r]),2200),Y(`chip`,n,5),await e.nghi(1.1))}}}async function k(){s.so(),f=`so`,m=-1,a.gan=!0,d=d.map(e=>e.startsWith(`đôi`)?e:``);for(let t=1;t<4;t++)e.nhin(t,-1);S();for(let n of[0,1,2,3])if(s.mau[n]&&n&&(t.bao(`${wT(`MẬU BINH!`)}<br>${ST[n]} có ${s.mau[n].ten.toLowerCase()}, ăn mỗi người ${s.mau[n].an} chi`,2800),Y(`chat`),await e.nghi(1.5),!C.song))return;for(let n=0;n<3;n++)if(m=-1,n&&(Y(`soat`),await a.gom()),!C.song||(t.bao(CT(Cw[n]),1300),await Promise.all([1,2,3,0].map(async(t,r)=>{await e.nghi(.1+r*.24);let i=[...s.chi[t][n]].sort((e,r)=>{let i=e=>s.chi[t][n].filter(t=>t>>2==e>>2).length;return i(r)-i(e)||r-e});C.song&&await a.danh(t,i,[8,3,0][n],{manh:s.anChi(t,n)>=6,keu:()=>Y(`danhBai`,t,5,s.anChi(t,n)>=6)})})),!C.song)||(m=n,Y(s.anChi(0,n)>0?`dung`:`go`,0),await e.nghi(2.1),!C.song))return;m=3,Y(`chip`,0,3),await e.nghi(1.9)}async function A(){C.yenMat(),d=[``,``,``,``],f=`chia`,v=!1,a.don(),s.vanMoi(),s.van===5?u.doi():u.vanMoi(),e.gio(Math.max(0,Math.min(1,(s.van-3)/4))),mw(s.van>=7),l.clear();for(let t=0;t<4;t++){let n=s.mau[t]?sE(s.tay[t],s.mau[t]):vT(s.tay[t],t?c:0,i).chi;(t||s.mau[0])&&s.xep(t,n),l.set(s.tay[t],bT(n,s.mau[t])),t%2||await e.nghi(.02)}if(S(),await w(),!C.song)return;s.van===s.L.soVan&&t.bao(`${CT(`Ván chót!`)} Cược gấp đôi.`,2400),o.hienRa(!0),Y(`chia`);let n=[],r=s.mau[0]||!rT((e=>[e.slice(0,5),e.slice(5,10),e.slice(10)])(s.tay[0]))?s.tay[0]:vT(s.tay[0],14,i).chi.flatMap(e=>[...e].sort((e,t)=>t-e));if(await a.chia(r,()=>Y(`chia`),e=>{n.push(o.them(r[e],e)),Y(`chia`)}),await Promise.all(n),!C.song)return;if(s.van===5&&t.bao(`${CT(`Nửa trận rồi, cả bàn đổi tật!`)}<br>Sổ cũ hết xài.`,3e3),C.mach(),s.mau[0]){if(o.xep(s.chi[0].flat()),t.bao(`${wT(`MẬU BINH!`)}<br>Út có ${s.mau[0].ten.toLowerCase()}, ăn mỗi người ${s.mau[0].an} chi, khỏi xếp`,3600),Y(`thang`),await e.nghi(3),!C.song)return;o.hienRa(!1),d=[``,`xếp xong`,`xếp xong`,`xếp xong`]}else await D();if(!C.song||(await O(),!C.song)||(await k(),!C.song))return;let p=s.cap.filter(e=>e.sap).map(e=>e.sap>0?[e.i,e.j]:[e.j,e.i]),h=s.sapLang;if(m=-1,a.gan=!1,await e.nghi(.35),!C.song)return;v=!0,S(),Y(`chip`,s.doi.indexOf(Math.max(...s.doi)),9,`an`);let g=w();if(h>=0)t.bao(`${wT(`SẬP LÀNG!`)}<br>${ST[h]} thắng sạch ba nhà, ăn gấp ba`,3200),Y(h?`chat`:`thang`),await C.dienMat([1,2,3].filter(e=>e!==h),h?[h]:[]);else if(p.length){let e=[...new Set(p.map(e=>e[1]))];t.bao(`${wT(`SẬP HẦM!`)}<br>${p.slice(0,3).map(([e,t])=>`${ST[e]} sập ${ST[t]}`).join(`, `)}`,3200),Y(e.includes(0)?`sai`:`chat`),await C.dienMat(e,[1,2,3].filter(t=>!e.includes(t)))}else await e.nghi(.6);await g,C.song&&await j()}async function j(){f=`ket`,m=-1,t.tem([]),t.bao(``),S();let n=C.taTat(),r=[0,1,2,3].sort((e,t)=>s.doi[t]-s.doi[e]);for(let t=1;t<4;t++)e.tam(t,s.doi[t]<0?`nhan`:s.doi[t]>0?`cuoi`:`thuong`);Y(s.doi[0]>0?`dung`:s.doi[0]<0?`sai`:`go`,0);let i=e=>{let t=s.cap.filter(t=>t.keo&&(t.i===e||t.j===e)).map(t=>ST[t.i===e?t.j:t.i]),n=s.rong[e]/s.cuoc,r=[],i=[];for(let t of s.cap)t.sap&&(t.i===e||t.j===e)&&((t.sap>0?t.i:t.j)===e?r:i).push(ST[t.i===e?t.j:t.i]);return`<small class="tong">${n?`${n>0?`+`:``}${n} chi`:``}</small><small class="tong them">${[s.sapLang===e?`sập làng x3`:r.length?`sập hầm x2: ${r.join(`, `)}`:i.length?`bị ${i.join(`, `)} sập x2`:``,t.length?`kèo đôi: ${t.join(`, `)}`:``].filter(Boolean).join(`<br>`)}</small>`},a=s.cap.filter(e=>!e.i).map(e=>{let t=e.so;return`${ST[e.j]} ${t>0?`<b class="duong">+${t}</b>`:t?`<b class="am">${t}</b>`:`huề`}${e.sap?` (sập)`:``}${e.keo?` (kèo đôi)`:``}`});await C.bangKet(`<h2>Út ${s.doi[0]>0?`ăn ${h9(s.doi[0])}`:s.doi[0]?`thua ${h9(-s.doi[0])}`:`huề vốn`}</h2><table class="tlket"><tr class="dau"><td colspan="2"></td><td class="con con3">${Cw.map(e=>`<span>${e}</span>`).join(``)}</td></tr>${r.map(e=>`<tr><td><b>${ST[e]}</b>${i(e)}</td>${ET(s.doi[e])}<td class="con con3">${s.chi[e].map((t,n)=>`<span><small>${s.mau[e]?n?``:s.mau[e].ten:`${iT(t)}${T(s.anChi(e,n))}`}</small>${t.map(e=>eE(e)).join(``)}</span>`).join(``)}</td></tr>`).join(``)}</table><p class="nhon">Số chi của Út: ${a.join(`, `)}.${n?`<br>Hồi nãy ${n}.`:``}</p>${C.nutKet(s.hetTran)}`)}let M={b:s,tat:u,C,get pha(){return f},nhip:C.nhip,dong:C.dong,khung(){C.khung(),t.tem(t.phuMo?[]:E())},bam(n,r){let i=f===`xep`&&C.cho&&!C.cho.ket;if(n===`danhTL`){if(i&&x()[0]){let e=x()[1];Y(`sai`),t.bao(`${CT(`Binh lủng!`)} ${Cw[e]} đang mạnh hơn ${Cw[e-1].toLowerCase()}, đổi lại đi Út`,2200)}else i&&(e.ngam=e.can=0,e.huong=[0,0],C.tra({chi:o.chi}));return!0}if(n===`boTL`){if(i){let e=o.thuTu;o.xep([...e.slice(5,10),...e.slice(0,5),...e.slice(10)]),Y(`chia`),S()}return!0}if(n===`goiY`){if(i){g??=yT(s.tay[0]);let e=g[h++%g.length];o.xep(e.chi.flatMap(e=>[...e].sort((e,t)=>t-e))),Y(`soat`),t.bao(`Kiểu ${CT(e.ten.toLowerCase())}${g.length>1?`. Bấm nữa để đổi kiểu`:``}`,2e3),S()}return!0}return n===`keo`?(f===`keo`&&C.cho&&C.tra({ai:+r}),!0):C.bam(n,r)}};return async function(){if(await a.mo(`binh`),C.song){for(t.ban(!0),t.tl(!0),await C.day();C.song&&!s.hetTran;)await A();C.song&&C.hetTran(s.chip)}}(),M}var lE={chip:1e3,soVan:8,cuoc:50,cuocChot:2,chetTung:2,trang:3},uE=(e,t)=>(e&3)==(t&3)&&e>t,dE=e=>[...e].sort((e,t)=>(e&3)-(t&3)||e-t);function fE(e){let t=Array(13).fill(0);for(let n of e)t[n>>2]++;return t.includes(4)?`Tứ quý`:e.every(t=>(t&3)==(e[0]&3))?`Sáu lá cùng chất`:``}var pE=class{constructor({luat:e=lE,nguyen:t,chip:n}={}){this.L=e,this.nguyen=t,this.chip=n??[,,,,].fill(e.chip),this.van=0,this.dau=-1}get cuoc(){return this.L.cuoc*(this.van===this.L.soVan?this.L.cuocChot:1)}get hetTran(){return this.xong&&(this.van>=this.L.soVan||this.chip.some(e=>e<=0))}vanMoi(e,t){let n=e??o(this.nguyen);this.van++,this.tay=[0,1,2,3].map(e=>dE(n.slice(e*6,e*6+6))),this.tung=[0,0,0,0],this.loai=[!1,!1,!1,!1],this.up=[[],[],[],[]],this.daRa=[],this.vong=1,this.ban=[],this.xong=!1,this.trang=null,this.tra=[],this.lich=[],this.dauVan=[...this.chip],this.luot=this.moDau=t??(this.dau>=0?this.dau:n[51]%4),this.dem=0;let r=[0,1,2,3].map(e=>(this.luot+e)%4).find(e=>fE(this.tay[e]));return r!=null&&(this.trang={ghe:r,ten:fE(this.tay[r])},this.#t(r)),this}con(e){return!this.loai[e]}get soCon(){return this.loai.filter(e=>!e).length}get tren(){return this.ban.at(-1)??null}xem(e){return{ghe:e,tay:[...this.tay[e]],tung:[...this.tung],loai:[...this.loai],vong:this.vong,ban:this.ban.map(e=>({...e})),luot:this.luot,moDau:this.moDau,daRa:[...this.daRa],upMinh:[...this.up[e]],dem:this.dem,so:this.tay.map(e=>e.length)}}duoc(e,t,n=!1){return this.xong||this.vong>5||this.luot!==e?`Chưa tới lượt`:t==null||!this.tay[e].includes(t)?`Chọn một lá`:this.ban.length?n||uE(t,this.tren.c)?``:`Phải cùng chất, lớn hơn`:n?`Đi đầu phải ngửa bài`:``}danh(e,t,n=!1){let r=this.duoc(e,t,n);if(r)throw Error(r);if(this.tay[e]=this.tay[e].filter(e=>e!==t),this.lich.push({ghe:e,c:t,up:n,vong:this.vong}),n?this.up[e].push(t):(this.ban.push({ghe:e,c:t}),this.daRa.push(t)),++this.dem<this.soCon){do this.luot=(this.luot+1)%4;while(this.loai[this.luot]);return{hetVong:!1}}return this.#e()}#e(){let e=this.tren.ghe,t={hetVong:!0,an:e,vong:this.vong,chet:[]};if(this.dem=0,this.luot=this.moDau=e,this.ban=[],this.vong<=4&&this.tung[e]++,this.vong===4){t.chet=[0,1,2,3].filter(e=>!this.loai[e]&&!this.tung[e]);for(let e of t.chet)this.loai[e]=!0;if(this.soCon===1)return this.#t(e),{...t,xong:!0,bonTung:!0}}return this.vong++,t}latCuoi(){if(this.vong!==6||this.xong)throw Error(`Chưa tới lúc lật`);let e=[],t=-1,n=-1;for(let r=0;r<4;r++){let i=(this.moDau+r)%4;if(this.loai[i])continue;let a=this.tay[i][0],o=t<0||uE(a,n);o&&(t=i,n=a),e.push({ghe:i,c:a,duoc:o}),this.tay[i]=[]}return this.lat=e,this.#t(t),{ds:e,an:t}}#t(e){this.an=e;for(let t=0;t<4;t++)if(t!==e){let n=this.trang?`trang`:this.loai[t]?`chet`:`thua`,r=Math.min(this.cuoc*(n===`trang`?this.L.trang:n===`chet`?this.L.chetTung:1),this.chip[t]);r>0&&(this.chip[t]-=r,this.chip[e]+=r,this.tra.push({tu:t,toi:e,x:r,vi:n}))}this.doi=this.chip.map((e,t)=>e-this.dauVan[t]),this.dau=e,this.xong=!0}};function mE(e,t,n){let r=e.tay[t],i=!e.tung[t]&&e.vong<=4;if(e.tren<0){if(e.vong===5){let[e,t]=r;return[r.length<2||e>>2>=t>>2==n()<.75?e:t,!1]}let t=r[0];for(let e of r)(i?e>>2>t>>2:n()<.4)&&(t=e);return[t,!1]}let a=-1;for(let t of r)uE(t,e.tren)&&(a<0||t<a)&&(a=t);if(a>=0&&(i||e.vong===5||n()<.6))return[a,!1];let o=r[0];for(let e of r)e>>2<o>>2&&(o=e);return[o,!0]}function hE(e,t,n){for(;e.vong<=5;){let r=e.luot,[i,a]=mE(e,r,n);if(gE(e,r,i,a),e.het>=0)return e.het===t?e.loai.reduce((e,n,r)=>e+(r===t?0:n?2:1),0):e.loai[t]?-2:-1}let r=-1,i=-1;for(let t=0;t<4;t++){let n=(e.luot+t)%4;if(e.loai[n])continue;let a=e.tay[n][0];(r<0||uE(a,i))&&(r=n,i=a)}return r===t?e.loai.reduce((e,n,r)=>e+(r===t?0:n?2:1),0):e.loai[t]?-2:-1}function gE(e,t,n,r){if(e.tay[t].splice(e.tay[t].indexOf(n),1),r||(e.tren=n,e.an=t),++e.dem<e.con)do e.luot=(e.luot+1)%4;while(e.loai[e.luot]);else{if(e.dem=0,e.tren=-1,e.luot=e.an,e.vong<=4&&e.tung[e.an]++,e.vong===4)for(let t=0;t<4;t++)!e.loai[t]&&!e.tung[t]&&(e.loai[t]=!0,e.con--);e.con===1&&(e.het=e.an),e.vong++}}function _E(e,t=60,n=Math.random){let r=e.ban.at(-1)?.c??-1,i=[];for(let t of e.tay)(r<0||uE(t,r))&&i.push({c:t,up:!1,x:0}),r>=0&&i.push({c:t,up:!0,x:0});if(i.length<2)return i;let a=new Set([...e.tay,...e.daRa,...e.upMinh]),o=[];for(let e=0;e<52;e++)a.has(e)||o.push(e);for(let a=0;a<t;a++){for(let e=o.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[o[e],o[t]]=[o[t],o[e]]}let a=0,s=e.so.map((t,n)=>n===e.ghe?e.tay:o.slice(a,a+=t));for(let a of i){let i={tay:s.map(e=>[...e]),tung:[...e.tung],loai:[...e.loai],vong:e.vong,luot:e.ghe,dem:e.dem,con:e.loai.filter(e=>!e).length,tren:r,an:e.ban.at(-1)?.ghe??-1,het:-1};gE(i,e.ghe,a.c,a.up),a.x+=(i.het>=0?i.het===e.ghe?6:i.loai[e.ghe]?-2:-1:hE(i,e.ghe,n))/t}}return i.sort((e,t)=>t.x-e.x)}var vE=class{constructor(e,t,n){Object.assign(this,{ghe:e,muc:t,rng:n})}danh(e){let t=this.muc.lech??0;return _E(e,Math.max(12,Math.round((this.muc.lan??90)*.7)),this.rng).map(e=>({...e,x:e.x+(this.rng()-.5)*t*2})).sort((e,t)=>t.x-e.x)[0]}};function yE(e){let t=e.filter(e=>e>>2>=9);return{at:e.some(e=>e>>2==12),chung:t.some((e,n)=>t.some((t,r)=>r>n&&(e&3)==(t&3))),rac:!t.length}}var bE=t=>`${e[t>>2]}${`♠♣♦♥`[t&3]}`,xE={chung:`có cặp chưng`,at:`có Át`,rac:`bài rác`},SE={danh:[0,[`Nè, đè thử coi!`,`Bà ra nè!`,`Con này đủ chưa?`],[`Lá này vừa đẹp.`,`Đi con này.`,`Tính rồi mới ra.`],[`Đè đi.`,`Rồi sao?`,`Dám không?`]],de:[0,[`Đè nè!`,`Bà lớn hơn nghen!`,`Nằm im đó con!`],[`Đè. Xin lỗi nghen.`,`Hơn một nút.`,`Vừa khít.`],[`Lớn hơn nè!`,`Đè bẹp!`,`Nhỏ xíu mà đòi.`]],up:[0,[`Úp, bà giấu cái này!`,`Thôi, bà nhịn.`,`Hổng cho coi đâu.`],[`Úp.`,`Để dành.`,`Cho qua.`],[`Úp nè.`,`Hổng thèm.`,`Đoán coi lá gì?`]],at:[0,[`Át nè, ai chơi lại?`,`Con này hết đỡ!`],[`Át. Khỏi bàn.`,`Lớn nhất rồi đó.`],[`Át đó, khóc đi!`,`Đè được thì đè!`]],tung:[0,[`Thêm cây tùng cho mát!`,`Bà có tùng rồi nghen!`,`Trồng cây nè!`],[`Một cây tùng, ghi sổ.`,`Vậy là khỏi lo.`,`Có tùng, ngủ ngon.`],[`Tùng của tui!`,`Đẹp ghê chưa?`,`Tui trồng cây đó.`]],chung:[0,[`Bà chưng nè, bắt đi!`,`Con này để chưng Tết!`],[`Chưng lá này.`,`Bắt được thì bắt.`],[`Chưng nè, dám bắt không?`,`Coi cho kỹ nha!`]],thua:[0,[`Trời ơi, sáu lá mà hổng có tùng nào!`,`Ác ôn! Chết tùng rồi!`],[`Tính sai một nước…`,`Hết đất trồng cây.`],[`Cái gì?! Chết tùng hả?`,`Bài gì kỳ cục!`]],cuoi:[0,[`Há há! Hổng có miếng đất trồng cây!`,`Trời đất ơi, vui quá xá!`],[`Hề hề. Đáng đời.`,`Cười đau cả bụng.`],[`Ha ha! Quê chưa?`,`Coi cái mặt kìa!`]],thang:[0,[`Bà ăn rồi, chung tiền lẹ!`,`Gừng già cay lắm con!`],[`Xong. Đúng như tính.`,`Ván này đẹp.`],[`Dễ ẹc!`,`Tui ăn nữa nè!`]],noi_at:[0,[`Tay bà có con bự lắm… ủa, bà nói gì đâu!`,`Khỏi lo, bà có ông trùm!`],[`Còn con này thì khỏi lo.`,`Lá đầu to ghê.`],[`Bài tui đẹp lắm nha.`,`Tui giữ con lớn nè.`]],noi_chung:[0,[`Hai con này đi chung dễ thương ghê!`,`Bà để dành cuối ván nghen.`],[`Hai lá chót coi được.`,`Cuối ván rồi biết.`],[`Đợi vòng năm đi.`,`Tui có đôi bạn thân nè.`]],noi_rac:[0,[`Chia bài kiểu gì vầy nè!`,`Bài như lá đa.`],[`Ván này khó à.`,`Nhỏ xíu không à…`],[`Bài gì xấu hoắc.`,`Xui từ sáng tới giờ.`]],mach:[0,[`Bà nói nhỏ nghe: {ve} mà {cc} là {m} đó!`,`Suỵt! {ve} {cc} tức là {m}, bà rành quá!`],[`Để ý {ve}. {Cc} thì thường {m}.`,`{ve} {cc} là {m}. Tui đếm rồi.`],[`Mách cho nè: {ve} {cc} là {m}.`,`{ve} hả? {Cc} là {m} chớ gì.`]]},CE=[[`Sáu lá, sáu vòng`,`Người đi đầu đánh một lá. Ai muốn đè thì phải ra lá <b>cùng chất, lớn hơn</b> lá đang lớn nhất. Không đè được, hoặc không muốn đè, thì <b>úp</b> một lá bất kỳ. A lớn nhất, 2 nhỏ nhất.`],[`Trồng tùng`,`Bốn vòng đầu, ai lớn nhất vòng thì ăn một <b>tùng</b> (được trồng một chậu tùng) và đi trước vòng sau. Hết 4 vòng mà không có tùng nào là <b>chết tùng</b>, bị loại, đền gấp đôi. Một người ăn cả 4 tùng thì thắng luôn.`],[`Chưng rồi lật`,`Còn hai lá. Người ăn vòng 4 <b>chưng</b> một lá, ai có lá cùng chất lớn hơn thì bắt, không thì úp. Người ăn vòng 5 lật lá chót trước, ai lật ra lá cùng chất lớn hơn thì cướp. <b>Lớn nhất vòng 6 là thắng cả ván.</b>`],[`Tính tiền`,`Thua thường đền 1 lần cược, chết tùng đền 2 lần. Chia bài ra mà có <b>tứ quý</b> hoặc <b>sáu lá cùng chất</b> thì ăn trắng, mỗi người đền 3 lần. Ván chót gấp đôi. Ai thắng thì ván sau đi trước.`],[`Nhìn mặt đoán bài`,`Ai <b>có Át</b>, <b>có cặp chưng</b> (hai lá cùng chất từ J trở lên) hay <b>bài rác</b> thì hay làm một cử chỉ riêng. Chạm vào người để ngắm, <b>giữ 2 giây</b> để nhìn chằm chằm, kéo chỗ trống để nhìn quanh. Có người giả bộ, lời mách chưa chắc thiệt. Ván 5 cả bàn đổi tật!`]];function wE({san:e,mh:t,luu:n,ghi:r}){let a=e.tl,o=new pE,s=y[n.muc]?n.muc:`vua`,c=[null,...[1,2,3].map(e=>new vE(e,{de:{lan:14,lech:.9},vua:{lan:60,lech:.35},kho:{lan:130,lech:0}}[s]??{lan:60,lech:.35},i))],l=new vC(Math.random,mC,{khoa:[`chung`,`at`,`rac`],coGi:yE}),u=[``,``,``,``],d=[],f=[],p=!1,m=``,h=!1,g=1,_=[0,0,0,0],v=e=>!!o.loai&&o.con(e),b=()=>!o.tay||o.xong,x=()=>{if(!S.song||!o.tay)return;let n=a.dangChon[0],r=!!S.cho&&!o.xong&&o.vong<6,i=o.tren,s=n==null?`Chọn một lá`:o.duoc(0,n);t.veTL({ngam:e.ngam,van:o.van,soVan:o.L.soVan,cuoc:o.cuoc,chip:h?o.chip:o.dauVan,can:i&&!o.xong&&!e.ngam?`<small>${ST[i.ghe]} lớn nhất</small><div>${eE(i.c)}</div>`:``,lam:u,luot:o.xong||p?-1:o.luot,bo:o.loai,hang:[],cong:[],xong:o.xong||o.vong===6,toi:r,duoc:r&&!s,loi:r?s:``,bo_:n==null?``:`lá ${bE(n)}`,boDuoc:r&&n!=null&&!!i,conBai:o.tay[0].length>0&&!o.loai[0],qua:o.loai[0]&&!o.xong&&!S.nhay,tung:_,tenRa:r?i?`Đè`:o.vong===5?`Chưng`:`Đánh`:`Đợi`,tenQua:`Úp`,tenGoi:`Gợi ý`,vong:g}),S.nhip()},S=tE({san:e,mh:t,luu:n,ghi:r,kho:`ct`,vao:`vaoCT`,tenMon:`Cát Tê`,LUAT:CE,LOI:SE,NGHIA:xE,tat:l,T:a,xong:b,con:v,tay:e=>o.tay[e],ve:x,xuong:(t,n)=>{let r=a.laTai(t,n);return r!=null&&(e.ngam&&S.ngam(0),a.chon(a.dangChon.includes(r)?[]:[r]),Y(`lat`),x(),!0)}}),C=()=>e.chip([...o.chip,0,0,0,0]);async function w(e,t,n){f[e].push({c:t,up:n});let r=o.tren,i=o.danh(e,t,n),s=t>>2==12&&!n;u[e]=n?`úp bài`:`lá ${bE(t)}`,p=!0,x(),e&&S.cau(e,n?`up`:s?`at`:i.vong===5&&!r?`chung`:r?`de`:`danh`,n?.18:s?.8:.24),await a.danh(e,[t],o.tay[e].length,{up:n,manh:s,keu:()=>{Y(`danhBai`,e,1,s),!n&&r&&a.diu([r.c])}}),p=!1,x(),i.hetVong&&await T(i)}async function T(n){if(p=!0,await e.nghi(.5),!S.song)return;let r=n.an;if(f[r].at(-1).an=!0,n.vong<=4?(t.bao(`${CT(ST[r])} ăn vòng ${n.vong}, trồng một cây tùng`,1700),await a.trong(r,o.tung[r]-1),_[r]=o.tung[r],x(),Y(r?`go`:`dung`,r),S.cau(r,`tung`,.3)):t.bao(`${CT(ST[r])} ăn vòng 5, lật lá chót trước`,1900),S.song){if(Y(`soat`),await a.gom(),u=u.map((e,t)=>o.loai[t]?`chết tùng`:``),x(),n.chet.length&&!n.bonTung){for(let e of n.chet)a.buongBai(e);if(t.bao(`${wT(`CHẾT TÙNG!`)}<br>${n.chet.map(e=>ST[e]).join(`, `)} bị loại, đền gấp đôi`,2600),Y(n.chet.includes(0)?`sai`:`chat`),await S.dienMat(n.chet,[1,2,3].filter(e=>!n.chet.includes(e))),!S.song)return}n.bonTung&&(t.bao(`${wT(`BỐN TÙNG!`)}<br>${ST[r]} ăn sạch bốn vòng`,2800),Y(r?`chat`:`thang`)),!o.xong&&o.vong===5&&(m=o.luot?`${ST[o.luot]} chưng bài`:`Út chưng một lá, giữ lá kia tới chót`,t.bao(CT(m),2400)),p=!1,x()}}async function E(){p=!0;let{ds:n,an:r}=o.latCuoi();t.bao(CT(`Vòng chót, lật bài!`),1800),x(),await e.nghi(.7);let i=null;for(let{ghe:t,c:o,duoc:s}of n){if(!S.song)return;u[t]=`lá ${bE(o)}`,f[t].push({c:o,up:!s,an:t===r}),x();let n=i;s&&(i=o),await a.danh(t,[o],0,{manh:s,keu:()=>{Y(`danhBai`,t,1,s),s?n!=null&&a.diu([n]):a.diu([o])}}),await e.nghi(.45)}t.bao(`${wT(`${ST[r]} ăn ván!`)}<br>${n.length>1?`Không ai có lá cùng chất đè được ${bE(i)}`:``}`,2400),await e.nghi(.4)}async function D(){if(S.yenMat(),u=[``,``,``,``],p=!0,a.don(),o.vanMoi(),h=!1,g=1,_=[0,0,0,0],d=o.tay.map(e=>[...e]),f=[[],[],[],[]],o.van===5?l.doi():l.vanMoi(),e.gio(Math.max(0,Math.min(1,(o.van-3)/4))),mw(o.van>=7),x(),await C(),o.van===o.L.soVan&&t.bao(`${CT(`Ván chót!`)} Cược gấp đôi.`,2400),Y(`chia`),await a.chia(d[0],()=>Y(`chia`)),!S.song)return;if(p=!1,o.trang){let n=o.trang.ghe;t.bao(`${wT(`ĂN TRẮNG!`)}<br>${ST[n]} được chia ${o.trang.ten.toLowerCase()}`,3600),Y(n?`chat`:`thang`),await e.nghi(1.2)}else t.bao(o.van===5?`${CT(`Nửa trận rồi, cả bàn đổi tật!`)}<br>Sổ cũ hết xài.`:`${ST[o.luot]} đi trước`,o.van===5?3e3:1800),S.mach();for(;S.song&&!o.xong;){if(g=o.vong,o.vong===6){await E();break}let t=o.luot;for(let n=1;n<4;n++)e.nhin(n,o.con(n)&&t!==n?t:-1);if(S.nhipTat({tay:o.tay,con:[0,1,2,3].map(v),luot:t}),t){if(x(),await e.nghi(.5+Math.random()*.6),!S.song||(await S.doiTat(t),!S.song))return;let n=c[t].danh(o.xem(t));await w(t,n.c,n.up)}else{e.ngam&&!S.d&&S.thang(),Y(`go`,0);let t=await S.hoi();if(!S.song)return;a.chon([]),await w(0,t.c,t.up)}}if(!S.song)return;p=!1;for(let t=1;t<4;t++)e.nhin(t,-1);S.tua=!1,h=!0,x();let n=o.an;n&&S.cau(n,`thang`),Y(`chip`,n,9,`an`),await Promise.all([C(),S.dienMat([1,2,3].filter(e=>e!==n&&o.doi[e]<0).slice(0,2),n?[n]:[],`khong`,`khong`)]),S.song&&await O()}async function O(){t.bao(``);let n=o.an,r=S.taTat(),i={trang:`Bị ăn trắng`,chet:`Chết tùng`,thua:`Thua`};for(let t=1;t<4;t++)e.tam(t,o.doi[t]<0?`nhan`:o.doi[t]>0?`cuoi`:`thuong`);Y(n?`sai`:`dung`),await S.bangKet(`<h2>${o.trang?`${ST[n]} ăn trắng: ${o.trang.ten.toLowerCase()}`:o.tung[n]===4?`${ST[n]} ăn cả bốn tùng!`:`${ST[n]} ăn ván này!`}</h2><table class="tlket">${o.trang?``:`<tr class="dau"><td colspan="4"></td><td class="con con6">${[`V1`,`V2`,`V3`,`V4`,`Chưng`,`Lật`].map(e=>`<span>${e}</span>`).join(``)}</td></tr>`}${[n,...[0,1,2,3].filter(e=>e!==n)].map(e=>{let t=o.tra.find(t=>t.tu===e);return`<tr><td>${e===n?`Ăn`:i[t?.vi]??`Thua`}</td><td><b>${ST[e]}</b></td>${ET(o.doi[e])}<td>${o.trang?``:`${o.tung[e]} tùng`}</td><td class="con con6">${o.trang?d[e].map(e=>eE(e)).join(``):[...f[e].map((e,t)=>eE(e.c,e.an?t<4?` an`:` an2`:e.up?` up`:``)),...d[e].filter(t=>!f[e].some(e=>e.c===t)).map(e=>eE(e,` up`))].join(``)}</td></tr>`}).join(``)}</table>${o.trang?``:`<p class="nhon">Viền vàng: ăn vòng, được tùng. Viền xanh: ăn vòng chưng, vòng lật. Lá xám: lá úp.</p>`}${r?`<p class="nhon">Hồi nãy ${r}.</p>`:``}${S.nutKet(o.hetTran)}`)}let k={b:o,tat:l,C:S,khung:S.khung,nhip:S.nhip,dong:S.dong,bam(n,r){if(n===`danhTL`||n===`boTL`){let r=a.dangChon[0],i=n===`boTL`;return S.cho&&r!=null&&!o.duoc(0,r,i)&&(e.ngam=e.can=0,e.huong=[0,0],t.bao(``),S.tra({c:r,up:i})),!0}if(n===`goiY`){if(S.cho&&!S.cho.ket){let e=_E(o.xem(0),70)[0];a.chon([e.c]),t.bao(e.up?`Nên ${CT(`úp`)} lá ${bE(e.c)}`:`Nên ${CT(o.tren?`đè`:o.vong===5?`chưng`:`đánh`)} lá ${bE(e.c)}`,2200),x()}return!0}return S.bam(n,r)}};return async function(){if(await a.mo(`ct`),S.song){for(t.ban(!0),t.tl(!0),await S.day();S.song&&!o.hetTran;)await D();S.song&&S.hetTran(o.chip)}}(),k}var TE=[`Út`,`Bà Tám`,`Chú Ba`,`Cô Tư`],EE=`pokerbip1`,X={muc:`de`,nho:{},tran:0,thang:0,daDay:!1,tat:!1,dh:[],chuoi:0,kyLuc:0,thu:0};try{X={...X,...JSON.parse(localStorage.getItem(EE)??`{}`)}}catch{}var eD=()=>{try{localStorage.setItem(EE,JSON.stringify(X))}catch{}},Z=await async function(e){let t=new r4({antialias:!l4,powerPreference:`high-performance`}),n=1,r=()=>Math.min(devicePixelRatio,u4===`nhe`?2:3,Math.sqrt((u4===`nhe`?19e5:26e5)/(innerWidth*innerHeight))),i=()=>t.setPixelRatio(r()*n);t.shadowMap.enabled=!l4,t.shadowMap.type=1,t.toneMapping=4,t.toneMappingExposure=1.12,e.append(t.domElement);let a=new eo,o=new ph(53,innerWidth/innerHeight,.04,120);{let e=new eo,n=(t,n,r,i,a,o,s)=>{let c=new K(new mp(i,a),new rl({color:new G(o).multiplyScalar(s),side:2}));c.position.set(t,n,r),c.lookAt(0,0,0),e.add(c)};e.background=new G(`#0d0f18`),n(.3,3,.5,.9,.9,`#ffc070`,14),n(-4,1.5,-3,.5,2.5,`#bfe2ff`,5),n(0,2,-8,14,2,`#ff9a4a`,.9),n(4,3,4,3,3,`#3a4a80`,.8),a.environment=new E_(t).fromScene(e,.02).texture,a.environmentIntensity=.5}let s=await v6(a),c=(e,t,n,r,i=0,o=1)=>(e.position.set(t,n,r),e.rotation.y=i,e.scale.setScalar(o),a.add(e),e),l=r9(.42,1.64,-.42),u=new W,d=new hh(`#ffb765`,0,7,1.25,.75,1.75),f=new _h(`#ffcf9a`,1.5,4,1.6),p=new f4({color:`#1c1a19`,roughness:.4});d.position.set(l.x,l.y-.02,l.z),d.target.position.set(l.x,0,l.z),d.shadow.mapSize.setScalar(u4===`nhe`?512:1024),d.shadow.camera.near=.1,d.shadow.camera.far=4,d.shadow.bias=-6e-4,d.shadow.normalBias=.006,d.shadow.radius=5,f.position.set(.05,1.25,.5),a.add(d,d.target,f,u);let m=new K(new _p(.036,24,18).scale(1,1.2,1),new rl({color:`#ffd08a`})),h=new K(new ed(.018,.02,.06,16),p),g=new K(new ed(.004,.004,2,6),p),_=new K(new td(.17,.1,40,1,!0),new f4({color:`#2f6a58`,roughness:.35,side:2}));m.position.copy(l),h.position.set(l.x,l.y+.065,l.z),g.position.set(l.x,l.y+1.09,l.z),_.position.set(l.x,l.y+.085,l.z),u.add(m,h,g,_),x4(u);let v=u.children.length;w4(u,l.x,l.y,l.z,.5,`#ffb04e`,.65);let y=u.children[v],b=y?.material?.opacity??.65;a.add(t3());let x=[c(n3(),-.33,o9,.4,0,1.15),c(n3(),-.3,o9,-.42,1,1.15),c(n3(),-.49,o9,.12,2,1.15),c(r3(),.375,o9+.0675,-.3,-.3)],S=await yx(8,(e,t)=>{t.rotation.set(Math.PI/2,0,Math.sin(e*5)*.03),t.position.y=e*.0016}),C=[.4,.13];c(S,C[0],o9,C[1],.25,1.05);let w=await r6(),T=await hb(`ba_tam`,w.K),E=await hb(`co_tu`,w.K),D=[null,T,w,E];c(w.goc,0,0,-.9),c(T.goc,-.86,0,-.38,.8),c(E.goc,.87,0,-.38,-.8),c(E4(`#c8321f`),0,0,-.92),c(E4(`#2b7a4b`),-.86,0,-.4,.8),c(E4(`#2468b0`),.87,0,-.4,-.8);let O=(e,t)=>(e.scale.setScalar(1.12),e.position.set(t*.066-.041,-t*.006,t*.003),e.rotation.z=.13-t*.26,e);for(let e=1;e<4;e++){let t=D[e],n=new W;t.up=new W,t.mat=new W,n.add(t.up,t.mat),t.mat.scale.setScalar([0,1.4,1.65,1.4][e]),t.mat.position.y=[0,.022,.036,.022][e];for(let e=0;e<2;e++)t.up.add(O(_x(await gx(0),!1),e));t.tren.add(n),n.position.set(.093,.762,e===1?.405:.385),n.rotation.set(-.42,Math.PI+.16,.05,`YXZ`),t.goc0=n.position.clone(),t.q0=n.quaternion.clone(),t.q1=new br().setFromEuler(new Ei(-.24,[0,-.26,0,.27][e],0,`YXZ`)),t.ngK=t.ngToi=0,t.la=n,n.visible=!1,t.coBai=!1,n.add(await l6([``,`#ffeedd`,`#ffffff`,`#fff4ea`][e]));let r=r9(...c6).applyEuler(n.rotation).add(t.goc0).toArray(),i=[r[0]-.03,r[1]+.035,r[2]+.05],a=t.dat,o=[null,null],s=[null,null];t.dat=(e,t)=>{o[e]={khuyu:null,xoay:[0,0,0],the:`nghi`,...t},s[e]??=structuredClone(o[e])},t.nay=s;let c=t.dang;t.nga=t.ngaToi=0,t.lui=0,t.dang=e=>{if(c(e),t.lui&&o[0]&&o[0].co[1]<.8){let[e,n,r]=o[0].co;o[0].co=[e,n,r-t.lui]}t.rx=t.tren.rotation.x,t.ngaToi=0,t.coBai?t.dat(1,{co:t.ngToi?i:r,the:`bai`,khuyu:[.8,-.75,-.3]}):e!==`bat`&&t.dat(1,{co:[.17,.578,.35],xoay:[.12,-.35,0],the:`nghi`})},t.di=(e,t)=>{for(let n of[0,1]){let r=s[n],i=o[n];if(!r)continue;let c=i.khuyu??[(n?1:-1)*.75,-.7,-.35];r.khuyu??=[...c];let l=0;for(let t=0;t<3;t++)l+=(i.co[t]-r.co[t])**2,r.co[t]+=(i.co[t]-r.co[t])*e,r.xoay[t]+=(i.xoay[t]-r.xoay[t])*e,r.khuyu[t]+=(c[t]-r.khuyu[t])*e;(l<.006||r.the===`bai`)&&(r.the=i.the);let u=t?.[n];a(n,u?{...r,co:r.co.map((e,t)=>e+u[t])}:r)}},t.coTay=r,t.tam=`thuong`,t.cc=null,t.nhin=-1,t.dau0=[0,0,0],t.mat0=[0,0],t.chop=1+e,t.buong=!1,t.dang(`thuong`),t.nghieng=0}let k=await s6(w.K),A=new W,j=new W;a.add(A),A.add(k[0],k[1],j);for(let e of[j,k[0]])e.position.set(-.235,.815,.5),e.rotation.set(-.42,.16,.05,`YXZ`),e.scale.setScalar(1.05),e.position.x-=.013;let M=.578,N=0;k[1].position.set(.335,M,.36),k[1].rotation.set(.12,Math.PI+.3,0,`YXZ`);let ee=u3(),P=new b5(8),te=new Map,ne=0,F=0;a.add(ee);let re=()=>{let e=[];for(let t of P.dong)for(let n of t){let t=te.get(n);t&&e.push([n.m,t.x,t.y,t.z,t.r])}ee.dat(e,e)},ie=()=>{let e=new Map;return P.dong.forEach((t,n)=>{for(let[r,i]of x5(t,n<4?s9[n]:c9[n-4],{oRieng:n<4}))e.set(r,i)}),e},ae=e=>{let t=P.khop(e),n=ie(),r=te.size>0,i=[];for(let[e,[a,o,s]]of n){let n=te.get(e);if(!n){let t=te.get(e.goc);n=t?{...t}:{x:a,y:o9+o,z:s,r:e.id*2.4},te.set(e,n)}n.toi=[a,o9+o,s],r&&!t.includes(e)&&Math.hypot(n.x-a,n.y-o9-o,n.z-s)>6e-4&&i.push(e)}for(let e of te.keys())n.has(e)||te.delete(e);return{di:t,xe:i}},oe=async(e,t,n,r=0)=>{if(!e.length)return;let i=++F,a=e.map(e=>{let t=te.get(e);return t.luot=i,[t,t.x,t.y,t.z,t.toi]}),o=a.length;ne++,await ce(t+r*o,e=>a.forEach(([a,s,c,l,u],d)=>{if(a.luot!==i)return;let f=1-(1-i9((e*(t+r*o)-d*r)/t,0,1))**2;a.x=s+(u[0]-s)*f,a.y=c+(u[1]-c)*f+Math.sin(f*Math.PI)*n*(1+d%3*.25),a.z=l+(u[2]-l)*f})),ne--,re()},I=1,se=new Set,ce=(e,t,n=!0)=>new Promise(r=>{let i={t:0,giay:e,f:t,ok:r,tua:n};se.add(i),t(0)}),le=e=>ce(e,()=>{}),ue=(e,t,n)=>{let{di:r,xe:i}=ae(t),a=r.map(e=>{let t=te.get(e);return[t,t.x,t.y,t.z]}),[o,s]=s9[e],c=0;for(let[e]of a)e.luot=++F;return oe(i,.24,0),ne++,{day(e){c=Math.max(c,e);let t=a9(i9(c/.045,0,1));a.forEach(([e,r,i,a],l)=>{let u=l*2.4+.5,d=l?.026+.007*Math.floor(l/6):0;e.x=r+(o+n[0]*c+Math.cos(u)*d-r)*t,e.y=i+(o9+Math.floor(l/7)*.0077-i)*t,e.z=a+(s+n[1]*c+Math.sin(u)*d-a)*t})},async tha(){ne--,await oe(r,.32,.022,.025)}}},de={x:.03,z:-.03,nghieng:.2,to:1.6,cach:.134},fe=(e,t)=>{let n=D[e];n.coBai!==t&&(n.coBai=t,n.dang(n.tam))},pe=[0,0],me=async(e,t)=>{let n=await Promise.all([0,1].map(e=>gx(t?0:pe[e]??0)));n.forEach(e=>{e.scale.setScalar(1.12),a.add(e),ge.push(e)}),await ce(.42,r=>n.forEach((n,i)=>{let a=a9(i9(r*1.15-i*.12,0,1)),o=.17+t*.022+i*.03,s=-.255-t%2*.03+i*.012;n.position.set(e.x+(o-e.x)*a,e.y+(o9+.006+t*.004+i*.002-e.y)*a+Math.sin(a*Math.PI)*.06,e.z+(s-e.z)*a),n.rotation.set(t?Math.PI-Math.PI/2*a:Math.PI/2*a-.42*(1-a),0,a*(4+t+i*.5))}))},he=[],ge=[],_e=function(e){let t=bx(40,e=>{e.shadowColor=`rgba(6,14,28,.62)`,e.shadowBlur=34,e.beginPath(),e.roundRect(-1960,40,192,269,14),e.fill()}),n=new au(new mp(272/192*cx,349/269*lx).rotateX(-Math.PI/2),t,e);return n.count=0,n.frustumCulled=!1,n.renderOrder=1,n}(14);a.add(_e);let ve=()=>{let e=0;for(let t of[...he,...ge]){let n=Math.max(0,t.position.y-o9);n>.08||(ye.makeRotationY(t.rotation.x>0?-t.rotation.z:t.rotation.z).scale(be.setScalar(t.scale.x*(1-n*5))).setPosition(t.position.x,o9+3e-4,t.position.z+n*.35),_e.setMatrixAt(e++,ye))}_e.count=e,_e.instanceMatrix.needsUpdate=e>0},ye=new gi,be=r9(0,0,0),xe=e=>{let t=0;for(let n in e.tay[0].the){let r=e.tay[0].the[n];r.visible&&(r.geometry.boundingBox??r.geometry.computeBoundingBox(),t=r.geometry.boundingBox.max.z*r.scale.z)}return t},L={r:t,s:a,cam:o,hem:s,nguoi:D,chay:ce,nghi:le,soXu:P,set toc(e){I=e},get toc(){return I},async chip(e){let{di:t,xe:n}=ae(e);re(),await Promise.all([oe(n,.3,0),oe(t,.42,.075,.03)])},gonXu(){for(let e=0;e<4;e++)P.gon(e)},gio(e){s.datGio(e),S3.value.setRGB(1,1,1),d.intensity=11*e,d.castShadow=e>.5,f.color.set(`#ffcf9a`),f.intensity=1.5,m.material.color.set(`#ffd08a`).multiplyScalar(1+5*e),y&&(y.visible=e>.05,y.material.opacity=b*e),L.gioNay=e,we(0)},cup(e){e?(s.cupDien(),S3.value.setRGB(.1,.2,.62),d.intensity=0,f.color.set(`#ffac78`),f.intensity=.62,m.material.color.set(`#ffd08a`).multiplyScalar(.12),y&&(y.visible=!1),we(.16)):L.gio(L.gioNay)},async baiTay(e){j.clear(),pe=[...e];for(let[t,n]of e.entries()){let e=O(_x(await gx(n),!0),t);t||e.add(Sx()),j.add(e)}j.visible=e.length>0},async lat(e){for(let t of e){let e=await gx(t,!0),n=he.length,r=de.x+(n-2)*de.cach,i=o9+.018,o=de.z;e.scale.setScalar(de.to),a.add(e),he.push(e),L.coi(1.7),await ce(.34,t=>{let a=a9(t);e.position.set(C[0]+(r-C[0])*a,o9+.002+(i-o9-.002)*a+Math.sin(t*Math.PI)*.1,C[1]+(o-C[1])*a),e.rotation.set(Math.PI/2-(Math.PI-de.nghieng)*a,0,.25*(1-a)+Math.sin(n*4)*.012)}),_x(e,!0)}},async ngua(e,t){let n=D[e];n.mat.clear();for(let[e,r]of t.entries()){let t=O(_x(await gx(r),!0),e);e||t.add(Sx()),n.mat.add(t)}n.coBai=!0,n.ngToi=1,n.dang(n.tam),await le(.36)},async noi(e,t){let n=[];he.forEach(t=>e.has(t.userData.c)?n.push([t,t.position.clone(),r9(0,.022,-.012),t.rotation.x,.1]):vx(t,!0));for(let r=0;r<4;r++)for(let i of r?D[r].mat.children:j.children)t.includes(r)&&e.has(i.userData.c)?n.push([i,i.position.clone(),r9(0,.02,0).applyAxisAngle(r9(0,0,1),i.rotation.z),i.rotation.x,0]):vx(i,!0);await ce(.28,e=>{let t=a9(e);for(let[e,r,i,a,o]of n)e.position.copy(r).addScaledVector(i,t),e.rotation.x=a+o*t})},don(){he.splice(0).forEach(e=>a.remove(e)),ge.forEach(e=>a.remove(e)),ge=[],j.clear();for(let e=1;e<4;e++){let t=D[e];t.coBai=!1,t.ngToi=t.ngK=0,t.mat.clear(),L.tam(e,`thuong`)}},async chia(e){for(let t of[0,1,2,3])if(e[t]){let e=await gx(0);e.scale.setScalar(1.1),a.add(e);let n=t?[f9[t].x*.72,f9[t].z*.72]:[-.2,.5];await ce(.16,t=>{e.position.set(C[0]+(n[0]-C[0])*t,o9+.03+.08*t,C[1]+(n[1]-C[1])*t),e.rotation.set(Math.PI/2,0,t*4)}),a.remove(e),t&&fe(t,!0)}},async danh(e,t,n=null,r=()=>{}){let i=D[e],a=s9[e],o=t===`to`,s=k[1];if(t===`bo`){if(!e){let e=j.getWorldPosition(r9(0,0,0));return j.visible=!1,r(),me(e,0)}let t=i.coTay;i.dat(1,{co:[t[0]-.02,t[1]+.03,t[2]+.07],the:`bai`,khuyu:[.8,-.75,-.3]}),await le(.2);let n=i.la.getWorldPosition(r9(0,0,0));return fe(e,!1),r(),me(n,e)}if(!n){if(!e){setTimeout(r,90),await ce(.5,e=>{k[1].position.y=M+Math.abs(Math.sin(e*Math.PI*2))*.055});return}for(let e=0;e<2;e++)i.dat(0,{co:[-.17,.74,.34],xoay:[-.25,.3,0],the:`cam`}),await le(.16),i.dat(0,{co:[-.17,.572,.39],xoay:[.3,.3,0],the:`cam`}),await le(.12),e||r();i.dang(i.tam);return}if(!e){let e=c9[0][0]-a[0],t=c9[0][1]-a[1],i=Math.hypot(e,t),c=[e/i,t/i],l=ue(0,n,c),u=[-.74,-.67],d=.15,f=o?.13:.09,p=e=>[a[0]+c[0]*(e-.035)-u[0]*d,a[1]+c[1]*(e-.035)-u[1]*d],m=[.335,.36],h=.3,g=Math.atan2(-u[0],-u[1]),_=null;return await ce(o?.78:.68,e=>{let t=a9(i9(e/.3,0,1)),n=a9(i9((e-.28)/.34,0,1)),i=a9(i9((e-.62)/.38,0,1)),a=p(f*n),o=Math.sin(i9(e/.3,0,1)*Math.PI)*.03+Math.sin(i*Math.PI)*.06,c=t*(1-i);s.position.set(m[0]+(a[0]-m[0])*c,M+o,m[1]+(a[1]-m[1])*c),s.rotation.set(.12+.12*c+Math.sin(i*Math.PI)*.4,Math.PI+h+(g-h)*c,0,`YXZ`),_||l.day(f*n),e>=.62&&!_&&(r(),_=l.tha())}),{xong:_}}let c=[Math.sin(i.goc.rotation.y),Math.cos(i.goc.rotation.y)],l=ue(e,n,c),u=r9(-.165,.79,-.035),d=r9(...i.nay[0].co).distanceTo(u)+.03,f=i.quat?`cam`:`nghi`,p=i.quat?[-.2,.3,1]:[.2,.05,0],m=o?.12:.085,h=(e,t)=>{let n=i.goc.worldToLocal(r9(a[0]+c[0]*(e-.03),0,a[1]+c[1]*(e-.03)));n.set(n.x,t,n.z-xe(i)).applyAxisAngle(r9(1,0,0),-i.ngaToi);let r=n.sub(u).length();return n.multiplyScalar(Math.min(1,d/r)).add(u).toArray()},g=r9(0,0,0),_=i.quat?.645:.6,v=()=>(i.tay[0].ban.localToWorld(g.set(0,0,xe(i))),(g.x-a[0])*c[0]+(g.z-a[1])*c[1]);if(i.coBai){let e=i.coTay;i.dat(1,{co:i.quat?[e[0]+.15,e[1]+.08,e[2]-.1]:[e[0]+.1,e[1]+.05,e[2]-.09],the:`bai`,khuyu:[1,-.6,-.3]})}i.dat(0,{co:h(-.02,_+.05),xoay:p,the:f}),await le(.2),i.ngaToi=o?.2:.13,await ce(o?.32:.27,e=>{i.dat(0,{co:h(m*a9(i9(e*1.4,0,1)),_),xoay:p,the:f}),l.day(Math.min(m+.05,v()+.03))}),r();let y=l.tha(),b=h(m,_);return i.dat(0,{co:[b[0],b[1]+.075,b[2]-.05],xoay:[p[0]+.5,p[1],p[2]],the:f}),await le(.13),i.dang(i.tam),await le(.1),{xong:y}},ngoi(e,t){D[e].goc.visible=t},tam(e,t){let n=D[e];n&&(n.tam=t,n.veMat(t),n.dang(t===`ngo`&&!n.coNgo?`thuong`:t),n.dau0=n.dau.rotation.toArray().slice(0,3),n.mat0=[n.mats[0].cau.rotation.x,n.mats[0].cau.rotation.y],n.mi0=n.mats[0].tren.rotation.x)},nhin(e,t){D[e].nhin=t},cuChi(e,t){let n=D[e];return!n||!n.goc.visible?Promise.resolve():(n.cc=t,ce(t===`gaiDau`?1.5:1.25,e=>{n.cct=e,e>=1&&(n.cc=null,n.dang(n.tam===`ngo`&&!n.coNgo?`thuong`:n.tam))},!1))},diem(e){return(e=>(e.project(o),[(e.x+1)/2*innerWidth,(1-e.y)/2*innerHeight,e.z<1]))(typeof e==`number`?e?D[e].goc.localToWorld(r9(0,.7,.18)):r9(0,.6,.4):e===`hu`?r9(de.x,o9+.03,-.46):e===`bai`?r9(-.235,.715,.55):D[+e.slice(3)].goc.localToWorld(r9(0,1.13,.05)))},vung(){let e=[],t=r9(0,0,0),n=(n,r,i,a)=>{let s=1e9,c=1e9,l=-1e9,u=-1e9;for(let e of a){if(t.set(...e),i&&i.localToWorld(t),t.project(o),t.z>=1)return;let n=(t.x+1)/2*innerWidth,r=(1-t.y)/2*innerHeight;s=Math.min(s,n),l=Math.max(l,n),c=Math.min(c,r),u=Math.max(u,r)}e.push([n,r,s,c,l,u])};for(let e=1;e<4;e++){let t=D[e],r=t.ngToi?1.5:Ce.bat?1.25:1;n(`mat`,e,t.dau,l9),t.la.visible&&n(`bai`,e,t.la,u9.map(([e,t])=>[e*r,t*r,0])),t.quat?.visible&&n(`quat`,e,t.quat,d9)}return Ce.bat&&e.push(...Ce.vung()),he.length&&n(`chung`,0,null,[[-.3,o9,-.125],[.36,o9,-.125],[-.3,o9,.06],[.36,o9,.06]]),j.visible&&n(`bai`,0,j,u9.map(([e,t])=>[e,t,0])),e},huong:[0,0],ngam:0,ban:0,giuBan:!1,coi(e){L.ban=e},can:0};E.coNgo=!0,L.viec=se;let Se=n7(a);L.doiKhan=async e=>{let t=await Se.doi(ce,e);return L.tenKhan=()=>t.ten,t},await L.doiKhan();let Ce=L.tl=await n9(L,{s:a,cam:o,tay:k,baiTa:j,nguoi:D,giu:fe,xap:S,vatBan:x,chip:ee,tayDai:xe,xuTa:e=>{s9[0]=e?[.5,.235]:[.13,.235]}}),we=e=>{for(let t of[w,T,E])for(let n of t.mats){let t=n.cau.material;t.emissive.set(`#aebcff`),t.emissiveMap=t.map,t.emissiveIntensity=e,t.userData.co||(t.userData.co=1,t.needsUpdate=!0)}},Te=r9(.045,.6,0),Ee=r9(.03,.705,-.9),et=r9(.02,1.14,1.08),tt=r9(0,0,0),nt=new br,rt=new gi,it=53,R=53,at=()=>{let e=innerWidth/innerHeight;t.setSize(innerWidth,innerHeight),i(),o.aspect=e,R=Math.max(53,2*Math.atan(.98/e)*180/Math.PI),Ee.y=.705-.32*i9((1.9-e)/.7,0,1),o.fov=it=R,o.userData.fov0=R,o.updateProjectionMatrix()};at(),addEventListener(`resize`,at),o.position.copy(et),o.lookAt(Ee);let ot=r9(0,1,0),st=new Ei(0,0,0,`YXZ`),z=e=>{tt.copy(Ce.bat?Ce.dichNhin:Ee);let t=R;if(o.position.lerp(Ce.bat?Ce.gocNhin:et,1-Math.exp(-e*5)),L.ngam){let e=f9[L.ngam];tt.lerp(e,.42+.5*L.can),t=R*(.94-.36*L.can)}(L.giuBan||L.ban>0)&&(L.ban-=e,tt.lerp(Te,.6),t=Math.min(t,R*.8)),rt.lookAt(o.position,tt,ot),nt.setFromRotationMatrix(rt),st.setFromQuaternion(nt),st.y+=L.huong[0],st.x+=L.huong[1],nt.setFromEuler(st);let n=1-Math.exp(-e*6);o.quaternion.slerp(nt,n),it+=(t-it)*n,Math.abs(o.fov-it)>.01&&(o.fov=it,o.updateProjectionMatrix())},ct=r9(0,0,0),B=(e,t)=>Math.sin(e*t)*.006,lt=(e,t,n)=>{let r=D[e];if(!r.goc.visible)return;let i=1-Math.exp(-t*7),a=r.cc,o=r.cct??0,s=a?a9(i9(Math.min(o,1-o)*5,0,1)):0,c=r.dau0[1],l=r.dau0[0],u=r.dau0[2],d=r.mat0[1],f=r.mat0[0],p=r.mi0,m=null,h=0;if(r.nhin>=0&&a!==`tayAo`){r.goc.worldToLocal(ct.copy(f9[r.nhin]));let e=Math.atan2(ct.x,ct.z),t=-Math.atan2(ct.y-1.13,Math.hypot(ct.x,ct.z));c+=i9(e,-1.1,1.1)*.72,d=i9(e*.45,-.55,.55),f=t*.4,l+=t*.5}else a||(l+=.17,f=.3,c+=.08);if(a===`nuot`?(l+=s*.16*Math.sin(o*Math.PI*2)-.06*s,p=r.mi0+s*.75,r.tren.position.y+=(.014*s-r.tren.position.y)*.4):r.tren.position.y*=.85,a===`run`&&(m=[null,[B(n,68)*s,B(n,81)*s,0]]),a===`tayAo`&&(c+=-.52*s,l+=.3*s,d=-.55*s,f=.4*s),a===`gaiDau`&&(r.dat(0,{co:[-.235,1.2+Math.sin(n*24)*.012,.05+Math.cos(n*24)*.012],xoay:[-.9,1.35,.2],the:`cam`,khuyu:[-1,.1,.2]}),u-=.09*s,o>.72&&r.dang(r.tam)),a===`thoTay`&&(r.dat(0,{co:[-.27,.4,.16],xoay:[.75,-.15,.3],the:`cam`,khuyu:[-1,-.2,-.5]}),u+=.07*s,h=.06*s,o>.72&&r.dang(r.tam)),a===`nghieng`&&(h=(e===3?.17:-.17)*s,c+=(e===3?-.35:.35)*s,d=(e===3?-.5:.5)*s),r.tam===`cuoi`&&!a){let t=Math.abs(Math.sin(n*9+e*1.3)),i=Math.sin(n*4.5+e);l+=t*.17-.14,u+=i*.1,h=i*.08,r.tren.position.y+=(t*.03-r.tren.position.y)*.5,r.mCuoi.scale.y=.7+t*.45,r.chop=1,m=[r.quat?[0,Math.sin(n*17)*.022,Math.sin(n*17)*.055]:[0,t*.13,t*.02],null]}r.tam===`nhan`&&!a&&(c+=Math.sin(n*8.5)*.15,m=[[Math.sin(n*8.5)*.012,0,0],[B(n,60)*.6,B(n,71)*.6,0]]),r.quat&&!a&&r.tam===`thuong`&&(m=[[0,Math.sin(n*3.4)*.006,Math.sin(n*3.4)*.014],null]),r.di(1-Math.exp(-t*11*Math.max(1,I)),m),r.la.visible=r.coBai&&r.nay[1].the===`bai`,r.la.visible&&(r.ngK+=(r.ngToi-r.ngK)*(1-Math.exp(-t*10*Math.max(1,I))),r.la.quaternion.slerpQuaternions(r.q0,r.q1,a9(r.ngK)),r.up.visible=r.ngK<.5,r.mat.visible=!r.up.visible,r.la.position.set(...r.nay[1].co).sub(ct.set(...c6).applyQuaternion(r.la.quaternion)),m?.[1]&&(r.la.position.x+=m[1][0],r.la.position.y+=m[1][1])),r.nghieng+=(h-r.nghieng)*i,r.nga+=(r.ngaToi-r.nga)*i,r.tren.rotation.x=r.rx+r.nga,r.tren.rotation.z=r.nghieng;let g=r.dau.rotation;g.x+=(l-g.x)*i,g.y+=(c-g.y)*i,g.z+=(u-g.z)*i,r.tren.scale.y=1+.004*Math.sin(n*1.7+e),r.chop-=t,r.chop<0&&(r.chop=2.4+Math.random()*3);let _=r.chop<.12?.35:p;r.mats.forEach(e=>{let t=e.cau.rotation;t.x+=(f-t.x)*i*1.5,t.y+=(d-t.y)*i*1.5,e.tren.rotation.x+=(_-e.tren.rotation.x)*(r.chop<.12?.7:.35)}),r.dungDua?.(t,n)},ut=p5(a,{y:e3+6e-4,co:u4===`nhe`?256:512});L.bongBan=ut,ut.them(ee,S,k[1],...x);for(let e=1;e<4;e++)for(let t of D[e].tay)ut.them(...[`tren`,`duoi`,`ban`].map(e=>t[e]).filter(Boolean));let dt=performance.now(),ft=[];L.khungHinh=()=>{let e=[...ft].sort((e,t)=>e-t);return{net:+t.getPixelRatio().toFixed(2),ve:t.info.render.calls,tam:t.info.render.triangles,giua:e[e.length>>1],cham:e[Math.floor(e.length*.95)],n:e.length}};let pt=[];a.traverse(e=>{e.isLight&&e.shadow&&(e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,pt.push(e))});let mt=0,ht=t.getContext(),gt=new Uint8Array(4),_t=e=>{let n=[];for(let r=0;r<e+2;r++){let e=performance.now();t.render(a,o),ht.readPixels(0,0,1,1,ht.RGBA,ht.UNSIGNED_BYTE,gt),r>1&&n.push(performance.now()-e)}return n.sort((e,t)=>e-t)[n.length>>1]},vt=()=>Math.min(1,(l4?.35:u4===`nhe`?devicePixelRatio>=2?1.1:.7:devicePixelRatio>=2?1.3:.8)/r());L.doMay=()=>{if(!l4)for(let e=performance.now();performance.now()-e<260;)_t(1);let e=_t(5);if(e<=11)return{a:e,net:n};n=.5,i();let t=_t(4),r=Math.max(.1,(e-t)/.75),a=Math.max(0,e-r),o=Math.sqrt(Math.max(.01,(11-a)/r));return n=Math.min(1,Math.max(vt(),o)),i(),{a:e,b:t,can:o,net:n,yeu:o<vt()}};let yt=performance.now()+2500,bt=0,xt=0,St=0,Ct=u4===`nhe`?8:3,wt=0,Tt=0,Et=!1,en=()=>{St++;let e=performance.now();if(document.hidden){yt=e+1500,St=0;return}if(e<yt){yt-e>1e3&&(St=0);return}let t=1e3/Math.max(1,St)*((e-yt+1e3)/1e3);St=0,yt=e+1e3,(wt=t<18&&n<1?wt+1:0)>=4&&Tt<2?(wt=bt=xt=0,Et=!0,n=Math.min(1,n*1.25),i()):xt<0||(bt=t>24?bt+1:0)<2||(bt=0,Et&&(Et=!1,Tt++),xt&&t>xt*.94?(n=Math.min(1,n/.8),i(),xt=-1,Ct=12):n<=vt()?(Ct=12,xt=-1):(xt=t,n=Math.max(vt(),n*.8),i()))},tn=null;L.moiKhung=e=>{tn=e},t.setAnimationLoop(()=>{let e=performance.now(),n=e-dt;dt=e,ft.push(n),ft.length>600&&ft.shift();let r=Math.min(.1,n/1e3),i=e/1e3;for(let e of[...se]){e.t+=r*(e.tua?I:Math.min(1,I));let t=Math.min(1,e.t/e.giay);e.f(t),t>=1&&(se.delete(e),e.ok())}for(let e=1;e<4;e++)lt(e,r,i);z(r),en(),N+=(+!!j.visible-N)*(1-Math.exp(-r*9)),j.position.y=.815-(1-N)*.42,Ce.bat?Ce.khung(r):(k[0].visible=N>.02,k[0].position.y=j.position.y),mt++,pt.forEach((e,t)=>{(mt+t)%Ct===0&&(e.shadow.needsUpdate=!0)}),ve(),ne&&re(),mt%(l4?8:u4===`nhe`?3:1)==0&&ut.ve(t),t.render(a,o),tn?.(r)});for(let e=1;e<4;e++)L.tam(e,`thuong`);L.gio(0),j.visible=!1,L.may=L.doMay();for(let e=0;e<2&&L.may.yeu&&!l4;e++)await new Promise(e=>setTimeout(e,700)),n=1,i(),L.may=L.doMay();if(L.may.yeu&&u4===`cao`&&d4(`nhe`)&&(location.reload(),await new Promise(()=>{})),/[?&]do\b/.test(location.search)){let e=document.createElement(`div`);e.style.cssText=`position:fixed;left:50%;bottom:4px;transform:translateX(-50%);z-index:98;padding:4px 10px;border-radius:8px;background:#000c;color:#fff;font:13px system-ui;pointer-events:none;text-align:center`,document.body.append(e),setInterval(()=>{let t=L.khungHinh();e.textContent=`${Math.round(1e3/(t.giua||1))} hình/giây · mức ${u4} · nét ${t.net} · ${innerWidth}x${innerHeight} · ${c4}`},1e3)}return dt=performance.now(),yt=dt+2500,L}(document.body),tD=uS(),nD=!1,rD=[],iD=null,Q=null,aD=!1,oD=null,sD=null,cD=[``,``,``,``],lD=[],uD=null,dD=Promise.resolve(),fD=!1,pD=!1,mD=[],hD=null,gD=!1,_D=!1,vD=!1,yD=[],bD=null,$=function(e){let t=document.createElement(`style`);t.textContent=p9+iS,document.head.append(t);let n=document.createElement(`div`);n.className=`gd nen`,document.body.append(n);let r={},i={};n.innerHTML=`<div class="ban" hidden><div class="tren bien"></div><button class="sotay bien" data-v="so" hidden>Sổ tật</button><button class="menu bien" data-v="dung" aria-label="Tạm dừng">❚❚</button>
    ${[1,2,3].map(e=>`<button class="ten" data-neo="${e}" data-v="nguoi" data-x="${e}"></button>`).join(``)}<div class="hu" data-neo="hu"></div><div class="co"></div>
    <div class="duoi"><div class="ngam"><button class="mogian" data-v="moGian">Ăn gian<small></small></button><div class="gian"><button data-v="trao">${m9.trao}<span>Tráo lá<small>đổi 1 lá với đáy bộ bài</small></span></button><button data-v="liec">${m9.liec}<span>Liếc bài<small>xem trộm 1 lá của 1 người</small></span></button><button data-v="meo"></button></div></div><div class="phai"><button class="bip" data-v="bip"></button>
    <div class="nut"><button class="bo" data-v="bo">Bỏ</button><button class="theo" data-v="theo"></button><button class="to" data-v="moTo">Tố<small></small></button></div></div></div><div class="keo"><input type="range" min="0" max="200" aria-label="Kéo để chọn số tiền tố"><button class="het" data-v="het">Tất tay</button><button class="lam" data-v="to"></button><button class="thoi" data-v="thoiTo" aria-label="Thôi không tố">✕</button></div><div class="tem"></div><div class="keodoi"></div><div class="tl2"><div class="can"></div><button class="goi" data-v="goiY">Gợi ý</button><button class="ra" data-v="danhTL"></button><button class="qua" data-v="boTL">Bỏ lượt</button><button class="boqua" data-v="boQua" hidden>Bỏ qua<small>coi kết quả luôn</small></button></div></div><div class="noi" aria-live="polite"></div><div class="lop"></div><div class="phu3"></div>`;let a=e=>n.querySelector(e),o=a(`.ban`),s=a(`.noi`),c=a(`.lop`),l=a(`.phu3`),u=[...n.querySelectorAll(`.ten`)],d=``,f=!0,p=0,m=[];new MutationObserver(()=>{f=!0}).observe(n,{childList:!0,subtree:!0,characterData:!0,attributeFilter:[`class`,`hidden`]}),addEventListener(`resize`,()=>{f=!0}),n.addEventListener(`click`,t=>{let r=t.target.closest(`[data-v]`);if(!r||r.disabled)return;let i=r.dataset.v;if(r.closest(`.keo`)&&!S(r,i))return;let o=i===`moGian`&&!n.classList.contains(`moGian`);n.classList.toggle(`moGian`,o),a(`.ngam`).classList.toggle(`mo`,o),n.classList.toggle(`moTo`,i===`moTo`),i===`moTo`&&(h=performance.now(),x(),E(C.nho)),e(i,r.dataset.x)});let h=0,v=null,y=0,b=0,x=()=>{clearTimeout(b),v&&(v.classList.remove(`chac`),v=null,a(`.keo .het`).textContent=`Tất tay`,C&&T())},S=(e,t)=>{let n=performance.now();return n-h<450?!1:t!==`het`&&!(t===`to`&&C&&+e.dataset.x>=C.het)?!0:v===e?n-y>350:(x(),v=e,y=n,e.classList.add(`chac`),e.innerHTML=`Chắc chưa? <small>Tất tay</small>`,b=setTimeout(x,4e3),!1)},C=null,w=a(`.keo input`),T=()=>{let e=C,t=w.value/200,n=t>=1?e.het:Math.min(e.het,Math.max(e.it,Math.round((e.it+(e.het-e.it)*t*t)/10)*10)),r=a(`.keo .lam`);r.dataset.x=n,r.textContent=n>=e.het?`Tất tay ${h9(e.con)}`:`Tố lên ${h9(n)}`},E=e=>{let t=C;w.value=t.het>t.it?Math.round(200*Math.sqrt((e-t.it)/(t.het-t.it))):200,T()};w.addEventListener(`input`,()=>{x(),C&&T()});let D=a(`.tem`),O=(e,t)=>{e._h!==t&&(e._h=t,e.innerHTML=t)},k={g:n,TEN:aS,ban(e){o.hidden=!e},tl(e){if(e){d=``;for(let e of[`.tren`,`.tl2 .ra`,`.tl2 .can`])O(a(e),``);for(let e of u)e.hidden=!0}n.classList.toggle(`tl`,e),n.classList.remove(`moTo`,`moGian`)},veTL(e){f=!0,d=``,O(a(`.tren`),`Ván ${e.van}/${e.soVan}${e.vong?` · Vòng ${e.vong}`:``} · Cược ${h9(e.cuoc)}${e.mot??``} · Út còn <b>${h9(e.chip[0])}</b>${e.tung?.[0]?`<em>${rS.repeat(e.tung[0])}</em>`:``}`);for(let t of u){let n=+t.dataset.neo,r=e.hang.indexOf(n);t.className=`ten ${e.luot===n?`luot`:``} ${e.ngam===n?`ngam`:``} ${e.bo[n]||r>=0?`bo`:``}`,t.hidden=!1,O(t,`<b>${aS[n]}</b><i>${h9(e.chip[n])}</i>${e.tung?.[n]?`<em>${rS.repeat(e.tung[n])}</em>`:``}<small>${r>=0?`về ${[`nhất`,`nhì`,`ba`,`bét`][r]}`:e.cong.includes(n)?`cóng`:e.lam[n]}</small>`)}O(a(`.tl2 .can`),e.can);let t=a(`.tl2 .ra`),n=a(`.tl2 .qua`),r=a(`.tl2 .goi`);t.disabled=!e.duoc,O(t,`${e.tenRa??`Đánh`}<small>${e.bo_&&(e.duoc||!e.toi)?e.bo_:e.loi||`chờ tới lượt`}</small>`),O(n,e.tenQua??`Bỏ lượt`),O(r,e.tenGoi??`Gợi ý`),n.disabled=!e.boDuoc,r.disabled=!e.toi,a(`.tl2`).classList.toggle(`toi`,e.toi),a(`.tl2`).style.visibility=e.xong||!e.conBai||e.qua?`hidden`:``,a(`.tl2 .boqua`).hidden=!e.qua},im(){for(let e in r)r[e].remove()},tem(e){for(;D.children.length<e.length;)D.append(document.createElement(`div`));[...D.children].forEach((t,n)=>{let r=e[n],i=!r;t.hidden!==i&&(t.hidden=i),i||(t.className!==(r.k??``)&&(t.className=r.k??``),O(t,r.h),(t._tx!==r.x||t._ty!==r.y)&&(t.style.left=`${t._tx=r.x}px`,t.style.top=`${t._ty=r.y}px`))})},keoDoi(e){f=!0,O(a(`.keodoi`),e)},ve(e){f=!0,O(a(`.tren`),`Ván ${e.van}/${e.soVan} · Út còn <b>${h9(e.chip[0])}</b>`),d=e.ho?`ho`:``;for(let t of n.querySelectorAll(`.ten`)){let n=+t.dataset.neo;t.className=`ten ${e.ho&&e.hoDuoc[n]?`ho`:``} ${e.luot===n?`luot`:``} ${e.ngam===n?`ngam`:``} ${e.boBai[n]?`bo`:``}`,t.hidden=e.ho?!e.hoDuoc[n]:!1,O(t,e.ho?`Hô ${aS[n]}!`:`<b>${aS[n]}</b>${e.trong[n]?`<i>${h9(e.chip[n])}${e.treo[n]?` +${h9(e.treo[n])}`:``}</i>${e.boBai[n]?`<small>đã bỏ</small>`:e.lam[n]&&!e.lam[n].startsWith(`mù`)?`<small>${e.lam[n]}</small>`:``}`:`<i>hết tiền</i>`}`)}a(`.hu`).hidden=!e.pot||e.ho,O(a(`.hu`),`<span class="xu"></span> Hũ ${h9(e.pot)}`),a(`.co`).hidden=e.ho||!(e.co||e.ban.length),O(a(`.co`),`<div class="hai">${e.co?`<div class="tayta">${e.tay.map(sS).join(``)}</div>`:``}${e.ban.length?`<div>${e.ban.map(sS).join(``)}</div>`:``}</div>${e.co?`Út có: <b>${e.co}</b>`:``}`),a(`.sotay`).hidden=!e.ho;let t=a(`.bip`);t.disabled=!e.ho&&!e.hoDuoc.some(Boolean),t.className=`bip ${e.ho?`thoi`:``}`,O(t,e.ho?`Thôi<small>bỏ qua</small>`:`BỊP!<small>${e.daHo?`hết lượt`:`còn 1 lần`}</small>`),a(`.phai`).style.visibility=e.toi?`hidden`:``,a(`.nut`).style.visibility=e.ho||e.toi?`hidden`:``,a(`.ngam`).style.visibility=e.ho||e.het||e.toi?`hidden`:``;for(let t of[`trao`,`liec`])a(`.gian [data-v="${t}"]`).disabled=!e.gianDuoc;let r=a(`[data-v="meo"]`);r.disabled=!e.keu,O(r,`${m9.meo}<span>Kêu mèo<small>${e.choKeu?`chờ ${e.choKeu} ván nữa`:`cả bàn quay đi chỗ khác`}</small></span>`);let i=a(`.mogian`);i.disabled=!e.gianDuoc&&!e.keu,O(i.lastElementChild,e.gianDuoc?`còn 1 lần`:`hết lượt`),(i.disabled||e.ho||e.het||e.toi)&&(n.classList.remove(`moGian`),a(`.ngam`).classList.remove(`mo`));let o=e.chon,s=!o;for(let e of n.querySelectorAll(`.nut button`))e.disabled=s;((e,t,n)=>O(a(e),`${t}${n?`<small>${n}</small>`:``}`))(`.theo`,o&&!o.canTheo?`Xem`:`Theo`,o?o.canTheo?h9(o.canTheo):`không tốn`:``);let c=a(`[data-v="moTo"]`);c.disabled=!o?.to,O(c.lastElementChild,o?.to?`chọn mức`:``),(!(C=o?.to?o:null)||e.ho||e.toi)&&n.classList.remove(`moTo`)},dat(e,t,i=!1){if(o.hidden)return;let s=performance.now();if(f&&(f=!1,p=s+320),s<p||!m.length){m=[...n.querySelectorAll(`.tren,.menu,.sotay,.bao,.co,.bip,.nut,.mogian,.tl2 button,.tl2 .can,.tem>div,.keodoi,.mo>.gian,.keo,.den,.hoi,.nhanh button`)].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!==`hidden`).map(e=>{let t=e.getBoundingClientRect();return[t.left-4,t.top-4,t.right+4,t.bottom+4,n.classList.contains(`tl`)&&e.matches(`.tren,.menu,.bao`)?420:160]});{let e=getComputedStyle(document.documentElement),t=parseFloat(e.getPropertyValue(`--anTrai`))||0,n=parseFloat(e.getPropertyValue(`--anPhai`))||0;t&&m.push([-99,0,t,innerHeight,90]),n&&m.push([innerWidth-n,0,innerWidth+99,innerHeight,90])}for(let e of n.querySelectorAll(`.ban [data-neo],.noi [data-neo]`))e._w=e.offsetWidth,e._h=e.offsetHeight}let c=innerWidth,l=innerHeight,h=t(),g={mat:n.classList.contains(`tl`)?170:70,bai:80,quat:45,chung:55,khay:260},_=h.map(([e,t,n,r,i,a])=>[n,r,i,a,g[e]]),v=(e,t,n,r)=>{(Math.abs(t-(e._x??-9))>.4||Math.abs(n-(e._y??-9))>.4)&&(e.style.left=`${e._x=t}px`,e.style.top=`${e._y=n}px`);let i=r?`hidden`:``;e._v!==i&&(e.style.visibility=e._v=i)},y=a(`.hu`),b=[...m,..._];if(!y.hidden){let t=e(`hu`),n=y._w/2,r=Math.max(n+8,Math.min(c-n-8,t[0])),i=t[1]-y._h*1.05,a=[r-n-3,i-2,r+n+3,i+y._h+2,95],o=!t[2]||m.some(e=>Math.min(e[2],a[2])-Math.max(e[0],a[0])>6&&Math.min(e[3],a[3])-Math.max(e[1],a[1])>6);v(y,r,t[1],o),o||b.push(a)}let x=(e,t,r,i)=>{let a=E9(r,i,t(r,i),b,c,l,e._i??-1),o=a.x-e._ax,s=a.y-e._ay;e._dx??(e._dx=o,e._dy=s),e._i=a.i,e._dx+=(o-e._dx)*.22,e._dy+=(s-e._dy)*.22;let u=Math.max(5,Math.min(c-r-5,e._ax+e._dx)),d=Math.max(5,Math.min(l-i-5,e._ay+e._dy));return b.push([a.x-3,a.y-3,a.x+r+3,a.y+i+3,n.classList.contains(`tl`)?95:65]),[u,d]};i&&(k._yen=s+450);for(let t of u){if(t.hidden||!t._w)continue;if(s<k._yen&&t._dx!=null&&t._x>0&&!u.some(e=>e!==t&&!e.hidden&&e._v!==`hidden`&&e._x>0&&Math.min(t._x+t._w,e._x+e._w)-Math.max(t._x,e._x)>1&&Math.min(t._y+t._h,e._y+e._h)-Math.max(t._y,e._y)>1)){b.push([t._x-3,t._y-3,t._x+t._w+3,t._y+t._h+3,65]);continue}let r=e(+t.dataset.neo);if(!(r[2]&&(d===`ho`||r[0]>-20&&r[0]<c+20))){v(t,t._x??0,t._y??0,!0),t._dx=null;continue}t._ax=r[0],t._ay=r[1];let i=+t.dataset.neo,a=n.classList.contains(`tl`)&&h.find(e=>e[0]===`mat`&&e[1]===i);v(t,...x(t,(n,o)=>[...eS(r[0],r[1],n,o,u.filter(e=>e!==t).map(t=>e(+t.dataset.neo))),...a&&i!==2?[.35,.55,.75,.95].flatMap(e=>[6,22].map(t=>[i===1?a[2]-t-n/2:a[4]+t+n/2,a[3]+(a[5]-a[3])*e,1.1+t/40])).concat([.6,.8,1,1.15].flatMap(e=>[4,14].map(t=>[i===1?a[4]+t+n/2:a[2]-t-n/2,a[3]+(a[5]-a[3])*e,1.6+t/40]))):[]],t._w,t._h),!1)}h.forEach((e,t)=>{e[0]===`bai`&&!e[1]&&(_[t][4]=n.classList.contains(`tl`)?210:22)});for(let e of Object.values(r))e.isConnected&&e._w&&e._kx!=null&&b.push(e._o=[e._kx-3,e._ky-3,e._kx+e._w+3,e._ky+e._h+3,150]);for(let t of Object.values(r)){if(!t.isConnected||!t._w)continue;let r=+t.dataset.neo.slice(3),i=h.find(e=>e[0]===`mat`&&e[1]===r),a=e(`dau${r}`),o=i?i.slice(2):[a[0]-40,a[1]-40,a[0]+40,a[1]+40];t._ax=(o[0]+o[2])/2,t._ay=(o[1]+o[3])/2;let c=n.classList.contains(`tl`),l=c&&t._kx!=null&&Math.hypot(t._ax-t._kax,t._ay-t._kay)<60&&!h.some(e=>(e[0]===`mat`||e[0]===`khay`)&&Math.min(e[4],t._kx+t._w)-Math.max(e[2],t._kx)>26&&Math.min(e[5],t._ky+t._h)-Math.max(e[3],t._ky)>26),d=c&&l&&s-(t._kt??0)>500&&[...m,...u.filter(e=>!e.hidden&&e._v!==`hidden`&&e._x>0).map(e=>[e._x,e._y,e._x+e._w,e._y+e._h])].some(e=>Math.min(e[2],t._kx+t._w)-Math.max(e[0],t._kx)>7&&Math.min(e[3],t._ky+t._h)-Math.max(e[1],t._ky)>7),f=l&&!d;c&&!f&&(t._kt=s,t._dx=null,t._i=-1,t._o&&b.splice(b.indexOf(t._o),1));let[p,g]=f?[t._kx,t._ky]:x(t,(e,t)=>tS(o,e,t,h.filter(e=>e[0]===`mat`&&e[1]!==r).map(e=>[(e[2]+e[4])/2,(e[3]+e[5])/2])),t._w,t._h);c&&!f&&(t._kx=p,t._ky=g,t._kax=t._ax,t._kay=t._ay),v(t,p,g,!1);let _=nS(p,g,t._w,t._h,t._ax,o[1]+(o[3]-o[1])*.75,16),y=t.lastElementChild;y.style.cssText=_?`left:${_.x}px;top:${_.y}px;transform:rotate(${_.goc}deg)`:`display:none`}if(k._v){let t=e(k._v.dataset.neo);v(k._v,t[0],t[1],!t[2])}},noi(e,t,n=1900){if(!t)return;r[e]?.remove(),clearTimeout(i[e]);let a=document.createElement(`div`);a.className=`loi`,a.dataset.neo=`dau${e}`,a.append(t,document.createElement(`i`)),a.style.visibility=a._v=`hidden`,s.append(a),r[e]=a,i[e]=setTimeout(()=>a.remove(),n)},bao(e,t=2200){if(k._b?.remove(),!e)return;let n=document.createElement(`div`);n.className=`bao`,n.innerHTML=e,s.append(n),k._b=n,f=!0,clearTimeout(k._t),k._t=setTimeout(()=>n.remove(),t)},chuY(e){u.find(t=>+t.dataset.neo===e)?.animate([{scale:1,boxShadow:`0 0 0 0 #7fd6ff`},{scale:1.14,boxShadow:`0 0 0 5px #7fd6ff`},{scale:1,boxShadow:`0 0 0 0 #7fd6ff00`}],{duration:620,iterations:2})},vong(e,t){t<=0?(k._v?.remove(),k._v=null):(k._v||(k._v=document.createElement(`div`),k._v.className=`vong`,s.append(k._v)),k._v.dataset.neo=`dau${e}`,k._v.style.setProperty(`--k`,`${t*100}%`))},lop(e){O(c,e)},khung(e){O(l,e&&`<div class="bang"><div class="khung" role="dialog">${e}</div></div>`)},get noiDung(){return l.querySelector(`.khung`)?.innerHTML??``},get phuMo(){return!!l.innerHTML},get dangMo(){return!!(c.innerHTML||l.innerHTML)},hien(e){return[...o.querySelectorAll(`[data-v="${e}"]`)].find(e=>!e.disabled&&e.offsetWidth&&getComputedStyle(e).visibility!==`hidden`)},tua(e){a(`.tren`).classList.toggle(`dangTua`,e)},chonLa(e,t,n,r,i){k.khung(`<h2>Tráo lá</h2><p>Bấm một lá trên tay và một lá dưới đáy bộ bài.</p><div class="hang" style="align-items:center"><div><p>Tay Út</p>${e.map((e,t)=>`<button class="la ${n===t?`chon`:``}" data-v="cTay" data-x="${t}">${tx(e)}</button>`).join(` `)}</div><b style="font-size:calc(24*var(--d))">⇄</b><div><p>Đáy bộ bài</p>${t.map((e,t)=>`<button class="la ${r===t?`chon`:``}" data-v="cDay" data-x="${t}">${tx(e)}</button>`).join(` `)}</div></div><p>${i}</p><div class="hang"><button class="phu2" data-v="cThoi">Giữ bài cũ</button><button data-v="cDoi">Đổi</button></div>`)},soTat(e,t=`dong`){return`<h2>Sổ tật</h2><p>Số lần thấy mỗi cử chỉ trong trận này. Cuối ván lộ ai gian thì sổ tự chia cột.</p><table><tr><th></th>${g.map(e=>`<th>${_[e]}</th>`).join(``)}<th>số ván gian</th></tr>${[1,2,3].map(t=>`<tr><td>${aS[t]}</td>${g.map(n=>{let[r,i]=e[t][n];return`<td class="n ${r>i&&r>1?`nghi`:``}">${r} / ${i}</td>`}).join(``)}<td class="n">${e[t].gian} / ${e[t].van}</td></tr>`).join(``)}</table><p>Số trước: thấy ở ván người đó <b class="nghi">có gian</b>. Số sau: ở ván sạch.</p><div class="hang"><button data-v="${t}">Đóng</button></div>`},ketVan(e,{doi:t,cuChi:n,cuoi:r,oan:i=[]}){let a=e.bai?Object.entries(e.bai).map(([e,t])=>`<tr><td>${aS[e]}</td><td>${t.tay.map(sS).join(``)}</td><td>${t.ta}</td></tr>`).join(``):``,{dau:o,giai:s}=y9(e,aS,h9),c=[1,2,3].filter(t=>e.trongVan[t]).map(t=>{let r=e.gian.find(e=>e.ghe===t),i=Object.entries(n[t]).map(([e,t])=>`${_[e]}${t>1?` ×`+t:``}`).join(`, `);return!r&&!i?``:`<tr><td>${aS[t]}</td><td class="${r?`nghi`:``}">${r?r.kieu===`trao`?`có tráo lá`:`có liếc bài`:e.giaBo?.includes(t)&&i?`giả bộ dụ hô!`:`không gian`}</td><td>${i||`không thấy gì`}</td></tr>`}).join(``),l=[...s,...i];for(let t of e.tru)l.push(`${aS[t.i]} ăn hũ nhưng còn thiếu tiền vu oan, nên trừ ${h9(t.x)} đền cho ${aS[t.ai]}.`);if(e.kieu===`bip`){let t=e.gian.find(t=>t.ghe===e.batDuoc);l.push(`${aS[e.batDuoc]} ${t?.kieu===`trao`?`có tráo lá`:`có liếc bài`}, nên hũ về tay ${aS[e.nguoiHo]}. Ai lỡ góp vào hũ thì mất phần đó.`)}k.khung(`<h2>${oS(o)}</h2><p>Út <b class="${t>0?`duong`:t?`am`:``}">${t>0?`+`:``}${t?h9(t):`huề vốn`}</b></p>${a?``:l.map(e=>`<p>${e}</p>`).join(``)}<div class="bon">${a?`<table>${a}</table>`:``}<div class="ben">${a?l.map(e=>`<p>${e}</p>`).join(``):``}${c?`<table><tr><th>Ai</th><th>Lộ bài gian</th><th>Út đã thấy</th></tr>${c}</table>`:e.gian.length?``:`<p>Ván này không ai gian.</p>`}</div></div><div class="hang"><button data-v="so2" class="phu2">Sổ tật</button><button data-v="tiep">${r?`Xem kết quả`:`Ván tiếp`}</button></div>`)}};return k}((e,t)=>{TC(),Y(`nut`),oO(e,t)}),xD=matchMedia(`(orientation:portrait) and (pointer:coarse) and (max-width:660px)`);xD.addEventListener(`change`,()=>SD());var SD=()=>{if(bD)return bD.nhip(xD.matches);let e=pD||sD||xD.matches?0:aD||!Q||Q.xong&&!Q.boBai?.[0]?1:Q.boBai?.[0]?2.6:_D?3:1;Z.toc=e,$.tua(e>1)},CD=e=>{let t=oD;oD=null,t?.(e)};function wD(){if(!Q?.trong)return;let e=Q.xem(0),t=e.chon&&oD?.loai!==`x`?e.chon:null;$.ve({van:Q.van,soVan:Q.L.soVan,bb:Q.bb,chip:Q.chip,ban:e.ban,tay:e.tay,toi:gD,treo:Q.xong?[0,0,0,0]:Q.treo,keu:fD&&!gD&&Q.duocKeu(0),choKeu:Math.max(0,Q.L.nghiKeu-(Q.van-Q.keuCuoi)),het:Q.xong||Q.boBai[0],pot:Q.xong?0:Q.pot,lam:cD,trong:Q.trong,boBai:Q.boBai,luot:Q.cho.loai===`danh`?Q.cho.ghe:-1,ngam:Z.ngam,ho:aD,hoDuoc:[0,1,2,3].map(e=>e>0&&fD&&!gD&&Q.duocHo(0,e)),daHo:Q.daHo[0],gianDuoc:fD&&!gD&&Q.duocGian(0),co:Q.boBai[0]||!e.tay.length?``:m([...e.tay,...e.ban]),chon:t&&oD?{...t,con:Q.chip[0]}:null}),SD()}var TD=()=>[...Q.chip.map((e,t)=>e+(Q.xong?0:Q.treo[t])),...Q.gop.map(e=>Q.xong?0:e)],ED=()=>Z.chip(TD()),eO=(e,t,n)=>{if(!e)return;let r=lS(t,e);r&&($.noi(e,r,n),dw(e))},tO=e=>{for(let t of e)t.ghe&&(lD[t.ghe][t.g]=(lD[t.ghe][t.g]??0)+1)};async function nO(e){aD=!1,e.dung||rD.push(`${TE[e.ghe]} vu oan ${TE[e.ai]}, đền ${h9(e.den)}.`),$.im(),wD(),Y(`bip`),Z.ngam=e.ai||e.ghe,e.ghe&&(Z.tam(e.ghe,`ngo`),eO(e.ghe,`ho`,2200)),$.bao(`<b style="font-size:1.5em;color:#ffd257">BỊP!</b><br>${TE[e.ghe]} chỉ thẳng ${TE[e.ai]}`,2400),await Z.nghi(1.25),e.dung?(e.ai&&(Z.tam(e.ai,`bat`),eO(e.ai,`biBat`,2600)),Y(e.ghe===0?`dung`:e.ai===0?`sai`:`dung`),$.bao(`Trúng phóc! ${TE[e.ai]} ${e.gian===`trao`?`có tráo lá`:`có liếc bài`}. ${TE[e.ghe]} ăn ${h9(e.an)}`,2800),await Z.nghi(1.9)):(Y(`sai`),$.bao(`Oan rồi! ${TE[e.ghe]} đền ${TE[e.ai]} ${h9(e.den)}. Hết ván mới trao.`,2600),eO(e.ghe,`hoSai`),await ED(),Y(`chip`,e.ai,5),e.ai&&eO(e.ai,`oan`),await Z.nghi(.9),e.ghe&&Z.tam(e.ghe,`thuong`)),ED(),Z.ngam=0,wD()}var rO={async su(e){if(await dD,e.loai===`danh`?await yD[e.ghe]:[`cup`,`ho`,`ket`].includes(e.loai)&&await Promise.all(yD),e.loai===`vanMoi`)Z.don(),cD=[``,``,``,``],lD=[{},{},{},{}],rD=[],hD=null,mD=Q.chip.map((e,t)=>e+Q.gop[t]),Z.gio(x(Q.van)),mw(Q.van>=Q.L.vanToi),cD[Q.nho]=`mù ${h9(Q.cuoc[Q.nho])}`,cD[Q.lon]=`mù ${h9(Q.cuoc[Q.lon])}`,wD(),Q.van===1&&Z.chip([...mD,0,0,0,0]),Z.gonXu(),ED(),Q.van===Q.L.soVan&&$.bao(`<b style="color:#ffd257">Ván chót!</b> Mù gấp đôi.`,2600),Q.van===Q.L.vanToi&&$.bao(`Hẻm lên đèn. Từ giờ coi chừng cúp điện!`,2600),Y(`chia`),await Z.chia(Q.trong),await Z.baiTay(Q.xem(0).tay),Y(`lat`),fD=!0,Q.van===1&&(X.thu?(eO(X.thu,`thu`,3e3),$.bao(`Thù riêng: trận trước <b style="color:#ffd257">${TE[X.thu]}</b> bắt Út. Bắt lại cho đã!`,3200)):eO(1+Math.floor(Math.random()*3),`chao`)),wD();else if(e.loai===`cuChi`){for(let e=1;e<4;e++)Z.nhin(e,Q.nhin[e]);let e=Q.xem(0).thay;tO(e);let t={};for(let n of e)(t[n.ghe]??=[]).push(n.g);_D=!1,SD();let n=Object.entries(t).filter(([e])=>+e).map(([e,t])=>yD[e]=Promise.resolve(yD[e]).then(async()=>{for(let n of t)await Z.cuChi(+e,n)}));if(iD.sucMay(1)<.3&&Q.conChoi(1)&&Math.random()<.3&&eO(1,`xau`,2300),n.length){let e=!1;for(Promise.all(n).then(()=>{e=!0});!e&&!_D&&!Q.boBai[0];)await Z.nghi(.06);await Z.nghi(.4)}else await Z.nghi(.15)}else if(e.loai===`nghi`)wD(),!X.daTua&&!vD&&Q.van>1&&!Q.boBai[0]&&(vD=!0,$.bao(`Chạm bàn để tua nhanh lượt máy`,2600)),await Z.nghi(.35+Math.random()*.5);else if(e.loai===`danh`){let t=e.ghe;cD[t]={bo:`đã bỏ`,xem:`xem`,theo:`theo ${h9(e.x)}`,to:`tố lên ${h9(e.toi??0)}`}[e.viec]+(e.het?` (tất tay)`:``),wD(),t&&Math.random()<(e.het||e.viec===`to`?.75:.32)&&eO(t,e.het?`het`:e.viec),await Z.danh(t,e.viec,e.x?TD():null,()=>Y(e.x?`chip`:e.viec===`bo`?`bo`:`go`,t,e.x?v5(e.x).length+(e.viec===`to`?2:0):0)),e.x||ED(),await Z.nghi(.12)}else if(e.loai===`lat`){cD=cD.map((e,t)=>Q.boBai[t]?e:``);let t=Z.lat(e.moi);e.moi.forEach((e,t)=>setTimeout(()=>Y(`lat`),t*340)),await t,wD()}else if(e.loai===`cup`){aD=!1,gD=!0,Z.cup(!0),Y(`cup`);for(let e=1;e<4;e++)Z.nhin(e,-1);$.im(),eO(Q.trong[1]?1:3,`cup`),wD(),await Z.nghi(.8),(Q.boBai[0]||!Q.trong[0])&&await Z.nghi(1.2)}else if(e.loai===`coDien`){for(let t of e.nghe)t&&(Y(`sot`,t),await Z.nghi(.7));$.lop(``),Z.cup(!1),gD=!1,Y(`coDien`);let t=e.nghe.filter(Boolean);$.bao(t.length?`Lúc tối nghe sột soạt phía <b>${t.map(e=>TE[e]).join(`, `)}</b>`:`Có điện rồi. Lúc tối không nghe gì lạ.`,3200),wD(),await Z.nghi(.9)}else if(e.loai===`ho`)e.ai===0&&!e.dung&&tD.biOan++,e.ai===0&&e.dung&&(tD.batSep[e.ghe]=(tD.batSep[e.ghe]??0)+1),hD=e.ghe,await nO(e);else if(e.loai===`ket`){aD=fD=!1,$.im();let t=e.k;t.gian.find(e=>e.ghe===0)&&(t.batDuoc===0?tD.biBat++:(tD.thoat++,tD.trongToi&&tD.toiThoat++,nD&&tD.meoThoat++)),tD.trongToi=nD=!1,tD.anLon=Math.max(tD.anLon,Q.chip[0]-mD[0]),tD.day=Math.min(tD.day,Q.chip[0]),t.nguoiHo=hD,t.trongVan=[...Q.trong],t.gop=[...Q.gop],t.phan=Q.phan;let{an:n,chinh:r}=y9(t,TE,h9);if(n.includes(0)&&t.bai?.[0]&&/cù lũ|tứ quý|phá sảnh/i.test(t.bai[0].ta)&&(tD.manh=t.bai[0].ta),Z.ngam=0,wD(),t.bai){for(let[e,n]of Object.entries(t.bai))cD[e]=n.ta,+e&&(Y(`lat`),await Z.ngua(+e,n.tay)),wD(),await Z.nghi(.25);await Z.nghi(.35);let e=new Set(r.flatMap(e=>_9([...t.bai[e].tay,...Q.ban])));await Z.noi(e,r),await Z.nghi(.7)}await ED(),Y(n.includes(0)?`an`:`chip`,n[0]??0,9,`an`);for(let e of n)e&&eO(e,t.kieu===`bip`?`hoDung`:`an`);await Z.nghi(.7);let i=t.khoe.filter(e=>e.ghe).slice(0,2);for(let e of i)eO(e.ghe,e.kieu===`trao`?`khoeTrao`:`khoeLiec`,2e3);i.length&&await Z.nghi(1.3);for(let e=1;e<4;e++)if(Q.trong[e]){let n=t.gian.some(t=>t.ghe===e);uD[e].van++,n&&uD[e].gian++;for(let t of g)uD[e][t][+!n]+=lD[e][t]??0}$.im(),$.bao(``),$.ketVan(t,{doi:Q.chip[0]-mD[0],cuChi:lD,cuoi:Q.hetTran||!Q.chip[0],oan:rD}),await new Promise(e=>{oD=e}),$.khung(``)}},luot:()=>new Promise(e=>{oD=e,wD()}),toi:async()=>{$.lop(`<div class="den">CÚP ĐIỆN!<small>Không ai thấy ai. Tráo dễ gây sột soạt.</small><div class="dem"></div></div><div class="nhanh">${Q.duocGian(0)?`<button data-v="trao">Tráo lá lẹ tay</button>`:``}<button class="yen" data-v="yen">Ngồi yên nghe ngóng</button></div>`);let e=new Promise(e=>{oD=e});Z.chay(4.5,e=>{let t=document.querySelector(`.dem`);t&&(t.style.transform=`scaleX(${1-e})`)},!1).then(()=>gD&&CD(null)),await e,$.lop(``)},chot:async()=>{$.lop(`<div class="hoi" style="pointer-events:auto">Sắp lật bài. Nghi ai thì bấm BỊP! ngay<small>chạm bàn để lật luôn</small><div class="dem"></div></div>`),wD();let e=new Promise(e=>{oD=e,oD.loai=`x`,oD.tu=performance.now()});Z.chay(Q.boBai[0]?1.7:3.2,e=>{let t=document.querySelector(`.dem`);t&&(t.style.transform=`scaleX(${1-e})`)},!1).then(async()=>{for(;aD;)await Z.nghi(.2);CD(null)}),await e,await dD,$.lop(``)}},iO=()=>{sD=null,$.khung(``),SD(),wD(),gD&&CD(null)},aO=()=>{let e=sD,t=Q.xem(0).tay,n=[...t];e.a!=null&&e.c!=null&&(n[e.a]=e.mo[e.c]),$.chonLa(t,e.mo,e.a,e.c,e.a!=null&&e.c!=null?`Đổi xong sẽ có: <b class="nghi">${m([...n,...Q.ban])}</b>`:`Đang có: <b>${m([...t,...Q.ban])}</b>`)};async function oO(e,t){if(!bD?.bam(e,t)){if(e===`khan`)return bO();if(e===`vaoTL`)return xO();if(e===`vaoBinh`)return xO(cE);if(e===`vaoCT`)return xO(wE);if(e!==`moTo`&&e!==`thoiTo`&&e!==`moGian`){if(e===`bo`||e===`theo`)return CD({viec:e});if(e===`to`||e===`het`)return CD({viec:`to`,toi:e===`het`?Q.luaChon(0).het:+t});if(e===`nguoi`)return t=+t,aD?sO(t):cO(t);if(e===`bip`)aD=!aD,wD(),aD&&$.im(),aD&&$.bao(`Ai đang gian? <b style="color:#ffd257">Trúng ăn cả hũ, vu oan đền bằng cả hũ</b>`,3200);else if(e===`trao`){let e=Q.duocGian(0)&&Q.moTrao(0,gD);if(!e)return;tD.trongToi=gD,sD={mo:e,a:null,c:null},aD=!1,SD(),aO()}else{if(e===`cTay`)return sD.a=+t,aO();if(e===`cDay`)return sD.c=+t,aO();if(e===`cThoi`)return iO();if(e===`cDoi`){let e=sD;if(e.a==null||e.c==null)return;let t=Q.chonTrao(0,e.a,e.c);return iO(),await Z.baiTay(Q.xem(0).tay),Y(`chia`),t||$.bao(`Lá đó vừa bị người khác lấy mất!`),wD()}if(e===`meo`){if(!Q.keuMeo(0))return;nD=!Q.xem(0).toiGian,Y(`meo`);for(let e=1;e<4;e++)Q.conChoi(e)&&Z.nhin(e,4);return $.bao(`Út la lên: <b style="color:#ffd257">"Ê, mèo tha cá kìa!"</b> Cả bàn quay lại nhìn.`,2600),eO([1,2,3].filter(e=>Q.conChoi(e))[Math.floor(Math.random()*1.99)]??1,`meo`),wD()}if(e===`liec`)return pD=!0,SD(),$.khung(`<h2>Liếc bài ai?</h2><p>Thấy ngẫu nhiên một trong hai lá của người đó.</p><div class="hang">${[1,2,3].filter(e=>Q.conChoi(e)).map(e=>`<button data-v="liecAi" data-x="${e}">${TE[e]}</button>`).join(``)}<button class="phu2" data-v="dong">Thôi</button></div>`);if(e===`liecAi`){let e=Q.liec(0,+t);return oO(`dong`),e==null?void 0:(Z.ngam=+t,Z.can=.6,$.bao(`${TE[t]} có lá ${sS(e)}`,3600),Y(`soi`),await Z.nghi(1.4),Z.can=0,Z.ngam=Q.nhin[0]>0?Q.nhin[0]:0,wD())}if(e===`so`)return pD=!0,SD(),$.khung($.soTat(uD));if(e===`so2`)return $._ket=$.noiDung,$.khung($.soTat(uD,`veKet`));if(e===`veKet`)return $.khung($._ket);if(e===`dung`)return pD=!0,SD(),$.khung(`<h2>Tạm dừng</h2><div class="hang"><button data-v="dong">Chơi tiếp</button><button class="phu2" data-v="so">Sổ tật</button><button class="phu2" data-v="bang">Bảng bài</button><button class="phu2" data-v="day">Cách chơi</button><button class="phu2" data-v="khan">Đổi khăn xả xui</button><button class="phu2" data-v="tieng">${X.tat?`Bật`:`Tắt`} tiếng</button><button class="phu2" data-v="ve">Bỏ trận</button></div>`);if(e===`soDH`)return $.khung(`<h2>Danh hiệu ${X.dh.length}/${dS.length}</h2>${pS(X.dh)}<div class="hang"><button data-v="nha">Đóng</button></div>`);if(e===`dong`)return pD=!1,$.khung(``),wD();if(e===`tieng`)return X.tat=!X.tat,EC(X.tat),eD(),oO(`dung`);if(e===`ve`)return location.reload();if(e===`bang`)return $.khung(lO);if(e===`day`)return pO=0,hO();if(e===`dayTiep`)return pO++,hO();if(e===`dayThoi`)return X.daDay=!0,eD(),mO?.(),mO=null,Q&&!Q.xong?oO(`dong`):$.khung(``);if(e===`tiep`||e===`yen`)return CD(null);if(e===`muc`)return X.muc=t,eD(),gO();if(e===`vao`)return SO();if(e===`nha`)return $.phuMo&&!Q&&!bD?$.khung(``):gO()}}}}function sO(e){if(!Q.duocHo(0,e))return;let t=iD.ho(0,e);t.dung?(tD.hoDung++,tD.hoTrung[e]=1):tD.hoSai++,hD=0,aD=!1,dD=nO(t).then(()=>{(Q.xong||Q.cho.loai!==`danh`||Q.cho.ghe!==0)&&CD(null),wD()})}function cO(e){Z.ngam=Z.ngam===e?0:e,Q.nhin[0]=Z.ngam||-1,Z.huong=[0,0],wD()}{let e=null,t=Z.r.domElement;t.style.touchAction=`none`;let n=(e,t)=>{let n=0,r=innerHeight*.24;for(let i of[1,2,3]){let a=Z.diem(`dau`+i),o=Math.hypot(a[0]-e,a[1]-t);o<r&&(r=o,n=i)}return n};t.addEventListener(`pointerdown`,r=>{TC(),!Q||Q.xong||$.phuMo||$.dangMo&&!document.querySelector(`.hoi`)||(e={x:r.clientX,y:r.clientY,h:[...Z.huong],ai:n(r.clientX,r.clientY),t:performance.now(),keo:!1},t.setPointerCapture(r.pointerId))}),t.addEventListener(`pointermove`,t=>{if(!e)return;let n=t.clientX-e.x,r=t.clientY-e.y;!e.keo&&Math.hypot(n,r)>12&&(e.keo=!0),e.keo&&!e.soi&&(Z.huong=[Math.max(-.75,Math.min(.75,e.h[0]+n/innerWidth*1.3)),Math.max(-.35,Math.min(.4,e.h[1]+r/innerHeight*.8))])});let r=()=>{if(!e)return;let t=e;if(e=null,$.vong(1,0),Z.can=0,(!t.keo||t.soi)&&!t.soi){if(aD&&t.ai)return sO(t.ai);t.ai?cO(t.ai):oD?.loai===`x`?!aD&&performance.now()-oD.tu>500&&CD(null):!oD&&!Q.xong&&!Q.boBai[0]&&!aD?(_D=!0,X.daTua||(X.daTua=!0,eD()),SD()):(Z.huong=[0,0],Q.ban.length&&Z.coi(Z.ban>0?0:3.5))}};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),Z.moiKhung(()=>{if(bD){bD.khung?.(),$.dat(Z.diem,Z.vung,Z.tl.dangVung);return}if(Z.giuBan=!!Q?.ban?.length&&$.g.classList.contains(`moTo`),$.dat(Z.diem,Z.vung),!e||e.keo||!e.ai||e.soi||aD||!fD||gD)return;let t=(performance.now()-e.t)/1e3-.35;if(!(t<=0)){if(Q.daSoi[`0-${e.ai}`]||!Q.conChoi(e.ai))e.soi=!0,$.bao(Q.conChoi(e.ai)?`Ván này nhìn chằm chằm người này rồi.`:`Người này bỏ bài rồi.`);else if(Z.ngam!==e.ai&&(Z.ngam=e.ai,Q.nhin[0]=e.ai,wD()),Z.can=Math.min(1,t/.8),$.vong(e.ai,t/1.65),t>1.65){e.soi=!0,$.vong(1,0);let t=Q.soi(0,e.ai),n=e.ai;if(t){tO(t),Y(`soi`);let e=[...new Set(t.map(e=>e.g))];$.bao(e.length?`${TE[n]}: <b style="color:#ffd257">${e.map(e=>_[e]).join(`, `)}</b>`:`${TE[n]} tỉnh bơ, không thấy gì lạ.`,2600),(async()=>{for(let t of e)await Z.cuChi(n,t)})()}}}})}addEventListener(`keydown`,e=>{if(!Q||$.phuMo||$.dangMo&&!gD&&!document.querySelector(`.hoi`))return;let t=gS(e.key,e=>!!$.hien(e),e.repeat);t&&(e.preventDefault(),$.hien(t).click())});var lO=`<h2>Bảng bài, từ mạnh tới yếu</h2><table>${[[`Thùng phá sảnh`,`5 lá liền nhau, cùng chất`],[`Tứ quý`,`4 lá giống nhau`],[`Cù lũ`,`3 lá giống nhau và 1 đôi`],[`Thùng`,`5 lá cùng chất`],[`Sảnh`,`5 lá liền nhau`],[`Ba lá`,`3 lá giống nhau`],[`Hai đôi`,`2 đôi khác nhau`],[`Một đôi`,`2 lá giống nhau`],[`Bài lẻ`,`so lá cao nhất, A lớn nhất`]].map(([e,t])=>`<tr><td><b>${e}</b></td><td>${t}</td></tr>`).join(``)}</table><p>Game tự ghép 5 lá mạnh nhất cho Út.</p><div class="hang"><button data-v="dong">Đóng</button></div>`,uO=[[`Ghép bài mạnh nhất thì ăn hũ`,`Út có 2 lá, ghép với 5 lá chung giữa bàn. Chưa rành bài cũng chơi được: game ghi sẵn Út đang có gì.`],[`Mỗi ván được gian 1 lần`,`Bấm <b>Ăn gian</b>. Nhớ nhìn mắt mọi người trước: không ai nhìn Út thì hãy làm.`],[`Nghi ai thì bấm BỊP!`,`Ai nuốt nước bọt, run tay hay thò tay gầm bàn là đáng nghi. Trúng thì ăn cả hũ, oan thì đền bằng cả hũ.`]],dO=[`Mẹo đọc tật`,`Mỗi người có 2 tật hay lộ khi gian, xem lại trong <b>Sổ tật</b>. <b>Chạm</b> vào ai để nhìn người đó, <b>giữ 2 giây</b> để nhìn chằm chằm. Ai lơ đãng thì khó thấy Út gian hơn. <b>Chạm bàn</b> lúc máy đi để tua nhanh.`],fO=()=>X.daDay?[...uO,dO]:uO,pO=0,mO=null,hO=()=>{let e=fO();if(pO>=e.length)return oO(`dayThoi`);let[t,n]=e[pO];$.khung(`<h2>${t}</h2><p>${n}</p><p>${e.map((e,t)=>t===pO?`●`:`○`).join(` `)}</p><div class="hang"><button class="phu2" data-v="dayThoi">Bỏ qua</button><button data-v="dayTiep">${pO===e.length-1?`Vô bàn!`:`Tiếp`}</button></div>`)};function gO(){bD?.dong(),Q=bD=null,$.ban(!1),$.khung(``),Z.don(),Z.gio(.35),$.lop(w9({muc:X.muc,MUC:y,dong:X.tran?`Poker: ${X.tran} trận, thắng ${X.thang}${X.chuoi>1?`, đang thắng liền ${X.chuoi}`:``}. ${function(){let e=Object.values(X.nho).filter(e=>e?.van);return e.length?`Cả hẻm nghĩ Út gian ${Math.round(100*e.reduce((e,t)=>e+t.gian/t.van,0)/e.length)}% số ván`:``}()}`:`Chip ảo, chơi vui, không ăn tiền`,dh:X.tran?`${X.dh.length}/${dS.length}`:``}))}var _O=!1,vO=!0,yO=()=>{vO||Z.doiKhan(),vO=!1};async function bO(){if(_O)return;_O=!0,vO=!Q&&!bD,Y(`khan`);let e=Z.toc;$.phuMo&&(Q||bD)&&oO(`dong`),Z.toc||=e||1;let t=await Z.doiKhan();_O=!1,$.bao(`<b style="color:#ffd257">${t.ten}</b><br>${t.loi}`,2600)}async function xO(e=xw){bD?.dong(),$.lop(``),$.khung(``),$.bao(``),yO(),bD=e({san:Z,mh:$,luu:X,ghi:eD,veSanh:gO,doiKhan:bO}),window.__tl=void 0}async function SO(){for($.lop(``),$.khung(``),$.bao(``),yO(),X.daDay||await new Promise(e=>{mO=e,pO=0,hO()}),tD=uS(),tD.thu=X.thu,nD=!1,iD=new A({muc:X.muc,nho:X.nho}),Q=iD.ban,uD=[0,1,2,3].map(()=>({van:0,gian:0,...Object.fromEntries(g.map(e=>[e,[0,0]]))})),$.ban(!0),window.__tran=void 0;!Q.hetTran&&Q.chip[0]>0;)await j(iD,rO),await dD;let e=Q.chip.map((e,t)=>[e,t]).sort((e,t)=>t[0]-e[0]),t=Q.chip[0]===e[0][0];X.nho=iD.nho,X.tran++,t&&X.thang++,X.chuoi=t?X.chuoi+1:0;let n=X.tran>1&&Q.chip[0]>X.kyLuc;X.kyLuc=Math.max(X.kyLuc,Q.chip[0]),Object.assign(tD,{thang:t,chip:Q.chip[0],muc:X.muc});let r=fS(tD,X.dh);X.dh=[...X.dh,...r.map(e=>e[0])],eD();let i=dS.filter(e=>!X.dh.includes(e[0])&&(e[0]!==`han`||Object.keys(tD.batSep).length)),a=i[X.tran%Math.max(1,Math.min(3,i.length))],[o,s]=Object.entries(tD.batSep).sort((e,t)=>t[1]-e[1])[0]??[0,0];X.thu=+o,eD(),Y(t?`thang`:`sai`),$.ban(!1);for(let e=1;e<4;e++)Z.tam(e,t?`bat`:`thuong`);$.khung(`<h2>${t?`Út ăn cả hẻm!`:Q.chip[0]?`Hết trận rồi`:`Út cháy túi!`}</h2><table>${e.map(([e,t],n)=>`<tr><td>${n+1}</td><td><b>${TE[t]}</b></td><td>${h9(e)}</td></tr>`).join(``)}</table><p>${t?`Chú Ba đang tính lại sổ, tính hoài không ra.`:`${TE[e[0][1]]} cười toe, rót thêm ly trà đá cho Út gỡ.`}</p>${r.length?`<p class="dhm">Danh hiệu mới: ${r.map(e=>`<b>${e[1]}</b>`).join(` `)}</p>`:``}<p>${[`Hô trúng ${tD.hoDung}, hô oan ${tD.hoSai}, gian trót lọt ${tD.thoat}, bị bắt ${tD.biBat}`,X.chuoi>1?`Thắng liền ${X.chuoi} trận!`:``,n?`Kỷ lục chip mới!`:``].filter(Boolean).join(` · `)}</p>${s?`<p><b class="nghi">${TE[o]} bắt Út ${s} lần.</b> Trận sau phục thù!</p>`:``}${a?`<p>Thử lần tới: <b>${a[2][0].toLowerCase()+a[2].slice(1)}</b></p>`:``}<div class="hang"><button class="phu2" data-v="nha">Về đầu hẻm</button><button data-v="vao">Gỡ ván nữa!</button></div>`)}EC(X.tat),gO(),window.__san=void 0,window.__xong=!0;