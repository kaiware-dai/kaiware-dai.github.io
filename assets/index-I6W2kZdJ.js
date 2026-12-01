(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>`<span class="v">${e}</span>`,t=class extends Error{constructor(){super(`stale response dropped`),this.name=`StaleError`}},n=null,r=0,i=0,a=new Map;function o(){return n||(n=new Worker(new URL(`/assets/worker-XsQ3YL-w.js`,``+import.meta.url),{type:`module`}),n.onmessage=e=>{let n=e.data,r=a.get(n.seq);r&&(a.delete(n.seq),n.kind===`error`?r.reject(Error(n.message)):n.kind===`compute`&&n.seq!==i?r.reject(new t):r.resolve(n))},n.onerror=e=>{let t=Error(e.message||`worker error`);for(let e of a.values())e.reject(t);a.clear()},n)}function s(e){let t=++r,n=new Promise((e,n)=>a.set(t,{resolve:e,reject:n}));return o().postMessage({...e,seq:t}),{seq:t,promise:n}}async function c(e){let{seq:t,promise:n}=s({kind:`compute`,config:e});i=t;let r=await n;return{result:r.result,ms:r.ms}}async function l(){let{promise:e}=s({kind:`presetTable`});return(await e).table}async function u(e,t,n){let{promise:r}=s({kind:`presetFr1`,bwMHz:e,scsKHz:t,tp:n});return(await r).config}var d=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`rb0`,url:`rb0`,path:`alloc.RB_start`,type:`int`},{key:`nrb`,url:`nrb`,path:`alloc.L_RBs`,type:`int`},{key:`mcs`,url:`mcs`,path:`alloc.I_MCS`,type:`int`},{key:`map`,url:`map`,path:`alloc.mappingType`,type:`str`},{key:`s`,url:`s`,path:`alloc.S`,type:`int`},{key:`len`,url:`l`,path:`alloc.L`,type:`int`},{key:`mtab`,url:`mtab`,path:`pusch.mcs_Table`,type:`nstr`},{key:`mtabtp`,url:`mtabtp`,path:`pusch.mcs_TableTransformPrecoder`,type:`nstr`},{key:`pi2`,url:`pi2`,path:`pusch.tp_pi2BPSK`,type:`bool`},{key:`xoh`,url:`xoh`,path:`pusch.xOverhead`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`nid`,url:`nid`,path:`pusch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`sid0`,url:`sid0`,path:`pusch.scramblingID0`,type:`nint`},{key:`sid1`,url:`sid1`,path:`pusch.scramblingID1`,type:`nint`},{key:`npid`,url:`npid`,path:`pusch.nPUSCH_Identity`,type:`nint`},{key:`scid`,url:`scid`,path:`alloc.n_SCID`,type:`int`},{key:`l0`,url:`pos`,path:`cell.dmrs_TypeA_Position`,type:`int`},{key:`add`,url:`add`,path:`pusch.dmrs_AdditionalPosition`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`},{key:`rv`,url:`rv`,path:`alloc.rv_id`,type:`int`},{key:`bits`,url:`bits`,path:`bits.kind`,type:`str`},{key:`seed`,url:`seed`,path:`bits.seed`,type:`int`}],f=Object.fromEntries(d.map(e=>[e.key,e])),p=new Map(d.map(e=>[e.url,e])),m=()=>({bw:20,scs:30,tp:!1,ov:{}});function h(e,t){let n=e;for(let e of t.split(`.`))n=n?.[e];return n??null}function g(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function _(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))g(n,f[e].path,r);return n}function v(e,t){let n=t.trim();switch(e){case`str`:return{v:n};case`nstr`:return{v:n===``?null:n};case`bool`:return n===`1`||n===`true`?{v:!0}:n===`0`||n===`false`?{v:!1}:{err:`1 か 0 で指定してください`};case`nint`:case`int`:return e===`nint`&&n===``?{v:null}:/^-?\d+$/.test(n)?{v:Number(n)}:{err:`整数で入力してください`};case`hex`:{let e=/^(?:0x)?([0-9a-f]+)$/i.exec(n);return e&&e[1].length<=8?{v:parseInt(e[1],16)}:{err:`16 進数で入力してください（例: 0x4601）`}}}}function y(e,t){return t==null?``:e===`bool`?t?`1`:`0`:e===`hex`?`0x${t.toString(16).toUpperCase()}`:String(t)}function b(e,t,n,r){h(t,f[n].path)===r?delete e.ov[n]:e.ov[n]=r}var x=`#/pusch/sim`;function S(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.tp&&t.set(`tp`,`1`);for(let n of d){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nstr`||n.type===`nint`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):y(n.type,r)))}let n=t.toString();return x+(n?`?${n}`:``)}function C(e){let t=m(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),t.tp=n.get(`tp`)===`1`;for(let[e,r]of n){let n=p.get(e);if(!n)continue;let i=v(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var w=(e,t=!1)=>e===1?`pi/2-BPSK`:e===2?`QPSK`:e===4?`16QAM`:e===6?`64QAM`:e===8?`256QAM`:t?`pi/2-BPSK`:`QPSK`,T=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,E=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}${r.reset===!1?``:`<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button>`}</div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,D=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,O=(e,t)=>`<select data-k="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</select>`,k={"pi/2-BPSK":`π/2-BPSK`},A=[128,256,512,1024,2048,4096,8192];function j(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="送信パラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>キャリア</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">チャネル帯域幅</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${T(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${E(`grid`,`グリッド幅`,D(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${E(`fft`,`FFT サイズ`,O(`fft`,A.map(String)),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
    </section>

    <section>
      <h3>割当</h3>
      <div class="alloc" aria-hidden="true"><span id="alloc-bar"></span></div>
      <div class="row2">
        ${E(`rb0`,`開始`,D(`rb0`),{sym:`${e(`RB`)}<sub>start</sub>`})}
        ${E(`nrb`,`RB 数`,D(`nrb`),{sym:`${e(`L`)}<sub>RBs</sub>`})}
      </div>
      ${E(`map`,`PUSCH mapping type`,T(`map`,[[`typeA`,`type A`],[`typeB`,`type B`]]))}
      <div class="row2">
        ${E(`s`,`開始シンボル`,D(`s`),{sym:e(`S`)})}
        ${E(`len`,`シンボル数`,D(`len`),{sym:e(`L`)})}
      </div>
      <p class="fd-hint" id="sliv-hint"></p>
      <div class="slot-strip" id="slot-strip" aria-hidden="true">${Array.from({length:14},(e,t)=>`<i data-l="${t}">${t}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>
    </section>

    <section>
      <h3>MCS</h3>
      ${E(`mcs`,`MCS インデックス`,`<select data-k="mcs">${Array.from({length:32},(e,t)=>`<option value="${t}">${t}</option>`).join(``)}</select>`,{sym:`${e(`I`)}<sub>MCS</sub>`})}
      ${E(`mtab`,`MCS テーブル（mcs-Table）`,T(`mtab`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]),{reset:!0})}
      ${E(`mtabtp`,`MCS テーブル（mcs-TableTransformPrecoder）`,T(`mtabtp`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]))}
      ${E(`pi2`,`π/2-BPSK（tp-pi2BPSK）`,T(`pi2`,[[`0`,`無効`],[`1`,`有効`]]),{sym:`${e(`q`)} = 1`,hint:`有効にすると表の `+e(`I`)+`<sub>MCS</sub> 0, 1 が π/2-BPSK になる（Table 6.1.4.1-x）`})}
      <div class="fd"><div class="fd-h"><span class="fd-l">Transform precoding</span></div>
        <button type="button" class="switch" role="switch" data-k="tp" aria-checked="false"><span></span>DFT-s-OFDM</button>
        <p class="fd-hint">オフにすると CP-OFDM。プリセットの RB 数も変わる</p></div>
    </section>

    <section>
      <h3>識別子</h3>
      <div class="row2">
        ${E(`rnti`,`C-RNTI`,D(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
        ${E(`nid`,`スクランブル ID`,D(`nid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub>`,hint:``})}
        ${E(`pci`,`セル ID`,D(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
        ${E(`nsf`,`スロット番号`,D(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
        ${E(`sid0`,`scramblingID0`,D(`sid0`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}
        ${E(`sid1`,`scramblingID1`,D(`sid1`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>1</sup>`})}
        ${E(`npid`,`nPUSCH-Identity`,D(`npid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub><sup>PUSCH</sup>`})}
        ${E(`scid`,`n_SCID`,T(`scid`,[[`0`,`0`],[`1`,`1`]]),{sym:`${e(`n`)}<sub>SCID</sub>`})}
      </div>
    </section>

    <section>
      <h3>DMRS</h3>
      ${E(`l0`,`dmrs-TypeA-Position`,T(`l0`,[[`2`,`pos2`],[`3`,`pos3`]]),{sym:`${e(`l`)}<sub>0</sub>`})}
      ${E(`add`,`dmrs-AdditionalPosition`,T(`add`,[[`0`,`pos0`],[`1`,`pos1`],[`2`,`pos2`],[`3`,`pos3`]]))}
    </section>

    <section>
      <h3>トランスポートブロック</h3>
      ${E(`xoh`,`xOverhead`,T(`xoh`,[[``,`なし`],[`6`,`6`],[`12`,`12`],[`18`,`18`]]),{sym:`${e(`N`)}<sub>oh</sub><sup>PRB</sup>`,hint:`PUSCH-ServingCellConfig の xOverhead。TBS の RE 数から引く`})}
      ${E(`rv`,`冗長バージョン`,T(`rv`,[[`0`,`0`],[`1`,`1`],[`2`,`2`],[`3`,`3`]]),{sym:e(`rv`)+`<sub>id</sub>`})}
      ${E(`bits`,`ビット列の種類`,T(`bits`,[[`random`,`乱数`],[`zeros`,`全 0`],[`ones`,`全 1`],[`alternating`,`交互`]]),{hint:`TB の中身 a の生成方法`})}
      ${E(`seed`,`シード`,D(`seed`))}
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}var M=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`);function ee(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?h(i,f[e].path):null,s=Math.log2(r.scs/15),c=n.derived,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v),e.title=e.disabled?`${r.bw} MHz は 38.101-1 Table 5.3.2-1 に ${e.dataset.v} kHz の定義がありません`:``}),a(`[data-k=tp]`).setAttribute(`aria-checked`,String(r.tp)),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let d=new Map,p=new Set(Object.values(f).map(e=>e.path)),m=[];for(let e of n.errors)p.has(e.field)?d.set(e.field,[...d.get(e.field)??[],e.message]):m.push(`${e.field}: ${e.message}`);let g=a(`#panel-err`);g.hidden=m.length===0,g.textContent=m.join(` / `);let _={nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,nid:n.derived?`未設定のときセル ID を使う。いまの ${e(`n`)}<sub>ID</sub> = ${n.derived.n_ID}`:``,rnti:`16 進数（0x を付けても可）`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=f[t],a=t in r.ov,s=n.bad[t]??d.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in _&&(u.innerHTML=_[t]),u.hidden=!!s||!u.innerHTML;let p=o(t),m=e.querySelector(`input, select`);if(m&&(m!==document.activeElement&&!(t in n.bad)&&(m.value=y(i.type,p)),m instanceof HTMLSelectElement&&![...m.options].some(e=>e.value===m.value))){let e=new Option(String(p),String(p));m.add(e),m.value=String(p)}e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===y(i.type,p))))}let v=r.tp;a(`[data-fd=mtab]`).hidden=v,a(`[data-fd=mtabtp]`).hidden=!v,a(`[data-fd=pi2]`).hidden=!v;let b=n.mcs??null;[...a(`select[data-k=mcs]`).options].forEach((e,t)=>{let n=b?.rows[t];e.textContent=n?n.R_x1024===null?`${t}: reserved`:`${t}: ${k[w(n.Q_m)]??w(n.Q_m)} ${n.R_x1024}/1024`:String(t),e.disabled=!!n&&n.R_x1024===null});let x=a(`[data-fd=mcs] .fd-hint`);b&&(x.innerHTML=`${b.table} の行 ${b.I_MCS}: ${e(`Q`)}<sub>m</sub> = ${b.Q_m}（${k[w(b.Q_m)]??w(b.Q_m)}）, ${e(`R`)} = ${b.R_x1024}/1024`,x.hidden=!!(n.bad.mcs||d.get(`alloc.I_MCS`)));let S=a(`#sliv-hint`);S.innerHTML=b?`SLIV = ${b.SLIV}（${e(`S`)} = ${b.S}, ${e(`L`)} = ${b.L}）`:``,S.hidden=!b;let C=Number(o(`s`))||0,T=Number(o(`len`))||0,E=c&&b&&b.S===C&&b.L===T?c.dmrsSymbols:[];a(`#slot-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l;e.className=E.includes(t)?`ss-d`:t>=C&&t<C+T?`ss-p`:`ss-n`});let D=Number(o(`grid`))||1,O=Number(o(`rb0`))||0,A=Number(o(`nrb`))||0,j=a(`#alloc-bar`),ee=Math.min(Math.max(O/D,0),1),N=Math.min(Math.max(A/D,0),1-ee);j.style.left=`${ee*100}%`,j.style.width=`${Math.max(N*100,.8)}%`;let P=[];if(c&&n.cfg){if(P.push([`${e(`M`)}<sub>sc</sub><sup>PUSCH</sup>`,String(c.M_sc)]),P.push([`${e(`G`)}（ビット数）`,M(c.G)]),n.ulsch){let t=n.ulsch;P.push([`${e(`B`)} / ${e(`C`)} / ${e(`Z`)}<sub>c</sub>`,`${t.B} / ${t.C} / ${t.Z_c}（BG${t.BG}）`])}n.mcs&&(P.push([`TBS（${e(`A`)}）`,`${M(n.mcs.TBS)} ビット`]),P.push([`${e(`R`)}×1024`,`${n.mcs.R_x1024}（${(n.mcs.R_x1024/1024).toFixed(4)}）`])),P.push([`${e(`Q`)}<sub>m</sub>`,`${c.Q_m}（${k[w(c.Q_m)]??w(c.Q_m)}）`]),P.push([`${e(`c`)}<sub>init</sub>`,`0x${c.c_init.toString(16).toUpperCase()}`]),P.push([`${e(`n`)}<sub>ID</sub>`,String(c.n_ID)]),P.push([`DMRS シンボル ${e(`l`)}`,c.dmrsSymbols.join(`, `)]),P.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`]),c.transformPrecoding?(P.push([`${e(`n`)}<sub>ID</sub><sup>RS</sup>`,String(c.n_ID_RS)]),P.push([`${e(`u`)} / ${e(`v`)} / ${e(`M`)}<sub>ZC</sub>`,`${c.u} / ${c.v} / ${c.M_ZC}`])):P.push([`DMRS の ${e(`N`)}<sub>ID</sub>`,String(c.N_ID)])}if(n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;P.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`]),P.push([`往復（ワーカー込み）`,`${n.ms.total.toFixed(0)} ms`])}a(`#derived`).innerHTML=P.length?P.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var N=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function P(e,t){e.querySelector(`canvas`)?.remove();let n=document.createElement(`canvas`),r=Math.max(e.clientWidth,80),i=devicePixelRatio||1;n.width=Math.round(r*i),n.height=Math.round(t*i),n.style.width=`${r}px`,n.style.height=`${t}px`,e.prepend(n);let a=n.getContext(`2d`);return a.scale(i,i),{cv:n,ctx:a,w:r,h:t}}function F(e){let t=e.querySelector(`.tip`);return t||(t=document.createElement(`div`),t.className=`tip`,t.setAttribute(`role`,`status`),e.append(t)),t}function I(e,t,n,r){let i=F(e);i.innerHTML=r,i.hidden=!1;let a=e.clientWidth,o=t+14+i.offsetWidth>a?t-14-i.offsetWidth:t+14;i.style.transform=`translate(${Math.max(0,o)}px, ${Math.max(0,n-i.offsetHeight-10)}px)`}var L=e=>{let t=e.querySelector(`.tip`);t&&(t.hidden=!0)},te=new WeakMap;function R(e,t){let n=te.get(e);n&&(e.removeEventListener(`pointermove`,n.move),e.removeEventListener(`pointerleave`,n.leave));let r={move:n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=t(i,a);o?I(e,i,a,o):L(e)},leave:()=>{L(e),t(-1,-1)}};e.addEventListener(`pointermove`,r.move),e.addEventListener(`pointerleave`,r.leave),te.set(e,r)}var z=(e,t=3)=>(Math.abs(e)<5e-4?`0`:e.toFixed(t)).replace(`-`,`−`),B=(e,t)=>`${z(e)} ${t<0?`−`:`+`} j${z(Math.abs(t))}`;function V(e,t,n){let{ctx:r,w:i,h:a}=P(e,n.mini?e.clientHeight||56:Math.min(e.clientWidth,340)),o=n.range??1.6,s=i/2,c=a/2,l=(Math.min(i,a)/2-(n.mini?2:22))/o,u=e=>s+e*l,d=e=>c-e*l;n.mini||(r.strokeStyle=N(`--grid-line`),r.lineWidth=1,r.beginPath(),r.moveTo(u(-o),c),r.lineTo(u(o),c),r.moveTo(s,d(o)),r.lineTo(s,d(-o)),r.stroke(),r.setLineDash([3,4]),r.beginPath(),r.arc(s,c,l,0,2*Math.PI),r.stroke(),r.setLineDash([]),r.fillStyle=N(`--ink-3`),r.font=`12px ${N(`--sans`)}`,r.fillText(`I`,u(o)-10,c-6),r.fillText(`Q`,s+6,d(o)+12),r.fillText(`|x| = 1`,s+l*.72,c-l*.72-4));let f=t.length/2,p=n.max??(n.mini?1500:6e3),m=Math.max(1,Math.floor(f/p));r.fillStyle=n.color,r.globalAlpha=n.mini?.55:f/m>1500?.35:.8;let h=n.mini?1:2;for(let e=0;e<f;e+=m)r.fillRect(u(t[2*e])-h,d(t[2*e+1])-h,2*h,2*h);if(r.globalAlpha=1,!n.mini){if(n.ideal&&n.ideal.length<=64)for(let e of n.ideal)r.strokeStyle=N(`--ink`),r.lineWidth=1,r.beginPath(),r.arc(u(e.re),d(e.im),4,0,2*Math.PI),r.stroke();R(e,(e,r)=>{if(e<0)return null;if(n.ideal){let t=n.ideal[0],i=1/0;for(let a of n.ideal){let n=(u(a.re)-e)**2+(d(a.im)-r)**2;n<i&&(i=n,t=a)}return i<400?`<b>${t.bits}</b><span>${B(t.re,t.im)}</span>`:null}let i=-1,a=1/0;for(let n=0;n<f;n+=m){let o=(u(t[2*n])-e)**2+(d(t[2*n+1])-r)**2;o<a&&(a=o,i=n)}return i>=0&&a<100?`<b>${n.label??`x`}(${i})</b><span>${B(t[2*i],t[2*i+1])}</span>`:null})}}function H(e,t){let{ctx:n,w:r,h:i}=P(e,t.h??220),a={l:48,r:12,t:12,b:34},o=t.x.length,s=t.x[0],c=t.x[o-1],l=e=>t.logY?Math.log10(Math.max(e,1e-6)):e,u=1/0,d=-1/0;for(let e of t.series)for(let t=0;t<o;t++){let n=l(e.y[t]);isFinite(n)&&(u=Math.min(u,n),d=Math.max(d,n))}t.yMin!==void 0&&(u=l(t.yMin)),t.yMax!==void 0&&(d=l(t.yMax)),d===u&&(d=u+1);let f=e=>a.l+(e-s)/(c-s)*(r-a.l-a.r),p=e=>a.t+(1-(l(e)-u)/(d-u))*(i-a.t-a.b),m=t.xFmt??(e=>z(e,0)),h=t.yFmt??(e=>z(e,2));n.font=`11.5px ${N(`--sans`)}`;for(let[e,r,o]of t.bands??[])n.fillStyle=N(`--band`),n.fillRect(f(e),a.t,f(r)-f(e),i-a.t-a.b),o&&f(r)-f(e)>22&&(n.fillStyle=N(`--ink-3`),n.fillText(o,f(e)+3,a.t+12));n.strokeStyle=N(`--grid-line`),n.fillStyle=N(`--ink-3`),n.lineWidth=1;let g=t.logY?Array.from({length:Math.floor(d)-Math.ceil(u)+1},(e,t)=>10**(Math.ceil(u)+t)):U(u,d,4);for(let e of g){let i=Math.round(p(e))+.5;n.beginPath(),n.moveTo(a.l,i),n.lineTo(r-a.r,i),n.stroke(),n.textAlign=`right`,n.fillText(t.logY?`10${ne(Math.round(Math.log10(e)))}`:h(e),a.l-6,i+4)}n.textAlign=`center`;for(let e of U(s,c,5))n.fillText(m(e),f(e),i-a.b+16);n.textAlign=`left`,n.fillText(t.xLabel,a.l,i-3),n.save(),n.translate(11,a.t+(i-a.t-a.b)/2),n.rotate(-Math.PI/2),n.textAlign=`center`,n.fillText(t.yLabel,0,0),n.restore(),(()=>{for(let e of t.series){n.strokeStyle=e.color,n.lineWidth=1.5,n.lineJoin=`round`,n.beginPath();let i=Math.max(1,Math.floor(o/(r-a.l-a.r)));for(let r=0;r<o;r+=i){let a=e.y[r],s=e.y[r];for(let t=r;t<Math.min(o,r+i);t++)a=Math.min(a,e.y[t]),s=Math.max(s,e.y[t]);let c=f(t.x[r]);r===0&&n.moveTo(c,p(e.y[r])),i>1?(n.lineTo(c,p(a)),n.lineTo(c,p(s))):n.lineTo(c,p(e.y[r]))}n.stroke()}})();let _=n.getImageData(0,0,n.canvas.width,n.canvas.height);R(e,e=>{if(n.putImageData(_,0,0),e<a.l||e>r-a.r)return null;let l=s+(e-a.l)/(r-a.l-a.r)*(c-s),u=0,d=1/0;for(let e=0;e<o;e+=Math.max(1,Math.floor(o/4e3))){let n=Math.abs(t.x[e]-l);n<d&&(d=n,u=e)}let g=f(t.x[u]);n.strokeStyle=N(`--ink-2`),n.beginPath(),n.moveTo(g,a.t),n.lineTo(g,i-a.b),n.stroke();for(let e of t.series)n.fillStyle=e.color,n.strokeStyle=N(`--card`),n.lineWidth=2,n.beginPath(),n.arc(g,p(e.y[u]),4,0,2*Math.PI),n.fill(),n.stroke();return`<b>${t.xLabel} ${m(t.x[u])}</b>${t.series.map(e=>`<span><i style="background:${e.color}"></i>${e.name} ${t.logY?e.y[u].toExponential(1):h(e.y[u])}</span>`).join(``)}`})}var ne=e=>String(e).replace(`-`,`⁻`).replace(/\d/g,e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[+e]);function U(e,t,n){let r=t-e,i=10**Math.floor(Math.log10(r/n)),a=[1,2,5,10].map(e=>e*i).find(e=>r/e<=n)??i*10,o=[];for(let n=Math.ceil(e/a)*a;n<=t+1e-9;n+=a)o.push(+n.toFixed(10));return o}function W(e,t){let{ctx:n,w:r,h:i}=P(e,e.clientHeight||56),a=r/24,o=i/6;n.fillStyle=N(`--ink`);for(let e=0;e<144&&e<t.length;e++)t[e]&&n.fillRect(e%24*a+.5,Math.floor(e/24)*o+.5,a-1,o-1)}function re(e,t){let{ctx:n,w:r,h:i}=P(e,e.clientHeight||56),a=t.length/2,o=1e-9;for(let e=0;e<a;e++)o=Math.max(o,Math.hypot(t[2*e],t[2*e+1]));n.fillStyle=N(`--series-1`);for(let e=0;e<r;e++){let s=Math.floor(e/r*a),c=Math.floor((e+1)/r*a),l=0;for(let e=s;e<c;e++)l=Math.max(l,Math.hypot(t[2*e],t[2*e+1]));let u=l/o*(i-4);n.fillRect(e,(i-u)/2,1,u)}}var G=[`#cde2fb`,`#9ec5f4`,`#6da7ec`,`#3987e5`,`#256abf`,`#184f95`,`#0d366b`];function ie(e){let t=Math.min(Math.max(e,0),1)*(G.length-1),n=Math.min(Math.floor(t),G.length-2),r=t-n,i=parseInt(G[n].slice(1),16),a=parseInt(G[n+1].slice(1),16),o=e=>Math.round((i>>e&255)*(1-r)+(a>>e&255)*r);return`rgb(${o(16)},${o(8)},${o(0)})`}function K(e,t,n,r,i,a=!1){let{ctx:o,w:s,h:c}=P(e,a?e.clientHeight||56:300),l=a?0:40,u=a?0:22,d=(s-l)/t.nSymb,f=c-u,p=t.nSc/f,m=N(`--series-1`),h=N(`--series-2`),g=N(`--empty`);for(let e=0;e<t.nSymb;e++)for(let r=0;r<f;r++){let i=Math.floor((f-1-r)*p),s=Math.max(i+1,Math.floor((f-r)*p)),c=0,u=0,_=0;for(let n=i;n<s;n++){let r=e*t.nSc+n;t.kind[r]===2?c++:t.kind[r]===1&&u++,_+=Math.hypot(t.grid[2*r],t.grid[2*r+1])}o.fillStyle=n===`amp`?c+u?ie(_/(s-i)/1.6):g:c?h:u?m:g,o.fillRect(l+e*d+(a?.5:1),r,d-(a?1:2),1)}if(a)return;o.font=`11.5px ${N(`--sans`)}`,o.fillStyle=N(`--ink-3`),o.textAlign=`center`;for(let e=0;e<t.nSymb;e++)o.fillText(String(e),l+(e+.5)*d,c-6);o.textAlign=`right`;let _=e=>f-e/p,v=t.nSc/12;for(let e of[0,Math.round(v/2),v])o.fillText(`RB ${e}`,l-6,Math.min(Math.max(_(e*12)+4,10),f));let[y,b]=r;o.strokeStyle=N(`--ink`),o.lineWidth=2;let x=_(y+b),S=_(y);o.strokeRect(l+1,x-1,s-l-2,Math.max(S-x+2,3)),e.onclick=t=>{let n=e.getBoundingClientRect(),r=t.clientY-n.top;r<f&&i(Math.floor((f-r)*p))},R(e,(e,t)=>{if(e<l||t>=f||e<0)return null;let n=Math.floor((e-l)/d),r=Math.floor((f-t)*p);return`<b>l = ${n}, RB ${Math.floor(r/12)}</b><span>クリックで拡大</span>`})}function ae(e,t,n,r){let[i,a]=r,{ctx:o,w:s,h:c}=P(e,300),l=(s-44)/t.nSymb,u=(c-22)/a,d=N(`--series-1`),f=N(`--series-2`),p=N(`--empty`);for(let e=0;e<t.nSymb;e++)for(let r=0;r<a;r++){let a=i+r,s=e*t.nSc+a,m=Math.hypot(t.grid[2*s],t.grid[2*s+1]);o.fillStyle=n===`amp`?t.kind[s]?ie(m/1.6):p:t.kind[s]===2?f:t.kind[s]===1?d:p,o.fillRect(44+e*l+1,c-22-(r+1)*u+1,l-2,u-2)}o.font=`11.5px ${N(`--sans`)}`,o.fillStyle=N(`--ink-3`),o.textAlign=`center`;for(let e=0;e<t.nSymb;e++)o.fillText(String(e),44+(e+.5)*l,c-6);o.textAlign=`right`;for(let e=0;e<a;e+=12)o.fillText(`k ${i+e}`,38,c-22-e*u-2);R(e,(e,n)=>{if(e<44||n>=c-22||e<0)return null;let r=Math.floor((e-44)/l),a=Math.floor((c-22-n)/u),o=i+a,s=r*t.nSc+o;return`<b>(k, l) = (${o}, ${r})</b><span>${[`空き`,`データ`,`DMRS`][t.kind[s]]}</span>${t.kind[s]?`<span>${B(t.grid[2*s],t.grid[2*s+1])}</span>`:``}`})}var q=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`),oe=e=>`0x${e.toString(16).toUpperCase()}`,se={"pi/2-BPSK":`π/2-BPSK`},ce=e=>`<sup>${e}</sup>`;function le(e){let t=[0,0,0],n=e;return[2,3,5].forEach((e,r)=>{for(;n%e===0;)n/=e,t[r]++}),n===1?[2,3,5].map((e,n)=>t[n]?`${e}${t[n]>1?ce(String(t[n])):``}`:``).filter(Boolean).join(`·`):null}function J(e,t,n,r,i=``,a=`38.211`){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${i?`<span class="skip">${i}</span>`:``}<span class="cl">${a} ${r}</span></header>`}var Y=(e,t,n,r,i,a=`38.211`)=>`<article class="st thin" id="${e}"><span class="num v"${t===`–`?` aria-hidden="true"`:``}>${t}</span><b>${n}</b><span class="cl">${a} ${r}</span><span class="pass">${i}</span></article>`,X=t=>`${e(`b`)}(${t})`,ue={"pi/2-BPSK":{cl:`5.1.1`,eq:`${e(`d̃`)}(${e(`i`)}) = ${e(`e`)}<sup>${e(`j`)}π/2·(${e(`i`)} mod 2)</sup> · ¹⁄√2 [(1−2${X(e(`i`))}) + ${e(`j`)}(1−2${X(e(`i`))})]`},QPSK:{cl:`5.1.3`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√2 [(1−2${X(`2`+e(`i`))}) + ${e(`j`)}(1−2${X(`2`+e(`i`)+`+1`)})]`},"16QAM":{cl:`5.1.4`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√10 {(1−2${X(`4`+e(`i`))})[2−(1−2${X(`4`+e(`i`)+`+2`)})] + ${e(`j`)}(1−2${X(`4`+e(`i`)+`+1`)})[2−(1−2${X(`4`+e(`i`)+`+3`)})]}`},"64QAM":{cl:`5.1.5`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√42 {(1−2${X(`6`+e(`i`))})[4−(1−2${X(`6`+e(`i`)+`+2`)})[2−(1−2${X(`6`+e(`i`)+`+4`)})]] + ${e(`j`)}(1−2${X(`6`+e(`i`)+`+1`)})[4−(1−2${X(`6`+e(`i`)+`+3`)})[2−(1−2${X(`6`+e(`i`)+`+5`)})]]}`},"256QAM":{cl:`5.1.6`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√170 {(1−2${X(`8`+e(`i`))})[8−(1−2${X(`8`+e(`i`)+`+2`)})[4−(1−2${X(`8`+e(`i`)+`+4`)})[2−(1−2${X(`8`+e(`i`)+`+6`)})]]] + ${e(`j`)}(1−2${X(`8`+e(`i`)+`+1`)})[8−(1−2${X(`8`+e(`i`)+`+3`)})[4−(1−2${X(`8`+e(`i`)+`+5`)})[2−(1−2${X(`8`+e(`i`)+`+7`)})]]]}`}};function de(e){let t=0,n=0;for(let r=0;r<e.length;r++)e[r]===1?t++:e[r]===2&&n++;return{data:t,dmrs:n}}function fe(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t/(e.length/2)}function pe(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var me=e=>[...new Set(e)],he=(e,t)=>`<div class="bits-r"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(0,32),e=>`<i class="${e?`one`:``}">${e}</i>`).join(``)}</span></div>`,Z=`38.212`,ge=(e,t,n,r)=>{let i=0;for(let a=t;a<n;a++)e[a]===r&&i++;return i},_e=(e,t,n,r=0)=>{let i=Math.min(t.length,n+32);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(n,i),(e,t)=>`<i class="${e===255?`nul`:e?`one`:``}${i-(n+t)<=r?` par`:``}">${e===255?`–`:e}</i>`).join(``)}</span></div>`},ve=(e,t,n=``)=>`<div class="sbar" role="img" aria-label="${n}">${e.filter(([,e])=>e>0).map(([e,t])=>`<span class="${e}" style="flex:${t} 0 0" title="${q(t)}"></span>`).join(``)}</div>`,ye=`<div class="legend"><span><i class="k-info"></i>情報（TB + TB CRC）</span><span><i class="k-cbcrc"></i>CB CRC（24B）</span><span><i class="k-fill"></i>filler（&lt;NULL&gt;）</span><span><i class="k-par"></i>パリティ</span></div>`;function be(t,n){let r=t.ulsch,i=r.info,a=t.derived.G,o=t.derived.Q_m,s=e=>`<sub>${e}</sub>`,c=i.R,l=`BG${i.BG}`,u=i.A<=292?`${e(`A`)} = ${i.A} ≤ 292`:i.A<=3824&&c<=.67?`${e(`A`)} = ${i.A} ≤ 3824 かつ ${e(`R`)} = ${c.toFixed(3)} ≤ 0.67`:c<=.25?`${e(`R`)} = ${c.toFixed(3)} ≤ 0.25`:`どの BG2 条件にも当てはまらない（${e(`A`)} = ${i.A}, ${e(`R`)} = ${c.toFixed(3)}）`,d=i.crc===`CRC16`?`${e(`g`)}<sub>CRC16</sub>(${e(`D`)}) = ${e(`D`)}<sup>16</sup> + ${e(`D`)}<sup>12</sup> + ${e(`D`)}<sup>5</sup> + 1`:`${e(`g`)}<sub>CRC24A</sub>(${e(`D`)}) = ${e(`D`)}<sup>24</sup> + ${e(`D`)}<sup>23</sup> + ${e(`D`)}<sup>18</sup> + ${e(`D`)}<sup>17</sup> + ${e(`D`)}<sup>14</sup> + ${e(`D`)}<sup>11</sup> + ${e(`D`)}<sup>10</sup> + ${e(`D`)}<sup>7</sup> + ${e(`D`)}<sup>6</sup> + ${e(`D`)}<sup>5</sup> + ${e(`D`)}<sup>4</sup> + ${e(`D`)}<sup>3</sup> + ${e(`D`)} + 1`,f=i.BG===1?8448:3840,p=i.BG===1?`BG1 は ${e(`K`)}<sub>b</sub> = 22`:`BG2: ${e(`B`)} = ${q(i.B)} → ${i.B>640?`> 640 → 10`:i.B>560?`> 560 → 9`:i.B>192?`> 192 → 8`:`≤ 192 → 6`}`,m=i.K_prime-i.L_CB,h=Math.min(i.C,6),g=Array.from({length:h},(t,n)=>`<div class="cb-r"><span class="v">${e(`c`)}${s(String(n))}</span>${ve([[`k-info`,m],[`k-cbcrc`,i.L_CB],[`k-fill`,i.F]],i.K,`c_${n}`)}</div>`).join(``),_=r.d.subarray(0,i.N),v=ge(_,0,i.N,255),y=i.K-2*i.Z_c,b=y-v,x=i.N-y,S=i.E[0],C=[];{let e=i.k0,t=0,n=i.k0;for(;t<S&&C.length<8;)_[e]!==255&&t++,e++,(e===i.N_cb||t===S)&&(C.push([n,e]),n=0,e===i.N_cb&&(e=0))}let w=e=>`${(100*e/i.N_cb).toFixed(3)}%`,T=C.slice(0,4).map(([e,t],n)=>`<div class="cb-r"><span class="v lap">${n+1} 周目</span><div class="sbar buf"><span class="rd" style="left:${w(e)};width:${w(t-e)}"></span></div></div>`).join(``),E=[[0,17,33,56],[0,13,25,43]][i.BG-1][n.alloc.rv_id],D=i.BG===1?66:50,O=n.alloc.rv_id===0?`${e(`k`)}<sub>0</sub> = 0`:`${e(`k`)}<sub>0</sub> = ⌊ ${E}${e(`N`)}<sub>cb</sub> / (${D}${e(`Z`)}<sub>c</sub>) ⌋ · ${e(`Z`)}<sub>c</sub>`,k=n.alloc.rv_id===0?``:`<p class="eq-num">= ⌊ ${E} · ${q(i.N_cb)} / (${D} · ${i.Z_c}) ⌋ · ${i.Z_c} = ${q(i.k0)}</p>`,A=i.E.length<=8?i.E.join(`, `):`${i.E.slice(0,4).join(`, `)}, … , ${i.E.slice(-2).join(`, `)}`,j=[...new Set(i.E)];return`
  <article class="st" id="u1" aria-labelledby="u1-h">
    ${J(`u1`,`b`,`TB CRC 付加`,`6.2.1 → 5.1`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>トランスポートブロック ${e(`a`)}（${e(`A`)} = ${q(i.A)} ビット）の末尾に CRC パリティ ${e(`p`)} を付ける。${e(`A`)} &gt; 3824 のとき CRC24A、それ以外は CRC16。</p>
        <p class="eq">${e(`b`)} = [${e(`a`)}<sub>0</sub> … ${e(`a`)}<sub>A−1</sub>, ${e(`p`)}<sub>0</sub> … ${e(`p`)}<sub>L−1</sub>]</p>
        <p class="eq">${d}</p>
        <dl class="vals"><dt>${e(`A`)} ≤ 3824 ?</dt><dd>${i.A<=3824?`はい`:`いいえ`} → ${i.crc}</dd><dt>${e(`L`)}</dt><dd>${i.L_TB}</dd><dt>${e(`B`)} = ${e(`A`)} + ${e(`L`)}</dt><dd>${q(i.A)} + ${i.L_TB} = ${q(i.B)}</dd></dl>
      </div>
      <div class="viz">
        <div class="bits b212">${_e(`a 先頭`,r.a,0)}${_e(`b 先頭`,r.b,0)}${_e(`b 末尾`,r.b,Math.max(0,i.B-32),i.L_TB)}</div>
        <div class="viz-foot"><span>末尾の下線のビットがパリティ ${e(`p`)}（${i.L_TB} ビット）</span></div>
      </div>
    </div>
  </article>

  ${Y(`u2`,`–`,`LDPC ベースグラフの選択`,`6.2.2`,`${e(`A`)} ≤ 292、または ${e(`A`)} ≤ 3824 かつ ${e(`R`)} ≤ 0.67、または ${e(`R`)} ≤ 0.25 なら BG2、他は BG1。いま ${u} → <b>${l}</b>`,Z)}

  <article class="st" id="u3" aria-labelledby="u3-h">
    ${J(`u3`,`c<sub>r</sub>`,`コードブロック分割`,`6.2.3 → 5.2.2`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`b`)} を最大長 ${e(`K`)}<sub>cb</sub> = ${q(f)}（${l}）以下のコードブロックに分ける。2 つ以上に分けるときは各 CB に CRC24B（${e(`L`)} = 24）を付ける。残りは filler で ${e(`K`)} まで埋める。</p>
        <p class="eq">${e(`B`)} ≤ ${e(`K`)}<sub>cb</sub> なら ${e(`L`)} = 0, ${e(`C`)} = 1。他は ${e(`L`)} = 24, ${e(`C`)} = ⌈${e(`B`)}/(${e(`K`)}<sub>cb</sub> − ${e(`L`)})⌉</p>
        <p class="eq">${e(`B`)}′ = ${e(`B`)} + ${e(`C`)}·${e(`L`)}, ${e(`K`)}′ = ${e(`B`)}′/${e(`C`)}</p>
        <p class="eq-num">= ${q(i.B)} + ${i.C}·${i.L_CB} = ${q(i.B_prime)}, ${e(`K`)}′ = ${q(i.B_prime)}/${i.C} = ${q(i.K_prime)}</p>
        <p class="eq">${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> ≥ ${e(`K`)}′ を満たす Table 5.3.2-1 の最小の ${e(`Z`)}<sub>c</sub>、${e(`K`)} = ${i.BG===1?22:10}${e(`Z`)}<sub>c</sub></p>
        <dl class="vals"><dt>${e(`C`)}</dt><dd>${i.C}</dd><dt>${e(`L`)}（CB CRC）</dt><dd>${i.L_CB}</dd><dt>${e(`B`)}′</dt><dd>${q(i.B_prime)}</dd><dt>${e(`K`)}′</dt><dd>${q(i.K_prime)}</dd><dt>${e(`K`)}<sub>b</sub></dt><dd>${i.K_b}（${p}）</dd><dt>${e(`Z`)}<sub>c</sub></dt><dd>${i.Z_c}（${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> = ${i.K_b*i.Z_c} ≥ ${i.K_prime}）</dd><dt>${e(`i`)}<sub>LS</sub></dt><dd>${i.i_LS}</dd><dt>${e(`K`)}</dt><dd>${q(i.K)}</dd><dt>filler ${e(`F`)} = ${e(`K`)} − ${e(`K`)}′</dt><dd>${i.F}</dd></dl>
      </div>
      <div class="viz">
        ${ye}
        <div class="cbs">${g}</div>
        <p class="viz-cap">${i.C>h?`先頭 ${h} 個を表示（全 ${i.C} 個）。`:``}棒の長さは ${e(`K`)} = ${q(i.K)} に対する比率。filler は ${e(`c`)}<sub>r</sub> では &lt;NULL&gt;</p>
      </div>
    </div>
  </article>

  <article class="st" id="u4" aria-labelledby="u4-h">
    ${J(`u4`,`d<sub>r</sub>`,`LDPC 符号化`,`6.2.4 → 5.3.2`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>${l}・${e(`Z`)}<sub>c</sub> = ${i.Z_c} でコードブロックごとに符号化する。出力は ${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub> ビット。情報ビットの先頭 2${e(`Z`)}<sub>c</sub> は送らない（パンクチャ済み）ので、${e(`d`)} は ${e(`c`)} の 2${e(`Z`)}<sub>c</sub> 以降とパリティを並べたものになる。</p>
        <p class="eq">${e(`d`)}<sub>k</sub> = ${e(`c`)}<sub>k+2${e(`Z`)}<sub>c</sub></sub>（0 ≤ ${e(`k`)} &lt; ${e(`K`)} − 2${e(`Z`)}<sub>c</sub>）、続けてパリティ ${e(`w`)}（${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) 個）</p>
        <dl class="vals"><dt>${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub></dt><dd>${q(i.N)}</dd><dt>送らない先頭</dt><dd>2${e(`Z`)}<sub>c</sub> = ${2*i.Z_c} ビット</dd><dt>${e(`d`)} の情報部</dt><dd>${e(`K`)} − 2${e(`Z`)}<sub>c</sub> = ${q(y)}（うち &lt;NULL&gt; ${v}）</dd><dt>パリティ</dt><dd>${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) = ${q(x)}</dd></dl>
      </div>
      <div class="viz">
        ${ye}
        <div class="cbs"><div class="cb-r"><span class="v">${e(`d`)}<sub>0</sub></span>${ve([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N,`d_0`)}</div></div>
        <p class="viz-cap">${e(`d`)}<sub>0</sub>（${e(`N`)} = ${q(i.N)}）の構成: 情報 ${q(b)} + &lt;NULL&gt; ${v} + パリティ ${q(x)}。filler は符号化で 0 として扱われ、${e(`d`)} には &lt;NULL&gt; で残る</p>
      </div>
    </div>
  </article>

  <article class="st" id="u5" aria-labelledby="u5-h">
    ${J(`u5`,`f<sub>r</sub>`,`レートマッチング`,`6.2.5 → 5.4.2`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>各 CB から ${e(`E`)}<sub>r</sub> ビットを取り出す。循環バッファ（長さ ${e(`N`)}<sub>cb</sub>）の ${e(`k`)}<sub>0</sub> から読み、&lt;NULL&gt; は飛ばす（bit selection）。その後 ${e(`E`)}<sub>r</sub>/${e(`Q`)}<sub>m</sub> 行 × ${e(`Q`)}<sub>m</sub> 列に行方向に書いて列方向に読む（bit interleaving）。</p>
        <p class="eq">${O}（rv<sub>id</sub> = ${n.alloc.rv_id}, ${l}, Table 5.4.2.1-2）</p>
        ${k}
        <p class="eq">${e(`E`)}<sub>r</sub> = ${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>⌊${e(`G`)}/(${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>${e(`C`)})⌋ （前の CB）、⌈…⌉ （後ろの CB）</p>
        <p class="eq">bit selection: ${e(`e`)}<sub>k</sub> = ${e(`d`)}<sub>(${e(`k`)}<sub>0</sub> + ${e(`j`)}) mod ${e(`N`)}<sub>cb</sub></sub>（&lt;NULL&gt; を飛ばす）</p>
        <p class="eq">bit interleaving: ${e(`f`)}<sub>${e(`i`)}+${e(`j`)}${e(`E`)}/${e(`Q`)}<sub>m</sub></sub> = ${e(`e`)}<sub>${e(`i`)}${e(`Q`)}<sub>m</sub>+${e(`j`)}</sub>（0 ≤ ${e(`i`)} &lt; ${e(`E`)}/${e(`Q`)}<sub>m</sub>, 0 ≤ ${e(`j`)} &lt; ${e(`Q`)}<sub>m</sub>）</p>
        <dl class="vals"><dt>${e(`N`)}<sub>cb</sub></dt><dd>${q(i.N_cb)}（${e(`N`)} = ${q(i.N)}、LBRM なし）</dd><dt>${e(`k`)}<sub>0</sub></dt><dd>${q(i.k0)}</dd><dt>${e(`Q`)}<sub>m</sub></dt><dd>${o}</dd><dt>${e(`G`)}</dt><dd>${q(a)}</dd><dt>${e(`E`)}<sub>r</sub>（${e(`r`)} = 0〜${i.C-1}）</dt><dd>${A}${j.length>1?`（${j.length} 種類）`:``}</dd></dl>
      </div>
      <div class="viz">
        <div class="legend"><span><i class="k-rd"></i>読み出し範囲（${e(`d`)}<sub>0</sub> から ${e(`E`)}<sub>0</sub> = ${q(S)} ビット）</span><span><i class="k0m"></i>${e(`k`)}<sub>0</sub></span></div>
        <div class="cbs">
          <div class="cb-r"><span class="v lap">${e(`d`)}<sub>0</sub></span>${ve([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N_cb,`d_0 の循環バッファ`)}</div>
          ${T}
        </div>
        <div class="buf-ax"><span>0</span><span class="k0lab" style="left:${w(i.k0)}">${e(`k`)}<sub>0</sub> = ${q(i.k0)}</span><span>${e(`N`)}<sub>cb</sub> = ${q(i.N_cb)}</span></div>
        <p class="viz-cap">${C.length>1?`${e(`E`)}<sub>0</sub> が 1 周分を超えるので、${C.length} 周読む（同じビットを繰り返し送る）。`:`1 周に収まる。`}&lt;NULL&gt; は数えずに飛ばす。${e(`f`)} の先頭: ${Array.from(r.f.subarray(0,16)).join(``)}…</p>
      </div>
    </div>
  </article>

  ${Y(`u6`,`g`,`コードブロック連結`,`6.2.6 → 5.5`,`${e(`G`)} = Σ ${e(`E`)}<sub>r</sub> = ${q(i.E.reduce((e,t)=>e+t,0))}（${e(`C`)} = ${i.C}）。${e(`f`)}<sub>0</sub> … ${e(`f`)}<sub>C−1</sub> をこの順に並べて ${e(`g`)}（= 次の ${e(`b`)}）`,Z)}
  `}var xe=`38.214`,Q=(e,t=4)=>e.toFixed(t),Se=e=>se[w(e)]??w(e),Ce=(e,t,n)=>`<div class="slot-strip" role="img" aria-label="スロット内の 14 シンボル">${Array.from({length:14},(r,i)=>`<i class="${n.includes(i)?`ss-d`:i>=e&&i<e+t?`ss-p`:`ss-n`}" title="l = ${i}">${i}</i>`).join(``)}</div>
  <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>`;function we(t,n){let r=t.mcs,i=t.derived,a=i.transformPrecoding,o=e=>`<sub>${e}</sub>`,s=r.mappingType===`typeA`,c=a?`mcs-TableTransformPrecoder`:`mcs-Table`,l=a?n.pusch.mcs_TableTransformPrecoder:n.pusch.mcs_Table,u=r.table.includes(`6.1.4.1`)?`この表は ${e(`q`)} を使う。tp-pi2BPSK = ${n.pusch.tp_pi2BPSK?`有効 → q = 1（行 0, 1 は π/2-BPSK）`:`無効 → q = 0（行 0, 1 は QPSK）`}。実際の ${e(`q`)} = ${r.q}`:`${r.table} は ${e(`q`)} を使わない（${e(`q`)} = ${r.q}）`,d=e=>{let t=r.rows[e],n=e===r.I_MCS?` class="cur"`:t.R_x1024===null?` class="rsv"`:``;return t.R_x1024===null?`<tr${n}><td>${e}</td><td colspan="3">reserved</td></tr>`:`<tr${n}><td>${e}</td><td>${t.Q_m}（${Se(t.Q_m)}）</td><td>${String(t.R_x1024)}</td><td>${Q(t.R_x1024/1024)}</td></tr>`},f=`<thead><tr><th>${e(`I`)}${o(`MCS`)}</th><th>${e(`Q`)}${o(`m`)}</th><th>${e(`R`)}×1024</th><th>${e(`R`)}</th></tr></thead>`,p=e=>`<table class="tbl mcs-tbl">${f}<tbody>${Array.from({length:16},(t,n)=>d(e+n)).join(``)}</tbody></table>`,m=r.L-1<=7?`${e(`L`)} − 1 = ${r.L-1} ≤ 7 なので 14(${e(`L`)} − 1) + ${e(`S`)} = 14·${r.L-1} + ${r.S}`:`${e(`L`)} − 1 = ${r.L-1} &gt; 7 なので 14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)}) = 14·${14-r.L+1} + ${13-r.S}`,h=s?`${e(`l`)}${o(`0`)} = dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}（スロットの先頭から）, ${e(`l`)}${o(`d`)} = ${e(`S`)} + ${e(`L`)} = ${r.S+r.L}`:`${e(`l`)}${o(`0`)} = 0（PUSCH の先頭シンボルから）, ${e(`l`)}${o(`d`)} = ${e(`L`)} = ${r.L}`,g=r.R_x1024/1024,_=e=>String(2**e),v=r.N_info,y=r.step===3,b=g<=.25?`${e(`R`)} = ${Q(g)} ≤ 1/4 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/3816⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:r.N_info_prime>8424?`${e(`R`)} = ${Q(g)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${q(r.N_info_prime)} &gt; 8424 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/8424⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:`${e(`R`)} = ${Q(g)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${q(r.N_info_prime)} ≤ 8424 なので ${e(`C`)} = 1、${e(`TBS`)} = 8·⌈(${e(`N`)}′<sub>info</sub> + 24)/8⌉ − 24`,x=y?`<p class="eq">ステップ 3（${e(`N`)}<sub>info</sub> ≤ 3824）: ${e(`n`)} = max(3, ⌊log<sub>2</sub> ${e(`N`)}<sub>info</sub>⌋ − 6)、${e(`N`)}′<sub>info</sub> = max(24, 2<sup>${e(`n`)}</sup>·⌊${e(`N`)}<sub>info</sub>/2<sup>${e(`n`)}</sup>⌋)</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(24, ${_(r.n)}·⌊${Q(v,2)}/${_(r.n)}⌋) = ${q(r.N_info_prime)}</p>
       <p class="eq">${e(`TBS`)} = Table 5.1.3.2-1 で ${e(`N`)}′<sub>info</sub> 以上の最小の値</p>`:`<p class="eq">ステップ 4（${e(`N`)}<sub>info</sub> &gt; 3824）: ${e(`n`)} = ⌊log<sub>2</sub>(${e(`N`)}<sub>info</sub> − 24)⌋ − 5、${e(`N`)}′<sub>info</sub> = max(3840, 2<sup>${e(`n`)}</sup>·round((${e(`N`)}<sub>info</sub> − 24)/2<sup>${e(`n`)}</sup>))</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(3840, ${_(r.n)}·round(${Q(v-24,2)}/${_(r.n)})) = ${q(r.N_info_prime)}</p>
       <p class="eq">${b}</p>`;return`
  <article class="st" id="m1" aria-labelledby="m1-h">
    ${J(`m1`,`${e(`Q`)}<sub>m</sub>, ${e(`R`)}`,`MCS 表から Q<sub>m</sub> と R`,`6.1.4.1 → 5.1.3.1`,``,xe)}
    <div class="st-b">
      <div class="explain">
        <p>MCS インデックス ${e(`I`)}<sub>MCS</sub> から、表を引いて変調次数 ${e(`Q`)}<sub>m</sub> と目標符号化率 ${e(`R`)} を決める。どの表を使うかは transform precoding の有無と上位層パラメータで決まる。</p>
        <dl class="vals"><dt>Transform precoding</dt><dd>${a?`有効`:`無効`} → ${c}</dd><dt>${c}</dt><dd>${l??`未設定`}</dd><dt>使う表</dt><dd><b>${r.table}</b></dd><dt>${e(`q`)}</dt><dd>${r.q}</dd><dt>${e(`I`)}<sub>MCS</sub></dt><dd>${r.I_MCS}</dd></dl>
        <p class="eq">${e(`Q`)}<sub>m</sub> = ${r.Q_m}（${Se(r.Q_m)}）、${e(`R`)} = ${String(r.R_x1024)}/1024 = ${Q(g)}</p>
        <p class="note">${u}。行 28〜31 は再送用（reserved）で、この GUI では選べない。</p>
      </div>
      <div class="viz"><div class="mcs-wrap">${p(0)}${p(16)}</div>
        <p class="viz-cap">${r.table}（反転した行が現在の ${e(`I`)}<sub>MCS</sub>。灰色は reserved）</p></div>
    </div>
  </article>

  <article class="st" id="m2" aria-labelledby="m2-h">
    ${J(`m2`,`${e(`S`)}, ${e(`L`)}`,`時間領域割当`,`6.1.2.1 / 38.211 6.4.1.1.3`,``,xe)}
    <div class="st-b">
      <div class="explain">
        <p>スロット内の PUSCH の開始シンボル ${e(`S`)} と長さ ${e(`L`)}。mapping type ${s?`A`:`B`} で取れる範囲は Table 6.1.2.1-1（通常 CP）で決まる。DMRS 位置の表（38.211 Table 6.4.1.1.3-3, -4）は ${e(`l`)}<sub>0</sub> と ${e(`l`)}<sub>d</sub> で引く。</p>
        <dl class="vals"><dt>mapping type</dt><dd>type ${s?`A`:`B`}</dd><dt>${e(`S`)} / ${e(`L`)}</dt><dd>${r.S} / ${r.L}</dd><dt>範囲（Table 6.1.2.1-1）</dt><dd>${s?`${e(`S`)} = 0、${e(`L`)} = 4〜14`:`${e(`S`)} = 0〜13、${e(`L`)} = 1〜14、${e(`S`)} + ${e(`L`)} ≤ 14`}</dd><dt>${e(`N`)}<sub>symb</sub><sup>sh</sup></dt><dd>${r.N_symb_sh}（= ${e(`L`)}）</dd></dl>
        <p class="eq">SLIV = 14(${e(`L`)} − 1) + ${e(`S`)}（${e(`L`)} − 1 ≤ 7 のとき）、14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)})（それ以外）</p>
        <p class="eq-num">${m} = <b>${r.SLIV}</b></p>
        <p class="eq">${h}</p>
      </div>
      <div class="viz">${Ce(r.S,r.L,i.dmrsSymbols)}
        <p class="viz-cap">DMRS シンボル ${e(`l`)} = ${i.dmrsSymbols.join(`, `)}（スロットの先頭からの番号）。PUSCH の ${e(`S`)}〜${e(`S`)} + ${e(`L`)} − 1 = ${r.S}〜${r.S+r.L-1}</p></div>
    </div>
  </article>

  <article class="st" id="m3" aria-labelledby="m3-h">
    ${J(`m3`,`TBS`,`トランスポートブロック長`,`6.1.4.2 → 5.1.3.2`,``,xe)}
    <div class="st-b">
      <div class="explain">
        <p>割り当てた RE 数から、PUSCH に載せられる情報ビット数 ${e(`N`)}<sub>info</sub> を求め、量子化して TBS を決める。</p>
        <p class="eq">${e(`N`)}′<sub>RE</sub> = 12·${e(`N`)}<sub>symb</sub><sup>sh</sup> − ${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> − ${e(`N`)}<sub>oh</sub><sup>PRB</sup></p>
        <p class="eq-num">= 12·${r.N_symb_sh} − ${r.N_DMRS_PRB} − ${r.N_oh_PRB} = ${r.N_RE_prime}</p>
        <p class="eq">${e(`N`)}<sub>RE</sub> = min(156, ${e(`N`)}′<sub>RE</sub>)·${e(`n`)}<sub>PRB</sub></p>
        <p class="eq-num">= min(156, ${r.N_RE_prime})·${r.n_PRB} = ${q(r.N_RE)}</p>
        <p class="eq">${e(`N`)}<sub>info</sub> = ${e(`N`)}<sub>RE</sub>·${e(`R`)}·${e(`Q`)}<sub>m</sub>·υ</p>
        <p class="eq-num">= ${q(r.N_RE)}·${Q(g)}·${r.Q_m}·${r.v} = ${Q(v,2)}</p>
        ${x}
        <p class="eq-num"><b>${e(`TBS`)} = ${e(`A`)} = ${q(r.TBS)}</b>${r.step===4&&r.C>1?`（${e(`C`)} = ${r.C}）`:``}</p>
        <p class="note">この ${e(`A`)} が 38.212 6.2.1 の TB 長として次のステップ（UL-SCH 符号化）に渡る。${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> は PUSCH の期間内で DM-RS に使う RE 数（1 PRB あたり。データを置かない CDM グループの分を含む。ここでは DM-RS シンボルにデータを置かないので 12 × DM-RS シンボル数）、${e(`N`)}<sub>oh</sub><sup>PRB</sup> は xOverhead。</p>
      </div>
      <div class="viz">
        <dl class="vals big"><dt>${e(`N`)}′<sub>RE</sub></dt><dd>${r.N_RE_prime}</dd><dt>${e(`N`)}<sub>RE</sub></dt><dd>${q(r.N_RE)}</dd><dt>${e(`N`)}<sub>info</sub></dt><dd>${Q(v,2)}</dd><dt>${e(`N`)}′<sub>info</sub></dt><dd>${q(r.N_info_prime)}</dd><dt>TBS</dt><dd><b>${q(r.TBS)}</b> ビット</dd></dl>
        <p class="viz-cap">ステップ ${r.step} を使用（${e(`N`)}<sub>info</sub> ${y?`≤`:`&gt;`} 3824）</p>
      </div>
    </div>
  </article>
`}function Te({r:t,cfg:n},r){let i=t.derived,a=i.transformPrecoding,o=w(i.Q_m),s=ue[o],c=t.d.length/2,{data:l,dmrs:u}=de(t.grid.kind),d=a?t.y.length/2/i.M_sc:0,f=n.pusch.dataScramblingIdentityPUSCH===null?`physCellId（${e(`N`)}<sub>ID</sub><sup>cell</sup>）`:`dataScramblingIdentityPUSCH`,p=n.slot.n_sf,m=me(t.cpLengths),h=pe(t.ccdf,.001),g=le(i.M_sc),_=i.dmrs.map(e=>a?`<tr><td>${e.l}</td><td>${e.n_ID_RS}</td><td>${e.u}</td><td>${e.v}</td><td>${e.M_ZC}</td></tr>`:`<tr><td>${e.l}</td><td>${e.N_ID}</td><td>${oe(e.c_init)}</td><td>${q(e.c_init)}</td></tr>`).join(``),v=Array.from({length:Math.min(4,t.r.length/2)},(n,r)=>`${e(`r`)}(${r}) = ${B(t.r[2*r],t.r[2*r+1])}`).join(`<br>`),y=a?`<p>Transform precoding 有効時は low-PAPR 系列 type 1（5.2.2）を使う。長さ ${e(`M`)}<sub>ZC</sub> = ${e(`M`)}<sub>sc</sub>/2 で、振幅は全要素 1。${i.M_ZC>=36?`${e(`M`)}<sub>ZC</sub> ≥ 36 なので Zadoff–Chu 系列を巡回拡張する（5.2.2.1）。`:`${e(`M`)}<sub>ZC</sub> &lt; 36 なので表で与えられる系列を使う（5.2.2.2）。`}</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)}), α = 0, δ = 1</p>
       <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub> + ${e(`n`)}<sub>ID</sub><sup>RS</sup>) mod 30 = (0 + ${i.n_ID_RS}) mod 30 = ${i.u}</p>`:`<p>Transform precoding 無効時は、擬似ランダム系列 ${e(`c`)}(${e(`i`)})（5.2.1）から QPSK 状の点を作る。DMRS シンボル ${e(`l`)} ごとに ${e(`c`)}<sub>init</sub> が変わる。</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)})) + ${e(`j`)} ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)}+1))</p>
       <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub> + 1) + 2${e(`N`)}<sub>ID</sub> + ${e(`n`)}<sub>SCID</sub>) mod 2<sup>31</sup></p>
       <p class="eq-num">${e(`N`)}<sub>symb</sub><sup>slot</sup> = 14, ${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${p}, ${e(`n`)}<sub>SCID</sub> = ${n.alloc.n_SCID}, ${e(`N`)}<sub>ID</sub> = ${i.N_ID}</p>`;return`
  ${we(t,n)}

  ${be(t,n)}

  <article class="st" id="s8" aria-labelledby="s8-h">
    ${J(`s8`,`b̃`,`スクランブル`,`6.3.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p>38.212 の符号化後のビット ${e(`b`)}（= ${e(`g`)}）に擬似ランダム系列 ${e(`c`)}(${e(`i`)}) を XOR して、他の UE やセルからの干渉を白色化する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub> · 2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.slot.n_RNTI} · 2<sup>15</sup> + ${i.n_ID} = ${q(i.c_init)}（${oe(i.c_init)}）</p>
        <dl class="vals"><dt>${e(`n`)}<sub>RNTI</sub></dt><dd>${oe(n.slot.n_RNTI)}</dd><dt>${e(`n`)}<sub>ID</sub></dt><dd>${i.n_ID}（${f}）</dd><dt>系列の長さ</dt><dd>${e(`G`)} = ${q(i.G)}</dd></dl>
        <p class="note">${e(`b`)} は 38.212 の出力 ${e(`g`)}（UL-SCH 符号化、前のステップ）。単一コードワード（${e(`q`)} = 0）、UCI プレースホルダ ${e(`x`)} なし。</p>
      </div>
      <div class="viz">
        <div class="bits">${he(`b`,t.b)}${he(`c`,t.c)}${he(`b̃`,t.bTilde)}</div>
        <div class="viz-foot"><span>${e(`i`)} = 0〜31 を表示（全 ${e(`G`)} = ${q(i.G)} ビット）</span><button type="button" class="ghost" data-dl="bits">ビット列を保存</button></div>
      </div>
    </div>
  </article>

  <article class="st" id="s9" aria-labelledby="s9-h">
    ${J(`s9`,`d̃`,`変調`,`6.3.1.2 → ${s.cl}`)}
    <div class="st-b">
      <div class="explain">
        <p>${i.Q_m} ビットずつ ${se[o]??o} の点に写す（Rel-19 では出力を ${e(`d̃`)} と書く）。平均電力が 1 になるよう係数で割る。</p>
        <p class="eq">${s.eq}</p>
        <dl class="vals"><dt>${e(`Q`)}<sub>m</sub></dt><dd>${i.Q_m}</dd><dt>シンボル数</dt><dd>${q(c)} = ${e(`G`)} / ${i.Q_m}</dd><dt>平均電力</dt><dd>${fe(t.d).toFixed(3)}</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div><p class="viz-cap">${o===`pi/2-BPSK`?`π/2-BPSK は `+e(`i`)+` ごとに点が 90° 回る。点にカーソルを合わせると `+e(`d̃`)+`(`+e(`i`)+`) が出る`:`点にカーソルを合わせると、対応するビットが出る（このスロットに現れた点）`}</p></div>
    </div>
  </article>

  ${Y(`s9a`,`d`,`Inter-slot cover code`,`6.3.1.2a`,`${e(`w`)}<sub>${e(`i`)}</sub> = 1 なので ${e(`d`)} = ${e(`d̃`)}（第 1 段階では OCC 付き repetition を扱わない）`)}

  ${Y(`s10`,`x`,`レイヤマッピング`,`6.3.1.3`,`1 レイヤなのでそのまま（${e(`x`)} = ${e(`d`)}）`)}

  <article class="st${a?``:` skipped`}" id="s11" aria-labelledby="s11-h">
    ${J(`s11`,`y`,`Transform precoding`,`6.3.1.4`,a?``:`スキップ`)}
    <div class="st-b">
      <div class="explain">
        ${a?`<p>OFDM シンボルごとに ${e(`M`)}<sub>sc</sub> 点の DFT をかける。点はガウス状に広がるが、時間波形の PAPR は下がる。</p>
        <p class="eq">${e(`y`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`k`)}) = ¹⁄√${e(`M`)}<sub>sc</sub> Σ<sub>${e(`i`)}=0</sub><sup>${e(`M`)}<sub>sc</sub>−1</sup> ${e(`x`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`i`)}) ${e(`e`)}<sup>−j2π${e(`ik`)}/${e(`M`)}<sub>sc</sub></sup></p>
        <dl class="vals"><dt>${e(`M`)}<sub>sc</sub></dt><dd>${i.M_sc}${g?` = ${g}`:``}</dd><dt>DFT の回数</dt><dd>${d} シンボル分</dd><dt>平均電力</dt><dd>${fe(t.y).toFixed(3)}</dd></dl>`:`<p>Transform precoding は無効（CP-OFDM）なので、DFT はかけない。${e(`y`)} = ${e(`x`)} = ${e(`d`)} がそのまま次へ進む。</p>
        <p class="eq">${e(`y`)}(${e(`i`)}) = ${e(`x`)}(${e(`i`)})</p>
        <p>上の「Transform precoding」スイッチを入れると DFT-s-OFDM になり、点がガウス状に広がる代わりに PAPR が下がる。</p>`}
        <p class="note">${e(`M`)}<sub>sc</sub> = ${e(`L`)}<sub>RBs</sub> · 12 = ${i.M_sc}。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-y"></div><p class="viz-cap">${a?`DFT 後の ${e(`y`)}。変調の点 ${e(`d̃`)} と比べる`:`スキップ中: ${e(`y`)} は ${e(`d̃`)} と同じ点`}</p></div>
    </div>
  </article>

  ${Y(`s12`,`z`,`プリコーディング`,`6.3.1.5`,`1 アンテナポートなので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`)}

  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${J(`dmrs`,`r`,`DMRS 系列`,a?`6.4.1.1.1.2 → 5.2.2`:`6.4.1.1.1.1 → 5.2.1`)}
    <div class="st-b">
      <div class="explain">
        ${y}
        <table class="tbl"><thead><tr>${a?`<th>${e(`l`)}</th><th>${e(`n`)}<sub>ID</sub><sup>RS</sup></th><th>${e(`u`)}</th><th>${e(`v`)}</th><th>${e(`M`)}<sub>ZC</sub></th>`:`<th>${e(`l`)}</th><th>${e(`N`)}<sub>ID</sub></th><th>${e(`c`)}<sub>init</sub></th><th>10 進</th>`}</tr></thead><tbody>${_}</tbody></table>
        <p class="eq-num">${v}<br>…（全 ${q(t.r.length/2)} 点、DMRS シンボル ${i.dmrsSymbols.length} 個分を連結）</p>
        <p class="note">DMRS configuration type 1・single-symbol（mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}）、${e(`f`)}<sub>gh</sub> = 0（group hopping なし）。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">${a?`単位円上に並ぶ（振幅 1）`:`QPSK 状の 4 点（振幅 1/√2 の各成分）`}</p></div>
    </div>
  </article>

  <article class="st" id="s13" aria-labelledby="s13-h">
    ${J(`s13`,`a<sub>k,l</sub>`,`RE へのマッピング`,`6.3.1.6, 6.4.1.1.3`)}
    <div class="st-b wide">
      <div class="explain">
        <p>割り当てた RB の中で、DMRS 以外の RE に周波数 → 時間の順で ${e(`y`)} を詰める。DMRS は偶数サブキャリアに置き、そのシンボルにはデータを入れない（type 1・CDM グループ 0）。</p>
        <dl class="vals"><dt>データ RE</dt><dd>${q(l)}</dd><dt>DMRS RE</dt><dd>${q(u)}</dd><dt>${e(`β`)}<sub>DMRS</sub></dt><dd>${i.beta_DMRS.toFixed(3)}</dd><dt>${e(`β`)}<sub>PUSCH</sub></dt><dd>${i.beta_PUSCH.toFixed(3)}</dd><dt>グリッド</dt><dd>${t.grid.nSymb} シンボル × ${t.grid.nSc} サブキャリア（${i.N_grid_size} RB）</dd></dl>
        <div class="legend">
          <span><i style="background:var(--series-1)"></i>データ</span>
          <span><i style="background:var(--series-2)"></i>DMRS</span>
          <span><i style="background:var(--empty)"></i>空き</span>
        </div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${r.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
        <p class="note">${e(`N`)}<sub>grid</sub><sup>start</sup> = 0、PUSCH mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}（${e(`S`)} = ${n.alloc.S}, ${e(`L`)} = ${n.alloc.L}）、周波数ホッピングなし。PUSCH 以外のシンボルは空き。</p>
      </div>
      <div class="viz grid2">
        <figure><figcaption>スロット全体（${e(`l`)} = 0〜${t.grid.nSymb-1} × 全 ${i.N_grid_size} RB）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <figure><figcaption id="gd-cap">拡大: ${e(`k`)} = ${r.win[0]}〜${r.win[0]+r.win[1]-1}（RB ${Math.floor(r.win[0]/12)}〜${Math.floor((r.win[0]+r.win[1]-1)/12)}）</figcaption><div class="chart" id="c-gd"></div></figure>
      </div>
    </div>
  </article>

  ${Y(`s14`,`–`,`VRB から PRB へ`,`6.3.1.7`,`上りは非インターリーブなので VRB = PRB`)}

  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${J(`ofdm`,`s(t)`,`OFDM 信号の生成`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>シンボルごとに IFFT して CP を付ける。CP 長はサブフレーム内の ${e(`l`)} = 0 と 7·2<sup>μ</sup> だけ 16κ 長い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)}+${e(`k`)}<sub>0</sub>)Δ${e(`f`)}(${e(`t`)}−${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)</sup></p>
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${m.join(` / `)} サンプル</dd><dt>1 スロット</dt><dd>${q(t.waveform.length/2)} サンプル</dd><dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${h===null?`—`:h.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${i.maxPaprDb.toFixed(1)} dB</dd></dl>
        <p class="note">第 1 段階: アップコンバートの位相補償 ${e(`e`)}<sup>−j2π${e(`f`)}<sub>0</sub>${e(`t`)}</sup> は省略（docs/spec/cpp-core.md）。</p>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示するシンボル">
          <option value="-1"${r.sym===-1?` selected`:``}>スロット全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（割当帯域の平均 = 0 dB）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function Ee(e,t){if(t===`pi/2-BPSK`)return;let n=e.derived.Q_m,r=Math.min(e.d.length/2,2e4),i=new Map;for(let t=0;t<r;t++){let r=Array.from(e.bTilde.subarray(n*t,n*t+n)).join(``),a=e.d[2*t],o=e.d[2*t+1],s=i.get(r);if(!s)i.set(r,{re:a,im:o,bits:r});else if(Math.abs(s.re-a)>1e-4||Math.abs(s.im-o)>1e-4)return}return[...i.values()]}var $=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function De(e,{r:t,cfg:n},r){let i=t=>e.querySelector(`#${t}`),a=t.derived.transformPrecoding,o=t.mcs;i(`t-m1`).innerHTML=`<span class="th-t"><b>${w(o.Q_m)}</b><br><small>R ${Number((o.R_x1024/1024).toFixed(3))}</small></span>`,i(`t-m2`).innerHTML=`<span class="th-t">${Ce(o.S,o.L,t.derived.dmrsSymbols).split(`<div class="legend`)[0]}</span>`,i(`t-m3`).innerHTML=`<span class="th-t"><b>${q(o.TBS)}</b><br><small>bit</small></span>`,W(i(`t-in`),t.ulsch.a),W(i(`t-u1`),t.ulsch.b),W(i(`t-u3`),t.ulsch.c),W(i(`t-u4`),t.ulsch.d),W(i(`t-u5`),t.ulsch.f),W(i(`t-u6`),t.ulsch.g),W(i(`t-s8`),t.bTilde),V(i(`t-s9`),t.d,{color:$(`--series-1`),mini:!0}),V(i(`t-s11`),t.y,{color:$(`--series-1`),mini:!0,range:a?2.4:1.6}),V(i(`t-dmrs`),t.r,{color:$(`--series-2`),mini:!0}),K(i(`t-s13`),Oe(t),`kind`,r.win,()=>{},!0),re(i(`t-ofdm`),t.waveform)}var Oe=e=>({grid:e.grid.data,kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb});function ke(e,t,n,r){let{r:i,cfg:a}=t,o=t=>e.querySelector(`#${t}`),s=i.derived.transformPrecoding;V(o(`c-d`),i.d,{color:$(`--series-1`),ideal:Ee(i,w(i.derived.Q_m)),label:`d̃`}),V(o(`c-y`),i.y,{color:$(`--series-1`),label:`y`,range:s?2.4:1.6}),V(o(`c-r`),i.r,{color:$(`--series-2`),label:`r`}),Ae(e,t,n,r);let c=a.nFft,l=i.cpLengths,u=[],d=0;for(let e of l)u.push(d),d+=e+c;let[f,p]=n.sym<0?[0,i.waveform.length/2]:[u[n.sym],l[n.sym]+c],m=n.sym<0?l.map((e,t)=>[u[t],u[t]+e,`CP`]):[[0,l[n.sym],`CP`]],h=e=>Float32Array.from({length:p},(t,n)=>i.waveform[2*(f+n)+e]);H(o(`c-t`),{x:Float32Array.from({length:p},(e,t)=>t),xLabel:n.sym<0?`サンプル（スロット内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:$(`--series-1`),y:h(0)},{name:`Q`,color:$(`--series-3`),y:h(1)}],bands:m,xFmt:e=>String(Math.round(e))}),H(o(`c-psd`),{x:Float32Array.from(i.psd.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:$(`--series-1`),y:i.psd.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let g=1e-4;H(o(`c-ccdf`),{x:i.ccdf.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:g,yMax:1,series:[{name:s?`DFT-s-OFDM`:`CP-OFDM`,color:$(`--series-1`),y:i.ccdf.prob.map(e=>Math.max(e,g))}],xFmt:e=>e.toFixed(0)})}function Ae(e,{r:t},n,r){let i=Oe(t);K(e.querySelector(`#c-g`),i,n.mode,n.win,r),ae(e.querySelector(`#c-gd`),i,n.mode,n.win)}var je=[[`m1`,`Q<sub>m</sub>, R`,`MCS`],[`m2`,`S, L`,`時間割当`],[`m3`,`TBS`,`TBS`],[`in`,`a`,`入力ビット`],[`u1`,`b`,`TB CRC`],[`u3`,`c<sub>r</sub>`,`CB 分割`],[`u4`,`d<sub>r</sub>`,`LDPC`],[`u5`,`f<sub>r</sub>`,`レートマッチ`],[`u6`,`g`,`CB 連結`],[`s8`,`b̃`,`スクランブル`],[`s9`,`d̃`,`変調`],[`s11`,`y`,`DFT 拡散`],[`dmrs`,`r`,`DMRS 系列`],[`s13`,`a<sub>k,l</sub>`,`RE マッピング`],[`ofdm`,`s(t)`,`OFDM 信号`]],Me=60;function Ne(n){document.title=`PUSCH シミュレータ — NR PHY`,n.innerHTML=`
  <div class="sim">
    <header class="sim-top">
      <div class="sim-title">
        <h1>PUSCH を 1 スロット送る</h1>
        <p>左で設定を変えると、各ステップの値と図が C++ コア（WASM）の計算結果でその場で更新される。</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="ghost" data-act="copy">URL をコピー</button>
        <p class="sim-badge">TS 38.211 V19.5.0・38.212 V19.4.0・38.214 V19.5.0</p>
      </div>
    </header>
    <nav class="path" aria-label="信号の流れ">
      ${je.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${e===`m1`?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),p=C(location.hash),m=[],g=null,y=null,x=[],w={},T=!1,E=null,D=0,O=!1,k=0,A=0,M={mode:`kind`,win:[0,24],sym:3},N=new Map;async function P(){let e=`${p.bw}/${p.scs}/${p.tp}`;return N.has(e)||N.set(e,await u(p.bw,p.scs,p.tp)),N.get(e)??null}let F=()=>x.length>0||Object.keys(w).length>0;function I(){i.querySelector(`.panel`)&&ee(i,{st:p,base:g,derived:y?.r.derived??null,ulsch:y?.r.ulsch.info??null,mcs:y?.r.mcs??null,cfg:y?.cfg??null,errors:x,bad:w,table:m,busy:T,ms:E}),a.classList.toggle(`stale`,F()&&!!y),n.querySelector(`.path`)?.classList.toggle(`stale`,F()&&!!y),F()?(o.hidden=!1,o.textContent=y?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let L=null;function te(){L?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];L=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st:not(.thin), #u6`).forEach(e=>L.observe(e))}let R=e=>{y&&(M.win=[Math.max(0,Math.min(e-12,y.r.grid.nSc-24)),24],z(!1))};function z(t=!0){if(y){if(t||!a.querySelector(`#u1`))a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=Te(y,M),te();else{let t=a.querySelector(`#gd-cap`);t&&(t.innerHTML=`拡大: ${e(`k`)} = ${M.win[0]}〜${M.win[0]+M.win[1]-1}（RB ${Math.floor(M.win[0]/12)}〜${Math.floor((M.win[0]+M.win[1]-1)/12)}）`)}De(n,y,M),t?ke(n,y,M,R):Ae(n,y,M,R),a.style.minHeight=``}}function B(){history.replaceState(null,``,S(p))}function V(e=Me){T=!0,clearTimeout(k),k=window.setTimeout(H,e),I()}async function H(){let e=++D;T=!0;let n=await P();if(e!==D||O||!n&&(p.bw=20,p.scs=30,n=await P(),!n||e!==D))return;g=n;for(let e of d)e.key in p.ov&&h(n,e.path)===p.ov[e.key]&&delete p.ov[e.key];B();let r=_(n,p),i=performance.now(),a;try{a=await c(r)}catch(e){if(e instanceof t)return;T=!1,x=[{field:``,message:`計算に失敗しました: ${e.message}`}],I();return}if(!(e!==D||O)){if(T=!1,E={worker:a.ms,total:performance.now()-i},a.result.ok){x=[],y={r:a.result,cfg:r};let e=a.result.grid.nSc;e!==A&&(A=e,M.win=[Math.max(0,Math.min(r.alloc.RB_start*12,e-24)),24]),M.win=[Math.min(M.win[0],Math.max(0,e-24)),Math.min(24,e)],M.sym>=a.result.cpLengths.length&&(M.sym=3),I(),z()}else x=a.result.errors,I()}}function ne(e,t){g&&(b(p,g,e,t),delete w[e],V())}function U(e){Object.assign(p,e);for(let e of[`grid`,`fft`,`rb0`,`nrb`])delete p.ov[e],delete w[e];V(0)}let W=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=v(f[n].type,t.value);`err`in r?(w[n]=r.err,I()):ne(n,r.v)},re=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)U({bw:+t.value});else if(r===`wsym`)M.sym=+t.value,y&&ke(n,y,M,R);else if(r&&f[r]){let e=v(f[r].type,t.value);`v`in e&&ne(r,e.v)}},G=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gmode`)M.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),z(!1);else if(e===`scs`)U({scs:+r.dataset.v});else{let t=v(f[e].type,r.dataset.v);`v`in t&&ne(e,t.v)}return}if(t.closest(`.switch`)){U({tp:!p.tp});return}let a=t.closest(`[data-reset]`);if(a){let e=a.dataset.reset;delete p.ov[e],delete w[e];let t=i.querySelector(`[data-k=${e}]`);t&&t===document.activeElement&&t.blur(),V(0);return}if(t.closest(`[data-dl]`)&&y){ie(y.r);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let o=t.closest(`[data-go]`);if(o){e.preventDefault();let t=o.dataset.go===`in`?`u1`:o.dataset.go;n.querySelector(`#${t}`)?.scrollIntoView({behavior:`smooth`,block:`start`})}};function ie(e){let t=e=>Array.from(e).join(``),n=new Blob([`a=${t(e.ulsch.a)}\nb=${t(e.b)}\nc=${t(e.c)}\nbTilde=${t(e.bTilde)}\n`],{type:`text/plain`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`pusch-bits.txt`,r.click(),URL.revokeObjectURL(r.href)}s.addEventListener(`input`,W),s.addEventListener(`change`,re),n.addEventListener(`click`,G);let K=0,ae=()=>{cancelAnimationFrame(K),K=requestAnimationFrame(()=>{y&&(De(n,y,M),ke(n,y,M,R))})};return window.addEventListener(`resize`,ae),(async()=>{m=await l(),O||(i.innerHTML=j(m),p=C(location.hash),g=await P(),O||(I(),await H()))})(),()=>{O=!0,clearTimeout(k),cancelAnimationFrame(K),s.removeEventListener(`input`,W),s.removeEventListener(`change`,re),n.removeEventListener(`click`,G),window.removeEventListener(`resize`,ae),L?.disconnect()}}var Pe=document.getElementById(`app`),Fe=()=>{};function Ie(){Fe(),Fe=()=>{},location.hash.startsWith(`#/pusch/sim`)?Fe=Ne(Pe):location.replace(`#/pusch/sim`)}window.addEventListener(`hashchange`,Ie),Ie();