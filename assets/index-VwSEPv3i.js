(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>`<span class="v">${e}</span>`,t=class extends Error{constructor(){super(`stale response dropped`),this.name=`StaleError`}},n=null,r=0,i=0,a=0,o=0,s=0,c=new Map;function l(){return n||(n=new Worker(new URL(`/assets/worker-CqZVvXnR.js`,``+import.meta.url),{type:`module`}),n.onmessage=e=>{let n=e.data,r=c.get(n.seq);r&&(c.delete(n.seq),n.kind===`error`?r.reject(Error(n.message)):n.kind===`compute`&&n.seq!==i||n.kind===`computeSrs`&&n.seq!==a||n.kind===`computePucch`&&n.seq!==o||n.kind===`computePdsch`&&n.seq!==s?r.reject(new t):r.resolve(n))},n.onerror=e=>{let t=Error(e.message||`worker error`);for(let e of c.values())e.reject(t);c.clear()},n)}function u(e){let t=++r,n=new Promise((e,n)=>c.set(t,{resolve:e,reject:n}));return l().postMessage({...e,seq:t}),{seq:t,promise:n}}async function d(e){let{seq:t,promise:n}=u({kind:`compute`,config:e});i=t;let r=await n;return{result:r.result,ms:r.ms}}async function f(){let{promise:e}=u({kind:`presetTable`});return(await e).table}async function p(e,t,n){let{promise:r}=u({kind:`presetFr1`,bwMHz:e,scsKHz:t,tp:n});return(await r).config}async function m(e){let{seq:t,promise:n}=u({kind:`computeSrs`,config:e});a=t;let r=await n;return{result:r.result,ms:r.ms}}async function h(e,t){let{promise:n}=u({kind:`presetSrs`,bwMHz:e,scsKHz:t});return(await n).config}async function g(e){let{seq:t,promise:n}=u({kind:`computePucch`,config:e});o=t;let r=await n;return{result:r.result,ms:r.ms}}async function _(e,t,n){let{promise:r}=u({kind:`presetPucch`,bwMHz:e,scsKHz:t,format:n});return(await r).config}async function v(e){let{seq:t,promise:n}=u({kind:`computePdsch`,config:e});s=t;let r=await n;return{result:r.result,ms:r.ms}}async function y(e,t){let{promise:n}=u({kind:`presetPdsch`,bwMHz:e,scsKHz:t});return(await n).config}var b=(e,t)=>Array.isArray(e)||Array.isArray(t)?JSON.stringify(e)===JSON.stringify(t):e===t,x=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`scs0`,url:`scs0`,path:`ofdm.carrierMu0.subcarrierSpacing`,type:`nint`},{key:`ofs0`,url:`ofs0`,path:`ofdm.carrierMu0.offsetToCarrier`,type:`int`},{key:`cbw0`,url:`cbw0`,path:`ofdm.carrierMu0.carrierBandwidth`,type:`int`},{key:`f0`,url:`f0`,path:`ofdm.f0_kHz`,type:`nint`},{key:`rb0`,url:`rb0`,path:`alloc.RB_start`,type:`int`},{key:`nrb`,url:`nrb`,path:`alloc.L_RBs`,type:`int`},{key:`mcs`,url:`mcs`,path:`alloc.I_MCS`,type:`int`},{key:`map`,url:`map`,path:`alloc.mappingType`,type:`str`},{key:`s`,url:`s`,path:`alloc.S`,type:`int`},{key:`len`,url:`l`,path:`alloc.L`,type:`int`},{key:`mtab`,url:`mtab`,path:`pusch.mcs_Table`,type:`nstr`},{key:`mtabtp`,url:`mtabtp`,path:`pusch.mcs_TableTransformPrecoder`,type:`nstr`},{key:`pi2`,url:`pi2`,path:`pusch.tp_pi2BPSK`,type:`bool`},{key:`xoh`,url:`xoh`,path:`pusch.xOverhead`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`nid`,url:`nid`,path:`pusch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`sid0`,url:`sid0`,path:`pusch.scramblingID0`,type:`nint`},{key:`sid1`,url:`sid1`,path:`pusch.scramblingID1`,type:`nint`},{key:`npid`,url:`npid`,path:`pusch.nPUSCH_Identity`,type:`nint`},{key:`ghop`,url:`gh`,path:`cell.groupHoppingEnabledTransformPrecoding`,type:`nstr`},{key:`sghop`,url:`sgh`,path:`pusch.sequenceGroupHopping`,type:`nstr`},{key:`shop`,url:`sh`,path:`pusch.sequenceHopping`,type:`nstr`},{key:`scid`,url:`scid`,path:`alloc.n_SCID`,type:`int`},{key:`fh`,url:`fh`,path:`pusch.frequencyHopping`,type:`nstr`},{key:`fhol`,url:`fho`,path:`pusch.frequencyHoppingOffsetLists`,type:`nlist`},{key:`fhf`,url:`fhf`,path:`alloc.frequencyHoppingFlag`,type:`bool`},{key:`fhi`,url:`fhi`,path:`alloc.frequencyHoppingOffsetIndex`,type:`int`},{key:`l0`,url:`pos`,path:`cell.dmrs_TypeA_Position`,type:`int`},{key:`add`,url:`add`,path:`pusch.dmrs_AdditionalPosition`,type:`int`},{key:`dtype`,url:`dt`,path:`pusch.dmrs_Type`,type:`nstr`},{key:`mlen`,url:`ml`,path:`pusch.maxLength`,type:`nstr`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`},{key:`rv`,url:`rv`,path:`alloc.rv_id`,type:`int`},{key:`bits`,url:`bits`,path:`bits.kind`,type:`str`},{key:`tx`,url:`tx`,path:`pusch.txConfig`,type:`nstr`},{key:`nports`,url:`ports`,path:`srs.nrofSRS_Ports`,type:`int`},{key:`subset`,url:`cbs`,path:`pusch.codebookSubset`,type:`nstr`},{key:`layers`,url:`v`,path:`alloc.nrofLayers`,type:`int`},{key:`tpmi`,url:`tpmi`,path:`alloc.TPMI`,type:`int`},{key:`aport`,url:`ap`,path:`alloc.antennaPorts`,type:`int`},{key:`ptrs`,url:`ptrs`,path:`pusch.ptrs.enabled`,type:`bool`},{key:`ptd`,url:`ptd`,path:`pusch.ptrs.timeDensity`,type:`nlist`},{key:`pfd`,url:`pfd`,path:`pusch.ptrs.frequencyDensity`,type:`nlist`},{key:`pre`,url:`pre`,path:`pusch.ptrs.resourceElementOffset`,type:`nstr`},{key:`ppw`,url:`ppw`,path:`pusch.ptrs.ptrs_Power`,type:`str`},{key:`assoc`,url:`pa`,path:`alloc.ptrs_DMRS_association`,type:`int`},{key:`pmax`,url:`pmax`,path:`pusch.ptrs.maxNrofPorts`,type:`str`},{key:`ppi`,url:`ppi`,path:`srs.ptrs_PortIndex`,type:`nlist`},{key:`psd`,url:`psd`,path:`pusch.ptrs.sampleDensity`,type:`list`},{key:`ptdt`,url:`ptdt`,path:`pusch.ptrs.timeDensityTransformPrecoding`,type:`nstr`},{key:`seed`,url:`seed`,path:`bits.seed`,type:`int`}],S=Object.fromEntries(x.map(e=>[e.key,e])),C=new Map(x.map(e=>[e.url,e])),w=()=>({bw:20,scs:30,tp:!1,ov:{}});function T(e,t){let n=e;for(let e of t.split(`.`))n=n?.[e];return n??null}function E(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function D(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))E(n,S[e].path,r);return n}function O(e,t){let n=t.trim();switch(e){case`str`:return{v:n};case`nstr`:return{v:n===``?null:n};case`bool`:return n===`1`||n===`true`?{v:!0}:n===`0`||n===`false`?{v:!1}:{err:`1 か 0 で指定してください`};case`nint`:case`int`:return e===`nint`&&n===``?{v:null}:/^-?\d+$/.test(n)?{v:Number(n)}:{err:`整数で入力してください`};case`list`:case`nlist`:{if(e===`nlist`&&n===``)return{v:null};let t=n.split(/[\s,、]+/).filter(Boolean);return t.length&&t.every(e=>/^-?\d+$/.test(e))?{v:t.map(Number)}:{err:`整数をカンマ区切りで入力してください（例: 5, 10, 20）`}}case`hex`:{let e=/^(?:0x)?([0-9a-f]+)$/i.exec(n);return e&&e[1].length<=8?{v:parseInt(e[1],16)}:{err:`16 進数で入力してください（例: 0x4601）`}}}}function k(e,t){return t==null?``:e===`bool`?t?`1`:`0`:Array.isArray(t)?t.join(`,`):e===`hex`?`0x${t.toString(16).toUpperCase()}`:String(t)}function A(e,t,n,r){b(T(t,S[n].path),r)?delete e.ov[n]:e.ov[n]=r}var j=`#/pusch/sim`;function M(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.tp&&t.set(`tp`,`1`);for(let n of x){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nstr`||n.type===`nint`||n.type===`nlist`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):k(n.type,r)))}let n=t.toString();return j+(n?`?${n}`:``)}function ee(e){let t=w(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),t.tp=n.get(`tp`)===`1`;for(let[e,r]of n){let n=C.get(e);if(!n)continue;let i=O(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var N=(e,t=!1)=>e===1?`pi/2-BPSK`:e===2?`QPSK`:e===4?`16QAM`:e===6?`64QAM`:e===8?`256QAM`:t?`pi/2-BPSK`:`QPSK`,P=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,F=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}${r.reset===!1?``:`<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button>`}</div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,I=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,L=(e,t=``)=>`<input type="text" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,R=(e,t)=>`<select data-k="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</select>`,te={"pi/2-BPSK":`π/2-BPSK`},z=e=>e.slot.n_sf%2==1?`奇数`:`偶数`,ne=[128,256,512,1024,2048,4096,8192];function B(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="送信パラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${P(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${F(`grid`,`Grid 幅`,I(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${F(`fft`,`FFT サイズ`,R(`fft`,ne.map(String)),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      ${F(`ofs`,`Grid の開始（offsetToCarrier）`,I(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`,hint:`point A（CRB 0）から数えた RB 数（0〜2199）。BWP は carrier 全体とみなすので PRB 0 = CRB `+e(`N`)+`<sub>grid</sub><sup>start</sup>`})}
      <details class="fd-more" id="ofdm-more"><summary>OFDM の ${e(`k`)}<sub>0</sub> と upconversion（38.211 5.3.1, 5.4）</summary>
        ${F(`scs0`,`μ<sub>0</sub> の carrier の SCS`,P(`scs0`,[[``,`省略`],[`30`,`30`],[`60`,`60`],[`120`,`120`]]),{sym:`kHz`})}
        <div class="row2" id="mu0-detail">
          ${F(`ofs0`,`offsetToCarrier`,I(`ofs0`),{sym:`${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup>`})}
          ${F(`cbw0`,`carrierBandwidth`,I(`cbw0`),{sym:`${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>`})}
        </div>
        ${F(`f0`,`Upconversion の周波数`,I(`f0`,`未設定`),{sym:`${e(`f`)}<sub>0</sub> [kHz]`})}
      </details>
    </section>

    <section>
      <h3>割当</h3>
      <div class="alloc" aria-hidden="true"><span id="alloc-bar"></span><span id="alloc-bar2" class="hop2" hidden></span></div>
      <div class="row2">
        ${F(`rb0`,`開始`,I(`rb0`),{sym:`${e(`RB`)}<sub>start</sub>`})}
        ${F(`nrb`,`RB 数`,I(`nrb`),{sym:`${e(`L`)}<sub>RBs</sub>`})}
      </div>
      ${F(`map`,`PUSCH mapping type`,P(`map`,[[`typeA`,`type A`],[`typeB`,`type B`]]))}
      <div class="row2">
        ${F(`s`,`開始 symbol`,I(`s`),{sym:e(`S`)})}
        ${F(`len`,`Symbol 数`,I(`len`),{sym:e(`L`)})}
      </div>
      <p class="fd-hint" id="sliv-hint"></p>
      <div class="slot-strip" id="slot-strip" aria-hidden="true">${Array.from({length:14},(e,t)=>`<i data-l="${t}">${t}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>
      ${F(`fh`,`Frequency hopping（frequencyHopping）`,P(`fh`,[[``,`未設定`],[`intraSlot`,`intraSlot`],[`interSlot`,`interSlot`]]),{hint:`38.214 6.3.1。選ぶと RB<sub>offset</sub> の候補と DCI の flag = 1 を入れ、2 つ目の hop が収まらなければ RB 数を減らす`})}
      ${F(`fhf`,`Frequency hopping flag（DCI）`,P(`fhf`,[[`0`,`0（hop しない）`],[`1`,`1`]]),{hint:`frequencyHopping が未設定なら DCI 0_1 のこのフィールドは 0 ビット（38.212 7.3.1.1.2）`})}
      <div id="fh-detail">
        ${F(`fhi`,`RB<sub>offset</sub>（DCI で候補から選ぶ）`,`<select data-k="fhi"></select>`,{hint:`Frequency domain resource assignment の上位 N<sub>UL,hop</sub> ビット`})}
        <details class="fd-more"><summary>詳細（RRC の候補リスト）</summary>
          ${F(`fhol`,`frequencyHoppingOffsetLists`,L(`fhol`,`例: 5, 10`),{sym:`${e(`RB`)}<sub>offset</sub>`,hint:``})}
        </details>
      </div>
    </section>

    <section>
      <h3>MCS</h3>
      ${F(`mcs`,`MCS index`,`<select data-k="mcs">${Array.from({length:32},(e,t)=>`<option value="${t}">${t}</option>`).join(``)}</select>`,{sym:`${e(`I`)}<sub>MCS</sub>`})}
      ${F(`mtab`,`MCS table（mcs-Table）`,P(`mtab`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]),{reset:!0})}
      ${F(`mtabtp`,`MCS table（mcs-TableTransformPrecoder）`,P(`mtabtp`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]))}
      ${F(`pi2`,`π/2-BPSK（tp-pi2BPSK）`,P(`pi2`,[[`0`,`無効`],[`1`,`有効`]]),{sym:`${e(`q`)} = 1`,hint:`有効にすると表の `+e(`I`)+`<sub>MCS</sub> 0, 1 が π/2-BPSK になる（Table 6.1.4.1-x）`})}
      <div class="fd"><div class="fd-h"><span class="fd-l">Transform precoding</span></div>
        <button type="button" class="switch" role="switch" data-k="tp" aria-checked="false"><span></span>DFT-s-OFDM</button>
        <p class="fd-hint">オフにすると CP-OFDM。プリセットの RB 数も変わる</p></div>
    </section>

    <section>
      <h3>識別子</h3>
      <div class="row2">
        ${F(`rnti`,`C-RNTI`,I(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
        ${F(`nid`,`Scrambling ID`,I(`nid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub>`,hint:``})}
        ${F(`pci`,`Cell ID`,I(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
        ${F(`nsf`,`Slot 番号`,I(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
        ${F(`sid0`,`scramblingID0`,I(`sid0`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}
        ${F(`sid1`,`scramblingID1`,I(`sid1`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>1</sup>`})}
        ${F(`npid`,`nPUSCH-Identity`,I(`npid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub><sup>PUSCH</sup>`})}
        ${F(`scid`,`n_SCID`,P(`scid`,[[`0`,`0`],[`1`,`1`]]),{sym:`${e(`n`)}<sub>SCID</sub>`})}
      </div>
    </section>

    <section>
      <h3>DMRS</h3>
      ${F(`l0`,`dmrs-TypeA-Position`,P(`l0`,[[`2`,`pos2`],[`3`,`pos3`]]),{sym:`${e(`l`)}<sub>0</sub>`})}
      ${F(`add`,`dmrs-AdditionalPosition`,P(`add`,[[`0`,`pos0`],[`1`,`pos1`],[`2`,`pos2`],[`3`,`pos3`]]),{hint:`maxLength = len2 では pos0, pos1 だけ（38.214 6.2.2）`})}
      ${F(`dtype`,`dmrs-Type`,P(`dtype`,[[``,`type 1（省略）`],[`type2`,`type 2`]]),{hint:`transform precoding 有効時は type 1 だけ`})}
      ${F(`mlen`,`maxLength`,P(`mlen`,[[``,`len1（省略）`],[`len2`,`len2`]]),{hint:`len2 なら DCI の Antenna ports で single / double-symbol を選ぶ`})}
      <div id="dmrs-hop">
        ${F(`ghop`,`groupHoppingEnabledTransformPrecoding`,P(`ghop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`セル共通（PUSCH-ConfigCommon）の group hopping`})}
        ${F(`sghop`,`sequenceGroupHopping`,P(`sghop`,[[``,`省略`],[`disabled`,`disabled`]]),{hint:`disabled でセルの group hopping を止める。省略は Msg3 と同じ`})}
        ${F(`shop`,`sequenceHopping`,P(`shop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`省略は Msg3 と同じ（なし）。group hopping とは同時に使えない`})}
      </div>
    </section>

    <section>
      <h3>Antenna port と layer</h3>
      ${F(`tx`,`txConfig`,P(`tx`,[[``,`未設定`],[`codebook`,`codebook`],[`nonCodebook`,`nonCodebook`]]),{hint:`未設定は 1 port・1 layer（W = 1）`})}
      ${F(`nports`,`Antenna port 数（nrofSRS-Ports）`,P(`nports`,[[`1`,`1`],[`2`,`2`],[`4`,`4`]]),{sym:e(`ρ`)})}
      ${F(`layers`,`Layer 数（DCI）`,P(`layers`,[[`1`,`1`],[`2`,`2`],[`3`,`3`],[`4`,`4`]]),{sym:e(`υ`)})}
      ${F(`subset`,`codebookSubset`,P(`subset`,[[`fullyAndPartialAndNonCoherent`,`full`],[`partialAndNonCoherent`,`partial`],[`nonCoherent`,`non`]]),{hint:`DCI で指せる TPMI のコヒーレンス（38.212 Table 7.3.1.1.2-2〜-5）`})}
      ${F(`tpmi`,`TPMI（DCI）`,`<select data-k="tpmi"></select>`,{sym:`38.211 6.3.1.5`})}
      ${F(`aport`,`Antenna ports（DCI）`,`<select data-k="aport"></select>`)}
    </section>

    <section>
      <h3>PT-RS</h3>
      ${F(`ptrs`,`phaseTrackingRS`,P(`ptrs`,[[`0`,`未設定`],[`1`,`設定`]]),{hint:`DMRS-UplinkConfig の PTRS-UplinkConfig`})}
      <div id="ptrs-cp">
        <div class="row2">
          ${F(`ptd`,`timeDensity`,L(`ptd`,`省略 → L = 1`),{sym:`ptrs-MCS<sub>1..3</sub>`})}
          ${F(`pfd`,`frequencyDensity`,L(`pfd`,`省略 → K = 2`),{sym:`${e(`N`)}<sub>RB0</sub>, ${e(`N`)}<sub>RB1</sub>`})}
        </div>
        ${F(`pre`,`resourceElementOffset`,P(`pre`,[[``,`00（省略）`],[`offset01`,`01`],[`offset10`,`10`],[`offset11`,`11`]]))}
        ${F(`pmax`,`maxNrofPorts`,P(`pmax`,[[`n1`,`n1`],[`n2`,`n2`]]),{hint:`n2 は codebook（2・4 port、codebookSubset = partial / non）か nonCodebook（38.214 6.2.3.1）`})}
        ${F(`ppi`,`ptrs-PortIndex（SRS リソースごと）`,L(`ppi`,`省略 → すべて n0`),{hint:`nonCodebook の layer 0, 1, … の SRS リソースの値（0 = n0, 1 = n1）をカンマ区切り`})}
        <div class="row2">
          ${F(`ppw`,`ptrs-Power`,P(`ppw`,[[`p00`,`00`],[`p01`,`01`]]))}
          ${F(`assoc`,`PTRS-DMRS association（DCI）`,`<select data-k="assoc"></select>`)}
        </div>
      </div>
      <div id="ptrs-tp">
        ${F(`psd`,`sampleDensity`,L(`psd`),{sym:`${e(`N`)}<sub>RB0</sub>..${e(`N`)}<sub>RB4</sub>`,hint:`Table 6.2.3.2-1 のしきい値 5 個（カンマ区切り）`})}
        ${F(`ptdt`,`timeDensityTransformPrecoding`,P(`ptdt`,[[``,`d1（省略）`],[`d2`,`d2`]]))}
      </div>
      <p class="fd-hint ptrs-status" id="ptrs-status"></p>
    </section>

    <section>
      <h3>Transport block</h3>
      ${F(`xoh`,`xOverhead`,P(`xoh`,[[``,`なし`],[`6`,`6`],[`12`,`12`],[`18`,`18`]]),{sym:`${e(`N`)}<sub>oh</sub><sup>PRB</sup>`,hint:`PUSCH-ServingCellConfig の xOverhead。TBS の RE 数から引く`})}
      ${F(`rv`,`冗長バージョン`,P(`rv`,[[`0`,`0`],[`1`,`1`],[`2`,`2`],[`3`,`3`]]),{sym:e(`rv`)+`<sub>id</sub>`})}
      ${F(`bits`,`ビット列の種類`,P(`bits`,[[`random`,`乱数`],[`zeros`,`全 0`],[`ones`,`全 1`],[`alternating`,`交互`]]),{hint:`TB の中身 a の生成方法`})}
      ${F(`seed`,`シード`,I(`seed`))}
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}var re=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`);function ie(e,t,n){let r=e.map(([e,t])=>Math.hypot(e,t)).filter(e=>e>1e-6),i=r.length?Math.max(...r):1,a=[[1,`1`],[Math.SQRT2,`1/√2`],[2,`1/2`],[2*Math.SQRT2,`1/(2√2)`],[2*Math.sqrt(3),`1/(2√3)`],[4,`1/4`]].find(([e])=>Math.abs(1/e-i)<1e-5)?.[1]??i.toFixed(3),o=([e,t])=>Math.hypot(e,t)<1e-6?`0`:Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`,s=Array.from({length:n},(r,i)=>Array.from({length:t},(t,r)=>o(e[r*n+i])).join(` `));return`${a===`1`?``:a+` `}[${s.join(` | `)}]`}var ae={fullCoherent:`full`,partialCoherent:`partial`,nonCoherent:`non`};function oe(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?T(i,S[e].path):null,s=Math.log2(r.scs/15),c=n.derived,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v),e.title=e.disabled?`${r.bw} MHz は 38.101-1 Table 5.3.2-1 に ${e.dataset.v} kHz の定義がありません`:``}),a(`[data-k=tp]`).setAttribute(`aria-checked`,String(r.tp)),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let d=new Map,f=new Set(Object.values(S).map(e=>e.path)),p=[];for(let e of n.errors)f.has(e.field)?d.set(e.field,[...d.get(e.field)??[],e.message]):p.push(`${e.field}: ${e.message}`);let m=a(`#panel-err`);m.hidden=p.length===0,m.textContent=p.join(` / `);let h=o(`scs0`);a(`.seg[data-k=scs0]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=e.dataset.v!==``&&+e.dataset.v<=r.scs,e.title=e.disabled?`μ_0 は PUSCH の carrier（${r.scs} kHz）より大きい SCS`:``}),a(`#mu0-detail`).hidden=h===null;let g=a(`#ofdm-more`);[`scs0`,`ofs0`,`cbw0`,`f0`].some(e=>n.bad[e]||d.get(S[e].path))&&(g.open=!0);let _=o(`f0`),v=h===null?{scs:r.scs,start:Number(o(`ofs`))||0,size:Number(o(`grid`))||0}:{scs:h,start:Number(o(`ofs0`))||0,size:Number(o(`cbw0`))||0},y=_===null?null:_-(v.start+v.size/2)*12*v.scs,b={scs0:`scs-SpecificCarrierList に PUSCH の carrier より大きい SCS の carrier があるときの、最大の SCS の carrier。省略は ${e(`k`)}<sub>0</sub> = 0${c?`。いまの ${e(`k`)}<sub>0</sub> = ${c.k0}`:``}`,f0:`空欄は位相補償なし${y===null?``:`。このとき point A = ${(y/1e3).toFixed(3)} MHz（${e(`f`)}<sub>0</sub> − (${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>/2)·12·Δ${e(`f`)}<sub>μ<sub>0</sub></sub>）`}`,nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,nid:n.derived?`未設定のときcell ID を使う。いまの ${e(`n`)}<sub>ID</sub> = ${n.derived.n_ID}`:``,rnti:`16 進数（0x を付けても可）`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=S[t],a=t in r.ov,s=n.bad[t]??d.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in b&&(u.innerHTML=b[t]),u.hidden=!!s||!u.innerHTML;let f=o(t),p=e.querySelector(`input, select`);if(p&&(p!==document.activeElement&&!(t in n.bad)&&(p.value=k(i.type,f)),p instanceof HTMLSelectElement&&![...p.options].some(e=>e.value===p.value))){let e=new Option(String(f),String(f));p.add(e),p.value=String(f)}e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===k(i.type,f))))}let x=n.mimo??null,C=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);if(n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r),n!==document.activeElement&&(n.value=k(`int`,o(e))),![...n.options].some(e=>e.value===n.value)){let t=String(o(e));n.add(new Option(`${t}（この表に無い）`,t)),n.value=t}};if(x){let e=String(o(`subset`)??`fullyAndPartialAndNonCoherent`),t=t=>e===`nonCoherent`?t===`nonCoherent`:e!==`partialAndNonCoherent`||t!==`fullCoherent`;if(C(`tpmi`,x.tpmis.length?x.tpmis.map((e,n)=>[String(n),`${n}: ${ie(e.W,x.nPorts,x.nLayers)}（${ae[e.coherence]}）`,!t(e.coherence)]):[[`0`,`0（W = 1、表を使わない）`]]),C(`aport`,x.antennaPortsRows.map(e=>[String(e.value),`${e.value}: port ${e.ports.join(`, `)}・CDM group ${e.nCdm}${x.antennaPortsLen2?`・${e.frontLoad===2?`double`:`single`}`:``}`])),o(`pmax`)===`n2`){let e=n.ptrs?.ports??[],t=(t,n)=>{let r=e.find(e=>e.port===t);if(!r)return`port ${t} は送らない`;let i=r.sharingLayers[n];return i===void 0?`port ${t} は ${n+1} 番目が無い`:`port ${t} → DM-RS ${x.dmrsPorts[i]?.port??`?`}`};C(`assoc`,[0,1,2,3].map(e=>[String(e),`${e>>1&1}${e&1}: ${t(0,e>>1&1)}、${t(1,e&1)}`]))}else C(`assoc`,Array.from({length:x.nLayers},(e,t)=>[String(t),`${t}: ${t+1} 番目の DM-RS port（${x.dmrsPorts[t]?.port??`?`}）`]));let i=a(`[data-fd=aport] .fd-hint`);i.innerHTML=`38.212 ${x.antennaPortsTable}（rank ${x.nLayers}${r.tp?`、TP 有効`:``}、dmrs-Type ${x.dmrsType2?2:1}、maxLength ${x.antennaPortsLen2?2:1}）`,i.hidden=!!d.get(`alloc.antennaPorts`);let s=a(`[data-fd=tpmi] .fd-hint`);s.innerHTML=x.codebookTable>0?`Table 6.3.1.5-${x.codebookTable}（${x.nPorts} port・${x.nLayers} layer）。灰色は codebookSubset で指せない`:``,s.hidden=!s.innerHTML||!!d.get(`alloc.TPMI`)}let w=o(`tx`);a(`[data-fd=nports]`).hidden=w!==`codebook`,a(`[data-fd=subset]`).hidden=w!==`codebook`,a(`[data-fd=tpmi]`).hidden=w!==`codebook`;let E=o(`ptrs`)===!0;a(`[data-fd=ppi]`).hidden=w!==`nonCodebook`||o(`pmax`)!==`n2`,a(`#ptrs-cp`).hidden=!E||r.tp,a(`#ptrs-tp`).hidden=!E||!r.tp;let D=a(`#ptrs-status`),O=n.ptrs??null;D.innerHTML=!O||!E?``:O.present?O.transformPrecoding?`PT-RS あり: ${O.N_group} group × ${O.N_samp} サンプル、${e(`L`)}<sub>PT-RS</sub> = ${O.L}`:`PT-RS あり: ${e(`L`)}<sub>PT-RS</sub> = ${O.L}、${e(`K`)}<sub>PT-RS</sub> = ${O.K}、${O.ports.map(e=>`PT-RS port ${e.port} → DM-RS port ${e.dmrsPort}（layer ${e.layer}）`).join(`、`)}`:`PT-RS なし: ${O.reason}`,D.hidden=!D.innerHTML;let A=o(`fh`)!==null&&o(`fh`)!==``;a(`#fh-detail`).hidden=!A,a(`[data-fd=fhi]`).hidden=o(`fhf`)!==!0;{let t=o(`fhol`)??[],r=Number(o(`grid`))||0,i=e=>r&&e===r-Math.floor(r/4)?`${e} RB（= −⌊N/4⌋ mod N）`:`${e} RB`;C(`fhi`,t.length?t.map((e,n)=>[String(n),`${n.toString(2).padStart(t.length>2?2:1,`0`)}: ${i(e)}`]):[[`0`,`0（候補が未設定）`]]);let s=Number(o(`grid`))||0,c=a(`[data-fd=fhol] .fd-hint`);c.innerHTML=`${e(`N`)}<sub>BWP</sub><sup>size</sup> = ${s} なので ${s<50?2:4} 個（50 PRB 未満は 2 個、以上は 4 個。値は 1〜274）。初期値は Msg3 の 38.213 Table 8.3-1 にならう（⌊N/2⌋, ⌊N/4⌋${s<50?``:`、−⌊N/4⌋、4 個目は 3⌊N/8⌋`}）`,c.hidden=!!d.get(`pusch.frequencyHoppingOffsetLists`);let l=a(`#fh-detail .fd-more`);(d.get(`pusch.frequencyHoppingOffsetLists`)||n.bad.fhol)&&(l.open=!0)}let j=r.tp;a(`[data-fd=mtab]`).hidden=j,a(`[data-fd=mtabtp]`).hidden=!j,a(`[data-fd=pi2]`).hidden=!j,a(`#dmrs-hop`).hidden=!j;let M=n.mcs??null;[...a(`select[data-k=mcs]`).options].forEach((e,t)=>{let n=M?.rows[t];e.textContent=n?n.R_x1024===null?`${t}: reserved`:`${t}: ${te[N(n.Q_m)]??N(n.Q_m)} ${n.R_x1024}/1024`:String(t),e.disabled=!!n&&n.R_x1024===null});let ee=a(`[data-fd=mcs] .fd-hint`);M&&(ee.innerHTML=`${M.table} の行 ${M.I_MCS}: ${e(`Q`)}<sub>m</sub> = ${M.Q_m}（${te[N(M.Q_m)]??N(M.Q_m)}）, ${e(`R`)} = ${M.R_x1024}/1024`,ee.hidden=!!(n.bad.mcs||d.get(`alloc.I_MCS`)));let P=a(`#sliv-hint`);P.innerHTML=M?`SLIV = ${M.SLIV}（${e(`S`)} = ${M.S}, ${e(`L`)} = ${M.L}）`:``,P.hidden=!M;let F=Number(o(`s`))||0,I=Number(o(`len`))||0,L=c&&M&&M.S===F&&M.L===I?c.dmrsSymbols:[],R=c&&M&&M.S===F&&M.L===I?c.hops??[]:[];a(`#slot-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l;e.className=L.includes(t)?`ss-d`:t>=F&&t<F+I?`ss-p`:`ss-n`,R.length>1&&t===R[1].lStart&&e.classList.add(`hop-start`)});let ne=Number(o(`grid`))||1,B=Number(o(`nrb`))||0,oe=R.length?R[0].RB_start:Number(o(`rb0`))||0,V=(e,t)=>{let n=Math.min(Math.max(t/ne,0),1),r=Math.min(Math.max(B/ne,0),1-n);e.style.left=`${n*100}%`,e.style.width=`${Math.max(r*100,.8)}%`};V(a(`#alloc-bar`),oe);let se=a(`#alloc-bar2`);se.hidden=R.length<2,R.length>1&&V(se,R[1].RB_start);let H=[];if(c&&n.cfg){if(H.push([`${e(`M`)}<sub>sc</sub><sup>PUSCH</sup>`,String(c.M_sc)]),H.push([`${e(`G`)}（ビット数）`,re(c.G)]),n.ulsch){let t=n.ulsch;H.push([`${e(`B`)} / ${e(`C`)} / ${e(`Z`)}<sub>c</sub>`,`${t.B} / ${t.C} / ${t.Z_c}（BG${t.BG}）`])}if(n.mcs&&(H.push([`TBS（${e(`A`)}）`,`${re(n.mcs.TBS)} ビット`]),H.push([`${e(`R`)}×1024`,`${n.mcs.R_x1024}（${(n.mcs.R_x1024/1024).toFixed(4)}）`])),H.push([`${e(`Q`)}<sub>m</sub>`,`${c.Q_m}（${te[N(c.Q_m)]??N(c.Q_m)}）`]),H.push([`${e(`c`)}<sub>init</sub>`,`0x${c.c_init.toString(16).toUpperCase()}`]),H.push([`${e(`n`)}<sub>ID</sub>`,String(c.n_ID)]),H.push([`DMRS symbol ${e(`l`)}`,c.dmrsSymbols.join(`, `)]),c.frequencyHopping&&c.hops?.length){let t=c.hops;H.push([`frequency hopping`,c.frequencyHopping===`intraSlot`?`intra-slot: ${e(`RB`)}<sub>start</sub> ${t[0].RB_start} → ${t[1].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}、${t[0].nSymbols} + ${t[1].nSymbols} symbol）`:`inter-slot: この slot（${e(`n`)}<sub>s</sub> ${z(n.cfg)}）は ${e(`RB`)}<sub>start</sub> = ${t[0].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}）`])}n.mimo&&H.push([`${e(`ρ`)} / ${e(`υ`)}`,`${n.mimo.nPorts} port / ${n.mimo.nLayers} layer`]),n.ptrs?.present&&H.push([`PT-RS symbol`,n.ptrs.symbols.join(`, `)]),H.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`]),c.transformPrecoding?(H.push([`${e(`n`)}<sub>ID</sub><sup>RS</sup>`,String(c.n_ID_RS)]),H.push([`${e(`u`)} / ${e(`v`)} / ${e(`M`)}<sub>ZC</sub>`,`${c.u} / ${c.v} / ${c.M_ZC}${c.groupHopping||c.sequenceHopping?`（最初の DMRS symbol）`:``}`]),H.push([`DMRS の hopping`,c.groupHopping?`group hopping`:c.sequenceHopping?`sequence hopping`:`なし`])):H.push([`DMRS の ${e(`N`)}<sub>ID</sub>`,String(c.N_ID)])}if(n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;H.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`]),H.push([`往復（ワーカー込み）`,`${n.ms.total.toFixed(0)} ms`])}a(`#derived`).innerHTML=H.length?H.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var V=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function se(e,t){e.querySelector(`canvas`)?.remove();let n=document.createElement(`canvas`),r=Math.max(e.clientWidth,80),i=devicePixelRatio||1;n.width=Math.round(r*i),n.height=Math.round(t*i),n.style.width=`${r}px`,n.style.height=`${t}px`,e.prepend(n);let a=n.getContext(`2d`);return a.scale(i,i),{cv:n,ctx:a,w:r,h:t}}function H(e){let t=e.querySelector(`.tip`);return t||(t=document.createElement(`div`),t.className=`tip`,t.setAttribute(`role`,`status`),e.append(t)),t}function ce(e,t,n,r){let i=H(e);i.innerHTML=r,i.hidden=!1;let a=e.clientWidth,o=t+14+i.offsetWidth>a?t-14-i.offsetWidth:t+14;i.style.transform=`translate(${Math.max(0,o)}px, ${Math.max(0,n-i.offsetHeight-10)}px)`}var le=e=>{let t=e.querySelector(`.tip`);t&&(t.hidden=!0)},ue=new WeakMap;function de(e,t){let n=ue.get(e);n&&(e.removeEventListener(`pointermove`,n.move),e.removeEventListener(`pointerleave`,n.leave));let r={move:n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=t(i,a);o?ce(e,i,a,o):le(e)},leave:()=>{le(e),t(-1,-1)}};e.addEventListener(`pointermove`,r.move),e.addEventListener(`pointerleave`,r.leave),ue.set(e,r)}var fe=(e,t=3)=>(Math.abs(e)<5e-4?`0`:e.toFixed(t)).replace(`-`,`−`),pe=(e,t)=>`${fe(e)} ${t<0?`−`:`+`} j${fe(Math.abs(t))}`;function U(e,t,n){let{ctx:r,w:i,h:a}=se(e,n.mini?e.clientHeight||56:Math.min(e.clientWidth,340)),o=n.range??1.6,s=i/2,c=a/2,l=(Math.min(i,a)/2-(n.mini?2:22))/o,u=e=>s+e*l,d=e=>c-e*l;n.mini||(r.strokeStyle=V(`--grid-line`),r.lineWidth=1,r.beginPath(),r.moveTo(u(-o),c),r.lineTo(u(o),c),r.moveTo(s,d(o)),r.lineTo(s,d(-o)),r.stroke(),r.setLineDash([3,4]),r.beginPath(),r.arc(s,c,l,0,2*Math.PI),r.stroke(),r.setLineDash([]),r.fillStyle=V(`--ink-3`),r.font=`12px ${V(`--sans`)}`,r.fillText(`I`,u(o)-10,c-6),r.fillText(`Q`,s+6,d(o)+12),r.fillText(`|x| = 1`,s+l*.72,c-l*.72-4));let f=t.length/2,p=n.max??(n.mini?1500:6e3),m=Math.max(1,Math.floor(f/p));r.fillStyle=n.color,r.globalAlpha=n.mini?.55:f/m>1500?.35:.8;let h=n.mini?1:2;for(let e=0;e<f;e+=m)r.fillRect(u(t[2*e])-h,d(t[2*e+1])-h,2*h,2*h);if(r.globalAlpha=1,!n.mini){if(n.ideal&&n.ideal.length<=64)for(let e of n.ideal)r.strokeStyle=V(`--ink`),r.lineWidth=1,r.beginPath(),r.arc(u(e.re),d(e.im),4,0,2*Math.PI),r.stroke();de(e,(e,r)=>{if(e<0)return null;if(n.ideal){let t=n.ideal[0],i=1/0;for(let a of n.ideal){let n=(u(a.re)-e)**2+(d(a.im)-r)**2;n<i&&(i=n,t=a)}return i<400?`<b>${t.bits}</b><span>${pe(t.re,t.im)}</span>`:null}let i=-1,a=1/0;for(let n=0;n<f;n+=m){let o=(u(t[2*n])-e)**2+(d(t[2*n+1])-r)**2;o<a&&(a=o,i=n)}return i>=0&&a<100?`<b>${n.label??`x`}(${i})</b><span>${pe(t[2*i],t[2*i+1])}</span>`:null})}}function W(e,t){let{ctx:n,w:r,h:i}=se(e,t.h??220),a={l:48,r:12,t:12,b:34},o=t.x.length,s=t.x[0],c=t.x[o-1],l=e=>t.logY?Math.log10(Math.max(e,1e-6)):e,u=1/0,d=-1/0;for(let e of t.series)for(let t=0;t<o;t++){let n=l(e.y[t]);isFinite(n)&&(u=Math.min(u,n),d=Math.max(d,n))}t.yMin!==void 0&&(u=l(t.yMin)),t.yMax!==void 0&&(d=l(t.yMax)),d===u&&(d=u+1);let f=e=>a.l+(e-s)/(c-s)*(r-a.l-a.r),p=e=>a.t+(1-(l(e)-u)/(d-u))*(i-a.t-a.b),m=t.xFmt??(e=>fe(e,0)),h=t.yFmt??(e=>fe(e,2));n.font=`11.5px ${V(`--sans`)}`;for(let[e,r,o]of t.bands??[])n.fillStyle=V(`--band`),n.fillRect(f(e),a.t,f(r)-f(e),i-a.t-a.b),o&&f(r)-f(e)>22&&(n.fillStyle=V(`--ink-3`),n.fillText(o,f(e)+3,a.t+12));n.strokeStyle=V(`--grid-line`),n.fillStyle=V(`--ink-3`),n.lineWidth=1;let g=t.logY?Array.from({length:Math.floor(d)-Math.ceil(u)+1},(e,t)=>10**(Math.ceil(u)+t)):he(u,d,4);for(let e of g){let i=Math.round(p(e))+.5;n.beginPath(),n.moveTo(a.l,i),n.lineTo(r-a.r,i),n.stroke(),n.textAlign=`right`,n.fillText(t.logY?`10${me(Math.round(Math.log10(e)))}`:h(e),a.l-6,i+4)}n.textAlign=`center`;for(let e of he(s,c,5))n.fillText(m(e),f(e),i-a.b+16);n.textAlign=`left`,n.fillText(t.xLabel,a.l,i-3),n.save(),n.translate(11,a.t+(i-a.t-a.b)/2),n.rotate(-Math.PI/2),n.textAlign=`center`,n.fillText(t.yLabel,0,0),n.restore(),(()=>{for(let e of t.series){n.strokeStyle=e.color,n.lineWidth=1.5,n.lineJoin=`round`,n.beginPath();let i=Math.max(1,Math.floor(o/(r-a.l-a.r)));for(let r=0;r<o;r+=i){let a=e.y[r],s=e.y[r];for(let t=r;t<Math.min(o,r+i);t++)a=Math.min(a,e.y[t]),s=Math.max(s,e.y[t]);let c=f(t.x[r]);r===0&&n.moveTo(c,p(e.y[r])),i>1?(n.lineTo(c,p(a)),n.lineTo(c,p(s))):n.lineTo(c,p(e.y[r]))}n.stroke()}})();let _=n.getImageData(0,0,n.canvas.width,n.canvas.height);de(e,e=>{if(n.putImageData(_,0,0),e<a.l||e>r-a.r)return null;let l=s+(e-a.l)/(r-a.l-a.r)*(c-s),u=0,d=1/0;for(let e=0;e<o;e+=Math.max(1,Math.floor(o/4e3))){let n=Math.abs(t.x[e]-l);n<d&&(d=n,u=e)}let g=f(t.x[u]);n.strokeStyle=V(`--ink-2`),n.beginPath(),n.moveTo(g,a.t),n.lineTo(g,i-a.b),n.stroke();for(let e of t.series)n.fillStyle=e.color,n.strokeStyle=V(`--card`),n.lineWidth=2,n.beginPath(),n.arc(g,p(e.y[u]),4,0,2*Math.PI),n.fill(),n.stroke();return`<b>${t.xLabel} ${m(t.x[u])}</b>${t.series.map(e=>`<span><i style="background:${e.color}"></i>${e.name} ${t.logY?e.y[u].toExponential(1):h(e.y[u])}</span>`).join(``)}`})}var me=e=>String(e).replace(`-`,`⁻`).replace(/\d/g,e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[+e]);function he(e,t,n){let r=t-e,i=10**Math.floor(Math.log10(r/n)),a=[1,2,5,10].map(e=>e*i).find(e=>r/e<=n)??i*10,o=[];for(let n=Math.ceil(e/a)*a;n<=t+1e-9;n+=a)o.push(+n.toFixed(10));return o}function G(e,t){let{ctx:n,w:r,h:i}=se(e,e.clientHeight||56),a=r/24,o=i/6;n.fillStyle=V(`--ink`);for(let e=0;e<144&&e<t.length;e++)t[e]&&n.fillRect(e%24*a+.5,Math.floor(e/24)*o+.5,a-1,o-1)}function ge(e,t){let{ctx:n,w:r,h:i}=se(e,e.clientHeight||56),a=t.length/2,o=1e-9;for(let e=0;e<a;e++)o=Math.max(o,Math.hypot(t[2*e],t[2*e+1]));n.fillStyle=V(`--series-1`);for(let e=0;e<r;e++){let s=Math.floor(e/r*a),c=Math.floor((e+1)/r*a),l=0;for(let e=s;e<c;e++)l=Math.max(l,Math.hypot(t[2*e],t[2*e+1]));let u=l/o*(i-4);n.fillRect(e,(i-u)/2,1,u)}}var _e=[`#cde2fb`,`#9ec5f4`,`#6da7ec`,`#3987e5`,`#256abf`,`#184f95`,`#0d366b`];function ve(e){let t=Math.min(Math.max(e,0),1)*(_e.length-1),n=Math.min(Math.floor(t),_e.length-2),r=t-n,i=parseInt(_e[n].slice(1),16),a=parseInt(_e[n+1].slice(1),16),o=e=>Math.round((i>>e&255)*(1-r)+(a>>e&255)*r);return`rgb(${o(16)},${o(8)},${o(0)})`}var ye=[`空き`,`データ`,`DMRS`,`PT-RS`,`データなし（CDM group）`,`他の CDM group の DMRS（この layer は 0）`,`他の layer の PT-RS（この layer は 0）`],be=()=>[V(`--empty`),V(`--series-1`),V(`--series-2`),V(`--series-4`),V(`--cdm-rsv`),V(`--empty`),V(`--empty`)],xe=()=>({5:V(`--series-2`),6:V(`--series-4`)});function Se(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.strokeStyle=a,e.lineWidth=1.2,e.beginPath();for(let a=-i;a<r;a+=4)e.moveTo(t+a,n+i),e.lineTo(t+a+i,n);e.stroke(),e.restore()}function Ce(e,t,n,r,i,a=!1,o=300){let{ctx:s,w:c,h:l}=se(e,a?e.clientHeight||56:o),u=a?0:40,d=a?0:22,f=(c-u)/t.nSymb,p=l-d,m=t.nSc/p,h=t.colors??be();for(let e=0;e<t.nSymb;e++)for(let r=0;r<p;r++){let i=Math.floor((p-1-r)*m),o=Math.max(i+1,Math.floor((p-r)*m)),c=0,l=0,d=0,g=0,_=0;for(let n=i;n<o;n++){let r=e*t.nSc+n,i=t.kind[r];i===2?c++:i===1?l++:i===3?d++:i===4&&g++,_+=Math.hypot(t.grid[2*r],t.grid[2*r+1])}s.fillStyle=n===`amp`?c+l+d?ve(_/(o-i)/1.6):h[0]:d?h[3]:c?h[2]:l?h[1]:g?h[4]:h[0],s.fillRect(u+e*f+(a?.5:1),r,f-(a?1:2),1)}if(a)return;s.font=`11.5px ${V(`--sans`)}`,s.fillStyle=V(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),u+(e+.5)*f,l-6);s.textAlign=`right`;let g=e=>p-e/m,_=t.nSc/12;for(let e of[0,Math.round(_/2),_])s.fillText(`RB ${e}`,u-6,Math.min(Math.max(g(e*12)+4,10),p));let[v,y]=r;s.strokeStyle=V(`--ink`),s.lineWidth=2;let b=g(v+y),x=g(v);s.strokeRect(u+1,b-1,c-u-2,Math.max(x-b+2,3)),e.onclick=t=>{let n=e.getBoundingClientRect(),r=t.clientY-n.top;r<p&&i(Math.floor((p-r)*m))},de(e,(e,t)=>{if(e<u||t>=p||e<0)return null;let n=Math.floor((e-u)/f),r=Math.floor((p-t)*m);return`<b>l = ${n}, RB ${Math.floor(r/12)}</b><span>クリックで拡大</span>`})}function we(e,t,n,r,i={}){let[a,o]=r,{ctx:s,w:c,h:l}=se(e,i.h??300),u=t.hatch??xe(),d=(c-44)/t.nSymb,f=(l-22)/o,p=t.colors??be();for(let e=0;e<t.nSymb;e++)for(let r=0;r<o;r++){let o=a+r,c=e*t.nSc+o,m=Math.hypot(t.grid[2*c],t.grid[2*c+1]),h=t.kind[c],g=44+e*d+1,_=l-22-(r+1)*f+1;s.fillStyle=n===`amp`?h===1||h===2||h===3?ve(m/1.6):p[h===4?0:h]??p[0]:p[h]??p[0],s.fillRect(g,_,d-2,f-2),u[h]&&Se(s,g,_,d-2,f-2,u[h]);let v=i.mark?.(o,e);v&&f>=9&&d>=9&&(s.font=`600 ${Math.min(f-2,d-2,12)}px ${V(`--sans`)}`,s.fillStyle=`#fff`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(v,g+(d-2)/2,_+(f-2)/2+.5),s.textBaseline=`alphabetic`)}s.font=`11.5px ${V(`--sans`)}`,s.fillStyle=V(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),44+(e+.5)*d,l-6);s.textAlign=`right`;for(let e=0;e<o;e+=12)s.fillText(`k ${a+e}`,38,l-22-e*f-2);de(e,(e,n)=>{if(e<44||n>=l-22||e<0)return null;let r=Math.floor((e-44)/d),o=Math.floor((l-22-n)/f),s=a+o,c=r*t.nSc+s,u=(t.names??ye)[t.kind[c]],p=i.mark?.(s,r),m=t.kind[c]===1||t.kind[c]===2||t.kind[c]===3?`<span>${pe(t.grid[2*c],t.grid[2*c+1])}</span>`:``;return`<b>(k, l) = (${s}, ${r})</b><span>${u}${p?`（OCC ${p}1）`:``}</span>${m}`})}var K=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`),Te=e=>`0x${e.toString(16).toUpperCase()}`,Ee={"pi/2-BPSK":`π/2-BPSK`},De=e=>`<sup>${e}</sup>`;function Oe(e){let t=[0,0,0],n=e;return[2,3,5].forEach((e,r)=>{for(;n%e===0;)n/=e,t[r]++}),n===1?[2,3,5].map((e,n)=>t[n]?`${e}${t[n]>1?De(String(t[n])):``}`:``).filter(Boolean).join(`·`):null}function ke(e,t,n,r,i=``,a=`38.211`){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${i?`<span class="skip">${i}</span>`:``}<span class="cl">${a} ${r}</span></header>`}var Ae=(e,t,n,r,i,a=`38.211`)=>`<article class="st thin" id="${e}"><span class="num v"${t===`–`?` aria-hidden="true"`:``}>${t}</span><b>${n}</b><span class="cl">${a} ${r}</span><span class="pass">${i}</span></article>`,q=t=>`${e(`b`)}(${t})`,je={"pi/2-BPSK":{cl:`5.1.1`,eq:`${e(`d̃`)}(${e(`i`)}) = ${e(`e`)}<sup>${e(`j`)}π/2·(${e(`i`)} mod 2)</sup> · ¹⁄√2 [(1−2${q(e(`i`))}) + ${e(`j`)}(1−2${q(e(`i`))})]`},QPSK:{cl:`5.1.3`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√2 [(1−2${q(`2`+e(`i`))}) + ${e(`j`)}(1−2${q(`2`+e(`i`)+`+1`)})]`},"16QAM":{cl:`5.1.4`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√10 {(1−2${q(`4`+e(`i`))})[2−(1−2${q(`4`+e(`i`)+`+2`)})] + ${e(`j`)}(1−2${q(`4`+e(`i`)+`+1`)})[2−(1−2${q(`4`+e(`i`)+`+3`)})]}`},"64QAM":{cl:`5.1.5`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√42 {(1−2${q(`6`+e(`i`))})[4−(1−2${q(`6`+e(`i`)+`+2`)})[2−(1−2${q(`6`+e(`i`)+`+4`)})]] + ${e(`j`)}(1−2${q(`6`+e(`i`)+`+1`)})[4−(1−2${q(`6`+e(`i`)+`+3`)})[2−(1−2${q(`6`+e(`i`)+`+5`)})]]}`},"256QAM":{cl:`5.1.6`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√170 {(1−2${q(`8`+e(`i`))})[8−(1−2${q(`8`+e(`i`)+`+2`)})[4−(1−2${q(`8`+e(`i`)+`+4`)})[2−(1−2${q(`8`+e(`i`)+`+6`)})]]] + ${e(`j`)}(1−2${q(`8`+e(`i`)+`+1`)})[8−(1−2${q(`8`+e(`i`)+`+3`)})[4−(1−2${q(`8`+e(`i`)+`+5`)})[2−(1−2${q(`8`+e(`i`)+`+7`)})]]]}`}};function Me(e){let t=0,n=0,r=0,i=0;for(let a=0;a<e.length;a++)e[a]===1?t++:e[a]===2?n++:e[a]===3?r++:e[a]===4&&i++;return{data:t,dmrs:n,ptrs:r,rsv:i}}function Ne(e,t){let n=Math.hypot(e,t);if(n<1e-6)return`0`;let r=[[1,``],[Math.SQRT2,`√2`],[2,`2`],[2*Math.SQRT2,`2√2`],[2*Math.sqrt(3),`2√3`],[4,`4`]].find(([e])=>Math.abs(1/e-n)<1e-5);if(!r)return pe(e,t);let i=Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`;return r[1]?`${i}/${r[1]}`:i}function Pe(e,t,n,r=-1){let i=`<table class="mat" role="img" aria-label="precoding 行列 W"><tbody>`;for(let a=0;a<t;a++){i+=`<tr>`;for(let t=0;t<n;t++){let[o,s]=e[a*n+t];i+=`<td${t===r?` class="hl"`:``}>${Ne(o,s)}</td>`}i+=`</tr>`}return i+`</tbody></table>`}var Fe={fullCoherent:`full coherent`,partialCoherent:`partial coherent`,nonCoherent:`non-coherent`},Ie=e=>String(1e3+e);function Le(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t/(e.length/2)}function Re(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var ze=e=>[...new Set(e)],Be=(e,t)=>`<div class="bits-r"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(0,32),e=>`<i class="${e?`one`:``}">${e}</i>`).join(``)}</span></div>`,Ve=`38.212`,He=(e,t,n,r)=>{let i=0;for(let a=t;a<n;a++)e[a]===r&&i++;return i},Ue=(e,t,n,r=0)=>{let i=Math.min(t.length,n+32);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(n,i),(e,t)=>`<i class="${e===255?`nul`:e?`one`:``}${i-(n+t)<=r?` par`:``}">${e===255?`–`:e}</i>`).join(``)}</span></div>`},We=(e,t,n=``)=>`<div class="sbar" role="img" aria-label="${n}">${e.filter(([,e])=>e>0).map(([e,t])=>`<span class="${e}" style="flex:${t} 0 0" title="${K(t)}"></span>`).join(``)}</div>`,Ge=`<div class="legend"><span><i class="k-info"></i>情報（TB + TB CRC）</span><span><i class="k-cbcrc"></i>CB CRC（24B）</span><span><i class="k-fill"></i>filler（&lt;NULL&gt;）</span><span><i class="k-par"></i>parity</span></div>`;function Ke(t,n){let r=t.ulsch,i=r.info,a=t.derived.G,o=t.derived.Q_m,s=e=>`<sub>${e}</sub>`,c=i.R,l=`BG${i.BG}`,u=i.A<=292?`${e(`A`)} = ${i.A} ≤ 292`:i.A<=3824&&c<=.67?`${e(`A`)} = ${i.A} ≤ 3824 かつ ${e(`R`)} = ${c.toFixed(3)} ≤ 0.67`:c<=.25?`${e(`R`)} = ${c.toFixed(3)} ≤ 0.25`:`どの BG2 条件にも当てはまらない（${e(`A`)} = ${i.A}, ${e(`R`)} = ${c.toFixed(3)}）`,d=i.crc===`CRC16`?`${e(`g`)}<sub>CRC16</sub>(${e(`D`)}) = ${e(`D`)}<sup>16</sup> + ${e(`D`)}<sup>12</sup> + ${e(`D`)}<sup>5</sup> + 1`:`${e(`g`)}<sub>CRC24A</sub>(${e(`D`)}) = ${e(`D`)}<sup>24</sup> + ${e(`D`)}<sup>23</sup> + ${e(`D`)}<sup>18</sup> + ${e(`D`)}<sup>17</sup> + ${e(`D`)}<sup>14</sup> + ${e(`D`)}<sup>11</sup> + ${e(`D`)}<sup>10</sup> + ${e(`D`)}<sup>7</sup> + ${e(`D`)}<sup>6</sup> + ${e(`D`)}<sup>5</sup> + ${e(`D`)}<sup>4</sup> + ${e(`D`)}<sup>3</sup> + ${e(`D`)} + 1`,f=i.BG===1?8448:3840,p=i.BG===1?`BG1 は ${e(`K`)}<sub>b</sub> = 22`:`BG2: ${e(`B`)} = ${K(i.B)} → ${i.B>640?`> 640 → 10`:i.B>560?`> 560 → 9`:i.B>192?`> 192 → 8`:`≤ 192 → 6`}`,m=i.K_prime-i.L_CB,h=Math.min(i.C,6),g=Array.from({length:h},(t,n)=>`<div class="cb-r"><span class="v">${e(`c`)}${s(String(n))}</span>${We([[`k-info`,m],[`k-cbcrc`,i.L_CB],[`k-fill`,i.F]],i.K,`c_${n}`)}</div>`).join(``),_=r.d.subarray(0,i.N),v=He(_,0,i.N,255),y=i.K-2*i.Z_c,b=y-v,x=i.N-y,S=i.E[0],C=[];{let e=i.k0,t=0,n=i.k0;for(;t<S&&C.length<8;)_[e]!==255&&t++,e++,(e===i.N_cb||t===S)&&(C.push([n,e]),n=0,e===i.N_cb&&(e=0))}let w=e=>`${(100*e/i.N_cb).toFixed(3)}%`,T=C.slice(0,4).map(([e,t],n)=>`<div class="cb-r"><span class="v lap">${n+1} 周目</span><div class="sbar buf"><span class="rd" style="left:${w(e)};width:${w(t-e)}"></span></div></div>`).join(``),E=[[0,17,33,56],[0,13,25,43]][i.BG-1][n.alloc.rv_id],D=i.BG===1?66:50,O=n.alloc.rv_id===0?`${e(`k`)}<sub>0</sub> = 0`:`${e(`k`)}<sub>0</sub> = ⌊ ${E}${e(`N`)}<sub>cb</sub> / (${D}${e(`Z`)}<sub>c</sub>) ⌋ · ${e(`Z`)}<sub>c</sub>`,k=n.alloc.rv_id===0?``:`<p class="eq-num">= ⌊ ${E} · ${K(i.N_cb)} / (${D} · ${i.Z_c}) ⌋ · ${i.Z_c} = ${K(i.k0)}</p>`,A=i.E.length<=8?i.E.join(`, `):`${i.E.slice(0,4).join(`, `)}, … , ${i.E.slice(-2).join(`, `)}`,j=[...new Set(i.E)];return`
  <article class="st" id="u1" aria-labelledby="u1-h">
    ${ke(`u1`,`b`,`Transport block CRC attachment`,`6.2.1 → 5.1`,``,Ve)}
    <div class="st-b">
      <div class="explain">
        <p>transport block ${e(`a`)}（${e(`A`)} = ${K(i.A)} ビット）の末尾に CRC parity ${e(`p`)} を付ける。${e(`A`)} &gt; 3824 のとき CRC24A、それ以外は CRC16。</p>
        <p class="eq">${e(`b`)} = [${e(`a`)}<sub>0</sub> … ${e(`a`)}<sub>A−1</sub>, ${e(`p`)}<sub>0</sub> … ${e(`p`)}<sub>L−1</sub>]</p>
        <p class="eq">${d}</p>
        <dl class="vals"><dt>${e(`A`)} ≤ 3824 ?</dt><dd>${i.A<=3824?`はい`:`いいえ`} → ${i.crc}</dd><dt>${e(`L`)}</dt><dd>${i.L_TB}</dd><dt>${e(`B`)} = ${e(`A`)} + ${e(`L`)}</dt><dd>${K(i.A)} + ${i.L_TB} = ${K(i.B)}</dd></dl>
      </div>
      <div class="viz">
        <div class="bits b212">${Ue(`a 先頭`,r.a,0)}${Ue(`b 先頭`,r.b,0)}${Ue(`b 末尾`,r.b,Math.max(0,i.B-32),i.L_TB)}</div>
        <div class="viz-foot"><span>末尾の下線のビットが parity ${e(`p`)}（${i.L_TB} ビット）</span></div>
      </div>
    </div>
  </article>

  ${Ae(`u2`,`–`,`LDPC base graph selection`,`6.2.2`,`${e(`A`)} ≤ 292、または ${e(`A`)} ≤ 3824 かつ ${e(`R`)} ≤ 0.67、または ${e(`R`)} ≤ 0.25 なら BG2、他は BG1。いま ${u} → <b>${l}</b>`,Ve)}

  <article class="st" id="u3" aria-labelledby="u3-h">
    ${ke(`u3`,`c<sub>r</sub>`,`Code block segmentation`,`6.2.3 → 5.2.2`,``,Ve)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`b`)} を最大長 ${e(`K`)}<sub>cb</sub> = ${K(f)}（${l}）以下の code block に分ける。2 つ以上に分けるときは各 CB に CRC24B（${e(`L`)} = 24）を付ける。残りは filler で ${e(`K`)} まで埋める。</p>
        <p class="eq">${e(`B`)} ≤ ${e(`K`)}<sub>cb</sub> なら ${e(`L`)} = 0, ${e(`C`)} = 1。他は ${e(`L`)} = 24, ${e(`C`)} = ⌈${e(`B`)}/(${e(`K`)}<sub>cb</sub> − ${e(`L`)})⌉</p>
        <p class="eq">${e(`B`)}′ = ${e(`B`)} + ${e(`C`)}·${e(`L`)}, ${e(`K`)}′ = ${e(`B`)}′/${e(`C`)}</p>
        <p class="eq-num">= ${K(i.B)} + ${i.C}·${i.L_CB} = ${K(i.B_prime)}, ${e(`K`)}′ = ${K(i.B_prime)}/${i.C} = ${K(i.K_prime)}</p>
        <p class="eq">${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> ≥ ${e(`K`)}′ を満たす Table 5.3.2-1 の最小の ${e(`Z`)}<sub>c</sub>、${e(`K`)} = ${i.BG===1?22:10}${e(`Z`)}<sub>c</sub></p>
        <dl class="vals"><dt>${e(`C`)}</dt><dd>${i.C}</dd><dt>${e(`L`)}（CB CRC）</dt><dd>${i.L_CB}</dd><dt>${e(`B`)}′</dt><dd>${K(i.B_prime)}</dd><dt>${e(`K`)}′</dt><dd>${K(i.K_prime)}</dd><dt>${e(`K`)}<sub>b</sub></dt><dd>${i.K_b}（${p}）</dd><dt>${e(`Z`)}<sub>c</sub></dt><dd>${i.Z_c}（${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> = ${i.K_b*i.Z_c} ≥ ${i.K_prime}）</dd><dt>${e(`i`)}<sub>LS</sub></dt><dd>${i.i_LS}</dd><dt>${e(`K`)}</dt><dd>${K(i.K)}</dd><dt>filler ${e(`F`)} = ${e(`K`)} − ${e(`K`)}′</dt><dd>${i.F}</dd></dl>
      </div>
      <div class="viz">
        ${Ge}
        <div class="cbs">${g}</div>
        <p class="viz-cap">${i.C>h?`先頭 ${h} 個を表示（全 ${i.C} 個）。`:``}棒の長さは ${e(`K`)} = ${K(i.K)} に対する比率。filler は ${e(`c`)}<sub>r</sub> では &lt;NULL&gt;</p>
      </div>
    </div>
  </article>

  <article class="st" id="u4" aria-labelledby="u4-h">
    ${ke(`u4`,`d<sub>r</sub>`,`LDPC encoding`,`6.2.4 → 5.3.2`,``,Ve)}
    <div class="st-b">
      <div class="explain">
        <p>${l}・${e(`Z`)}<sub>c</sub> = ${i.Z_c} で code block ごとに符号化する。出力は ${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub> ビット。情報ビットの先頭 2${e(`Z`)}<sub>c</sub> は送らない（パンクチャ済み）ので、${e(`d`)} は ${e(`c`)} の 2${e(`Z`)}<sub>c</sub> 以降と parity を並べたものになる。</p>
        <p class="eq">${e(`d`)}<sub>k</sub> = ${e(`c`)}<sub>k+2${e(`Z`)}<sub>c</sub></sub>（0 ≤ ${e(`k`)} &lt; ${e(`K`)} − 2${e(`Z`)}<sub>c</sub>）、続けて parity ${e(`w`)}（${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) 個）</p>
        <dl class="vals"><dt>${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub></dt><dd>${K(i.N)}</dd><dt>送らない先頭</dt><dd>2${e(`Z`)}<sub>c</sub> = ${2*i.Z_c} ビット</dd><dt>${e(`d`)} の情報部</dt><dd>${e(`K`)} − 2${e(`Z`)}<sub>c</sub> = ${K(y)}（うち &lt;NULL&gt; ${v}）</dd><dt>parity</dt><dd>${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) = ${K(x)}</dd></dl>
      </div>
      <div class="viz">
        ${Ge}
        <div class="cbs"><div class="cb-r"><span class="v">${e(`d`)}<sub>0</sub></span>${We([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N,`d_0`)}</div></div>
        <p class="viz-cap">${e(`d`)}<sub>0</sub>（${e(`N`)} = ${K(i.N)}）の構成: 情報 ${K(b)} + &lt;NULL&gt; ${v} + parity ${K(x)}。filler は符号化で 0 として扱われ、${e(`d`)} には &lt;NULL&gt; で残る</p>
      </div>
    </div>
  </article>

  <article class="st" id="u5" aria-labelledby="u5-h">
    ${ke(`u5`,`f<sub>r</sub>`,`Rate matching`,`6.2.5 → 5.4.2`,``,Ve)}
    <div class="st-b">
      <div class="explain">
        <p>各 CB から ${e(`E`)}<sub>r</sub> ビットを取り出す。循環バッファ（長さ ${e(`N`)}<sub>cb</sub>）の ${e(`k`)}<sub>0</sub> から読み、&lt;NULL&gt; は飛ばす（bit selection）。その後 ${e(`E`)}<sub>r</sub>/${e(`Q`)}<sub>m</sub> 行 × ${e(`Q`)}<sub>m</sub> 列に行方向に書いて列方向に読む（bit interleaving）。</p>
        <p class="eq">${O}（rv<sub>id</sub> = ${n.alloc.rv_id}, ${l}, Table 5.4.2.1-2）</p>
        ${k}
        <p class="eq">${e(`E`)}<sub>r</sub> = ${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>⌊${e(`G`)}/(${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>${e(`C`)})⌋ （前の CB）、⌈…⌉ （後ろの CB）</p>
        <p class="eq">bit selection: ${e(`e`)}<sub>k</sub> = ${e(`d`)}<sub>(${e(`k`)}<sub>0</sub> + ${e(`j`)}) mod ${e(`N`)}<sub>cb</sub></sub>（&lt;NULL&gt; を飛ばす）</p>
        <p class="eq">bit interleaving: ${e(`f`)}<sub>${e(`i`)}+${e(`j`)}${e(`E`)}/${e(`Q`)}<sub>m</sub></sub> = ${e(`e`)}<sub>${e(`i`)}${e(`Q`)}<sub>m</sub>+${e(`j`)}</sub>（0 ≤ ${e(`i`)} &lt; ${e(`E`)}/${e(`Q`)}<sub>m</sub>, 0 ≤ ${e(`j`)} &lt; ${e(`Q`)}<sub>m</sub>）</p>
        <dl class="vals"><dt>${e(`N`)}<sub>cb</sub></dt><dd>${K(i.N_cb)}（${e(`N`)} = ${K(i.N)}、LBRM なし）</dd><dt>${e(`k`)}<sub>0</sub></dt><dd>${K(i.k0)}</dd><dt>${e(`Q`)}<sub>m</sub></dt><dd>${o}</dd><dt>${e(`G`)}</dt><dd>${K(a)}</dd><dt>${e(`E`)}<sub>r</sub>（${e(`r`)} = 0〜${i.C-1}）</dt><dd>${A}${j.length>1?`（${j.length} 種類）`:``}</dd></dl>
      </div>
      <div class="viz">
        <div class="legend"><span><i class="k-rd"></i>読み出し範囲（${e(`d`)}<sub>0</sub> から ${e(`E`)}<sub>0</sub> = ${K(S)} ビット）</span><span><i class="k0m"></i>${e(`k`)}<sub>0</sub></span></div>
        <div class="cbs">
          <div class="cb-r"><span class="v lap">${e(`d`)}<sub>0</sub></span>${We([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N_cb,`d_0 の循環バッファ`)}</div>
          ${T}
        </div>
        <div class="buf-ax"><span>0</span><span class="k0lab" style="left:${w(i.k0)}">${e(`k`)}<sub>0</sub> = ${K(i.k0)}</span><span>${e(`N`)}<sub>cb</sub> = ${K(i.N_cb)}</span></div>
        <p class="viz-cap">${C.length>1?`${e(`E`)}<sub>0</sub> が 1 周分を超えるので、${C.length} 周読む（同じビットを繰り返し送る）。`:`1 周に収まる。`}&lt;NULL&gt; は数えずに飛ばす。${e(`f`)} の先頭: ${Array.from(r.f.subarray(0,16)).join(``)}…</p>
      </div>
    </div>
  </article>

  ${Ae(`u6`,`g`,`Code block concatenation`,`6.2.6 → 5.5`,`${e(`G`)} = Σ ${e(`E`)}<sub>r</sub> = ${K(i.E.reduce((e,t)=>e+t,0))}（${e(`C`)} = ${i.C}）。${e(`f`)}<sub>0</sub> … ${e(`f`)}<sub>C−1</sub> をこの順に並べて ${e(`g`)}（= 次の ${e(`b`)}）`,Ve)}
  `}var qe=`38.214`,Je=(e,t=4)=>e.toFixed(t),Ye=e=>Ee[N(e)]??N(e),Xe=(e,t,n,r=[])=>`<div class="slot-strip" role="img" aria-label="slot 内の 14 symbol">${Array.from({length:14},(i,a)=>`<i class="${n.includes(a)?`ss-d`:r.includes(a)?`ss-t`:a>=e&&a<e+t?`ss-p`:`ss-n`}" title="l = ${a}">${a}</i>`).join(``)}</div>
  <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span>${r.length?`<span><i class="ss-t"></i>PT-RS あり</span>`:``}<span><i class="ss-n"></i>使わない</span></div>`;function Ze(t,n){let r=t.mcs,i=t.derived,a=i.transformPrecoding,o=e=>`<sub>${e}</sub>`,s=r.mappingType===`typeA`,c=a?`mcs-TableTransformPrecoder`:`mcs-Table`,l=a?n.pusch.mcs_TableTransformPrecoder:n.pusch.mcs_Table,u=r.table.includes(`6.1.4.1`)?`この表は ${e(`q`)} を使う。tp-pi2BPSK = ${n.pusch.tp_pi2BPSK?`有効 → q = 1（行 0, 1 は π/2-BPSK）`:`無効 → q = 0（行 0, 1 は QPSK）`}。実際の ${e(`q`)} = ${r.q}`:`${r.table} は ${e(`q`)} を使わない（${e(`q`)} = ${r.q}）`,d=e=>{let t=r.rows[e],n=e===r.I_MCS?` class="cur"`:t.R_x1024===null?` class="rsv"`:``;return t.R_x1024===null?`<tr${n}><td>${e}</td><td colspan="3">reserved</td></tr>`:`<tr${n}><td>${e}</td><td>${t.Q_m}（${Ye(t.Q_m)}）</td><td>${String(t.R_x1024)}</td><td>${Je(t.R_x1024/1024)}</td></tr>`},f=`<thead><tr><th>${e(`I`)}${o(`MCS`)}</th><th>${e(`Q`)}${o(`m`)}</th><th>${e(`R`)}×1024</th><th>${e(`R`)}</th></tr></thead>`,p=e=>`<table class="tbl mcs-tbl">${f}<tbody>${Array.from({length:16},(t,n)=>d(e+n)).join(``)}</tbody></table>`,m=r.L-1<=7?`${e(`L`)} − 1 = ${r.L-1} ≤ 7 なので 14(${e(`L`)} − 1) + ${e(`S`)} = 14·${r.L-1} + ${r.S}`:`${e(`L`)} − 1 = ${r.L-1} &gt; 7 なので 14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)}) = 14·${14-r.L+1} + ${13-r.S}`,h=s?`${e(`l`)}${o(`0`)} = dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}（slot の先頭から）, ${e(`l`)}${o(`d`)} = ${e(`S`)} + ${e(`L`)} = ${r.S+r.L}`:`${e(`l`)}${o(`0`)} = 0（PUSCH の先頭 symbol から）, ${e(`l`)}${o(`d`)} = ${e(`L`)} = ${r.L}`,g=n.pusch.frequencyHopping??null,_=i.frequencyHopping??null,v=i.hops??[],y=i.N_grid_size,b=n.alloc.L_RBs,x=`${e(`RB`)}${o(`start`)}`,S=`${e(`RB`)}${o(`offset`)}`,C=`${e(`N`)}${o(`BWP`)}<sup>size</sup>`,w=(n.pusch.frequencyHoppingOffsetLists??[]).join(`, `),T=``;if(!g)T=`<p class="note">frequency hopping（38.214 6.3.1）: frequencyHopping が未設定なのでなし（DCI 0_1 の Frequency hopping flag は 0 ビット）。</p>`;else if(!_||v.length===0)T=`<p class="note">frequency hopping（38.214 6.3.1）: frequencyHopping = ${g} だが DCI の Frequency hopping flag = 0 なので hop しない。</p>`;else{let t=`<p>frequency hopping（frequencyHopping = ${_}、DCI の Frequency hopping flag = 1）。${S} は frequencyHoppingOffsetLists = {${w}} のうち、Frequency domain resource assignment の上位 ${e(`N`)}${o(`UL,hop`)} = ${i.N_UL_hop} ビット（38.212 7.3.1.1.2）が指す ${i.RB_offset}。BWP は carrier 全体（${C} = ${y}）。</p>`;T=_===`intraSlot`?`${t}
        <p class="eq">${x}(${e(`i`)}) = ${x}（${e(`i`)} = 0）、(${x} + ${S}) mod ${C}（${e(`i`)} = 1）</p>
        <p class="eq-num">= ${v[0].RB_start}、(${n.alloc.RB_start} + ${i.RB_offset}) mod ${y} = ${v[1].RB_start}</p>
        <p class="eq">1st hop は ⌊${e(`L`)}/2⌋ = ${v[0].nSymbols} symbol（${e(`l`)} = ${v[0].lStart}〜）、2nd hop は ${e(`L`)} − ⌊${e(`L`)}/2⌋ = ${v[1].nSymbols} symbol（${e(`l`)} = ${v[1].lStart}〜）</p>
        <p>DM-RS 位置は 38.211 Table 6.4.1.1.3-6（single-symbol DM-RS だけ）で引く。${e(`l`)} は各 hop の先頭から数え、${e(`l`)}${o(`d`)} は hop の長さ（${v[0].nSymbols}, ${v[1].nSymbols}）。dmrs-AdditionalPosition が pos0 以外なら各 hop で pos1 とみなす（いまは ${n.pusch.dmrs_AdditionalPosition===0?`pos0`:`pos1 とみなす`}）。</p>`:`${t}
        <p class="eq">${x}(${e(`n`)}${o(`s`)}<sup>μ</sup>) = ${x}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 0）、(${x} + ${S}) mod ${C}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 1）</p>
        <p class="eq-num">${e(`n`)}${o(`s`)}<sup>μ</sup> = ${n.slot.n_sf}（${n.slot.n_sf%2==1?`奇数`:`偶数`}）→ ${x} = ${v[0].RB_start}</p>
        <p class="note">inter-slot は slot ごとに RB を変える（pusch-DMRS-Bundling なし）。このシミュレータは 1 slot だけ作るので、slot 番号の偶奇で決まる 1 つの hop になる。DM-RS 位置は hopping なしと同じ表。</p>`}let E=_&&v.length?`<div class="hop-map" role="img" aria-label="symbol ごとの割当 RB">${Array.from({length:14},(e,t)=>{let n=v.find(e=>t>=e.lStart&&t<e.lStart+e.nSymbols),r=v.length>1&&t===v[1].lStart?` class="hop-start"`:``;if(!n)return`<div${r} title="l = ${t}"></div>`;let a=100*(y-n.RB_start-b)/y,o=100*b/y;return`<div${r} title="l = ${t}: RB ${n.RB_start}〜${n.RB_start+b-1}"><i${i.dmrsSymbols.includes(t)?` class="ss-d"`:``} style="top:${a}%;height:${Math.max(o,1)}%"></i></div>`}).join(``)}</div>
      <p class="viz-cap">symbol ${e(`l`)} = 0〜13（横）ごとの割当 RB（縦。下が RB 0、上が RB ${y-1}）。${v.map((e,t)=>`${v.length>1?`${t===0?`1st`:`2nd`} hop: `:``}RB ${e.RB_start}〜${e.RB_start+b-1}`).join(`、`)}</p>`:``,D=_===`intraSlot`?`${e(`l`)}${o(`0`)} = ${s?`dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}`:`0`}（各 hop の先頭から）, ${e(`l`)}${o(`d`)} = ${v[0].nSymbols}（1st hop）, ${v[1].nSymbols}（2nd hop）`:h,O=r.R_x1024/1024,k=e=>String(2**e),A=r.N_info,j=r.step===3,M=O<=.25?`${e(`R`)} = ${Je(O)} ≤ 1/4 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/3816⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:r.N_info_prime>8424?`${e(`R`)} = ${Je(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${K(r.N_info_prime)} &gt; 8424 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/8424⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:`${e(`R`)} = ${Je(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${K(r.N_info_prime)} ≤ 8424 なので ${e(`C`)} = 1、${e(`TBS`)} = 8·⌈(${e(`N`)}′<sub>info</sub> + 24)/8⌉ − 24`,ee=j?`<p class="eq">ステップ 3（${e(`N`)}<sub>info</sub> ≤ 3824）: ${e(`n`)} = max(3, ⌊log<sub>2</sub> ${e(`N`)}<sub>info</sub>⌋ − 6)、${e(`N`)}′<sub>info</sub> = max(24, 2<sup>${e(`n`)}</sup>·⌊${e(`N`)}<sub>info</sub>/2<sup>${e(`n`)}</sup>⌋)</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(24, ${k(r.n)}·⌊${Je(A,2)}/${k(r.n)}⌋) = ${K(r.N_info_prime)}</p>
       <p class="eq">${e(`TBS`)} = Table 5.1.3.2-1 で ${e(`N`)}′<sub>info</sub> 以上の最小の値</p>`:`<p class="eq">ステップ 4（${e(`N`)}<sub>info</sub> &gt; 3824）: ${e(`n`)} = ⌊log<sub>2</sub>(${e(`N`)}<sub>info</sub> − 24)⌋ − 5、${e(`N`)}′<sub>info</sub> = max(3840, 2<sup>${e(`n`)}</sup>·round((${e(`N`)}<sub>info</sub> − 24)/2<sup>${e(`n`)}</sup>))</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(3840, ${k(r.n)}·round(${Je(A-24,2)}/${k(r.n)})) = ${K(r.N_info_prime)}</p>
       <p class="eq">${M}</p>`;return`
  <article class="st" id="m1" aria-labelledby="m1-h">
    ${ke(`m1`,`${e(`Q`)}<sub>m</sub>, ${e(`R`)}`,`MCS table から Q<sub>m</sub> と R`,`6.1.4.1 → 5.1.3.1`,``,qe)}
    <div class="st-b">
      <div class="explain">
        <p>MCS index ${e(`I`)}<sub>MCS</sub> から、表を引いて modulation order ${e(`Q`)}<sub>m</sub> と目標 code rate ${e(`R`)} を決める。どの表を使うかは transform precoding の有無とhigher layer parameter で決まる。</p>
        <dl class="vals"><dt>Transform precoding</dt><dd>${a?`有効`:`無効`} → ${c}</dd><dt>${c}</dt><dd>${l??`未設定`}</dd><dt>使う表</dt><dd><b>${r.table}</b></dd><dt>${e(`q`)}</dt><dd>${r.q}</dd><dt>${e(`I`)}<sub>MCS</sub></dt><dd>${r.I_MCS}</dd></dl>
        <p class="eq">${e(`Q`)}<sub>m</sub> = ${r.Q_m}（${Ye(r.Q_m)}）、${e(`R`)} = ${String(r.R_x1024)}/1024 = ${Je(O)}</p>
        <p class="note">${u}。行 28〜31 は再送用（reserved）で、この GUI では選べない。</p>
      </div>
      <div class="viz"><div class="mcs-wrap">${p(0)}${p(16)}</div>
        <p class="viz-cap">${r.table}（反転した行が現在の ${e(`I`)}<sub>MCS</sub>。灰色は reserved）</p></div>
    </div>
  </article>

  <article class="st" id="m2" aria-labelledby="m2-h">
    ${ke(`m2`,`${e(`S`)}, ${e(`L`)}`,_?`Time domain resource allocation と frequency hopping`:`Time domain resource allocation`,_?`6.1.2.1, 6.3.1 / 38.211 6.4.1.1.3`:`6.1.2.1 / 38.211 6.4.1.1.3`,``,qe)}
    <div class="st-b">
      <div class="explain">
        <p>slot 内の PUSCH の開始 symbol ${e(`S`)} と長さ ${e(`L`)}。mapping type ${s?`A`:`B`} で取れる範囲は Table 6.1.2.1-1（通常 CP）で決まる。DMRS 位置の表（38.211 ${_===`intraSlot`?`Table 6.4.1.1.3-6`:`Table 6.4.1.1.3-3, -4`}）は ${e(`l`)}<sub>0</sub> と ${e(`l`)}<sub>d</sub> で引く。</p>
        <dl class="vals"><dt>mapping type</dt><dd>type ${s?`A`:`B`}</dd><dt>${e(`S`)} / ${e(`L`)}</dt><dd>${r.S} / ${r.L}</dd><dt>範囲（Table 6.1.2.1-1）</dt><dd>${s?`${e(`S`)} = 0、${e(`L`)} = 4〜14`:`${e(`S`)} = 0〜13、${e(`L`)} = 1〜14、${e(`S`)} + ${e(`L`)} ≤ 14`}</dd><dt>${e(`N`)}<sub>symb</sub><sup>sh</sup></dt><dd>${r.N_symb_sh}（= ${e(`L`)}）</dd></dl>
        <p class="eq">SLIV = 14(${e(`L`)} − 1) + ${e(`S`)}（${e(`L`)} − 1 ≤ 7 のとき）、14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)})（それ以外）</p>
        <p class="eq-num">${m} = <b>${r.SLIV}</b></p>
        <p class="eq">${D}</p>
        ${T}
      </div>
      <div class="viz">${Xe(r.S,r.L,i.dmrsSymbols)}
        <p class="viz-cap">DMRS symbol ${e(`l`)} = ${i.dmrsSymbols.join(`, `)}（slot の先頭からの番号）。PUSCH の ${e(`S`)}〜${e(`S`)} + ${e(`L`)} − 1 = ${r.S}〜${r.S+r.L-1}</p>
        ${E}</div>
    </div>
  </article>

  <article class="st" id="m3" aria-labelledby="m3-h">
    ${ke(`m3`,`TBS`,`Transport block size`,`6.1.4.2 → 5.1.3.2`,``,qe)}
    <div class="st-b">
      <div class="explain">
        <p>割り当てた RE 数から、PUSCH に載せられる情報ビット数 ${e(`N`)}<sub>info</sub> を求め、量子化して TBS を決める。</p>
        <p class="eq">${e(`N`)}′<sub>RE</sub> = 12·${e(`N`)}<sub>symb</sub><sup>sh</sup> − ${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> − ${e(`N`)}<sub>oh</sub><sup>PRB</sup></p>
        <p class="eq-num">= 12·${r.N_symb_sh} − ${r.N_DMRS_PRB} − ${r.N_oh_PRB} = ${r.N_RE_prime}</p>
        <p class="eq">${e(`N`)}<sub>RE</sub> = min(156, ${e(`N`)}′<sub>RE</sub>)·${e(`n`)}<sub>PRB</sub></p>
        <p class="eq-num">= min(156, ${r.N_RE_prime})·${r.n_PRB} = ${K(r.N_RE)}</p>
        <p class="eq">${e(`N`)}<sub>info</sub> = ${e(`N`)}<sub>RE</sub>·${e(`R`)}·${e(`Q`)}<sub>m</sub>·υ</p>
        <p class="eq-num">= ${K(r.N_RE)}·${Je(O)}·${r.Q_m}·${r.v} = ${Je(A,2)}</p>
        ${ee}
        <p class="eq-num"><b>${e(`TBS`)} = ${e(`A`)} = ${K(r.TBS)}</b>${r.step===4&&r.C>1?`（${e(`C`)} = ${r.C}）`:``}</p>
        <p class="note">この ${e(`A`)} が 38.212 6.2.1 の TB 長として次のステップ（UL-SCH 符号化）に渡る。${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> は PUSCH の期間内で DM-RS に使う RE 数（1 PRB あたり。データを置かない CDM group の分を含む。1 group は 1 symbol あたり type 1 で 6 RE、type 2 で 4 RE なので ${t.mimo.dmrsType2?4:6} × ${t.mimo.nCdmGroupsWithoutData} group × DM-RS symbol 数 ${t.derived.dmrsSymbols.length}${t.mimo.dmrsDuration===2?`（double-symbol は 2 symbol ずつ数える）`:``}）、${e(`N`)}<sub>oh</sub><sup>PRB</sup> は xOverhead。</p>
      </div>
      <div class="viz">
        <dl class="vals big"><dt>${e(`N`)}′<sub>RE</sub></dt><dd>${r.N_RE_prime}</dd><dt>${e(`N`)}<sub>RE</sub></dt><dd>${K(r.N_RE)}</dd><dt>${e(`N`)}<sub>info</sub></dt><dd>${Je(A,2)}</dd><dt>${e(`N`)}′<sub>info</sub></dt><dd>${K(r.N_info_prime)}</dd><dt>TBS</dt><dd><b>${K(r.TBS)}</b> ビット</dd></dl>
        <p class="viz-cap">ステップ ${r.step} を使用（${e(`N`)}<sub>info</sub> ${j?`≤`:`&gt;`} 3824）</p>
      </div>
    </div>
  </article>
`}function Qe(t){let n=t.mimo.nLayers;if(n===1)return Ae(`s10`,`x`,`Layer mapping`,`6.3.1.3`,`1 layer なのでそのまま（${e(`x`)}<sup>(0)</sup>(${e(`i`)}) = ${e(`d`)}(${e(`i`)})）`);let r=t.d.length/2,i=t.x[0].length/2,a=Array.from({length:4},(t,r)=>`<tr><td>${r}</td>${Array.from({length:n},(t,i)=>`<td><span class="lay l${i}">${e(`d`)}(${n*r+i})</span></td>`).join(``)}</tr>`).join(``);return`
  <article class="st" id="s10" aria-labelledby="s10-h">
    ${ke(`s10`,`x`,`Layer mapping`,`6.3.1.3 → Table 7.3.1.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p>1 つの codeword の変調 symbol ${e(`d`)} を、${e(`υ`)} = ${n} 本の layer に 1 個ずつ順番に配る。各 layer の symbol 数は 1/${n} になる。</p>
        <p class="eq">${e(`x`)}<sup>(${e(`j`)})</sup>(${e(`i`)}) = ${e(`d`)}(${e(`υ`)}${e(`i`)} + ${e(`j`)})、${e(`j`)} = 0, …, ${e(`υ`)} − 1</p>
        <p class="eq">${e(`M`)}<sub>symb</sub><sup>layer</sup> = ${e(`M`)}<sub>symb</sub><sup>(0)</sup> / ${e(`υ`)} = ${K(r)} / ${n} = ${K(i)}</p>
        <table class="tbl"><thead><tr><th>${e(`i`)}</th>${Array.from({length:n},(t,n)=>`<th>${e(`x`)}<sup>(${n})</sup>(${e(`i`)})</th>`).join(``)}</tr></thead><tbody>${a}</tbody></table>
        <p class="note">${e(`υ`)} は DCI 0_1 の Precoding information and number of layers（38.212 Table 7.3.1.1.2-2〜-5）が指す値。TBS の ${e(`N`)}<sub>info</sub> にも ${e(`υ`)} が掛かる（38.214 6.1.4.2）。</p>
      </div>
      <div class="viz"><div class="layers n${n}">${Array.from({length:n},(t,n)=>`<figure><figcaption>${e(`x`)}<sup>(${n})</sup></figcaption><div class="chart sq" id="c-x${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">どの layer も同じ変調の点。layer ごとに ${e(`d`)} の別の部分が入る</p></div>
    </div>
  </article>`}function $e(t,n){let r=t.mimo;if(r.nPorts===1&&r.nLayers===1)return Ae(`s12`,`z`,`Precoding`,`6.3.1.5`,r.txConfig===null?`txConfig が未設定なので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`:`1 antenna port・1 layer なので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`);let i=r.txConfig===`nonCodebook`?`nonCodebook なので ${e(`W`)} は単位行列（各 layer を SRI が選んだ SRS リソースの port でそのまま送る。38.214 6.1.1.2）`:`codebook: Table 6.3.1.5-${r.codebookTable}（${r.nPorts} port・${r.nLayers} layer${t.derived.transformPrecoding?`・transform precoding 有効`:``}）の TPMI ${r.TPMI}`,a=Array.from({length:r.nLayers},(t,n)=>`${e(`y`)}<sup>(${n})</sup>`).join(`, `),o=Array.from({length:r.nPorts},(t,n)=>`${e(`z`)}<sup>(${Ie(n)})</sup>`).join(`, `);return`
  <article class="st" id="s12" aria-labelledby="s12-h">
    ${ke(`s12`,`z`,`Precoding`,`6.3.1.5`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`υ`)} = ${r.nLayers} layer の ${a} に行列 ${e(`W`)}（${r.nPorts} 行 × ${r.nLayers} 列）を掛けて、${r.nPorts} 本の antenna port の信号にする。${i}。</p>
        <p class="eq">[${o}]<sup>T</sup> = ${e(`W`)} [${a}]<sup>T</sup></p>
        <div class="mat-wrap"><span class="eq">${e(`W`)} =</span>${Pe(r.W,r.nPorts,r.nLayers)}</div>
        <dl class="vals"><dt>antenna port 数 ρ</dt><dd>${r.nPorts}（${Array.from({length:r.nPorts},(e,t)=>Ie(t)).join(`, `)}）</dd>
          <dt>txConfig</dt><dd>${r.txConfig??`未設定`}</dd>
          ${r.txConfig===`codebook`?`<dt>TPMI</dt><dd>${r.TPMI}（${Fe[r.coherence]}）</dd><dt>codebookSubset</dt><dd>${n.pusch.codebookSubset??`未設定`}</dd>`:``}
          ${t.z.map((t,n)=>`<dt>${e(`z`)}<sup>(${Ie(n)})</sup> の平均電力</dt><dd>${Le(t).toFixed(3)}</dd>`).join(``)}</dl>
        <p class="note">コヒーレンス: 各 layer が 1 本の port だけを使う行列が non-coherent、すべての port を使う行列が full coherent、その間（port の組 {1000, 1002} / {1001, 1003}）が partial coherent。codebookSubset でどこまで使えるかが決まる（38.212 Table 7.3.1.1.2-2〜-5）。port の電力が 1/ρ のものは、全 port 合計で 1 になる。</p>
      </div>
      <div class="viz"><div class="layers n${r.nPorts}">${Array.from({length:r.nPorts},(t,n)=>`<figure><figcaption>${e(`z`)}<sup>(${Ie(n)})</sup></figcaption><div class="chart sq" id="c-z${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">port ごとの precoding 後の点（0 の行はその port から何も送らない）</p></div>
    </div>
  </article>`}function et(t){let n=t.mimo,r=t.derived,i=n.dmrsType2,a=n.dmrsDuration===2,o=e=>e.map(e=>e>0?`+1`:`−1`).join(`, `),s=n.dmrsPorts.map((e,t)=>`<tr><td>${t}</td><td>${e.port}</td><td>${e.lambda}</td><td>${e.Delta}</td><td>${o(e.w_f)}</td>${a?`<td>${o(e.w_t)}</td>`:``}</tr>`).join(``),c=n.nCdmGroupsWithoutData===1?`0 dB`:n.nCdmGroupsWithoutData===2?`−3 dB`:`−4.77 dB`,l=i?`6${e(`n`)} + ${e(`k`)}′ + Δ（configuration type 2）`:`4${e(`n`)} + 2${e(`k`)}′ + Δ（configuration type 1）`,u=i?`${e(`k`)} mod 6 ∈ {2λ, 2λ + 1}`:`${e(`k`)} mod 2 = λ`,d=[`{0}`,`{0, 1}`,`{0, 1, 2}`][n.nCdmGroupsWithoutData-1]??``,f=i?3:2;return`
    <p>DCI の Antenna ports = ${n.antennaPorts}（38.212 ${n.antennaPortsTable}）→ DM-RS port ${n.dmrsPorts.map(e=>e.port).join(`, `)}、データを置かない CDM group ${n.nCdmGroupsWithoutData} 個（λ ∈ ${d}）、${a?`double-symbol（front-load 2 symbol）`:`single-symbol`}。</p>
    <table class="tbl"><thead><tr><th>layer ${e(`j`)}</th><th>${e(`p̃`)}</th><th>CDM group λ</th><th>Δ</th><th>${e(`w`)}<sub>f</sub>(0), ${e(`w`)}<sub>f</sub>(1)</th>${a?`<th>${e(`w`)}<sub>t</sub>(0), ${e(`w`)}<sub>t</sub>(1)</th>`:``}</tr></thead><tbody>${s}</tbody></table>
    <p class="eq">${e(`ã`)}<sub>${e(`k`)},${e(`l`)}</sub><sup>(${e(`p̃`)}<sub>${e(`j`)}</sub>)</sup> = ${e(`w`)}<sub>f</sub>(${e(`k`)}′) ${e(`w`)}<sub>t</sub>(${e(`l`)}′) ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′)、${e(`k`)} = ${l}、${e(`k`)}′ = 0, 1、${e(`l`)} = ${e(`l̄`)} + ${e(`l`)}′</p>
    <p class="eq">[${e(`a`)}<sup>(${e(`p`)}<sub>0</sub>)</sup> …]<sup>T</sup> = ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> ${e(`W`)} [${e(`ã`)}<sup>(${e(`p̃`)}<sub>0</sub>)</sup> …]<sup>T</sup>、${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = 10<sup>−β<sub>DMRS</sub>/20</sup></p>
    <p class="eq-num">CDM group ${n.nCdmGroupsWithoutData} 個 → β<sub>DMRS</sub> = ${c}（38.214 Table 6.2.2-1）→ ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = ${r.beta_DMRS.toFixed(4)}</p>
    <p class="note">CDM group λ は ${u} の subcarrier（Δ = ${i?`2λ`:`λ`}）。同じ CDM group の port は ${e(`w`)}<sub>f</sub>（隣り合う 2 RE で [+1, +1] と [+1, −1]）${a?`と ${e(`w`)}<sub>t</sub>（double-symbol の 2 symbol で [+1, +1] と [+1, −1]）`:``}で分ける。dmrs-Uplink-r16 が無いので系列 ${e(`r`)} はどの port も同じ（λ̄ = 0）${a?`。double-symbol の 2 symbol 目の系列は、その symbol の番号 l で作った c<sub>init</sub> を使う`:``}。${n.nCdmGroupsWithoutData<f?`λ ≥ ${n.nCdmGroupsWithoutData} の subcarrier は DM-RS symbol でもデータに使う。`:`CDM group ${f} 個とも空けるので、DM-RS symbol にデータは置かない。`}</p>`}function tt(t,n){let r=t.ptrs,i=r.transformPrecoding,a=n.pusch.ptrs,o=`38.214 6.2.3 → 38.211 6.4.1.2`;if(!r.configured)return Ae(`ptrs`,`–`,`PT-RS`,o,`phaseTrackingRS が未設定なので送らない（左の「PT-RS」で設定できる）`);if(!r.present)return Ae(`ptrs`,`–`,`PT-RS`,o,`送らない: ${r.reason}`);let s=n.alloc.L_RBs,c=n.slot.n_RNTI,l=e=>`<sub>${e}</sub>`,u=t.derived.hops??[],d=t.derived.frequencyHopping===`intraSlot`&&u.length===2?u.map(e=>t.derived.dmrsSymbols.find(t=>t>=e.lStart&&t<e.lStart+e.nSymbols)):null,f=`<p class="eq">symbol（PUSCH の先頭を 0 とする）: ${e(`i`)} = 0, ${e(`l`)}${l(`ref`)} = 0 から始め、区間 max(${e(`l`)}${l(`ref`)} + (${e(`i`)} − 1)${e(`L`)}${l(`PT-RS`)} + 1, ${e(`l`)}${l(`ref`)}) … ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} に DM-RS があれば ${e(`l`)}${l(`ref`)} をその DM-RS にして ${e(`i`)} = 1 からやり直し、無ければ ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} を PT-RS の symbol にする</p>
        <p class="eq-num">${e(`L`)}${l(`PT-RS`)} = ${r.L} → ${e(`l`)} = ${r.symbols.join(`, `)}（slot の先頭から）</p>`,p,m,h;if(i){let n=a?.sampleDensity??[];p=`
        <p>DFT-s-OFDM では PT-RS を DFT の前（${e(`x̃`)}）にサンプルのかたまり（group）として入れる。帯域で group 数とサンプル数が決まる（Table 6.2.3.2-1）。</p>
        <dl class="vals"><dt>sampleDensity</dt><dd>${e(`N`)}${l(`RB0`)}〜${e(`N`)}${l(`RB4`)} = ${n.join(`, `)}</dd>
          <dt>${e(`N`)}${l(`RB`)} = ${s}</dt><dd>→ ${e(`N`)}${l(`group`)}<sup>PT-RS</sup> = ${r.N_group}、${e(`N`)}${l(`samp`)}<sup>group</sup> = ${r.N_samp}</dd>
          <dt>${e(`L`)}${l(`PT-RS`)}</dt><dd>${a?.timeDensityTransformPrecoding===`d2`?`d2 → 2`:`省略（d1）→ 1`}</dd>
          <dt>${e(`β`)}′</dt><dd>${r.beta.toFixed(4)}（Table 6.2.3.2-2: ${Ye(t.derived.Q_m)} の外側の点 / π/2-BPSK の点）</dd></dl>`,m=`
        <p class="eq">${e(`r`)}${l(e(`m`))}(${e(`m`)}′) = ${e(`w`)}(${e(`k`)}′) ${e(`e`)}<sup>${e(`j`)}π/2 (${e(`m`)} mod 2)</sup>/√2 [(1 − 2${e(`c`)}(${e(`m`)}′)) + ${e(`j`)}(1 − 2${e(`c`)}(${e(`m`)}′))]、${e(`m`)}′ = ${e(`N`)}${l(`samp`)}${e(`s`)}′ + ${e(`k`)}′</p>
        <p class="eq">${e(`c`)}${l(`init`)} = (2<sup>17</sup>(14${e(`n`)}${l(`s,f`)} + ${e(`l`)} + 1)(2${e(`N`)}${l(`ID`)} + 1) + 2${e(`N`)}${l(`ID`)}) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}${l(`ID`)} = nPUSCH-Identity = ${r.N_ID}、${e(`l`)} = ${r.symbols[0]}（PT-RS を含む最初の symbol）→ ${e(`c`)}${l(`init`)} = ${K(r.c_init)}<br>${e(`w`)} の行 = ${e(`n`)}${l(`RNTI`)} mod ${r.N_samp} = ${c%r.N_samp}（Table 6.4.1.2.1.2-1）<br>${e(`m`)} = ${r.m.slice(0,12).join(`, `)}${r.m.length>12?`, …`:``}（Table 6.4.1.2.2.2-1、${e(`M`)}${l(`sc`)} = ${t.derived.M_sc}）</p>
        ${f}
        <p class="eq">PT-RS のある symbol では ${e(`x̃`)}${l(e(`l`))}(${e(`m`)}) = ${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)、残りの ${e(`M`)}${l(`sc`)} − ${r.N_samp*r.N_group} 個にデータ（38.211 6.3.1.4）</p>`,h=it(t.derived.M_sc,r.m,`DFT 前の位置 m`)}else{let i=a?.timeDensity,o=a?.frequencyDensity,u=r.I_MCS,g=i?`ptrs-MCS = ${i.join(`, `)}, ${r.ptrsMcs4}（ptrs-MCS4）、${e(`I`)}${l(`MCS`)} = ${u} → ${r.L}`:`timeDensity が省略 → 1`,_=o?`${e(`N`)}${l(`RB0`)}, ${e(`N`)}${l(`RB1`)} = ${o.join(`, `)}、${e(`N`)}${l(`RB`)} = ${s} → ${r.K}`:`frequencyDensity が省略 → 2`,v=n.pusch.txConfig===`nonCodebook`,y=r.maxNrofPorts===2,b=e=>t.mimo.dmrsPorts[e]?.port??`?`,x=t=>t.length?t.map(t=>`layer ${t}（${e(`p̃`)} = ${b(t)}）`).join(`, `):`なし`,S=e=>r.ports.find(t=>t.port===e)?.sharingLayers??[],C=y?`<dt>PT-RS port（maxNrofPorts = n2）</dt><dd>${v?`SRI が指す SRS リソースの ptrs-PortIndex で分ける。`:`PUSCH antenna port 1000, 1002 に乗る layer が port 0、1001, 1003 に乗る layer が port 1 を共有する（TPMI ${n.alloc.TPMI??0}）。`}
          port 0: ${x(S(0))}／port 1: ${x(S(1))} → 実際に送るのは ${r.ports.length} port（${e(`Q`)}${l(`p`)}）</dd>`:``,w=y?`PTRS-DMRS association = ${r.association>>1&1}${r.association&1}（Table 7.3.1.1.2-26: MSB が port 0、LSB が port 1 を共有する DM-RS port の何番目か）`:`PTRS-DMRS association = ${r.association}（Table 7.3.1.1.2-25）`,T=r.ports.map(t=>`PT-RS port ${t.port}: ${y?`${t.associationValue+1} 番目 → `:``}layer ${t.layer} の DM-RS port ${e(`p̃`)} = ${t.dmrsPort} → ${e(`k`)}${l(`ref`)}<sup>RE</sup> = ${t.k_ref_RE}、${e(`k`)} = ${t.subcarriers.slice(0,5).join(`, `)}${t.subcarriers.length>5?`, …`:``}（${t.subcarriers.length} 個 / symbol）`).join(`<br>`),E=r.ports.map(e=>e.layer).join(` と `),D=s%r.K===0?`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = 0 なので ${e(`n`)}${l(`RNTI`)} mod ${e(`K`)} = ${c} mod ${r.K}`:`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = ${s%r.K} ≠ 0 なので ${e(`n`)}${l(`RNTI`)} mod ${s%r.K}`;p=`
        <p>CP-OFDM では、MCS が高いほど時間方向に密に（Table 6.2.3.1-1）、帯域が広いほど周波数方向に疎に（Table 6.2.3.1-2）置く。</p>
        <dl class="vals"><dt>時間密度 ${e(`L`)}${l(`PT-RS`)}</dt><dd>${g}</dd><dt>周波数密度 ${e(`K`)}${l(`PT-RS`)}</dt><dd>${_}</dd>
          ${C}
          <dt>電力</dt><dd>ptrs-Power = ${v?`00（nonCodebook は 00 とみなす）`:a?.ptrs_Power??`p00`}、${e(`υ`)} = ${t.mimo.nLayers}、${v?`non-codebook`:Fe[t.mimo.coherence]}、${e(`Q`)}${l(`p`)} = ${r.ports.length} → α = ${r.alpha_dB} dB（Table 6.2.3.1-3）→ ${e(`β`)}${l(`PTRS`)} = 10<sup>α/20</sup> = ${r.beta.toFixed(4)}</dd></dl>`,m=`
        <p class="eq">${e(`k`)} = ${e(`k`)}${l(`ref`)}<sup>RE</sup> + (${e(`i`)}${e(`K`)}${l(`PT-RS`)} + ${e(`k`)}${l(`ref`)}<sup>RB</sup>)·12（割当の先頭 subcarrier を 0 とする）</p>
        <p class="eq-num">${w}、offset${[`00`,`01`,`10`,`11`][r.resourceElementOffset]}（${e(`k`)}${l(`ref`)}<sup>RE</sup> は Table 6.4.1.2.2.1-1）<br>${D} = ${r.k_ref_RB}<br>${T}</p>
        ${f}
        <p class="eq">系列: ${d?`hop ごとの最初の DM-RS symbol（1st hop: ${e(`l`)} = ${d[0]}、2nd hop: ${e(`l`)} = ${d[1]}。38.211 6.4.1.2.1.1）`:`最初の DM-RS symbol ${e(`l`)} = ${r.dmrsSymbol}`} の DM-RS 系列 ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′) を、PT-RS の subcarrier ${e(`k`)} = ${t.mimo.dmrsType2?6:4}${e(`n`)} + ${t.mimo.dmrsType2?``:`2`}${e(`k`)}′ + Δ（Δ はその port の DM-RS port の値）で取る（${e(`w`)}<sub>f</sub> は掛けない）。${r.ports.length>1?`port 0 の ${e(`k`)} は layer ${r.ports[0].layer}（${e(`j`)}′）、port 1 の ${e(`k`)} は layer ${r.ports[1].layer}（${e(`j`)}″）にだけ入れ`:`layer ${E} にだけ入れ`}て ${e(`β`)}${l(`PTRS`)} ${e(`W`)} を掛ける</p>`,h=it(s*12,r.subcarriers,`subcarrier（割当内）`)}return`
  <article class="st" id="ptrs" aria-labelledby="ptrs-h">
    ${ke(`ptrs`,`PT-RS`,`PT-RS（Phase-tracking reference signal）`,i?`6.4.1.2.1.2, 6.4.1.2.2.2`:`6.4.1.2.1.1, 6.4.1.2.2.1`)}
    <div class="st-b">
      <div class="explain">
        <p>位相雑音（局部発振器のゆらぎ）で symbol ごとに回る位相を受信側が追うための reference signal。DM-RS だけでは時間方向に足りない分を、データの間に疎に置く。</p>
        <h4 class="sub">38.214 6.2.3: 送るか・どの密度か</h4>
        ${p}
        <h4 class="sub">38.211 6.4.1.2: どこに・何を置くか</h4>
        ${m}
      </div>
      <div class="viz">
        ${Xe(n.alloc.S,n.alloc.L,t.derived.dmrsSymbols,r.symbols)}
        ${h}
        <div class="chart sq" id="c-pt"></div>
        <p class="viz-cap">${i?`${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)（1 symbol 分 ${r.m.length} 点）。π/2 ずつ回る点と ${e(`w`)} の符号`:`${e(`r`)}(${e(`m`)})（1 symbol 分 ${r.subcarriers.length} 点、${e(`β`)} を掛ける前）`}</p>
      </div>
    </div>
  </article>`}function nt(t,n){let r=n.ofdm?.carrierMu0;return t.mu0===null||!r||r.subcarrierSpacing===null?`<p class="eq-num">μ<sub>0</sub> = μ = ${t.mu}（scs-SpecificCarrierList に大きい SCS の carrier が無い）なので ${e(`k`)}<sub>0</sub> = 0。${e(`N`)}<sub>grid</sub><sup>start</sup> = ${t.N_grid_start} でも baseband の中心は grid の中心のまま</p>`:`<p class="eq-num">= (${t.N_grid_start} + ${t.N_grid_size}/2)·12 − (${r.offsetToCarrier} + ${r.carrierBandwidth}/2)·12·2<sup>${t.mu0-t.mu}</sup> = ${t.k0}</p>
    <p>μ<sub>0</sub> = ${t.mu0}（${r.subcarrierSpacing} kHz）の carrier の中心が baseband の 0 Hz になる。PUSCH の grid は ${e(`k`)}<sub>0</sub> = ${t.k0} subcarrier（${(t.k0*15*2**t.mu/1e3).toFixed(3)} MHz）ずれた位置に乗る。</p>`}function rt(t,n){if(t.f0_kHz===null||!t.upconversionPhase)return`<p class="note">upconversion（5.4）の周波数 ${e(`f`)}<sub>0</sub> が未設定なので位相補償はかけない（${e(`f`)}<sub>0</sub> = 0 と同じ）。設定パネルの「OFDM の ${e(`k`)}<sub>0</sub> と upconversion」で入れられる。</p>`;let r=e=>(e*180/Math.PI).toFixed(1),i=t.upconversionPhase,a=(t,n)=>`<tr><th>${e(`l`)}</th>${i.slice(t,n).map((e,n)=>`<td>${t+n}</td>`).join(``)}</tr><tr><th>φ<sub>${e(`l`)}</sub> [°]</th>${i.slice(t,n).map(e=>`<td>${r(e)}</td>`).join(``)}</tr>`;return`<p>5.4 の upconversion は ${e(`e`)}<sup>${e(`j`)}2π${e(`f`)}<sub>0</sub>(${e(`t`)} − ${e(`t`)}<sub>start,${e(`l`)}</sub> − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)</sup> を掛ける。symbol ごとに carrier の位相を CP の後で 0 にそろえる形なので、連続した carrier ${e(`e`)}<sup>${e(`j`)}2π${e(`f`)}<sub>0</sub>${e(`t`)}</sup> で見た baseband には、symbol ごとの一定の位相 φ<sub>${e(`l`)}</sub> が乗る（波形はこれを掛けた後のもの）。</p>
    <p class="eq">φ<sub>${e(`l`)}</sub> = −2π${e(`f`)}<sub>0</sub>(${e(`t`)}<sub>start,${e(`l`)}</sub> + ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)、${e(`t`)} = 0 は subframe の先頭</p>
    <p class="eq-num">${e(`f`)}<sub>0</sub> = ${K(t.f0_kHz)} kHz、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${n.slot.n_sf}（subframe 内の slot ${n.slot.n_sf%2**t.mu}）</p>
    <table class="tbl">${a(0,7)}${a(7,14)}</table>`}function it(e,t,n){return`<div class="pos-strip" role="img" aria-label="${n}">${t.map(t=>`<i style="left:${(100*t/e).toFixed(3)}%;width:${Math.max(100/e,.25).toFixed(3)}%" title="${t}"></i>`).join(``)}</div>
  <div class="buf-ax"><span>0</span><span>${n}</span><span>${e-1}</span></div>`}function at({r:t,cfg:n},r){let i=t.derived,a=i.transformPrecoding,o=N(i.Q_m),s=je[o],c=t.d.length/2,{data:l,dmrs:u,ptrs:d,rsv:f}=Me(t.grid.kind),p=a?t.y[0].length/2/i.M_sc:0,m=t.ptrs,h=t.mimo.nPorts,g=t.mimo.nLayers,_=t.grid.layerKinds.some(e=>e.includes(5)),v=`拡大: ${e(`k`)} = ${r.win[0]}〜${r.win[0]+r.win[1]-1}（RB ${Math.floor(r.win[0]/12)}〜${Math.floor((r.win[0]+r.win[1]-1)/12)}）`,y=h>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="antenna port">${Array.from({length:h},(e,t)=>`<button type="button" role="radio" aria-checked="${r.port===t}" data-v="${t}">${Ie(t)}</button>`).join(``)}</div>`:``,b=n.pusch.dataScramblingIdentityPUSCH===null?`physCellId（${e(`N`)}<sub>ID</sub><sup>cell</sup>）`:`dataScramblingIdentityPUSCH`,x=n.slot.n_sf,S=ze(t.cpLengths),C=Re(t.ccdf[Math.min(r.port,t.ccdf.length-1)],.001),w=Oe(i.M_sc),T=i.dmrs.map(e=>a?`<tr><td>${e.l}</td><td>${e.n_ID_RS}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td><td>${e.M_ZC}</td></tr>`:`<tr><td>${e.l}</td><td>${e.N_ID}</td><td>${Te(e.c_init)}</td><td>${K(e.c_init)}</td></tr>`).join(``),E=t.mimo.dmrsType2?4:6,D=i.hops?.find(e=>i.dmrsSymbols[0]>=e.lStart&&i.dmrsSymbols[0]<e.lStart+e.nSymbols)??i.hops?.[0],O=i.N_grid_start+(D?.RB_start??n.alloc.RB_start),k=a?0:E*O,A=Array.from({length:Math.min(4,t.r.length/2)},(n,r)=>`${e(`r`)}(${k+r}) = ${pe(t.r[2*r],t.r[2*r+1])}`).join(`<br>`),j=`${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)}`,M=t.mimo.dmrsDuration===2?`（double-symbol DM-RS の ${e(`l`)} は 1 symbol 目の番号）`:``,ee=a?i.groupHopping?`<p>group hopping が有効（groupHoppingEnabledTransformPrecoding${n.pusch.sequenceGroupHopping===`disabled`?``:`、sequenceGroupHopping は省略`}）。DMRS symbol ごとに sequence group ${e(`u`)} が変わる。${e(`c`)}(${e(`i`)}) は radio frame の先頭で初期化するので、slot 番号も効く${M}。</p>
       <p class="eq">${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup> ${e(`c`)}(8(${j}) + ${e(`m`)})) mod 30, &nbsp;${e(`v`)} = 0</p>
       <p class="eq-num">${e(`c`)}<sub>init</sub> = ⌊${e(`n`)}<sub>ID</sub><sup>RS</sup>/30⌋ = ⌊${i.n_ID_RS}/30⌋ = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:i.sequenceHopping?`<p>系列 hopping が有効（sequenceHopping = enabled）。${e(`u`)} は固定で、${e(`M`)}<sub>ZC</sub> ≥ 6${e(`N`)}<sub>sc</sub><sup>RB</sup> = 72 のとき DMRS symbol ごとに系列番号 ${e(`v`)} が 0 か 1 に変わる${i.M_ZC>=72?``:`（いまは ${e(`M`)}<sub>ZC</sub> = ${i.M_ZC} &lt; 72 なので ${e(`v`)} = 0）`}${M}。</p>
         <p class="eq">${e(`f`)}<sub>gh</sub> = 0, &nbsp;${e(`v`)} = ${e(`c`)}(${j})（${e(`M`)}<sub>ZC</sub> ≥ 72）、それ以外は 0</p>
         <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>RS</sup> = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:`<p class="eq-num">hopping なし: ${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0 → ${e(`u`)} = ${i.n_ID_RS} mod 30 = ${i.u}${n.cell.groupHoppingEnabledTransformPrecoding===`enabled`?`（セルの group hopping は sequenceGroupHopping = disabled で止めている）`:``}</p>`:``,P=a?`<p>Transform precoding 有効時は low-PAPR 系列 type 1（5.2.2）を使う。長さ ${e(`M`)}<sub>ZC</sub> = ${e(`M`)}<sub>sc</sub>/2 で、振幅は全要素 1。${i.M_ZC>=36?`${e(`M`)}<sub>ZC</sub> ≥ 36 なので Zadoff–Chu 系列を巡回拡張する（5.2.2.1）。`:`${e(`M`)}<sub>ZC</sub> &lt; 36 なので表で与えられる系列を使う（5.2.2.2）。`}</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)}), α = 0, δ = 1</p>
       <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub> + ${e(`n`)}<sub>ID</sub><sup>RS</sup>) mod 30</p>
       ${ee}`:`<p>Transform precoding 無効時は、擬似ランダム系列 ${e(`c`)}(${e(`i`)})（5.2.1）から QPSK 状の点を作る。DMRS symbol ${e(`l`)} ごとに ${e(`c`)}<sub>init</sub> が変わる。</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)})) + ${e(`j`)} ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)}+1))</p>
       <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub> + 1) + 2${e(`N`)}<sub>ID</sub> + ${e(`n`)}<sub>SCID</sub>) mod 2<sup>31</sup></p>
       <p class="eq-num">${e(`N`)}<sub>symb</sub><sup>slot</sup> = 14, ${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}, ${e(`n`)}<sub>SCID</sub> = ${n.alloc.n_SCID}, ${e(`N`)}<sub>ID</sub> = ${i.N_ID}</p>
       <p>系列の添字 ${e(`m`)} = 2${e(`n`)} + ${e(`k`)}′ は CRB 0（point A）から数える（6.4.1.1.3: ${e(`k`)} の基準点は CRB 0 の subcarrier 0）。割当の先頭は CRB ${e(`N`)}<sub>grid</sub><sup>start</sup> + ${e(`RB`)}<sub>start</sub> = ${i.N_grid_start} + ${O-i.N_grid_start} = ${O} なので、1 RB あたり ${E} 個の ${e(`r`)} のうち ${e(`r`)}(${E}·${O} = ${k}) から使う。同じ RB でも ${e(`N`)}<sub>grid</sub><sup>start</sup>（offsetToCarrier）が変わると系列の値が変わる。</p>`;return`
  ${Ze(t,n)}

  ${Ke(t,n)}

  <article class="st" id="s8" aria-labelledby="s8-h">
    ${ke(`s8`,`b̃`,`Scrambling`,`6.3.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p>38.212 の符号化後のビット ${e(`b`)}（= ${e(`g`)}）に擬似ランダム系列 ${e(`c`)}(${e(`i`)}) を XOR して、他の UE やセルからの干渉を白色化する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub> · 2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.slot.n_RNTI} · 2<sup>15</sup> + ${i.n_ID} = ${K(i.c_init)}（${Te(i.c_init)}）</p>
        <dl class="vals"><dt>${e(`n`)}<sub>RNTI</sub></dt><dd>${Te(n.slot.n_RNTI)}</dd><dt>${e(`n`)}<sub>ID</sub></dt><dd>${i.n_ID}（${b}）</dd><dt>系列の長さ</dt><dd>${e(`G`)} = ${K(i.G)}</dd></dl>
        <p class="note">${e(`b`)} は 38.212 の出力 ${e(`g`)}（UL-SCH 符号化、前のステップ）。単一 codeword（${e(`q`)} = 0）、UCI プレースホルダ ${e(`x`)} なし。</p>
      </div>
      <div class="viz">
        <div class="bits">${Be(`b`,t.b)}${Be(`c`,t.c)}${Be(`b̃`,t.bTilde)}</div>
        <div class="viz-foot"><span>${e(`i`)} = 0〜31 を表示（全 ${e(`G`)} = ${K(i.G)} ビット）</span><button type="button" class="ghost" data-dl="bits">ビット列を保存</button></div>
      </div>
    </div>
  </article>

  <article class="st" id="s9" aria-labelledby="s9-h">
    ${ke(`s9`,`d̃`,`Modulation`,`6.3.1.2 → ${s.cl}`)}
    <div class="st-b">
      <div class="explain">
        <p>${i.Q_m} ビットずつ ${Ee[o]??o} の点に写す（Rel-19 では出力を ${e(`d̃`)} と書く）。平均電力が 1 になるよう係数で割る。</p>
        <p class="eq">${s.eq}</p>
        <dl class="vals"><dt>${e(`Q`)}<sub>m</sub></dt><dd>${i.Q_m}</dd><dt>symbol 数</dt><dd>${K(c)} = ${e(`G`)} / ${i.Q_m}</dd><dt>平均電力</dt><dd>${Le(t.d).toFixed(3)}</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div><p class="viz-cap">${o===`pi/2-BPSK`?`π/2-BPSK は `+e(`i`)+` ごとに点が 90° 回る。点にカーソルを合わせると `+e(`d̃`)+`(`+e(`i`)+`) が出る`:`点にカーソルを合わせると、対応するビットが出る（この slot に現れた点）`}</p></div>
    </div>
  </article>

  ${Ae(`s9a`,`d`,`Inter-slot cover code`,`6.3.1.2a`,`${e(`w`)}<sub>${e(`i`)}</sub> = 1 なので ${e(`d`)} = ${e(`d̃`)}（OCC 付き repetition は扱わない）`)}

  ${Qe(t)}

  <article class="st${a?``:` skipped`}" id="s11" aria-labelledby="s11-h">
    ${ke(`s11`,`y`,`Transform precoding`,`6.3.1.4`,a?``:`スキップ`)}
    <div class="st-b">
      <div class="explain">
        ${a?`<p>OFDM symbol ごとに ${e(`M`)}<sub>sc</sub> 点の DFT をかける。点はガウス状に広がるが、時間波形の PAPR は下がる。</p>
        <p class="eq">${e(`y`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`k`)}) = ¹⁄√${e(`M`)}<sub>sc</sub> Σ<sub>${e(`i`)}=0</sub><sup>${e(`M`)}<sub>sc</sub>−1</sup> ${e(`x`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`i`)}) ${e(`e`)}<sup>−j2π${e(`ik`)}/${e(`M`)}<sub>sc</sub></sup></p>
        <dl class="vals"><dt>${e(`M`)}<sub>sc</sub></dt><dd>${i.M_sc}${w?` = ${w}`:``}</dd><dt>DFT の回数</dt><dd>${p} symbol 分</dd><dt>平均電力</dt><dd>${Le(t.y[0]).toFixed(3)}</dd></dl>
        ${m.present?`<p>PT-RS があるので、PT-RS の symbol（${e(`l`)} = ${m.symbols.join(`, `)}）では DFT の前の ${e(`x̃`)}<sub>${e(`l`)}</sub> の ${m.m.length} か所（${e(`m`)}）に PT-RS を入れ、データは残りの ${i.M_sc-m.m.length} 個になる（ε<sub>${e(`l`)}</sub> = 1）。下の「PT-RS」参照。</p>`:``}`:`<p>Transform precoding は無効（CP-OFDM）なので、DFT はかけない。${e(`y`)} = ${e(`x`)} = ${e(`d`)} がそのまま次へ進む。</p>
        <p class="eq">${e(`y`)}(${e(`i`)}) = ${e(`x`)}(${e(`i`)})</p>
        <p>上の「Transform precoding」スイッチを入れると DFT-s-OFDM になり、点がガウス状に広がる代わりに PAPR が下がる。</p>`}
        <p class="note">${e(`M`)}<sub>sc</sub> = ${e(`L`)}<sub>RBs</sub> · 12 = ${i.M_sc}。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-y"></div><p class="viz-cap">${a?`DFT 後の ${e(`y`)}。変調の点 ${e(`d̃`)} と比べる`:`スキップ中: ${e(`y`)} は ${e(`d̃`)} と同じ点`}</p></div>
    </div>
  </article>

  ${$e(t,n)}

  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${ke(`dmrs`,`r`,`DMRS sequence`,a?`6.4.1.1.1.2 → 5.2.2`:`6.4.1.1.1.1 → 5.2.1`)}
    <div class="st-b">
      <div class="explain">
        ${P}
        <table class="tbl"><thead><tr>${a?`<th>${e(`l`)}</th><th>${e(`n`)}<sub>ID</sub><sup>RS</sup></th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th><th>${e(`M`)}<sub>ZC</sub></th>`:`<th>${e(`l`)}</th><th>${e(`N`)}<sub>ID</sub></th><th>${e(`c`)}<sub>init</sub></th><th>10 進</th>`}</tr></thead><tbody>${T}</tbody></table>
        <p class="eq-num">${A}<br>…（${a?``:`割当に当たる ${e(`m`)} だけ、`}全 ${K(t.r.length/2)} 点、DMRS symbol ${i.dmrsSymbols.length} 個分を連結）</p>
        ${et(t)}
        <p class="note">DMRS configuration type ${t.mimo.dmrsType2?2:1}・${t.mimo.dmrsDuration===2?`double`:`single`}-symbol（mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}、DM-RS 位置は Table 6.4.1.1.3-${t.mimo.dmrsDuration===2?4:3}）。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">${a?`単位円上に並ぶ（振幅 1）`:`QPSK 状の 4 点（振幅 1/√2 の各成分）`}</p></div>
    </div>
  </article>

  ${tt(t,n)}

  <article class="st" id="s13" aria-labelledby="s13-h">
    ${ke(`s13`,`a<sub>k,l</sub>`,`Mapping to resource elements`,`6.3.1.6, 6.4.1.1.3`)}
    <div class="st-b wide">
      <div class="explain">
        <p>割り当てた RB の中で、DMRS・データを置かない CDM group・PT-RS 以外の RE に周波数 → 時間の順で ${e(`z`)} を詰める。</p>
        ${g>1?`<p>precoding 後の antenna port（${Array.from({length:h},(e,t)=>Ie(t)).join(`, `)}）はどれも同じ RE を使うので、右の図は precoding 前の layer（DM-RS port ${e(`p̃`)}<sub>${e(`j`)}</sub>）ごとに描く。データ RE は全 layer 共通で、違いは DM-RS の CDM group ${e(`λ`)} と OCC ${e(`w`)}<sub>f</sub>(${e(`k`)}′)${t.mimo.dmrsDuration===2?`${e(`w`)}<sub>t</sub>(${e(`l`)}′)`:``}（マスの ± の符号）${d?`、PT-RS を入れる layer`:``}。同じ CDM group の layer は同じ RE を OCC の符号だけで分ける。</p>`:``}
        <dl class="vals"><dt>データ RE</dt><dd>${K(l)}${t.mimo.nLayers>1?`（× ${t.mimo.nLayers} layer）`:``}</dd><dt>DMRS RE</dt><dd>${K(u)}</dd>${f?`<dt>データなし CDM group</dt><dd>${K(f)}</dd>`:``}${d?`<dt>PT-RS RE</dt><dd>${K(d)}</dd>`:``}<dt>${e(`β`)}<sub>DMRS</sub></dt><dd>${i.beta_DMRS.toFixed(3)}</dd><dt>${e(`β`)}<sub>PUSCH</sub></dt><dd>${i.beta_PUSCH.toFixed(3)}</dd><dt>grid</dt><dd>${t.grid.nSymb} symbol × ${t.grid.nSc} subcarrier（${i.N_grid_size} RB）</dd></dl>
        <div class="legend">
          <span><i style="background:var(--series-1)"></i>データ</span>
          <span><i style="background:var(--series-2)"></i>DMRS</span>
          ${d?`<span><i style="background:var(--series-4)"></i>PT-RS</span>`:``}
          ${f?`<span><i style="background:var(--cdm-rsv)"></i>データなし（CDM group）</span>`:``}
          ${_?`<span><i class="hatch-dmrs"></i>他の CDM group の DMRS（この layer は 0）</span>`:``}
          ${g>1&&d?`<span><i class="hatch-ptrs"></i>他の layer の PT-RS（この layer は 0）</span>`:``}
          <span><i style="background:var(--empty)"></i>空き</span>
        </div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${r.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
        <p class="note">grid の ${e(`k`)} = 0 は CRB ${e(`N`)}<sub>grid</sub><sup>start</sup> = ${i.N_grid_start} の subcarrier 0（PRB ${e(`n`)} = CRB ${i.N_grid_start} + ${e(`n`)}。BWP は carrier 全体）。${a?``:`DM-RS と PT-RS の ${e(`k`)}（6.4.1.1.3, 6.4.1.2.2.1）は CRB 0 から数えるが、${e(`N`)}<sub>grid</sub><sup>start</sup>·12 は 4 と 6 の倍数なので置く位置は変わらず、系列 ${e(`r`)} の添字だけがずれる。`}PUSCH mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}（${e(`S`)} = ${n.alloc.S}, ${e(`L`)} = ${n.alloc.L}）、${i.frequencyHopping===`intraSlot`&&i.hops?.length===2?`intra-slot frequency hopping（${e(`l`)} = ${i.hops[1].lStart} から RB ${i.hops[1].RB_start}〜。データ・DM-RS・PT-RS の ${e(`k`)} はその hop の RB から数え、PT-RS の ${e(`r`)}(${e(`m`)}) はその hop の最初の DM-RS symbol のもの）`:i.frequencyHopping===`interSlot`?`inter-slot frequency hopping（この slot は RB ${i.hops?.[0]?.RB_start??n.alloc.RB_start}〜）`:`frequency hopping なし`}。PUSCH 以外の symbol は空き。</p>
      </div>
      ${g>1?`<div class="viz">
        <figure><figcaption>slot 全体（${e(`l`)} = 0〜${t.grid.nSymb-1} × 全 ${i.N_grid_size} RB、全 layer 合わせた種別）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <p class="re-cap" id="gd-cap">${v}</p>
        <div class="layers re-layers n${g}">${t.mimo.dmrsPorts.map((n,r)=>`<figure><figcaption>layer ${r}（${e(`p̃`)} = ${n.port}、CDM group ${e(`λ`)} = ${n.lambda}、${e(`w`)}<sub>f</sub> = ${n.w_f.map(e=>e>0?`+`:`−`).join(``)}${t.mimo.dmrsDuration===2?`、${e(`w`)}<sub>t</sub> = ${n.w_t.map(e=>e>0?`+`:`−`).join(``)}`:``}${d&&!m.transformPrecoding&&m.ports.some(e=>e.layer===r)?`、PT-RS port ${m.ports.filter(e=>e.layer===r).map(e=>e.port).join(`, `)}`:``}）</figcaption><div class="chart" id="c-gd${r}"></div></figure>`).join(``)}</div>
      </div>`:`<div class="viz grid2">
        <figure><figcaption>slot 全体（${e(`l`)} = 0〜${t.grid.nSymb-1} × 全 ${i.N_grid_size} RB）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <figure><figcaption id="gd-cap">${v}</figcaption><div class="chart" id="c-gd0"></div></figure>
      </div>`}
    </div>
  </article>

  ${Ae(`s14`,`–`,`Mapping from VRB to PRB`,`6.3.1.7`,`uplink は non-interleaved なので VRB = PRB`)}

  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${ke(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>symbol ごとに IFFT して CP を付ける。CP 長は subframe 内の ${e(`l`)} = 0 と 7·2<sup>μ</sup> だけ 16κ 長い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)} + ${e(`k`)}<sub>0</sub> − ${e(`N`)}<sub>grid</sub><sup>size</sup>${e(`N`)}<sub>sc</sub><sup>RB</sup>/2)Δ${e(`f`)}(${e(`t`)} − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub> − ${e(`t`)}<sub>start,${e(`l`)}</sub>)</sup></p>
        <p class="eq">${e(`k`)}<sub>0</sub> = (${e(`N`)}<sub>grid</sub><sup>start,μ</sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ</sup>/2)${e(`N`)}<sub>sc</sub><sup>RB</sup> − (${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>/2)${e(`N`)}<sub>sc</sub><sup>RB</sup>2<sup>μ<sub>0</sub>−μ</sup></p>
        ${nt(i,n)}
        ${rt(i,n)}
        ${y?`<p>antenna port ごとに波形がある。${y}</p>`:``}
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${S.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${K(t.waveforms[0].length/2)} サンプル</dd><dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${C===null?`—`:C.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${t.ccdf[Math.min(r.port,t.ccdf.length-1)].maxPaprDb.toFixed(1)} dB</dd></dl>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示する symbol">
          <option value="-1"${r.sym===-1?` selected`:``}>slot 全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（割当帯域の平均 = 0 dB${h>1?`、port ${Ie(r.port)}`:``}${i.k0?`。grid の中心は ${e(`k`)}<sub>0</sub>Δ${e(`f`)} = ${(i.k0*15*2**i.mu/1e3).toFixed(2)} MHz`:``}）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF${h>1?`（全 port）`:``}</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function ot(e,t){if(t===`pi/2-BPSK`)return;let n=e.derived.Q_m,r=Math.min(e.d.length/2,2e4),i=new Map;for(let t=0;t<r;t++){let r=Array.from(e.bTilde.subarray(n*t,n*t+n)).join(``),a=e.d[2*t],o=e.d[2*t+1],s=i.get(r);if(!s)i.set(r,{re:a,im:o,bits:r});else if(Math.abs(s.re-a)>1e-4||Math.abs(s.im-o)>1e-4)return}return[...i.values()]}var st=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function ct(e,{r:t,cfg:n},r){let i=t=>e.querySelector(`#${t}`),a=t.derived.transformPrecoding,o=t.mcs;i(`t-m1`).innerHTML=`<span class="th-t"><b>${N(o.Q_m)}</b><br><small>R ${Number((o.R_x1024/1024).toFixed(3))}</small></span>`,i(`t-m2`).innerHTML=`<span class="th-t">${Xe(o.S,o.L,t.derived.dmrsSymbols).split(`<div class="legend`)[0]}</span>`,i(`t-m3`).innerHTML=`<span class="th-t"><b>${K(o.TBS)}</b><br><small>bit</small></span>`,G(i(`t-in`),t.ulsch.a),G(i(`t-u1`),t.ulsch.b),G(i(`t-u3`),t.ulsch.c),G(i(`t-u4`),t.ulsch.d),G(i(`t-u5`),t.ulsch.f),G(i(`t-u6`),t.ulsch.g),G(i(`t-s8`),t.bTilde),U(i(`t-s9`),t.d,{color:st(`--series-1`),mini:!0}),U(i(`t-s10`),t.x[0],{color:st(`--series-1`),mini:!0}),U(i(`t-s11`),t.y[0],{color:st(`--series-1`),mini:!0,range:a?2.4:1.6}),U(i(`t-s12`),t.z[0],{color:st(`--series-1`),mini:!0,range:a?2.4:1.6}),t.ptrs.present?U(i(`t-ptrs`),t.ptrs.sequence,{color:st(`--series-4`),mini:!0}):i(`t-ptrs`).innerHTML=`<span class="th-t"><small>${t.ptrs.configured?`なし`:`未設定`}</small></span>`,U(i(`t-dmrs`),t.r,{color:st(`--series-2`),mini:!0}),Ce(i(`t-s13`),lt(t,0),`kind`,r.win,()=>{},!0),ge(i(`t-ofdm`),t.waveforms[0])}var lt=(e,t)=>({grid:e.grid.ports[Math.min(t,e.grid.ports.length-1)],kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb});function ut(e,t,n,r){let{r:i,cfg:a}=t,o=t=>e.querySelector(`#${t}`),s=i.derived.transformPrecoding;U(o(`c-d`),i.d,{color:st(`--series-1`),ideal:ot(i,N(i.derived.Q_m)),label:`d̃`}),U(o(`c-y`),i.y[0],{color:st(`--series-1`),label:`y`,range:s?2.4:1.6}),U(o(`c-r`),i.r,{color:st(`--series-2`),label:`r`}),i.mimo.nLayers>1&&i.x.forEach((e,t)=>U(o(`c-x${t}`),e,{color:st(`--series-1`),label:`x^(${t})`})),(i.mimo.nPorts>1||i.mimo.nLayers>1)&&i.z.forEach((e,t)=>U(o(`c-z${t}`),e,{color:st(`--series-1`),label:`z^(${Ie(t)})`,range:s?2.4:1.6})),i.ptrs.present&&U(o(`c-pt`),i.ptrs.sequence,{color:st(`--series-4`),label:i.ptrs.transformPrecoding?`β'r`:`r`,range:1.6}),ft(e,t,n,r);let c=a.nFft,l=i.cpLengths,u=Math.min(n.port,i.waveforms.length-1),d=i.waveforms[u],f=i.psd[u],p=[],m=0;for(let e of l)p.push(m),m+=e+c;let[h,g]=n.sym<0?[0,d.length/2]:[p[n.sym],l[n.sym]+c],_=n.sym<0?l.map((e,t)=>[p[t],p[t]+e,`CP`]):[[0,l[n.sym],`CP`]],v=e=>Float32Array.from({length:g},(t,n)=>d[2*(h+n)+e]);W(o(`c-t`),{x:Float32Array.from({length:g},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:st(`--series-1`),y:v(0)},{name:`Q`,color:st(`--series-3`),y:v(1)}],bands:_,xFmt:e=>String(Math.round(e))}),W(o(`c-psd`),{x:Float32Array.from(f.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:st(`--series-1`),y:f.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let y=1e-4;W(o(`c-ccdf`),{x:dt(i).paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:i.ccdf.map((e,t)=>({name:i.ccdf.length>1?Ie(t):s?`DFT-s-OFDM`:`CP-OFDM`,color:st([`--series-1`,`--series-2`,`--series-3`,`--series-4`][t%4]),y:Float32Array.from(dt(i).paprDb,(t,n)=>Math.max(e.prob[n]??0,y))})),xFmt:e=>e.toFixed(0)})}var dt=e=>e.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e);function ft(e,{r:t},n,r){let i=t.mimo.nLayers;Ce(e.querySelector(`#c-g`),lt(t,0),n.mode,n.win,r,!1,i>1?200:300),t.mimo.dmrsPorts.forEach((r,a)=>{let o={grid:t.grid.layers[a],kind:t.grid.layerKinds[a],nSc:t.grid.nSc,nSymb:t.grid.nSymb},s=t.derived.dmrsSymbols,c=t.mimo.dmrsDuration===2,l=e=>t.mimo.dmrsType2?(e-r.Delta)%6:(e-r.Delta)/2%2,u=e=>c&&s.indexOf(e)%2==1?1:0,d=i>1?(e,t)=>o.kind[t*o.nSc+e]===2?r.w_f[l(e)]*r.w_t[u(t)]>0?`+`:`−`:null:void 0;we(e.querySelector(`#c-gd${a}`),o,n.mode,n.win,{h:i>1?260:300,mark:d})})}var pt=[[`m1`,`Q<sub>m</sub>, R`,`MCS`],[`m2`,`S, L`,`Time alloc.`],[`m3`,`TBS`,`TBS`],[`in`,`a`,`Input bits`],[`u1`,`b`,`TB CRC`],[`u3`,`c<sub>r</sub>`,`CB segm.`],[`u4`,`d<sub>r</sub>`,`LDPC`],[`u5`,`f<sub>r</sub>`,`Rate match`],[`u6`,`g`,`CB concat.`],[`s8`,`b̃`,`Scrambling`],[`s9`,`d̃`,`Modulation`],[`s10`,`x<sup>(j)</sup>`,`Layer map`],[`s11`,`y`,`Transform prec.`],[`s12`,`z<sup>(p)</sup>`,`Precoding`],[`dmrs`,`r`,`DMRS sequence`],[`ptrs`,`PT-RS`,`PT-RS`],[`s13`,`a<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],mt=60;function ht(n){document.title=`PUSCH シミュレータ — NR PHY`,n.innerHTML=`
  <div class="sim">
    <header class="sim-top">
      <div class="sim-title">
        <a class="crumb" href="#/channels">← Protocol stack と channel</a>
        <h1>PUSCH を 1 slot 送る</h1>
        <p>左で設定を変えると、各ステップの値と図が C++ コア（WASM）の計算結果でその場で更新される。</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="ghost" data-act="copy">URL をコピー</button>
        <p class="sim-badge">TS 38.211 V19.5.0・38.212 V19.4.0・38.214 V19.5.0</p>
      </div>
    </header>
    <nav class="path" aria-label="信号の流れ">
      ${pt.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${e===`m1`?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=ee(location.hash),l=[],u=null,m=null,h=[],g={},_=!1,v=null,y=0,C=!1,w=0,E=0,k={mode:`kind`,win:[0,24],sym:3,port:0},j=new Map;async function N(){let e=`${c.bw}/${c.scs}/${c.tp}`;return j.has(e)||j.set(e,await p(c.bw,c.scs,c.tp)),j.get(e)??null}let P=()=>h.length>0||Object.keys(g).length>0;function F(){i.querySelector(`.panel`)&&oe(i,{st:c,base:u,derived:m?.r.derived??null,ulsch:m?.r.ulsch.info??null,mcs:m?.r.mcs??null,mimo:m?.r.mimo??null,ptrs:m?.r.ptrs??null,cfg:m?.cfg??null,errors:h,bad:g,table:l,busy:_,ms:v}),a.classList.toggle(`stale`,P()&&!!m),n.querySelector(`.path`)?.classList.toggle(`stale`,P()&&!!m),P()?(o.hidden=!1,o.textContent=m?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let I=null;function L(){I?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];I=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st:not(.thin), #u6`).forEach(e=>I.observe(e))}let R=e=>{m&&(k.win=[Math.max(0,Math.min(e-12,m.r.grid.nSc-24)),24],te(!1))};function te(t=!0){if(!m)return;let r=null;if(t||!a.querySelector(`#u1`))r=z(),a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=at(m,k),L();else{let t=a.querySelector(`#gd-cap`);t&&(t.innerHTML=`拡大: ${e(`k`)} = ${k.win[0]}〜${k.win[0]+k.win[1]-1}（RB ${Math.floor(k.win[0]/12)}〜${Math.floor((k.win[0]+k.win[1]-1)/12)}）`)}ct(n,m,k),t?ut(n,m,k,R):ft(n,m,k,R),a.style.minHeight=``,r&&ne(r)}function z(){if(window.scrollY===0)return null;let e=n.querySelector(`.path`)?.getBoundingClientRect().bottom??0,t=[...a.querySelectorAll(`:scope > .st`)],r=t.findIndex(t=>t.getBoundingClientRect().bottom>e);return r<0?null:{ids:t.slice(r).map(e=>e.id),top:t[r].getBoundingClientRect().top}}function ne(e){for(let t of e.ids){let n=a.querySelector(`:scope > #${t}`);if(!n)continue;let r=n.getBoundingClientRect().top-e.top;Math.abs(r)>=1&&window.scrollBy({top:r,behavior:`instant`});return}}function re(){history.replaceState(null,``,M(c))}function ie(e=mt){_=!0,clearTimeout(w),w=window.setTimeout(ae,e),F()}async function ae(){let e=++y;_=!0;let n=await N();if(e!==y||C||!n&&(c.bw=20,c.scs=30,n=await N(),!n||e!==y))return;u=n,H&&(H=!1,le());for(let e of x)e.key in c.ov&&b(T(n,e.path),c.ov[e.key])&&delete c.ov[e.key];re();let r=D(n,c),i=performance.now(),a;try{a=await d(r)}catch(e){if(e instanceof t)return;_=!1,h=[{field:``,message:`計算に失敗しました: ${e.message}`}],F();return}if(!(e!==y||C)){if(_=!1,v={worker:a.ms,total:performance.now()-i},a.result.ok){h=[],m={r:a.result,cfg:r};let e=a.result.grid.nSc;e!==E&&(E=e,k.win=[Math.max(0,Math.min(r.alloc.RB_start*12,e-24)),24]),k.win=[Math.min(k.win[0],Math.max(0,e-24)),Math.min(24,e)],k.sym>=a.result.cpLengths.length&&(k.sym=3),k.port>=a.result.mimo.nPorts&&(k.port=0),F(),te()}else h=a.result.errors,F()}}let V=e=>(e<50?[Math.floor(e/2),Math.floor(e/4)]:[Math.floor(e/2),Math.floor(e/4),e-Math.floor(e/4),3*Math.floor(e/8)]).map(e=>Math.max(1,e)),se=e=>{for(let t of[2,3,5])for(;e%t===0;)e/=t;return e===1},H=!1,ce=null;function le(){if(!u)return;let e=D(u,c),t=e.carrier.carrierBandwidth,n=t<50?2:4;(e.pusch.frequencyHoppingOffsetLists??[]).length!==n&&A(c,u,`fhol`,V(t)),A(c,u,`fhf`,!0),e=D(u,c);let r=e.pusch.frequencyHoppingOffsetLists,i=e.alloc.frequencyHoppingOffsetIndex??0;(i<0||i>=r.length)&&(i=0,A(c,u,`fhi`,0));let a=Math.ceil(Math.log2(t*(t+1)/2))-(n===2?1:2),o=(e,n)=>n-1<=Math.floor(t/2)?t*(n-1)+e:t*(t-n+1)+(t-1-e),s=(e,n)=>e+n<=t&&(e+r[i])%t+n<=t&&o(e,n)<2**a&&(!c.tp||se(n)),l=e.alloc.RB_start,d=e.alloc.L_RBs;if(!s(l,d)){for(let e of[l,0])for(let t=d;t>=1;t--)if(s(e,t)){A(c,u,`rb0`,e),A(c,u,`nrb`,t),ce={rb0:e,nrb:t};for(let e of[`rb0`,`nrb`,`fhol`,`fhf`,`fhi`])delete g[e];return}}}function ue(e,t){if(u){if(A(c,u,e,t),delete g[e],e===`layers`||e===`nports`||e===`tx`){let e=D(u,c).alloc.nrofLayers??1;A(c,u,`tpmi`,0),A(c,u,`aport`,c.tp?0:{1:2,2:1}[e]??0),A(c,u,`assoc`,0);for(let e of[`tpmi`,`aport`,`assoc`])delete g[e]}if(e===`scs0`){if(t===null)for(let e of[`ofs0`,`cbw0`])delete c.ov[e],delete g[e];else de()}if(e===`fh`){if(t===null){for(let e of[`fhol`,`fhf`,`fhi`])delete c.ov[e],delete g[e];let e=D(u,c);ce&&e.alloc.RB_start===ce.rb0&&e.alloc.L_RBs===ce.nrb&&(delete c.ov.rb0,delete c.ov.nrb),ce=null}else le()}ie()}}function de(){if(!u)return;let e=c.ov.scs0;if(e==null)return;let t=l.find(t=>t.bwMHz===c.bw&&t.scsKHz===e);t&&(A(c,u,`cbw0`,t.nRb),delete g.cbw0)}function fe(e){if(Object.assign(c,e),typeof c.ov.scs0==`number`&&c.ov.scs0<=c.scs)for(let e of[`scs0`,`ofs0`,`cbw0`])delete c.ov[e],delete g[e];else de();for(let t of[`grid`,`fft`,`rb0`,`nrb`,...`tp`in e?[`aport`,`layers`,`tpmi`,`assoc`]:[]])delete c.ov[t],delete g[t];c.ov.fh&&(delete c.ov.fhol,delete c.ov.fhi,H=!0),ie(0)}let pe=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=O(S[n].type,t.value);`err`in r?(g[n]=r.err,F()):ue(n,r.v)},U=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)fe({bw:+t.value});else if(r===`wsym`)k.sym=+t.value,m&&ut(n,m,k,R);else if(r&&S[r]){let e=O(S[r].type,t.value);`v`in e&&ue(r,e.v)}},W=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gport`)k.port=+r.dataset.v,te(!0);else if(e===`gmode`)k.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),te(!1);else if(e===`scs`)fe({scs:+r.dataset.v});else{let t=O(S[e].type,r.dataset.v);`v`in t&&ue(e,t.v)}return}if(t.closest(`.switch`)){fe({tp:!c.tp});return}let a=t.closest(`[data-reset]`);if(a){let e=a.dataset.reset;delete c.ov[e],delete g[e];let t=i.querySelector(`[data-k=${e}]`);t&&t===document.activeElement&&t.blur(),ie(0);return}if(t.closest(`[data-dl]`)&&m){me(m.r);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let o=t.closest(`[data-go]`);if(o){e.preventDefault();let t=o.dataset.go===`in`?`u1`:o.dataset.go;n.querySelector(`#${t}`)?.scrollIntoView({behavior:`smooth`,block:`start`})}};function me(e){let t=e=>Array.from(e).join(``),n=new Blob([`a=${t(e.ulsch.a)}\nb=${t(e.b)}\nc=${t(e.c)}\nbTilde=${t(e.bTilde)}\n`],{type:`text/plain`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`pusch-bits.txt`,r.click(),URL.revokeObjectURL(r.href)}s.addEventListener(`input`,pe),s.addEventListener(`change`,U),n.addEventListener(`click`,W);let he=0,G=()=>{cancelAnimationFrame(he),he=requestAnimationFrame(()=>{m&&(ct(n,m,k),ut(n,m,k,R))})};return window.addEventListener(`resize`,G),(async()=>{l=await f(),C||(i.innerHTML=B(l),c=ee(location.hash),u=await N(),C||(F(),await ae()))})(),()=>{C=!0,clearTimeout(w),cancelAnimationFrame(he),s.removeEventListener(`input`,pe),s.removeEventListener(`change`,U),n.removeEventListener(`click`,W),window.removeEventListener(`resize`,G),I?.disconnect()}}var gt={ra:`初期アクセス（4-step）`,ra2:`初期アクセス（2-step）`,harq:`Downlink data と HARQ`,sr:`Uplink data と SR`,csi:`CSI（periodic）`,acsi:`CSI（aperiodic）`,mux:`UCI の多重`,srs:`SRS → PUSCH`},_t=(e,t)=>({id:`RRC`,tier:`up`,x:e,label:`RRC`,full:`Radio Resource Control`,ref:`TS 38.331`,desc:t?[`system information の報知、paging、RRC 接続の確立・再設定・解放、AS セキュリティ、測定の設定などを担う。`,`system information（MIB / SIB）と paging は radio bearer を通らず、BCCH / PCCH に直接載る（RLC は TM。TS 38.300 6.3.1）。`,`NAS のメッセージも RRC メッセージに入れて SRB1 / SRB2 で運ぶ。`]:[`RRC 接続の確立要求・再設定完了・測定報告などを UE から送る。`,`NAS のメッセージも RRC メッセージに入れて SRB1 / SRB2 で運ぶ（最初の NAS メッセージは接続確立時に同梱する）。`]}),vt=e=>({id:`SDAP`,tier:`up`,x:e,label:`SDAP`,full:`Service Data Adaptation Protocol`,ref:`TS 37.324 / TS 38.300 6.5`,desc:[`user plane だけにある。5GC の QoS flow を DRB に対応付け、uplink・downlink のパケットに QoS flow ID（QFI）を付ける。`,`PDU セッションごとに 1 つの SDAP エンティティがある。`]}),yt=(e,t)=>({id:`SRB${e}`,tier:`rb`,x:t,label:`SRB${e}`,full:`Signalling Radio Bearer ${e}`,ref:`TS 38.331 4.2.2`,desc:{0:[`CCCH を使う RRC メッセージ用（RRCSetupRequest / RRCSetup / RRCReject など、RRC 接続がまだない状態のやりとり）。`,`RLC は TM（TS 38.300 6.3.1）。`],1:[`RRC メッセージ（NAS メッセージを同梱することがある）と、SRB2 を確立する前の NAS メッセージ用。DCCH を使う。`,`RLC は AM。AS セキュリティの有効化後は PDCP で完全性保護と暗号化をする。`],2:[`NAS メッセージと、logged measurement を含む RRC メッセージ用。DCCH を使う。`,`SRB1 より優先度が低く、AS セキュリティの有効化後に網が設定する。`]}[e]}),bt=e=>({id:`SRB3-6`,tier:`rb`,x:e,label:`SRB3〜6`,full:`Signalling Radio Bearer 3–6`,ref:`TS 38.331 4.2.2`,desc:[`いずれも DCCH を使う。`,`SRB3: (NG)EN-DC / NR-DC のときの特定の RRC メッセージ（SN との直接のやりとり）。`,`SRB4: アプリケーション層の測定報告を含む RRC メッセージ。`,`SRB5: NR-DC で SCG 側の SN が設定する、アプリケーション層の測定報告用。`,`SRB6: 網側のデータ収集のための logged measurement を含む RRC メッセージ。`]}),xt=e=>({id:`DRB`,tier:`rb`,x:e,label:`DRB`,full:`Data Radio Bearer`,ref:`TS 38.300 6.1 / 6.5`,desc:[`user plane のデータを運ぶ radio bearer。SDAP が QoS flow を DRB に割り当てる。DTCH を使う。`,`RLC は UM か AM（TS 38.300 6.3.1）。`]}),St=(e,t)=>({id:e,tier:`log`,x:t,label:e,ref:`TS 38.300 6.2.2`,...{BCCH:{full:`Broadcast Control Channel`,desc:[`system information を報知する downlink の channel。`,`MIB は BCH、SIB1 などの system information は DL-SCH で送る。`]},PCCH:{full:`Paging Control Channel`,desc:[`paging message を運ぶ downlink の channel。`]},CCCH:{full:`Common Control Channel`,desc:[`UE と網の間で control information を送る channel。RRC 接続を持たない UE が使う（SRB0）。`]},DCCH:{full:`Dedicated Control Channel`,desc:[`UE と網の間で個別の control information を送る 1 対 1・双方向の channel。RRC 接続を持つ UE が使う（SRB1〜6）。`]},DTCH:{full:`Dedicated Traffic Channel`,desc:[`1 つの UE 専用のユーザ情報を送る 1 対 1 の channel。uplink にも downlink にもある（DRB）。`]}}[e]}),Ct=`TS 38.331 4.2.2`,wt=`TS 38.300 6.2.3`,Tt={key:`dl`,title:`Downlink`,sub:`gNB → UE`,cols:7,nodes:[_t(2.6,!0),vt(6),yt(`0`,2),yt(`1`,3),yt(`2`,4),bt(5),xt(6),St(`BCCH`,0),St(`PCCH`,1),St(`CCCH`,2),St(`DCCH`,4),St(`DTCH`,6),{id:`BCH`,tier:`tr`,x:0,label:`BCH`,full:`Broadcast Channel`,ref:`TS 38.300 5.5`,desc:[`transport format は固定。`,`セル全体に報知する（1 つのメッセージとして、またはビームを変えた複数の BCH として）。`],procs:[`ra`]},{id:`PCH`,tier:`tr`,x:1.4,label:`PCH`,full:`Paging Channel`,ref:`TS 38.300 5.5`,desc:[`UE の DRX（間欠受信）に対応する。`,`セル全体に報知する。`,`トラフィックや他の制御 channel と動的に共用できる物理リソース（PDSCH）に載る。`]},{id:`DL-SCH`,tier:`tr`,x:3.6,label:`DL-SCH`,full:`Downlink Shared Channel`,ref:`TS 38.300 5.5`,desc:[`HARQ、変調・符号化・送信電力を変える動的リンクアダプテーションに対応する。`,`セル全体への報知もできる。ビームフォーミングを使える。`,`動的・準静的なリソース割当、UE の DRX に対応する。`],procs:[`harq`]},{id:`DCI`,tier:`tr`,x:5.8,label:`DCI`,ctrl:!0,full:`Downlink Control Information`,ref:`TS 38.212 Table 4.2-2`,desc:[`transport channel ではなく PHY の control information。スケジューリング（PDSCH / PUSCH の割当）などを UE に伝える。`,`フォーマットは TS 38.212 7.3。`],procs:[`harq`,`srs`,`acsi`]},{id:`PBCH`,tier:`phy`,x:.3,label:`PBCH`,full:`Physical Broadcast Channel`,ref:`TS 38.211 7.3.3`,desc:[`BCH（MIB）を運ぶ。PSS・SSS と合わせて SS/PBCH block（SSB）を組む。`],procs:[`ra`]},{id:`PDSCH`,tier:`phy`,x:2.8,label:`PDSCH`,full:`Physical Downlink Shared Channel`,ref:`TS 38.211 7.3.1`,desc:[`DL-SCH と PCH を運ぶ。`],href:`#/pdsch/sim`,procs:[`harq`,`csi`,`ra`]},{id:`PDCCH`,tier:`phy`,x:5.8,label:`PDCCH`,full:`Physical Downlink Control Channel`,ref:`TS 38.211 7.3.2`,desc:[`DCI を運ぶ。CORESET の中の CCE に載り、UE は search space を監視して受ける。`],procs:[`harq`,`srs`,`acsi`,`ra`]},{id:`PSS`,tier:`sig`,x:0,label:`PSS`,full:`Primary Synchronization Signal`,ref:`TS 38.211 7.4.2.2 / 7.4.3`,desc:[`セル探索で最初に捕まえる synchronization signal。長さ 127 の m 系列で、cell ID の一部 N<sub>ID</sub><sup>(2)</sup>を運ぶ。`,`SSS・PBCH（とその DM-RS）と合わせて SS/PBCH block（4 シンボル × 20 RB）を組む。`],procs:[`ra`]},{id:`SSS`,tier:`sig`,x:.85,label:`SSS`,full:`Secondary Synchronization Signal`,ref:`TS 38.211 7.4.2.3 / 7.4.3`,desc:[`cell ID の残り N<sub>ID</sub><sup>(1)</sup>を運ぶ。PSS と合わせて physical cell ID N<sub>ID</sub><sup>cell</sup> = 3N<sub>ID</sub><sup>(1)</sup> + N<sub>ID</sub><sup>(2)</sup>が決まる（7.4.2.1）。`,`SS/PBCH block の 3 シンボル目に載る。`],procs:[`ra`]},{id:`PRS`,tier:`sig`,x:1.7,label:`PRS`,full:`Positioning Reference Signal`,ref:`TS 38.211 7.4.1.7`,desc:[`測位（到来時間差の測定など）のための reference signal。他の channel には付随しない。`]},{id:`DM-RS`,tier:`sig`,x:2.6,label:`DM-RS`,full:`Demodulation Reference Signal`,ref:`TS 38.211 7.4.1.1 / 7.4.1.3 / 7.4.1.4`,href:`#/pdsch/sim`,goLabel:`PDSCH シミュレータで見る`,desc:[`受信側が channel を推定して復調するための reference signal。PDSCH・PDCCH・PBCH それぞれに付随し、系列と配置は channel ごとに違う。`]},{id:`PT-RS`,tier:`sig`,x:3.45,label:`PT-RS`,full:`Phase-Tracking Reference Signal`,ref:`TS 38.211 7.4.1.2`,href:`#/pdsch/sim`,goLabel:`PDSCH シミュレータで見る`,desc:[`PDSCH に付随し、位相雑音（主に FR2）による共通位相誤差を追従するための reference signal。`]},{id:`CSI-RS`,tier:`sig`,x:4.3,label:`CSI-RS`,full:`Channel-State Information Reference Signal`,ref:`TS 38.211 7.4.1.5`,desc:[`downlink の channel 状態の測定（CSI）、ビーム管理、時間・周波数の追従（TRS）、RRM 測定などに使う。他の channel には付随しない。`,`測定した CSI は uplink の UCI で報告する（uplink の図の UCI）。`,`手順のページで、CSI-RS → CSI → DCI → PDSCH の流れをたどれる。`],procs:[`csi`,`acsi`]},{id:`WUS`,tier:`sig`,x:5.15,label:`WUS`,full:`Wake-up Signal (LP-WUS)`,ref:`TS 38.211 7.4.4 / TS 38.300 11`,desc:[`Rel-19 の low-power wake-up signal（LP-WUS）。OOK で送り、UE は主受信機（MR）とは別の低電力受信機（LR）で受ける。`,`検出すると、主受信機で paging や DRX の PDCCH の監視を始める。`]},{id:`LPSS`,tier:`sig`,x:6,label:`LPSS`,full:`Low-Power Synchronization Signal (LP-SS)`,ref:`TS 38.211 7.4.5 / TS 38.300 11`,desc:[`LP-WUS を設定された RRC_IDLE / RRC_INACTIVE の UE の低電力受信機が、同期の維持とサービングセルの RRM 測定に使う。`,`RRC_CONNECTED では使わない。`]}],edges:[[`RRC`,`BCCH`,`TS 38.300 6.3.1`],[`RRC`,`PCCH`,`TS 38.300 6.3.1`],[`RRC`,`SRB0`,Ct],[`RRC`,`SRB1`,Ct],[`RRC`,`SRB2`,Ct],[`RRC`,`SRB3-6`,Ct],[`SDAP`,`DRB`,`TS 38.300 6.5`],[`SRB0`,`CCCH`,Ct],[`SRB1`,`DCCH`,Ct],[`SRB2`,`DCCH`,Ct],[`SRB3-6`,`DCCH`,Ct],[`DRB`,`DTCH`,`TS 38.300 6.2.2`],[`BCCH`,`BCH`,wt],[`BCCH`,`DL-SCH`,wt],[`PCCH`,`PCH`,wt],[`CCCH`,`DL-SCH`,wt],[`DCCH`,`DL-SCH`,wt],[`DTCH`,`DL-SCH`,wt],[`BCH`,`PBCH`,`TS 38.212 Table 4.2-1`],[`PCH`,`PDSCH`,`TS 38.212 Table 4.2-1`],[`DL-SCH`,`PDSCH`,`TS 38.212 Table 4.2-1`],[`DCI`,`PDCCH`,`TS 38.212 Table 4.2-2`],[`PSS`,`PBCH`,`TS 38.211 7.4.3`,`with`],[`SSS`,`PBCH`,`TS 38.211 7.4.3`,`with`],[`DM-RS`,`PBCH`,`TS 38.211 7.4.1.4`,`with`],[`DM-RS`,`PDSCH`,`TS 38.211 7.4.1.1`,`with`],[`DM-RS`,`PDCCH`,`TS 38.211 7.4.1.3`,`with`],[`PT-RS`,`PDSCH`,`TS 38.211 7.4.1.2`,`with`],[`WUS`,`PDCCH`,`TS 38.300 11`,`rel`],[`LPSS`,`WUS`,`TS 38.300 11`,`rel`]]},Et={key:`ul`,title:`Uplink`,sub:`UE → gNB`,cols:6,nodes:[_t(2,!1),vt(5),yt(`0`,1),yt(`1`,2),yt(`2`,3),bt(4),xt(5),St(`CCCH`,1),St(`DCCH`,3),St(`DTCH`,5),{id:`RACH`,tier:`tr`,x:0,label:`RACH`,full:`Random Access Channel`,ref:`TS 38.300 5.5`,desc:[`運べる control information は限られる。`,`衝突の可能性がある。`,`logical channel はつながらない（preamble だけを送る）。`],procs:[`ra`,`ra2`]},{id:`UL-SCH`,tier:`tr`,x:2.6,label:`UL-SCH`,full:`Uplink Shared Channel`,ref:`TS 38.300 5.5`,desc:[`ビームフォーミングを使える。`,`送信電力と、場合により変調・符号化を変える動的リンクアダプテーションに対応する。`,`HARQ、動的・準静的なリソース割当に対応する。`],procs:[`srs`,`mux`]},{id:`UCI`,tier:`tr`,x:4.6,label:`UCI`,ctrl:!0,full:`Uplink Control Information`,ref:`TS 38.212 Table 4.1-2`,procs:[`harq`,`sr`,`csi`,`acsi`,`mux`,`ra`],desc:[`transport channel ではなく PHY の control information（HARQ-ACK・SR・CSI）。`,`PUCCH で送るか、PUSCH があればそこに多重する。`,`手順のページで、HARQ-ACK・SR・CSI がどの手順のどこで送られるかをたどれる。`]},{id:`PRACH`,tier:`phy`,x:0,label:`PRACH`,full:`Physical Random Access Channel`,ref:`TS 38.211 6.3.3`,desc:[`random access の preamble を送る。`],procs:[`ra`,`ra2`]},{id:`PUSCH`,tier:`phy`,x:2.6,label:`PUSCH`,full:`Physical Uplink Shared Channel`,ref:`TS 38.211 6.3.1`,href:`#/pusch/sim`,procs:[`ra`,`srs`,`acsi`,`mux`],desc:[`UL-SCH を運ぶ。UCI を多重することもある。`,`シミュレータで、MCS・TBS から符号化・変調・プリコーディング・RE マッピング・OFDM 信号までを 1 スロット分たどれる。`]},{id:`PUCCH`,tier:`phy`,x:4.8,label:`PUCCH`,full:`Physical Uplink Control Channel`,ref:`TS 38.211 6.3.2`,href:`#/pucch/sim`,procs:[`harq`,`sr`,`csi`,`mux`,`ra`],desc:[`UCI を運ぶ。フォーマット 0〜4。0 と 1 は 2 ビットまでの HARQ-ACK・SR を系列の巡回シフトや BPSK / QPSK で、2〜4 は CSI などをチャネル符号化（RM 符号・Polar）して送る。`,`シミュレータで、PUCCH resource と UCI から符号化・スクランブル・系列・拡散・DM-RS・RE マッピング・OFDM 信号までをフォーマットごとにたどれる。`]},{id:`SRS`,tier:`sig`,x:1,label:`SRS`,full:`Sounding Reference Signal`,ref:`TS 38.211 6.4.1.4`,href:`#/srs/sim`,procs:[`srs`],desc:[`uplink の channel を gNB が測るための reference signal。用途（usage）は beamManagement・codebook・nonCodebook・antennaSwitching。測位用の SRS もある。`,`txConfig が codebook / nonCodebook の PUSCH は、DCI の SRI が指す SRS リソースを基準にプリコーディングを決める（TS 38.214 6.1.1.1 / 6.1.1.2）。`,`シミュレータで、SRS resource の設定から系列・巡回シフト・周波数ホッピング・RE マッピング・OFDM 信号までをたどれる。`]},{id:`PT-RS`,tier:`sig`,x:2,label:`PT-RS`,full:`Phase-Tracking Reference Signal`,ref:`TS 38.211 6.4.1.2`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータで見る`,desc:[`PUSCH に付随し、位相雑音による共通位相誤差を追従するための reference signal。transform precoding の有無で系列と配置が違う。`,`PUSCH シミュレータで配置を確かめられる。`]},{id:`DM-RS`,tier:`sig`,x:3.7,label:`DM-RS`,full:`Demodulation Reference Signal`,ref:`TS 38.211 6.4.1.1 / 6.4.1.3`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータで見る`,desc:[`gNB が channel を推定して復調するための reference signal。PUSCH と PUCCH（フォーマット 1〜4。フォーマット 0 にはない）に付随する。`,`PUSCH の DM-RS は PUSCH シミュレータ、PUCCH の DM-RS は PUCCH シミュレータで系列と配置を確かめられる。`]}],edges:[[`RRC`,`SRB0`,Ct],[`RRC`,`SRB1`,Ct],[`RRC`,`SRB2`,Ct],[`RRC`,`SRB3-6`,Ct],[`SDAP`,`DRB`,`TS 38.300 6.5`],[`SRB0`,`CCCH`,Ct],[`SRB1`,`DCCH`,Ct],[`SRB2`,`DCCH`,Ct],[`SRB3-6`,`DCCH`,Ct],[`DRB`,`DTCH`,`TS 38.300 6.2.2`],[`CCCH`,`UL-SCH`,wt],[`DCCH`,`UL-SCH`,wt],[`DTCH`,`UL-SCH`,wt],[`RACH`,`PRACH`,`TS 38.212 Table 4.1-1`],[`UL-SCH`,`PUSCH`,`TS 38.212 Table 4.1-1`],[`UCI`,`PUCCH`,`TS 38.212 Table 4.1-2`],[`UCI`,`PUSCH`,`TS 38.212 Table 4.1-2`],[`DM-RS`,`PUSCH`,`TS 38.211 6.4.1.1`,`with`],[`DM-RS`,`PUCCH`,`TS 38.211 6.4.1.3`,`with`],[`PT-RS`,`PUSCH`,`TS 38.211 6.4.1.2`,`with`],[`SRS`,`PUSCH`,`TS 38.214 6.1.1`,`rel`]]},Dt=[{kind:`tier`,tier:`up`,name:`RRC / SDAP`,note:`L3 の制御（RRC）とユーザデータ（SDAP）`},{kind:`tier`,tier:`rb`,name:`Radio bearer`,note:`PDCP が RRC・SDAP に提供する`},{kind:`band`,name:`PDCP・RLC`,spec:`38.323・38.322`,note:`暗号化・完全性保護 / 分割・ARQ`},{kind:`tier`,tier:`log`,name:`Logical channel`,note:`MAC が RLC に提供する（何を送るか）`},{kind:`band`,name:`MAC`,spec:`38.321`,note:`多重化・HARQ・スケジューリング`},{kind:`tier`,tier:`tr`,name:`Transport channel`,note:`PHY が MAC に提供する（どう送るか）`},{kind:`band`,name:`PHY`,spec:`38.212・38.211`,note:`符号化・変調・リソースへのマッピング`},{kind:`tier`,tier:`phy`,name:`Physical channel`,note:`上位レイヤの情報を運ぶ RE の集まり`},{kind:`tier`,tier:`sig`,name:`Physical signal`,note:`上位レイヤの情報を運ばない。線は付随・関連する channel`}],Ot={up:`Protocol`,rb:`Radio bearer`,log:`Logical channel`,tr:`Transport channel`,phy:`Physical channel`,sig:`Physical signal`},kt=(e,t)=>`
  <button type="button" class="cm-node t-${t.tier}${t.ctrl?` ctrl`:``}"
    style="left:${(t.x+.5)/e.cols*100}%" data-id="${t.id}" title="${t.full}" aria-pressed="false">
    <span class="cm-abbr">${t.label}</span>
  </button>`;function At(e){return Dt.map((t,n)=>{let r=n+1+ +(n>=1)+ +(n>=Dt.length-1);return t.kind===`band`?`<div class="cm-band" style="grid-row:${r}"><b>${t.name}</b><span class="cm-spec">TS ${t.spec}<br>${t.note}</span></div>`:`<div class="cm-axis" data-tier="${t.tier}" style="grid-row:${r}"><b>${t.name}</b><span>${t.note}</span></div>
      <div class="cm-row" style="grid-row:${r}">${e.nodes.filter(e=>e.tier===t.tier).map(t=>kt(e,t)).join(``)}</div>`}).join(``)+`<svg class="cm-edges" aria-hidden="true"></svg>`}function jt(){return new URLSearchParams(location.hash.split(`?`)[1]??``).get(`dir`)===`ul`?`ul`:`dl`}function Mt(e){document.title=`Protocol stack と channel — NR`,e.innerHTML=`
  <div class="cm">
    <header class="cm-top">
      <div>
        <p class="cm-kicker">NR を読む</p>
        <h1>Protocol stack と channel</h1>
        <p class="cm-lead">RRC のメッセージやユーザデータが、radio bearer・logical channel・transport channel を経てどの physical channel に載るか。左の帯は各段のあいだで処理するレイヤ。channel を選ぶと説明と出典が出て、シミュレータや、その channel が出てくる手順（gNB と UE のやりとりの順序）のページへ進める。</p>
      </div>
      <p class="sim-badge">TS 38.300 V19.4.0・38.331 V19.4.0・38.212 V19.4.0・38.211 V19.5.0</p>
    </header>
    <div class="cm-body">
      <section class="cm-card">
        <header class="cm-card-h">
          <div class="seg cm-seg" role="radiogroup" aria-label="方向">
            <button type="button" role="radio" data-dir="dl">Downlink<small>gNB → UE</small></button>
            <button type="button" role="radio" data-dir="ul">Uplink<small>UE → gNB</small></button>
          </div>
          <div class="cm-legend">
            <span><i class="lg-ctrl"></i>Control information（transport channel ではない）</span>
            <span><i class="lg-with"></i>付随（同じリソースで一緒に送る）</span>
            <span><i class="lg-rel"></i>関連</span>
          </div>
        </header>
        <div class="cm-stage"></div>
      </section>
      <aside class="cm-detail" aria-live="polite"></aside>
    </div>
  </div>`;let t=e.querySelector(`.cm-stage`),n=e.querySelector(`.cm-detail`),r=e.querySelector(`.cm-seg`),i={dl:Tt,ul:Et},a={dl:`DL-SCH`,ul:`PUSCH`},o=i[jt()];function s(e){let t=new Set([e]),n=new Set,r=(e,i)=>o.edges.forEach(([a,o],s)=>{let[c,l]=i?[a,o]:[o,a];c===e&&(n.add(s),t.has(l)||(t.add(l),r(l,i)))});return r(e,!0),r(e,!1),{nodes:t,edges:n}}function c(){let e=t.querySelector(`.cm-edges`),n=e.getBoundingClientRect();e.setAttribute(`viewBox`,`0 0 ${n.width} ${n.height}`);let r=e=>t.querySelector(`.cm-node[data-id="${e}"]`).getBoundingClientRect(),i={with:`付随`,rel:`関連`};e.innerHTML=o.edges.map(([e,t,a,s],c)=>{let l=r(e),u=r(t),d=o.nodes.find(t=>t.id===e)?.ctrl?` ctrl`:``,f=`<title>${e} → ${t}${s?`（${i[s]}）`:``}　${a}</title>`,p=`ln${d}${s?` k-${s}`:``}`,m=e=>e.left+e.width/2-n.left;if(Math.abs(l.top-u.top)<4){let e=u.left>l.left,t=(e?l.right:l.left)-n.left,r=(e?u.left:u.right)-n.left,i=l.top+l.height/2-n.top,a=e?-1:1;return`<path data-e="${c}" class="${p}" d="M${t},${i} L${r+a*6},${i}">${f}</path>
          <path data-e="${c}" class="head k-${s}" d="M${r+a*7},${i-4.5} L${r+a},${i} L${r+a*7},${i+4.5}"/>`}if(l.top>u.top){let e=m(l),t=l.top-n.top,r=m(u),i=u.bottom-n.top,a=(t+i)/2,o=s===`rel`?`<path data-e="${c}" class="head k-rel" d="M${r-4.5},${i+7} L${r},${i+1} L${r+4.5},${i+7}"/>`:`<circle data-e="${c}" class="dot" cx="${r}" cy="${i+2}" r="2.6"/>`;return`<path data-e="${c}" class="${p}" d="M${e},${t} C${e},${a} ${r},${a} ${r},${i+6}">${f}</path>${o}`}let h=m(l),g=l.bottom-n.top,_=m(u),v=u.top-n.top,y=(g+v)/2;return`<path data-e="${c}" class="${p}" d="M${h},${g} C${h},${y} ${_},${y} ${_},${v-6}">${f}</path>
        <path data-e="${c}" class="head" d="M${_-4.5},${v-7} L${_},${v-1} L${_+4.5},${v-7}"/>`}).join(``),l()}function l(e){let n=e??a[o.key],r=n?s(n):null;t.classList.toggle(`focus`,!!r),t.querySelectorAll(`.cm-node`).forEach(e=>{let t=e.dataset.id;e.classList.toggle(`hot`,!!r?.nodes.has(t)),e.classList.toggle(`sel`,t===a[o.key]),e.setAttribute(`aria-pressed`,String(t===a[o.key]))}),t.querySelectorAll(`.cm-edges [data-e]`).forEach(e=>e.classList.toggle(`hot`,!!r?.edges.has(+e.dataset.e)))}function u(){let e=o.nodes.find(e=>e.id===a[o.key]);if(!e){n.innerHTML=`<p class="cm-hint">channel や bearer を選ぶと、ここに説明が出る。</p>`;return}let t=t=>o.edges.filter(n=>n[3]===t&&(n[0]===e.id||n[1]===e.id)).map(t=>t[0]===e.id?t[1]:t[0]),r=o.edges.filter(t=>!t[3]&&t[1]===e.id).map(e=>e[0]),i=o.edges.filter(t=>!t[3]&&t[0]===e.id).map(e=>e[1]),s=t(`with`),c=t(`rel`);n.innerHTML=`
      <div class="cm-d-h t-${e.tier}">
        <span class="cm-d-tier">${e.ctrl?`Control information`:Ot[e.tier]}・${o.title}</span>
        <h3>${e.label}</h3>
        <small>${e.full}</small>
      </div>
      <ul>${e.desc.map(e=>`<li>${e}</li>`).join(``)}</ul>
      <dl>
        ${r.length?`<dt>上流</dt><dd>${r.join(`、`)}</dd>`:``}
        ${i.length?`<dt>下流</dt><dd>${i.join(`、`)}</dd>`:``}
        ${s.length?`<dt>付随</dt><dd>${s.join(`、`)}</dd>`:``}
        ${c.length?`<dt>関連</dt><dd>${c.join(`、`)}</dd>`:``}
        <dt>出典</dt><dd>${e.ref}</dd>
      </dl>
      ${e.href?`<a class="cm-go" href="${e.href}">${e.goLabel??`${e.label} シミュレータを開く`}<span aria-hidden="true">→</span></a>`:``}
      ${e.procs?`<div class="cm-procs"><span>手順</span>${e.procs.map(e=>`<a href="#/procedures?p=${e}">${gt[e]}<span aria-hidden="true">→</span></a>`).join(``)}</div>`:``}`}function d(e){o=i[e],r.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-checked`,String(t.dataset.dir===e))),t.dataset.dir=e,t.style.setProperty(`--cols`,String(o.cols)),t.innerHTML=At(o),c(),u()}r.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-dir]`);t&&t.dataset.dir!==o.key&&(history.replaceState(null,``,`#/channels?dir=${t.dataset.dir}`),d(t.dataset.dir))}),t.addEventListener(`click`,e=>{let t=e.target.closest(`.cm-node`);t&&(a[o.key]=a[o.key]===t.dataset.id?null:t.dataset.id,l(),u())});let f=e=>e.target.closest(`.cm-node`)?.dataset.id;t.addEventListener(`pointerover`,e=>{let t=f(e);t&&l(t)}),t.addEventListener(`pointerleave`,()=>l()),t.addEventListener(`focusin`,e=>{let t=f(e);t&&l(t)}),t.addEventListener(`focusout`,()=>l()),d(o.key);let p=new ResizeObserver(()=>c());return p.observe(t),document.fonts?.ready.then(()=>c()),()=>p.disconnect()}var Nt=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`usage`,url:`use`,path:`srs.usage`,type:`str`},{key:`rtype`,url:`rt`,path:`srs.resourceType`,type:`str`},{key:`tsrs`,url:`t`,path:`srs.periodicityAndOffset.T_SRS`,type:`int`},{key:`toff`,url:`to`,path:`srs.periodicityAndOffset.T_offset`,type:`int`},{key:`nports`,url:`ports`,path:`srs.nrofSRS_Ports`,type:`int`},{key:`ktc`,url:`comb`,path:`srs.transmissionComb.K_TC`,type:`int`},{key:`koff`,url:`co`,path:`srs.transmissionComb.combOffset`,type:`int`},{key:`ncs`,url:`cs`,path:`srs.transmissionComb.cyclicShift`,type:`int`},{key:`lofs`,url:`sp`,path:`srs.resourceMapping.startPosition`,type:`int`},{key:`nsym`,url:`ns`,path:`srs.resourceMapping.nrofSymbols`,type:`int`},{key:`rep`,url:`rf`,path:`srs.resourceMapping.repetitionFactor`,type:`int`},{key:`csrs`,url:`c`,path:`srs.freqHopping.c_SRS`,type:`int`},{key:`bsrs`,url:`b`,path:`srs.freqHopping.b_SRS`,type:`int`},{key:`bhop`,url:`bh`,path:`srs.freqHopping.b_hop`,type:`int`},{key:`nrrc`,url:`pos`,path:`srs.freqDomainPosition`,type:`int`},{key:`nshift`,url:`sh`,path:`srs.freqDomainShift`,type:`int`},{key:`gsh`,url:`gsh`,path:`srs.groupOrSequenceHopping`,type:`str`},{key:`seqid`,url:`id`,path:`srs.sequenceId`,type:`int`},{key:`nf`,url:`sfn`,path:`slot.n_f`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`}],Pt=Object.fromEntries(Nt.map(e=>[e.key,e])),Ft=new Map(Nt.map(e=>[e.url,e])),It=()=>({bw:20,scs:30,ov:{}});function Lt(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function Rt(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))Lt(n,Pt[e].path,r);return n}function zt(e,t,n,r){b(T(t,Pt[n].path),r)?delete e.ov[n]:e.ov[n]=r}var Bt=`#/srs/sim`;function Vt(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs));for(let n of Nt){let r=e.ov[n.key];r!=null&&t.set(n.url,k(n.type,r))}let n=t.toString();return Bt+(n?`?${n}`:``)}function Ht(e){let t=It(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i);for(let[e,r]of n){let n=Ft.get(e);if(!n)continue;let i=O(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var Ut=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,J=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button></div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,Wt=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,Gt=(e,t)=>`<select data-k="${e}">${t.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select>`,Kt=e=>Array.from({length:e},(e,t)=>t),qt=[128,256,512,1024,2048,4096,8192],Jt=[1,2,4,5,8,10,16,20,32,40,64,80,160,320,640,1280,2560],Yt={2:8,4:12,8:6};function Xt(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="SRS のパラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${Ut(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${J(`grid`,`Grid 幅`,Wt(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${J(`fft`,`FFT サイズ`,Gt(`fft`,qt.map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      ${J(`ofs`,`Grid の開始（offsetToCarrier）`,Wt(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`,hint:`BWP は carrier 全体とみなす（`+e(`N`)+`<sub>BWP</sub><sup>start</sup> = `+e(`N`)+`<sub>grid</sub><sup>start</sup>）。n<sub>shift</sub> との大小で k<sub>0</sub> の基準点が変わる`})}
    </section>

    <section>
      <h3>SRS-ResourceSet</h3>
      ${J(`usage`,`usage`,Gt(`usage`,[[`codebook`,`codebook`],[`nonCodebook`,`nonCodebook`],[`antennaSwitching`,`antennaSwitching`],[`beamManagement`,`beamManagement`]]))}
      ${J(`rtype`,`resourceType`,Ut(`rtype`,[[`aperiodic`,`aperiodic`],[`semi-persistent`,`semi-persistent`],[`periodic`,`periodic`]]))}
      <div class="row2" id="period-row">
        ${J(`tsrs`,`Periodicity`,Gt(`tsrs`,Jt.map(e=>[String(e),`sl${e}`])),{sym:`${e(`T`)}<sub>SRS</sub>`})}
        ${J(`toff`,`Offset`,Gt(`toff`,[[`0`,`0`]]),{sym:`${e(`T`)}<sub>offset</sub>`})}
      </div>
    </section>

    <section>
      <h3>SRS-Resource: port と comb</h3>
      ${J(`nports`,`nrofSRS-Ports`,Ut(`nports`,[[`1`,`1`],[`2`,`2`],[`4`,`4`]]),{sym:`${e(`N`)}<sub>ap</sub><sup>SRS</sup>`})}
      ${J(`ktc`,`transmissionComb`,Ut(`ktc`,[[`2`,`n2`],[`4`,`n4`],[`8`,`n8（r17）`]]),{sym:`${e(`K`)}<sub>TC</sub>`})}
      <div class="row2">
        ${J(`koff`,`combOffset`,Gt(`koff`,Kt(8).map(e=>[String(e),String(e)])),{sym:`${e(`k̄`)}<sub>TC</sub>`})}
        ${J(`ncs`,`cyclicShift`,Gt(`ncs`,Kt(12).map(e=>[String(e),String(e)])),{sym:`${e(`n`)}<sub>SRS</sub><sup>cs</sup>`})}
      </div>
    </section>

    <section>
      <h3>SRS-Resource: symbol</h3>
      ${J(`lofs`,`startPosition`,Gt(`lofs`,Kt(14).map(t=>[String(t),`${t}（${e(`l`)}<sub>0</sub> = ${13-t}）`.replace(/<[^>]+>/g,``)])),{sym:`${e(`l`)}<sub>offset</sub>`})}
      ${J(`nsym`,`nrofSymbols`,Ut(`nsym`,[1,2,4,8,10,12,14].map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>symb</sub><sup>SRS</sup>`})}
      ${J(`rep`,`repetitionFactor`,Ut(`rep`,[1,2,3,4,5,6,7,8,10,12,14].map(e=>[String(e),String(e)])),{sym:e(`R`)})}
      <div class="slot-strip" id="srs-strip" aria-hidden="true">${Kt(14).map(e=>`<i data-l="${e}">${e}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-s"></i>SRS</span><span><i class="ss-n"></i>使わない</span></div>
    </section>

    <section>
      <h3>SRS-Resource: 周波数</h3>
      ${J(`csrs`,`c-SRS（Table 6.4.1.4.3-1 の行）`,Gt(`csrs`,Kt(64).map(e=>[String(e),String(e)])),{sym:`${e(`C`)}<sub>SRS</sub>`})}
      <div class="row2">
        ${J(`bsrs`,`b-SRS`,Ut(`bsrs`,Kt(4).map(e=>[String(e),String(e)])),{sym:`${e(`B`)}<sub>SRS</sub>`})}
        ${J(`bhop`,`b-hop`,Ut(`bhop`,Kt(4).map(e=>[String(e),String(e)])),{sym:`${e(`b`)}<sub>hop</sub>`})}
      </div>
      <div class="row2">
        ${J(`nrrc`,`freqDomainPosition`,Wt(`nrrc`),{sym:`${e(`n`)}<sub>RRC</sub>`})}
        ${J(`nshift`,`freqDomainShift`,Wt(`nshift`),{sym:`${e(`n`)}<sub>shift</sub>`})}
      </div>
      <div class="alloc" aria-hidden="true"><span id="srs-win" class="hop2"></span><span id="srs-bar"></span></div>
      <p class="fd-hint" id="bw-hint"></p>
    </section>

    <section>
      <h3>SRS-Resource: 系列</h3>
      ${J(`gsh`,`groupOrSequenceHopping`,Ut(`gsh`,[[`neither`,`neither`],[`groupHopping`,`groupHopping`],[`sequenceHopping`,`sequenceHopping`]]))}
      ${J(`seqid`,`sequenceId`,Wt(`seqid`),{sym:`${e(`n`)}<sub>ID</sub><sup>SRS</sup>`,hint:`0〜1023`})}
    </section>

    <section>
      <h3>時刻</h3>
      <div class="row2">
        ${J(`nf`,`SFN`,Wt(`nf`),{sym:`${e(`n`)}<sub>f</sub>`,hint:`0〜1023`})}
        ${J(`nsf`,`Slot 番号`,Wt(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
      </div>
      <div class="row2">
        <button type="button" class="ghost" data-act="prev-occ">← 前の SRS slot</button>
        <button type="button" class="ghost" data-act="next-occ">次の SRS slot →</button>
      </div>
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}function Zt(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?T(i,Pt[e].path):null,s=Math.log2(r.scs/15),c=n.last?.derived??null,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v)}),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}, ${e(`C`)}<sub>SRS</sub> = ${i.srs.freqHopping.c_SRS}（収まる最大の ${e(`m`)}<sub>SRS,0</sub>）`:``;let d=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r)},f=Number(o(`ktc`))||2;d(`koff`,Kt(f).map(e=>[String(e),String(e)])),d(`ncs`,Kt(Yt[f]??8).map(e=>[String(e),String(e)])),d(`toff`,Kt(Number(o(`tsrs`))||1).map(e=>[String(e),String(e)]));let p=n.last?.bwTable,m=Number(o(`grid`))||0;p&&d(`csrs`,p.map((e,t)=>[String(t),`${t}: ${e[0]} / ${e[2]} / ${e[4]} / ${e[6]} RB`,e[0]>m]));let h=new Map,g=new Set(Object.values(Pt).map(e=>e.path)),_=[];for(let e of n.errors)g.has(e.field)?h.set(e.field,[...h.get(e.field)??[],e.message]):_.push(`${e.field}: ${e.message}`);let v=a(`#panel-err`);v.hidden=_.length===0,v.textContent=_.join(` / `);let y=c?.resourceMappingIe,b={nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,usage:`nonCodebook の SRS resource は 1 port（38.214 6.1.1.2）。それ以外は物理層の生成に違いはない`,rtype:`38.211 6.4.1.4.4。aperiodic は DCI でトリガーされた slot（ここでは今の slot）に送る`,lofs:`${e(`l`)}<sub>0</sub> = 13 − ${e(`l`)}<sub>offset</sub>（slot の最後から数える）。0〜5 は resourceMapping、6〜13 は resourceMapping-r16 / -r17`,nsym:y===17?`8 以上は resourceMapping-r17`:`1, 2, 4 は resourceMapping（Rel-15）。8〜14 は resourceMapping-r17`,rep:`${e(`R`)} ≤ ${e(`N`)}<sub>symb</sub><sup>SRS</sup> で割り切れる値。3 は repetitionFactor-v1730、5 以上は -r17`,ktc:`${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> = ${Yt[f]}（Table 6.4.1.4.2-1）`,nrrc:`0〜67。hopping なしでも `+e(`n`)+`<sub>b</sub> の初期位置を決める`,nshift:`0〜268 RB。${e(`N`)}<sub>BWP</sub><sup>start</sup> ≤ ${e(`n`)}<sub>shift</sub> なら CRB 0、それ以外は BWP の下端が基準${c?`（いまは ${c.refCrb0?`CRB 0`:`BWP の下端`}）`:``}`,bhop:`${e(`b`)}<sub>hop</sub> &lt; ${e(`B`)}<sub>SRS</sub> で周波数ホッピング${c?`（いまは${c.hoppingEnabled?`有効、1 周期 ${c.hoppingPeriod} 回`:`なし`}）`:``}`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=Pt[t],a=t in r.ov,s=n.bad[t]??h.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in b&&(u.innerHTML=b[t]),u.hidden=!!s||!u.innerHTML;let d=o(t),f=e.querySelector(`input, select`);f&&(f!==document.activeElement&&!(t in n.bad)&&(f.value=k(i.type,d)),f instanceof HTMLSelectElement&&![...f.options].some(e=>e.value===f.value)&&(f.add(new Option(`${d}（範囲外）`,String(d))),f.value=String(d))),e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===k(i.type,d))))}a(`#period-row`).hidden=o(`rtype`)===`aperiodic`,a(`.seg[data-k=nports]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=o(`usage`)===`nonCodebook`&&e.dataset.v!==`1`});let x=Number(o(`lofs`))||0,S=Number(o(`nsym`))||1,C=Number(o(`rep`))||1,w=13-x;a(`#srs-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l,n=t>=w&&t<w+S;e.className=n?`ss-s`:`ss-n`,n&&C<S&&(t-w)%C===0&&t>w&&e.classList.add(`hop-start`)});let E=a(`#srs-bar`),D=a(`#srs-win`),O=a(`#bw-hint`);if(c&&c.symbols.length&&m){let t=m*12,n=c.symbols[0].kGrid[0],r=Number(o(`nshift`))*12+c.kRef,i=(e,n,r)=>{e.style.left=`${Math.min(Math.max(n/t,0),1)*100}%`,e.style.width=`${Math.max(Math.min(r/t,1)*100,.8)}%`};i(D,r,c.m_SRS[0]*12),i(E,n,c.K_TC*(c.M_sc-1)+1),O.innerHTML=`${e(`m`)}<sub>SRS,${e(`b`)}</sub> = ${c.m_SRS.join(` / `)} RB、${e(`N`)}<sub>b</sub> = ${c.N_b.join(` / `)}。濃い帯 = ${e(`l`)} = ${c.symbols[0].l} の SRS、薄い帯 = ${e(`m`)}<sub>SRS,0</sub> の範囲`}else O.innerHTML=``;let A=[];if(c&&(A.push([`${e(`l`)}<sub>0</sub> / ${e(`N`)}<sub>symb</sub> / ${e(`R`)}`,`${c.l0} / ${c.N_symb} / ${c.R}`]),A.push([`${e(`M`)}<sub>sc,b</sub><sup>SRS</sup>`,`${c.M_sc}（${e(`m`)}<sub>SRS,${e(`B`)}</sub> = ${c.m_SRS[Number(o(`bsrs`))||0]} RB / ${e(`K`)}<sub>TC</sub> = ${c.K_TC}）`]),A.push([`この slot`,c.transmitted?`送る`:`送らない（候補 slot ではない）`]),A.push([`port`,c.ports.map(t=>`${t.p}: ${e(`n`)}<sup>cs</sup> ${t.n_cs_i}, ${e(`k`)}<sub>TC</sub> ${t.k_TC}`).join(`<br>`)]),A.push([`${e(`u`)} / ${e(`v`)}`,c.symbols.map(e=>`${e.u}/${e.v}`).join(`, `)]),A.push([`基準点`,c.refCrb0?`CRB 0`:`BWP の下端`]),A.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`])),n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;A.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`])}a(`#derived`).innerHTML=A.length?A.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var Qt=[[`res`,`${e(`l`)}<sub>0</sub>, ${e(`N`)}<sub>symb</sub>`,`SRS resource`],[`slot`,`${e(`T`)}<sub>SRS</sub>`,`Slot config.`],[`bw`,`${e(`m`)}<sub>SRS,b</sub>`,`Bandwidth`],[`hop`,`${e(`n`)}<sub>b</sub>`,`Freq. hopping`],[`seq`,`r`,`Sequence`],[`cs`,`α<sub>i</sub>`,`Cyclic shift`],[`map`,`${e(`a`)}<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],$t=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `),en=e=>[...new Set(e)],tn=[`--series-1`,`--series-2`,`--series-3`,`--series-4`];function nn(e,t,n,r,i=`38.211`,a=``){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${a?`<span class="skip">${a}</span>`:``}<span class="cl">${i} ${r}</span></header>`}var rn=e=>`<sub>${e}</sub>`,an=t=>`${e(`m`)}${rn(`SRS,${t}`)}`,on=t=>`${e(`N`)}${rn(String(t))}`,sn={codebook:`codebook: gNB が SRS で上り channel を測り、PUSCH の TPMI（precoding 行列）を選ぶ（38.214 6.1.1.1）`,nonCodebook:`nonCodebook: UE が下りの CSI-RS から決めた precoder を SRS resource ごとに掛けて送り、gNB が SRI で選ぶ（38.214 6.1.1.2）。1 resource = 1 port`,antennaSwitching:`antennaSwitching: 下りの CSI 取得用。TDD の相反性で、UE の各受信アンテナから順に送る（38.214 6.2.1.2）`,beamManagement:`beamManagement: 上りの beam を選ぶため、resource ごとに別の空間フィルタで送る（38.214 6.2.1）`},cn={0:`resourceMapping（Rel-15）`,16:`resourceMapping-r16`,17:`resourceMapping-r17`};function ln(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var un=(e,t,n=0)=>[e.kGrid[n],e.kGrid[n]+t.K_TC*(t.M_sc-1)];function dn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=r.N_symb/r.R,o=Array.from({length:14},(e,t)=>{let n=t-r.l0,i=n>=0&&n<r.N_symb,a=i?Math.floor(n/r.R):-1;return`<i class="${i?`ss-s`:`ss-n`}${i&&n>0&&n%r.R===0?` hop-start`:``}" title="${i?`l' = ${n}（組 ${a}）`:``}">${t}</i>`}).join(``);return`
  <article class="st" id="res" aria-labelledby="res-h">
    ${nn(`res`,`${e(`l`)}<sub>0</sub>`,`SRS resource`,`6.4.1.4.1`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        <p>SRS は UE が送る上りの参照信号で、gNB はこれで上りの channel を測る。データを載せないので、38.212 の符号化も変調もなく、系列を決めて RE に置くだけ。</p>
        <p class="note">${sn[i.usage]}</p>
        <p>1 つの SRS resource は ${e(`N`)}<sub>ap</sub><sup>SRS</sup> 個の antenna port と、slot の最後から数えた連続 ${e(`N`)}<sub>symb</sub><sup>SRS</sup> symbol でできている。</p>
        <p class="eq">${e(`l`)}<sub>0</sub> = ${e(`N`)}<sub>symb</sub><sup>slot</sup> − 1 − ${e(`l`)}<sub>offset</sub>, &nbsp;${e(`l`)}<sub>offset</sub> ≥ ${e(`N`)}<sub>symb</sub><sup>SRS</sup> − 1</p>
        <p class="eq-num">= 14 − 1 − ${i.resourceMapping.startPosition} = ${r.l0}、${e(`l`)} = ${r.l0}〜${r.l0+r.N_symb-1}</p>
        <dl class="vals">
          <dt>${e(`N`)}<sub>ap</sub><sup>SRS</sup></dt><dd>${r.N_ap}（port ${r.ports.map(e=>e.p).join(`, `)}）</dd>
          <dt>${e(`N`)}<sub>symb</sub><sup>SRS</sup></dt><dd>${r.N_symb}</dd>
          <dt>repetitionFactor ${e(`R`)}</dt><dd>${r.R}（${a} 組${r.R>1?`、${r.R} symbol ずつ同じ周波数`:``}）</dd>
          <dt>RRC の IE</dt><dd>${cn[r.resourceMappingIe]??`—`}</dd>
        </dl>
        <p class="note">port 番号 ${e(`p`)}<sub>${e(`i`)}</sub> = 1000 + ${e(`i`)}（usage ≠ nonCodebook。nonCodebook も 1 port なので 1000）。${e(`R`)} は周波数ホッピングの単位で、${e(`R`)} = ${e(`N`)}<sub>symb</sub><sup>SRS</sup> なら slot 内ではホップしない（38.214 6.2.1.1）。</p>
      </div>
      <div class="viz">
        <div class="slot-strip big" aria-label="slot 内の SRS symbol">${o}</div>
        <div class="legend strip-lg"><span><i class="ss-s"></i>SRS</span><span><i class="ss-n"></i>使わない（PUSCH・PUCCH など）</span></div>
        <p class="viz-cap">縦線は repetition の組（${e(`R`)} = ${r.R}）の区切り。同じ組の symbol は同じ周波数に置く</p>
      </div>
    </div>
  </article>`}function fn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=10*2**r.mu,o=i.resourceType===`aperiodic`,s=i.periodicityAndOffset?.T_SRS??1,c=i.periodicityAndOffset?.T_offset??0,l=a*n.slot.n_f+n.slot.n_sf-c,u=new Set(t.occasions.map(e=>e.n_f*a+e.n_sf)),d=[n.slot.n_f,(n.slot.n_f+1)%1024],f=(e,t)=>o?e===n.slot.n_f&&t===n.slot.n_sf:((a*e+t-c)%s+s)%s===0||u.has(e*a+t),p=d.map(e=>`<div class="frame-row"><span class="fr-l">SFN ${e}</span><div class="frame-cells n${a}">${Array.from({length:a},(t,r)=>`<i class="${f(e,r)?`on`:``}${e===n.slot.n_f&&r===n.slot.n_sf?` cur`:``}" title="n_f = ${e}, n_s,f = ${r}"></i>`).join(``)}</div></div>`).join(``),m=t.occasions.slice(0,6).map(e=>`${e.n_f}.${e.n_sf}`).join(`, `);return`
  <article class="st" id="slot" aria-labelledby="slot-h">
    ${nn(`slot`,`${e(`T`)}<sub>SRS</sub>`,`Slot configuration`,`6.4.1.4.4`,`38.211`,r.transmitted?``:`この slot は送らない`)}
    <div class="st-b">
      <div class="explain">
        ${o?`<p>aperiodic の SRS は、DCI の SRS request で起動された slot に 1 回だけ送る（38.214 6.2.1）。このシミュレータでは今の slot（${e(`n`)}<sub>f</sub> = ${n.slot.n_f}, ${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${n.slot.n_sf}）を起動された slot とみなす。</p>`:`<p>${i.resourceType} の SRS は、周期 ${e(`T`)}<sub>SRS</sub> slot と offset ${e(`T`)}<sub>offset</sub> で決まる候補 slot に送る${i.resourceType===`semi-persistent`?`（MAC CE で有効にされている間）`:``}。</p>
             <p class="eq">(${e(`N`)}<sub>slot</sub><sup>frame,μ</sup>${e(`n`)}<sub>f</sub> + ${e(`n`)}<sub>s,f</sub><sup>μ</sup> − ${e(`T`)}<sub>offset</sub>) mod ${e(`T`)}<sub>SRS</sub> = 0</p>
             <p class="eq-num">(${a}·${n.slot.n_f} + ${n.slot.n_sf} − ${c}) mod ${s} = ${l} mod ${s} = ${(l%s+s)%s} → ${r.transmitted?`送る`:`送らない`}</p>`}
        <dl class="vals">
          <dt>${e(`N`)}<sub>slot</sub><sup>frame,μ</sup></dt><dd>${a}（μ = ${r.mu}）</dd>
          ${o?``:`<dt>${e(`T`)}<sub>SRS</sub> / ${e(`T`)}<sub>offset</sub></dt><dd>sl${s} / ${c}</dd>`}
          <dt>今の slot</dt><dd>${n.slot.n_f}.${n.slot.n_sf}（${r.transmitted?`送る`:`送らない`}）</dd>
          ${o?``:`<dt>次からの SRS slot</dt><dd>${m||`—`}${t.occasions.length>6?` …`:``}</dd>`}
        </dl>
        ${r.transmitted?``:`<p class="note">この slot には SRS が無いので、下の RE mapping・OFDM は空になる。パネルの「次の SRS slot →」で候補 slot に移れる。</p>`}
      </div>
      <div class="viz">
        <div class="frames" aria-label="radio frame ごとの slot">${p}</div>
        <div class="legend strip-lg"><span><i class="ss-s"></i>SRS を送る slot</span><span><i class="cur-lg"></i>今の slot</span></div>
      </div>
    </div>
  </article>`}function pn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.freqHopping.b_SRS,o=r.symbols[0],s=[0,1,2,3].map(t=>{let n=r.m_SRS[0]/r.m_SRS[t],i=o?o.n_b.slice(0,t+1).reduce((e,t,n)=>e+r.m_SRS[n]*t,0):0,s=t<=a?Math.round(i/r.m_SRS[t]):-1,c=Array.from({length:n},(e,n)=>`<i class="${n===s?`on`:``}" title="${t} 段目の ${n} 番目（${r.m_SRS[t]} RB）"></i>`).join(``);return`<div class="bw-row${t>a?` off`:``}"><span class="bw-l">${e(`b`)} = ${t}<small>${an(``)}= ${r.m_SRS[t]}, ${on(`b`)} = ${r.N_b[t]}</small></span><div class="bw-segs">${c}</div></div>`}).join(``),c=`<table class="tbl"><thead><tr><th>${e(`C`)}<sub>SRS</sub></th>${[0,1,2,3].map(e=>`<th>${an(e)}</th><th>${on(e)}</th>`).join(``)}</tr></thead>
    <tbody><tr><td>${i.freqHopping.c_SRS}</td>${[0,1,2,3].map(e=>`<td${e===a?` class="hl"`:``}>${r.m_SRS[e]}</td><td>${r.N_b[e]}</td>`).join(``)}</tr></tbody></table>`;return`
  <article class="st" id="bw" aria-labelledby="bw-h">
    ${nn(`bw`,`${e(`m`)}<sub>SRS,b</sub>`,`SRS bandwidth configuration`,`6.4.1.4.3, Table 6.4.1.4.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p>帯域は木の形で決まる。${e(`C`)}<sub>SRS</sub> で表の行を選ぶと、全体 ${an(0)} RB を ${on(1)} 個、さらに ${on(2)} 個、${on(3)} 個に分ける段ができる。${e(`B`)}<sub>SRS</sub> の段の 1 区間が 1 回（1 symbol）に送る帯域。</p>
        ${c}
        <p class="eq">${e(`M`)}<sub>sc,${e(`b`)}</sub><sup>SRS</sup> = ${an(e(`b`))}${e(`N`)}<sub>sc</sub><sup>RB</sup> / ${e(`K`)}<sub>TC</sub>, &nbsp;${e(`b`)} = ${e(`B`)}<sub>SRS</sub></p>
        <p class="eq-num">= ${r.m_SRS[a]} · 12 / ${r.K_TC} = ${r.M_sc}（系列の長さ。comb なので ${e(`K`)}<sub>TC</sub> 本に 1 本の subcarrier を使う）</p>
        <p>区間の位置は段ごとの番号 ${e(`n`)}<sub>b</sub> で決まり、周波数の先頭は</p>
        <p class="eq">${e(`k`)}<sub>0</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> = ${e(`n`)}<sub>shift</sub>${e(`N`)}<sub>sc</sub><sup>RB</sup> + ${e(`k`)}<sub>TC</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> + Σ<sub>${e(`b`)}=0</sub><sup>${e(`B`)}<sub>SRS</sub></sup> ${an(e(`b`))}${e(`N`)}<sub>sc</sub><sup>RB</sup>${e(`n`)}<sub>${e(`b`)}</sub></p>
        ${o?`<p class="eq-num">${e(`l`)} = ${o.l}: ${i.freqDomainShift}·12 + ${r.ports[0].k_TC} + ${o.n_offset_FH} = ${o.k0[0]}（${e(`n`)}<sub>b</sub> = ${o.n_b.join(`, `)}）</p>`:``}
        <p class="note">${e(`k`)}<sub>0</sub> の基準点は、${e(`N`)}<sub>BWP</sub><sup>start</sup> = ${r.N_grid_start} ${r.refCrb0?`≤`:`&gt;`} ${e(`n`)}<sub>shift</sub> = ${i.freqDomainShift} なので <b>${r.refCrb0?`CRB 0 の subcarrier 0`:`BWP の最下端`}</b>。${r.refCrb0&&r.N_grid_start?`grid の ${e(`k`)} は ${e(`k`)}<sub>0</sub> − ${r.N_grid_start}·12 = ${e(`k`)}<sub>0</sub> − ${-r.kRef}。`:``}${r.refCrb0?``:`${e(`n`)}<sub>shift</sub> は BWP から数える。`}</p>
      </div>
      <div class="viz">
        <div class="bw-tree" aria-label="帯域の木">${s}</div>
        <p class="viz-cap">濃い区間 = ${e(`l`)} = ${o?.l??`—`} の ${e(`n`)}<sub>b</sub> の組。${e(`B`)}<sub>SRS</sub> = ${a} より下の段は使わない（薄い）</p>
      </div>
    </div>
  </article>`}function mn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.freqHopping,o=a.b_SRS,s=a.b_hop,c=i.resourceType===`aperiodic`,l=r.symbols.map(e=>`<tr><td>${e.l}</td><td>${e.n_SRS}</td>${e.n_b.map(e=>`<td>${e}</td>`).join(``)}<td>${e.n_offset_FH}</td><td>${e.kGrid[0]}</td></tr>`).join(``),u=i.periodicityAndOffset?.T_SRS??1,d=i.periodicityAndOffset?.T_offset??0,f=10*2**r.mu;return`
  <article class="st" id="hop" aria-labelledby="hop-h">
    ${nn(`hop`,`${e(`n`)}<sub>b</sub>`,`Frequency hopping`,`6.4.1.4.3 / 38.214 6.2.1.1`,`38.211`,r.hoppingEnabled?``:`hopping なし`)}
    <div class="st-b wide">
      <div class="explain">
        ${r.hoppingEnabled?`<p>${e(`b`)}<sub>hop</sub> = ${s} &lt; ${e(`B`)}<sub>SRS</sub> = ${o} なので周波数ホッピングする。${e(`b`)}<sub>hop</sub> 段目までは固定、それより下の段の番号 ${e(`n`)}<sub>b</sub> が SRS を送るたびに変わり、${r.hoppingPeriod} 回で ${an(s)} = ${r.m_SRS[s]} RB を一巡する。狭い帯域ずつ送っても、何回かで広い帯域を測れる（電力を集中できる）。</p>`:`<p>${e(`b`)}<sub>hop</sub> = ${s} ≥ ${e(`B`)}<sub>SRS</sub> = ${o} なので周波数ホッピングしない。${e(`n`)}<sub>b</sub> は ${e(`n`)}<sub>RRC</sub> だけで決まり、毎回同じ帯域に送る。</p>`}
        <p class="eq">${e(`n`)}<sub>${e(`b`)}</sub> = ⌊4${e(`n`)}<sub>RRC</sub>/${an(e(`b`))}⌋ mod ${on(e(`b`))}${r.hoppingEnabled?`（${e(`b`)} ≤ ${e(`b`)}<sub>hop</sub>）, &nbsp;(${e(`F`)}<sub>${e(`b`)}</sub>(${e(`n`)}<sub>SRS</sub>) + ⌊4${e(`n`)}<sub>RRC</sub>/${an(e(`b`))}⌋) mod ${on(e(`b`))}（それ以外）`:``}</p>
        ${r.hoppingEnabled?`<p class="eq">${e(`F`)}<sub>${e(`b`)}</sub>(${e(`n`)}<sub>SRS</sub>) = (${on(e(`b`))}/2)⌊(${e(`n`)}<sub>SRS</sub> mod Π<sub>${e(`b`)}′=${e(`b`)}<sub>hop</sub></sub><sup>${e(`b`)}</sup>${on(e(`b`)+`′`)}) / Π<sub>${e(`b`)}′=${e(`b`)}<sub>hop</sub></sub><sup>${e(`b`)}−1</sup>${on(e(`b`)+`′`)}⌋ + ⌊(${e(`n`)}<sub>SRS</sub> mod Π<sup>${e(`b`)}</sup>) / 2Π<sup>${e(`b`)}−1</sup>⌋（${on(e(`b`))} 偶数）、⌊${on(e(`b`))}/2⌋⌊${e(`n`)}<sub>SRS</sub>/Π<sup>${e(`b`)}−1</sup>⌋（奇数）。積の中では ${on(e(`b`)+`<sub>hop</sub>`)} = 1</p>`:``}
        <p>${e(`n`)}<sub>SRS</sub> は SRS を送った回数（${e(`R`)} symbol の組ごとに 1 つ進む）。</p>
        <p class="eq">${c?`${e(`n`)}<sub>SRS</sub> = ⌊${e(`l`)}′/${e(`R`)}⌋（aperiodic: slot ごとに 0 から）`:`${e(`n`)}<sub>SRS</sub> = ((${e(`N`)}<sub>slot</sub><sup>frame,μ</sup>${e(`n`)}<sub>f</sub> + ${e(`n`)}<sub>s,f</sub><sup>μ</sup> − ${e(`T`)}<sub>offset</sub>)/${e(`T`)}<sub>SRS</sub>)(${e(`N`)}<sub>symb</sub><sup>SRS</sup>/${e(`R`)}) + ⌊${e(`l`)}′/${e(`R`)}⌋`}</p>
        ${c?``:`<p class="eq-num">= ((${f}·${n.slot.n_f} + ${n.slot.n_sf} − ${d})/${u})·${r.N_symb/r.R} + ⌊${e(`l`)}′/${r.R}⌋</p>`}
        <table class="tbl"><thead><tr><th>${e(`l`)}</th><th>${e(`n`)}<sub>SRS</sub></th>${Array.from({length:o+1},(t,n)=>`<th>${e(`n`)}<sub>${n}</sub></th>`).join(``)}<th>${e(`n`)}<sub>offset</sub><sup>FH</sup></th><th>grid の ${e(`k`)}</th></tr></thead><tbody>${l}</tbody></table>
        <p class="note">${e(`n`)}<sub>RRC</sub> = ${i.freqDomainPosition}（freqDomainPosition）。${c?`aperiodic は slot をまたいで続かないので、hop は slot 内の symbol 間（`+e(`R`)+` &lt; `+e(`N`)+`<sub>symb</sub><sup>SRS</sup>）だけ。`:`periodic / semi-persistent は slot をまたいで `+e(`n`)+`<sub>SRS</sub> が進む（inter-slot hopping）。`}</p>
      </div>
      <div class="viz">
        <figure><figcaption>${c?`この slot の SRS symbol ごとの帯域`:`今の slot から先の SRS slot（${t.occasions.length} 回）の帯域`}。縦 = grid の RB、薄い帯 = ${an(0)} の範囲</figcaption><div class="chart" id="c-hop"></div></figure>
      </div>
    </div>
  </article>`}function hn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.groupOrSequenceHopping,o=n.slot.n_sf,s=`${e(`n`)}<sub>s,f</sub><sup>μ</sup>${e(`N`)}<sub>symb</sub><sup>slot</sup> + ${e(`l`)}<sub>0</sub> + ${e(`l`)}′`,c=r.symbols.map((e,t)=>`<tr><td>${t}</td><td>${e.l}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td></tr>`).join(``),l=a===`groupHopping`?`<p>groupHopping: symbol ごとに系列グループ ${e(`u`)} が変わる。隣のセルの SRS と同じ系列が続かないようにする。</p>
       <p class="eq">${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> ${e(`c`)}(8(${s}) + ${e(`m`)})·2<sup>${e(`m`)}</sup>) mod 30, &nbsp;${e(`v`)} = 0</p>
       <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>SRS</sup> = ${i.sequenceId}（radio frame の先頭で初期化）、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${o}</p>`:a===`sequenceHopping`?`<p>sequenceHopping: ${e(`u`)} は固定で、${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> ≥ 6${e(`N`)}<sub>sc</sub><sup>RB</sup> = 72 のとき symbol ごとに系列番号 ${e(`v`)} が 0 / 1 に変わる${r.M_sc>=72?``:`（いまは ${r.M_sc} &lt; 72 なので ${e(`v`)} = 0）`}。</p>
         <p class="eq">${e(`f`)}<sub>gh</sub> = 0, &nbsp;${e(`v`)} = ${e(`c`)}(${s})</p>
         <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>SRS</sup> = ${i.sequenceId}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${o}</p>`:`<p class="eq-num">neither: ${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0 → ${e(`u`)} = ${i.sequenceId} mod 30 = ${i.sequenceId%30}（全 symbol 同じ）</p>`,u=Array.from({length:Math.min(3,t.r[0].length/2)},(n,r)=>`${e(`r`)}<sup>(1000)</sup>(${r}, 0) = ${pe(t.r[0][2*r],t.r[0][2*r+1])}`).join(`<br>`);return`
  <article class="st" id="seq" aria-labelledby="seq-h">
    ${nn(`seq`,`r`,`Sequence generation`,`6.4.1.4.2 → 5.2.2`)}
    <div class="st-b">
      <div class="explain">
        <p>系列は PUSCH の DFT-s-OFDM の DM-RS と同じ low-PAPR 系列 type 1（5.2.2）。振幅が一定で、自己相関が鋭い（Zadoff–Chu 系列とその仲間）。長さは comb の分だけ短い。</p>
        <p class="eq">${e(`r`)}<sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>(${e(`n`)}, ${e(`l`)}′) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α<sub>${e(`i`)}</sub>, δ)</sup>(${e(`n`)}), &nbsp;0 ≤ ${e(`n`)} ≤ ${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> − 1</p>
        <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub>(${e(`n`)}<sub>s,f</sub><sup>μ</sup>, ${e(`l`)}′) + ${e(`n`)}<sub>ID</sub><sup>SRS</sup>) mod 30, &nbsp;δ = log<sub>2</sub>${e(`K`)}<sub>TC</sub> = ${r.delta}</p>
        ${l}
        <table class="tbl"><thead><tr><th>${e(`l`)}′</th><th>${e(`l`)}</th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th></tr></thead><tbody>${c}</tbody></table>
        <dl class="vals"><dt>${e(`M`)}<sub>ZC</sub></dt><dd>${r.M_sc}（= ${e(`m`)}${e(`N`)}<sub>sc</sub><sup>RB</sup>/2<sup>δ</sup>）</dd><dt>基底系列</dt><dd>${r.M_sc>=36?`Zadoff–Chu、${e(`N`)}<sub>ZC</sub> = ${r.N_ZC}（${r.M_sc} 未満の最大の素数）を巡回拡張（5.2.2.1）`:r.M_sc===30?`5.2.2.2 の式（長さ 30）`:`Table 5.2.2.2-${{6:1,12:2,18:3,24:4}[r.M_sc]??`?`} の位相（5.2.2.2）`}</dd><dt>${e(`w`)}<sub>TDM</sub></dt><dd>1（ports8tdm は扱わない）</dd></dl>
        <p class="eq-num">${u}<br>…（port ごとに ${e(`N`)}<sub>symb</sub><sup>SRS</sup>·${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> = ${$t(r.N_symb*r.M_sc)} 点）</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">port ${r.ports[0].p} の ${e(`r`)}（全 symbol）。振幅は全点 1（単位円上）</p></div>
    </div>
  </article>`}function gn({r:t,cfg:n}){let r=t.derived,i=n.srs.transmissionComb,a=r.N_ap,o=r.n_cs_max,s=a===4&&o===6?`(${e(`n`)}<sub>SRS</sub><sup>cs</sup> + ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>⌊(${e(`p`)}<sub>${e(`i`)}</sub> − 1000)/2⌋ / (${e(`N`)}<sub>ap</sub><sup>SRS</sup>/2)) mod ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>`:`(${e(`n`)}<sub>SRS</sub><sup>cs</sup> + ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>(${e(`p`)}<sub>${e(`i`)}</sub> − 1000) / ${e(`N`)}<sub>ap</sub><sup>SRS</sup>) mod ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>`,c=r.ports.some(e=>e.k_TC!==i.combOffset),l=r.ports.map(e=>`<tr><td>${e.p}</td><td>${e.n_cs_i}</td><td>2π·${e.n_cs_i}/${o} = ${e.alpha.toFixed(3)}</td><td>${e.k_TC}</td></tr>`).join(``);return`
  <article class="st" id="cs" aria-labelledby="cs-h">
    ${nn(`cs`,`α<sub>i</sub>`,`Cyclic shift と comb（port の分け方）`,`6.4.1.4.2, 6.4.1.4.3`)}
    <div class="st-b">
      <div class="explain">
        <p>複数の port は同じ系列に別の巡回シフト α<sub>${e(`i`)}</sub> を掛けて分ける。周波数方向に ${e(`e`)}<sup>${e(`j`)}α${e(`n`)}</sup> を掛けることは、時間方向に遅らせることと同じなので、受信側で channel の遅延が短ければ port ごとに分離できる（右の図）。</p>
        <p class="eq">α<sub>${e(`i`)}</sub> = 2π ${e(`n`)}<sub>SRS</sub><sup>cs,${e(`i`)}</sup> / ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>, &nbsp;${e(`n`)}<sub>SRS</sub><sup>cs,${e(`i`)}</sup> = ${s}</p>
        <p class="eq-num">${e(`n`)}<sub>SRS</sub><sup>cs</sup> = ${i.cyclicShift}、${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> = ${o}（${e(`K`)}<sub>TC</sub> = ${r.K_TC}、Table 6.4.1.4.2-1）、${e(`N`)}<sub>ap</sub><sup>SRS</sup> = ${a}</p>
        ${a===4?`<p>4 port では、巡回シフトだけで足りないとき奇数 port（1001, 1003）を comb の反対側（${e(`k`)}<sub>TC</sub> + ${e(`K`)}<sub>TC</sub>/2）にずらす${c?`（いまはずれている）`:`（いまは ${o===6?``:`${e(`n`)}<sub>SRS</sub><sup>cs</sup> = ${i.cyclicShift} &lt; ${o/2} なので`}ずらさない）`}。</p>
          <p class="eq">${e(`k`)}<sub>TC</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> = (${e(`k̄`)}<sub>TC</sub> + ${e(`K`)}<sub>TC</sub>/2) mod ${e(`K`)}<sub>TC</sub>（${e(`p`)}<sub>${e(`i`)}</sub> ∈ {1001, 1003} かつ ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> = 6、または ${e(`n`)}<sub>SRS</sub><sup>cs</sup> ≥ ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>/2）、それ以外 ${e(`k̄`)}<sub>TC</sub></p>`:``}
        <table class="tbl"><thead><tr><th>port</th><th>${e(`n`)}<sub>SRS</sub><sup>cs,${e(`i`)}</sup></th><th>α<sub>${e(`i`)}</sub></th><th>${e(`k`)}<sub>TC</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup></th></tr></thead><tbody>${l}</tbody></table>
        <p class="note">cyclicShiftHopping（Rel-18）は扱わない（${e(`f`)}<sub>csh</sub> = 0）。</p>
      </div>
      <div class="viz"><div class="legend">${r.ports.map((e,t)=>`<span><i style="background:var(${tn[t%4]})"></i>${e.p}</span>`).join(``)}</div><div class="chart" id="c-cs"></div><p class="viz-cap">|DFT(${e(`r`)}<sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>·${e(`r̄`)}<sup>*</sup>)|²（最初の symbol、横軸は ${e(`n`)}<sub>SRS</sub><sup>cs,${e(`i`)}</sup>/${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> に当たる位置）。時間波形では 1 symbol の 1/${e(`K`)}<sub>TC</sub> の周期の中の巡回シフトになる</p></div>
    </div>
  </article>`}function _n({r:t},n){let r=t.derived,i=r.N_ap,a=`拡大: ${e(`k`)} = ${n.win[0]}〜${n.win[0]+n.win[1]-1}（RB ${Math.floor(n.win[0]/12)}〜${Math.floor((n.win[0]+n.win[1]-1)/12)}）`,o=i>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="antenna port">${r.ports.map((e,t)=>`<button type="button" role="radio" aria-checked="${n.port===t}" data-v="${t}">${e.p}</button>`).join(``)}</div>`:``,s=t.grid.kinds[Math.min(n.port,t.grid.kinds.length-1)].includes(5);return`
  <article class="st" id="map" aria-labelledby="map-h">
    ${nn(`map`,`${e(`a`)}<sub>k,l</sub>`,`Mapping to physical resources`,`6.4.1.4.3`,`38.211`,r.transmitted?``:`送らない slot`)}
    <div class="st-b wide">
      <div class="explain">
        <p>系列を ${e(`K`)}<sub>TC</sub> 本おきの subcarrier（comb）に置く。全 port の電力の和が 1 になるよう 1/√${e(`N`)}<sub>ap</sub> を掛ける。</p>
        <p class="eq">${e(`a`)}<sub>${e(`K`)}<sub>TC</sub>${e(`k`)}′ + ${e(`k`)}<sub>0</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>, ${e(`l`)}′ + ${e(`l`)}<sub>0</sub></sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> = (1/√${e(`N`)}<sub>ap</sub><sup>SRS</sup>) β<sub>SRS</sub> ${e(`r`)}<sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>(${e(`k`)}′, ${e(`l`)}′)</p>
        <dl class="vals"><dt>${e(`K`)}<sub>TC</sub></dt><dd>${r.K_TC}</dd><dt>1 symbol の RE</dt><dd>${r.M_sc}（port ごと）</dd><dt>振幅</dt><dd>1/√${i} = ${(1/Math.sqrt(i)).toFixed(3)}（β<sub>SRS</sub> = 1）</dd><dt>grid</dt><dd>14 symbol × ${t.grid.nSc} subcarrier（${r.N_grid_size} RB）</dd></dl>
        ${o?`<p>port を選ぶ: ${o}</p>`:``}
        <div class="legend">
          <span><i style="background:var(--series-2)"></i>この port の SRS</span>
          ${s?`<span><i class="hatch-dmrs"></i>他の port の SRS（この port は 0）</span>`:``}
          <span><i style="background:var(--empty)"></i>空き</span>
        </div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${n.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
        <p class="note">同じ comb の port は同じ RE を使い（濃い色のまま重なる）、巡回シフトだけで分ける。斜線は comb をずらした別の port の RE。β<sub>SRS</sub> は 38.213 の送信電力で決まるが、ここでは 1。BWP は carrier 全体。</p>
      </div>
      <div class="viz grid2">
        <figure><figcaption>slot 全体（port ${r.ports[Math.min(n.port,i-1)].p}）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <figure><figcaption id="gd-cap">${a}</figcaption><div class="chart" id="c-gd"></div></figure>
      </div>
    </div>
  </article>`}function vn({r:t,cfg:n},r){let i=t.derived,a=i.N_ap,o=Math.min(r.port,a-1),s=en(t.cpLengths),c=ln(t.ccdf[o],.001);return`
  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${nn(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>PUSCH と同じく symbol ごとに IFFT して CP を付ける。SRS は low-PAPR 系列を comb に置くので、時間波形の PAPR は DFT-s-OFDM のデータより低い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)} + ${e(`k`)}<sub>0</sub> − ${e(`N`)}<sub>grid</sub><sup>size</sup>${e(`N`)}<sub>sc</sub><sup>RB</sup>/2)Δ${e(`f`)}(${e(`t`)} − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub> − ${e(`t`)}<sub>start,${e(`l`)}</sub>)</sup></p>
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${s.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${$t(i.waveformLength)} サンプル</dd>
          <dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${c===null?`—`:c.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${t.ccdf[o].maxPaprDb.toFixed(1)} dB</dd></dl>
        <p class="note">PSD と CCDF は SRS の symbol（${e(`l`)} = ${i.l0}〜${i.l0+i.N_symb-1}）だけから求める（他の symbol は 0 なので平均を薄めないように）。PSD は ${e(`l`)} = ${i.l0} の SRS の帯域の平均を 0 dB にする。</p>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示する symbol">
          <option value="-1"${r.sym===-1?` selected`:``}>slot 全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（port ${i.ports[o].p}）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF${a>1?`（全 port）`:``}</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function yn(e,t){return[dn(e),fn(e),pn(e),mn(e),hn(e),gn(e),_n(e,t),vn(e,t)].join(`
`)}var bn=[`空き`,`この port の SRS`,``,``,``,`他の port の SRS（この port は 0）`];function xn(e,t){let n=Math.min(t,e.grid.ports.length-1);return{grid:e.grid.ports[n],kind:e.grid.kinds[n],nSc:e.grid.nSc,nSymb:e.grid.nSymb,names:bn,colors:[V(`--empty`),V(`--series-2`),V(`--empty`),V(`--empty`),V(`--empty`),V(`--empty`)],hatch:{5:V(`--series-2`)}}}function Sn(e,{r:t,cfg:n},r=!1){let i=t.derived,a=t.occasions,o=[];a.forEach((e,t)=>e.symbols.forEach(e=>o.push({o:t,s:e})));let{ctx:s,w:c,h:l}=se(e,r?e.clientHeight||56:260),u=r?0:44,d=r?0:34,f=r?0:6,p=t.grid.nSc,m=r?1:6,h=Math.max(a.length-1,0),g=(c-u-m*h)/Math.max(o.length,1),_=l-d-f,v=e=>f+_-e/p*_,y=e=>u+e*g+o[e].o*m,b=n.srs.freqDomainShift*12+i.kRef;s.fillStyle=V(`--empty`),s.fillRect(u,f,c-u,_),s.fillStyle=`#F8DCCD`,s.fillRect(u,v(b+i.m_SRS[0]*12),c-u,v(b)-v(b+i.m_SRS[0]*12));let x=e=>a[e].n_f===n.slot.n_f&&a[e].n_sf===n.slot.n_sf;if(o.forEach(({o:e,s:t},n)=>{let[a,o]=un(t,i);s.fillStyle=V(`--series-2`),s.globalAlpha=x(e)||r?1:.75;let c=v(o+1),l=v(a);s.fillRect(y(n)+ +!r,c,Math.max(g-(r?0:2),1),Math.max(l-c,1.5))}),s.globalAlpha=1,r)return;s.font=`11px ${V(`--sans`)}`,s.fillStyle=V(`--ink-3`),s.textAlign=`right`;let S=p/12;for(let e of[0,Math.round(S/2),S])s.fillText(`RB ${e}`,u-6,Math.min(Math.max(v(e*12)+4,10),f+_));s.textAlign=`center`,a.forEach((e,t)=>{let n=o.findIndex(e=>e.o===t),r=e.symbols.length;if(n<0)return;let i=y(n)+r*g/2;s.fillStyle=x(t)?V(`--ink`):V(`--ink-3`);let c=Math.ceil(a.length/12);a.length===1?e.symbols.forEach((e,t)=>s.fillText(`l = ${e.l}`,y(n+t)+g/2,l-18)):(t%c===0||x(t))&&s.fillText(`${e.n_f}.${e.n_sf}`,i,l-18)}),s.fillStyle=V(`--ink-3`),s.fillText(a.length>1?`SFN.slot（SRS を送る slot）`:`symbol`,u+(c-u)/2,l-3),de(e,(e,t)=>{if(e<u||t>f+_||e<0)return null;let n=o.findIndex((t,n)=>e>=y(n)&&e<y(n)+g);if(n<0)return null;let{o:r,s}=o[n],[c,l]=un(s,i);return`<b>SFN ${a[r].n_f}, slot ${a[r].n_sf}, l = ${s.l}</b><span>n_SRS = ${s.n_SRS}、n_b = ${s.n_b.join(`, `)}</span><span>k = ${c}〜${l}（RB ${Math.floor(c/12)}〜${Math.floor(l/12)}）</span>`})}var Cn=e=>V(e);function wn(e,t,n){let{r}=t,i=r.derived,a=t=>e.querySelector(`#${t}`);a(`t-res`).innerHTML=`<span class="th-t"><div class="mini-strip">${Array.from({length:14},(e,t)=>`<i class="${t>=i.l0&&t<i.l0+i.N_symb?`on`:``}"></i>`).join(``)}</div></span>`,a(`t-slot`).innerHTML=`<span class="th-t"><b>${i.transmitted?`送る`:`送らない`}</b><br><small>${i.resourceType}</small></span>`,a(`t-bw`).innerHTML=`<span class="th-t"><b>${i.m_SRS[t.cfg.srs.freqHopping.b_SRS]} RB</b><br><small>M<sub>sc</sub> ${i.M_sc}</small></span>`,Sn(a(`t-hop`),t,!0),U(a(`t-seq`),r.r[0],{color:Cn(`--series-2`),mini:!0}),a(`t-cs`).innerHTML=`<span class="th-t"><b>${i.N_ap} port</b><br><small>n<sup>cs</sup> ${i.ports.map(e=>e.n_cs_i).join(`,`)}</small></span>`,Ce(a(`t-map`),xn(r,0),`kind`,n.win,()=>{},!0),ge(a(`t-ofdm`),r.waveforms[0])}function Tn(e,{r:t},n,r){let i=xn(t,n.port);Ce(e.querySelector(`#c-g`),i,n.mode,n.win,r,!1,300),we(e.querySelector(`#c-gd`),i,n.mode,n.win,{h:300})}function En(e,t,n,r){let{r:i,cfg:a}=t,o=i.derived,s=t=>e.querySelector(`#${t}`);Sn(s(`c-hop`),t),U(s(`c-r`),i.r[0],{color:Cn(`--series-2`),label:`r`});let c=o.M_sc;W(s(`c-cs`),{x:Float32Array.from({length:c},(e,t)=>t/c),xLabel:`巡回シフト（n_cs,i / n_cs,max）`,yLabel:`電力`,h:220,yMin:0,yMax:1,series:i.delay.map((e,t)=>({name:String(o.ports[t].p),color:Cn(tn[t%4]),y:e})),xFmt:e=>e.toFixed(2),yFmt:e=>e.toFixed(1)}),Tn(e,t,n,r);let l=a.nFft,u=i.cpLengths,d=Math.min(n.port,i.waveforms.length-1),f=i.waveforms[d],p=i.psd[d],m=[],h=0;for(let e of u)m.push(h),h+=e+l;let[g,_]=n.sym<0?[0,f.length/2]:[m[n.sym],u[n.sym]+l],v=n.sym<0?u.map((e,t)=>[m[t],m[t]+e,`CP`]):[[0,u[n.sym],`CP`]],y=e=>Float32Array.from({length:_},(t,n)=>f[2*(g+n)+e]);W(s(`c-t`),{x:Float32Array.from({length:_},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:Cn(`--series-1`),y:y(0)},{name:`Q`,color:Cn(`--series-3`),y:y(1)}],bands:v,xFmt:e=>String(Math.round(e))}),W(s(`c-psd`),{x:Float32Array.from(p.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:Cn(`--series-2`),y:p.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let b=i.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e),x=1e-4;W(s(`c-ccdf`),{x:b.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:x,yMax:1,series:i.ccdf.map((e,t)=>({name:String(o.ports[t].p),color:Cn(tn[t%4]),y:Float32Array.from(b.paprDb,(t,n)=>Math.max(e.prob[n]??0,x))})),xFmt:e=>e.toFixed(0)})}var Dn=60;function On(n){document.title=`SRS シミュレータ — NR PHY`,n.innerHTML=`
  <div class="sim srs">
    <header class="sim-top">
      <div class="sim-title">
        <a class="crumb" href="#/channels?dir=ul">← Protocol stack と channel</a>
        <h1>SRS を 1 slot 送る</h1>
        <p>左で SRS resource を設定すると、系列・周波数ホッピング・RE の配置・波形が C++ コア（WASM）の計算結果でその場で更新される。</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="ghost" data-act="copy">URL をコピー</button>
        <p class="sim-badge">TS 38.211 V19.5.0・38.214 V19.5.0・38.331 V19.4.0</p>
      </div>
    </header>
    <nav class="path" aria-label="信号の流れ">
      ${Qt.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${r===0?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=Ht(location.hash),l=[],u=null,d=null,p=[],g={},_=!1,v=null,y=0,x=0,S=``,C=!1,w={mode:`kind`,win:[0,24],sym:-1,port:0},E=new Map;async function D(){let e=`${c.bw}/${c.scs}`;return E.has(e)||E.set(e,await h(c.bw,c.scs)),E.get(e)??null}let k=()=>p.length>0||Object.keys(g).length>0;function A(){i.querySelector(`.panel`)&&Zt(i,{st:c,base:u,last:d?.r??null,errors:p,bad:g,table:l,busy:_,ms:v}),a.classList.toggle(`stale`,k()&&!!d),n.querySelector(`.path`)?.classList.toggle(`stale`,k()&&!!d),k()?(o.hidden=!1,o.textContent=d?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let j=null;function M(){j?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];j=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st`).forEach(e=>j.observe(e))}let ee=()=>`拡大: ${e(`k`)} = ${w.win[0]}〜${w.win[0]+w.win[1]-1}（RB ${Math.floor(w.win[0]/12)}〜${Math.floor((w.win[0]+w.win[1]-1)/12)}）`,N=e=>{d&&(w.win=[Math.max(0,Math.min(e-12,d.r.grid.nSc-24)),24],P(!1))};function P(e=!0){if(!d)return;let t={r:d.r,cfg:d.cfg};if(e){let e=window.scrollY;a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=yn(t,w),M(),wn(n,t,w),En(n,t,w,N),a.style.minHeight=``,Math.abs(window.scrollY-e)>=1&&window.scrollTo({top:e,behavior:`instant`})}else{let e=a.querySelector(`#gd-cap`);e&&(e.innerHTML=ee()),Tn(n,t,w,N)}}function F(e=Dn){_=!0,clearTimeout(x),x=window.setTimeout(I,e),A()}async function I(){let e=++y;_=!0;let n=await D();if(e!==y||C||!n&&(c.bw=20,c.scs=30,n=await D(),!n||e!==y))return;u=n;for(let e of Nt)e.key in c.ov&&b(T(n,e.path),c.ov[e.key])&&delete c.ov[e.key];history.replaceState(null,``,Vt(c));let r=Rt(n,c),i=performance.now(),a;try{a=await m(r)}catch(e){if(e instanceof t)return;_=!1,p=[{field:``,message:`計算に失敗しました: ${e.message}`}],A();return}if(!(e!==y||C)){if(_=!1,v={worker:a.ms,total:performance.now()-i},a.result.ok){p=[],d={r:a.result,cfg:r};let e=a.result,t=e.derived.symbols[0]?.kGrid[0]??0,n=`${e.grid.nSc}/${t}`;n!==S&&(S=n,w.win=[Math.max(0,Math.min(t,e.grid.nSc-24)),24]),w.win=[Math.min(w.win[0],Math.max(0,e.grid.nSc-24)),Math.min(24,e.grid.nSc)],w.port>=e.derived.N_ap&&(w.port=0),A(),P()}else p=a.result.errors,A()}}function L(e){return e in c.ov?c.ov[e]:u?T(u,Pt[e].path):null}function R(e,t){if(!u)return;zt(c,u,e,t),delete g[e];let n=(e,t)=>{Number(L(e))>=t&&(zt(c,u,e,0),delete g[e])};if(e===`ktc`&&(n(`koff`,Number(t)),n(`ncs`,{2:8,4:12,8:6}[Number(t)]??8)),e===`tsrs`&&n(`toff`,Number(t)),e===`usage`&&t===`nonCodebook`&&(zt(c,u,`nports`,1),delete g.nports),e===`nsym`){let e=Number(t);Number(L(`lofs`))<e-1&&zt(c,u,`lofs`,e-1);let n=Number(L(`rep`));(n>e||e%n!==0)&&zt(c,u,`rep`,e),delete g.lofs,delete g.rep}F()}function te(e){Object.assign(c,e);for(let e of[`grid`,`fft`,`csrs`,`nshift`,`nsf`])delete c.ov[e],delete g[e];F(0)}function z(e){if(!u)return;let t=Rt(u,c),n=10*(t.carrier.subcarrierSpacing/15),r=1024*n,i=t.slot.n_f*n+t.slot.n_sf,a=t.srs.periodicityAndOffset,o=t.srs.resourceType===`aperiodic`||!a||!Jt.includes(a.T_SRS);for(let t=0;t<r&&(i=(i+e+r)%r,!(o||((i-a.T_offset)%a.T_SRS+a.T_SRS)%a.T_SRS===0));t++);zt(c,u,`nf`,Math.floor(i/n)),zt(c,u,`nsf`,i%n),delete g.nf,delete g.nsf,F(0)}let ne=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=O(Pt[n].type,t.value);`err`in r?(g[n]=r.err,A()):R(n,r.v)},B=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)te({bw:+t.value});else if(r===`wsym`)w.sym=+t.value,d&&En(n,d,w,N);else if(r&&Pt[r]){let e=O(Pt[r].type,t.value);`v`in e&&R(r,e.v)}},re=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gport`)w.port=+r.dataset.v,P(!0);else if(e===`gmode`)w.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),P(!1);else if(e===`scs`)te({scs:+r.dataset.v});else if(Pt[e]){let t=O(Pt[e].type,r.dataset.v);`v`in t&&R(e,t.v)}return}let i=t.closest(`[data-reset]`);if(i){let e=i.dataset.reset;delete c.ov[e],delete g[e],F(0);return}if(t.closest(`[data-act=next-occ]`)){z(1);return}if(t.closest(`[data-act=prev-occ]`)){z(-1);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let a=t.closest(`[data-go]`);a&&(e.preventDefault(),n.querySelector(`#${a.dataset.go}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))};s.addEventListener(`input`,ne),s.addEventListener(`change`,B),n.addEventListener(`click`,re);let ie=0,ae=()=>{cancelAnimationFrame(ie),ie=requestAnimationFrame(()=>{d&&(wn(n,d,w),En(n,d,w,N))})};return window.addEventListener(`resize`,ae),(async()=>{l=await f(),C||(i.innerHTML=Xt(l),c=Ht(location.hash),u=await D(),C||(A(),await I()))})(),()=>{C=!0,clearTimeout(x),cancelAnimationFrame(ie),s.removeEventListener(`input`,ne),s.removeEventListener(`change`,B),n.removeEventListener(`click`,re),window.removeEventListener(`resize`,ae),j?.disconnect()}}var kn=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`src`,url:`src`,path:`pucch.resourceSource`,type:`str`},{key:`rc`,url:`rc`,path:`pucch.common.pucch_ResourceCommon`,type:`int`},{key:`ncce0`,url:`cce`,path:`pucch.pdcch.n_CCE_0`,type:`int`},{key:`ncce`,url:`ncce`,path:`pucch.pdcch.N_CCE`,type:`int`},{key:`pri`,url:`pri`,path:`pucch.pdcch.deltaPRI`,type:`int`},{key:`prb`,url:`prb`,path:`pucch.resource.startingPRB`,type:`int`},{key:`hop`,url:`hop`,path:`pucch.resource.intraSlotFrequencyHopping`,type:`bool`},{key:`prb2`,url:`prb2`,path:`pucch.resource.secondHopPRB`,type:`nint`},{key:`start`,url:`st`,path:`pucch.resource.startingSymbolIndex`,type:`int`},{key:`nsym`,url:`ns`,path:`pucch.resource.nrofSymbols`,type:`int`},{key:`ics`,url:`ics`,path:`pucch.resource.initialCyclicShift`,type:`int`},{key:`occ`,url:`occ`,path:`pucch.resource.timeDomainOCC`,type:`int`},{key:`nprb`,url:`nprb`,path:`pucch.resource.nrofPRBs`,type:`int`},{key:`occl`,url:`occl`,path:`pucch.resource.occ_Length`,type:`int`},{key:`occi`,url:`occi`,path:`pucch.resource.occ_Index`,type:`int`},{key:`mcr`,url:`mcr`,path:`pucch.formatConfig.maxCodeRate`,type:`nint`},{key:`adm`,url:`adm`,path:`pucch.formatConfig.additionalDMRS`,type:`bool`},{key:`pi2`,url:`pi2`,path:`pucch.formatConfig.pi2BPSK`,type:`bool`},{key:`gh`,url:`gh`,path:`pucch.common.pucch_GroupHopping`,type:`str`},{key:`hid`,url:`hid`,path:`pucch.common.hoppingId`,type:`nint`},{key:`nid`,url:`nid`,path:`pucch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`sid0`,url:`sid0`,path:`pucch.scramblingID0`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`ack`,url:`ack`,path:`uci.harqAck`,type:`str`},{key:`sr`,url:`sr`,path:`uci.sr`,type:`str`},{key:`csil`,url:`csi`,path:`uci.csi.length`,type:`int`},{key:`csis`,url:`cseed`,path:`uci.csi.seed`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`}],An=Object.fromEntries(kn.map(e=>[e.key,e])),jn=new Map(kn.map(e=>[e.url,e])),Mn=()=>({bw:20,scs:30,fmt:2,ov:{}}),Nn=[`prb2`,`start`,`nsym`,`ics`,`occ`,`nprb`,`occl`,`occi`,`ack`,`sr`,`csil`,`mcr`,`adm`,`pi2`];function Pn(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function Fn(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))Pn(n,An[e].path,r);return n}function In(e,t,n,r){b(T(t,An[n].path),r)?delete e.ov[n]:e.ov[n]=r}var Ln=`#/pucch/sim`;function Rn(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.fmt!==2&&t.set(`fmt`,String(e.fmt));for(let n of kn){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nint`||n.type===`nstr`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):k(n.type,r)))}let n=t.toString();return Ln+(n?`?${n}`:``)}function zn(e){let t=Mn(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`)),a=Number(n.get(`fmt`)??2);Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),[0,1,2,3,4].includes(a)&&(t.fmt=a);for(let[e,r]of n){let n=jn.get(e);if(!n)continue;let i=O(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var Bn=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,Y=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button></div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,Vn=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,Hn=(e,t)=>`<select data-k="${e}">${t.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select>`,Un=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),Wn=[[`0`,`なし`],[`1`,`あり`]],Gn=[128,256,512,1024,2048,4096,8192],Kn=[`0.08`,`0.15`,`0.25`,`0.35`,`0.45`,`0.60`,`0.80`],qn=[[0,12,2,`0`,`0, 3`],[0,12,2,`0`,`0, 4, 8`],[0,12,2,`3`,`0, 4, 8`],[1,10,4,`0`,`0, 6`],[1,10,4,`0`,`0, 3, 6, 9`],[1,10,4,`2`,`0, 3, 6, 9`],[1,10,4,`4`,`0, 3, 6, 9`],[1,4,10,`0`,`0, 6`],[1,4,10,`0`,`0, 3, 6, 9`],[1,4,10,`2`,`0, 3, 6, 9`],[1,4,10,`4`,`0, 3, 6, 9`],[1,0,14,`0`,`0, 6`],[1,0,14,`0`,`0, 3, 6, 9`],[1,0,14,`2`,`0, 3, 6, 9`],[1,0,14,`4`,`0, 3, 6, 9`],[1,0,14,`⌊N/4⌋`,`0, 3, 6, 9`]];function Jn(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="PUCCH のパラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${Bn(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${Y(`grid`,`Grid 幅`,Vn(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${Y(`fft`,`FFT サイズ`,Hn(`fft`,Gn.map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      <div class="row2">
        ${Y(`ofs`,`offsetToCarrier`,Vn(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`})}
        ${Y(`pci`,`PCI`,Vn(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
      </div>
    </section>

    <section>
      <h3>PUCCH resource</h3>
      ${Y(`src`,`決め方`,Bn(`src`,[[`dedicated`,`PUCCH-Resource`],[`common`,`pucch-ResourceCommon`]]))}
      <div class="fd" data-pre="fmt"><div class="fd-h"><span class="fd-l">format</span></div>
        ${Bn(`fmt`,[0,1,2,3,4].map(e=>[String(e),String(e)]))}<p class="fd-hint" id="fmt-hint"></p></div>
      <div data-show="common">
        ${Y(`rc`,`pucch-ResourceCommon（Table 9.2.1-1 の行）`,Hn(`rc`,qn.map((e,t)=>[String(t),`${t}: format ${e[0]}, symbol ${e[1]}〜${e[1]+e[2]-1}, offset ${e[3]}`])))}
        <div class="row2">
          ${Y(`ncce0`,`最初の CCE`,Vn(`ncce0`),{sym:`${e(`n`)}<sub>CCE,0</sub>`})}
          ${Y(`ncce`,`CORESET の CCE 数`,Vn(`ncce`),{sym:`${e(`N`)}<sub>CCE</sub>`})}
        </div>
        ${Y(`pri`,`PUCCH resource indicator`,Hn(`pri`,Un(0,7).map(e=>[String(e),String(e)])),{sym:`Δ<sub>PRI</sub>`})}
      </div>
      <div data-show="dedicated">
        <div class="row2">
          ${Y(`prb`,`startingPRB`,Vn(`prb`))}
          ${Y(`prb2`,`secondHopPRB`,Vn(`prb2`))}
        </div>
        ${Y(`hop`,`intraSlotFrequencyHopping`,Bn(`hop`,Wn))}
        <div class="row2">
          ${Y(`start`,`startingSymbolIndex`,Hn(`start`,Un(0,13).map(e=>[String(e),String(e)])),{sym:`${e(`l`)}′`})}
          ${Y(`nsym`,`nrofSymbols`,Hn(`nsym`,Un(1,14).map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>symb</sub><sup>PUCCH</sup>`})}
        </div>
        <div class="row2" data-show="f01">
          ${Y(`ics`,`initialCyclicShift`,Hn(`ics`,Un(0,11).map(e=>[String(e),String(e)])),{sym:`${e(`m`)}<sub>0</sub>`})}
          ${Y(`occ`,`timeDomainOCC`,Hn(`occ`,Un(0,6).map(e=>[String(e),String(e)])),{sym:e(`i`)})}
        </div>
        <div data-show="f23">${Y(`nprb`,`nrofPRBs`,Hn(`nprb`,Un(1,16).map(e=>[String(e),String(e)])),{sym:`${e(`M`)}<sub>RB</sub><sup>PUCCH</sup>`})}</div>
        <div class="row2" data-show="f4">
          ${Y(`occl`,`occ-Length`,Bn(`occl`,[[`2`,`n2`],[`4`,`n4`]]),{sym:`${e(`N`)}<sub>SF</sub>`})}
          ${Y(`occi`,`occ-Index`,Bn(`occi`,Un(0,3).map(e=>[String(e),`n${e}`])),{sym:e(`n`)})}
        </div>
      </div>
      <div class="slot-strip" id="pucch-strip" aria-hidden="true">${Un(0,13).map(e=>`<i data-l="${e}">${e}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ps-u"></i>UCI</span><span><i class="ps-d"></i>DM-RS</span><span><i class="ps-n"></i>使わない</span></div>
    </section>

    <section data-show="f234">
      <h3>PUCCH-FormatConfig</h3>
      ${Y(`mcr`,`maxCodeRate`,Hn(`mcr`,[[``,`なし（nrofPRBs をすべて使う）`],...Kn.map((e,t)=>[String(t),`${t}: ${e}`])]),{sym:e(`r`)})}
      <div class="row2" data-show="f34">
        ${Y(`adm`,`additionalDMRS`,Bn(`adm`,Wn))}
        ${Y(`pi2`,`pi2BPSK`,Bn(`pi2`,Wn))}
      </div>
    </section>

    <section>
      <h3>UCI</h3>
      ${Y(`ack`,`HARQ-ACK`,Vn(`ack`,`例: 10`),{sym:`${e(`O`)}<sup>ACK</sup>`})}
      ${Y(`sr`,`SR`,Vn(`sr`,`空 = SR の機会なし`),{sym:`${e(`O`)}<sup>SR</sup>`})}
      <div class="row2" data-show="f234">
        ${Y(`csil`,`CSI のビット数`,Vn(`csil`),{sym:`${e(`O`)}<sup>CSI</sup>`})}
        ${Y(`csis`,`CSI の乱数の種`,Vn(`csis`))}
      </div>
    </section>

    <section>
      <h3>系列とスクランブル</h3>
      ${Y(`gh`,`pucch-GroupHopping`,Bn(`gh`,[[`neither`,`neither`],[`enable`,`enable`],[`disable`,`disable`]]))}
      <div class="row2">
        ${Y(`hid`,`hoppingId`,Vn(`hid`,`空 = PCI`),{sym:`${e(`n`)}<sub>ID</sub>`})}
        ${Y(`nsf`,`Slot 番号`,Vn(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
      </div>
      <div class="row2" data-show="f234">
        ${Y(`nid`,`dataScramblingIdentityPUSCH`,Vn(`nid`,`空 = PCI`),{sym:`${e(`n`)}<sub>ID</sub>`})}
        ${Y(`rnti`,`C-RNTI`,Vn(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
      </div>
      <div data-show="f2">${Y(`sid0`,`scramblingID0（DM-RS）`,Vn(`sid0`,`空 = PCI`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}</div>
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}function Yn(e,t){return e(`src`)===`common`?qn[Number(e(`rc`))||0]?.[0]??0:t.fmt}function Xn(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?T(i,An[e].path):null,s=Math.log2(r.scs/15),c=n.last?.derived??null,l=o(`src`)===`common`,u=Yn(o,r),d=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),f=a(`select[data-k=bw]`);f.value=String(r.bw),f.querySelectorAll(`option`).forEach(e=>{e.disabled=!d(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!d(r.bw,+e.dataset.v)}),a(`.seg[data-k=fmt]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===u)),e.disabled=l}),a(`#fmt-hint`).innerHTML=l?`共通の resource では format は Table 9.2.1-1 の行で決まる（いまは format ${u}）`:[`1〜2 symbol、HARQ-ACK / SR 2 ビットまで。系列の巡回シフトだけで送る`,`4〜14 symbol、HARQ-ACK / SR 2 ビットまで。BPSK / QPSK の 1 シンボルを系列に掛けて時間方向に拡散`,`1〜2 symbol、3 ビット以上（UCI を符号化）。QPSK を OFDM のまま置く`,`4〜14 symbol、3 ビット以上。DFT-s-OFDM（transform precoding）`,`4〜14 symbol、3 ビット以上。1 PRB に OCC で複数 UE を多重する DFT-s-OFDM`][u],a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let p=e=>({common:l,dedicated:!l,f01:u<=1,f23:u===2||u===3,f4:u===4,f234:u>=2,f34:u>=3,f2:u===2})[e];t.querySelectorAll(`[data-show]`).forEach(e=>{e.hidden=!p(e.dataset.show)}),a(`[data-fd=occ]`).hidden=u!==1,a(`[data-fd=prb2]`).hidden=o(`hop`)!==!0;let m=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r)};m(`nsym`,(u===0||u===2?Un(1,2):Un(4,14)).map(e=>[String(e),String(e)]));let h=Number(o(`nsym`))||1;m(`start`,Un(0,u===0||u===2?13:10).map(e=>[String(e),String(e),e+h>14])),m(`nprb`,Un(1,16).map(e=>[String(e),String(e),u===3&&![1,2,3,4,5,6,8,9,10,12,15,16].includes(e)])),a(`.seg[data-k=occi]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=+e.dataset.v>=(Number(o(`occl`))||2)});let g=new Map,_=e=>e.replace(/^pucch\.resource\.format\d\./,`pucch.resource.`),v=new Set(Object.values(An).map(e=>e.path)),y={uci:`uci.harqAck`,"uci.csi":`uci.csi.length`,"pucch.n_CCE_0":`pucch.pdcch.n_CCE_0`,"pucch.N_CCE":`pucch.pdcch.N_CCE`,"pucch.deltaPRI":`pucch.pdcch.deltaPRI`,"pucch.formatConfig.maxCodeRate":`pucch.formatConfig.maxCodeRate`},b=[];for(let e of n.errors){let t=_(e.field);!v.has(t)&&y[t]&&(t=y[t]),t===`uci.harqAck`&&e.field===`uci`&&u>=2&&(t=`uci.csi.length`),v.has(t)?g.set(t,[...g.get(t)??[],e.message]):b.push(`${e.field}: ${e.message}`)}let x=a(`#panel-err`);x.hidden=b.length===0,x.textContent=b.join(` / `);let S={nsf:`0〜${10*2**s-1}。group / sequence hopping と cyclic shift hopping、DM-RS の系列が slot で変わる`,src:l?`PUCCH-Config が無い初期アクセス（Msg4 の HARQ-ACK など）。38.213 9.2.1`:`専用の PUCCH-Resource（PUCCH-Config）。resource set と PRI での選択は済んでいるとする`,ack:u<=1?`0〜2 ビット（"" で HARQ-ACK なし）`:`HARQ-ACK のビット（a の先頭）`,sr:u<=1?`"" = SR の機会なし、"1" = positive、"0" = negative`:`⌈log₂(K+1)⌉ ビットの SR フィールド（HARQ-ACK の後ろ）`,prb:`BWP の中の PRB 番号（BWP = carrier）`,hop:`1 つ目の hop は ⌊N/2⌋ symbol（38.211 6.3.2.1）`,gh:`neither: 固定、enable: group hopping（u）、disable: sequence hopping（v）`,mcr:`38.213 9.2.3 / 9.2.5: format 2 / 3 は、この符号化率に収まる最小の PRB 数 M<sub>RB,min</sub> だけ使う`,ncce0:l?`${e(`r`)}<sub>PUCCH</sub> = ⌊2${e(`n`)}<sub>CCE,0</sub>/${e(`N`)}<sub>CCE</sub>⌋ + 2Δ<sub>PRI</sub>${c&&c.common?` = ${c.r_PUCCH}`:``}`:``};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=An[t],a=t in r.ov,s=n.bad[t]??g.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in S&&(u.innerHTML=S[t]),u.hidden=!!s||!u.innerHTML;let d=o(t),f=e.querySelector(`input, select`);f&&(f!==document.activeElement&&!(t in n.bad)&&(f.value=k(i.type,d)),f instanceof HTMLSelectElement&&![...f.options].some(e=>e.value===f.value)&&(f.add(new Option(`${d}（範囲外）`,String(d))),f.value=String(d))),e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===k(i.type,d))))}let C=c?c.startSymbol:Number(o(`start`))||0,w=c?c.nSymb:h,E=new Set;c&&c.symbols.forEach(e=>{e.dmrs&&E.add(e.lSlot)}),a(`#pucch-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l,n=t>=C&&t<C+w;e.className=n?E.has(t)?`ps-d`:`ps-u`:`ps-n`,n&&c&&c.nHop0<c.nSymb&&t===C+c.nHop0&&e.classList.add(`hop-start`)});let D=[];if(c&&(D.push([`format`,`${c.format}${c.common?`（Table 9.2.1-1 の行 ${c.commonIndex}）`:``}`]),D.push([`PRB（hop 1 / 2）`,c.nHop0<c.nSymb?`${c.prb[0]} / ${c.prb[1]}`:String(c.prb[0])]),D.push([`${e(`l`)}′ / ${e(`N`)}<sub>symb</sub>`,`${c.startSymbol} / ${c.nSymb}`]),c.format<=1&&D.push([`${e(`m`)}<sub>0</sub> / ${e(`m`)}<sub>cs</sub>`,`${c.m0} / ${c.m_cs}`]),c.format>=2&&(D.push([`${e(`M`)}<sub>RB</sub>`,`${c.nPrb}${c.nPrb===c.nPrbConfigured?``:`（nrofPRBs ${c.nPrbConfigured}）`}`]),D.push([`${e(`A`)} / ${e(`E`)}<sub>tot</sub>`,`${n.last.coding.A} / ${c.E_tot}`]),D.push([`符号`,n.last.coding.polar?`Polar（${e(`C`)} = ${n.last.coding.C}）`:n.last.coding.A<=2?`繰り返し`:`(32, K) 符号`])),D.push([`送信`,c.transmit?`する`:`しない（送る UCI が無い）`]),D.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`])),n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;D.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`])}a(`#derived`).innerHTML=D.length?D.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var Zn=[[`res`,`PRB`,`PUCCH resource`],[`uci`,e(`a`),`UCI`],[`code`,e(`g`),`Channel coding`],[`scr`,e(`d`),`Scrambling・Mod.`],[`seq`,`α<sub>l</sub>`,`Sequence`],[`spr`,e(`z`),`Spreading・TP`],[`dmrs`,e(`r`),`DM-RS`],[`map`,`${e(`a`)}<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],Qn=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `),$n=e=>`<sub>${e}</sub>`,er=[`format 0`,`format 1`,`format 2`,`format 3`,`format 4`];function tr(e,t,n,r,i=`38.211`,a=``){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${a?`<span class="skip">${a}</span>`:``}<span class="cl">${i} ${r}</span></header>`}function nr(e,t,n,r,i,a,o){return`
  <article class="st skipped" id="${e}" aria-labelledby="${e}-h">
    ${tr(e,t,n,r,i,`${er[a]} では使わない`)}
    <div class="st-b one"><div class="explain"><p>${o}</p></div></div>
  </article>`}function rr(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}function ir(e,t,n=()=>``,r=32,i=0){let a=Math.min(t.length,i+r);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from({length:Math.max(a-i,0)},(e,r)=>{let a=i+r,o=t[a],s=o===3?`y`:o===2?`x`:String(o);return`<i class="${o===1?`one`:``}${o>=2?` ph`:``} ${n(a,o)}">${s}</i>`}).join(``)}</span></div>`}var ar=(e,t=32)=>e>t?`<p class="viz-cap">先頭 ${t} 個（全 ${Qn(e)} 個）</p>`:``;function or({r:t}){let n=t.derived,r=n.format,i=n.nHop0<n.nSymb,a=[[`0`,`1 – 2`,`≤ 2`],[`1`,`4 – 14`,`≤ 2`],[`2`,`1 – 2`,`> 2`],[`3`,`4 – 14`,`> 2`],[`4`,`4 – 14`,`> 2`]].map((e,t)=>`<tr${t===r?` class="hl"`:``}><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td></tr>`).join(``),o=n.common?`
        <p>PUCCH-Config がまだ無い初期アクセスでは、SIB1 の <i>pucch-ResourceCommon</i> が Table 9.2.1-1 の行を選び、DCI の PRI と PDCCH の最初の CCE から 16 個の resource の 1 つを決める。</p>
        <p class="eq">${e(`r`)}<sub>PUCCH</sub> = ⌊2${e(`n`)}<sub>CCE,0</sub>/${e(`N`)}<sub>CCE</sub>⌋ + 2Δ<sub>PRI</sub> = ${n.r_PUCCH}</p>
        <p class="eq">${n.r_PUCCH<8?`1 つ目の hop の PRB = ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> + ⌊${e(`r`)}<sub>PUCCH</sub>/${e(`N`)}<sub>CS</sub>⌋、2 つ目 = ${e(`N`)}<sub>BWP</sub><sup>size</sup> − 1 − ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> − ⌊${e(`r`)}<sub>PUCCH</sub>/${e(`N`)}<sub>CS</sub>⌋`:`1 つ目の hop の PRB = ${e(`N`)}<sub>BWP</sub><sup>size</sup> − 1 − ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> − ⌊(${e(`r`)}<sub>PUCCH</sub> − 8)/${e(`N`)}<sub>CS</sub>⌋、2 つ目 = ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> + ⌊(${e(`r`)}<sub>PUCCH</sub> − 8)/${e(`N`)}<sub>CS</sub>⌋`}</p>
        <p class="eq-num">行 ${n.commonIndex}: format ${r}、symbol ${n.startSymbol}〜${n.startSymbol+n.nSymb-1}、${e(`RB`)}<sub>BWP</sub><sup>offset</sup> = ${n.rbOffset}、initial CS の組 {${n.csSet.join(`, `)}}（${e(`N`)}<sub>CS</sub> = ${n.N_CS}）→ PRB ${n.prb[0]} / ${n.prb[1]}、${e(`m`)}<sub>0</sub> = ${n.m0}</p>
        <p class="note">${n.r_PUCCH<8?`⌊r/8⌋ = 0 は下端から上端へ`:`⌊r/8⌋ = 1 は上端から下端へ`} hop する。共通の resource は interlace なしなら常に周波数ホッピング、OCC は index 0。</p>`:`<p>専用の <i>PUCCH-Resource</i> が PRB・symbol・format のパラメータを持つ。DCI の PRI で resource set の中から 1 つを選ぶ手順（9.2.3）は済んでいるとして、選ばれた resource を使う。</p>`;return`
  <article class="st" id="res" aria-labelledby="res-h">
    ${tr(`res`,`PRB`,`PUCCH resource`,`9.2.1, 9.2.2 / 38.211 6.3.2.1`,`38.213`)}
    <div class="st-b">
      <div class="explain">
        <p>PUCCH は UE が上りの制御情報 UCI（HARQ-ACK・SR・CSI）を送る channel。長さ（symbol 数）と運ぶビット数で 5 つの format に分かれる。</p>
        <table class="tbl"><thead><tr><th>format</th><th>${e(`N`)}<sub>symb</sub><sup>PUCCH</sup></th><th>ビット数</th></tr></thead><tbody>${a}</tbody></table>
        ${o}
        <dl class="vals">
          <dt>symbol</dt><dd>${e(`l`)}′ = ${n.startSymbol} から ${n.nSymb} symbol</dd>
          <dt>周波数ホッピング</dt><dd>${i?`あり（1 つ目の hop は ⌊${n.nSymb}/2⌋ = ${n.nHop0} symbol）`:n.hopping?`なし（1 symbol なので hop しない）`:`なし`}</dd>
          <dt>PRB</dt><dd>${i?`${n.prb[0]} → ${n.prb[1]}`:n.prb[0]}（${n.nPrb} PRB${n.nPrb===n.nPrbConfigured?``:`、nrofPRBs = ${n.nPrbConfigured} のうち`}）</dd>
        </dl>
        <p class="note">PUCCH は帯域の両端に置き、hop で周波数ダイバーシチを得るのが普通（PUSCH の帯域を真ん中に連続して残せる）。BWP は carrier 全体とみなす。</p>
      </div>
      <div class="viz">
        <div class="chart" id="c-res"></div>
        <p class="viz-cap">slot（横 14 symbol）× BWP（縦 ${n.N_grid_size} RB）の中の PUCCH。濃い色 = UCI、薄い色 = DM-RS</p>
      </div>
    </div>
  </article>`}function sr({r:t}){let n=t.derived,r=n.format,i=n.harqAck.join(``),a=n.sr.join(``);if(r===0){let t=n.sr.length===1&&n.sr[0]===1,r=n.O_ACK===0?``:n.O_ACK===1?`<table class="tbl"><thead><tr><th>HARQ-ACK</th><th>0</th><th>1</th></tr></thead><tbody><tr><td>${e(`m`)}<sub>cs</sub>${t?`（positive SR）`:``}</td><td>${t?3:0}</td><td>${t?9:6}</td></tr></tbody></table>`:`<table class="tbl"><thead><tr><th>HARQ-ACK</th><th>{0, 0}</th><th>{0, 1}</th><th>{1, 1}</th><th>{1, 0}</th></tr></thead><tbody><tr><td>${e(`m`)}<sub>cs</sub>${t?`（positive SR）`:``}</td><td>${+!!t}</td><td>${t?4:3}</td><td>${t?7:6}</td><td>${t?10:9}</td></tr></tbody></table>`;return`
  <article class="st" id="uci" aria-labelledby="uci-h">
    ${tr(`uci`,e(`m`)+$n(`cs`),`UCI → 巡回シフト`,`9.2.3, 9.2.4, 9.2.5.1`,`38.213`,n.transmit?``:`送らない`)}
    <div class="st-b">
      <div class="explain">
        <p>format 0 はビットを変調しない。送りたい値ごとに系列の巡回シフト ${e(`m`)}<sub>cs</sub> を変え、gNB はどのシフトの系列が届いたかで値を知る（12 通りのシフトは互いに直交）。</p>
        <dl class="vals"><dt>HARQ-ACK</dt><dd>${i||`—`}（${n.O_ACK} ビット）</dd><dt>SR</dt><dd>${a===``?`機会なし`:a===`1`?`positive`:`negative`}</dd></dl>
        ${r}
        <p class="eq-num">${n.transmit?`→ ${e(`m`)}<sub>cs</sub> = ${n.m_cs}${n.O_ACK===0?`（SR だけ: 9.2.4 で 0）`:``}`:`HARQ-ACK が無く SR も negative なので、PUCCH を送らない（9.2.4: positive SR のときだけ送る）`}</p>
        <p class="note">${e(`m`)}<sub>0</sub> = ${n.m0}（initialCyclicShift）。HARQ-ACK の値どうしはシフトを 6（1 ビット）か 3（2 ビット）離して、受信側で間違えにくくしている。positive SR はさらに 3 / 1 ずらした別の組を使う（Table 9.2.5-1 / -2）。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-wheel"></div><p class="viz-cap">12 個の巡回シフト（${e(`m`)}<sub>0</sub> からの相対値）。● = 送る値、○ = 他の値に使うシフト</p></div>
    </div>
  </article>`}if(r===1)return`
  <article class="st" id="uci" aria-labelledby="uci-h">
    ${tr(`uci`,e(`b`),`UCI → b`,`9.2.3, 9.2.4`,`38.213`,n.transmit?``:`送らない`)}
    <div class="st-b">
      <div class="explain">
        <p>format 1 は 1〜2 ビットの HARQ-ACK をそのまま ${e(`b`)}(0), ${e(`b`)}(1) にする。符号化はしない。SR だけを送るときは ${e(`b`)}(0) = 0（9.2.4）。</p>
        <dl class="vals"><dt>HARQ-ACK</dt><dd>${i||`—`}（${n.O_ACK} ビット）</dd><dt>SR</dt><dd>${a===``?`機会なし`:a===`1`?`positive`:`negative`}</dd><dt>${e(`b`)}</dt><dd>${n.b.join(` `)||`—`}（${e(`M`)}<sub>bit</sub> = ${n.b.length}）</dd></dl>
        ${n.transmit?``:`<p class="eq-num">送るビットが無いので PUCCH を送らない</p>`}
        <p class="note">positive SR と HARQ-ACK が重なると、HARQ-ACK を SR 用の resource で送る（9.2.5.1。resource の選択はここでは扱わない）。</p>
      </div>
      <div class="viz">${ir(e(`b`),n.b)}</div>
    </div>
  </article>`;let o=t.coding.A;return`
  <article class="st" id="uci" aria-labelledby="uci-h">
    ${tr(`uci`,e(`a`),`UCI bit sequence`,`6.3.1.1`,`38.212`)}
    <div class="st-b">
      <div class="explain">
        <p>format 2 / 3 / 4 は、HARQ-ACK・SR・CSI をこの順につないだ 1 本のビット列 ${e(`a`)} を符号化して送る（CSI は Part 2 なしとする）。</p>
        <p class="eq">${e(`a`)} = ${e(`õ`)}<sup>ACK</sup> ‖ ${e(`õ`)}<sup>SR</sup> ‖ CSI, &nbsp;${e(`A`)} = ${e(`O`)}<sup>ACK</sup> + ${e(`O`)}<sup>SR</sup> + ${e(`O`)}<sup>CSI</sup></p>
        <p class="eq-num">= ${n.O_ACK} + ${n.O_SR} + ${n.O_CSI} = ${o}</p>
        <p class="note">SR は ⌈log₂(${e(`K`)}+1)⌉ ビットのフィールドで、どの SR 設定が positive かを表す（9.2.5.1）。CSI のビットは乱数で作る（中身の意味は 38.214 / Table 6.3.1.1.2-x。ここでは扱わない）。</p>
      </div>
      <div class="viz b212">
        ${ir(e(`a`),t.a,e=>e<n.O_ACK?`k-ack`:e<n.O_ACK+n.O_SR?`k-sr`:`k-csi`,64)}${ar(t.a.length,64)}
        <div class="legend"><span><i class="k-ack"></i>HARQ-ACK</span><span><i class="k-sr"></i>SR</span><span><i class="k-csi"></i>CSI</span></div>
      </div>
    </div>
  </article>`}function cr(e){return`<div class="legend"><span><i class="pm-f"></i>凍結（0）</span><span><i class="pm-t"></i>rate matching で凍結（Q̄<sub>F,tmp</sub>）</span><span><i class="pm-i"></i>情報ビット</span>${e.nPC?`<span><i class="pm-p"></i>parity check</span>`:``}</div>`}function lr({r:t,cfg:n},r){let i=t.derived,a=i.format,o=t.coding;if(a<=1)return nr(`code`,e(`g`),`Channel coding`,`6.3.1`,`38.212`,a,a===0?`format 0 は送る値を系列の巡回シフトの選び方で表すので、チャネル符号化はない。`:`format 1 は 1〜2 ビットをそのまま BPSK / QPSK の 1 シンボルにするので、チャネル符号化はない。`);let s=n.pucch.formatConfig,c=i.nSF,l=a===2?16:i.Q_m===1?12:24,u=`<p class="eq">${e(`E`)}<sub>tot</sub> = ${l}·${e(`N`)}<sub>symb,UCI</sub>·${e(`N`)}<sub>PRB</sub>${c>1?`/${e(`N`)}<sub>SF</sub>`:``}${a===2?``:`（${i.Q_m===1?`π/2-BPSK`:`QPSK`}）`}</p>
        <p class="eq-num">= ${l}·${i.nSymbUci}·${i.nPrb}${c>1?`/${c}`:``} = ${i.E_tot}${a===2?`（1 PRB の 12 RE のうち DM-RS の 4 を除く 8 RE × QPSK 2 ビット）`:``}</p>`,d=i.maxCodeRate100?`<p>${e(`M`)}<sub>RB</sub> は 9.2.3 / 9.2.5 で、符号化率が maxCodeRate ${e(`r`)} = ${Kn[s.maxCodeRate??0]} 以下に収まる最小の PRB 数 ${e(`M`)}<sub>RB,min</sub> にする:</p>
        <p class="eq">(${e(`O`)}<sub>UCI</sub> + ${e(`O`)}<sub>CRC</sub>) ≤ ${e(`M`)}<sub>RB,min</sub>·${e(`N`)}<sub>sc,ctrl</sub><sup>RB</sup>·${e(`N`)}<sub>symb-UCI</sub>·${e(`Q`)}<sub>m</sub>·${e(`r`)}</p>
        <p class="eq-num">${o.A} + ${i.O_CRC} = ${o.A+i.O_CRC} ≤ ${e(`M`)}·${a===2?8:12}·${i.nSymbUci}·${i.Q_m}·${Kn[s.maxCodeRate??0]} → ${e(`M`)}<sub>RB,min</sub> = ${i.nPrb}${a===3&&i.nPrb!==i.nPrbConfigured?`（format 3 は 2<sup>α2</sup>3<sup>α3</sup>5<sup>α5</sup> に切り上げ）`:``}（nrofPRBs = ${i.nPrbConfigured}）</p>`:``;if(!o.polar){let n=o.A===1?`${e(`K`)} = 1: [${e(`c`)}<sub>0</sub> ${e(`y`)}]（Table 5.3.3.1-1、${e(`Q`)}<sub>m</sub> = 2）`:o.A===2?`${e(`K`)} = 2: [${e(`c`)}<sub>0</sub> ${e(`c`)}<sub>1</sub> ${e(`c`)}<sub>2</sub> ${e(`c`)}<sub>0</sub> ${e(`c`)}<sub>1</sub> ${e(`c`)}<sub>2</sub>]、${e(`c`)}<sub>2</sub> = ${e(`c`)}<sub>0</sub> ⊕ ${e(`c`)}<sub>1</sub>（Table 5.3.3.2-1）`:`3 ≤ ${e(`K`)} ≤ 11: (32, ${e(`K`)}) 符号 ${e(`d`)}<sub>${e(`i`)}</sub> = (Σ<sub>${e(`k`)}</sub> ${e(`c`)}<sub>${e(`k`)}</sub>${e(`M`)}<sub>${e(`i`)},${e(`k`)}</sub>) mod 2（Table 5.3.3.3-1 の基底。Reed–Muller 符号の仲間）`;return`
  <article class="st" id="code" aria-labelledby="code-h">
    ${tr(`code`,e(`g`),`Channel coding（小ブロック）`,`6.3.1.2.2 → 5.3.3, 6.3.1.4.2 → 5.4.3`,`38.212`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`A`)} = ${o.A} ≤ 11 なので CRC を付けず、短い符号で符号化する。</p>
        <p class="eq">${n}</p>
        <p>レートマッチングは符号語を巡回して並べるだけ: ${e(`f`)}<sub>${e(`k`)}</sub> = ${e(`d`)}<sub>${e(`k`)} mod ${e(`N`)}</sub>、${e(`k`)} = 0..${e(`E`)} − 1。</p>
        ${u}${d}
        ${o.A<=2?`<p class="note">${e(`y`)} は placeholder: 38.211 のスクランブルで「直前のスクランブル後のビット」にする。QPSK の 2 ビットが同じ値になり、点が対角線上の 2 点だけになる（BPSK と同じユークリッド距離）。</p>`:``}
      </div>
      <div class="viz b212">
        ${ir(e(`c`),t.a)}
        ${ir(e(`d`),o.d)}${ar(o.d.length)}
        ${ir(e(`g`),t.g)}${ar(t.g.length)}
        <p class="viz-cap">${e(`N`)} = ${o.N} → ${e(`E`)} = ${i.E_tot}（${(i.E_tot/o.N).toFixed(2)} 周）</p>
      </div>
    </div>
  </article>`}let f=o.blocks[Math.min(r.cb,o.blocks.length-1)],p=f.E>=f.N?`repetition（E ≥ N）`:f.puncturing?`puncturing（K/E ≤ 7/16: 先頭を捨てる）`:`shortening（K/E > 7/16: 末尾を捨てる）`,m=o.C>1?`<div class="seg" role="radiogroup" data-k="cb">${o.blocks.map((e,t)=>`<button type="button" role="radio" aria-checked="${t===r.cb}" data-v="${t}">CB ${t}</button>`).join(``)}</div>`:``;return`
  <article class="st" id="code" aria-labelledby="code-h">
    ${tr(`code`,e(`g`),`Channel coding（Polar）`,`6.3.1.2.1 → 5.2.1, 6.3.1.3.1 → 5.3.1, 6.3.1.4.1 → 5.4.1`,`38.212`)}
    <div class="st-b wide">
      <div class="explain">
        <p>${e(`A`)} = ${o.A} ≥ 12 なので、CRC を付けて Polar 符号で符号化する（DCI・BCH と同じ符号。UCI では入力の interleave なし、n<sub>max</sub> = 10）。</p>
        ${u}${d}
        <p class="eq">${e(`L`)} = ${o.A>=20?`11（A ≥ 20、CRC11）`:`6（12 ≤ A ≤ 19、CRC6）`}, &nbsp;${e(`C`)} = ${o.C}${o.I_seg?`（A ≥ 1013、または A ≥ 360 かつ E ≥ 1088 で 2 分割。${e(`A`)}′ = ${o.Aprime}）`:``}</p>
        <p class="eq-num">${e(`K`)}<sub>${e(`r`)}</sub> = ${o.Aprime/o.C} + ${o.L} = ${f.K}、${e(`E`)}<sub>${e(`r`)}</sub> = ⌊${i.E_tot}/${o.C}⌋ = ${f.E}</p>
        <p>符号長 ${e(`N`)} = 2<sup>${e(`n`)}</sup> は ${e(`E`)} と ${e(`K`)} から決める（符号化率 1/8 以上、${e(`n`)} ≤ 10）:</p>
        <p class="eq-num">${e(`N`)} = ${f.N}、${p}</p>
        <p>${e(`N`)} 個のビット位置のうち、信頼度の高い ${e(`K`)} + ${e(`n`)}<sub>PC</sub> = ${f.K+f.nPC} 個に情報を載せ、残りは 0 に凍結する（Table 5.3.1.2-1 の信頼度順）。${f.nPC?`${e(`K`)} = ${f.K} は 18〜25 なので parity check ビットを ${f.nPC} 個入れる（${e(`n`)}<sub>PC</sub><sup>wm</sup> = ${f.nPCwm}${f.nPCwm?`: ${e(`E`)} − ${e(`K`)} + 3 > 192 で、1 個は行の重みが最小の位置`:``}）。`:``}</p>
        <p class="eq">${e(`d`)} = ${e(`u`)}${e(`G`)}<sub>${e(`N`)}</sub>, &nbsp;${e(`G`)}<sub>${e(`N`)}</sub> = [1 0; 1 1]<sup>⊗${e(`n`)}</sup></p>
        <p>レートマッチングは sub-block interleave（32 ブロック）→ 巡回バッファから ${e(`E`)} 個 → 三角形の interleave（${e(`I`)}<sub>BIL</sub> = 1）。</p>
        ${m}
      </div>
      <div class="viz b212">
        <figure><figcaption>Polar の ${e(`u`)} のビット位置（${e(`N`)} = ${f.N}、左上から 0, 1, …、1 行 32 個）</figcaption><div class="chart" id="c-polar"></div>${cr(f)}</figure>
        ${ir(e(`c`),f.c,e=>e>=f.K-o.L?`par`:``)}
        ${ir(e(`d`),f.d)}
        ${ir(e(`f`),f.f)}${ar(f.f.length)}
      </div>
    </div>
  </article>`}function ur({r:t}){let n=t.derived,r=n.format;if(r===0)return nr(`scr`,e(`d`),`Scrambling と変調`,`6.3.2`,`38.211`,r,`format 0 は系列そのものを送るので、スクランブルも変調もない。`);if(r===1){let r=pe(t.d[0],t.d[1]);return`
  <article class="st" id="scr" aria-labelledby="scr-h">
    ${tr(`scr`,e(`d`)+`(0)`,`Modulation`,`6.3.2.4.1 → 5.1`,`38.211`,n.transmit?``:`送らない`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`M`)}<sub>bit</sub> = ${n.b.length} なので ${n.b.length===1?`BPSK`:`QPSK`} で 1 シンボル ${e(`d`)}(0) にする。スクランブルはない（系列と OCC で UE を分ける）。</p>
        <p class="eq">${n.b.length===1?`${e(`d`)}(0) = (1/√2)[(1 − 2${e(`b`)}(0)) + ${e(`j`)}(1 − 2${e(`b`)}(0))]（5.1.2）`:`${e(`d`)}(0) = (1/√2)[(1 − 2${e(`b`)}(0)) + ${e(`j`)}(1 − 2${e(`b`)}(1))]（5.1.3）`}</p>
        <p class="eq-num">${e(`b`)} = ${n.b.join(` `)} → ${e(`d`)}(0) = ${n.transmit?r:`—`}</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div><p class="viz-cap">${e(`d`)}(0)。この 1 点を、次のステップで全 RE の系列に掛ける</p></div>
    </div>
  </article>`}let i=n.n_RNTI*32768+n.n_ID_data,a=n.Q_m===1;return`
  <article class="st" id="scr" aria-labelledby="scr-h">
    ${tr(`scr`,e(`d`),`Scrambling と modulation`,r===2?`6.3.2.5.1, 6.3.2.5.2`:`6.3.2.6.1, 6.3.2.6.2`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        <p>符号化ビットを UE ごとの擬似乱数 ${e(`c`)}(${e(`i`)}) でスクランブルし、${a?`π/2-BPSK`:`QPSK`} で変調する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2、placeholder ${e(`y`)} なら ${e(`b̃`)}(${e(`i`)}) = ${e(`b̃`)}(${e(`i`)} − 1)</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub>·2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.n_RNTI}·32768 + ${n.n_ID_data} = ${Qn(i)}（${e(`n`)}<sub>ID</sub> は dataScramblingIdentityPUSCH、無ければ PCI）</p>
        <dl class="vals"><dt>${e(`M`)}<sub>bit</sub></dt><dd>${n.E_tot}</dd><dt>${e(`M`)}<sub>symb</sub></dt><dd>${t.d.length/2}（${a?`= `+e(`M`)+`<sub>bit</sub>`:e(`M`)+`<sub>bit</sub>/2`}）</dd></dl>
        ${a?`<p class="note">π/2-BPSK（pi2BPSK）は 1 シンボルおきに 90° 回す BPSK。DFT 後の PAPR が QPSK より低く、セル端の UE に向く（format 3 / 4 だけ）。</p>`:``}
      </div>
      <div class="viz b212">
        ${ir(e(`b`),t.g)}
        ${ir(e(`c`),t.scramble)}
        ${ir(e(`b̃`),t.btilde)}${ar(t.g.length)}
        <div class="chart sq" id="c-d"></div><p class="viz-cap">${e(`d`)}（${a?`π/2-BPSK: 偶数番目は 45° / 225°、奇数番目は 135° / 315°`:`QPSK`}）</p>
      </div>
    </div>
  </article>`}function dr({r:t,cfg:n}){let r=t.derived,i=r.format;if(i===2)return nr(`seq`,`α<sub>l</sub>`,`Sequence と cyclic shift hopping`,`6.3.2.2`,`38.211`,i,`format 2 は low-PAPR 系列を使わない（データは QPSK をそのまま置き、DM-RS は Gold 系列の QPSK。下の DM-RS 参照）。`);let a=n.pucch.common.pucch_GroupHopping,o=(i>=3?r.symbols.filter(e=>e.dmrs):r.symbols).map(e=>`<tr><td>${e.lSlot}</td><td>${e.hop}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td><td>${e.n_cs}</td><td>${e.cs}</td></tr>`).join(``),s=i===3?r.nPrb*12:12,c=a===`neither`?`${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0`:a===`enable`?`${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup>${e(`c`)}(8(2${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`n`)}<sub>hop</sub>) + ${e(`m`)})) mod 30, ${e(`v`)} = 0、${e(`c`)}<sub>init</sub> = ⌊${e(`n`)}<sub>ID</sub>/30⌋`:`${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = ${e(`c`)}(2${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`n`)}<sub>hop</sub>)、${e(`c`)}<sub>init</sub> = 2<sup>5</sup>⌊${e(`n`)}<sub>ID</sub>/30⌋ + (${e(`n`)}<sub>ID</sub> mod 30)`;return`
  <article class="st" id="seq" aria-labelledby="seq-h">
    ${tr(`seq`,`α<sub>l</sub>`,`Sequence と cyclic shift hopping`,`6.3.2.2 → 5.2.2`)}
    <div class="st-b">
      <div class="explain">
        <p>${i>=3?`format 3 / 4 の DM-RS`:`format ${i} の ${i===1?`データと DM-RS`:`系列`}`}には、PUSCH の DFT-s-OFDM の DM-RS・SRS と同じ low-PAPR 系列 ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>（δ = 0、長さ ${s}）を使う。隣のセルとぶつからないよう、系列グループ ${e(`u`)} と巡回シフト α を slot・symbol ごとに変える。</p>
        <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub> + ${e(`f`)}<sub>ss</sub>) mod 30, &nbsp;${e(`f`)}<sub>ss</sub> = ${e(`n`)}<sub>ID</sub> mod 30 = ${r.n_ID%30}</p>
        <p class="eq-num">pucch-GroupHopping = ${a}: ${c}${r.nHop0<r.nSymb?`。`+e(`n`)+`<sub>hop</sub> は hop の番号`:``}</p>
        <p class="eq">α<sub>${e(`l`)}</sub> = (2π/12)((${e(`m`)}<sub>0</sub> + ${e(`m`)}<sub>cs</sub> + ${e(`n`)}<sub>cs</sub>(${e(`n`)}<sub>s,f</sub><sup>μ</sup>, ${e(`l`)} + ${e(`l`)}′)) mod 12)</p>
        <p class="eq-num">${e(`n`)}<sub>cs</sub> = Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup>${e(`c`)}(8·14${e(`n`)}<sub>s,f</sub><sup>μ</sup> + 8(${e(`l`)} + ${e(`l`)}′) + ${e(`m`)})、${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub> = ${r.n_ID}（hoppingId、無ければ PCI）。${e(`m`)}<sub>0</sub> = ${r.m0}${i===4?`（Table 6.4.1.3.3.1-1: OCC の n から）`:i===3?`（format 3 は 0）`:``}、${e(`m`)}<sub>cs</sub> = ${r.m_cs}</p>
        <table class="tbl"><thead><tr><th>${e(`l`)}</th><th>hop</th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th><th>${e(`n`)}<sub>cs</sub></th><th>cs</th></tr></thead><tbody>${o}</tbody></table>
        ${s<72&&a===`disable`?`<p class="note">長さ ${s} &lt; 72 の基底系列は ${e(`v`)} = 0 の 1 本しかない（5.2.2）ので、${e(`v`)} は系列に効かない${s<36?`（長さ 12 / 24 は表の系列で、そもそも v を使わない）`:`（解釈: v = 0 の系列を使う）`}。</p>`:``}
      </div>
      <div class="viz"><div class="chart" id="c-cs"></div><p class="viz-cap">symbol ごとの巡回シフト cs = 12α<sub>${e(`l`)}</sub>/2π（${i>=3?`DM-RS の symbol`:`PUCCH の symbol`}）</p></div>
    </div>
  </article>`}function fr({r:t}){let n=t.derived,r=n.format;if(r===0)return nr(`spr`,e(`z`),`Spreading と transform precoding`,`6.3.2`,`38.211`,r,`format 0 は 1〜2 symbol の系列だけで、時間方向の拡散も DFT もない。`);if(r===2)return nr(`spr`,e(`z`),`Spreading と transform precoding`,`6.3.2.5.2A`,`38.211`,r,`format 2 は OFDM（CP-OFDM）のまま QPSK を置く。拡散（occ-Length）は interlace のときだけで、ここでは扱わない（N<sub>SF</sub> = 1）。`);if(r===1){let r=n.f1NSF.map((e,t)=>`<tr><td>${n.f1NSF.length>1?`m′ = ${t}`:`なし`}</td><td>${e.data}</td><td>${e.dmrs}</td></tr>`).join(``);return`
  <article class="st" id="spr" aria-labelledby="spr-h">
    ${tr(`spr`,e(`z`),`Sequence modulation と時間方向の OCC`,`6.3.2.4.1`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`d`)}(0) を長さ 12 の系列に掛け（${e(`y`)}(${e(`n`)}) = ${e(`d`)}(0)${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α)</sup>(${e(`n`)})）、データの symbol（奇数の ${e(`l`)}）ごとに直交符号 ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)}) を掛ける。同じ PRB・同じ巡回シフトでも、OCC の ${e(`i`)} が違う UE は直交する。</p>
        <p class="eq">${e(`z`)}(${e(`m`)}′${e(`N`)}<sub>SF,0</sub>·12 + ${e(`m`)}·12 + ${e(`n`)}) = ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)})${e(`y`)}(${e(`n`)}), &nbsp;${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)}) = ${e(`e`)}<sup>${e(`j`)}2πφ(${e(`m`)})/${e(`N`)}<sub>SF</sub></sup></p>
        <table class="tbl"><thead><tr><th>hop</th><th>${e(`N`)}<sub>SF</sub>（データ）</th><th>${e(`N`)}<sub>SF</sub>（DM-RS）</th></tr></thead><tbody>${r}</tbody></table>
        <p class="eq-num">timeDomainOCC ${e(`i`)} = ${n.occIndex}（Table 6.3.2.4.1-1 / -2。${e(`i`)} は ${e(`N`)}<sub>SF</sub> 未満）</p>
        <p class="note">1 つの UE が送るのは ${e(`d`)}(0) の 1 点だけなので、RE の値はどれも振幅 1（系列 × 位相）。φ の表は ${e(`N`)}<sub>SF</sub> 点の DFT 行列の行。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-z"></div><p class="viz-cap">UCI の RE の値（${t.data.length/2} 点）。単位円の上</p></div>
    </div>
  </article>`}let i=n.nPrb*12;return`
  <article class="st" id="spr" aria-labelledby="spr-h">
    ${tr(`spr`,e(`z`),r===4?`Block-wise spreading と transform precoding`:`Transform precoding`,r===4?`6.3.2.6.3, 6.3.2.6.4`:`6.3.2.6.4`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        ${r===4?`<p>format 4 は 1 PRB を ${e(`N`)}<sub>SF</sub> = ${n.nSF} 人の UE で分け合う。1 symbol に ${12/n.nSF} 個の ${e(`d`)} を置き、それを ${n.nSF} 回並べて直交符号 ${e(`w`)}<sub>${e(`n`)}</sub> を掛ける（周波数方向のブロック拡散）。</p>
        <p class="eq">${e(`y`)}(${e(`l`)}·12 + ${e(`k`)}) = ${e(`w`)}<sub>${e(`n`)}</sub>(⌊${e(`k`)}${e(`N`)}<sub>SF</sub>/12⌋)·${e(`d`)}(${e(`l`)}·12/${e(`N`)}<sub>SF</sub> + ${e(`k`)} mod (12/${e(`N`)}<sub>SF</sub>))</p>
        <p class="eq-num">${e(`n`)} = ${n.occIndex}: ${e(`w`)}<sub>${e(`n`)}</sub> = ${n.nSF===2?[`[+1 +1]`,`[+1 −1]`][n.occIndex]:[`[+1 +1 +1 +1]`,`[+1 −j −1 +j]`,`[+1 −1 +1 −1]`,`[+1 +j −1 −j]`][n.occIndex]}（Table 6.3.2.6.3-${n.nSF===2?1:2}）</p>`:`<p>format 3 は拡散なし（${e(`y`)} = ${e(`d`)}）。1 symbol に ${e(`M`)}<sub>sc</sub> = ${i} 個ずつ並べる。</p>`}
        <p>symbol ごとに ${e(`M`)}<sub>sc</sub> 点の DFT をかけて DFT-s-OFDM にする（PUSCH の transform precoding と同じ）。時間波形が単一キャリアに近くなり、PAPR が下がる。</p>
        <p class="eq">${e(`z`)}(${e(`l`)}${e(`M`)}<sub>sc</sub> + ${e(`k`)}) = (1/√${e(`M`)}<sub>sc</sub>) Σ<sub>${e(`m`)}</sub> ${e(`y`)}(${e(`l`)}${e(`M`)}<sub>sc</sub> + ${e(`m`)})${e(`e`)}<sup>−${e(`j`)}2π${e(`mk`)}/${e(`M`)}<sub>sc</sub></sup></p>
        <dl class="vals"><dt>${e(`M`)}<sub>sc</sub></dt><dd>${i}${r===3?`（${n.nPrb} PRB。2<sup>α2</sup>3<sup>α3</sup>5<sup>α5</sup>）`:``}</dd><dt>DFT の回数</dt><dd>${n.nSymbUci}（UCI の symbol）</dd></dl>
      </div>
      <div class="viz grid2">
        <figure><figcaption>DFT 前の ${e(`y`)}</figcaption><div class="chart sq" id="c-y"></div></figure>
        <figure><figcaption>DFT 後の ${e(`z`)}（RE の値）</figcaption><div class="chart sq" id="c-z"></div></figure>
      </div>
    </div>
  </article>`}function pr({r:t}){let n=t.derived,r=n.format;if(r===0)return nr(`dmrs`,e(`r`),`DM-RS`,`6.4.1.3`,`38.211`,r,`format 0 には DM-RS がない。gNB は 12 通りの巡回シフトの系列との相関を取り、どれが届いたかを直接判定する（チャネル推定が要らない）。`);let i=n.symbols.filter(e=>e.dmrs).map(e=>e.lSlot),a=``;return a=r===1?`<p>偶数番目の symbol（${e(`l`)} = 0, 2, 4, …）が DM-RS。データと同じ系列 ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α)</sup> に同じ ${e(`i`)} の OCC ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)}) を掛ける（${e(`d`)}(0) は掛けない）。データと DM-RS が交互に並ぶ。</p>
        <p class="eq">${e(`z`)}(${e(`m`)}′${e(`N`)}<sub>SF,0</sub>·12 + ${e(`m`)}·12 + ${e(`n`)}) = ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)})${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)})（6.4.1.3.1）</p>`:r===2?`<p>各 PRB の subcarrier 1, 4, 7, 10 が DM-RS（PUCCH の全 symbol）。系列は Gold 系列の QPSK で、PUSCH の CP-OFDM の DM-RS と同じ作り方。</p>
        <p class="eq">${e(`r`)}<sub>${e(`l`)}</sub>(${e(`m`)}) = (1/√2)(1 − 2${e(`c`)}(2${e(`m`)})) + ${e(`j`)}(1/√2)(1 − 2${e(`c`)}(2${e(`m`)}+1)), &nbsp;${e(`k`)} = 3${e(`m`)} + 1</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(14${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub><sup>0</sup> + 1) + 2${e(`N`)}<sub>ID</sub><sup>0</sup>) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}<sub>ID</sub><sup>0</sup> = ${n.N_ID0}（scramblingID0、無ければ PCI）。${e(`k`)} と ${e(`m`)} は CRB 0 から数える（offsetToCarrier = ${n.N_grid_start} なので、PRB ${n.prb[0]} の最初の ${e(`m`)} は ${4*(n.N_grid_start+n.prb[0])}）</p>`:`<p>DM-RS の symbol 全体（${e(`M`)}<sub>sc</sub> = ${n.nPrb*12} subcarrier）に、上の系列ステップの α<sub>${e(`l`)}</sub> を使った low-PAPR 系列を置く。位置は長さ・hopping・additionalDMRS で決まる（Table 6.4.1.3.3.2-1）。</p>
        <p class="eq">${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`m`)}), &nbsp;${e(`k`)} = ${e(`m`)}（割当の最も低い RB から）</p>
        <p class="eq-num">${n.nSymb} symbol、hopping ${n.nHop0<n.nSymb?`あり`:`なし`}、additionalDMRS ${n.additionalDmrs?`あり`:`なし`} → PUCCH の中の ${e(`l`)} = ${n.dmrsSymbols.join(`, `)}（slot では ${i.join(`, `)}）。UCI は残りの ${n.nSymbUci} symbol</p>
        <p class="note">10 symbol 以上で additionalDMRS を入れると DM-RS が 4 つになり、高速移動でもチャネルを追える代わりに UCI の symbol が減る。</p>`,`
  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${tr(`dmrs`,e(`r`),`DM-RS`,r===1?`6.4.1.3.1`:r===2?`6.4.1.3.2`:`6.4.1.3.3`)}
    <div class="st-b">
      <div class="explain">
        ${a}
        <dl class="vals"><dt>DM-RS の RE</dt><dd>${t.dmrs.length/2}</dd><dt>UCI の RE</dt><dd>${t.data.length/2}</dd><dt>DM-RS の割合</dt><dd>${(100*t.dmrs.length/Math.max(t.dmrs.length+t.data.length,1)).toFixed(0)} %</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">DM-RS の RE の値（${t.dmrs.length/2} 点）</p></div>
    </div>
  </article>`}function mr({r:t},n){let r=t.derived,i=r.format,a=`拡大: ${e(`k`)} = ${n.win[0]}〜${n.win[0]+n.win[1]-1}（RB ${Math.floor(n.win[0]/12)}〜${Math.floor((n.win[0]+n.win[1]-1)/12)}）`,o=i===0?`系列 x(n) を PRB の 12 subcarrier に、k の昇順、次に l の順に置く（6.3.2.3.2）。`:i===1?`データの z を DM-RS 以外の symbol に、DM-RS を偶数 symbol に置く（6.3.2.4.2、6.4.1.3.1.2）。`:i===2?`DM-RS（k = 3m+1）以外の RE に、k の昇順、次に l の順に z を置く（6.3.2.5.3）。`:`DM-RS 以外の symbol に、k の昇順、次に l の順に z を置く（6.3.2.6.5）。`;return`
  <article class="st" id="map" aria-labelledby="map-h">
    ${tr(`map`,`${e(`a`)}<sub>k,l</sub>`,`Mapping to physical resources`,i<=1?i===0?`6.3.2.3.2`:`6.3.2.4.2`:i===2?`6.3.2.5.3`:`6.3.2.6.5`,`38.211`,r.transmit?``:`送らない`)}
    <div class="st-b wide">
      <div class="explain">
        <p>${o} antenna port は 2000。β<sub>PUCCH</sub> は 38.213 の送信電力で決まるが、ここでは 1。</p>
        <dl class="vals"><dt>PRB</dt><dd>${r.nHop0<r.nSymb?`${r.prb[0]}（${e(`l`)} = ${r.startSymbol}〜${r.startSymbol+r.nHop0-1}）→ ${r.prb[1]}（〜${r.startSymbol+r.nSymb-1}）`:`${r.prb[0]}〜${r.prb[0]+r.nPrb-1}`}</dd><dt>RE</dt><dd>UCI ${t.data.length/2}、DM-RS ${t.dmrs.length/2}</dd><dt>grid</dt><dd>14 symbol × ${t.grid.nSc} subcarrier（${r.N_grid_size} RB）</dd></dl>
        <div class="legend"><span><i style="background:var(--series-1)"></i>${i<=1?i===0?`系列`:`UCI（系列 × d(0) × OCC）`:`UCI`}</span>${i?`<span><i style="background:var(--series-2)"></i>DM-RS</span>`:``}<span><i style="background:var(--empty)"></i>空き（PUSCH などに使える）</span></div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${n.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
      </div>
      <div class="viz grid2">
        <figure><figcaption>slot 全体。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <figure><figcaption id="gd-cap">${a}</figcaption><div class="chart" id="c-gd"></div></figure>
      </div>
    </div>
  </article>`}function hr({r:t,cfg:n},r){let i=t.derived,a=[...new Set(t.cpLengths)],o=rr(t.ccdf,.001);return`
  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${tr(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>PUSCH と同じく symbol ごとに IFFT して CP を付ける。${i.format===2?`format 2 は CP-OFDM のままなので PAPR が高め。`:i.format>=3?`format 3 / 4 は DFT-s-OFDM なので PAPR が低い。`:`1 PRB の low-PAPR 系列なので PAPR は低い。`}</p>
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${a.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${Qn(i.waveformLength)} サンプル</dd>
          <dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${o===null?`—`:o.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${t.ccdf.maxPaprDb.toFixed(1)} dB</dd></dl>
        <p class="note">PSD と CCDF は PUCCH の symbol だけから求める。PSD は 1 つ目の hop の帯域の平均を 0 dB にする（hop があると 2 つの帯域に山ができる）。</p>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示する symbol">
          <option value="-1"${r.sym===-1?` selected`:``}>slot 全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function gr(e,t){return[or(e),sr(e),lr(e,t),ur(e),dr(e),fr(e),pr(e),mr(e,t),hr(e,t)].join(`
`)}var _r=[`空き`,`UCI`,`DM-RS`];function vr(e){return{grid:e.grid.data,kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb,names:_r,colors:[V(`--empty`),V(`--series-1`),V(`--series-2`)]}}function yr(e,t,n=!1){let r=t.derived,{ctx:i,w:a,h:o}=se(e,n?e.clientHeight||56:240),s=n?0:44,c=n?0:22,l=r.N_grid_size,u=(a-s)/14,d=o-c,f=e=>d-e/l*d;i.fillStyle=V(`--empty`),i.fillRect(s,0,a-s,d);for(let e of r.symbols){if(!r.transmit)break;let t=f(e.prb+r.nPrb),a=f(e.prb);i.fillStyle=V(e.dmrs?`--series-2`:`--series-1`),i.fillRect(s+e.lSlot*u+ +!n,t,Math.max(u-(n?0:2),1),Math.max(a-t,n?2:3))}if(!n){i.strokeStyle=V(`--grid-line`);for(let e=1;e<14;e++)i.beginPath(),i.moveTo(s+e*u,0),i.lineTo(s+e*u,d),i.stroke();i.font=`11px ${V(`--sans`)}`,i.fillStyle=V(`--ink-3`),i.textAlign=`right`;for(let e of[0,Math.round(l/2),l-1])i.fillText(`RB ${e}`,s-6,Math.min(Math.max(f(e+.5)+4,10),d));i.textAlign=`center`;for(let e=0;e<14;e++)i.fillText(String(e),s+(e+.5)*u,o-6);de(e,(e,t)=>{if(e<s||t>d)return null;let n=Math.floor((e-s)/u),i=Math.floor((d-t)/d*l),a=r.symbols.find(e=>e.lSlot===n);return`<b>l = ${n}, RB ${i}</b>${a?`<span>PUCCH: hop ${a.hop}, PRB ${a.prb}〜${a.prb+r.nPrb-1}${a.dmrs?`（DM-RS）`:``}</span>`:``}`})}}function br(e,t){let n=t.derived,{ctx:r,w:i,h:a}=se(e,Math.min(e.clientWidth,300)),o=i/2,s=a/2,c=Math.min(i,a)/2-34,l=n.sr.length===1&&n.sr[0]===1,u=n.O_ACK===0?[[0,`SR`]]:n.O_ACK===1?l?[[3,`0`],[9,`1`]]:[[0,`0`],[6,`1`]]:l?[[1,`00`],[4,`01`],[7,`11`],[10,`10`]]:[[0,`00`],[3,`01`],[6,`11`],[9,`10`]];r.strokeStyle=V(`--grid-line`),r.beginPath(),r.arc(o,s,c,0,2*Math.PI),r.stroke(),r.font=`12px ${V(`--sans`)}`,r.textAlign=`center`;for(let e=0;e<12;e++){let t=-Math.PI/2+2*Math.PI*e/12,i=o+c*Math.cos(t),a=s+c*Math.sin(t),l=u.find(([t])=>t===e),d=n.transmit&&e===n.m_cs;r.beginPath(),r.arc(i,a,d?9:6,0,2*Math.PI),d?(r.fillStyle=V(`--p211`),r.fill()):l?(r.strokeStyle=V(`--p211`),r.lineWidth=1.5,r.stroke()):(r.fillStyle=V(`--empty`),r.fill()),r.fillStyle=V(`--ink-3`),r.fillText(String(e),o+(c-22)*Math.cos(t),s+(c-22)*Math.sin(t)+4),l&&(r.fillStyle=V(`--ink`),r.fillText(l[1],o+(c+22)*Math.cos(t),s+(c+22)*Math.sin(t)+4))}r.fillStyle=V(`--ink-2`),r.fillText(`m_cs = ${n.transmit?n.m_cs:`—`}`,o,s+4)}function xr(e,t){let n=t.N/32,r=Math.max(4,Math.min(14,Math.floor((e.clientWidth||400)/32))),{ctx:i}=se(e,n*r+2),a=new Set(t.infoSet),o=new Set(t.pcSet),s=new Set(t.frozenTmp);for(let e=0;e<t.N;e++){let t=e%32*r,n=Math.floor(e/32)*r;i.fillStyle=o.has(e)?V(`--series-2`):a.has(e)?V(`--p212`):s.has(e)?`#C9CFD7`:V(`--empty`),i.fillRect(t+.5,n+.5,r-1,r-1)}de(e,(e,n)=>{let i=Math.floor(n/r)*32+Math.floor(e/r);return e<0||i<0||i>=t.N||e>=32*r?null:`<b>u<sub>${i}</sub></b><span>${o.has(i)?`parity check`:a.has(i)?`情報ビット`:s.has(i)?`rate matching で凍結`:`凍結（信頼度が低い）`}（行の重み ${2**[...i.toString(2)].filter(e=>e===`1`).length}）</span>`})}var Sr=[[1,1,`00`],[-1,1,`10`],[-1,-1,`11`],[1,-1,`01`]].map(([e,t,n])=>({re:e/Math.SQRT2,im:t/Math.SQRT2,bits:n}));function Cr(e,t,n){let{r}=t,i=r.derived,a=i.format,o=t=>e.querySelector(`#${t}`),s=(e,t)=>`<span class="th-t"><b>${e}</b><br><small>${t}</small></span>`;yr(o(`t-res`),r,!0),o(`t-uci`).innerHTML=a<=1?s(a===0?`m<sub>cs</sub> ${i.m_cs}`:`b = ${i.b.join(``)||`—`}`,`ACK ${i.harqAck.join(``)||`—`}`):s(`A = ${r.coding.A}`,`${i.O_ACK}+${i.O_SR}+${i.O_CSI}`),o(`t-code`).innerHTML=a<=1?s(`—`,`なし`):s(r.coding.polar?`Polar`:r.coding.A<=2?`繰り返し`:`(32,K)`,`E ${i.E_tot}`),a>=1&&i.transmit?U(o(`t-scr`),r.d,{color:V(`--series-1`),mini:!0}):o(`t-scr`).innerHTML=s(`—`,`なし`),o(`t-seq`).innerHTML=a===2?s(`—`,`なし`):s(`u ${[...new Set(i.symbols.map(e=>e.u))].join(`,`)}`,`m<sub>0</sub> ${i.m0}`),o(`t-spr`).innerHTML=a===1?s(`OCC i ${i.occIndex}`,`N<sub>SF</sub> ${i.f1NSF.map(e=>e.data).join(`/`)}`):a>=3?s(`DFT`,a===4?`N<sub>SF</sub> ${i.nSF}`:`M<sub>sc</sub> ${i.nPrb*12}`):s(`—`,`なし`),o(`t-dmrs`).innerHTML=a===0?s(`—`,`なし`):s(`${r.dmrs.length/2} RE`,a===2?`k = 3m+1`:`l ${i.symbols.filter(e=>e.dmrs).map(e=>e.l).join(`,`)}`),Ce(o(`t-map`),vr(r),`kind`,n.win,()=>{},!0),ge(o(`t-ofdm`),r.waveform)}function wr(e,{r:t},n,r){let i=vr(t);Ce(e.querySelector(`#c-g`),i,n.mode,n.win,r,!1,300),we(e.querySelector(`#c-gd`),i,n.mode,n.win,{h:300})}function Tr(e,t,n,r){let{r:i,cfg:a}=t,o=i.derived,s=o.format,c=t=>e.querySelector(`#${t}`);if(yr(c(`c-res`),i),s===0&&br(c(`c-wheel`),i),s>=2&&i.coding.polar&&xr(c(`c-polar`),i.coding.blocks[Math.min(n.cb,i.coding.blocks.length-1)]),s>=1&&c(`c-d`)){let e=o.Q_m===1&&s>=3?[[1,1,`0`],[-1,-1,`1`],[-1,1,`0（奇数）`],[1,-1,`1（奇数）`]].map(([e,t,n])=>({re:e/Math.SQRT2,im:t/Math.SQRT2,bits:n})):Sr;U(c(`c-d`),i.d,{color:V(`--series-1`),ideal:e,label:`d`})}if(c(`c-cs`)){let e=s>=3?o.symbols.filter(e=>e.dmrs):o.symbols;e.length&&W(c(`c-cs`),{x:Float32Array.from(e,e=>e.lSlot),xLabel:`symbol l`,yLabel:`cs`,h:200,yMin:0,yMax:11,series:[{name:`cs`,color:V(`--series-1`),y:Float32Array.from(e,e=>e.cs)}],xFmt:e=>Math.abs(e-Math.round(e))<.05?String(Math.round(e)):``,yFmt:e=>String(Math.round(e))})}c(`c-y`)&&U(c(`c-y`),i.y,{color:V(`--series-3`),label:`y`}),c(`c-z`)&&U(c(`c-z`),i.data,{color:V(`--series-1`),label:`z`,range:s>=3?2.6:1.6}),c(`c-r`)&&U(c(`c-r`),i.dmrs,{color:V(`--series-2`),label:`r`}),wr(e,t,n,r);let l=a.nFft,u=i.cpLengths,d=i.waveform,f=i.psd,p=[],m=0;for(let e of u)p.push(m),m+=e+l;let[h,g]=n.sym<0?[0,d.length/2]:[p[n.sym],u[n.sym]+l],_=n.sym<0?u.map((e,t)=>[p[t],p[t]+e,`CP`]):[[0,u[n.sym],`CP`]],v=e=>Float32Array.from({length:g},(t,n)=>d[2*(h+n)+e]);W(c(`c-t`),{x:Float32Array.from({length:g},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:V(`--series-1`),y:v(0)},{name:`Q`,color:V(`--series-3`),y:v(1)}],bands:_,xFmt:e=>String(Math.round(e))}),W(c(`c-psd`),{x:Float32Array.from(f.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:V(`--series-1`),y:f.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let y=1e-4;W(c(`c-ccdf`),{x:i.ccdf.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:[{name:`CCDF`,color:V(`--series-1`),y:Float32Array.from(i.ccdf.prob,e=>Math.max(e,y))}],xFmt:e=>e.toFixed(0)})}var Er=60;function Dr(n){document.title=`PUCCH シミュレータ — NR PHY`,n.innerHTML=`
  <div class="sim pucch">
    <header class="sim-top">
      <div class="sim-title">
        <a class="crumb" href="#/channels?dir=ul">← Protocol stack と channel</a>
        <h1>PUCCH で UCI を 1 slot 送る</h1>
        <p>左で PUCCH resource と UCI を設定すると、符号化・系列・拡散・DM-RS・RE の配置・波形が C++ コア（WASM）の計算結果でその場で更新される。format を切り替えると、使わないステップは点線になる。</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="ghost" data-act="copy">URL をコピー</button>
        <p class="sim-badge">TS 38.211 V19.5.0・38.212 V19.4.0・38.213 V19.5.0・38.331 V19.4.0</p>
      </div>
    </header>
    <nav class="path" aria-label="信号の流れ">
      ${Zn.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${r===0?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=zn(location.hash),l=[],u=null,d=null,p=[],m={},h=!1,v=null,y=0,x=0,S=``,C=!1,w={mode:`kind`,win:[0,24],sym:-1,cb:0},E=new Map;async function D(){let e=`${c.bw}/${c.scs}/${c.fmt}`;return E.has(e)||E.set(e,await _(c.bw,c.scs,c.fmt)),E.get(e)??null}let k=()=>p.length>0||Object.keys(m).length>0;function A(){i.querySelector(`.panel`)&&Xn(i,{st:c,base:u,last:d?.r??null,errors:p,bad:m,table:l,busy:h,ms:v}),a.classList.toggle(`stale`,k()&&!!d),n.querySelector(`.path`)?.classList.toggle(`stale`,k()&&!!d),k()?(o.hidden=!1,o.textContent=d?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let j=null;function M(){j?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];j=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st`).forEach(e=>j.observe(e))}let ee=()=>`拡大: ${e(`k`)} = ${w.win[0]}〜${w.win[0]+w.win[1]-1}（RB ${Math.floor(w.win[0]/12)}〜${Math.floor((w.win[0]+w.win[1]-1)/12)}）`,N=e=>{d&&(w.win=[Math.max(0,Math.min(e-12,d.r.grid.nSc-24)),24],P(!1))};function P(e=!0){if(!d)return;let t={r:d.r,cfg:d.cfg};if(e){let e=window.scrollY;a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=gr(t,w),M(),Cr(n,t,w),Tr(n,t,w,N),a.style.minHeight=``,Math.abs(window.scrollY-e)>=1&&window.scrollTo({top:e,behavior:`instant`})}else{let e=a.querySelector(`#gd-cap`);e&&(e.innerHTML=ee()),wr(n,t,w,N)}}function F(e=Er){h=!0,clearTimeout(x),x=window.setTimeout(I,e),A()}async function I(){let e=++y;h=!0;let n=await D();if(e!==y||C||!n&&(c.bw=20,c.scs=30,n=await D(),!n||e!==y))return;u=n;for(let e of kn)e.key in c.ov&&b(T(n,e.path),c.ov[e.key])&&delete c.ov[e.key];history.replaceState(null,``,Rn(c));let r=Fn(n,c),i=performance.now(),a;try{a=await g(r)}catch(e){if(e instanceof t)return;h=!1,p=[{field:``,message:`計算に失敗しました: ${e.message}`}],A();return}if(!(e!==y||C)){if(h=!1,v={worker:a.ms,total:performance.now()-i},a.result.ok){p=[],d={r:a.result,cfg:r};let e=a.result,t=e.derived.prb[0]*12,n=`${e.grid.nSc}/${t}`;n!==S&&(S=n,w.win=[Math.max(0,Math.min(t-6,e.grid.nSc-24)),24]),w.win=[Math.min(w.win[0],Math.max(0,e.grid.nSc-24)),Math.min(24,e.grid.nSc)],w.cb>=Math.max(e.coding.blocks.length,1)&&(w.cb=0),A(),P()}else p=a.result.errors,A()}}function L(e){return e in c.ov?c.ov[e]:u?T(u,An[e].path):null}function R(e,t){u&&(In(c,u,e,t),delete m[e],e===`src`&&t===`common`&&(In(c,u,`ack`,`1`),In(c,u,`sr`,``),In(c,u,`csil`,0),delete m.ack,delete m.sr,delete m.csil),e===`hop`&&t===!0&&L(`prb2`)===null&&In(c,u,`prb2`,Math.max(0,u.carrier.carrierBandwidth-(Number(L(`nprb`))||1))),e===`nsym`&&Number(L(`start`))+Number(t)>14&&(In(c,u,`start`,14-Number(t)),delete m.start),e===`nprb`&&L(`prb2`)!==null&&Number(L(`prb2`))+Number(t)>u.carrier.carrierBandwidth&&(In(c,u,`prb2`,Math.max(0,u.carrier.carrierBandwidth-Number(t))),delete m.prb2),e===`occl`&&Number(L(`occi`))>=Number(t)&&(In(c,u,`occi`,0),delete m.occi),F())}function te(e){let t=e.fmt!==void 0&&e.fmt!==c.fmt;Object.assign(c,e);let n=[`grid`,`fft`,`prb`,`prb2`,...t?Nn:[]];for(let e of n)delete c.ov[e],delete m[e];F(0)}let z=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=O(An[n].type,t.value);`err`in r?(m[n]=r.err,A()):(n===`ack`||n===`sr`)&&!/^[01]*$/.test(String(r.v))?(m[n]=`0 と 1 だけで書いてください（例: 10）`,A()):R(n,r.v)},ne=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)te({bw:+t.value});else if(r===`wsym`)w.sym=+t.value,d&&Tr(n,d,w,N);else if(r&&An[r]){let e=O(An[r].type,t.value);`v`in e&&R(r,e.v)}},B=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gmode`)w.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),P(!1);else if(e===`cb`)w.cb=+r.dataset.v,P(!0);else if(e===`scs`)te({scs:+r.dataset.v});else if(e===`fmt`)te({fmt:+r.dataset.v});else if(An[e]){let t=O(An[e].type,r.dataset.v);`v`in t&&R(e,t.v)}return}let i=t.closest(`[data-reset]`);if(i){let e=i.dataset.reset;delete c.ov[e],delete m[e],F(0);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let a=t.closest(`[data-go]`);a&&(e.preventDefault(),n.querySelector(`#${a.dataset.go}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))};s.addEventListener(`input`,z),s.addEventListener(`change`,ne),n.addEventListener(`click`,B);let re=0,ie=()=>{cancelAnimationFrame(re),re=requestAnimationFrame(()=>{d&&(Cr(n,d,w),Tr(n,d,w,N))})};return window.addEventListener(`resize`,ie),(async()=>{l=await f(),C||(i.innerHTML=Jn(l),c=zn(location.hash),u=await D(),C||(A(),await I()))})(),()=>{C=!0,clearTimeout(x),cancelAnimationFrame(re),s.removeEventListener(`input`,z),s.removeEventListener(`change`,ne),n.removeEventListener(`click`,B),window.removeEventListener(`resize`,ie),j?.disconnect()}}var Or=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`ra`,url:`ra`,path:`pdsch.resourceAllocation`,type:`str`},{key:`rat`,url:`rat`,path:`alloc.raType`,type:`int`},{key:`rbg`,url:`rbg`,path:`pdsch.rbg_Size`,type:`str`},{key:`bmp`,url:`bmp`,path:`alloc.rbgBitmap`,type:`nstr`},{key:`rb0`,url:`rb0`,path:`alloc.RB_start`,type:`int`},{key:`nrb`,url:`nrb`,path:`alloc.L_RBs`,type:`int`},{key:`ilv`,url:`ilv`,path:`pdsch.vrb_ToPRB_Interleaver`,type:`nint`},{key:`vp`,url:`vp`,path:`alloc.vrbToPrbInterleaved`,type:`bool`},{key:`map`,url:`map`,path:`alloc.mappingType`,type:`str`},{key:`s`,url:`s`,path:`alloc.S`,type:`int`},{key:`len`,url:`l`,path:`alloc.L`,type:`int`},{key:`mcs`,url:`mcs`,path:`alloc.I_MCS`,type:`int`},{key:`mtab`,url:`mtab`,path:`pdsch.mcs_Table`,type:`nstr`},{key:`xoh`,url:`xoh`,path:`pdsch.xOverhead`,type:`nint`},{key:`mml`,url:`mml`,path:`pdsch.maxMIMO_Layers`,type:`nint`},{key:`rv`,url:`rv`,path:`alloc.rv_id`,type:`int`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`nid`,url:`nid`,path:`pdsch.dataScramblingIdentityPDSCH`,type:`nint`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`},{key:`sid0`,url:`sid0`,path:`pdsch.scramblingID0`,type:`nint`},{key:`sid1`,url:`sid1`,path:`pdsch.scramblingID1`,type:`nint`},{key:`scid`,url:`scid`,path:`alloc.n_SCID`,type:`int`},{key:`l0`,url:`pos`,path:`cell.dmrs_TypeA_Position`,type:`int`},{key:`add`,url:`add`,path:`pdsch.dmrs_AdditionalPosition`,type:`int`},{key:`dtype`,url:`dt`,path:`pdsch.dmrs_Type`,type:`nstr`},{key:`mlen`,url:`ml`,path:`pdsch.maxLength`,type:`nstr`},{key:`aport`,url:`ap`,path:`alloc.antennaPorts`,type:`int`},{key:`ptrs`,url:`ptrs`,path:`pdsch.ptrs.enabled`,type:`bool`},{key:`ptd`,url:`ptd`,path:`pdsch.ptrs.timeDensity`,type:`nlist`},{key:`pfd`,url:`pfd`,path:`pdsch.ptrs.frequencyDensity`,type:`nlist`},{key:`pre`,url:`pre`,path:`pdsch.ptrs.resourceElementOffset`,type:`nstr`},{key:`epre`,url:`epre`,path:`pdsch.ptrs.epre_Ratio`,type:`nint`},{key:`bits`,url:`bits`,path:`bits.kind`,type:`str`},{key:`seed`,url:`seed`,path:`bits.seed`,type:`int`}],kr=Object.fromEntries(Or.map(e=>[e.key,e])),Ar=new Map(Or.map(e=>[e.url,e])),jr=()=>({bw:20,scs:30,ov:{}});function Mr(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function Nr(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))Mr(n,kr[e].path,r);return n}function Pr(e,t,n,r){b(T(t,kr[n].path),r)?delete e.ov[n]:e.ov[n]=r}var Fr=`#/pdsch/sim`;function Ir(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs));for(let n of Or){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nint`||n.type===`nstr`||n.type===`nlist`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):k(n.type,r)))}let n=t.toString();return Fr+(n?`?${n}`:``)}function Lr(e){let t=jr(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i);for(let[e,r]of n){let n=Ar.get(e);if(!n)continue;let i=O(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var X=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,Z=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button></div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,Rr=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,zr=(e,t=``)=>`<input type="text" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,Br=[128,256,512,1024,2048,4096,8192],Vr=e=>e===10?`1024QAM`:N(e),Hr=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `);function Ur(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="送信パラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${X(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${Z(`grid`,`Grid 幅`,Rr(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${Z(`fft`,`FFT サイズ`,`<select data-k="fft">${Br.map(e=>`<option value="${e}">${e}</option>`).join(``)}</select>`,{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      ${Z(`ofs`,`Grid の開始（offsetToCarrier）`,Rr(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`,hint:`BWP は carrier 全体とみなすので、RBG とインタリーブのバンドルの区切りが `+e(`N`)+`<sub>BWP</sub><sup>start</sup> mod P / L でずれる`})}
    </section>

    <section>
      <h3>周波数の割当（DCI 1_1）</h3>
      <div class="alloc" aria-hidden="true" id="alloc-map"></div>
      ${Z(`ra`,`resourceAllocation`,X(`ra`,[[`resourceAllocationType0`,`type 0`],[`resourceAllocationType1`,`type 1`],[`dynamicSwitch`,`dynamicSwitch`]]))}
      ${Z(`rat`,`FDRA の MSB（dynamicSwitch）`,X(`rat`,[[`0`,`0: type 0`],[`1`,`1: type 1`]]),{hint:`38.212 7.3.1.2.2: dynamicSwitch のときだけ 1 ビット`})}
      <div id="ra0">
        ${Z(`rbg`,`rbg-Size`,X(`rbg`,[[`config1`,`config1`],[`config2`,`config2`]]),{sym:e(`P`)})}
        ${Z(`bmp`,`RBG ビットマップ`,zr(`bmp`,`例: 1101…`),{hint:``})}
      </div>
      <div id="ra1">
        <div class="row2">
          ${Z(`rb0`,`開始 VRB`,Rr(`rb0`),{sym:`${e(`RB`)}<sub>start</sub>`})}
          ${Z(`nrb`,`RB 数`,Rr(`nrb`),{sym:`${e(`L`)}<sub>RBs</sub>`})}
        </div>
        ${Z(`ilv`,`vrb-ToPRB-Interleaver`,X(`ilv`,[[``,`未設定`],[`2`,`n2`],[`4`,`n4`]]),{sym:`${e(`L`)}<sub>${e(`i`)}</sub>`})}
        ${Z(`vp`,`VRB-to-PRB mapping（DCI）`,X(`vp`,[[`0`,`0: non-interleaved`],[`1`,`1: interleaved`]]),{hint:`38.212 Table 7.3.1.2.2-5`})}
      </div>
    </section>

    <section>
      <h3>時間の割当</h3>
      ${Z(`map`,`PDSCH mapping type`,X(`map`,[[`typeA`,`type A`],[`typeB`,`type B`]]))}
      <div class="row2">
        ${Z(`s`,`開始 symbol`,Rr(`s`),{sym:e(`S`)})}
        ${Z(`len`,`Symbol 数`,Rr(`len`),{sym:e(`L`)})}
      </div>
      <p class="fd-hint" id="sliv-hint"></p>
      <div class="slot-strip" id="slot-strip" aria-hidden="true">${Array.from({length:14},(e,t)=>`<i data-l="${t}">${t}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-p"></i>PDSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>
    </section>

    <section>
      <h3>MCS と transport block</h3>
      ${Z(`mcs`,`MCS index`,`<select data-k="mcs">${Array.from({length:32},(e,t)=>`<option value="${t}">${t}</option>`).join(``)}</select>`,{sym:`${e(`I`)}<sub>MCS</sub>`})}
      ${Z(`mtab`,`MCS table（mcs-Table / mcs-Table-r17）`,X(`mtab`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`],[`qam1024`,`qam1024`]]))}
      ${Z(`xoh`,`xOverhead`,X(`xoh`,[[``,`なし`],[`6`,`xOh6`],[`12`,`xOh12`],[`18`,`xOh18`]]),{sym:`${e(`N`)}<sub>oh</sub><sup>PRB</sup>`,hint:`PDSCH-ServingCellConfig。TBS の RE 数から引く`})}
      ${Z(`mml`,`maxMIMO-Layers`,X(`mml`,[[``,`未設定（4 とみなす）`],[`1`,`1`],[`2`,`2`],[`4`,`4`],[`8`,`8`]]),{hint:`PDSCH-ServingCellConfig。LBRM の TBS<sub>LBRM</sub> のレイヤ数 min(X, 4)（38.212 5.4.2.1）`})}
      ${Z(`rv`,`冗長バージョン`,X(`rv`,[[`0`,`0`],[`1`,`1`],[`2`,`2`],[`3`,`3`]]),{sym:e(`rv`)+`<sub>id</sub>`})}
    </section>

    <section>
      <h3>識別子</h3>
      <div class="row2">
        ${Z(`rnti`,`C-RNTI`,Rr(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
        ${Z(`nid`,`dataScramblingIdentityPDSCH`,Rr(`nid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub>`})}
        ${Z(`pci`,`Cell ID`,Rr(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
        ${Z(`nsf`,`Slot 番号`,Rr(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
        ${Z(`sid0`,`scramblingID0`,Rr(`sid0`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}
        ${Z(`sid1`,`scramblingID1`,Rr(`sid1`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>1</sup>`})}
        ${Z(`scid`,`DMRS sequence initialization（DCI）`,X(`scid`,[[`0`,`0`],[`1`,`1`]]),{sym:`${e(`n`)}<sub>SCID</sub>`})}
      </div>
    </section>

    <section>
      <h3>DMRS と antenna port</h3>
      ${Z(`l0`,`dmrs-TypeA-Position`,X(`l0`,[[`2`,`pos2`],[`3`,`pos3`]]),{sym:`${e(`l`)}<sub>0</sub>`})}
      ${Z(`add`,`dmrs-AdditionalPosition`,X(`add`,[[`0`,`pos0`],[`1`,`pos1`],[`2`,`pos2`],[`3`,`pos3`]]),{hint:`maxLength = len2 では pos0, pos1 だけ（38.214 5.1.6.2）`})}
      ${Z(`dtype`,`dmrs-Type`,X(`dtype`,[[``,`type 1（省略）`],[`type2`,`type 2`]]))}
      ${Z(`mlen`,`maxLength`,X(`mlen`,[[``,`len1（省略）`],[`len2`,`len2`]]),{hint:`len2 なら DCI の Antenna port(s) で single / double-symbol を選ぶ`})}
      ${Z(`aport`,`Antenna port(s)（DCI）`,`<select data-k="aport"></select>`)}
    </section>

    <section>
      <h3>PT-RS</h3>
      ${Z(`ptrs`,`phaseTrackingRS`,X(`ptrs`,[[`0`,`未設定`],[`1`,`設定`]]),{hint:`DMRS-DownlinkConfig の PTRS-DownlinkConfig`})}
      <div id="ptrs-detail">
        <div class="row2">
          ${Z(`ptd`,`timeDensity`,zr(`ptd`,`省略 → L = 1`),{sym:`ptrs-MCS<sub>1..3</sub>`})}
          ${Z(`pfd`,`frequencyDensity`,zr(`pfd`,`省略 → K = 2`),{sym:`${e(`N`)}<sub>RB0</sub>, ${e(`N`)}<sub>RB1</sub>`})}
        </div>
        ${Z(`pre`,`resourceElementOffset`,X(`pre`,[[``,`00（省略）`],[`offset01`,`01`],[`offset10`,`10`],[`offset11`,`11`]]))}
        ${Z(`epre`,`epre-Ratio`,X(`epre`,[[``,`0（省略）`],[`1`,`1`]]),{hint:`38.214 Table 4.1-2 の行（2, 3 は reserved）`})}
      </div>
      <p class="fd-hint ptrs-status" id="ptrs-status"></p>
    </section>

    <section>
      <h3>入力ビット</h3>
      ${Z(`bits`,`ビット列の種類`,X(`bits`,[[`random`,`乱数`],[`zeros`,`全 0`],[`ones`,`全 1`],[`alternating`,`交互`]]),{hint:`TB の中身 a の生成方法`})}
      ${Z(`seed`,`シード`,Rr(`seed`))}
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}function Wr(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?T(i,kr[e].path):null,s=Math.log2(r.scs/15),c=n.last?.r??null,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v)}),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let d=new Map,f=new Set(Object.values(kr).map(e=>e.path)),p=[];for(let e of n.errors)f.has(e.field)?d.set(e.field,[...d.get(e.field)??[],e.message]):p.push(`${e.field}: ${e.message}`);let m=a(`#panel-err`);m.hidden=p.length===0,m.textContent=p.join(` / `);let h=o(`ra`)===`resourceAllocationType0`?0:o(`ra`)===`resourceAllocationType1`?1:Number(o(`rat`)),g={nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,nid:c?`未設定のとき cell ID を使う。いまの ${e(`n`)}<sub>ID</sub> = ${c.derived.n_ID}`:``,rnti:`16 進数（0x を付けても可）`,bmp:c&&c.freq.raType===0?`N<sub>RBG</sub> = ${c.freq.rbgSizes.length} ビット（P = ${c.freq.P}、先頭が RBG 0）`:`先頭（MSB）が RBG 0`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=kr[t],a=t in r.ov,s=n.bad[t]??d.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in g&&(u.innerHTML=g[t]),u.hidden=!!s||!u.innerHTML;let f=o(t),p=e.querySelector(`input, select`);p&&t!==`aport`&&(p!==document.activeElement&&!(t in n.bad)&&(p.value=k(i.type,f)),p instanceof HTMLSelectElement&&![...p.options].some(e=>e.value===p.value)&&(p.add(new Option(String(f),String(f))),p.value=String(f))),e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===k(i.type,f))))}a(`[data-fd=rat]`).hidden=o(`ra`)!==`dynamicSwitch`,a(`#ra0`).hidden=h!==0,a(`#ra1`).hidden=h!==1,a(`[data-fd=vp]`).hidden=o(`ilv`)===null,a(`#ptrs-detail`).hidden=o(`ptrs`)!==!0;let _=a(`select[data-k=aport]`);if(c){let e=c.ports.rows.map(e=>[String(e.value),`${e.value}: port ${e.ports.map(e=>1e3+e).join(`, `)}・CDM ${e.nCdm}${c.ports.len2?`・${e.frontLoad===2?`double`:`single`}`:``}`]),t=JSON.stringify(e);_.dataset.sig!==t&&(_.innerHTML=e.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``),_.dataset.sig=t);let n=a(`[data-fd=aport] .fd-hint`);n.innerHTML=`38.212 ${c.ports.table}（1 codeword の列。dmrs-Type ${c.ports.type2?2:1}、maxLength ${c.ports.len2?2:1}）。layer 数 = port 数`,n.hidden=!!d.get(`alloc.antennaPorts`)}if(_!==document.activeElement){let e=String(o(`aport`));[..._.options].some(t=>t.value===e)||_.add(new Option(`${e}（この表に無い）`,e)),_.value=e}let v=c?.mcs??null;a(`select[data-k=mcs]`).querySelectorAll(`option`).forEach((e,t)=>{let n=v?.rows[t];e.textContent=n?n.R_x1024===null?`${t}: reserved`:`${t}: ${Vr(n.Q_m)} ${n.R_x1024}/1024`:String(t),e.disabled=!!n&&n.R_x1024===null});let y=a(`[data-fd=mcs] .fd-hint`);y.innerHTML=v?`${v.table} の行 ${v.I_MCS}: ${e(`Q`)}<sub>m</sub> = ${v.Q_m}（${Vr(v.Q_m)}）, ${e(`R`)} = ${v.R_x1024}/1024`:``,y.hidden=!v||!!d.get(`alloc.I_MCS`);let b=a(`#sliv-hint`);b.innerHTML=v?`SLIV = ${v.SLIV}（${e(`S`)} = ${v.S}, ${e(`L`)} = ${v.L}）`:``,b.hidden=!v;let x=Number(o(`s`))||0,S=Number(o(`len`))||0,C=c&&v&&v.S===x&&v.L===S?c.derived.dmrsSymbols:[];a(`#slot-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l;e.className=C.includes(t)?`ss-d`:t>=x&&t<x+S?`ss-p`:`ss-n`});let w=a(`#alloc-map`);if(c){let e=c.freq.N_BWP_size,t=`${e}/${c.freq.prbs.join(`,`)}`;w.dataset.sig!==t&&(w.dataset.sig=t,w.innerHTML=[...new Set(c.freq.prbs)].map(t=>`<span style="left:${(100*t/e).toFixed(3)}%;width:${Math.max(100/e,.4).toFixed(3)}%"></span>`).join(``))}let E=a(`#ptrs-status`);E.innerHTML=!c||o(`ptrs`)!==!0?``:c.ptrs.present?`PT-RS あり: ${e(`L`)}<sub>PT-RS</sub> = ${c.ptrs.L}、${e(`K`)}<sub>PT-RS</sub> = ${c.ptrs.K}、DM-RS port ${1e3+c.ptrs.dmrsPort} の port で送る`:`PT-RS なし: ${c.ptrs.reason}`,E.hidden=!E.innerHTML;let D=[];if(c){let t=c.derived,n=c.dlsch.info;D.push([`割当 PRB 数`,`${c.mcs.n_PRB}${c.freq.interleaved?`（interleaved）`:``}`]),D.push([`${e(`G`)}（ビット数）`,Hr(t.G)]),D.push([`TBS（${e(`A`)}）`,`${Hr(c.mcs.TBS)} ビット`]),D.push([`${e(`B`)} / ${e(`C`)} / ${e(`Z`)}<sub>c</sub>`,`${n.B} / ${n.C} / ${n.Z_c}（BG${n.BG}）`]),D.push([`${e(`N`)}<sub>cb</sub> / ${e(`N`)}`,`${Hr(n.N_cb)} / ${Hr(n.N)}${n.N_cb<n.N?`（LBRM で短い）`:``}`]),D.push([`実効符号化率`,`${c.mcs.effectiveCodeRate.toFixed(3)}${c.mcs.effectiveCodeRate>.95?`（> 0.95）`:``}`]),D.push([`${e(`Q`)}<sub>m</sub> / ${e(`υ`)}`,`${t.Q_m}（${Vr(t.Q_m)}） / ${c.mcs.v} layer`]),D.push([`${e(`c`)}<sub>init</sub>`,`0x${t.c_init.toString(16).toUpperCase()}`]),D.push([`DMRS symbol ${e(`l`)}`,t.dmrsSymbols.join(`, `)]),c.ptrs.present&&D.push([`PT-RS symbol`,c.ptrs.symbols.join(`, `)]),D.push([`サンプルレート`,`${(t.sampleRateHz/1e6).toFixed(2)} MHz`])}if(n.ms){let e=c?.derived.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;D.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`])}a(`#derived`).innerHTML=D.length?D.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var Gr=[[`m1`,`Q<sub>m</sub>, R`,`MCS`],[`m2`,`S, L`,`Time alloc.`],[`fa`,`VRB, PRB`,`Freq. alloc.`],[`m3`,`TBS`,`TBS`],[`u1`,`b`,`TB CRC`],[`u3`,`c<sub>r</sub>`,`CB segm.`],[`u4`,`d<sub>r</sub>`,`LDPC`],[`u5`,`f<sub>r</sub>`,`Rate match`],[`u6`,`g`,`CB concat.`],[`s8`,`b̃`,`Scrambling`],[`s9`,`d`,`Modulation`],[`s10`,`x<sup>(j)</sup>`,`Layer map`],[`dmrs`,`r`,`DMRS`],[`ptrs`,`PT-RS`,`PT-RS`],[`s13`,`a<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],Q=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `),Kr=e=>`0x${e.toString(16).toUpperCase()}`,$=e=>`<sub>${e}</sub>`,qr=e=>e===10?`1024QAM`:N(e),Jr=(e,t=4)=>e.toFixed(t),Yr=e=>String(1e3+e),Xr=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function Zr(e,t,n,r,i=`38.211`){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2><span class="cl">${i} ${r}</span></header>`}var Qr=(e,t,n,r,i,a=`38.211`)=>`<article class="st thin" id="${e}"><span class="num v"${t===`–`?` aria-hidden="true"`:``}>${t}</span><b>${n}</b><span class="cl">${a} ${r}</span><span class="pass">${i}</span></article>`,$r=(e,t)=>`<div class="bits-r"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(0,32),e=>`<i class="${e?`one`:``}">${e}</i>`).join(``)}</span></div>`,ei=(e,t,n,r=0)=>{let i=Math.min(t.length,n+32);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(n,i),(e,t)=>`<i class="${e===255?`nul`:e?`one`:``}${i-(n+t)<=r?` par`:``}">${e===255?`–`:e}</i>`).join(``)}</span></div>`},ti=(e,t=``)=>`<div class="sbar" role="img" aria-label="${t}">${e.filter(([,e])=>e>0).map(([e,t])=>`<span class="${e}" style="flex:${t} 0 0" title="${Q(t)}"></span>`).join(``)}</div>`,ni=`<div class="legend"><span><i class="k-info"></i>情報（TB + TB CRC）</span><span><i class="k-cbcrc"></i>CB CRC（24B）</span><span><i class="k-fill"></i>filler（&lt;NULL&gt;）</span><span><i class="k-par"></i>parity</span></div>`;function ri(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t/Math.max(e.length/2,1)}var ii=(e,t,n,r=[])=>`<div class="slot-strip" role="img" aria-label="slot 内の 14 symbol">${Array.from({length:14},(i,a)=>`<i class="${n.includes(a)?`ss-d`:r.includes(a)?`ss-t`:a>=e&&a<e+t?`ss-p`:`ss-n`}" title="l = ${a}">${a}</i>`).join(``)}</div>
  <div class="legend strip-lg"><span><i class="ss-p"></i>PDSCH</span><span><i class="ss-d"></i>DMRS</span>${r.length?`<span><i class="ss-t"></i>PT-RS あり</span>`:``}<span><i class="ss-n"></i>使わない</span></div>`,ai=t=>`${e(`b`)}(${t})`,oi=e=>`(1−2${ai(e)})`,si={2:{cl:`5.1.3`,eq:`${e(`d`)}(${e(`i`)}) = ¹⁄√2 [${oi(`2`+e(`i`))} + ${e(`j`)}${oi(`2`+e(`i`)+`+1`)}]`},4:{cl:`5.1.4`,eq:`${e(`d`)}(${e(`i`)}) = ¹⁄√10 {${oi(`4`+e(`i`))}[2−${oi(`4`+e(`i`)+`+2`)}] + ${e(`j`)}${oi(`4`+e(`i`)+`+1`)}[2−${oi(`4`+e(`i`)+`+3`)}]}`},6:{cl:`5.1.5`,eq:`${e(`d`)}(${e(`i`)}) = ¹⁄√42 {${oi(`6`+e(`i`))}[4−${oi(`6`+e(`i`)+`+2`)}[2−${oi(`6`+e(`i`)+`+4`)}]] + ${e(`j`)}(…+1, +3, +5)}`},8:{cl:`5.1.6`,eq:`${e(`d`)}(${e(`i`)}) = ¹⁄√170 {${oi(`8`+e(`i`))}[8−${oi(`8`+e(`i`)+`+2`)}[4−${oi(`8`+e(`i`)+`+4`)}[2−${oi(`8`+e(`i`)+`+6`)}]]] + ${e(`j`)}(…+1, +3, +5, +7)}`},10:{cl:`5.1.7`,eq:`${e(`d`)}(${e(`i`)}) = ¹⁄√682 {${oi(`10`+e(`i`))}[16−${oi(`10`+e(`i`)+`+2`)}[8−${oi(`10`+e(`i`)+`+4`)}[4−${oi(`10`+e(`i`)+`+6`)}[2−${oi(`10`+e(`i`)+`+8`)}]]]] + ${e(`j`)}(…+1, +3, +5, +7, +9)}`}},ci=`38.214`;function li(t,n){let r=t.mcs,i=t.derived,a=r.mappingType===`typeA`,o=e=>{let t=r.rows[e],n=e===r.I_MCS?` class="cur"`:t.R_x1024===null?` class="rsv"`:``;return t.R_x1024===null?`<tr${n}><td>${e}</td><td colspan="3">reserved</td></tr>`:`<tr${n}><td>${e}</td><td>${t.Q_m}（${qr(t.Q_m)}）</td><td>${t.R_x1024}</td><td>${Jr(t.R_x1024/1024)}</td></tr>`},s=`<thead><tr><th>${e(`I`)}${$(`MCS`)}</th><th>${e(`Q`)}${$(`m`)}</th><th>${e(`R`)}×1024</th><th>${e(`R`)}</th></tr></thead>`,c=e=>`<table class="tbl mcs-tbl">${s}<tbody>${Array.from({length:16},(t,n)=>o(e+n)).join(``)}</tbody></table>`,l=n.pdsch.mcs_Table,u=l===`qam1024`?`mcs-Table-r17 = qam1024 → Table 5.1.3.1-4`:l===`qam256`?`mcs-Table = qam256 → Table 5.1.3.1-2`:l===`qam64LowSE`?`mcs-Table = qam64LowSE（MCS-C-RNTI なし）→ Table 5.1.3.1-3`:`どちらも未設定 → Table 5.1.3.1-1`,d=r.R_x1024/1024,f=r.L-1<=7?`${e(`L`)} − 1 = ${r.L-1} ≤ 7 なので 14·${r.L-1} + ${r.S}`:`${e(`L`)} − 1 = ${r.L-1} &gt; 7 なので 14·${14-r.L+1} + ${13-r.S}`,p=a?`${e(`l`)}${$(`0`)} = dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}（slot の先頭から）, ${e(`l`)}${$(`d`)} = ${e(`S`)} + ${e(`L`)} = ${r.S+r.L}`:`${e(`l`)}${$(`0`)} = 0（PDSCH の先頭 symbol から）, ${e(`l`)}${$(`d`)} = ${e(`L`)} = ${r.L}`,m=r.N_info,h=e=>String(2**e),g=r.step===3?`<p class="eq">ステップ 3（${e(`N`)}${$(`info`)} ≤ 3824）: ${e(`n`)} = max(3, ⌊log${$(`2`)} ${e(`N`)}${$(`info`)}⌋ − 6)、${e(`N`)}′${$(`info`)} = max(24, 2<sup>${e(`n`)}</sup>⌊${e(`N`)}${$(`info`)}/2<sup>${e(`n`)}</sup>⌋)</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′${$(`info`)} = max(24, ${h(r.n)}·⌊${Jr(m,2)}/${h(r.n)}⌋) = ${Q(r.N_info_prime)} → Table 5.1.3.2-1 で ${e(`N`)}′${$(`info`)} 以上の最小の値</p>`:`<p class="eq">ステップ 4（${e(`N`)}${$(`info`)} &gt; 3824）: ${e(`n`)} = ⌊log${$(`2`)}(${e(`N`)}${$(`info`)} − 24)⌋ − 5、${e(`N`)}′${$(`info`)} = max(3840, 2<sup>${e(`n`)}</sup>·round((${e(`N`)}${$(`info`)} − 24)/2<sup>${e(`n`)}</sup>))</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′${$(`info`)} = ${Q(r.N_info_prime)}、${e(`C`)} = ${r.C}、${e(`TBS`)} = 8${e(`C`)}⌈(${e(`N`)}′${$(`info`)} + 24)/(8${e(`C`)})⌉ − 24</p>`,_=t.ports.type2?4:6;return`
  <article class="st" id="m1" aria-labelledby="m1-h">
    ${Zr(`m1`,`${e(`Q`)}${$(`m`)}, ${e(`R`)}`,`MCS table から Q<sub>m</sub> と R`,`5.1.3.1`,ci)}
    <div class="st-b">
      <div class="explain">
        <p>DCI format 1_1 の MCS index ${e(`I`)}${$(`MCS`)} で表を引き、modulation order ${e(`Q`)}${$(`m`)} と目標 code rate ${e(`R`)} を決める。どの表を使うかは PDSCH-Config の mcs-Table と mcs-Table-r17 で決まる（C-RNTI、UE-specific search space）。</p>
        <dl class="vals"><dt>表の選び方</dt><dd>${u}</dd><dt>使う表</dt><dd><b>${r.table}</b></dd><dt>${e(`I`)}${$(`MCS`)}</dt><dd>${r.I_MCS}</dd></dl>
        <p class="eq">${e(`Q`)}${$(`m`)} = ${r.Q_m}（${qr(r.Q_m)}）、${e(`R`)} = ${r.R_x1024}/1024 = ${Jr(d)}</p>
        <p class="note">reserved の行（再送用。TBS は最初の送信の DCI から決まる）は選べない。PUSCH と違い、transform precoding 用の表（6.1.4.1）は無く、1024QAM の表がある。</p>
      </div>
      <div class="viz"><div class="mcs-wrap">${c(0)}${c(16)}</div><p class="viz-cap">${r.table}（反転した行が現在の ${e(`I`)}${$(`MCS`)}）</p></div>
    </div>
  </article>

  <article class="st" id="m2" aria-labelledby="m2-h">
    ${Zr(`m2`,`${e(`S`)}, ${e(`L`)}`,`Time domain resource allocation`,`5.1.2.1 / 38.211 7.4.1.1.2`,ci)}
    <div class="st-b">
      <div class="explain">
        <p>Time domain resource assignment が指す行の開始 symbol ${e(`S`)} と長さ ${e(`L`)}（SLIV）、mapping type。取れる範囲は Table 5.1.2.1-1（通常 CP）。DM-RS 位置は 38.211 Table 7.4.1.1.2-${t.ports.duration===2?4:3} を ${e(`l`)}${$(`0`)} と ${e(`l`)}${$(`d`)} で引く。</p>
        <dl class="vals"><dt>mapping type</dt><dd>type ${a?`A`:`B`}</dd><dt>範囲</dt><dd>${a?`${e(`S`)} = 0〜3（3 は TypeA pos3 のときだけ）、${e(`L`)} = 3〜14`:`${e(`S`)} = 0〜12、${e(`L`)} = 2〜13`}、${e(`S`)} + ${e(`L`)} ≤ 14</dd><dt>dmrs-AdditionalPosition</dt><dd>pos${n.pdsch.dmrs_AdditionalPosition}</dd></dl>
        <p class="eq-num">SLIV: ${f} = <b>${r.SLIV}</b></p>
        <p class="eq">${p}</p>
        <p class="note">PUSCH の Table 6.4.1.1.3-3 と違い、PDSCH の type B の表は短い長さ（2〜13 symbol）向けに細かく決まっている。type A の pos1 で ${e(`l`)}${$(`d`)} ≥ 13 のときの ${e(`l`)}${$(`1`)} は 11（LTE CRS との共存の例外は扱わない）。</p>
      </div>
      <div class="viz">${ii(r.S,r.L,i.dmrsSymbols)}<p class="viz-cap">DMRS symbol ${e(`l`)} = ${i.dmrsSymbols.join(`, `)}（slot の先頭から）</p></div>
    </div>
  </article>

  ${ui(t,n)}

  <article class="st" id="m3" aria-labelledby="m3-h">
    ${Zr(`m3`,`TBS`,`Transport block size`,`5.1.3.2`,ci)}
    <div class="st-b">
      <div class="explain">
        <p class="eq">${e(`N`)}′${$(`RE`)} = 12·${e(`N`)}${$(`symb`)}<sup>sh</sup> − ${e(`N`)}${$(`DMRS`)}<sup>PRB</sup> − ${e(`N`)}${$(`oh`)}<sup>PRB</sup> = 12·${r.N_symb_sh} − ${r.N_DMRS_PRB} − ${r.N_oh_PRB} = ${r.N_RE_prime}</p>
        <p class="eq">${e(`N`)}${$(`RE`)} = min(156, ${e(`N`)}′${$(`RE`)})·${e(`n`)}${$(`PRB`)} = min(156, ${r.N_RE_prime})·${r.n_PRB} = ${Q(r.N_RE)}</p>
        <p class="eq">${e(`N`)}${$(`info`)} = ${e(`N`)}${$(`RE`)}·${e(`R`)}·${e(`Q`)}${$(`m`)}·υ = ${Q(r.N_RE)}·${Jr(d)}·${r.Q_m}·${r.v} = ${Jr(m,2)}</p>
        ${g}
        <p class="eq-num"><b>${e(`TBS`)} = ${e(`A`)} = ${Q(r.TBS)}</b></p>
        <p class="note">${e(`N`)}${$(`DMRS`)}<sup>PRB</sup> = ${_} RE × データ無し CDM group ${t.ports.nCdmGroupsWithoutData} 個 × DM-RS symbol ${i.dmrsSymbols.length} 個（Antenna port(s) の表の「Number of DMRS CDM group(s) without data」で決まる）。${e(`N`)}${$(`oh`)}<sup>PRB</sup> は PDSCH-ServingCellConfig の xOverhead。υ は DM-RS port 数。</p>
      </div>
      <div class="viz"><dl class="vals big"><dt>${e(`N`)}′${$(`RE`)}</dt><dd>${r.N_RE_prime}</dd><dt>${e(`N`)}${$(`RE`)}</dt><dd>${Q(r.N_RE)}</dd><dt>${e(`N`)}${$(`info`)}</dt><dd>${Jr(m,2)}</dd><dt>TBS</dt><dd><b>${Q(r.TBS)}</b> ビット</dd></dl></div>
    </div>
  </article>`}function ui(t,n){let r=t.freq,i=r.N_BWP_size,a=r.N_BWP_start,o;if(r.raType===0){let t=n.alloc.rbgBitmap??``,s=r.P;o=`<p>RA type 0: BWP を RBG（連続する VRB の組）に分け、ビットマップの 1 の RBG を割り当てる。RBG の大きさ ${e(`P`)} は Table 5.1.2.2.1-1（BWP ${i} RB、rbg-Size = ${n.pdsch.rbg_Size}）で ${e(`P`)} = ${s}。</p>
      <p class="eq">${e(`N`)}${$(`RBG`)} = ⌈(${e(`N`)}${$(`BWP`)}<sup>size</sup> + (${e(`N`)}${$(`BWP`)}<sup>start</sup> mod ${e(`P`)}))/${e(`P`)}⌉ = ⌈(${i} + ${a%s})/${s}⌉ = ${r.rbgSizes.length}</p>
      <p class="eq-num">RBG 0 = ${e(`P`)} − ${e(`N`)}${$(`BWP`)}<sup>start</sup> mod ${e(`P`)} = ${r.rbgSizes[0]} RB、最後 = ${r.rbgSizes[r.rbgSizes.length-1]} RB、他は ${s} RB。ビットマップ（先頭 = MSB = RBG 0）: <code>${t}</code></p>`}else o=`<p>RA type 1: 連続する VRB を RIV で指す。${e(`RB`)}${$(`start`)} = ${n.alloc.RB_start}、${e(`L`)}${$(`RBs`)} = ${n.alloc.L_RBs}。</p>
      <p class="eq">RIV = ${e(`N`)}(${e(`L`)}${$(`RBs`)} − 1) + ${e(`RB`)}${$(`start`)}（${e(`L`)}${$(`RBs`)} − 1 ≤ ⌊${e(`N`)}/2⌋）、${e(`N`)}(${e(`N`)} − ${e(`L`)}${$(`RBs`)} + 1) + (${e(`N`)} − 1 − ${e(`RB`)}${$(`start`)})（それ以外）= <b>${r.RIV}</b></p>`;let s=r.interleaved?`<p>VRB-to-PRB mapping = interleaved（vrb-ToPRB-Interleaver = n${r.L_i}）。BWP を ${e(`L`)}${$(e(`i`))} = ${r.L_i} RB の bundle に分け（bundle 0 は ${e(`L`)}${$(e(`i`))} − ${e(`N`)}${$(`BWP`)}<sup>start</sup> mod ${e(`L`)}${$(e(`i`))} = ${r.L_i-a%r.L_i} RB）、VRB bundle ${e(`j`)} を PRB bundle ${e(`f`)}(${e(`j`)}) に移す。最後の bundle はそのまま。</p>
       <p class="eq">${e(`f`)}(${e(`j`)}) = ${e(`r`)}${e(`C`)} + ${e(`c`)}、${e(`j`)} = ${e(`c`)}${e(`R`)} + ${e(`r`)}、${e(`R`)} = 2、${e(`C`)} = ⌊${e(`N`)}${$(`bundle`)}/${e(`R`)}⌋</p>
       <p class="eq-num">${e(`N`)}${$(`bundle`)} = ⌈(${i} + ${a%r.L_i})/${r.L_i}⌉ = ${r.N_bundle}、${e(`C`)} = ${Math.floor(r.N_bundle/2)}。偶数番目の bundle が前半、奇数番目が後半に行き、連続する VRB が周波数で離れる（周波数ダイバーシチ）</p>`:`<p>VRB-to-PRB mapping = non-interleaved: VRB ${e(`n`)} → PRB ${e(`n`)}。${n.pdsch.vrb_ToPRB_Interleaver===null?`vrb-ToPRB-Interleaver が未設定なので DCI のこのフィールドは 0 ビット。`:``}</p>`;return`
  <article class="st" id="fa" aria-labelledby="fa-h">
    ${Zr(`fa`,`VRB, PRB`,`Frequency domain resource allocation と VRB → PRB`,`5.1.2.2 / 38.211 7.3.1.6`,ci)}
    <div class="st-b">
      <div class="explain">
        <p>DCI の Frequency domain resource assignment は virtual resource block（VRB）を指す。データは VRB の順に詰め（38.211 7.3.1.5）、各 VRB を physical resource block（PRB）に写して置く（7.3.1.6）。BWP は carrier 全体（${e(`N`)}${$(`BWP`)}<sup>start</sup> = ${a}、${e(`N`)}${$(`BWP`)}<sup>size</sup> = ${i}）。</p>
        <h4 class="sub">38.214 5.1.2.2: どの VRB か（resourceAllocation = ${n.pdsch.resourceAllocation}）</h4>
        ${o}
        <h4 class="sub">38.211 7.3.1.6: VRB から PRB へ</h4>
        ${s}
        <dl class="vals"><dt>割り当てた VRB</dt><dd>${r.vrbs.length} 個</dd><dt>PRB（VRB の順）</dt><dd>${r.prbs.slice(0,16).join(`, `)}${r.prbs.length>16?`, …`:``}</dd></dl>
      </div>
      <div class="viz"><div class="chart" id="c-vp"></div><p class="viz-cap">上が VRB、下が PRB（左が RB 0）。割り当てた VRB とその行き先を線で結ぶ${r.raType===0?`。上の区切りは RBG`:r.interleaved?`。下の区切りは bundle`:``}</p></div>
    </div>
  </article>`}var di=`38.212`;function fi(t,n){let r=t.dlsch,i=r.info,a=t.derived.G,o=t.derived.Q_m,s=i.lbrm,c=i.R,l=`BG${i.BG}`,u=i.A<=292?`${e(`A`)} = ${i.A} ≤ 292`:i.A<=3824&&c<=.67?`${e(`A`)} = ${i.A} ≤ 3824 かつ ${e(`R`)} = ${c.toFixed(3)} ≤ 0.67`:c<=.25?`${e(`R`)} = ${c.toFixed(3)} ≤ 0.25`:`どの BG2 条件にも当てはまらない（${e(`A`)} = ${i.A}, ${e(`R`)} = ${c.toFixed(3)}）`,d=i.K_prime-i.L_CB,f=Math.min(i.C,6),p=Array.from({length:f},(t,n)=>`<div class="cb-r"><span class="v">${e(`c`)}${$(String(n))}</span>${ti([[`k-info`,d],[`k-cbcrc`,i.L_CB],[`k-fill`,i.F]],`c_${n}`)}</div>`).join(``),m=r.d.subarray(0,i.N),h=0;for(let e=0;e<i.N;e++)m[e]===255&&h++;let g=i.K-2*i.Z_c,_=g-h,v=i.N-g,y=i.E[0],b=[];{let e=i.k0,t=0,n=i.k0;for(;t<y&&b.length<8;)m[e]!==255&&t++,e++,(e===i.N_cb||t===y)&&(b.push([n,e]),n=0,e===i.N_cb&&(e=0))}let x=e=>`${(100*e/i.N).toFixed(3)}%`,S=b.slice(0,4).map(([e,t],n)=>`<div class="cb-r"><span class="v lap">${n+1} 周目</span><div class="sbar buf"><span class="rd" style="left:${x(e)};width:${x(t-e)}"></span>${i.N_cb<i.N?`<span class="cut" style="left:${x(i.N_cb)}"></span>`:``}</div></div>`).join(``),C=[[0,17,33,56],[0,13,25,43]][i.BG-1][n.alloc.rv_id],w=i.BG===1?66:50,T=n.alloc.rv_id===0?`${e(`k`)}${$(`0`)} = 0`:`${e(`k`)}${$(`0`)} = ⌊${C}${e(`N`)}${$(`cb`)}/(${w}${e(`Z`)}${$(`c`)})⌋${e(`Z`)}${$(`c`)} = ⌊${C}·${Q(i.N_cb)}/(${w}·${i.Z_c})⌋·${i.Z_c} = ${Q(i.k0)}`,E=i.E.length<=8?i.E.join(`, `):`${i.E.slice(0,4).join(`, `)}, …, ${i.E.slice(-2).join(`, `)}`;return`
  <article class="st" id="u1" aria-labelledby="u1-h">
    ${Zr(`u1`,`b`,`Transport block CRC attachment`,`7.2.1 → 5.1`,di)}
    <div class="st-b">
      <div class="explain">
        <p>MAC から来た transport block ${e(`a`)}（${e(`A`)} = ${Q(i.A)}）に CRC を付ける。${e(`A`)} &gt; 3824 なら CRC24A、それ以外は CRC16（UL-SCH と同じ）。</p>
        <dl class="vals"><dt>CRC</dt><dd>${i.crc}（${e(`L`)} = ${i.L_TB}）</dd><dt>${e(`B`)} = ${e(`A`)} + ${e(`L`)}</dt><dd>${Q(i.B)}</dd></dl>
      </div>
      <div class="viz"><div class="bits b212">${ei(`a 先頭`,r.a,0)}${ei(`b 末尾`,r.b,Math.max(0,i.B-32),i.L_TB)}</div></div>
    </div>
  </article>
  ${Qr(`u2`,`–`,`LDPC base graph selection`,`7.2.2`,`${e(`A`)} ≤ 292、または ${e(`A`)} ≤ 3824 かつ ${e(`R`)} ≤ 0.67、または ${e(`R`)} ≤ 0.25 なら BG2。いま ${u} → <b>${l}</b>`,di)}
  <article class="st" id="u3" aria-labelledby="u3-h">
    ${Zr(`u3`,`c<sub>r</sub>`,`Code block segmentation`,`7.2.3 → 5.2.2`,di)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`b`)} を ${e(`K`)}${$(`cb`)} = ${i.BG===1?8448:3840} 以下の code block に分け、2 つ以上なら各 CB に CRC24B を付け、filler で ${e(`K`)} まで埋める。</p>
        <dl class="vals"><dt>${e(`C`)}</dt><dd>${i.C}</dd><dt>${e(`K`)}′</dt><dd>${Q(i.K_prime)}</dd><dt>${e(`K`)}${$(`b`)} / ${e(`Z`)}${$(`c`)}</dt><dd>${i.K_b} / ${i.Z_c}（${e(`i`)}${$(`LS`)} = ${i.i_LS}）</dd><dt>${e(`K`)}</dt><dd>${Q(i.K)}</dd><dt>filler ${e(`F`)}</dt><dd>${i.F}</dd></dl>
      </div>
      <div class="viz">${ni}<div class="cbs">${p}</div><p class="viz-cap">${i.C>f?`先頭 ${f} 個（全 ${i.C} 個）。`:``}長さは ${e(`K`)} に対する比率</p></div>
    </div>
  </article>
  <article class="st" id="u4" aria-labelledby="u4-h">
    ${Zr(`u4`,`d<sub>r</sub>`,`LDPC encoding`,`7.2.4 → 5.3.2`,di)}
    <div class="st-b">
      <div class="explain">
        <p>${l}・${e(`Z`)}${$(`c`)} = ${i.Z_c} で CB ごとに符号化し、${e(`N`)} = ${w}${e(`Z`)}${$(`c`)} = ${Q(i.N)} ビットにする。先頭 2${e(`Z`)}${$(`c`)} の情報ビットは送らない。</p>
      </div>
      <div class="viz">${ni}<div class="cbs"><div class="cb-r"><span class="v">${e(`d`)}${$(`0`)}</span>${ti([[`k-info`,_],[`k-fill`,h],[`k-par`,v]],`d_0`)}</div></div>
        <p class="viz-cap">${e(`d`)}${$(`0`)}: 情報 ${Q(_)} + &lt;NULL&gt; ${h} + parity ${Q(v)}</p></div>
    </div>
  </article>
  <article class="st" id="u5" aria-labelledby="u5-h">
    ${Zr(`u5`,`f<sub>r</sub>`,`Rate matching（limited buffer）`,`7.2.5 → 5.4.2`,di)}
    <div class="st-b">
      <div class="explain">
        <p>DL-SCH は常に ${e(`I`)}${$(`LBRM`)} = 1 でレートマッチングする（7.2.5）。UE の受信バッファ（soft buffer）の大きさに合わせ、循環バッファを ${e(`N`)}${$(`cb`)} = min(${e(`N`)}, ${e(`N`)}${$(`ref`)}) で打ち切る。${e(`N`)}${$(`ref`)} は「この UE が受け得る最大の TB」TBS${$(`LBRM`)} から決まる。</p>
        <p class="eq">TBS${$(`LBRM`)}: 38.214 5.1.3.2 を レイヤ数 min(${e(`X`)}, 4) = ${s.maxLayers}${s.maxMIMO_Layers===null?`（maxMIMO-Layers が未設定 → UE の最大 4 とみなす）`:`（maxMIMO-Layers = ${s.maxMIMO_Layers}）`}、${e(`Q`)}${$(`m`)} = ${s.Q_m_max}、${e(`R`)} = 948/1024、${e(`N`)}${$(`RE`)} = 156·${e(`n`)}${$(`PRB,LBRM`)} で解く</p>
        <p class="eq-num">${e(`n`)}${$(`PRB,LBRM`)} = ${s.n_PRB_LBRM}（Table 5.4.2.1-1、BWP ${t.freq.N_BWP_size} RB）、${e(`N`)}${$(`RE`)} = ${Q(s.N_RE)}、${e(`N`)}${$(`info`)} = ${Jr(s.N_info,1)} → TBS${$(`LBRM`)} = ${Q(s.TBS_LBRM)}</p>
        <p class="eq">${e(`N`)}${$(`ref`)} = ⌊TBS${$(`LBRM`)}/(${e(`C`)}·${e(`R`)}${$(`LBRM`)})⌋、${e(`R`)}${$(`LBRM`)} = 2/3 → ⌊${Q(s.TBS_LBRM)}/(${i.C}·2/3)⌋ = ${Q(i.N_ref)}</p>
        <p class="eq-num">${e(`N`)}${$(`cb`)} = min(${Q(i.N)}, ${Q(i.N_ref)}) = <b>${Q(i.N_cb)}</b>${i.N_cb<i.N?`（parity の後ろ ${Q(i.N-i.N_cb)} ビットは送らない）`:`（打ち切りなし）`}</p>
        <p class="eq">${T}（rv${$(`id`)} = ${n.alloc.rv_id}, Table 5.4.2.1-2）</p>
        <dl class="vals"><dt>${e(`E`)}${$(`r`)}</dt><dd>${E}（${e(`N`)}${$(`L`)} = ${t.mcs.v}, ${e(`Q`)}${$(`m`)} = ${o}）</dd><dt>${e(`G`)}</dt><dd>${Q(a)}</dd></dl>
      </div>
      <div class="viz">
        <div class="legend"><span><i class="k-rd"></i>読み出し範囲（${e(`E`)}${$(`0`)} = ${Q(y)}）</span>${i.N_cb<i.N?`<span><i class="k-cut"></i>${e(`N`)}${$(`cb`)}（ここで折り返す）</span>`:``}</div>
        <div class="cbs"><div class="cb-r"><span class="v lap">${e(`d`)}${$(`0`)}</span>${ti([[`k-info`,_],[`k-fill`,h],[`k-par`,v]],`d_0`)}</div>${S}</div>
        <p class="viz-cap">横軸は ${e(`d`)}${$(`0`)} 全体（${e(`N`)} = ${Q(i.N)}）。${b.length>1?`${b.length} 周読む。`:`1 周に収まる。`}</p>
      </div>
    </div>
  </article>
  ${Qr(`u6`,`g`,`Code block concatenation`,`7.2.6 → 5.5`,`${e(`f`)}${$(`0`)} … ${e(`f`)}${$(`C−1`)} を並べて ${e(`g`)}（${e(`G`)} = ${Q(a)}）`,di)}`}function pi(t,n){let r=t.ports,i=t.derived,a=r.duration===2,o=e=>e.map(e=>e>0?`+1`:`−1`).join(`, `),s=r.dmrsPorts.map((e,t)=>`<tr><td>${t}</td><td>${Yr(e.port)}</td><td>${e.lambda}</td><td>${e.Delta}</td><td>${o(e.w_f)}</td>${a?`<td>${o(e.w_t)}</td>`:``}</tr>`).join(``),c=[`0 dB`,`−3 dB`,`−4.77 dB`][r.nCdmGroupsWithoutData-1],l=n.alloc.n_SCID===0?n.pdsch.scramblingID0===null?`physCellId`:`scramblingID0`:n.pdsch.scramblingID1===null?`physCellId`:`scramblingID1`,u=i.dmrs.map(e=>`<tr><td>${e.l}</td><td>${Kr(e.c_init)}</td><td>${Q(e.c_init)}</td></tr>`).join(``),d=r.type2?`6${e(`n`)} + ${e(`k`)}′ + Δ`:`4${e(`n`)} + 2${e(`k`)}′ + Δ`;return`
  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${Zr(`dmrs`,`r`,`DMRS（sequence と port）`,`7.4.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p class="eq">${e(`r`)}(${e(`n`)}) = ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)})) + ${e(`j`)} ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)}+1))</p>
        <p class="eq">${e(`c`)}${$(`init`)} = (2<sup>17</sup>(14${e(`n`)}${$(`s,f`)}<sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}${$(`ID`)} + 1) + 2${e(`N`)}${$(`ID`)} + ${e(`n`)}${$(`SCID`)}) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}${$(`ID`)} = ${i.N_ID}（${l}、${e(`n`)}${$(`SCID`)} = ${n.alloc.n_SCID}）</p>
        <table class="tbl"><thead><tr><th>${e(`l`)}</th><th>${e(`c`)}${$(`init`)}</th><th>10 進</th></tr></thead><tbody>${u}</tbody></table>
        <p>DCI の Antenna port(s) = ${r.value}（38.212 ${r.table}）→ port ${r.dmrsPorts.map(e=>Yr(e.port)).join(`, `)}、データ無し CDM group ${r.nCdmGroupsWithoutData} 個、${a?`double-symbol`:`single-symbol`}。layer ${e(`j`)} は antenna port ${e(`p`)}${$(e(`j`))} = 1000 + DM-RS port（7.3.1.4 は恒等写像）。</p>
        <table class="tbl"><thead><tr><th>layer ${e(`j`)}</th><th>${e(`p`)}</th><th>λ</th><th>Δ</th><th>${e(`w`)}${$(`f`)}</th>${a?`<th>${e(`w`)}${$(`t`)}</th>`:``}</tr></thead><tbody>${s}</tbody></table>
        <p class="eq">${e(`a`)}${$(`${e(`k`)},${e(`l`)}`)}<sup>(${e(`p`)}${$(e(`j`))})</sup> = ${e(`β`)}${$(`PDSCH`)}<sup>DMRS</sup> ${e(`w`)}${$(`f`)}(${e(`k`)}′) ${e(`w`)}${$(`t`)}(${e(`l`)}′) ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′)、${e(`k`)} = ${d}（CRB 0 から）</p>
        <p class="eq-num">CDM group ${r.nCdmGroupsWithoutData} 個 → β${$(`DMRS`)} = ${c}（38.214 Table 4.1-1）→ ${e(`β`)}${$(`PDSCH`)}<sup>DMRS</sup> = ${i.beta_DMRS.toFixed(4)}</p>
        <p class="note">表 7.4.1.1.2-1 / -2 の値は PUSCH の 6.4.1.1.3 と同じ。PUSCH と違い precoding 行列 ${e(`W`)} を掛けないので、各 port は自分の CDM group の RE にだけ DM-RS を置く（他の group の RE はその port では 0）。dmrs-Downlink-r16 が無いので系列はどの port も同じ。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">${e(`r`)}（割り当てた PRB の分、DM-RS symbol ごとに連結。${Q(t.r.length/2)} 点）</p></div>
    </div>
  </article>`}function mi(t,n){let r=t.ptrs,i=`38.214 5.1.6.3 → 38.211 7.4.1.2`;if(!r.configured)return Qr(`ptrs`,`–`,`PT-RS`,i,`phaseTrackingRS が未設定なので送らない（左の「PT-RS」で設定できる）`);if(!r.present)return Qr(`ptrs`,`–`,`PT-RS`,i,`送らない: ${r.reason}`);let a=n.pdsch.ptrs,o=r.N_RB,s=n.slot.n_RNTI,c=a.timeDensity?`ptrs-MCS = ${a.timeDensity.join(`, `)}, ${r.ptrsMcs4}（ptrs-MCS4）、${e(`I`)}${$(`MCS`)} = ${n.alloc.I_MCS} → ${r.L}`:a.frequencyDensity?`timeDensity が省略 → 1`:`どちらも省略 → ${e(`L`)} = 1、${e(`K`)} = 2（${t.mcs.table} の MCS と RB 数が下限以上なので送る）`,l=a.frequencyDensity?`${e(`N`)}${$(`RB0`)}, ${e(`N`)}${$(`RB1`)} = ${a.frequencyDensity.join(`, `)}、${e(`N`)}${$(`RB`)} = ${o} → ${r.K}`:`frequencyDensity が省略 → 2`,u=o%r.K===0?r.K:o%r.K,d=o%r.K===0?`${e(`n`)}${$(`RNTI`)} mod ${r.K}`:`${e(`n`)}${$(`RNTI`)} mod (${o} mod ${r.K})`,f=`<div class="pos-strip" role="img" aria-label="PT-RS の subcarrier">${r.subcarriers.map(e=>`<i style="left:${(100*e/t.grid.nSc).toFixed(3)}%;width:${Math.max(100/t.grid.nSc,.25).toFixed(3)}%" title="k = ${e}"></i>`).join(``)}</div>
    <div class="buf-ax"><span>0</span><span>grid の subcarrier ${e(`k`)}</span><span>${t.grid.nSc-1}</span></div>`;return`
  <article class="st" id="ptrs" aria-labelledby="ptrs-h">
    ${Zr(`ptrs`,`PT-RS`,`PT-RS（Phase-tracking reference signal）`,`7.4.1.2.1, 7.4.1.2.2`)}
    <div class="st-b">
      <div class="explain">
        <h4 class="sub">38.214 5.1.6.3: 送るか・どの密度か</h4>
        <dl class="vals"><dt>時間密度 ${e(`L`)}${$(`PT-RS`)}</dt><dd>${c}</dd><dt>周波数密度 ${e(`K`)}${$(`PT-RS`)}</dt><dd>${l}</dd>
          <dt>port</dt><dd>1 codeword なので最小の DM-RS port ${Yr(r.dmrsPort)}（layer ${r.layer}）に関連付ける</dd>
          <dt>電力</dt><dd>epre-Ratio = ${r.epreRatio}、υ = ${t.mcs.v} → ρ${$(`PTRS`)} = ${r.rho_dB} dB（Table 4.1-2）→ ${e(`β`)}${$(`PT-RS`)} = 10<sup>ρ/20</sup> = ${r.beta.toFixed(4)}</dd></dl>
        <h4 class="sub">38.211 7.4.1.2: どこに・何を置くか</h4>
        <p class="eq">${e(`k`)} = ${e(`k`)}${$(`ref`)}<sup>RE</sup> + (${e(`i`)}${e(`K`)}${$(`PT-RS`)} + ${e(`k`)}${$(`ref`)}<sup>RB</sup>)·12（割り当てた RB を低い方から 0〜${o-1} と数える）</p>
        <p class="eq-num">${e(`k`)}${$(`ref`)}<sup>RB</sup> = ${d} = ${s} mod ${u} = ${r.k_ref_RB}、${e(`k`)}${$(`ref`)}<sup>RE</sup> = ${r.k_ref_RE}（Table 7.4.1.2.2-1、port ${Yr(r.dmrsPort)}、offset${[`00`,`01`,`10`,`11`][r.resourceElementOffset]}）</p>
        <p class="eq-num">symbol（${e(`L`)}${$(`PT-RS`)} = ${r.L}、DM-RS の直後から数え直す）: ${e(`l`)} = ${r.symbols.join(`, `)}</p>
        <p class="eq">値: ${e(`r`)}${$(e(`k`))} = ${e(`r`)}(2${e(`m`)} + ${e(`k`)}′)、最初の DM-RS symbol ${e(`l`)} = ${r.dmrsSymbol} の DM-RS 系列を、PT-RS の ${e(`k`)} に対応する位置で取る（${e(`w`)}${$(`f`)} は掛けない）</p>
        <p class="note">${t.freq.interleaved||t.freq.raType===0?`割り当てた PRB が飛び飛びでも、PRB を低い方から詰めて 0〜N_RB − 1 と数える（このシミュレータの解釈）。`:``}PT-RS の RE は他の port でもデータを置かない（7.3.1.5）。</p>
      </div>
      <div class="viz">${ii(n.alloc.S,n.alloc.L,t.derived.dmrsSymbols,r.symbols)}${f}<div class="chart sq" id="c-pt"></div>
        <p class="viz-cap">${e(`r`)}${$(e(`k`))}（1 symbol 分 ${r.subcarriers.length} 点、β を掛ける前）</p></div>
    </div>
  </article>`}function hi({r:t,cfg:n},r){let i=t.derived,a=si[i.Q_m],o=t.mcs.v,s=0,c=0,l=0,u=0;for(let e of t.grid.kind)e===1?s++:e===2?c++:e===3?l++:e===4&&u++;let d=n.pdsch.dataScramblingIdentityPDSCH===null?`physCellId（${e(`N`)}${$(`ID`)}<sup>cell</sup>）`:`dataScramblingIdentityPDSCH`,f=`拡大: ${e(`k`)} = ${r.win[0]}〜${r.win[0]+r.win[1]-1}（RB ${Math.floor(r.win[0]/12)}〜${Math.floor((r.win[0]+r.win[1]-1)/12)}）`,p=o>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="antenna port">${t.ports.dmrsPorts.map((e,t)=>`<button type="button" role="radio" aria-checked="${r.port===t}" data-v="${t}">${Yr(e.port)}</button>`).join(``)}</div>`:``,m=[...new Set(t.cpLengths)],h=Array.from({length:4},(t,n)=>`<tr><td>${n}</td>${Array.from({length:o},(t,r)=>`<td>${e(`d`)}(${o*n+r})</td>`).join(``)}</tr>`).join(``);return`
  ${li(t,n)}
  ${fi(t,n)}

  <article class="st" id="s8" aria-labelledby="s8-h">
    ${Zr(`s8`,`b̃`,`Scrambling`,`7.3.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2</p>
        <p class="eq">${e(`c`)}${$(`init`)} = ${e(`n`)}${$(`RNTI`)}·2<sup>15</sup> + ${e(`q`)}·2<sup>14</sup> + ${e(`n`)}${$(`ID`)}</p>
        <p class="eq-num">= ${n.slot.n_RNTI}·2<sup>15</sup> + 0·2<sup>14</sup> + ${i.n_ID} = ${Q(i.c_init)}（${Kr(i.c_init)}）</p>
        <dl class="vals"><dt>${e(`n`)}${$(`ID`)}</dt><dd>${i.n_ID}（${d}）</dd><dt>${e(`q`)}</dt><dd>0（codeword 0。1 codeword だけ）</dd><dt>長さ</dt><dd>${e(`G`)} = ${Q(i.G)}</dd></dl>
        <p class="note">PUSCH との違いは ${e(`q`)}·2<sup>14</sup> の項（2 codeword のとき codeword ごとに系列を変える）。</p>
      </div>
      <div class="viz"><div class="bits">${$r(`b`,t.dlsch.g)}${$r(`c`,t.c)}${$r(`b̃`,t.bTilde)}</div></div>
    </div>
  </article>

  <article class="st" id="s9" aria-labelledby="s9-h">
    ${Zr(`s9`,`d`,`Modulation`,`7.3.1.2 → ${a.cl}`)}
    <div class="st-b">
      <div class="explain">
        <p>${i.Q_m} ビットずつ ${qr(i.Q_m)} の点に写す（Table 7.3.1.2-1: QPSK〜1024QAM）。</p>
        <p class="eq">${a.eq}</p>
        <dl class="vals"><dt>symbol 数</dt><dd>${Q(t.d.length/2)} = ${e(`G`)}/${i.Q_m}</dd><dt>平均電力</dt><dd>${ri(t.d).toFixed(3)}</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div></div>
    </div>
  </article>

  ${o===1?Qr(`s10`,`x`,`Layer mapping`,`7.3.1.3`,`1 layer なのでそのまま（${e(`x`)}<sup>(0)</sup>(${e(`i`)}) = ${e(`d`)}(${e(`i`)})）`):`
  <article class="st" id="s10" aria-labelledby="s10-h">
    ${Zr(`s10`,`x`,`Layer mapping`,`7.3.1.3 → Table 7.3.1.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p class="eq">${e(`x`)}<sup>(${e(`j`)})</sup>(${e(`i`)}) = ${e(`d`)}(${e(`υ`)}${e(`i`)} + ${e(`j`)})、${e(`j`)} = 0…${o-1}、${e(`M`)}${$(`symb`)}<sup>layer</sup> = ${Q(t.x[0].length/2)}</p>
        <table class="tbl"><thead><tr><th>${e(`i`)}</th>${Array.from({length:o},(t,n)=>`<th>${e(`x`)}<sup>(${n})</sup></th>`).join(``)}</tr></thead><tbody>${h}</tbody></table>
        <p class="note">υ = DM-RS port 数（DL の DCI にはレイヤ数のフィールドが無く、Antenna port(s) の行で決まる）。5 layer 以上は 2 codeword（このシミュレータは扱わない）。</p>
      </div>
      <div class="viz"><div class="layers n${o}">${Array.from({length:o},(t,n)=>`<figure><figcaption>${e(`x`)}<sup>(${n})</sup></figcaption><div class="chart sq" id="c-x${n}"></div></figure>`).join(``)}</div></div>
    </div>
  </article>`}

  ${Qr(`s11`,`y`,`Antenna port mapping`,`7.3.1.4`,`${e(`y`)}<sup>(${e(`p`)}${$(e(`j`))})</sup>(${e(`i`)}) = ${e(`x`)}<sup>(${e(`j`)})</sup>(${e(`i`)})（恒等写像）。port ${t.ports.dmrsPorts.map(e=>Yr(e.port)).join(`, `)}。実際のアンテナへの precoding は gNB の実装で、規格には無い`)}

  ${pi(t,n)}
  ${mi(t,n)}

  <article class="st" id="s13" aria-labelledby="s13-h">
    ${Zr(`s13`,`a<sub>k,l</sub>`,`Mapping to VRB / PRB`,`7.3.1.5, 7.3.1.6`)}
    <div class="st-b wide">
      <div class="explain">
        <p>割り当てた VRB の中で、まず ${e(`k`)}′（VRB の昇順）、次に ${e(`l`)} の順に ${e(`y`)} を詰める。DM-RS symbol のデータ無し CDM group と PT-RS の RE は飛ばす。各 VRB は 7.3.1.6 で決まる PRB に置く${t.freq.interleaved?`（interleaved なので、連続した VRB が離れた PRB に並ぶ）`:``}。</p>
        <dl class="vals"><dt>データ RE</dt><dd>${Q(s)}${o>1?`（× ${o} port）`:``}</dd><dt>DMRS RE</dt><dd>${Q(c)}</dd>${u?`<dt>データなし CDM group</dt><dd>${Q(u)}</dd>`:``}${l?`<dt>PT-RS RE</dt><dd>${Q(l)}</dd>`:``}<dt>grid</dt><dd>${t.grid.nSymb} symbol × ${t.grid.nSc} subcarrier</dd></dl>
        <div class="legend">
          <span><i style="background:var(--series-1)"></i>データ</span><span><i style="background:var(--series-2)"></i>DMRS</span>
          ${l?`<span><i style="background:var(--series-4)"></i>PT-RS</span>`:``}${u?`<span><i style="background:var(--cdm-rsv)"></i>データなし（CDM group）</span>`:``}
          ${o>1?`<span><i class="hatch-dmrs"></i>他の CDM group の DMRS（この port は 0）</span>`:``}${o>1&&l?`<span><i class="hatch-ptrs"></i>他の port の PT-RS（この port は 0）</span>`:``}
          <span><i style="background:var(--empty)"></i>空き</span>
        </div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${r.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
        <p class="note">grid の ${e(`k`)} = 0 は CRB ${e(`N`)}${$(`grid`)}<sup>start</sup> = ${i.N_grid_start}（PRB 0）。PDSCH mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}（${e(`S`)} = ${n.alloc.S}, ${e(`L`)} = ${n.alloc.L}）。</p>
      </div>
      <div class="viz">
        <figure><figcaption>slot 全体（全 port 合わせた種別）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <p class="re-cap" id="gd-cap">${f}</p>
        <div class="layers re-layers n${o}">${t.ports.dmrsPorts.map((e,n)=>`<figure><figcaption>port ${Yr(e.port)}（layer ${n}、λ = ${e.lambda}${t.ptrs.present&&t.ptrs.layer===n?`、PT-RS`:``}）</figcaption><div class="chart" id="c-gd${n}"></div></figure>`).join(``)}</div>
      </div>
    </div>
  </article>

  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${Zr(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>antenna port ごとに symbol ごとの IFFT と CP を付ける（PUSCH と同じ 5.3.1）。${p}</p>
        <dl class="vals"><dt>${e(`N`)}${$(`FFT`)}</dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}${$(`CP`)}</dt><dd>${m.join(` / `)} サンプル</dd><dt>PAPR（最大）</dt><dd>${t.ccdf[Math.min(r.port,t.ccdf.length-1)].maxPaprDb.toFixed(1)} dB</dd></dl>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示する symbol"><option value="-1"${r.sym===-1?` selected`:``}>slot 全体</option>${t.cpLengths.map((e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（割当帯域の平均 = 0 dB${o>1?`、port ${Yr(t.ports.dmrsPorts[r.port].port)}`:``}）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF${o>1?`（全 port）`:``}</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function gi(e,{r:t},n){let r=t=>e.querySelector(`#${t}`),i=t.mcs;r(`t-m1`).innerHTML=`<span class="th-t"><b>${qr(i.Q_m)}</b><br><small>R ${Number((i.R_x1024/1024).toFixed(3))}</small></span>`,r(`t-m2`).innerHTML=`<span class="th-t">${ii(i.S,i.L,t.derived.dmrsSymbols).split(`<div class="legend`)[0]}</span>`,r(`t-fa`).innerHTML=`<span class="th-t"><b>${i.n_PRB}</b><br><small>${t.freq.interleaved?`interleaved`:t.freq.raType===0?`RBG`:`PRB`}</small></span>`,r(`t-m3`).innerHTML=`<span class="th-t"><b>${Q(i.TBS)}</b><br><small>bit</small></span>`,G(r(`t-u1`),t.dlsch.b),G(r(`t-u3`),t.dlsch.c),G(r(`t-u4`),t.dlsch.d),G(r(`t-u5`),t.dlsch.f),G(r(`t-u6`),t.dlsch.g),G(r(`t-s8`),t.bTilde),U(r(`t-s9`),t.d,{color:Xr(`--series-1`),mini:!0}),U(r(`t-s10`),t.x[0],{color:Xr(`--series-1`),mini:!0}),U(r(`t-dmrs`),t.r,{color:Xr(`--series-2`),mini:!0}),t.ptrs.present?U(r(`t-ptrs`),t.ptrs.sequence,{color:Xr(`--series-4`),mini:!0}):r(`t-ptrs`).innerHTML=`<span class="th-t"><small>${t.ptrs.configured?`なし`:`未設定`}</small></span>`,Ce(r(`t-s13`),_i(t),`kind`,n.win,()=>{},!0),ge(r(`t-ofdm`),t.waveforms[0])}var _i=e=>({grid:e.grid.ports[0],kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb}),vi=[`空き`,`データ`,`DMRS`,`PT-RS`,`データなし（CDM group）`,`他の CDM group の DMRS（この port は 0）`,`他の port の PT-RS（この port は 0）`];function yi(e,t){let n=t.freq,r=n.N_BWP_size,{ctx:i,w:a}=se(e,120),o=(a-8-8)/r,s=new Set(n.vrbs),c=Xr(`--series-1`),l=Xr(`--empty`),u=Xr(`--ink-3`)||`#888`;i.font=`11px system-ui, sans-serif`,i.fillStyle=u,i.fillText(`VRB`,8,12),i.fillText(`PRB`,8,114);for(let e=0;e<r;e++)i.fillStyle=s.has(e)?c:l,i.fillRect(8+e*o,16,Math.max(o-+(o>3),.5),14);let d=new Set(n.prbs);for(let e=0;e<r;e++)i.fillStyle=d.has(e)?c:l,i.fillRect(8+e*o,88,Math.max(o-+(o>3),.5),14);let f=[];if(n.raType===0){let e=0;for(let t of n.rbgSizes)e+=t,f.push(e)}i.strokeStyle=Xr(`--ink-2`)||`#555`,i.lineWidth=1;for(let e of f.slice(0,-1))i.beginPath(),i.moveTo(8+e*o,14),i.lineTo(8+e*o,32),i.stroke();if(n.interleaved&&n.L_i){let e=n.L_i,t=e-n.N_BWP_start%e;for(let n=t;n<r;n+=e)i.beginPath(),i.moveTo(8+n*o,86),i.lineTo(8+n*o,104),i.stroke()}i.strokeStyle=c,i.globalAlpha=.45,n.vrbs.forEach((e,t)=>{i.beginPath(),i.moveTo(8+(e+.5)*o,30),i.lineTo(8+(n.prbs[t]+.5)*o,88),i.stroke()}),i.globalAlpha=1}function bi(e,t,n,r){let{r:i,cfg:a}=t,o=t=>e.querySelector(`#${t}`);yi(o(`c-vp`),i),U(o(`c-d`),i.d,{color:Xr(`--series-1`),label:`d`}),U(o(`c-r`),i.r,{color:Xr(`--series-2`),label:`r`}),i.mcs.v>1&&i.x.forEach((e,t)=>U(o(`c-x${t}`),e,{color:Xr(`--series-1`),label:`x^(${t})`})),i.ptrs.present&&U(o(`c-pt`),i.ptrs.sequence,{color:Xr(`--series-4`),label:`r_k`,range:1.6}),xi(e,t,n,r);let s=a.nFft,c=i.cpLengths,l=Math.min(n.port,i.waveforms.length-1),u=i.waveforms[l],d=i.psd[l],f=[],p=0;for(let e of c)f.push(p),p+=e+s;let[m,h]=n.sym<0?[0,u.length/2]:[f[n.sym],c[n.sym]+s],g=n.sym<0?c.map((e,t)=>[f[t],f[t]+e,`CP`]):[[0,c[n.sym],`CP`]],_=e=>Float32Array.from({length:h},(t,n)=>u[2*(m+n)+e]);W(o(`c-t`),{x:Float32Array.from({length:h},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:Xr(`--series-1`),y:_(0)},{name:`Q`,color:Xr(`--series-3`),y:_(1)}],bands:g,xFmt:e=>String(Math.round(e))}),W(o(`c-psd`),{x:Float32Array.from(d.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:Xr(`--series-1`),y:d.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let v=i.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e),y=1e-4;W(o(`c-ccdf`),{x:v.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:i.ccdf.map((e,t)=>({name:i.ccdf.length>1?Yr(i.ports.dmrsPorts[t].port):`CP-OFDM`,color:Xr([`--series-1`,`--series-2`,`--series-3`,`--series-4`][t%4]),y:Float32Array.from(v.paprDb,(t,n)=>Math.max(e.prob[n]??0,y))})),xFmt:e=>e.toFixed(0)})}function xi(e,{r:t},n,r){let i=t.mcs.v;Ce(e.querySelector(`#c-g`),_i(t),n.mode,n.win,r,!1,i>1?200:300);let a=t.derived.dmrsSymbols,o=t.ports.duration===2,s=t.ports.type2,c=12*t.derived.N_grid_start;t.ports.dmrsPorts.forEach((r,l)=>{let u={grid:t.grid.ports[l],kind:t.grid.portKinds[l],nSc:t.grid.nSc,nSymb:t.grid.nSymb,names:vi},d=e=>s?(c+e-r.Delta)%6:(c+e-r.Delta)/2%2,f=e=>o&&a.indexOf(e)%2==1?1:0,p=i>1?(e,t)=>u.kind[t*u.nSc+e]===2?r.w_f[d(e)]*r.w_t[f(t)]>0?`+`:`−`:null:void 0;we(e.querySelector(`#c-gd${l}`),u,n.mode,n.win,{h:i>1?260:300,mark:p})})}var Si=60;function Ci(n){document.title=`PDSCH シミュレータ — NR PHY`,n.innerHTML=`
  <div class="sim pdsch">
    <header class="sim-top">
      <div class="sim-title">
        <a class="crumb" href="#/channels?dir=dl">← Protocol stack と channel</a>
        <h1>PDSCH を 1 slot 送る</h1>
        <p>左で設定を変えると、MCS・TBS・DL-SCH 符号化・VRB から PRB への写像・DM-RS・PT-RS・波形が C++ コア（WASM）の計算結果でその場で更新される。</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="ghost" data-act="copy">URL をコピー</button>
        <p class="sim-badge">TS 38.211 V19.5.0・38.212 V19.4.0・38.214 V19.5.0・38.331 V19.4.0</p>
      </div>
    </header>
    <nav class="path" aria-label="信号の流れ">
      ${Gr.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${r===0?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=Lr(location.hash),l=[],u=null,d=null,p=[],m={},h=!1,g=null,_=0,x=0,S=``,C=!1,w={mode:`kind`,win:[0,24],sym:-1,port:0},E=new Map;async function D(){let e=`${c.bw}/${c.scs}`;return E.has(e)||E.set(e,await y(c.bw,c.scs)),E.get(e)??null}let k=()=>p.length>0||Object.keys(m).length>0;function A(){i.querySelector(`.panel`)&&Wr(i,{st:c,base:u,last:d,errors:p,bad:m,table:l,busy:h,ms:g}),a.classList.toggle(`stale`,k()&&!!d),n.querySelector(`.path`)?.classList.toggle(`stale`,k()&&!!d),k()?(o.hidden=!1,o.textContent=d?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let j=null;function M(){j?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];j=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st`).forEach(e=>j.observe(e))}let ee=()=>`拡大: ${e(`k`)} = ${w.win[0]}〜${w.win[0]+w.win[1]-1}（RB ${Math.floor(w.win[0]/12)}〜${Math.floor((w.win[0]+w.win[1]-1)/12)}）`,N=e=>{d&&(w.win=[Math.max(0,Math.min(e-12,d.r.grid.nSc-24)),24],P(!1))};function P(e=!0){if(!d)return;let t={r:d.r,cfg:d.cfg};if(e){let e=window.scrollY;a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=hi(t,w),M(),gi(n,t,w),bi(n,t,w,N),a.style.minHeight=``,Math.abs(window.scrollY-e)>=1&&window.scrollTo({top:e,behavior:`instant`})}else{let e=a.querySelector(`#gd-cap`);e&&(e.innerHTML=ee()),xi(n,t,w,N)}}function F(e=Si){h=!0,clearTimeout(x),x=window.setTimeout(I,e),A()}async function I(){let e=++_;h=!0;let n=await D();if(e!==_||C||!n&&(c.bw=20,c.scs=30,n=await D(),!n||e!==_))return;u=n;for(let e of Or)e.key in c.ov&&b(T(n,e.path),c.ov[e.key])&&delete c.ov[e.key];history.replaceState(null,``,Ir(c));let r=Nr(n,c),i=performance.now(),a;try{a=await v(r)}catch(e){if(e instanceof t)return;h=!1,p=[{field:``,message:`計算に失敗しました: ${e.message}`}],A();return}if(!(e!==_||C)){if(h=!1,g={worker:a.ms,total:performance.now()-i},a.result.ok){p=[],d={r:a.result,cfg:r};let e=a.result,t=Math.min(...e.freq.prbs)*12,n=`${e.grid.nSc}/${t}`;n!==S&&(S=n,w.win=[Math.max(0,Math.min(t,e.grid.nSc-24)),24]),w.win=[Math.min(w.win[0],Math.max(0,e.grid.nSc-24)),Math.min(24,e.grid.nSc)],w.port>=e.mcs.v&&(w.port=0),A(),P()}else p=a.result.errors,A()}}let L=e=>e in c.ov?c.ov[e]:u?T(u,kr[e].path):null;function R(){if(!u)return``;let e=Nr(u,c),t=e.carrier.carrierBandwidth,n=e.carrier.offsetToCarrier,r=e.pdsch.rbg_Size===`config2`,i=t<=36?r?4:2:t<=72?r?8:4:t<=144?r?16:8:16,a=Math.ceil((t+n%i)/i);return`1`.repeat(a)}function te(e,t){if(u){if(Pr(c,u,e,t),delete m[e],e===`ra`||e===`rat`){e===`ra`&&Pr(c,u,`rat`,t===`resourceAllocationType0`?0:1);let n=Number(L(`rat`))===0;n&&(L(`bmp`)===null||L(`bmp`)===``)&&Pr(c,u,`bmp`,R()),n&&(Pr(c,u,`vp`,!1),delete m.vp),delete m.rat,delete m.bmp}(e===`rbg`||e===`ofs`||e===`grid`)&&Number(L(`rat`))===0&&(Pr(c,u,`bmp`,R()),delete m.bmp),e===`ilv`&&t===null&&(Pr(c,u,`vp`,!1),delete m.vp),e===`ilv`&&t!==null&&Number(L(`rat`))===1&&Pr(c,u,`vp`,!0),(e===`dtype`||e===`mlen`)&&(Pr(c,u,`aport`,3),delete m.aport),e===`mlen`&&t===`len2`&&Number(L(`add`))>1&&Pr(c,u,`add`,1),F()}}function z(e){Object.assign(c,e);for(let e of[`grid`,`fft`,`rb0`,`nrb`])delete c.ov[e],delete m[e];Number(L(`rat`))===0&&delete c.ov.bmp,F(0),Number(L(`rat`))===0&&D().then(()=>{u&&(Pr(c,u,`bmp`,R()),F(0))})}let ne=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=O(kr[n].type,t.value);`err`in r?(m[n]=r.err,A()):n===`bmp`&&!/^[01]*$/.test(String(r.v??``))?(m[n]=`0 と 1 だけで書いてください（例: 1101）`,A()):te(n,r.v)},B=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)z({bw:+t.value});else if(r===`wsym`)w.sym=+t.value,d&&bi(n,d,w,N);else if(r&&kr[r]){let e=O(kr[r].type,t.value);`v`in e&&te(r,e.v)}},re=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gmode`)w.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),P(!1);else if(e===`gport`)w.port=+r.dataset.v,P(!0);else if(e===`scs`)z({scs:+r.dataset.v});else if(kr[e]){let t=O(kr[e].type,r.dataset.v);`v`in t&&te(e,t.v)}return}let i=t.closest(`[data-reset]`);if(i){let e=i.dataset.reset;delete c.ov[e],delete m[e],F(0);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let a=t.closest(`[data-go]`);a&&(e.preventDefault(),n.querySelector(`#${a.dataset.go}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))};s.addEventListener(`input`,ne),s.addEventListener(`change`,B),n.addEventListener(`click`,re);let ie=0,ae=()=>{cancelAnimationFrame(ie),ie=requestAnimationFrame(()=>{d&&(gi(n,d,w),bi(n,d,w,N))})};return window.addEventListener(`resize`,ae),(async()=>{l=await f(),C||(i.innerHTML=Ur(l),c=Lr(location.hash),u=await D(),C||(A(),await I()))})(),()=>{C=!0,clearTimeout(x),cancelAnimationFrame(ie),s.removeEventListener(`input`,ne),s.removeEventListener(`change`,B),n.removeEventListener(`click`,re),window.removeEventListener(`resize`,ae),j?.disconnect()}}var wi={dddsu:`DDDSU`,d7suu:`DDDDDDDSUU`,dsuuu:`DSUUU`},Ti={scs:30,dup:`dddsu`,nssb:8,ssb:2,ss0:0,ra:`4`,prach:79,nper:1,win:10,rard:1,miss:0,cr:`ok`,k2m3:1,k1m4:1,moff:5,winb:20,kb:1,gp:2,k0:0,k1:2,k2:2,pf:0,dl:`off`,dlat:0,ul:`off`,ulat:0,srp:10,sro:4,csi:`off`,csip:20,csio:9,ackcsi:`on`,srs:`off`,srsp:20,srso:14},Ei=[{key:`ra`,name:`初期アクセス（4-step）`,chain:[`SSB`,`SIB1`,`Msg1–4`,`HARQ-ACK`,`RRCSetupComplete`],set:{},fold:[3]},{key:`ra2`,name:`初期アクセス（2-step）`,chain:[`SSB・SIB1`,`MsgA`,`MsgB`,`HARQ-ACK`],set:{ra:`2`},fold:[3]},{key:`harq`,name:`Downlink data と HARQ`,chain:[`DCI 1_1`,`PDSCH`,`NACK`,`再送`,`ACK`],set:{dl:`nack`},fold:[1,2]},{key:`sr`,name:`Uplink data と SR`,chain:[`SR`,`DCI 0_1`,`PUSCH（BSR）`],set:{ul:`on`,ulat:1},fold:[1,2]},{key:`csi`,name:`CSI（periodic）`,chain:[`CSI-RS`,`CSI`,`DCI 1_1`,`PDSCH`],set:{csi:`p`,dl:`ack`,dlat:10},fold:[1,2]},{key:`acsi`,name:`CSI（aperiodic）`,chain:[`DCI 0_1`,`CSI-RS`,`CSI on PUSCH`],set:{csi:`a`},fold:[1,2]},{key:`mux`,name:`UCI の多重`,chain:[`HARQ-ACK + SR`,`DCI 0_1`,`CSI on PUSCH`],set:{dl:`ack`,ul:`on`,csi:`p`},fold:[1,2]},{key:`srs`,name:`SRS → PUSCH`,chain:[`SRS`,`SR`,`DCI 0_1`,`PUSCH`],set:{srs:`on`,ul:`on`,ulat:1},fold:[1,2]}],Di=e=>Ei.find(t=>t.key===e)??Ei[0],Oi=e=>({...Ti,...Di(e).set});function ki(e){let t={...Oi(e.p),...e.ov};return Pi(t.dup).some(e=>e.idx===t.prach)||(t.prach=Pi(t.dup)[0].idx),t.ssb>=t.nssb&&(t.ssb=t.nssb-1),t}function Ai(e){let t=new URLSearchParams(e.split(`?`)[1]??``),n=Di(t.get(`p`)??`ra`).key,r=Oi(n),i={};for(let[e,n]of t){if(e===`p`||!(e in r))continue;let t=r[e],a=typeof t==`number`?Number(n):n;(typeof t!=`number`||Number.isFinite(a))&&a!==t&&(i[e]=a)}return{p:n,ov:i}}function ji(e){let t=new URLSearchParams({p:e.p});for(let[n,r]of Object.entries(e.ov))t.set(n,String(r));return`#/procedures?${t}`}var Mi=[{idx:16,fmt:`0`,x:1,y:0,sf:[1],start:0,nSlots:0,nt:1,dur:0},{idx:19,fmt:`0`,x:1,y:0,sf:[1,6],start:0,nSlots:0,nt:1,dur:0},{idx:22,fmt:`0`,x:1,y:0,sf:[1,4,7],start:0,nSlots:0,nt:1,dur:0},{idx:12,fmt:`0`,x:2,y:1,sf:[1],start:0,nSlots:0,nt:1,dur:0}],Ni=[{idx:79,fmt:`A1`,x:1,y:0,sf:[9],start:0,nSlots:1,nt:6,dur:2},{idx:77,fmt:`A1`,x:1,y:0,sf:[9],start:0,nSlots:2,nt:6,dur:2},{idx:81,fmt:`A1`,x:1,y:0,sf:[4,9],start:0,nSlots:1,nt:6,dur:2},{idx:7,fmt:`0`,x:1,y:0,sf:[9],start:0,nSlots:0,nt:1,dur:0}],Pi=e=>e===`fdd`?Mi:Ni,Fi=e=>`${e.idx}: format ${e.fmt}・SFN mod ${e.x} = ${e.y}・subframe ${e.sf.join(`, `)}${e.nt>1?`・${e.nt} occasion / slot`:``}`,Ii=[{o:0,m:1,first:`0`},{o:0,m:.5,first:`0 / N_symb^CORESET`},{o:2,m:1,first:`0`},{o:2,m:.5,first:`0 / N_symb^CORESET`},{o:5,m:1,first:`0`},{o:5,m:.5,first:`0 / N_symb^CORESET`},{o:7,m:1,first:`0`},{o:7,m:.5,first:`0 / N_symb^CORESET`},{o:0,m:2,first:`0`},{o:5,m:2,first:`0`},{o:0,m:1,first:`1`},{o:0,m:1,first:`2`},{o:2,m:1,first:`1`},{o:2,m:1,first:`2`},{o:5,m:1,first:`1`},{o:5,m:1,first:`2`}],Li={10:[1,2,4,8,16],20:[1,2,4,8],40:[1,2,4],80:[1,2],160:[1]},Ri=[1,1],zi=[2,3],Bi=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),Vi=(e,t=``)=>e.map(e=>[e,`${e}${t}`]),Hi=e=>e.ra!==`2`,Ui=e=>e.ra!==`4`,Wi=[{title:`セル`,fields:[{key:`scs`,label:`SCS`,opts:()=>[[15,`15 kHz（μ = 0）`],[30,`30 kHz（μ = 1）`]]},{key:`dup`,label:`Duplex`,opts:()=>[[`fdd`,`FDD`],[`dddsu`,`TDD DDDSU`],[`d7suu`,`TDD DDDDDDDSUU`],[`dsuuu`,`TDD DSUUU`]]},{key:`nssb`,label:`SS/PBCH block の数`,opts:()=>Vi([1,4,8])},{key:`ssb`,label:`UE が選ぶ SSB`,opts:e=>Bi(0,e.nssb-1).map(e=>[e,`#${e}`])},{key:`ss0`,label:`searchSpaceZero`,opts:()=>Ii.map((e,t)=>[t,`${t}: O = ${e.o}・M = ${e.m}`])}]},{title:`Random access`,fields:[{key:`ra`,label:`種類`,opts:()=>[[`4`,`4-step`],[`2`,`2-step`],[`2fb`,`2-step → fallbackRAR`]]},{key:`prach`,label:`prach-ConfigurationIndex`,opts:e=>Pi(e.dup).map(e=>[e.idx,Fi(e)])},{key:`nper`,label:`SSB / PRACH occasion`,unit:`N`,opts:()=>Vi([1,2,4,8])},{key:`win`,label:`ra-ResponseWindow`,opts:()=>Vi([1,2,4,8,10,20,40,80],` slot`),show:Hi},{key:`winb`,label:`msgB-ResponseWindow`,opts:()=>Vi([1,2,4,8,10,20,40,80,160,320],` slot`),show:Ui},{key:`rard`,label:`応答を window の何 slot 目に返すか`,min:0,max:319},{key:`miss`,label:`応答を受けられない回数`,opts:()=>[[0,`0`],[1,`1（power ramping）`],[2,`2`]]},{key:`moff`,label:`msgA-PUSCH-TimeDomainOffset`,unit:`slot`,min:1,max:32,show:Ui},{key:`k2m3`,label:`Msg3 の K2`,unit:`slot`,min:1,max:32,show:Hi},{key:`cr`,label:`Contention resolution`,opts:()=>[[`ok`,`成功`],[`fail`,`1 回目は失敗（他の UE）`]],show:Hi},{key:`k1m4`,label:`Msg4 の K1`,unit:`1〜8`,min:1,max:8,show:Hi},{key:`kb`,label:`MsgB の k`,unit:`1〜8`,min:1,max:8,show:Ui}]},{title:`接続後の data`,fields:[{key:`dl`,label:`Downlink data`,opts:()=>[[`off`,`なし`],[`ack`,`あり（1 回で受かる）`],[`nack`,`あり（NACK → 再送）`]]},{key:`dlat`,label:`DCI 1_1 を送る slot`,unit:`段の先頭から`,min:0,max:200,show:e=>e.dl!==`off`},{key:`ul`,label:`Uplink data`,opts:()=>[[`off`,`なし`],[`on`,`あり（SR で grant を求める）`]]},{key:`ulat`,label:`データが来る slot`,unit:`段の先頭から`,min:0,max:200,show:e=>e.ul===`on`},{key:`k0`,label:`K0`,unit:`slot`,min:0,max:8},{key:`k1`,label:`K1 の最小`,unit:`slot`,min:0,max:15},{key:`k2`,label:`K2 の最小`,unit:`slot`,min:0,max:32},{key:`gp`,label:`gNB が応答するまで`,unit:`slot`,min:1,max:40}]},{title:`UCI と reference signal`,fields:[{key:`pf`,label:`HARQ-ACK・SR の PUCCH format`,opts:()=>[[0,`format 0`],[1,`format 1`]]},{key:`srp`,label:`SR の周期`,opts:()=>Vi([1,2,4,5,8,10,16,20,40,80],` slot`)},{key:`sro`,label:`SR の offset`,unit:`slot`,min:0,max:79},{key:`csi`,label:`CSI 報告`,opts:()=>[[`off`,`なし`],[`p`,`periodic（PUCCH）`],[`a`,`aperiodic（PUSCH）`]]},{key:`csip`,label:`CSI の周期`,opts:()=>Vi([5,10,20,40,80,160],` slot`),show:e=>e.csi===`p`},{key:`csio`,label:`CSI の offset`,unit:`slot`,min:0,max:159,show:e=>e.csi===`p`},{key:`ackcsi`,label:`simultaneousHARQ-ACK-CSI`,opts:()=>[[`on`,`true`],[`off`,`設定しない`]],show:e=>e.csi===`p`},{key:`srs`,label:`SRS（periodic）`,opts:()=>[[`off`,`なし`],[`on`,`あり`]]},{key:`srsp`,label:`SRS の周期`,opts:()=>Vi([5,10,20,40,80],` slot`),show:e=>e.srs===`on`},{key:`srso`,label:`SRS の offset`,unit:`slot`,min:0,max:79,show:e=>e.srs===`on`}]}],Gi=`#/pucch/sim`,Ki=`RRC のメッセージは DCCH（SRB1）→ DL-SCH → PDSCH で運ぶ。`;function qi(e){let t=+(e.scs===30),n=10<<t,r=e.dup===`fdd`?null:wi[e.dup],i=e=>r?r[e%r.length]:`F`,a=e=>i(e)!==`U`,o=e=>i(e)===`U`||i(e)===`F`,s=e=>{for(;!a(e);)e++;return e},c=e=>{for(;!o(e);)e++;return e},l=e=>`SFN ${Math.floor(e/n)%1024}・slot ${e%n}`,u=zi[t],d=[],f=[],p=0,m=1,h=new Map,g=e=>{let t=(h.get(e)??0)+1;return h.set(e,t),t===1?e:`${e}-${t}`},_=(e,t,n)=>{let r={...n,t:`msg`,id:g(n.id),ph:m,slot:e,pri:t,seq:p++};return d.push(r),r},v=(e,t,n)=>{d.push({...n,t:`proc`,id:g(n.id),ph:m,slot:e,pri:t,seq:p++})},y=(e,t,n,r,i)=>{d.push({t:`gap`,id:g(`gap`),ph:m,slot:e,pri:t,seq:p++,k:n,text:r,ref:i})},b=Math.floor(e.ssb/2);_(b,0,{id:`ssb`,kind:`sync`,from:`gNB`,ch:`SSB`,label:`SS/PBCH block #${e.ssb}`,sub:`PSS・SSS・PBCH（MIB）。${e.nssb} 個の beam のうち RSRP が最も高いもの`,desc:[`PSS と SSS で時間・周波数の同期をとり、physical-layer cell ID N<sub>ID</sub><sup>cell</sup> = 3N<sub>ID</sub><sup>(1)</sup> + N<sub>ID</sub><sup>(2)</sup>（1008 通り）を見つける（cell search）。`,`PBCH は MIB（BCCH → BCH）に、SFN の下位 4 ビット・half frame の位置などを足して運ぶ。MIB は 80 ms 周期で、その中で繰り返す。`,`SS/PBCH block は beam ごとに half frame の中に並ぶ（ここでは frame 0 の slot ⌊i/2⌋ に 2 個ずつ）。UE が選んだ index i = ${e.ssb} が、この後の SIB1 の slot と PRACH occasion を決める。`],fields:[[`systemFrameNumber`,`SFN の上位 6 ビット`],[`subCarrierSpacingCommon`,`SIB1・Msg2 / 4 の SCS（${e.scs} kHz）`],[`ssb-SubcarrierOffset`,`k<sub>SSB</sub>`],[`pdcch-ConfigSIB1`,`controlResourceSetZero と searchSpaceZero（= ${e.ss0}）`],[`cellBarred`,`このセルに来てよいか`]],calc:[[`SSB index i`,String(e.ssb)],[`Slot`,l(b)],[`SSB の周期`,`20 ms（初期アクセスで UE が仮定する値）`]],ref:`TS 38.213 4.1、TS 38.211 7.4.3、TS 38.331 MIB`});let x=Ii[e.ss0],S=x.o*(1<<t)+Math.floor(e.ssb*x.m),C=S%n,w=Math.floor(S/n)%2,T=w;for(;T*n+C<=b;)T+=2;let E=T*n+C;a(E)||(a(E+1)?E+=1:f.push(`SIB1 を探す slot n0 = ${C} と n0 + 1 がどちらも downlink にない（TDD の並びと searchSpaceZero = ${e.ss0}）。`)),v(b,5,{id:`coreset0`,at:`UE`,label:`CORESET#0 と SIB1 を探す slot を決める`,sub:`MIB の pdcch-ConfigSIB1 → n0 = ${C}（SFN mod 2 = ${w}）`,desc:[`controlResourceSetZero が Table 13-1〜13-10 の行を指し、CORESET#0 の RB 数・シンボル数・SSB からの RB offset が決まる。`,`searchSpaceZero が Table 13-11 の行を指し、O・M から SIB1 の DCI を探す 2 つの slot n0 と n0 + 1 が決まる。`,`n0 = (O·2<sup>μ</sup> + ⌊i·M⌋) mod N<sub>slot</sub><sup>frame,μ</sup>。⌊(O·2<sup>μ</sup> + ⌊i·M⌋) / N<sub>slot</sub><sup>frame,μ</sup>⌋ が偶数なら SFN が偶数の frame、奇数なら奇数の frame。`],calc:[[`O / M`,`${x.o} ms / ${x.m}`],[`最初のシンボル`,x.first],[`n0`,`(${x.o}·${1<<t} + ⌊${e.ssb}·${x.m}⌋) mod ${n} = ${C}`],[`Frame`,`SFN mod 2 = ${w}`]],ref:`TS 38.213 13（Table 13-11）`}),_(E,2,{id:`sidci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_0（SI-RNTI）`,sub:`Type0-PDCCH CSS（CORESET#0）`,desc:[`SIB1 を運ぶ PDSCH の割当。CRC を SI-RNTI（0xFFFF）でスクランブルする。`],fields:[[`Frequency domain resource assignment`,`CORESET#0 の大きさで数える RB`],[`Time domain resource assignment`,`K0・S・L の行（default table A）`],[`Modulation and coding scheme`,`I_MCS`],[`System information indicator`,`0 なら SIB1`]],calc:[[`Slot`,l(E)]],ref:`TS 38.212 7.3.1.2.1、TS 38.213 13`});let D=e.ra!==`4`;_(E,4,{id:`sib1`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`SIB1`,sub:D?`BCCH → DL-SCH。msgA-ConfigCommon・RACH-ConfigCommon・pucch-ResourceCommon`:`BCCH → DL-SCH。RACH-ConfigCommon・pucch-ResourceCommon・TDD の並び`,desc:[`SIB1 は 160 ms 周期で、その中で繰り返す。HARQ-ACK は返さない（broadcast）。`,`ServingCellConfigCommonSIB に、random access と RRC 接続までに使う common な PHY 設定（initial BWP、PDCCH・PDSCH・PUSCH・PUCCH の ConfigCommon、tdd-UL-DL-ConfigurationCommon）が入る。`],fields:[[`rach-ConfigCommon`,`prach-ConfigurationIndex = ${e.prach}・ssb-perRACH-Occasion = ${e.nper}・ra-ResponseWindow = sl${e.win}`],...D?[[`msgA-ConfigCommon`,`msgA-PRACH-ConfigurationIndex・msgA-PUSCH-TimeDomainOffset = ${e.moff}・msgB-ResponseWindow = sl${e.winb}`]]:[],[`pdcch-ConfigCommon`,`ra-SearchSpace（Type1-PDCCH CSS: RAR・Msg4 の DCI を探す）`],[`pucch-ConfigCommon`,`pucch-ResourceCommon（Table 9.2.1-1 の行）`],[`tdd-UL-DL-ConfigurationCommon`,r?`${r}（${r.length} slot 周期）`:`なし（FDD）`]],calc:[[`Slot`,l(E)],[`K0`,`0（同じ slot）`]],ref:`TS 38.331 SIB1、TS 38.213 13`});let O=Pi(e.dup).find(t=>t.idx===e.prach),k=O.fmt===`0`,A=e=>{if(e%O.x!==O.y)return[];let r=[];for(let i of O.sf)if(k)r.push({first:e*n+(i<<t),last:e*n+(i<<t)+(1<<t)-1,sId:O.start,tId:i});else{let a=t===0?[i]:O.nSlots===1?[2*i+1]:[2*i,2*i+1];for(let t of a)for(let i=0;i<O.nt;i++)r.push({first:e*n+t,last:e*n+t,sId:O.start+i*O.dur,tId:t})}return r.filter(e=>{for(let t=e.first;t<=e.last;t++)if(!o(t))return!1;return!0})},j=O.x*10,M=Array.from({length:O.x},(e,t)=>A(t).length).reduce((e,t)=>e+t,0),ee=Math.ceil(e.nssb/e.nper),N=Li[j]??[1],P=N.find(e=>e*M>=ee);M===0?f.push(`prach-ConfigurationIndex ${e.prach} の PRACH occasion が U slot に 1 つもない（TDD の並びと合わない）。`):P===void 0&&(P=N[N.length-1],f.push(`association period の中で ${e.nssb} 個の SSB を PRACH occasion に対応させきれない。`));let F=(P??1)*O.x,I=Math.floor(e.ssb/e.nper),L=64/e.nper,R=e.ssb%e.nper*L,te=e=>{if(M===0)return null;for(let t=Math.floor(Math.floor(e/n)/F);t<2048;t++){let n=[];for(let e=0;e<F;e++)n.push(...A(t*F+e));let r=Math.floor(n.length/ee)*ee;for(let t=0;t<r;t++)if(t%ee===I&&n[t].first>e)return{...n[t],j:t}}return null},z=(e,t)=>{let n=c(e+t);return{slot:n,k:n-e}},ne=(e,t)=>_(e,6,{id:t.id,kind:`uci`,from:`UE`,ch:`PUCCH`,label:t.label,sub:t.sub,desc:t.desc,calc:t.calc,ref:t.ref,href:`${Gi}${t.fmt===void 0?``:`?fmt=${t.fmt}`}`,goLabel:`PUCCH シミュレータを開く`}),B=1,re=E,ie=e.cr===`fail`&&e.ra!==`2`,ae=e.miss,oe=-1,V=-100;v(E,5,{id:`ro`,at:`UE`,label:`SSB と preamble・PRACH occasion を選ぶ`,sub:`SSB #${e.ssb} → ${e.nper} 個ずつ PRACH occasion に対応。preamble ${R}〜${R+L-1}`,desc:[`RSRP が rsrp-ThresholdSSB を超える SS/PBCH block を選ぶ。`,`SS/PBCH block の index は、preamble → 周波数 → slot の中の時間 → PRACH slot の順に、有効な PRACH occasion に対応させる。N 個の SSB が 1 つの PRACH occasion を共有し、SSB n には preamble n·64/N から R 個がつく。`,`PRACH occasion は prach-ConfigurationIndex = ${e.prach}（format ${O.fmt}・SFN mod ${O.x} = ${O.y}・subframe ${O.sf.join(`, `)}）。association period は frame 0 から数えて、すべての SSB が少なくとも 1 回対応する最小の長さ。`,...D?[`2-step では、RSRP が msgA-RSRP-Threshold を超えれば 2-step を選ぶ（近い UE は 2-step で済ませる）。`]:[]],calc:[[`PRACH configuration period`,`${j} ms（有効な occasion ${M} 個）`],[`Association period`,`${P??`-`} × ${j} ms`],[`対応の 1 周`,`⌈${e.nssb} / ${e.nper}⌉ = ${ee} occasion`],[`SSB #`+e.ssb+` の occasion`,`1 周の ${I} 番目`],[`Preamble の候補`,`${R}〜${R+L-1}（R = ${L}）`]],ref:`TS 38.213 8.1（Table 8.1-1）、TS 38.211 6.3.3.2、TS 38.321 5.1.2`});let se=(n,i)=>{let a=z(n+u,e.k2m3),o=a.k;o!==e.k2m3&&y(a.slot,-1,`K2 + Δ`,`K2 = ${o}（${e.k2m3} では U slot にならない）、Δ = ${u}`,`TS 38.214 6.1.2.1.1`),_(a.slot,6,{id:`msg3`,kind:`rrc`,from:`UE`,ch:`PUSCH`,label:`Msg3: RRCSetupRequest`,sub:`CCCH（SRB0）。RAR の UL grant・slot n + K2 + Δ`,desc:[`RAR の UL grant で PUSCH を送る。RRCSetupRequest（ue-Identity と establishmentCause）を CCCH で載せる。`,`K2 は UL grant の PUSCH time resource allocation が指す行、Δ は SCS ごとの追加の slot（Table 6.1.2.1.1-5）。`,`ra-ContentionResolutionTimer をこの PUSCH の後に始め、Msg4 を待つ。`],calc:[[`n（RAR）`,l(n)],[`K2`,`${o}${r?`（最小 ${e.k2m3}、U slot に合わせた）`:``}。default table A の行は j〜j + 3（j = ${Ri[t]}）`],[`Δ`,`${u}（μ = ${t}）`],[`Slot`,`n + ${o} + ${u} = ${l(a.slot)}`],[`RNTI`,`TC-RNTI ${i}`]],ref:`TS 38.213 8.3、TS 38.214 6.1.2.1.1、TS 38.331 RRCSetupRequest`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータを開く`});let c=s(a.slot+e.gp);_(c,2,{id:`m4dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_0（TC-RNTI）`,sub:`Type1-PDCCH CSS。K1・PUCCH resource indicator`,desc:[`Msg4 の PDSCH を割り当てる。HARQ-ACK をいつ（K1）、どの PUCCH resource で返すかもここで決める。`],fields:[[`PDSCH-to-HARQ_feedback timing indicator`,`3 ビット。K1 ∈ {1, …, 8}`],[`PUCCH resource indicator`,`Δ<sub>PRI</sub>（3 ビット）`],[`Time domain resource assignment`,`K0・S・L`]],calc:[[`m`,l(c)],[`RNTI`,`TC-RNTI ${i}`]],ref:`TS 38.212 7.3.1.2.1、TS 38.213 8.4`});let d=ie;if(_(c,4,{id:`msg4`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`Msg4: RRCSetup`,sub:`UE Contention Resolution Identity MAC CE + RRCSetup（masterCellGroup）`,desc:[`UE Contention Resolution Identity MAC CE に、受けた Msg3 の CCCH SDU の最初の 48 ビットを入れる。`,`RRCSetup の masterCellGroup に、この後の dedicated な設定（PUCCH-Config・SchedulingRequestConfig・PDSCH-Config など）が入る。`],fields:[[`UE Contention Resolution Identity`,`Msg3 の CCCH SDU の最初の 48 ビット`],[`masterCellGroup`,`dedicated な BWP・PUCCH・SR の設定`],[`radioBearerConfig`,`SRB1`]],calc:[[`Slot`,`${l(c)}（K0 = 0）`]],ref:`TS 38.213 8.4、TS 38.321 5.1.5 / 6.1.3.3、TS 38.331 RRCSetup`}),d)return ie=!1,v(c,5,{id:`crfail`,at:`UE`,label:`Contention resolution に失敗`,sub:`identity が自分の Msg3 と違う → HARQ-ACK は送らない`,desc:[`同じ preamble を選んだ別の UE の Msg3 が gNB に届いていた。Msg4 の identity が自分の CCCH SDU と一致しないので、この PDSCH を捨てる。`,`HARQ-ACK は contention resolution に成功したときだけ送り、NACK は送らない。TC-RNTI も捨て、backoff の後に preamble からやり直す。`],calc:[[`PREAMBLE_TRANSMISSION_COUNTER`,`${B} → ${B+1}`]],ref:`TS 38.321 5.1.5、TS 38.213 8.4`}),re=c,!1;v(c,5,{id:`cr`,at:`UE`,label:`Contention resolution に成功`,sub:`TC-RNTI ${i} → C-RNTI`,desc:[`Msg4 の UE Contention Resolution Identity が自分の CCCH SDU と一致すれば成功。TC-RNTI を C-RNTI にして random access を終える。`],ref:`TS 38.321 5.1.5`});let p=z(c,e.k1m4);return p.k>8&&f.push(`Msg4 の HARQ-ACK の K1 が ${p.k} になる（DCI 1_0 で指せるのは 1〜8）。`),p.k!==e.k1m4&&y(p.slot,-1,`K1`,`K1 = ${p.k}（${e.k1m4} では U slot にならない）`,`TS 38.213 9.2.3`),ne(p.slot,{id:`ack`,label:`UCI: HARQ-ACK（ACK）`,sub:`pucch-ResourceCommon の PUCCH。ACK だけを送る`,fmt:e.pf,desc:[`最初の UCI。dedicated な PUCCH-Config はまだ使わないので、SIB1 の pucch-ResourceCommon（Table 9.2.1-1 の 16 個の resource）から選ぶ。行 0〜2 は format 0、3〜15 は format 1。`,`resource は r<sub>PUCCH</sub> = ⌊2n<sub>CCE,0</sub> / N<sub>CCE</sub>⌋ + 2Δ<sub>PRI</sub>（n<sub>CCE,0</sub> は DCI の最初の CCE、N<sub>CCE</sub> は CORESET の CCE 数）。`,`contention resolution に成功したときだけ ACK を送る。`],calc:[[`m（Msg4）`,l(c)],[`K1`,`${p.k}${r?`（最小 ${e.k1m4}、U slot に合わせた）`:``}`],[`Slot`,`m + ${p.k} = ${l(p.slot)}`]],ref:`TS 38.213 8.4 / 9.2.1（Table 9.2.1-1）、TS 38.321 5.3.2.2`}),oe=p.slot,!0};for(let t=0;t<6&&oe<0;t++){let r=te(re);if(!r)break;let i=1+r.sId+14*r.tId,a=R+(7*t+3)%L,c=V+(B-1)*2,d=r.first===r.last?l(r.first):`${l(r.first)}〜${r.last%n}`,p=[[`Preamble`,`${a}（${R}〜${R+L-1} からランダム）`],[`PRACH occasion`,`${d}・最初のシンボル ${r.sId}`],[`PREAMBLE_RECEIVED_TARGET_POWER`,`${V} + (${B} − 1) × 2 = ${c} dBm`]];{if(!D)_(r.first,6,{id:`msg1`,kind:`sync`,from:`UE`,ch:`PRACH`,label:`Msg1: preamble ${a}`,sub:`RA-RNTI = ${i}・${c} dBm`,desc:[`Zadoff-Chu 系列の preamble。root 系列と cyclic shift の組み合わせでセルごとに 64 個ある。`,`送信電力の目標は preambleReceivedTargetPower から始め、応答が来ないたびに powerRampingStep ずつ上げる（ここでは −100 dBm、2 dB）。`,`RA-RNTI = 1 + s_id + 14 × t_id + 14 × 80 × f_id + 14 × 80 × 8 × ul_carrier_id。t_id は long preamble なら 15 kHz、short なら PRACH の SCS で数えた slot。`,`handover や PDCCH order では gNB が preamble を指定する（contention-free）。そのときは Msg2 で終わり、Msg3・Msg4 はない。`],calc:[...p,[`RA-RNTI`,`1 + ${r.sId} + 14 × ${r.tId} = ${i}`],[`送信回数`,String(B)]],ref:`TS 38.211 6.3.3、TS 38.213 8.1、TS 38.321 5.1.3`});else{let t=i+17920;_(r.first,6,{id:`msgap`,kind:`sync`,from:`UE`,ch:`PRACH`,label:`MsgA: preamble ${a}`,sub:`MsgB-RNTI = ${t}`,desc:[`4-step と同じく SSB に対応する PRACH occasion で preamble を送る（ここでは msgA-PRACH-ConfigurationIndex を 4-step と同じ値にし、occasion は別に設定したとする）。`,`MsgB-RNTI = RA-RNTI の式 + 14 × 80 × 8 × 2。4-step の RA-RNTI と重ならない。`],calc:[...p,[`MsgB-RNTI`,`1 + ${r.sId} + 14 × ${r.tId} + 14 × 80 × 8 × 2 = ${t}`],[`送信回数`,String(B)]],ref:`TS 38.213 8.1、TS 38.321 5.1.3a`});let n=r.first+e.moff;o(n)||f.push(`MsgA の PUSCH（${l(n)}）が U slot にない。msgA-PUSCH-TimeDomainOffset を変える。`),_(n,6,{id:`msgau`,kind:`rrc`,from:`UE`,ch:`PUSCH`,label:`MsgA: PUSCH（RRCSetupRequest）`,sub:`PRACH slot + msgA-PUSCH-TimeDomainOffset（${e.moff}）`,desc:[`preamble から PUSCH occasion と DM-RS resource が決まる。PRACH と同じ slot には置けない。grant を受けずに送るので、TA はまだ合っていない。`],calc:[[`PRACH slot`,l(r.first)],[`Slot`,`+ ${e.moff} = ${l(n)}`]],ref:`TS 38.213 8.1A、TS 38.321 5.1.3a`}),re=n}let d=D?r.first+e.moff:r.last,m=D?e.winb:e.win,h=s(d+1),g=h+m-1;if(y(h,-1,`Window`,`${D?`msgB`:`ra`}-ResponseWindow: ${l(h)} から ${m} slot（〜slot ${g%n}）`,D?`TS 38.213 8.2A、TS 38.321 5.1.4a`:`TS 38.213 8.2、TS 38.321 5.1.4`),ae>0){ae--,v(g,8,{id:`nores`,at:`UE`,label:`Window の中に ${D?`MsgB`:`RAR`} が来ない`,sub:`powerRampingStep だけ上げて preamble を送り直す`,desc:[`window が終わるまでに自分の preamble を指す応答が来なければ失敗。backoff（Backoff Indicator がなければ 0）の後、次の PRACH occasion で送り直す。`,`PREAMBLE_POWER_RAMPING_COUNTER を 1 増やし、送信電力を上げる。preambleTransMax に届くと上位層に問題を知らせる。`,...D?[`2-step では msgA-TransMax 回送っても応答がなければ 4-step に切り替える。`]:[]],calc:[[`PREAMBLE_TRANSMISSION_COUNTER`,`${B} → ${B+1}`]],ref:D?`TS 38.321 5.1.4a`:`TS 38.321 5.1.4`}),B++,re=g;continue}let b=s(h+e.rard);b>g&&f.push(`応答の slot（${l(b)}）が window（〜slot ${g%n}）の外。「window の何 slot 目」を小さくする。`);let x=`0x${(17921+t).toString(16).toUpperCase()}`;if(!D){if(_(b,2,{id:`radci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_0（RA-RNTI ${i}）`,sub:`Type1-PDCCH CSS（ra-SearchSpace）`,desc:[`RAR を運ぶ PDSCH の割当。UE は window の中でこの RA-RNTI の DCI を探す。`],calc:[[`n`,l(b)],[`Window の何 slot 目`,String(b-h)]],ref:`TS 38.212 7.3.1.2.1、TS 38.213 8.2`}),_(b,4,{id:`msg2`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`Msg2: Random access response`,sub:`RAPID = ${a}・TA・UL grant・TC-RNTI ${x}`,desc:[`MAC の RAR。自分の preamble（RAPID）を指す RAR があれば、random access response を受けたことになる。HARQ-ACK は返さない。`,`27 ビットの UL grant（Table 8.2-1）で Msg3 の PUSCH を割り当てる。`],fields:[[`Timing Advance Command`,`12 ビット。T<sub>A</sub>`],[`UL grant`,`27 ビット: 周波数ホッピング・周波数割当・時間割当（K2 の行）・MCS・TPC・CSI request`],[`Temporary C-RNTI`,`16 ビット`]],calc:[[`Slot`,`${l(b)}（K0 = 0）`],[`TC-RNTI`,x]],ref:`TS 38.321 5.1.4 / 6.2.3、TS 38.213 8.2（Table 8.2-1）`}),se(b,x))break;B++;continue}if(_(b,2,{id:`msgbdci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_0（MsgB-RNTI）`,sub:`Type1-PDCCH CSS`,desc:[`MsgB を運ぶ PDSCH の割当。`],calc:[[`n`,l(b)]],ref:`TS 38.212 7.3.1.2.1、TS 38.213 8.2A`}),e.ra===`2fb`){if(_(b,4,{id:`msgb`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`MsgB: fallbackRAR`,sub:`PUSCH を受けられなかった → 4-step の Msg3 に戻る`,desc:[`gNB は preamble を受けたが、MsgA の PUSCH を復号できなかった。fallbackRAR（4-step の RAR と同じく TA・UL grant・TC-RNTI）を返す。`,`UE は UL grant で Msg3 を送り、4-step と同じく Msg4 で contention resolution をする。`],fields:[[`Timing Advance Command`,`T<sub>A</sub>`],[`UL grant`,`Msg3 の PUSCH`],[`Temporary C-RNTI`,`16 ビット`]],calc:[[`Slot`,l(b)],[`TC-RNTI`,x]],ref:`TS 38.321 5.1.4a / 6.2.3a、TS 38.213 8.2A`}),se(b,x))break;B++;continue}_(b,4,{id:`msgb`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`MsgB: successRAR + RRCSetup`,sub:`contention resolution・TA・C-RNTI・PUCCH の指示`,desc:[`MsgA の PUSCH を受けられたら successRAR を返す。UE Contention Resolution Identity が自分の CCCH SDU と一致すれば、その C-RNTI で random access を終える。`,`同じ MAC PDU に RRCSetup を載せる。`],fields:[[`UE Contention Resolution Identity`,`MsgA の CCCH SDU の最初の 48 ビット`],[`Timing Advance Command`,`T<sub>A</sub>`],[`C-RNTI`,`以後の C-RNTI`],[`PUCCH Resource Indicator`,`4 ビット。pucch-ResourceCommon の resource`],[`HARQ Feedback Timing Indicator`,`3 ビット。k ∈ {1, …, 8}`]],calc:[[`Slot`,l(b)]],ref:`TS 38.321 5.1.4a / 6.2.3a、TS 38.213 8.2A`});let S=z(b+u,e.kb);S.k>8&&f.push(`MsgB の HARQ-ACK の k が ${S.k} になる（1〜8）。`),S.k!==e.kb&&y(S.slot,-1,`k + Δ`,`k = ${S.k}（${e.kb} では U slot にならない）、Δ = ${u}`,`TS 38.213 8.2A`),ne(S.slot,{id:`ack`,label:`UCI: HARQ-ACK（ACK）`,sub:`successRAR が指す pucch-ResourceCommon の resource`,fmt:e.pf,desc:[`successRAR を受けたときだけ ACK を送る。いつ（k）とどの resource（PRI）は、4-step と違い DCI ではなく MAC の successRAR が決める。`,`slot は PDSCH の最後の slot n から n + k + Δ（Δ は Msg3 と同じ値）。`],calc:[[`n（MsgB）`,l(b)],[`k`,String(S.k)],[`Δ`,String(u)],[`Slot`,`n + ${S.k} + ${u} = ${l(S.slot)}`]],ref:`TS 38.213 8.2A、TS 38.321 5.3.2.2`}),oe=S.slot}}if(oe<0)return f.push(`random access が終わらない（PRACH occasion がない）。`),{phases:Ji(e),rows:Yi(d),warn:f,nSlot:n,type:i};let H=s(oe+e.gp),ce=z(H,e.k2);_(H,2,{id:`ul0dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_0（C-RNTI）`,sub:`RRCSetupComplete を送る UL grant`,desc:[`random access が終わったので、C-RNTI で UL grant を出す。UE は RRCSetup で SR の設定を受けているが、gNB は RRCSetupComplete が来ると分かっているので先に grant を出す。`],calc:[[`Slot`,l(H)],[`K2`,String(ce.k)]],ref:`TS 38.212 7.3.1.1.1`}),_(ce.slot,6,{id:`rrcdone`,kind:`rrc`,from:`UE`,ch:`PUSCH`,label:`RRCSetupComplete`,sub:`DCCH（SRB1）。NAS の Registration Request を載せる`,desc:[`UE は RRC_CONNECTED になる。dedicatedNAS-Message に NAS の Registration Request を入れる。`,`uplink の HARQ に UCI はない。gNB は再送が要れば同じ HARQ process の DCI 0_x で NDI をトグルせずに割り当てる。`],calc:[[`Slot`,`${l(H)} + K2 ${ce.k} = ${l(ce.slot)}`]],ref:`TS 38.331 5.3.3.4`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータを開く`}),m=2;let le=(Math.floor(ce.slot/n)+50)*n;v(le,-2,{id:`nas`,at:`UE`,label:`Registration と AS security（省略）`,sub:`NAS の認証・SecurityModeCommand など。ここでは約 0.5 s 進める`,desc:[`RRCSetupComplete の後、AMF との Registration（認証・NAS security）と、RRC の SecurityModeCommand が続く。どれも PDSCH / PUSCH で運ぶ RRC のメッセージなので、HARQ-ACK と UL grant のやりとりは下の RRCReconfiguration と同じ形になる。`],ref:`TS 38.331 5.3.4`});let ue=[],de=s(le+1),fe=de+e.k0,pe=z(fe,e.k1);ve(de,fe,pe.k,`rrcr`,`RRCReconfiguration`,`DRB・CSI-MeasConfig・SRS-Config などの dedicated な設定`,[`DRB を作り、CSI の測定と報告（CSI-MeasConfig）、SRS などを設定する。`,Ki],`rrc`,`TS 38.331 RRCReconfiguration`),ue.push({slot:pe.slot,type:`ack`,ack:{val:1,pdsch:fe,k1:pe.k,what:`RRCReconfiguration`}});let U=s(pe.slot+e.gp),W=z(U,e.k2);ye(U,W.k,`ul2dci`,`RRCReconfigurationComplete を送る UL grant`,!1),ue.push({slot:W.slot,type:`pusch`,pusch:{label:`RRCReconfigurationComplete`,kind:`rrc`,dci:U,k2:W.k,acsi:!1,desc:`DCCH（SRB1）で設定を終えたことを返す。`,ref:`TS 38.331 RRCReconfigurationComplete`,ulsch:!0}}),xe(ue),m=3;let me=(Math.floor(W.slot/n)+10)*n,he=[],G=new Set,ge=me;if(e.csi===`a`&&e.ul!==`on`){let t=s(me+2),n=z(t,e.k2);ye(t,n.k,`acsidci`,`CSI request で aperiodic CSI を起動。UL-SCH indicator = 0`,!0),be(t),he.push({slot:n.slot,type:`pusch`,pusch:{label:`CSI Part 1 / Part 2`,kind:`uci`,dci:t,k2:n.k,acsi:!0,desc:`UL-SCH indicator が 0 なので、PUSCH は CSI だけを運ぶ。`,ref:`TS 38.212 6.3.2、TS 38.214 5.2.1.5.1`,ulsch:!1}}),G.add(n.slot),ge=Math.max(ge,n.slot)}if(e.dl!==`off`){let t=s(me+e.dlat),n=t+e.k0,r=z(n,e.k1);ve(t,n,r.k,`dl`,`PDSCH（DL-SCH）`,`初送（RV = 0）・HARQ process 0`,[`transport block を送る。この受信結果を K1 slot 後に HARQ-ACK で返す。`],`data`,`TS 38.214 5.1`);let i=e.dl===`nack`;if(v(n,5,{id:`decode`,at:`UE`,label:`復号して CRC を確かめる → ${i?`NACK`:`ACK`}`,sub:`HARQ-ACK codebook に入れる`,desc:[`transport block ごとに、復号できたら ACK、できなければ NACK。同じ slot で返す複数の PDSCH の分は HARQ-ACK codebook にまとめる（Type-1 / Type-2）。`],ref:`TS 38.213 9.1`}),he.push({slot:r.slot,type:`ack`,ack:{val:+!i,pdsch:n,k1:r.k,what:`PDSCH`}}),ge=Math.max(ge,r.slot),i){let t=s(r.slot+e.gp),n=t+e.k0,i=z(n,e.k1);v(r.slot,8,{id:`retx`,at:`gNB`,label:`NACK を受けて再送する`,sub:`同じ HARQ process・NDI はそのまま・RV を変える`,desc:[`NACK なら（HARQ-ACK を受けられなかったときも）、同じ HARQ process で再送する。新しい TB ではないので NDI はトグルせず、RV を変える。UE は前回の受信値と合成（soft combining）して復号する。`],ref:`TS 38.321 5.3.2`}),ve(t,n,i.k,`dlr`,`PDSCH（再送）`,`RV = 2・HARQ process 0`,[`再送の TBS は初送と同じ。`],`data`,`TS 38.214 5.1.3`),he.push({slot:i.slot,type:`ack`,ack:{val:1,pdsch:n,k1:i.k,what:`PDSCH（再送）`}}),ge=Math.max(ge,i.slot)}}if(e.ul===`on`){let t=me+e.ulat;v(t,1,{id:`arrive`,at:`UE`,label:`Uplink のデータが来る`,sub:`BSR が起動し、grant がないので SR を起動`,desc:[`logical channel にデータが来ると MAC で BSR が起動する。それを送る UL-SCH の resource がなければ SR を起動し、次の SR の機会を待つ。`],ref:`TS 38.321 5.4.5 / 5.4.4`});let n=-1;for(let r=t;r<t+4e3;r++)if(((r-e.sro)%e.srp+e.srp)%e.srp===0&&o(r)&&!G.has(r)){n=r;break}if(n<0)f.push(`SR の機会（周期 ${e.srp}・offset ${e.sro}）が U slot に来ない。`);else{he.push({slot:n,type:`sr`});let t=s(n+e.gp),r=z(t,e.k2);ye(t,r.k,`uldci`,`SR を受けて出す UL grant${e.csi===`a`?`。CSI request で aperiodic CSI も起動`:``}`,e.csi===`a`),e.csi===`a`&&be(t),he.push({slot:r.slot,type:`pusch`,pusch:{label:`UL-SCH + BSR`,kind:`data`,dci:t,k2:r.k,acsi:e.csi===`a`,desc:`grant に入るだけのデータと、buffer に残っているデータ量を伝える BSR（MAC CE）を送る。BSR を含む MAC PDU を送ると、保留中の SR は取り消される。`,ref:`TS 38.321 5.4.4 / 5.4.5`,ulsch:!0}}),G.add(r.slot),ge=Math.max(ge,r.slot)}}let _e=Math.max(ge,me+2*Math.max(e.csi===`p`?e.csip:0,e.srs===`on`?e.srsp:0)-1);if(e.csi===`p`){let n=4*(1<<t),r=new Set,i=0;for(let t=me;t<=_e&&i<12;t++){if(((t-e.csio)%e.csip+e.csip)%e.csip!==0)continue;if(!o(t)){f.push(`CSI の報告 slot（${l(t)}）が U slot にない。CSI の offset を変える。`);continue}i++;let s=t-n;for(;!a(s);)s--;r.has(s)||(r.add(s),_(s,3,{id:`csirs`,kind:`rs`,from:`gNB`,ch:`CSI-RS`,label:`NZP CSI-RS（periodic）`,sub:`channel 測定用`,desc:[`UE はこれで downlink の channel を推定し、RI・PMI・CQI を計算する。`,`報告の slot n に対する CSI reference resource は n − n<sub>CSI_ref</sub>。n<sub>CSI_ref</sub> は 4·2<sup>μ</sup> = ${n} 以上で、有効な downlink slot になる最小の値。`],calc:[[`Slot`,l(s)],[`報告の slot`,l(t)]],ref:`TS 38.211 7.4.1.5、TS 38.214 5.2.2.5`})),he.push({slot:t,type:`pcsi`,csiRs:s})}}if(e.srs===`on`){let t=0;for(let n=me;n<=_e&&t<12;n++)((n-e.srso)%e.srsp+e.srsp)%e.srsp===0&&(o(n)?(t++,_(n,7,{id:`srs`,kind:`rs`,from:`UE`,ch:`SRS`,label:`SRS（periodic）`,sub:`slot の最後のシンボル。gNB が uplink の channel を測る`,desc:[`periodicityAndOffset-p の周期と offset の slot で送る。gNB はこれで uplink の channel をポートごとに推定し、PUSCH の SRI・TPMI・MCS を決める（決め方は gNB の実装）。`,`測るのも決めるのも gNB なので、UCI は出てこない。CSI はこれの downlink 版で、測るのが UE なので UCI で返す。`],calc:[[`Slot`,l(n)],[`周期 / offset`,`${e.srsp} / ${e.srso} slot`]],ref:`TS 38.214 6.2.1、TS 38.211 6.4.1.4`,href:`#/srs/sim`,goLabel:`SRS シミュレータを開く`})):f.push(`SRS の slot（${l(n)}）が U slot にない。SRS の offset を変える。`))}return e.dl===`off`&&e.ul!==`on`&&e.csi===`off`&&e.srs!==`on`&&v(me,0,{id:`idle`,at:`UE`,label:`data も UCI もない`,sub:`設定の「接続後の data」「UCI と reference signal」で選ぶ`,desc:[`この段に出すものがない。`],ref:``}),xe(he),{phases:Ji(e),rows:Yi(d),warn:f,nSlot:n,type:i};function ve(t,n,i,o,s,c,u,d,p){a(n)||f.push(`PDSCH の slot（${l(n)}）が downlink にない。K0 を変える。`),_(t,2,{id:`${o}dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_1（C-RNTI）`,sub:`K0 = ${e.k0}・K1 = ${i}・PRI`,desc:[`PDSCH の割当に加えて、HARQ-ACK をいつ（K1）、どの PUCCH resource で（PRI）返すかを指定する。`,r?`K1 は dl-DataToUL-ACK の中から選ぶ。TDD では HARQ-ACK が U slot に来るように gNB が選ぶ（ここでは ${e.k1} 以上の最小）。`:`K1 は dl-DataToUL-ACK の中から選ぶ。`],fields:[[`HARQ process number`,`どの HARQ process か`],[`New data indicator`,`トグルすれば新しい TB`],[`Redundancy version`,`RV`],[`Time domain resource assignment`,`K0・S・L の行`],[`PDSCH-to-HARQ_feedback timing indicator`,`K1（dl-DataToUL-ACK の何番目か）`],[`PUCCH resource indicator`,`PUCCH resource set の中の resource`],[`Downlink assignment index`,`Type-2 codebook での数え上げ`]],calc:[[`Slot`,l(t)],[`K0`,String(e.k0)],[`K1`,String(i)]],ref:`TS 38.212 7.3.1.2.2、TS 38.214 5.1.2.1、TS 38.213 9.2.3`}),_(n,4,{id:o,kind:d,from:`gNB`,ch:`PDSCH`,label:s,sub:c,desc:u,calc:[[`Slot`,`${l(t)} + K0 ${e.k0} = ${l(n)}`],[`HARQ-ACK の slot`,l(n+i)]],ref:p,href:`#/pdsch/sim`,goLabel:`PDSCH シミュレータを開く`})}function ye(t,n,i,a,o){_(t,2,{id:i,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_1（C-RNTI）`,sub:a,desc:[`UL grant。PUSCH の割当と送り方（SRI・TPMI・MCS）を伝える。`,...o?[`CSI request で trigger state を指して aperiodic CSI の報告を起動する。報告は同じ DCI が割り当てる PUSCH に載る。`]:[],...r?[`TDD では PUSCH が U slot に来るように K2 を選ぶ（ここでは ${e.k2} 以上の最小）。`]:[]],fields:[[`Time domain resource assignment`,`K2・S・L の行`],[`Frequency domain resource assignment`,`割り当てる RB`],[`Modulation and coding scheme`,`I_MCS`],[`SRS resource indicator`,`SRI`],[`Precoding information and number of layers`,`TPMI とレイヤ数`],...o?[[`CSI request`,`起動する trigger state`],[`UL-SCH indicator`,`0 なら CSI だけの PUSCH`],[`beta_offset indicator`,`UCI に使う RE の量`]]:[]],calc:[[`Slot`,l(t)],[`K2`,String(n)],[`PUSCH の slot`,l(t+n)]],ref:`TS 38.212 7.3.1.1.2、TS 38.214 6.1.2.1`})}function be(e){_(e,3,{id:`acsirs`,kind:`rs`,from:`gNB`,ch:`CSI-RS`,label:`Aperiodic CSI-RS`,sub:`trigger state が指す resource set（aperiodicTriggeringOffset = 0）`,desc:[`trigger state が aperiodic の CSI-RS resource set を含むとき、DCI の slot + X（aperiodicTriggeringOffset）で CSI-RS を送る。`,`UE は CSI を計算し、Part 1（RI・CRI・最初の codeword の CQI）と Part 2（PMI など。RI で大きさが変わる）に分けて報告する。`],calc:[[`Slot`,`${l(e)}（X = 0）`]],ref:`TS 38.214 5.2.1.5.1 / 5.2.3`})}function xe(t){let n=new Map;for(let e of t)n.set(e.slot,[...n.get(e.slot)??[],e]);for(let[t,r]of[...n].sort((e,t)=>e[0]-t[0])){let n=r.filter(e=>e.type===`ack`).map(e=>e.ack),i=r.some(e=>e.type===`sr`),a=r.find(e=>e.type===`pcsi`),o=r.find(e=>e.type===`pusch`)?.pusch,s=n.map(e=>e.val?`ACK`:`NACK`).join(`, `),c=n.map(e=>[`HARQ-ACK（${e.what}）`,`${e.val?`ACK`:`NACK`}: ${l(e.pdsch)} + K1 ${e.k1}`]);if(o){let e=!!a&&!o.acsi,r=[...n.length?[`HARQ-ACK（${s}）`]:[],...o.acsi?[`CSI Part 1 / 2`]:[],...e?[`CSI（periodic）`]:[]],i=r.length>0,u=[o.desc];(n.length||e)&&u.push(`この slot には PUCCH で送るはずの UCI もある。PUCCH と PUSCH が重なるので、UCI を PUSCH に多重し、PUCCH は送らない（UCI on PUSCH）。`,`UCI に使う RE の数 Q′ は、UCI のビット数 × β<sub>offset</sub> を UL-SCH の 1 RE あたりのビット数で割った数（上限は α × 置ける RE の数）。HARQ-ACK は最初の DM-RS の直後のシンボルから、CSI は DM-RS のない最初のシンボルから置く。`,n.length&&n.length<=2?`HARQ-ACK が 2 ビット以下なので、UL-SCH を puncture して置く。`:`HARQ-ACK が 3 ビット以上なら、UL-SCH がその RE を避けてレートマッチングする。`),a&&o.acsi&&u.push(`同じ PUSCH で aperiodic CSI を送るので、periodic CSI はこの slot では送らない（落とす）。`),o.acsi&&u.push(`CSI Part 1 と Part 2 は別々に符号化し、β<sub>offset</sub><sup>CSI-1</sup>・β<sub>offset</sub><sup>CSI-2</sup> で RE の数を決める。`),_(t,6,{id:`ul@${t}`,kind:i?`uci`:o.kind,from:`UE`,ch:`PUSCH`,label:i&&o.kind!==`uci`?`PUSCH: ${o.label} + UCI`:i?`UCI on PUSCH: ${o.label}`:o.label,sub:i?`${r.join(` + `)} を PUSCH に載せる${o.ulsch?``:`（UL-SCH なし）`}`:`DCI の K2 = ${o.k2}`,desc:u,mux:i&&(n.length>0||e),calc:[[`Slot`,`${l(o.dci)} + K2 ${o.k2} = ${l(t)}`],...c,...a?[[`CSI（periodic）`,o.acsi?`落とす`:`多重する`]]:[]],ref:`${o.ref}、TS 38.212 6.2.7 / 6.3.2、TS 38.213 9.3`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータを開く`});continue}let u=n.length,d=!!a&&u>0&&e.ackcsi===`off`,f=!!a&&!d,p=[...u?[`HARQ-ACK（${s}）`]:[],...i?[`SR`]:[],...f?[`CSI`]:[]],m=f||u>2?2:e.pf,h=[],g=[`TS 38.213 9.2`];u&&!i&&!f&&(h.push(`HARQ-ACK のビット数（${u}）で PUCCH resource set を選び、その中の resource を DCI の PRI で選ぶ。2 ビット以下なら format 0 / 1。`),g.push(`9.2.3`)),i&&!u&&!f&&(h.push(`SR の機会（周期と offset の slot）で、positive SR のときだけ PUCCH を送る。PUCCH を送ること自体が SR で、negative SR のときは何も送らない。`,`機会は (n<sub>f</sub>·N<sub>slot</sub><sup>frame,μ</sup> + n<sub>s,f</sub><sup>μ</sup> − SR<sub>OFFSET</sub>) mod SR<sub>PERIODICITY</sub> = 0 の slot（周期 ${e.srp}・offset ${e.sro}）。`,`SR はデータ量を伝えない。データ量は、grant で送る PUSCH の BSR で伝える。`),g.push(`9.2.4`)),u&&i&&!f&&(h.push(`同じ slot で HARQ-ACK と positive SR を送る。PUCCH は 1 つにまとめる。`),e.pf===0?h.push(`format 0: HARQ-ACK の resource で、cyclic shift の m<sub>CS</sub> を ${u===1?`Table 9.2.5-1（NACK = 3、ACK = 9）`:`Table 9.2.5-2（{0,0} = 1、{0,1} = 4、{1,1} = 7、{1,0} = 10）`} の値にして送る。gNB は SR なしの m<sub>CS</sub>（0 / 6 など）と区別して positive SR を知る。`):h.push(`format 1: HARQ-ACK を SR の resource で送る。gNB は SR の resource に HARQ-ACK が来たことで positive SR を知る。`),g.push(`9.2.5.1`)),f&&(h.push(`CSI（CRI・RI・PMI・CQI）は PUCCH format 2 / 3 / 4 で送る。ビット数が多いので 38.212 6.3.1 で符号化する（12 ビット以上は Polar）。`),u&&h.push(`simultaneousHARQ-ACK-CSI が設定されているので、HARQ-ACK と CSI を同じ PUCCH に多重する。`),i&&h.push(`SR は ⌈log<sub>2</sub>(K + 1)⌉ = 1 ビットとして CSI${u?`・HARQ-ACK`:``} の後ろに付ける。`),g.push(`9.2.5 / 9.2.5.2`,`TS 38.214 5.2.4`)),d&&(h.push(`この slot の periodic CSI は、simultaneousHARQ-ACK-CSI が設定されていないので落とし、HARQ-ACK（と SR）だけを送る。`),g.push(`9.2.5`));let v=p.length?`UCI: ${p.join(` + `)}`:`UCI`;_(t,6,{id:`ul@${t}`,kind:`uci`,from:`UE`,ch:`PUCCH`,label:v,sub:`PUCCH format ${m}${p.length>1?`・1 つの PUCCH に多重`:``}${d?`・CSI は落とす`:``}`,desc:h,mux:p.length>1,calc:[[`Slot`,l(t)],...c,...i?[[`SR の機会`,`周期 ${e.srp}・offset ${e.sro}`]]:[],...a?[[`CSI`,d?`落とす`:`周期 ${e.csip}・offset ${e.csio}。CSI-RS は ${l(a.csiRs)}`]]:[],[`PUCCH format`,String(m)]],ref:g.join(`、`),href:`${Gi}?fmt=${m}`,goLabel:`PUCCH シミュレータを開く`})}}}function Ji(e){return[{n:1,title:`初期アクセス`,lead:e.ra===`4`?`SS/PBCH block で同期し、SIB1 で random access の設定を知り、4-step random access で RRC 接続を作る。UE の識別子は SI-RNTI・RA-RNTI → TC-RNTI → C-RNTI と移る。最初の UCI は Msg4 の HARQ-ACK。`:e.ra===`2`?`preamble と Msg3 に当たる PUSCH を続けて送り（MsgA）、RAR と Msg4 に当たる応答を 1 回で受ける（MsgB）。最初の UCI は MsgB の HARQ-ACK。`:`MsgA を送るが、gNB は PUSCH を受けられず fallbackRAR を返す。UE は 4-step の Msg3 から続ける。`},{n:2,title:`RRC の設定`,lead:`dedicated な PUCCH・SR・CSI の設定が届く。RRC のメッセージも PDSCH / PUSCH で運ぶので、HARQ-ACK と UL grant が付く。`},{n:3,title:`接続後の data`,lead:`HARQ-ACK は downlink の HARQ のループを閉じ、SR は uplink のスケジューリングを始め、CSI は downlink の link adaptation に使われる。同じ slot に重なった UCI は 1 つの PUCCH か PUSCH にまとめる。`}]}function Yi(e){return e.sort((e,t)=>e.ph-t.ph||e.slot-t.slot||e.pri-t.pri||e.seq-t.seq)}var Xi={sync:`SSB・PRACH preamble`,dci:`DCI`,rs:`Reference signal`,data:`Data`,uci:`UCI`,rrc:`RRC`,proc:`gNB / UE の中の処理`},Zi=[`sync`,`dci`,`rs`,`data`,`uci`,`rrc`,`proc`],Qi=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),$i=e=>e.t===`msg`?e.kind:e.t;function ea(e,t,n){let r=e.type(t);return`<span class="pr-slot" style="grid-row:${n}">
      <b>${t%e.nSlot}</b><small>SFN ${Math.floor(t/e.nSlot)%1024}</small>${r===`F`?``:`<i class="pr-st pr-st-${r}" title="${r===`U`?`Uplink`:r===`S`?`Special`:`Downlink`} slot">${r}</i>`}
    </span>`}function ta(e,t){if(e.t===`gap`)return`<div class="pr-gap" style="grid-row:${t}">
        <span class="pr-gap-k">${e.k}</span>
        <span class="pr-gap-t">${e.text}<small>${e.ref}</small></span>
      </div>`;if(e.t===`proc`)return`<button type="button" class="pr-proc at-${e.at}" style="grid-row:${t}" data-id="${e.id}" aria-pressed="false">
        <b>${e.label}</b>${e.sub?`<small>${e.sub}</small>`:``}
      </button>`;let n=e.from===`gNB`;return`<button type="button" class="pr-msg k-${e.kind} ${n?`dl`:`ul`}" style="grid-row:${t}" data-id="${e.id}" aria-pressed="false"
      title="${n?`gNB → UE`:`UE → gNB`}">
      <span class="pr-lbl"><em class="ch-${e.ch.toLowerCase().replace(/[^a-z0-9]/g,``)}">${e.ch}</em><b>${e.label}</b>${e.mux?`<i class="pr-mux">多重</i>`:``}</span>
      <span class="pr-line" aria-hidden="true"></span>
      <span class="pr-sub">${e.sub}</span>
    </button>`}function na(e,t){let n=t.length,r=-1,i=t.map((t,n)=>{let i=n+2;if(t.t===`gap`)return ta(t,i);let a=t.slot===r?``:ea(e,t.slot,i);return r=t.slot,a+ta(t,i)}).join(``);return`<div class="pr-msc" style="grid-template-rows:auto repeat(${n}, auto) 18px">
      <span class="pr-slot-h" style="grid-row:1">Slot</span>
      <div class="pr-actor a-gNB" style="grid-row:1"><b>gNB</b></div>
      <div class="pr-actor a-UE" style="grid-row:1"><b>UE</b></div>
      <i class="pr-life l-gNB" style="grid-row:2 / ${n+3}"></i>
      <i class="pr-life l-UE" style="grid-row:2 / ${n+3}"></i>
      ${i}
    </div>`}function ra(e,t){let n=Oi(e.p);return Wi.map(e=>{let r=e.fields.filter(e=>!e.show||e.show(t));return r.length?`<section><h3>${e.title}</h3>${r.map(e=>{let r=t[e.key],i=r!==n[e.key],a=e.opts?`<select data-k="${e.key}">${e.opts(t).map(([e,t])=>`<option value="${e}"${String(e)===String(r)?` selected`:``}>${Qi(t)}</option>`).join(``)}</select>`:`<input type="number" data-k="${e.key}" value="${r}" min="${e.min??0}" max="${e.max??999}" step="1">`;return`<div class="fd${i?` changed`:``}">
          <div class="fd-h"><span class="fd-l">${e.label}</span>${e.unit?`<span class="fd-s">${e.unit}</span>`:``}
            ${i?`<button type="button" class="reset" data-reset="${e.key}">戻す</button>`:``}</div>
          ${a}
        </div>`}).join(``)}</section>`:``}).join(``)}function ia(e,t){if(!e)return`<p class="cm-hint">図のステップを選ぶと、ここに説明・計算した値・出典が出る。</p>`;let n=e.calc?.length?`<table class="pr-fields pr-calc"><caption>この設定での値</caption>
      ${e.calc.map(([e,t])=>`<tr><th>${Qi(e)}</th><td>${t}</td></tr>`).join(``)}</table>`:``,r=`${e.slot%t.nSlot}（SFN ${Math.floor(e.slot/t.nSlot)%1024}）${t.type(e.slot)===`F`?``:`・${t.type(e.slot)} slot`}`;if(e.t===`proc`)return`
      <div class="cm-d-h pr-d k-proc">
        <span class="cm-d-tier">${e.at} の中の処理</span>
        <h3>${e.label}</h3>${e.sub?`<small>${e.sub}</small>`:``}
      </div>
      <ul>${e.desc.map(e=>`<li>${e}</li>`).join(``)}</ul>
      ${n}
      <dl><dt>Slot</dt><dd>${r}</dd>${e.ref?`<dt>出典</dt><dd>${e.ref}</dd>`:``}</dl>`;let i=e.from===`gNB`;return`
    <div class="cm-d-h pr-d k-${e.kind}">
      <span class="cm-d-tier">${Xi[e.kind]}・${i?`Downlink`:`Uplink`}${e.mux?`・多重`:``}</span>
      <h3>${e.label}</h3>
      <small>${e.sub}</small>
    </div>
    <ul>${e.desc.map(e=>`<li>${e}</li>`).join(``)}</ul>
    ${n}
    ${e.fields?`<table class="pr-fields"><caption>主なフィールド</caption>
      ${e.fields.map(([e,t])=>`<tr><th>${Qi(e)}</th><td>${t}</td></tr>`).join(``)}</table>`:``}
    <dl>
      <dt>向き</dt><dd>${i?`gNB → UE`:`UE → gNB`}</dd>
      <dt>載る</dt><dd>${e.ch}</dd>
      <dt>Slot</dt><dd>${r}</dd>
      <dt>出典</dt><dd>${e.ref}</dd>
    </dl>
    ${e.href?`<a class="cm-go" href="${e.href}">${e.goLabel??`${e.ch} を開く`}<span aria-hidden="true">→</span></a>`:``}`}function aa(e){document.title=`シーケンス — NR`,e.innerHTML=`
  <div class="cm pr">
    <header class="cm-top">
      <div>
        <p class="cm-kicker"><a href="#/channels?dir=ul">← Protocol stack と channel</a></p>
        <h1>シーケンス</h1>
        <p class="cm-lead">電源を入れてから（SSB → SIB1 → random access）、RRC の設定、接続後の data までの gNB と UE のやりとりを、設定から slot 単位で組み立てる。
          TDD の並び・K0 / K1 / K2・SR や CSI の周期などを変えると、やりとりの slot と流れが変わる。シナリオを選び、左の設定を変え、図のステップを選ぶと説明と計算した値が出る。</p>
      </div>
      <p class="sim-badge">TS 38.211 V19.5.0・38.213 V19.5.0・38.214 V19.5.0・38.212 V19.4.0・38.321 V19.4.0・38.331 V19.4.0</p>
    </header>
    <nav class="pr-tabs" role="tablist" aria-label="シナリオ">
      ${Ei.map((e,t)=>`<button type="button" role="tab" data-p="${e.key}" aria-selected="false">
        <span class="pr-tab-n">${t+1}</span>
        <span class="pr-tab-b"><b>${e.name}</b>
          <small>${e.chain.join(` → `)}</small></span>
      </button>`).join(``)}
    </nav>
    <div class="cm-body pr-body">
      <aside class="panel pr-panel" aria-label="設定"></aside>
      <section class="cm-card">
        <div class="pr-warn" aria-live="polite"></div>
        <div class="pr-phases"></div>
        <footer class="pr-legend">
          <span class="pr-legend-h">表示</span>
          ${Zi.map(e=>`<button type="button" data-kind="${e}" aria-pressed="true"><i class="lg ${e===`proc`?`lg-proc`:`k-${e}`}"></i>${Xi[e]}</button>`).join(``)}
          <span class="pr-legend-dir"><i class="lg lg-dl"></i>Downlink<i class="lg lg-ul"></i>Uplink</span>
          <span class="pr-legend-st"><i class="pr-st pr-st-D">D</i><i class="pr-st pr-st-S">S</i><i class="pr-st pr-st-U">U</i>TDD の slot</span>
        </footer>
      </section>
      <aside class="cm-detail" aria-live="polite"></aside>
    </div>
  </div>`;let t=e.querySelector(`.pr-tabs`),n=e.querySelector(`.pr-panel`),r=e.querySelector(`.pr-warn`),i=e.querySelector(`.pr-phases`),a=e.querySelector(`.pr-legend`),o=e.querySelector(`.cm-detail`),s=Ai(location.hash),c=new Set(Di(s.p).fold),l=new Set,u,d=null,f=e=>e.t!==`gap`,p=e=>!c.has(e.ph)&&(e.t===`gap`?!l.has(`proc`):!l.has($i(e)));function m(){i.querySelectorAll(`[data-id]`).forEach(e=>{let t=e.dataset.id===d;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))}),o.innerHTML=ia(u.rows.find(e=>f(e)&&e.id===d),u)}function h(){let e=ki(s);u=qi(e),t.querySelectorAll(`[data-p]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.p===s.p))),n.innerHTML=`<p class="pr-panel-h">設定<small>${Object.keys(s.ov).length?`${Object.keys(s.ov).length} 項目を変えた`:`シナリオの初期値`}</small></p>${ra(s,e)}`,r.innerHTML=u.warn.length?`<ul>${u.warn.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``,i.innerHTML=u.phases.map(e=>{let t=u.rows.filter(t=>t.ph===e.n),n=!c.has(e.n),r=t.filter(p);return`<section class="pr-phase${n?``:` folded`}">
          <button type="button" class="pr-phase-h" data-fold="${e.n}" aria-expanded="${n}">
            <span class="pr-tab-n">${e.n}</span>
            <span class="pr-phase-t"><b>${e.title}</b><small>${t.filter(f).length} ステップ${t.length?`・slot ${t[0].slot%u.nSlot}（SFN ${Math.floor(t[0].slot/u.nSlot)%1024}）から`:``}</small></span>
            <span class="pr-phase-x" aria-hidden="true">${n?`畳む`:`開く`}</span>
          </button>
          ${n?`<p class="pr-phase-lead">${e.lead}</p><div class="pr-stage">${r.length?na(u,r):`<p class="cm-hint">表示する種類がない。</p>`}</div>`:``}
        </section>`}).join(``);let o=u.rows.filter(e=>p(e)&&f(e));o.some(e=>e.id===d)||(d=o[0]?.id??null),a.querySelectorAll(`[data-kind]`).forEach(e=>e.setAttribute(`aria-pressed`,String(!l.has(e.dataset.kind)))),m()}function g(e,t){let n=Oi(s.p)[e],r=t;if(typeof n==`number`){if(r=Number(t),!Number.isFinite(r))return;let n=Wi.flatMap(e=>e.fields).find(t=>t.key===e);n&&!n.opts&&(r=Math.min(n.max??999,Math.max(n.min??0,Math.round(r))))}let i={...s.ov};r===n?delete i[e]:i[e]=r,s={...s,ov:i},history.replaceState(null,``,ji(s)),h()}return t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-p]`);t&&(s={p:t.dataset.p,ov:{}},c=new Set(Di(s.p).fold),d=null,history.replaceState(null,``,ji(s)),h())}),n.addEventListener(`change`,e=>{let t=e.target;t.dataset.k&&g(t.dataset.k,t.value)}),n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-reset]`);t&&g(t.dataset.reset,String(Oi(s.p)[t.dataset.reset]))}),i.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-fold]`);if(n){let e=Number(n.dataset.fold);c.has(e)?c.delete(e):c.add(e),h();return}let r=t.closest(`[data-id]`);r&&(d=r.dataset.id,m())}),a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-kind]`);if(!t)return;let n=t.dataset.kind;l.has(n)?l.delete(n):l.add(n),h()}),h(),()=>{}}var oa=document.getElementById(`app`),sa=()=>{};function ca(){sa(),sa=()=>{},window.scrollTo(0,0),location.hash.startsWith(`#/pusch/sim`)?sa=ht(oa):location.hash.startsWith(`#/srs/sim`)?sa=On(oa):location.hash.startsWith(`#/pucch/sim`)?sa=Dr(oa):location.hash.startsWith(`#/pdsch/sim`)?sa=Ci(oa):location.hash.startsWith(`#/procedures`)?sa=aa(oa):location.hash.startsWith(`#/channels`)?sa=Mt(oa):location.replace(`#/channels`)}window.addEventListener(`hashchange`,ca),ca();