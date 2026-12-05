(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>`<span class="v">${e}</span>`,t=class extends Error{constructor(){super(`stale response dropped`),this.name=`StaleError`}},n=null,r=0,i=0,a=0,o=0,s=new Map;function c(){return n||(n=new Worker(new URL(`/assets/worker-DCWA-D-R.js`,``+import.meta.url),{type:`module`}),n.onmessage=e=>{let n=e.data,r=s.get(n.seq);r&&(s.delete(n.seq),n.kind===`error`?r.reject(Error(n.message)):n.kind===`compute`&&n.seq!==i||n.kind===`computeSrs`&&n.seq!==a||n.kind===`computePucch`&&n.seq!==o?r.reject(new t):r.resolve(n))},n.onerror=e=>{let t=Error(e.message||`worker error`);for(let e of s.values())e.reject(t);s.clear()},n)}function l(e){let t=++r,n=new Promise((e,n)=>s.set(t,{resolve:e,reject:n}));return c().postMessage({...e,seq:t}),{seq:t,promise:n}}async function u(e){let{seq:t,promise:n}=l({kind:`compute`,config:e});i=t;let r=await n;return{result:r.result,ms:r.ms}}async function d(){let{promise:e}=l({kind:`presetTable`});return(await e).table}async function f(e,t,n){let{promise:r}=l({kind:`presetFr1`,bwMHz:e,scsKHz:t,tp:n});return(await r).config}async function p(e){let{seq:t,promise:n}=l({kind:`computeSrs`,config:e});a=t;let r=await n;return{result:r.result,ms:r.ms}}async function m(e,t){let{promise:n}=l({kind:`presetSrs`,bwMHz:e,scsKHz:t});return(await n).config}async function h(e){let{seq:t,promise:n}=l({kind:`computePucch`,config:e});o=t;let r=await n;return{result:r.result,ms:r.ms}}async function g(e,t,n){let{promise:r}=l({kind:`presetPucch`,bwMHz:e,scsKHz:t,format:n});return(await r).config}var _=(e,t)=>Array.isArray(e)||Array.isArray(t)?JSON.stringify(e)===JSON.stringify(t):e===t,v=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`scs0`,url:`scs0`,path:`ofdm.carrierMu0.subcarrierSpacing`,type:`nint`},{key:`ofs0`,url:`ofs0`,path:`ofdm.carrierMu0.offsetToCarrier`,type:`int`},{key:`cbw0`,url:`cbw0`,path:`ofdm.carrierMu0.carrierBandwidth`,type:`int`},{key:`f0`,url:`f0`,path:`ofdm.f0_kHz`,type:`nint`},{key:`rb0`,url:`rb0`,path:`alloc.RB_start`,type:`int`},{key:`nrb`,url:`nrb`,path:`alloc.L_RBs`,type:`int`},{key:`mcs`,url:`mcs`,path:`alloc.I_MCS`,type:`int`},{key:`map`,url:`map`,path:`alloc.mappingType`,type:`str`},{key:`s`,url:`s`,path:`alloc.S`,type:`int`},{key:`len`,url:`l`,path:`alloc.L`,type:`int`},{key:`mtab`,url:`mtab`,path:`pusch.mcs_Table`,type:`nstr`},{key:`mtabtp`,url:`mtabtp`,path:`pusch.mcs_TableTransformPrecoder`,type:`nstr`},{key:`pi2`,url:`pi2`,path:`pusch.tp_pi2BPSK`,type:`bool`},{key:`xoh`,url:`xoh`,path:`pusch.xOverhead`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`nid`,url:`nid`,path:`pusch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`sid0`,url:`sid0`,path:`pusch.scramblingID0`,type:`nint`},{key:`sid1`,url:`sid1`,path:`pusch.scramblingID1`,type:`nint`},{key:`npid`,url:`npid`,path:`pusch.nPUSCH_Identity`,type:`nint`},{key:`ghop`,url:`gh`,path:`cell.groupHoppingEnabledTransformPrecoding`,type:`nstr`},{key:`sghop`,url:`sgh`,path:`pusch.sequenceGroupHopping`,type:`nstr`},{key:`shop`,url:`sh`,path:`pusch.sequenceHopping`,type:`nstr`},{key:`scid`,url:`scid`,path:`alloc.n_SCID`,type:`int`},{key:`fh`,url:`fh`,path:`pusch.frequencyHopping`,type:`nstr`},{key:`fhol`,url:`fho`,path:`pusch.frequencyHoppingOffsetLists`,type:`nlist`},{key:`fhf`,url:`fhf`,path:`alloc.frequencyHoppingFlag`,type:`bool`},{key:`fhi`,url:`fhi`,path:`alloc.frequencyHoppingOffsetIndex`,type:`int`},{key:`l0`,url:`pos`,path:`cell.dmrs_TypeA_Position`,type:`int`},{key:`add`,url:`add`,path:`pusch.dmrs_AdditionalPosition`,type:`int`},{key:`dtype`,url:`dt`,path:`pusch.dmrs_Type`,type:`nstr`},{key:`mlen`,url:`ml`,path:`pusch.maxLength`,type:`nstr`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`},{key:`rv`,url:`rv`,path:`alloc.rv_id`,type:`int`},{key:`bits`,url:`bits`,path:`bits.kind`,type:`str`},{key:`tx`,url:`tx`,path:`pusch.txConfig`,type:`nstr`},{key:`nports`,url:`ports`,path:`srs.nrofSRS_Ports`,type:`int`},{key:`subset`,url:`cbs`,path:`pusch.codebookSubset`,type:`nstr`},{key:`layers`,url:`v`,path:`alloc.nrofLayers`,type:`int`},{key:`tpmi`,url:`tpmi`,path:`alloc.TPMI`,type:`int`},{key:`aport`,url:`ap`,path:`alloc.antennaPorts`,type:`int`},{key:`ptrs`,url:`ptrs`,path:`pusch.ptrs.enabled`,type:`bool`},{key:`ptd`,url:`ptd`,path:`pusch.ptrs.timeDensity`,type:`nlist`},{key:`pfd`,url:`pfd`,path:`pusch.ptrs.frequencyDensity`,type:`nlist`},{key:`pre`,url:`pre`,path:`pusch.ptrs.resourceElementOffset`,type:`nstr`},{key:`ppw`,url:`ppw`,path:`pusch.ptrs.ptrs_Power`,type:`str`},{key:`assoc`,url:`pa`,path:`alloc.ptrs_DMRS_association`,type:`int`},{key:`pmax`,url:`pmax`,path:`pusch.ptrs.maxNrofPorts`,type:`str`},{key:`ppi`,url:`ppi`,path:`srs.ptrs_PortIndex`,type:`nlist`},{key:`psd`,url:`psd`,path:`pusch.ptrs.sampleDensity`,type:`list`},{key:`ptdt`,url:`ptdt`,path:`pusch.ptrs.timeDensityTransformPrecoding`,type:`nstr`},{key:`seed`,url:`seed`,path:`bits.seed`,type:`int`}],y=Object.fromEntries(v.map(e=>[e.key,e])),b=new Map(v.map(e=>[e.url,e])),x=()=>({bw:20,scs:30,tp:!1,ov:{}});function S(e,t){let n=e;for(let e of t.split(`.`))n=n?.[e];return n??null}function C(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function w(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))C(n,y[e].path,r);return n}function T(e,t){let n=t.trim();switch(e){case`str`:return{v:n};case`nstr`:return{v:n===``?null:n};case`bool`:return n===`1`||n===`true`?{v:!0}:n===`0`||n===`false`?{v:!1}:{err:`1 か 0 で指定してください`};case`nint`:case`int`:return e===`nint`&&n===``?{v:null}:/^-?\d+$/.test(n)?{v:Number(n)}:{err:`整数で入力してください`};case`list`:case`nlist`:{if(e===`nlist`&&n===``)return{v:null};let t=n.split(/[\s,、]+/).filter(Boolean);return t.length&&t.every(e=>/^-?\d+$/.test(e))?{v:t.map(Number)}:{err:`整数をカンマ区切りで入力してください（例: 5, 10, 20）`}}case`hex`:{let e=/^(?:0x)?([0-9a-f]+)$/i.exec(n);return e&&e[1].length<=8?{v:parseInt(e[1],16)}:{err:`16 進数で入力してください（例: 0x4601）`}}}}function E(e,t){return t==null?``:e===`bool`?t?`1`:`0`:Array.isArray(t)?t.join(`,`):e===`hex`?`0x${t.toString(16).toUpperCase()}`:String(t)}function D(e,t,n,r){_(S(t,y[n].path),r)?delete e.ov[n]:e.ov[n]=r}var O=`#/pusch/sim`;function k(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.tp&&t.set(`tp`,`1`);for(let n of v){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nstr`||n.type===`nint`||n.type===`nlist`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):E(n.type,r)))}let n=t.toString();return O+(n?`?${n}`:``)}function A(e){let t=x(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),t.tp=n.get(`tp`)===`1`;for(let[e,r]of n){let n=b.get(e);if(!n)continue;let i=T(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var j=(e,t=!1)=>e===1?`pi/2-BPSK`:e===2?`QPSK`:e===4?`16QAM`:e===6?`64QAM`:e===8?`256QAM`:t?`pi/2-BPSK`:`QPSK`,M=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,N=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}${r.reset===!1?``:`<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button>`}</div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,P=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,F=(e,t=``)=>`<input type="text" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,I=(e,t)=>`<select data-k="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</select>`,ee={"pi/2-BPSK":`π/2-BPSK`},te=e=>e.slot.n_sf%2==1?`奇数`:`偶数`,L=[128,256,512,1024,2048,4096,8192];function ne(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="送信パラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${M(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${N(`grid`,`Grid 幅`,P(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${N(`fft`,`FFT サイズ`,I(`fft`,L.map(String)),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      ${N(`ofs`,`Grid の開始（offsetToCarrier）`,P(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`,hint:`point A（CRB 0）から数えた RB 数（0〜2199）。BWP は carrier 全体とみなすので PRB 0 = CRB `+e(`N`)+`<sub>grid</sub><sup>start</sup>`})}
      <details class="fd-more" id="ofdm-more"><summary>OFDM の ${e(`k`)}<sub>0</sub> と upconversion（38.211 5.3.1, 5.4）</summary>
        ${N(`scs0`,`μ<sub>0</sub> の carrier の SCS`,M(`scs0`,[[``,`省略`],[`30`,`30`],[`60`,`60`],[`120`,`120`]]),{sym:`kHz`})}
        <div class="row2" id="mu0-detail">
          ${N(`ofs0`,`offsetToCarrier`,P(`ofs0`),{sym:`${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup>`})}
          ${N(`cbw0`,`carrierBandwidth`,P(`cbw0`),{sym:`${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>`})}
        </div>
        ${N(`f0`,`Upconversion の周波数`,P(`f0`,`未設定`),{sym:`${e(`f`)}<sub>0</sub> [kHz]`})}
      </details>
    </section>

    <section>
      <h3>割当</h3>
      <div class="alloc" aria-hidden="true"><span id="alloc-bar"></span><span id="alloc-bar2" class="hop2" hidden></span></div>
      <div class="row2">
        ${N(`rb0`,`開始`,P(`rb0`),{sym:`${e(`RB`)}<sub>start</sub>`})}
        ${N(`nrb`,`RB 数`,P(`nrb`),{sym:`${e(`L`)}<sub>RBs</sub>`})}
      </div>
      ${N(`map`,`PUSCH mapping type`,M(`map`,[[`typeA`,`type A`],[`typeB`,`type B`]]))}
      <div class="row2">
        ${N(`s`,`開始 symbol`,P(`s`),{sym:e(`S`)})}
        ${N(`len`,`Symbol 数`,P(`len`),{sym:e(`L`)})}
      </div>
      <p class="fd-hint" id="sliv-hint"></p>
      <div class="slot-strip" id="slot-strip" aria-hidden="true">${Array.from({length:14},(e,t)=>`<i data-l="${t}">${t}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>
      ${N(`fh`,`Frequency hopping（frequencyHopping）`,M(`fh`,[[``,`未設定`],[`intraSlot`,`intraSlot`],[`interSlot`,`interSlot`]]),{hint:`38.214 6.3.1。選ぶと RB<sub>offset</sub> の候補と DCI の flag = 1 を入れ、2 つ目の hop が収まらなければ RB 数を減らす`})}
      ${N(`fhf`,`Frequency hopping flag（DCI）`,M(`fhf`,[[`0`,`0（hop しない）`],[`1`,`1`]]),{hint:`frequencyHopping が未設定なら DCI 0_1 のこのフィールドは 0 ビット（38.212 7.3.1.1.2）`})}
      <div id="fh-detail">
        ${N(`fhi`,`RB<sub>offset</sub>（DCI で候補から選ぶ）`,`<select data-k="fhi"></select>`,{hint:`Frequency domain resource assignment の上位 N<sub>UL,hop</sub> ビット`})}
        <details class="fd-more"><summary>詳細（RRC の候補リスト）</summary>
          ${N(`fhol`,`frequencyHoppingOffsetLists`,F(`fhol`,`例: 5, 10`),{sym:`${e(`RB`)}<sub>offset</sub>`,hint:``})}
        </details>
      </div>
    </section>

    <section>
      <h3>MCS</h3>
      ${N(`mcs`,`MCS index`,`<select data-k="mcs">${Array.from({length:32},(e,t)=>`<option value="${t}">${t}</option>`).join(``)}</select>`,{sym:`${e(`I`)}<sub>MCS</sub>`})}
      ${N(`mtab`,`MCS table（mcs-Table）`,M(`mtab`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]),{reset:!0})}
      ${N(`mtabtp`,`MCS table（mcs-TableTransformPrecoder）`,M(`mtabtp`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]))}
      ${N(`pi2`,`π/2-BPSK（tp-pi2BPSK）`,M(`pi2`,[[`0`,`無効`],[`1`,`有効`]]),{sym:`${e(`q`)} = 1`,hint:`有効にすると表の `+e(`I`)+`<sub>MCS</sub> 0, 1 が π/2-BPSK になる（Table 6.1.4.1-x）`})}
      <div class="fd"><div class="fd-h"><span class="fd-l">Transform precoding</span></div>
        <button type="button" class="switch" role="switch" data-k="tp" aria-checked="false"><span></span>DFT-s-OFDM</button>
        <p class="fd-hint">オフにすると CP-OFDM。プリセットの RB 数も変わる</p></div>
    </section>

    <section>
      <h3>識別子</h3>
      <div class="row2">
        ${N(`rnti`,`C-RNTI`,P(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
        ${N(`nid`,`Scrambling ID`,P(`nid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub>`,hint:``})}
        ${N(`pci`,`Cell ID`,P(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
        ${N(`nsf`,`Slot 番号`,P(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
        ${N(`sid0`,`scramblingID0`,P(`sid0`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}
        ${N(`sid1`,`scramblingID1`,P(`sid1`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>1</sup>`})}
        ${N(`npid`,`nPUSCH-Identity`,P(`npid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub><sup>PUSCH</sup>`})}
        ${N(`scid`,`n_SCID`,M(`scid`,[[`0`,`0`],[`1`,`1`]]),{sym:`${e(`n`)}<sub>SCID</sub>`})}
      </div>
    </section>

    <section>
      <h3>DMRS</h3>
      ${N(`l0`,`dmrs-TypeA-Position`,M(`l0`,[[`2`,`pos2`],[`3`,`pos3`]]),{sym:`${e(`l`)}<sub>0</sub>`})}
      ${N(`add`,`dmrs-AdditionalPosition`,M(`add`,[[`0`,`pos0`],[`1`,`pos1`],[`2`,`pos2`],[`3`,`pos3`]]),{hint:`maxLength = len2 では pos0, pos1 だけ（38.214 6.2.2）`})}
      ${N(`dtype`,`dmrs-Type`,M(`dtype`,[[``,`type 1（省略）`],[`type2`,`type 2`]]),{hint:`transform precoding 有効時は type 1 だけ`})}
      ${N(`mlen`,`maxLength`,M(`mlen`,[[``,`len1（省略）`],[`len2`,`len2`]]),{hint:`len2 なら DCI の Antenna ports で single / double-symbol を選ぶ`})}
      <div id="dmrs-hop">
        ${N(`ghop`,`groupHoppingEnabledTransformPrecoding`,M(`ghop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`セル共通（PUSCH-ConfigCommon）の group hopping`})}
        ${N(`sghop`,`sequenceGroupHopping`,M(`sghop`,[[``,`省略`],[`disabled`,`disabled`]]),{hint:`disabled でセルの group hopping を止める。省略は Msg3 と同じ`})}
        ${N(`shop`,`sequenceHopping`,M(`shop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`省略は Msg3 と同じ（なし）。group hopping とは同時に使えない`})}
      </div>
    </section>

    <section>
      <h3>Antenna port と layer</h3>
      ${N(`tx`,`txConfig`,M(`tx`,[[``,`未設定`],[`codebook`,`codebook`],[`nonCodebook`,`nonCodebook`]]),{hint:`未設定は 1 port・1 layer（W = 1）`})}
      ${N(`nports`,`Antenna port 数（nrofSRS-Ports）`,M(`nports`,[[`1`,`1`],[`2`,`2`],[`4`,`4`]]),{sym:e(`ρ`)})}
      ${N(`layers`,`Layer 数（DCI）`,M(`layers`,[[`1`,`1`],[`2`,`2`],[`3`,`3`],[`4`,`4`]]),{sym:e(`υ`)})}
      ${N(`subset`,`codebookSubset`,M(`subset`,[[`fullyAndPartialAndNonCoherent`,`full`],[`partialAndNonCoherent`,`partial`],[`nonCoherent`,`non`]]),{hint:`DCI で指せる TPMI のコヒーレンス（38.212 Table 7.3.1.1.2-2〜-5）`})}
      ${N(`tpmi`,`TPMI（DCI）`,`<select data-k="tpmi"></select>`,{sym:`38.211 6.3.1.5`})}
      ${N(`aport`,`Antenna ports（DCI）`,`<select data-k="aport"></select>`)}
    </section>

    <section>
      <h3>PT-RS</h3>
      ${N(`ptrs`,`phaseTrackingRS`,M(`ptrs`,[[`0`,`未設定`],[`1`,`設定`]]),{hint:`DMRS-UplinkConfig の PTRS-UplinkConfig`})}
      <div id="ptrs-cp">
        <div class="row2">
          ${N(`ptd`,`timeDensity`,F(`ptd`,`省略 → L = 1`),{sym:`ptrs-MCS<sub>1..3</sub>`})}
          ${N(`pfd`,`frequencyDensity`,F(`pfd`,`省略 → K = 2`),{sym:`${e(`N`)}<sub>RB0</sub>, ${e(`N`)}<sub>RB1</sub>`})}
        </div>
        ${N(`pre`,`resourceElementOffset`,M(`pre`,[[``,`00（省略）`],[`offset01`,`01`],[`offset10`,`10`],[`offset11`,`11`]]))}
        ${N(`pmax`,`maxNrofPorts`,M(`pmax`,[[`n1`,`n1`],[`n2`,`n2`]]),{hint:`n2 は codebook（2・4 port、codebookSubset = partial / non）か nonCodebook（38.214 6.2.3.1）`})}
        ${N(`ppi`,`ptrs-PortIndex（SRS リソースごと）`,F(`ppi`,`省略 → すべて n0`),{hint:`nonCodebook の layer 0, 1, … の SRS リソースの値（0 = n0, 1 = n1）をカンマ区切り`})}
        <div class="row2">
          ${N(`ppw`,`ptrs-Power`,M(`ppw`,[[`p00`,`00`],[`p01`,`01`]]))}
          ${N(`assoc`,`PTRS-DMRS association（DCI）`,`<select data-k="assoc"></select>`)}
        </div>
      </div>
      <div id="ptrs-tp">
        ${N(`psd`,`sampleDensity`,F(`psd`),{sym:`${e(`N`)}<sub>RB0</sub>..${e(`N`)}<sub>RB4</sub>`,hint:`Table 6.2.3.2-1 のしきい値 5 個（カンマ区切り）`})}
        ${N(`ptdt`,`timeDensityTransformPrecoding`,M(`ptdt`,[[``,`d1（省略）`],[`d2`,`d2`]]))}
      </div>
      <p class="fd-hint ptrs-status" id="ptrs-status"></p>
    </section>

    <section>
      <h3>Transport block</h3>
      ${N(`xoh`,`xOverhead`,M(`xoh`,[[``,`なし`],[`6`,`6`],[`12`,`12`],[`18`,`18`]]),{sym:`${e(`N`)}<sub>oh</sub><sup>PRB</sup>`,hint:`PUSCH-ServingCellConfig の xOverhead。TBS の RE 数から引く`})}
      ${N(`rv`,`冗長バージョン`,M(`rv`,[[`0`,`0`],[`1`,`1`],[`2`,`2`],[`3`,`3`]]),{sym:e(`rv`)+`<sub>id</sub>`})}
      ${N(`bits`,`ビット列の種類`,M(`bits`,[[`random`,`乱数`],[`zeros`,`全 0`],[`ones`,`全 1`],[`alternating`,`交互`]]),{hint:`TB の中身 a の生成方法`})}
      ${N(`seed`,`シード`,P(`seed`))}
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}var re=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`);function ie(e,t,n){let r=e.map(([e,t])=>Math.hypot(e,t)).filter(e=>e>1e-6),i=r.length?Math.max(...r):1,a=[[1,`1`],[Math.SQRT2,`1/√2`],[2,`1/2`],[2*Math.SQRT2,`1/(2√2)`],[2*Math.sqrt(3),`1/(2√3)`],[4,`1/4`]].find(([e])=>Math.abs(1/e-i)<1e-5)?.[1]??i.toFixed(3),o=([e,t])=>Math.hypot(e,t)<1e-6?`0`:Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`,s=Array.from({length:n},(r,i)=>Array.from({length:t},(t,r)=>o(e[r*n+i])).join(` `));return`${a===`1`?``:a+` `}[${s.join(` | `)}]`}var ae={fullCoherent:`full`,partialCoherent:`partial`,nonCoherent:`non`};function R(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?S(i,y[e].path):null,s=Math.log2(r.scs/15),c=n.derived,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v),e.title=e.disabled?`${r.bw} MHz は 38.101-1 Table 5.3.2-1 に ${e.dataset.v} kHz の定義がありません`:``}),a(`[data-k=tp]`).setAttribute(`aria-checked`,String(r.tp)),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let d=new Map,f=new Set(Object.values(y).map(e=>e.path)),p=[];for(let e of n.errors)f.has(e.field)?d.set(e.field,[...d.get(e.field)??[],e.message]):p.push(`${e.field}: ${e.message}`);let m=a(`#panel-err`);m.hidden=p.length===0,m.textContent=p.join(` / `);let h=o(`scs0`);a(`.seg[data-k=scs0]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=e.dataset.v!==``&&+e.dataset.v<=r.scs,e.title=e.disabled?`μ_0 は PUSCH の carrier（${r.scs} kHz）より大きい SCS`:``}),a(`#mu0-detail`).hidden=h===null;let g=a(`#ofdm-more`);[`scs0`,`ofs0`,`cbw0`,`f0`].some(e=>n.bad[e]||d.get(y[e].path))&&(g.open=!0);let _=o(`f0`),v=h===null?{scs:r.scs,start:Number(o(`ofs`))||0,size:Number(o(`grid`))||0}:{scs:h,start:Number(o(`ofs0`))||0,size:Number(o(`cbw0`))||0},b=_===null?null:_-(v.start+v.size/2)*12*v.scs,x={scs0:`scs-SpecificCarrierList に PUSCH の carrier より大きい SCS の carrier があるときの、最大の SCS の carrier。省略は ${e(`k`)}<sub>0</sub> = 0${c?`。いまの ${e(`k`)}<sub>0</sub> = ${c.k0}`:``}`,f0:`空欄は位相補償なし${b===null?``:`。このとき point A = ${(b/1e3).toFixed(3)} MHz（${e(`f`)}<sub>0</sub> − (${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>/2)·12·Δ${e(`f`)}<sub>μ<sub>0</sub></sub>）`}`,nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,nid:n.derived?`未設定のときcell ID を使う。いまの ${e(`n`)}<sub>ID</sub> = ${n.derived.n_ID}`:``,rnti:`16 進数（0x を付けても可）`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=y[t],a=t in r.ov,s=n.bad[t]??d.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in x&&(u.innerHTML=x[t]),u.hidden=!!s||!u.innerHTML;let f=o(t),p=e.querySelector(`input, select`);if(p&&(p!==document.activeElement&&!(t in n.bad)&&(p.value=E(i.type,f)),p instanceof HTMLSelectElement&&![...p.options].some(e=>e.value===p.value))){let e=new Option(String(f),String(f));p.add(e),p.value=String(f)}e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===E(i.type,f))))}let C=n.mimo??null,w=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);if(n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r),n!==document.activeElement&&(n.value=E(`int`,o(e))),![...n.options].some(e=>e.value===n.value)){let t=String(o(e));n.add(new Option(`${t}（この表に無い）`,t)),n.value=t}};if(C){let e=String(o(`subset`)??`fullyAndPartialAndNonCoherent`),t=t=>e===`nonCoherent`?t===`nonCoherent`:e!==`partialAndNonCoherent`||t!==`fullCoherent`;if(w(`tpmi`,C.tpmis.length?C.tpmis.map((e,n)=>[String(n),`${n}: ${ie(e.W,C.nPorts,C.nLayers)}（${ae[e.coherence]}）`,!t(e.coherence)]):[[`0`,`0（W = 1、表を使わない）`]]),w(`aport`,C.antennaPortsRows.map(e=>[String(e.value),`${e.value}: port ${e.ports.join(`, `)}・CDM group ${e.nCdm}${C.antennaPortsLen2?`・${e.frontLoad===2?`double`:`single`}`:``}`])),o(`pmax`)===`n2`){let e=n.ptrs?.ports??[],t=(t,n)=>{let r=e.find(e=>e.port===t);if(!r)return`port ${t} は送らない`;let i=r.sharingLayers[n];return i===void 0?`port ${t} は ${n+1} 番目が無い`:`port ${t} → DM-RS ${C.dmrsPorts[i]?.port??`?`}`};w(`assoc`,[0,1,2,3].map(e=>[String(e),`${e>>1&1}${e&1}: ${t(0,e>>1&1)}、${t(1,e&1)}`]))}else w(`assoc`,Array.from({length:C.nLayers},(e,t)=>[String(t),`${t}: ${t+1} 番目の DM-RS port（${C.dmrsPorts[t]?.port??`?`}）`]));let i=a(`[data-fd=aport] .fd-hint`);i.innerHTML=`38.212 ${C.antennaPortsTable}（rank ${C.nLayers}${r.tp?`、TP 有効`:``}、dmrs-Type ${C.dmrsType2?2:1}、maxLength ${C.antennaPortsLen2?2:1}）`,i.hidden=!!d.get(`alloc.antennaPorts`);let s=a(`[data-fd=tpmi] .fd-hint`);s.innerHTML=C.codebookTable>0?`Table 6.3.1.5-${C.codebookTable}（${C.nPorts} port・${C.nLayers} layer）。灰色は codebookSubset で指せない`:``,s.hidden=!s.innerHTML||!!d.get(`alloc.TPMI`)}let T=o(`tx`);a(`[data-fd=nports]`).hidden=T!==`codebook`,a(`[data-fd=subset]`).hidden=T!==`codebook`,a(`[data-fd=tpmi]`).hidden=T!==`codebook`;let D=o(`ptrs`)===!0;a(`[data-fd=ppi]`).hidden=T!==`nonCodebook`||o(`pmax`)!==`n2`,a(`#ptrs-cp`).hidden=!D||r.tp,a(`#ptrs-tp`).hidden=!D||!r.tp;let O=a(`#ptrs-status`),k=n.ptrs??null;O.innerHTML=!k||!D?``:k.present?k.transformPrecoding?`PT-RS あり: ${k.N_group} group × ${k.N_samp} サンプル、${e(`L`)}<sub>PT-RS</sub> = ${k.L}`:`PT-RS あり: ${e(`L`)}<sub>PT-RS</sub> = ${k.L}、${e(`K`)}<sub>PT-RS</sub> = ${k.K}、${k.ports.map(e=>`PT-RS port ${e.port} → DM-RS port ${e.dmrsPort}（layer ${e.layer}）`).join(`、`)}`:`PT-RS なし: ${k.reason}`,O.hidden=!O.innerHTML;let A=o(`fh`)!==null&&o(`fh`)!==``;a(`#fh-detail`).hidden=!A,a(`[data-fd=fhi]`).hidden=o(`fhf`)!==!0;{let t=o(`fhol`)??[],r=Number(o(`grid`))||0,i=e=>r&&e===r-Math.floor(r/4)?`${e} RB（= −⌊N/4⌋ mod N）`:`${e} RB`;w(`fhi`,t.length?t.map((e,n)=>[String(n),`${n.toString(2).padStart(t.length>2?2:1,`0`)}: ${i(e)}`]):[[`0`,`0（候補が未設定）`]]);let s=Number(o(`grid`))||0,c=a(`[data-fd=fhol] .fd-hint`);c.innerHTML=`${e(`N`)}<sub>BWP</sub><sup>size</sup> = ${s} なので ${s<50?2:4} 個（50 PRB 未満は 2 個、以上は 4 個。値は 1〜274）。初期値は Msg3 の 38.213 Table 8.3-1 にならう（⌊N/2⌋, ⌊N/4⌋${s<50?``:`、−⌊N/4⌋、4 個目は 3⌊N/8⌋`}）`,c.hidden=!!d.get(`pusch.frequencyHoppingOffsetLists`);let l=a(`#fh-detail .fd-more`);(d.get(`pusch.frequencyHoppingOffsetLists`)||n.bad.fhol)&&(l.open=!0)}let M=r.tp;a(`[data-fd=mtab]`).hidden=M,a(`[data-fd=mtabtp]`).hidden=!M,a(`[data-fd=pi2]`).hidden=!M,a(`#dmrs-hop`).hidden=!M;let N=n.mcs??null;[...a(`select[data-k=mcs]`).options].forEach((e,t)=>{let n=N?.rows[t];e.textContent=n?n.R_x1024===null?`${t}: reserved`:`${t}: ${ee[j(n.Q_m)]??j(n.Q_m)} ${n.R_x1024}/1024`:String(t),e.disabled=!!n&&n.R_x1024===null});let P=a(`[data-fd=mcs] .fd-hint`);N&&(P.innerHTML=`${N.table} の行 ${N.I_MCS}: ${e(`Q`)}<sub>m</sub> = ${N.Q_m}（${ee[j(N.Q_m)]??j(N.Q_m)}）, ${e(`R`)} = ${N.R_x1024}/1024`,P.hidden=!!(n.bad.mcs||d.get(`alloc.I_MCS`)));let F=a(`#sliv-hint`);F.innerHTML=N?`SLIV = ${N.SLIV}（${e(`S`)} = ${N.S}, ${e(`L`)} = ${N.L}）`:``,F.hidden=!N;let I=Number(o(`s`))||0,L=Number(o(`len`))||0,ne=c&&N&&N.S===I&&N.L===L?c.dmrsSymbols:[],R=c&&N&&N.S===I&&N.L===L?c.hops??[]:[];a(`#slot-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l;e.className=ne.includes(t)?`ss-d`:t>=I&&t<I+L?`ss-p`:`ss-n`,R.length>1&&t===R[1].lStart&&e.classList.add(`hop-start`)});let z=Number(o(`grid`))||1,B=Number(o(`nrb`))||0,oe=R.length?R[0].RB_start:Number(o(`rb0`))||0,se=(e,t)=>{let n=Math.min(Math.max(t/z,0),1),r=Math.min(Math.max(B/z,0),1-n);e.style.left=`${n*100}%`,e.style.width=`${Math.max(r*100,.8)}%`};se(a(`#alloc-bar`),oe);let ce=a(`#alloc-bar2`);ce.hidden=R.length<2,R.length>1&&se(ce,R[1].RB_start);let V=[];if(c&&n.cfg){if(V.push([`${e(`M`)}<sub>sc</sub><sup>PUSCH</sup>`,String(c.M_sc)]),V.push([`${e(`G`)}（ビット数）`,re(c.G)]),n.ulsch){let t=n.ulsch;V.push([`${e(`B`)} / ${e(`C`)} / ${e(`Z`)}<sub>c</sub>`,`${t.B} / ${t.C} / ${t.Z_c}（BG${t.BG}）`])}if(n.mcs&&(V.push([`TBS（${e(`A`)}）`,`${re(n.mcs.TBS)} ビット`]),V.push([`${e(`R`)}×1024`,`${n.mcs.R_x1024}（${(n.mcs.R_x1024/1024).toFixed(4)}）`])),V.push([`${e(`Q`)}<sub>m</sub>`,`${c.Q_m}（${ee[j(c.Q_m)]??j(c.Q_m)}）`]),V.push([`${e(`c`)}<sub>init</sub>`,`0x${c.c_init.toString(16).toUpperCase()}`]),V.push([`${e(`n`)}<sub>ID</sub>`,String(c.n_ID)]),V.push([`DMRS symbol ${e(`l`)}`,c.dmrsSymbols.join(`, `)]),c.frequencyHopping&&c.hops?.length){let t=c.hops;V.push([`frequency hopping`,c.frequencyHopping===`intraSlot`?`intra-slot: ${e(`RB`)}<sub>start</sub> ${t[0].RB_start} → ${t[1].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}、${t[0].nSymbols} + ${t[1].nSymbols} symbol）`:`inter-slot: この slot（${e(`n`)}<sub>s</sub> ${te(n.cfg)}）は ${e(`RB`)}<sub>start</sub> = ${t[0].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}）`])}n.mimo&&V.push([`${e(`ρ`)} / ${e(`υ`)}`,`${n.mimo.nPorts} port / ${n.mimo.nLayers} layer`]),n.ptrs?.present&&V.push([`PT-RS symbol`,n.ptrs.symbols.join(`, `)]),V.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`]),c.transformPrecoding?(V.push([`${e(`n`)}<sub>ID</sub><sup>RS</sup>`,String(c.n_ID_RS)]),V.push([`${e(`u`)} / ${e(`v`)} / ${e(`M`)}<sub>ZC</sub>`,`${c.u} / ${c.v} / ${c.M_ZC}${c.groupHopping||c.sequenceHopping?`（最初の DMRS symbol）`:``}`]),V.push([`DMRS の hopping`,c.groupHopping?`group hopping`:c.sequenceHopping?`sequence hopping`:`なし`])):V.push([`DMRS の ${e(`N`)}<sub>ID</sub>`,String(c.N_ID)])}if(n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;V.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`]),V.push([`往復（ワーカー込み）`,`${n.ms.total.toFixed(0)} ms`])}a(`#derived`).innerHTML=V.length?V.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var z=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function B(e,t){e.querySelector(`canvas`)?.remove();let n=document.createElement(`canvas`),r=Math.max(e.clientWidth,80),i=devicePixelRatio||1;n.width=Math.round(r*i),n.height=Math.round(t*i),n.style.width=`${r}px`,n.style.height=`${t}px`,e.prepend(n);let a=n.getContext(`2d`);return a.scale(i,i),{cv:n,ctx:a,w:r,h:t}}function oe(e){let t=e.querySelector(`.tip`);return t||(t=document.createElement(`div`),t.className=`tip`,t.setAttribute(`role`,`status`),e.append(t)),t}function se(e,t,n,r){let i=oe(e);i.innerHTML=r,i.hidden=!1;let a=e.clientWidth,o=t+14+i.offsetWidth>a?t-14-i.offsetWidth:t+14;i.style.transform=`translate(${Math.max(0,o)}px, ${Math.max(0,n-i.offsetHeight-10)}px)`}var ce=e=>{let t=e.querySelector(`.tip`);t&&(t.hidden=!0)},V=new WeakMap;function le(e,t){let n=V.get(e);n&&(e.removeEventListener(`pointermove`,n.move),e.removeEventListener(`pointerleave`,n.leave));let r={move:n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=t(i,a);o?se(e,i,a,o):ce(e)},leave:()=>{ce(e),t(-1,-1)}};e.addEventListener(`pointermove`,r.move),e.addEventListener(`pointerleave`,r.leave),V.set(e,r)}var ue=(e,t=3)=>(Math.abs(e)<5e-4?`0`:e.toFixed(t)).replace(`-`,`−`),de=(e,t)=>`${ue(e)} ${t<0?`−`:`+`} j${ue(Math.abs(t))}`;function H(e,t,n){let{ctx:r,w:i,h:a}=B(e,n.mini?e.clientHeight||56:Math.min(e.clientWidth,340)),o=n.range??1.6,s=i/2,c=a/2,l=(Math.min(i,a)/2-(n.mini?2:22))/o,u=e=>s+e*l,d=e=>c-e*l;n.mini||(r.strokeStyle=z(`--grid-line`),r.lineWidth=1,r.beginPath(),r.moveTo(u(-o),c),r.lineTo(u(o),c),r.moveTo(s,d(o)),r.lineTo(s,d(-o)),r.stroke(),r.setLineDash([3,4]),r.beginPath(),r.arc(s,c,l,0,2*Math.PI),r.stroke(),r.setLineDash([]),r.fillStyle=z(`--ink-3`),r.font=`12px ${z(`--sans`)}`,r.fillText(`I`,u(o)-10,c-6),r.fillText(`Q`,s+6,d(o)+12),r.fillText(`|x| = 1`,s+l*.72,c-l*.72-4));let f=t.length/2,p=n.max??(n.mini?1500:6e3),m=Math.max(1,Math.floor(f/p));r.fillStyle=n.color,r.globalAlpha=n.mini?.55:f/m>1500?.35:.8;let h=n.mini?1:2;for(let e=0;e<f;e+=m)r.fillRect(u(t[2*e])-h,d(t[2*e+1])-h,2*h,2*h);if(r.globalAlpha=1,!n.mini){if(n.ideal&&n.ideal.length<=64)for(let e of n.ideal)r.strokeStyle=z(`--ink`),r.lineWidth=1,r.beginPath(),r.arc(u(e.re),d(e.im),4,0,2*Math.PI),r.stroke();le(e,(e,r)=>{if(e<0)return null;if(n.ideal){let t=n.ideal[0],i=1/0;for(let a of n.ideal){let n=(u(a.re)-e)**2+(d(a.im)-r)**2;n<i&&(i=n,t=a)}return i<400?`<b>${t.bits}</b><span>${de(t.re,t.im)}</span>`:null}let i=-1,a=1/0;for(let n=0;n<f;n+=m){let o=(u(t[2*n])-e)**2+(d(t[2*n+1])-r)**2;o<a&&(a=o,i=n)}return i>=0&&a<100?`<b>${n.label??`x`}(${i})</b><span>${de(t[2*i],t[2*i+1])}</span>`:null})}}function U(e,t){let{ctx:n,w:r,h:i}=B(e,t.h??220),a={l:48,r:12,t:12,b:34},o=t.x.length,s=t.x[0],c=t.x[o-1],l=e=>t.logY?Math.log10(Math.max(e,1e-6)):e,u=1/0,d=-1/0;for(let e of t.series)for(let t=0;t<o;t++){let n=l(e.y[t]);isFinite(n)&&(u=Math.min(u,n),d=Math.max(d,n))}t.yMin!==void 0&&(u=l(t.yMin)),t.yMax!==void 0&&(d=l(t.yMax)),d===u&&(d=u+1);let f=e=>a.l+(e-s)/(c-s)*(r-a.l-a.r),p=e=>a.t+(1-(l(e)-u)/(d-u))*(i-a.t-a.b),m=t.xFmt??(e=>ue(e,0)),h=t.yFmt??(e=>ue(e,2));n.font=`11.5px ${z(`--sans`)}`;for(let[e,r,o]of t.bands??[])n.fillStyle=z(`--band`),n.fillRect(f(e),a.t,f(r)-f(e),i-a.t-a.b),o&&f(r)-f(e)>22&&(n.fillStyle=z(`--ink-3`),n.fillText(o,f(e)+3,a.t+12));n.strokeStyle=z(`--grid-line`),n.fillStyle=z(`--ink-3`),n.lineWidth=1;let g=t.logY?Array.from({length:Math.floor(d)-Math.ceil(u)+1},(e,t)=>10**(Math.ceil(u)+t)):pe(u,d,4);for(let e of g){let i=Math.round(p(e))+.5;n.beginPath(),n.moveTo(a.l,i),n.lineTo(r-a.r,i),n.stroke(),n.textAlign=`right`,n.fillText(t.logY?`10${fe(Math.round(Math.log10(e)))}`:h(e),a.l-6,i+4)}n.textAlign=`center`;for(let e of pe(s,c,5))n.fillText(m(e),f(e),i-a.b+16);n.textAlign=`left`,n.fillText(t.xLabel,a.l,i-3),n.save(),n.translate(11,a.t+(i-a.t-a.b)/2),n.rotate(-Math.PI/2),n.textAlign=`center`,n.fillText(t.yLabel,0,0),n.restore(),(()=>{for(let e of t.series){n.strokeStyle=e.color,n.lineWidth=1.5,n.lineJoin=`round`,n.beginPath();let i=Math.max(1,Math.floor(o/(r-a.l-a.r)));for(let r=0;r<o;r+=i){let a=e.y[r],s=e.y[r];for(let t=r;t<Math.min(o,r+i);t++)a=Math.min(a,e.y[t]),s=Math.max(s,e.y[t]);let c=f(t.x[r]);r===0&&n.moveTo(c,p(e.y[r])),i>1?(n.lineTo(c,p(a)),n.lineTo(c,p(s))):n.lineTo(c,p(e.y[r]))}n.stroke()}})();let _=n.getImageData(0,0,n.canvas.width,n.canvas.height);le(e,e=>{if(n.putImageData(_,0,0),e<a.l||e>r-a.r)return null;let l=s+(e-a.l)/(r-a.l-a.r)*(c-s),u=0,d=1/0;for(let e=0;e<o;e+=Math.max(1,Math.floor(o/4e3))){let n=Math.abs(t.x[e]-l);n<d&&(d=n,u=e)}let g=f(t.x[u]);n.strokeStyle=z(`--ink-2`),n.beginPath(),n.moveTo(g,a.t),n.lineTo(g,i-a.b),n.stroke();for(let e of t.series)n.fillStyle=e.color,n.strokeStyle=z(`--card`),n.lineWidth=2,n.beginPath(),n.arc(g,p(e.y[u]),4,0,2*Math.PI),n.fill(),n.stroke();return`<b>${t.xLabel} ${m(t.x[u])}</b>${t.series.map(e=>`<span><i style="background:${e.color}"></i>${e.name} ${t.logY?e.y[u].toExponential(1):h(e.y[u])}</span>`).join(``)}`})}var fe=e=>String(e).replace(`-`,`⁻`).replace(/\d/g,e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[+e]);function pe(e,t,n){let r=t-e,i=10**Math.floor(Math.log10(r/n)),a=[1,2,5,10].map(e=>e*i).find(e=>r/e<=n)??i*10,o=[];for(let n=Math.ceil(e/a)*a;n<=t+1e-9;n+=a)o.push(+n.toFixed(10));return o}function me(e,t){let{ctx:n,w:r,h:i}=B(e,e.clientHeight||56),a=r/24,o=i/6;n.fillStyle=z(`--ink`);for(let e=0;e<144&&e<t.length;e++)t[e]&&n.fillRect(e%24*a+.5,Math.floor(e/24)*o+.5,a-1,o-1)}function he(e,t){let{ctx:n,w:r,h:i}=B(e,e.clientHeight||56),a=t.length/2,o=1e-9;for(let e=0;e<a;e++)o=Math.max(o,Math.hypot(t[2*e],t[2*e+1]));n.fillStyle=z(`--series-1`);for(let e=0;e<r;e++){let s=Math.floor(e/r*a),c=Math.floor((e+1)/r*a),l=0;for(let e=s;e<c;e++)l=Math.max(l,Math.hypot(t[2*e],t[2*e+1]));let u=l/o*(i-4);n.fillRect(e,(i-u)/2,1,u)}}var ge=[`#cde2fb`,`#9ec5f4`,`#6da7ec`,`#3987e5`,`#256abf`,`#184f95`,`#0d366b`];function _e(e){let t=Math.min(Math.max(e,0),1)*(ge.length-1),n=Math.min(Math.floor(t),ge.length-2),r=t-n,i=parseInt(ge[n].slice(1),16),a=parseInt(ge[n+1].slice(1),16),o=e=>Math.round((i>>e&255)*(1-r)+(a>>e&255)*r);return`rgb(${o(16)},${o(8)},${o(0)})`}var ve=[`空き`,`データ`,`DMRS`,`PT-RS`,`データなし（CDM group）`,`他の CDM group の DMRS（この layer は 0）`,`他の layer の PT-RS（この layer は 0）`],ye=()=>[z(`--empty`),z(`--series-1`),z(`--series-2`),z(`--series-4`),z(`--cdm-rsv`),z(`--empty`),z(`--empty`)],be=()=>({5:z(`--series-2`),6:z(`--series-4`)});function xe(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.strokeStyle=a,e.lineWidth=1.2,e.beginPath();for(let a=-i;a<r;a+=4)e.moveTo(t+a,n+i),e.lineTo(t+a+i,n);e.stroke(),e.restore()}function Se(e,t,n,r,i,a=!1,o=300){let{ctx:s,w:c,h:l}=B(e,a?e.clientHeight||56:o),u=a?0:40,d=a?0:22,f=(c-u)/t.nSymb,p=l-d,m=t.nSc/p,h=t.colors??ye();for(let e=0;e<t.nSymb;e++)for(let r=0;r<p;r++){let i=Math.floor((p-1-r)*m),o=Math.max(i+1,Math.floor((p-r)*m)),c=0,l=0,d=0,g=0,_=0;for(let n=i;n<o;n++){let r=e*t.nSc+n,i=t.kind[r];i===2?c++:i===1?l++:i===3?d++:i===4&&g++,_+=Math.hypot(t.grid[2*r],t.grid[2*r+1])}s.fillStyle=n===`amp`?c+l+d?_e(_/(o-i)/1.6):h[0]:d?h[3]:c?h[2]:l?h[1]:g?h[4]:h[0],s.fillRect(u+e*f+(a?.5:1),r,f-(a?1:2),1)}if(a)return;s.font=`11.5px ${z(`--sans`)}`,s.fillStyle=z(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),u+(e+.5)*f,l-6);s.textAlign=`right`;let g=e=>p-e/m,_=t.nSc/12;for(let e of[0,Math.round(_/2),_])s.fillText(`RB ${e}`,u-6,Math.min(Math.max(g(e*12)+4,10),p));let[v,y]=r;s.strokeStyle=z(`--ink`),s.lineWidth=2;let b=g(v+y),x=g(v);s.strokeRect(u+1,b-1,c-u-2,Math.max(x-b+2,3)),e.onclick=t=>{let n=e.getBoundingClientRect(),r=t.clientY-n.top;r<p&&i(Math.floor((p-r)*m))},le(e,(e,t)=>{if(e<u||t>=p||e<0)return null;let n=Math.floor((e-u)/f),r=Math.floor((p-t)*m);return`<b>l = ${n}, RB ${Math.floor(r/12)}</b><span>クリックで拡大</span>`})}function Ce(e,t,n,r,i={}){let[a,o]=r,{ctx:s,w:c,h:l}=B(e,i.h??300),u=t.hatch??be(),d=(c-44)/t.nSymb,f=(l-22)/o,p=t.colors??ye();for(let e=0;e<t.nSymb;e++)for(let r=0;r<o;r++){let o=a+r,c=e*t.nSc+o,m=Math.hypot(t.grid[2*c],t.grid[2*c+1]),h=t.kind[c],g=44+e*d+1,_=l-22-(r+1)*f+1;s.fillStyle=n===`amp`?h===1||h===2||h===3?_e(m/1.6):p[h===4?0:h]??p[0]:p[h]??p[0],s.fillRect(g,_,d-2,f-2),u[h]&&xe(s,g,_,d-2,f-2,u[h]);let v=i.mark?.(o,e);v&&f>=9&&d>=9&&(s.font=`600 ${Math.min(f-2,d-2,12)}px ${z(`--sans`)}`,s.fillStyle=`#fff`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(v,g+(d-2)/2,_+(f-2)/2+.5),s.textBaseline=`alphabetic`)}s.font=`11.5px ${z(`--sans`)}`,s.fillStyle=z(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),44+(e+.5)*d,l-6);s.textAlign=`right`;for(let e=0;e<o;e+=12)s.fillText(`k ${a+e}`,38,l-22-e*f-2);le(e,(e,n)=>{if(e<44||n>=l-22||e<0)return null;let r=Math.floor((e-44)/d),o=Math.floor((l-22-n)/f),s=a+o,c=r*t.nSc+s,u=(t.names??ve)[t.kind[c]],p=i.mark?.(s,r),m=t.kind[c]===1||t.kind[c]===2||t.kind[c]===3?`<span>${de(t.grid[2*c],t.grid[2*c+1])}</span>`:``;return`<b>(k, l) = (${s}, ${r})</b><span>${u}${p?`（OCC ${p}1）`:``}</span>${m}`})}var W=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`),we=e=>`0x${e.toString(16).toUpperCase()}`,Te={"pi/2-BPSK":`π/2-BPSK`},Ee=e=>`<sup>${e}</sup>`;function De(e){let t=[0,0,0],n=e;return[2,3,5].forEach((e,r)=>{for(;n%e===0;)n/=e,t[r]++}),n===1?[2,3,5].map((e,n)=>t[n]?`${e}${t[n]>1?Ee(String(t[n])):``}`:``).filter(Boolean).join(`·`):null}function G(e,t,n,r,i=``,a=`38.211`){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${i?`<span class="skip">${i}</span>`:``}<span class="cl">${a} ${r}</span></header>`}var Oe=(e,t,n,r,i,a=`38.211`)=>`<article class="st thin" id="${e}"><span class="num v"${t===`–`?` aria-hidden="true"`:``}>${t}</span><b>${n}</b><span class="cl">${a} ${r}</span><span class="pass">${i}</span></article>`,K=t=>`${e(`b`)}(${t})`,ke={"pi/2-BPSK":{cl:`5.1.1`,eq:`${e(`d̃`)}(${e(`i`)}) = ${e(`e`)}<sup>${e(`j`)}π/2·(${e(`i`)} mod 2)</sup> · ¹⁄√2 [(1−2${K(e(`i`))}) + ${e(`j`)}(1−2${K(e(`i`))})]`},QPSK:{cl:`5.1.3`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√2 [(1−2${K(`2`+e(`i`))}) + ${e(`j`)}(1−2${K(`2`+e(`i`)+`+1`)})]`},"16QAM":{cl:`5.1.4`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√10 {(1−2${K(`4`+e(`i`))})[2−(1−2${K(`4`+e(`i`)+`+2`)})] + ${e(`j`)}(1−2${K(`4`+e(`i`)+`+1`)})[2−(1−2${K(`4`+e(`i`)+`+3`)})]}`},"64QAM":{cl:`5.1.5`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√42 {(1−2${K(`6`+e(`i`))})[4−(1−2${K(`6`+e(`i`)+`+2`)})[2−(1−2${K(`6`+e(`i`)+`+4`)})]] + ${e(`j`)}(1−2${K(`6`+e(`i`)+`+1`)})[4−(1−2${K(`6`+e(`i`)+`+3`)})[2−(1−2${K(`6`+e(`i`)+`+5`)})]]}`},"256QAM":{cl:`5.1.6`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√170 {(1−2${K(`8`+e(`i`))})[8−(1−2${K(`8`+e(`i`)+`+2`)})[4−(1−2${K(`8`+e(`i`)+`+4`)})[2−(1−2${K(`8`+e(`i`)+`+6`)})]]] + ${e(`j`)}(1−2${K(`8`+e(`i`)+`+1`)})[8−(1−2${K(`8`+e(`i`)+`+3`)})[4−(1−2${K(`8`+e(`i`)+`+5`)})[2−(1−2${K(`8`+e(`i`)+`+7`)})]]]}`}};function Ae(e){let t=0,n=0,r=0,i=0;for(let a=0;a<e.length;a++)e[a]===1?t++:e[a]===2?n++:e[a]===3?r++:e[a]===4&&i++;return{data:t,dmrs:n,ptrs:r,rsv:i}}function je(e,t){let n=Math.hypot(e,t);if(n<1e-6)return`0`;let r=[[1,``],[Math.SQRT2,`√2`],[2,`2`],[2*Math.SQRT2,`2√2`],[2*Math.sqrt(3),`2√3`],[4,`4`]].find(([e])=>Math.abs(1/e-n)<1e-5);if(!r)return de(e,t);let i=Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`;return r[1]?`${i}/${r[1]}`:i}function Me(e,t,n,r=-1){let i=`<table class="mat" role="img" aria-label="precoding 行列 W"><tbody>`;for(let a=0;a<t;a++){i+=`<tr>`;for(let t=0;t<n;t++){let[o,s]=e[a*n+t];i+=`<td${t===r?` class="hl"`:``}>${je(o,s)}</td>`}i+=`</tr>`}return i+`</tbody></table>`}var Ne={fullCoherent:`full coherent`,partialCoherent:`partial coherent`,nonCoherent:`non-coherent`},Pe=e=>String(1e3+e);function Fe(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t/(e.length/2)}function Ie(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var Le=e=>[...new Set(e)],Re=(e,t)=>`<div class="bits-r"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(0,32),e=>`<i class="${e?`one`:``}">${e}</i>`).join(``)}</span></div>`,ze=`38.212`,Be=(e,t,n,r)=>{let i=0;for(let a=t;a<n;a++)e[a]===r&&i++;return i},Ve=(e,t,n,r=0)=>{let i=Math.min(t.length,n+32);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(n,i),(e,t)=>`<i class="${e===255?`nul`:e?`one`:``}${i-(n+t)<=r?` par`:``}">${e===255?`–`:e}</i>`).join(``)}</span></div>`},He=(e,t,n=``)=>`<div class="sbar" role="img" aria-label="${n}">${e.filter(([,e])=>e>0).map(([e,t])=>`<span class="${e}" style="flex:${t} 0 0" title="${W(t)}"></span>`).join(``)}</div>`,Ue=`<div class="legend"><span><i class="k-info"></i>情報（TB + TB CRC）</span><span><i class="k-cbcrc"></i>CB CRC（24B）</span><span><i class="k-fill"></i>filler（&lt;NULL&gt;）</span><span><i class="k-par"></i>parity</span></div>`;function We(t,n){let r=t.ulsch,i=r.info,a=t.derived.G,o=t.derived.Q_m,s=e=>`<sub>${e}</sub>`,c=i.R,l=`BG${i.BG}`,u=i.A<=292?`${e(`A`)} = ${i.A} ≤ 292`:i.A<=3824&&c<=.67?`${e(`A`)} = ${i.A} ≤ 3824 かつ ${e(`R`)} = ${c.toFixed(3)} ≤ 0.67`:c<=.25?`${e(`R`)} = ${c.toFixed(3)} ≤ 0.25`:`どの BG2 条件にも当てはまらない（${e(`A`)} = ${i.A}, ${e(`R`)} = ${c.toFixed(3)}）`,d=i.crc===`CRC16`?`${e(`g`)}<sub>CRC16</sub>(${e(`D`)}) = ${e(`D`)}<sup>16</sup> + ${e(`D`)}<sup>12</sup> + ${e(`D`)}<sup>5</sup> + 1`:`${e(`g`)}<sub>CRC24A</sub>(${e(`D`)}) = ${e(`D`)}<sup>24</sup> + ${e(`D`)}<sup>23</sup> + ${e(`D`)}<sup>18</sup> + ${e(`D`)}<sup>17</sup> + ${e(`D`)}<sup>14</sup> + ${e(`D`)}<sup>11</sup> + ${e(`D`)}<sup>10</sup> + ${e(`D`)}<sup>7</sup> + ${e(`D`)}<sup>6</sup> + ${e(`D`)}<sup>5</sup> + ${e(`D`)}<sup>4</sup> + ${e(`D`)}<sup>3</sup> + ${e(`D`)} + 1`,f=i.BG===1?8448:3840,p=i.BG===1?`BG1 は ${e(`K`)}<sub>b</sub> = 22`:`BG2: ${e(`B`)} = ${W(i.B)} → ${i.B>640?`> 640 → 10`:i.B>560?`> 560 → 9`:i.B>192?`> 192 → 8`:`≤ 192 → 6`}`,m=i.K_prime-i.L_CB,h=Math.min(i.C,6),g=Array.from({length:h},(t,n)=>`<div class="cb-r"><span class="v">${e(`c`)}${s(String(n))}</span>${He([[`k-info`,m],[`k-cbcrc`,i.L_CB],[`k-fill`,i.F]],i.K,`c_${n}`)}</div>`).join(``),_=r.d.subarray(0,i.N),v=Be(_,0,i.N,255),y=i.K-2*i.Z_c,b=y-v,x=i.N-y,S=i.E[0],C=[];{let e=i.k0,t=0,n=i.k0;for(;t<S&&C.length<8;)_[e]!==255&&t++,e++,(e===i.N_cb||t===S)&&(C.push([n,e]),n=0,e===i.N_cb&&(e=0))}let w=e=>`${(100*e/i.N_cb).toFixed(3)}%`,T=C.slice(0,4).map(([e,t],n)=>`<div class="cb-r"><span class="v lap">${n+1} 周目</span><div class="sbar buf"><span class="rd" style="left:${w(e)};width:${w(t-e)}"></span></div></div>`).join(``),E=[[0,17,33,56],[0,13,25,43]][i.BG-1][n.alloc.rv_id],D=i.BG===1?66:50,O=n.alloc.rv_id===0?`${e(`k`)}<sub>0</sub> = 0`:`${e(`k`)}<sub>0</sub> = ⌊ ${E}${e(`N`)}<sub>cb</sub> / (${D}${e(`Z`)}<sub>c</sub>) ⌋ · ${e(`Z`)}<sub>c</sub>`,k=n.alloc.rv_id===0?``:`<p class="eq-num">= ⌊ ${E} · ${W(i.N_cb)} / (${D} · ${i.Z_c}) ⌋ · ${i.Z_c} = ${W(i.k0)}</p>`,A=i.E.length<=8?i.E.join(`, `):`${i.E.slice(0,4).join(`, `)}, … , ${i.E.slice(-2).join(`, `)}`,j=[...new Set(i.E)];return`
  <article class="st" id="u1" aria-labelledby="u1-h">
    ${G(`u1`,`b`,`Transport block CRC attachment`,`6.2.1 → 5.1`,``,ze)}
    <div class="st-b">
      <div class="explain">
        <p>transport block ${e(`a`)}（${e(`A`)} = ${W(i.A)} ビット）の末尾に CRC parity ${e(`p`)} を付ける。${e(`A`)} &gt; 3824 のとき CRC24A、それ以外は CRC16。</p>
        <p class="eq">${e(`b`)} = [${e(`a`)}<sub>0</sub> … ${e(`a`)}<sub>A−1</sub>, ${e(`p`)}<sub>0</sub> … ${e(`p`)}<sub>L−1</sub>]</p>
        <p class="eq">${d}</p>
        <dl class="vals"><dt>${e(`A`)} ≤ 3824 ?</dt><dd>${i.A<=3824?`はい`:`いいえ`} → ${i.crc}</dd><dt>${e(`L`)}</dt><dd>${i.L_TB}</dd><dt>${e(`B`)} = ${e(`A`)} + ${e(`L`)}</dt><dd>${W(i.A)} + ${i.L_TB} = ${W(i.B)}</dd></dl>
      </div>
      <div class="viz">
        <div class="bits b212">${Ve(`a 先頭`,r.a,0)}${Ve(`b 先頭`,r.b,0)}${Ve(`b 末尾`,r.b,Math.max(0,i.B-32),i.L_TB)}</div>
        <div class="viz-foot"><span>末尾の下線のビットが parity ${e(`p`)}（${i.L_TB} ビット）</span></div>
      </div>
    </div>
  </article>

  ${Oe(`u2`,`–`,`LDPC base graph selection`,`6.2.2`,`${e(`A`)} ≤ 292、または ${e(`A`)} ≤ 3824 かつ ${e(`R`)} ≤ 0.67、または ${e(`R`)} ≤ 0.25 なら BG2、他は BG1。いま ${u} → <b>${l}</b>`,ze)}

  <article class="st" id="u3" aria-labelledby="u3-h">
    ${G(`u3`,`c<sub>r</sub>`,`Code block segmentation`,`6.2.3 → 5.2.2`,``,ze)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`b`)} を最大長 ${e(`K`)}<sub>cb</sub> = ${W(f)}（${l}）以下の code block に分ける。2 つ以上に分けるときは各 CB に CRC24B（${e(`L`)} = 24）を付ける。残りは filler で ${e(`K`)} まで埋める。</p>
        <p class="eq">${e(`B`)} ≤ ${e(`K`)}<sub>cb</sub> なら ${e(`L`)} = 0, ${e(`C`)} = 1。他は ${e(`L`)} = 24, ${e(`C`)} = ⌈${e(`B`)}/(${e(`K`)}<sub>cb</sub> − ${e(`L`)})⌉</p>
        <p class="eq">${e(`B`)}′ = ${e(`B`)} + ${e(`C`)}·${e(`L`)}, ${e(`K`)}′ = ${e(`B`)}′/${e(`C`)}</p>
        <p class="eq-num">= ${W(i.B)} + ${i.C}·${i.L_CB} = ${W(i.B_prime)}, ${e(`K`)}′ = ${W(i.B_prime)}/${i.C} = ${W(i.K_prime)}</p>
        <p class="eq">${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> ≥ ${e(`K`)}′ を満たす Table 5.3.2-1 の最小の ${e(`Z`)}<sub>c</sub>、${e(`K`)} = ${i.BG===1?22:10}${e(`Z`)}<sub>c</sub></p>
        <dl class="vals"><dt>${e(`C`)}</dt><dd>${i.C}</dd><dt>${e(`L`)}（CB CRC）</dt><dd>${i.L_CB}</dd><dt>${e(`B`)}′</dt><dd>${W(i.B_prime)}</dd><dt>${e(`K`)}′</dt><dd>${W(i.K_prime)}</dd><dt>${e(`K`)}<sub>b</sub></dt><dd>${i.K_b}（${p}）</dd><dt>${e(`Z`)}<sub>c</sub></dt><dd>${i.Z_c}（${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> = ${i.K_b*i.Z_c} ≥ ${i.K_prime}）</dd><dt>${e(`i`)}<sub>LS</sub></dt><dd>${i.i_LS}</dd><dt>${e(`K`)}</dt><dd>${W(i.K)}</dd><dt>filler ${e(`F`)} = ${e(`K`)} − ${e(`K`)}′</dt><dd>${i.F}</dd></dl>
      </div>
      <div class="viz">
        ${Ue}
        <div class="cbs">${g}</div>
        <p class="viz-cap">${i.C>h?`先頭 ${h} 個を表示（全 ${i.C} 個）。`:``}棒の長さは ${e(`K`)} = ${W(i.K)} に対する比率。filler は ${e(`c`)}<sub>r</sub> では &lt;NULL&gt;</p>
      </div>
    </div>
  </article>

  <article class="st" id="u4" aria-labelledby="u4-h">
    ${G(`u4`,`d<sub>r</sub>`,`LDPC encoding`,`6.2.4 → 5.3.2`,``,ze)}
    <div class="st-b">
      <div class="explain">
        <p>${l}・${e(`Z`)}<sub>c</sub> = ${i.Z_c} で code block ごとに符号化する。出力は ${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub> ビット。情報ビットの先頭 2${e(`Z`)}<sub>c</sub> は送らない（パンクチャ済み）ので、${e(`d`)} は ${e(`c`)} の 2${e(`Z`)}<sub>c</sub> 以降と parity を並べたものになる。</p>
        <p class="eq">${e(`d`)}<sub>k</sub> = ${e(`c`)}<sub>k+2${e(`Z`)}<sub>c</sub></sub>（0 ≤ ${e(`k`)} &lt; ${e(`K`)} − 2${e(`Z`)}<sub>c</sub>）、続けて parity ${e(`w`)}（${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) 個）</p>
        <dl class="vals"><dt>${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub></dt><dd>${W(i.N)}</dd><dt>送らない先頭</dt><dd>2${e(`Z`)}<sub>c</sub> = ${2*i.Z_c} ビット</dd><dt>${e(`d`)} の情報部</dt><dd>${e(`K`)} − 2${e(`Z`)}<sub>c</sub> = ${W(y)}（うち &lt;NULL&gt; ${v}）</dd><dt>parity</dt><dd>${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) = ${W(x)}</dd></dl>
      </div>
      <div class="viz">
        ${Ue}
        <div class="cbs"><div class="cb-r"><span class="v">${e(`d`)}<sub>0</sub></span>${He([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N,`d_0`)}</div></div>
        <p class="viz-cap">${e(`d`)}<sub>0</sub>（${e(`N`)} = ${W(i.N)}）の構成: 情報 ${W(b)} + &lt;NULL&gt; ${v} + parity ${W(x)}。filler は符号化で 0 として扱われ、${e(`d`)} には &lt;NULL&gt; で残る</p>
      </div>
    </div>
  </article>

  <article class="st" id="u5" aria-labelledby="u5-h">
    ${G(`u5`,`f<sub>r</sub>`,`Rate matching`,`6.2.5 → 5.4.2`,``,ze)}
    <div class="st-b">
      <div class="explain">
        <p>各 CB から ${e(`E`)}<sub>r</sub> ビットを取り出す。循環バッファ（長さ ${e(`N`)}<sub>cb</sub>）の ${e(`k`)}<sub>0</sub> から読み、&lt;NULL&gt; は飛ばす（bit selection）。その後 ${e(`E`)}<sub>r</sub>/${e(`Q`)}<sub>m</sub> 行 × ${e(`Q`)}<sub>m</sub> 列に行方向に書いて列方向に読む（bit interleaving）。</p>
        <p class="eq">${O}（rv<sub>id</sub> = ${n.alloc.rv_id}, ${l}, Table 5.4.2.1-2）</p>
        ${k}
        <p class="eq">${e(`E`)}<sub>r</sub> = ${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>⌊${e(`G`)}/(${e(`N`)}<sub>L</sub>${e(`Q`)}<sub>m</sub>${e(`C`)})⌋ （前の CB）、⌈…⌉ （後ろの CB）</p>
        <p class="eq">bit selection: ${e(`e`)}<sub>k</sub> = ${e(`d`)}<sub>(${e(`k`)}<sub>0</sub> + ${e(`j`)}) mod ${e(`N`)}<sub>cb</sub></sub>（&lt;NULL&gt; を飛ばす）</p>
        <p class="eq">bit interleaving: ${e(`f`)}<sub>${e(`i`)}+${e(`j`)}${e(`E`)}/${e(`Q`)}<sub>m</sub></sub> = ${e(`e`)}<sub>${e(`i`)}${e(`Q`)}<sub>m</sub>+${e(`j`)}</sub>（0 ≤ ${e(`i`)} &lt; ${e(`E`)}/${e(`Q`)}<sub>m</sub>, 0 ≤ ${e(`j`)} &lt; ${e(`Q`)}<sub>m</sub>）</p>
        <dl class="vals"><dt>${e(`N`)}<sub>cb</sub></dt><dd>${W(i.N_cb)}（${e(`N`)} = ${W(i.N)}、LBRM なし）</dd><dt>${e(`k`)}<sub>0</sub></dt><dd>${W(i.k0)}</dd><dt>${e(`Q`)}<sub>m</sub></dt><dd>${o}</dd><dt>${e(`G`)}</dt><dd>${W(a)}</dd><dt>${e(`E`)}<sub>r</sub>（${e(`r`)} = 0〜${i.C-1}）</dt><dd>${A}${j.length>1?`（${j.length} 種類）`:``}</dd></dl>
      </div>
      <div class="viz">
        <div class="legend"><span><i class="k-rd"></i>読み出し範囲（${e(`d`)}<sub>0</sub> から ${e(`E`)}<sub>0</sub> = ${W(S)} ビット）</span><span><i class="k0m"></i>${e(`k`)}<sub>0</sub></span></div>
        <div class="cbs">
          <div class="cb-r"><span class="v lap">${e(`d`)}<sub>0</sub></span>${He([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N_cb,`d_0 の循環バッファ`)}</div>
          ${T}
        </div>
        <div class="buf-ax"><span>0</span><span class="k0lab" style="left:${w(i.k0)}">${e(`k`)}<sub>0</sub> = ${W(i.k0)}</span><span>${e(`N`)}<sub>cb</sub> = ${W(i.N_cb)}</span></div>
        <p class="viz-cap">${C.length>1?`${e(`E`)}<sub>0</sub> が 1 周分を超えるので、${C.length} 周読む（同じビットを繰り返し送る）。`:`1 周に収まる。`}&lt;NULL&gt; は数えずに飛ばす。${e(`f`)} の先頭: ${Array.from(r.f.subarray(0,16)).join(``)}…</p>
      </div>
    </div>
  </article>

  ${Oe(`u6`,`g`,`Code block concatenation`,`6.2.6 → 5.5`,`${e(`G`)} = Σ ${e(`E`)}<sub>r</sub> = ${W(i.E.reduce((e,t)=>e+t,0))}（${e(`C`)} = ${i.C}）。${e(`f`)}<sub>0</sub> … ${e(`f`)}<sub>C−1</sub> をこの順に並べて ${e(`g`)}（= 次の ${e(`b`)}）`,ze)}
  `}var Ge=`38.214`,Ke=(e,t=4)=>e.toFixed(t),qe=e=>Te[j(e)]??j(e),Je=(e,t,n,r=[])=>`<div class="slot-strip" role="img" aria-label="slot 内の 14 symbol">${Array.from({length:14},(i,a)=>`<i class="${n.includes(a)?`ss-d`:r.includes(a)?`ss-t`:a>=e&&a<e+t?`ss-p`:`ss-n`}" title="l = ${a}">${a}</i>`).join(``)}</div>
  <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span>${r.length?`<span><i class="ss-t"></i>PT-RS あり</span>`:``}<span><i class="ss-n"></i>使わない</span></div>`;function Ye(t,n){let r=t.mcs,i=t.derived,a=i.transformPrecoding,o=e=>`<sub>${e}</sub>`,s=r.mappingType===`typeA`,c=a?`mcs-TableTransformPrecoder`:`mcs-Table`,l=a?n.pusch.mcs_TableTransformPrecoder:n.pusch.mcs_Table,u=r.table.includes(`6.1.4.1`)?`この表は ${e(`q`)} を使う。tp-pi2BPSK = ${n.pusch.tp_pi2BPSK?`有効 → q = 1（行 0, 1 は π/2-BPSK）`:`無効 → q = 0（行 0, 1 は QPSK）`}。実際の ${e(`q`)} = ${r.q}`:`${r.table} は ${e(`q`)} を使わない（${e(`q`)} = ${r.q}）`,d=e=>{let t=r.rows[e],n=e===r.I_MCS?` class="cur"`:t.R_x1024===null?` class="rsv"`:``;return t.R_x1024===null?`<tr${n}><td>${e}</td><td colspan="3">reserved</td></tr>`:`<tr${n}><td>${e}</td><td>${t.Q_m}（${qe(t.Q_m)}）</td><td>${String(t.R_x1024)}</td><td>${Ke(t.R_x1024/1024)}</td></tr>`},f=`<thead><tr><th>${e(`I`)}${o(`MCS`)}</th><th>${e(`Q`)}${o(`m`)}</th><th>${e(`R`)}×1024</th><th>${e(`R`)}</th></tr></thead>`,p=e=>`<table class="tbl mcs-tbl">${f}<tbody>${Array.from({length:16},(t,n)=>d(e+n)).join(``)}</tbody></table>`,m=r.L-1<=7?`${e(`L`)} − 1 = ${r.L-1} ≤ 7 なので 14(${e(`L`)} − 1) + ${e(`S`)} = 14·${r.L-1} + ${r.S}`:`${e(`L`)} − 1 = ${r.L-1} &gt; 7 なので 14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)}) = 14·${14-r.L+1} + ${13-r.S}`,h=s?`${e(`l`)}${o(`0`)} = dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}（slot の先頭から）, ${e(`l`)}${o(`d`)} = ${e(`S`)} + ${e(`L`)} = ${r.S+r.L}`:`${e(`l`)}${o(`0`)} = 0（PUSCH の先頭 symbol から）, ${e(`l`)}${o(`d`)} = ${e(`L`)} = ${r.L}`,g=n.pusch.frequencyHopping??null,_=i.frequencyHopping??null,v=i.hops??[],y=i.N_grid_size,b=n.alloc.L_RBs,x=`${e(`RB`)}${o(`start`)}`,S=`${e(`RB`)}${o(`offset`)}`,C=`${e(`N`)}${o(`BWP`)}<sup>size</sup>`,w=(n.pusch.frequencyHoppingOffsetLists??[]).join(`, `),T=``;if(!g)T=`<p class="note">frequency hopping（38.214 6.3.1）: frequencyHopping が未設定なのでなし（DCI 0_1 の Frequency hopping flag は 0 ビット）。</p>`;else if(!_||v.length===0)T=`<p class="note">frequency hopping（38.214 6.3.1）: frequencyHopping = ${g} だが DCI の Frequency hopping flag = 0 なので hop しない。</p>`;else{let t=`<p>frequency hopping（frequencyHopping = ${_}、DCI の Frequency hopping flag = 1）。${S} は frequencyHoppingOffsetLists = {${w}} のうち、Frequency domain resource assignment の上位 ${e(`N`)}${o(`UL,hop`)} = ${i.N_UL_hop} ビット（38.212 7.3.1.1.2）が指す ${i.RB_offset}。BWP は carrier 全体（${C} = ${y}）。</p>`;T=_===`intraSlot`?`${t}
        <p class="eq">${x}(${e(`i`)}) = ${x}（${e(`i`)} = 0）、(${x} + ${S}) mod ${C}（${e(`i`)} = 1）</p>
        <p class="eq-num">= ${v[0].RB_start}、(${n.alloc.RB_start} + ${i.RB_offset}) mod ${y} = ${v[1].RB_start}</p>
        <p class="eq">1st hop は ⌊${e(`L`)}/2⌋ = ${v[0].nSymbols} symbol（${e(`l`)} = ${v[0].lStart}〜）、2nd hop は ${e(`L`)} − ⌊${e(`L`)}/2⌋ = ${v[1].nSymbols} symbol（${e(`l`)} = ${v[1].lStart}〜）</p>
        <p>DM-RS 位置は 38.211 Table 6.4.1.1.3-6（single-symbol DM-RS だけ）で引く。${e(`l`)} は各 hop の先頭から数え、${e(`l`)}${o(`d`)} は hop の長さ（${v[0].nSymbols}, ${v[1].nSymbols}）。dmrs-AdditionalPosition が pos0 以外なら各 hop で pos1 とみなす（いまは ${n.pusch.dmrs_AdditionalPosition===0?`pos0`:`pos1 とみなす`}）。</p>`:`${t}
        <p class="eq">${x}(${e(`n`)}${o(`s`)}<sup>μ</sup>) = ${x}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 0）、(${x} + ${S}) mod ${C}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 1）</p>
        <p class="eq-num">${e(`n`)}${o(`s`)}<sup>μ</sup> = ${n.slot.n_sf}（${n.slot.n_sf%2==1?`奇数`:`偶数`}）→ ${x} = ${v[0].RB_start}</p>
        <p class="note">inter-slot は slot ごとに RB を変える（pusch-DMRS-Bundling なし）。このシミュレータは 1 slot だけ作るので、slot 番号の偶奇で決まる 1 つの hop になる。DM-RS 位置は hopping なしと同じ表。</p>`}let E=_&&v.length?`<div class="hop-map" role="img" aria-label="symbol ごとの割当 RB">${Array.from({length:14},(e,t)=>{let n=v.find(e=>t>=e.lStart&&t<e.lStart+e.nSymbols),r=v.length>1&&t===v[1].lStart?` class="hop-start"`:``;if(!n)return`<div${r} title="l = ${t}"></div>`;let a=100*(y-n.RB_start-b)/y,o=100*b/y;return`<div${r} title="l = ${t}: RB ${n.RB_start}〜${n.RB_start+b-1}"><i${i.dmrsSymbols.includes(t)?` class="ss-d"`:``} style="top:${a}%;height:${Math.max(o,1)}%"></i></div>`}).join(``)}</div>
      <p class="viz-cap">symbol ${e(`l`)} = 0〜13（横）ごとの割当 RB（縦。下が RB 0、上が RB ${y-1}）。${v.map((e,t)=>`${v.length>1?`${t===0?`1st`:`2nd`} hop: `:``}RB ${e.RB_start}〜${e.RB_start+b-1}`).join(`、`)}</p>`:``,D=_===`intraSlot`?`${e(`l`)}${o(`0`)} = ${s?`dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}`:`0`}（各 hop の先頭から）, ${e(`l`)}${o(`d`)} = ${v[0].nSymbols}（1st hop）, ${v[1].nSymbols}（2nd hop）`:h,O=r.R_x1024/1024,k=e=>String(2**e),A=r.N_info,j=r.step===3,M=O<=.25?`${e(`R`)} = ${Ke(O)} ≤ 1/4 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/3816⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:r.N_info_prime>8424?`${e(`R`)} = ${Ke(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${W(r.N_info_prime)} &gt; 8424 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/8424⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:`${e(`R`)} = ${Ke(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${W(r.N_info_prime)} ≤ 8424 なので ${e(`C`)} = 1、${e(`TBS`)} = 8·⌈(${e(`N`)}′<sub>info</sub> + 24)/8⌉ − 24`,N=j?`<p class="eq">ステップ 3（${e(`N`)}<sub>info</sub> ≤ 3824）: ${e(`n`)} = max(3, ⌊log<sub>2</sub> ${e(`N`)}<sub>info</sub>⌋ − 6)、${e(`N`)}′<sub>info</sub> = max(24, 2<sup>${e(`n`)}</sup>·⌊${e(`N`)}<sub>info</sub>/2<sup>${e(`n`)}</sup>⌋)</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(24, ${k(r.n)}·⌊${Ke(A,2)}/${k(r.n)}⌋) = ${W(r.N_info_prime)}</p>
       <p class="eq">${e(`TBS`)} = Table 5.1.3.2-1 で ${e(`N`)}′<sub>info</sub> 以上の最小の値</p>`:`<p class="eq">ステップ 4（${e(`N`)}<sub>info</sub> &gt; 3824）: ${e(`n`)} = ⌊log<sub>2</sub>(${e(`N`)}<sub>info</sub> − 24)⌋ − 5、${e(`N`)}′<sub>info</sub> = max(3840, 2<sup>${e(`n`)}</sup>·round((${e(`N`)}<sub>info</sub> − 24)/2<sup>${e(`n`)}</sup>))</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(3840, ${k(r.n)}·round(${Ke(A-24,2)}/${k(r.n)})) = ${W(r.N_info_prime)}</p>
       <p class="eq">${M}</p>`;return`
  <article class="st" id="m1" aria-labelledby="m1-h">
    ${G(`m1`,`${e(`Q`)}<sub>m</sub>, ${e(`R`)}`,`MCS table から Q<sub>m</sub> と R`,`6.1.4.1 → 5.1.3.1`,``,Ge)}
    <div class="st-b">
      <div class="explain">
        <p>MCS index ${e(`I`)}<sub>MCS</sub> から、表を引いて modulation order ${e(`Q`)}<sub>m</sub> と目標 code rate ${e(`R`)} を決める。どの表を使うかは transform precoding の有無とhigher layer parameter で決まる。</p>
        <dl class="vals"><dt>Transform precoding</dt><dd>${a?`有効`:`無効`} → ${c}</dd><dt>${c}</dt><dd>${l??`未設定`}</dd><dt>使う表</dt><dd><b>${r.table}</b></dd><dt>${e(`q`)}</dt><dd>${r.q}</dd><dt>${e(`I`)}<sub>MCS</sub></dt><dd>${r.I_MCS}</dd></dl>
        <p class="eq">${e(`Q`)}<sub>m</sub> = ${r.Q_m}（${qe(r.Q_m)}）、${e(`R`)} = ${String(r.R_x1024)}/1024 = ${Ke(O)}</p>
        <p class="note">${u}。行 28〜31 は再送用（reserved）で、この GUI では選べない。</p>
      </div>
      <div class="viz"><div class="mcs-wrap">${p(0)}${p(16)}</div>
        <p class="viz-cap">${r.table}（反転した行が現在の ${e(`I`)}<sub>MCS</sub>。灰色は reserved）</p></div>
    </div>
  </article>

  <article class="st" id="m2" aria-labelledby="m2-h">
    ${G(`m2`,`${e(`S`)}, ${e(`L`)}`,_?`Time domain resource allocation と frequency hopping`:`Time domain resource allocation`,_?`6.1.2.1, 6.3.1 / 38.211 6.4.1.1.3`:`6.1.2.1 / 38.211 6.4.1.1.3`,``,Ge)}
    <div class="st-b">
      <div class="explain">
        <p>slot 内の PUSCH の開始 symbol ${e(`S`)} と長さ ${e(`L`)}。mapping type ${s?`A`:`B`} で取れる範囲は Table 6.1.2.1-1（通常 CP）で決まる。DMRS 位置の表（38.211 ${_===`intraSlot`?`Table 6.4.1.1.3-6`:`Table 6.4.1.1.3-3, -4`}）は ${e(`l`)}<sub>0</sub> と ${e(`l`)}<sub>d</sub> で引く。</p>
        <dl class="vals"><dt>mapping type</dt><dd>type ${s?`A`:`B`}</dd><dt>${e(`S`)} / ${e(`L`)}</dt><dd>${r.S} / ${r.L}</dd><dt>範囲（Table 6.1.2.1-1）</dt><dd>${s?`${e(`S`)} = 0、${e(`L`)} = 4〜14`:`${e(`S`)} = 0〜13、${e(`L`)} = 1〜14、${e(`S`)} + ${e(`L`)} ≤ 14`}</dd><dt>${e(`N`)}<sub>symb</sub><sup>sh</sup></dt><dd>${r.N_symb_sh}（= ${e(`L`)}）</dd></dl>
        <p class="eq">SLIV = 14(${e(`L`)} − 1) + ${e(`S`)}（${e(`L`)} − 1 ≤ 7 のとき）、14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)})（それ以外）</p>
        <p class="eq-num">${m} = <b>${r.SLIV}</b></p>
        <p class="eq">${D}</p>
        ${T}
      </div>
      <div class="viz">${Je(r.S,r.L,i.dmrsSymbols)}
        <p class="viz-cap">DMRS symbol ${e(`l`)} = ${i.dmrsSymbols.join(`, `)}（slot の先頭からの番号）。PUSCH の ${e(`S`)}〜${e(`S`)} + ${e(`L`)} − 1 = ${r.S}〜${r.S+r.L-1}</p>
        ${E}</div>
    </div>
  </article>

  <article class="st" id="m3" aria-labelledby="m3-h">
    ${G(`m3`,`TBS`,`Transport block size`,`6.1.4.2 → 5.1.3.2`,``,Ge)}
    <div class="st-b">
      <div class="explain">
        <p>割り当てた RE 数から、PUSCH に載せられる情報ビット数 ${e(`N`)}<sub>info</sub> を求め、量子化して TBS を決める。</p>
        <p class="eq">${e(`N`)}′<sub>RE</sub> = 12·${e(`N`)}<sub>symb</sub><sup>sh</sup> − ${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> − ${e(`N`)}<sub>oh</sub><sup>PRB</sup></p>
        <p class="eq-num">= 12·${r.N_symb_sh} − ${r.N_DMRS_PRB} − ${r.N_oh_PRB} = ${r.N_RE_prime}</p>
        <p class="eq">${e(`N`)}<sub>RE</sub> = min(156, ${e(`N`)}′<sub>RE</sub>)·${e(`n`)}<sub>PRB</sub></p>
        <p class="eq-num">= min(156, ${r.N_RE_prime})·${r.n_PRB} = ${W(r.N_RE)}</p>
        <p class="eq">${e(`N`)}<sub>info</sub> = ${e(`N`)}<sub>RE</sub>·${e(`R`)}·${e(`Q`)}<sub>m</sub>·υ</p>
        <p class="eq-num">= ${W(r.N_RE)}·${Ke(O)}·${r.Q_m}·${r.v} = ${Ke(A,2)}</p>
        ${N}
        <p class="eq-num"><b>${e(`TBS`)} = ${e(`A`)} = ${W(r.TBS)}</b>${r.step===4&&r.C>1?`（${e(`C`)} = ${r.C}）`:``}</p>
        <p class="note">この ${e(`A`)} が 38.212 6.2.1 の TB 長として次のステップ（UL-SCH 符号化）に渡る。${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> は PUSCH の期間内で DM-RS に使う RE 数（1 PRB あたり。データを置かない CDM group の分を含む。1 group は 1 symbol あたり type 1 で 6 RE、type 2 で 4 RE なので ${t.mimo.dmrsType2?4:6} × ${t.mimo.nCdmGroupsWithoutData} group × DM-RS symbol 数 ${t.derived.dmrsSymbols.length}${t.mimo.dmrsDuration===2?`（double-symbol は 2 symbol ずつ数える）`:``}）、${e(`N`)}<sub>oh</sub><sup>PRB</sup> は xOverhead。</p>
      </div>
      <div class="viz">
        <dl class="vals big"><dt>${e(`N`)}′<sub>RE</sub></dt><dd>${r.N_RE_prime}</dd><dt>${e(`N`)}<sub>RE</sub></dt><dd>${W(r.N_RE)}</dd><dt>${e(`N`)}<sub>info</sub></dt><dd>${Ke(A,2)}</dd><dt>${e(`N`)}′<sub>info</sub></dt><dd>${W(r.N_info_prime)}</dd><dt>TBS</dt><dd><b>${W(r.TBS)}</b> ビット</dd></dl>
        <p class="viz-cap">ステップ ${r.step} を使用（${e(`N`)}<sub>info</sub> ${j?`≤`:`&gt;`} 3824）</p>
      </div>
    </div>
  </article>
`}function Xe(t){let n=t.mimo.nLayers;if(n===1)return Oe(`s10`,`x`,`Layer mapping`,`6.3.1.3`,`1 layer なのでそのまま（${e(`x`)}<sup>(0)</sup>(${e(`i`)}) = ${e(`d`)}(${e(`i`)})）`);let r=t.d.length/2,i=t.x[0].length/2,a=Array.from({length:4},(t,r)=>`<tr><td>${r}</td>${Array.from({length:n},(t,i)=>`<td><span class="lay l${i}">${e(`d`)}(${n*r+i})</span></td>`).join(``)}</tr>`).join(``);return`
  <article class="st" id="s10" aria-labelledby="s10-h">
    ${G(`s10`,`x`,`Layer mapping`,`6.3.1.3 → Table 7.3.1.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p>1 つの codeword の変調 symbol ${e(`d`)} を、${e(`υ`)} = ${n} 本の layer に 1 個ずつ順番に配る。各 layer の symbol 数は 1/${n} になる。</p>
        <p class="eq">${e(`x`)}<sup>(${e(`j`)})</sup>(${e(`i`)}) = ${e(`d`)}(${e(`υ`)}${e(`i`)} + ${e(`j`)})、${e(`j`)} = 0, …, ${e(`υ`)} − 1</p>
        <p class="eq">${e(`M`)}<sub>symb</sub><sup>layer</sup> = ${e(`M`)}<sub>symb</sub><sup>(0)</sup> / ${e(`υ`)} = ${W(r)} / ${n} = ${W(i)}</p>
        <table class="tbl"><thead><tr><th>${e(`i`)}</th>${Array.from({length:n},(t,n)=>`<th>${e(`x`)}<sup>(${n})</sup>(${e(`i`)})</th>`).join(``)}</tr></thead><tbody>${a}</tbody></table>
        <p class="note">${e(`υ`)} は DCI 0_1 の Precoding information and number of layers（38.212 Table 7.3.1.1.2-2〜-5）が指す値。TBS の ${e(`N`)}<sub>info</sub> にも ${e(`υ`)} が掛かる（38.214 6.1.4.2）。</p>
      </div>
      <div class="viz"><div class="layers n${n}">${Array.from({length:n},(t,n)=>`<figure><figcaption>${e(`x`)}<sup>(${n})</sup></figcaption><div class="chart sq" id="c-x${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">どの layer も同じ変調の点。layer ごとに ${e(`d`)} の別の部分が入る</p></div>
    </div>
  </article>`}function Ze(t,n){let r=t.mimo;if(r.nPorts===1&&r.nLayers===1)return Oe(`s12`,`z`,`Precoding`,`6.3.1.5`,r.txConfig===null?`txConfig が未設定なので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`:`1 antenna port・1 layer なので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`);let i=r.txConfig===`nonCodebook`?`nonCodebook なので ${e(`W`)} は単位行列（各 layer を SRI が選んだ SRS リソースの port でそのまま送る。38.214 6.1.1.2）`:`codebook: Table 6.3.1.5-${r.codebookTable}（${r.nPorts} port・${r.nLayers} layer${t.derived.transformPrecoding?`・transform precoding 有効`:``}）の TPMI ${r.TPMI}`,a=Array.from({length:r.nLayers},(t,n)=>`${e(`y`)}<sup>(${n})</sup>`).join(`, `),o=Array.from({length:r.nPorts},(t,n)=>`${e(`z`)}<sup>(${Pe(n)})</sup>`).join(`, `);return`
  <article class="st" id="s12" aria-labelledby="s12-h">
    ${G(`s12`,`z`,`Precoding`,`6.3.1.5`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`υ`)} = ${r.nLayers} layer の ${a} に行列 ${e(`W`)}（${r.nPorts} 行 × ${r.nLayers} 列）を掛けて、${r.nPorts} 本の antenna port の信号にする。${i}。</p>
        <p class="eq">[${o}]<sup>T</sup> = ${e(`W`)} [${a}]<sup>T</sup></p>
        <div class="mat-wrap"><span class="eq">${e(`W`)} =</span>${Me(r.W,r.nPorts,r.nLayers)}</div>
        <dl class="vals"><dt>antenna port 数 ρ</dt><dd>${r.nPorts}（${Array.from({length:r.nPorts},(e,t)=>Pe(t)).join(`, `)}）</dd>
          <dt>txConfig</dt><dd>${r.txConfig??`未設定`}</dd>
          ${r.txConfig===`codebook`?`<dt>TPMI</dt><dd>${r.TPMI}（${Ne[r.coherence]}）</dd><dt>codebookSubset</dt><dd>${n.pusch.codebookSubset??`未設定`}</dd>`:``}
          ${t.z.map((t,n)=>`<dt>${e(`z`)}<sup>(${Pe(n)})</sup> の平均電力</dt><dd>${Fe(t).toFixed(3)}</dd>`).join(``)}</dl>
        <p class="note">コヒーレンス: 各 layer が 1 本の port だけを使う行列が non-coherent、すべての port を使う行列が full coherent、その間（port の組 {1000, 1002} / {1001, 1003}）が partial coherent。codebookSubset でどこまで使えるかが決まる（38.212 Table 7.3.1.1.2-2〜-5）。port の電力が 1/ρ のものは、全 port 合計で 1 になる。</p>
      </div>
      <div class="viz"><div class="layers n${r.nPorts}">${Array.from({length:r.nPorts},(t,n)=>`<figure><figcaption>${e(`z`)}<sup>(${Pe(n)})</sup></figcaption><div class="chart sq" id="c-z${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">port ごとの precoding 後の点（0 の行はその port から何も送らない）</p></div>
    </div>
  </article>`}function Qe(t){let n=t.mimo,r=t.derived,i=n.dmrsType2,a=n.dmrsDuration===2,o=e=>e.map(e=>e>0?`+1`:`−1`).join(`, `),s=n.dmrsPorts.map((e,t)=>`<tr><td>${t}</td><td>${e.port}</td><td>${e.lambda}</td><td>${e.Delta}</td><td>${o(e.w_f)}</td>${a?`<td>${o(e.w_t)}</td>`:``}</tr>`).join(``),c=n.nCdmGroupsWithoutData===1?`0 dB`:n.nCdmGroupsWithoutData===2?`−3 dB`:`−4.77 dB`,l=i?`6${e(`n`)} + ${e(`k`)}′ + Δ（configuration type 2）`:`4${e(`n`)} + 2${e(`k`)}′ + Δ（configuration type 1）`,u=i?`${e(`k`)} mod 6 ∈ {2λ, 2λ + 1}`:`${e(`k`)} mod 2 = λ`,d=[`{0}`,`{0, 1}`,`{0, 1, 2}`][n.nCdmGroupsWithoutData-1]??``,f=i?3:2;return`
    <p>DCI の Antenna ports = ${n.antennaPorts}（38.212 ${n.antennaPortsTable}）→ DM-RS port ${n.dmrsPorts.map(e=>e.port).join(`, `)}、データを置かない CDM group ${n.nCdmGroupsWithoutData} 個（λ ∈ ${d}）、${a?`double-symbol（front-load 2 symbol）`:`single-symbol`}。</p>
    <table class="tbl"><thead><tr><th>layer ${e(`j`)}</th><th>${e(`p̃`)}</th><th>CDM group λ</th><th>Δ</th><th>${e(`w`)}<sub>f</sub>(0), ${e(`w`)}<sub>f</sub>(1)</th>${a?`<th>${e(`w`)}<sub>t</sub>(0), ${e(`w`)}<sub>t</sub>(1)</th>`:``}</tr></thead><tbody>${s}</tbody></table>
    <p class="eq">${e(`ã`)}<sub>${e(`k`)},${e(`l`)}</sub><sup>(${e(`p̃`)}<sub>${e(`j`)}</sub>)</sup> = ${e(`w`)}<sub>f</sub>(${e(`k`)}′) ${e(`w`)}<sub>t</sub>(${e(`l`)}′) ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′)、${e(`k`)} = ${l}、${e(`k`)}′ = 0, 1、${e(`l`)} = ${e(`l̄`)} + ${e(`l`)}′</p>
    <p class="eq">[${e(`a`)}<sup>(${e(`p`)}<sub>0</sub>)</sup> …]<sup>T</sup> = ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> ${e(`W`)} [${e(`ã`)}<sup>(${e(`p̃`)}<sub>0</sub>)</sup> …]<sup>T</sup>、${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = 10<sup>−β<sub>DMRS</sub>/20</sup></p>
    <p class="eq-num">CDM group ${n.nCdmGroupsWithoutData} 個 → β<sub>DMRS</sub> = ${c}（38.214 Table 6.2.2-1）→ ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = ${r.beta_DMRS.toFixed(4)}</p>
    <p class="note">CDM group λ は ${u} の subcarrier（Δ = ${i?`2λ`:`λ`}）。同じ CDM group の port は ${e(`w`)}<sub>f</sub>（隣り合う 2 RE で [+1, +1] と [+1, −1]）${a?`と ${e(`w`)}<sub>t</sub>（double-symbol の 2 symbol で [+1, +1] と [+1, −1]）`:``}で分ける。dmrs-Uplink-r16 が無いので系列 ${e(`r`)} はどの port も同じ（λ̄ = 0）${a?`。double-symbol の 2 symbol 目の系列は、その symbol の番号 l で作った c<sub>init</sub> を使う`:``}。${n.nCdmGroupsWithoutData<f?`λ ≥ ${n.nCdmGroupsWithoutData} の subcarrier は DM-RS symbol でもデータに使う。`:`CDM group ${f} 個とも空けるので、DM-RS symbol にデータは置かない。`}</p>`}function $e(t,n){let r=t.ptrs,i=r.transformPrecoding,a=n.pusch.ptrs,o=`38.214 6.2.3 → 38.211 6.4.1.2`;if(!r.configured)return Oe(`ptrs`,`–`,`PT-RS`,o,`phaseTrackingRS が未設定なので送らない（左の「PT-RS」で設定できる）`);if(!r.present)return Oe(`ptrs`,`–`,`PT-RS`,o,`送らない: ${r.reason}`);let s=n.alloc.L_RBs,c=n.slot.n_RNTI,l=e=>`<sub>${e}</sub>`,u=t.derived.hops??[],d=t.derived.frequencyHopping===`intraSlot`&&u.length===2?u.map(e=>t.derived.dmrsSymbols.find(t=>t>=e.lStart&&t<e.lStart+e.nSymbols)):null,f=`<p class="eq">symbol（PUSCH の先頭を 0 とする）: ${e(`i`)} = 0, ${e(`l`)}${l(`ref`)} = 0 から始め、区間 max(${e(`l`)}${l(`ref`)} + (${e(`i`)} − 1)${e(`L`)}${l(`PT-RS`)} + 1, ${e(`l`)}${l(`ref`)}) … ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} に DM-RS があれば ${e(`l`)}${l(`ref`)} をその DM-RS にして ${e(`i`)} = 1 からやり直し、無ければ ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} を PT-RS の symbol にする</p>
        <p class="eq-num">${e(`L`)}${l(`PT-RS`)} = ${r.L} → ${e(`l`)} = ${r.symbols.join(`, `)}（slot の先頭から）</p>`,p,m,h;if(i){let n=a?.sampleDensity??[];p=`
        <p>DFT-s-OFDM では PT-RS を DFT の前（${e(`x̃`)}）にサンプルのかたまり（group）として入れる。帯域で group 数とサンプル数が決まる（Table 6.2.3.2-1）。</p>
        <dl class="vals"><dt>sampleDensity</dt><dd>${e(`N`)}${l(`RB0`)}〜${e(`N`)}${l(`RB4`)} = ${n.join(`, `)}</dd>
          <dt>${e(`N`)}${l(`RB`)} = ${s}</dt><dd>→ ${e(`N`)}${l(`group`)}<sup>PT-RS</sup> = ${r.N_group}、${e(`N`)}${l(`samp`)}<sup>group</sup> = ${r.N_samp}</dd>
          <dt>${e(`L`)}${l(`PT-RS`)}</dt><dd>${a?.timeDensityTransformPrecoding===`d2`?`d2 → 2`:`省略（d1）→ 1`}</dd>
          <dt>${e(`β`)}′</dt><dd>${r.beta.toFixed(4)}（Table 6.2.3.2-2: ${qe(t.derived.Q_m)} の外側の点 / π/2-BPSK の点）</dd></dl>`,m=`
        <p class="eq">${e(`r`)}${l(e(`m`))}(${e(`m`)}′) = ${e(`w`)}(${e(`k`)}′) ${e(`e`)}<sup>${e(`j`)}π/2 (${e(`m`)} mod 2)</sup>/√2 [(1 − 2${e(`c`)}(${e(`m`)}′)) + ${e(`j`)}(1 − 2${e(`c`)}(${e(`m`)}′))]、${e(`m`)}′ = ${e(`N`)}${l(`samp`)}${e(`s`)}′ + ${e(`k`)}′</p>
        <p class="eq">${e(`c`)}${l(`init`)} = (2<sup>17</sup>(14${e(`n`)}${l(`s,f`)} + ${e(`l`)} + 1)(2${e(`N`)}${l(`ID`)} + 1) + 2${e(`N`)}${l(`ID`)}) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}${l(`ID`)} = nPUSCH-Identity = ${r.N_ID}、${e(`l`)} = ${r.symbols[0]}（PT-RS を含む最初の symbol）→ ${e(`c`)}${l(`init`)} = ${W(r.c_init)}<br>${e(`w`)} の行 = ${e(`n`)}${l(`RNTI`)} mod ${r.N_samp} = ${c%r.N_samp}（Table 6.4.1.2.1.2-1）<br>${e(`m`)} = ${r.m.slice(0,12).join(`, `)}${r.m.length>12?`, …`:``}（Table 6.4.1.2.2.2-1、${e(`M`)}${l(`sc`)} = ${t.derived.M_sc}）</p>
        ${f}
        <p class="eq">PT-RS のある symbol では ${e(`x̃`)}${l(e(`l`))}(${e(`m`)}) = ${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)、残りの ${e(`M`)}${l(`sc`)} − ${r.N_samp*r.N_group} 個にデータ（38.211 6.3.1.4）</p>`,h=nt(t.derived.M_sc,r.m,`DFT 前の位置 m`)}else{let i=a?.timeDensity,o=a?.frequencyDensity,u=r.I_MCS,g=i?`ptrs-MCS = ${i.join(`, `)}, ${r.ptrsMcs4}（ptrs-MCS4）、${e(`I`)}${l(`MCS`)} = ${u} → ${r.L}`:`timeDensity が省略 → 1`,_=o?`${e(`N`)}${l(`RB0`)}, ${e(`N`)}${l(`RB1`)} = ${o.join(`, `)}、${e(`N`)}${l(`RB`)} = ${s} → ${r.K}`:`frequencyDensity が省略 → 2`,v=n.pusch.txConfig===`nonCodebook`,y=r.maxNrofPorts===2,b=e=>t.mimo.dmrsPorts[e]?.port??`?`,x=t=>t.length?t.map(t=>`layer ${t}（${e(`p̃`)} = ${b(t)}）`).join(`, `):`なし`,S=e=>r.ports.find(t=>t.port===e)?.sharingLayers??[],C=y?`<dt>PT-RS port（maxNrofPorts = n2）</dt><dd>${v?`SRI が指す SRS リソースの ptrs-PortIndex で分ける。`:`PUSCH antenna port 1000, 1002 に乗る layer が port 0、1001, 1003 に乗る layer が port 1 を共有する（TPMI ${n.alloc.TPMI??0}）。`}
          port 0: ${x(S(0))}／port 1: ${x(S(1))} → 実際に送るのは ${r.ports.length} port（${e(`Q`)}${l(`p`)}）</dd>`:``,w=y?`PTRS-DMRS association = ${r.association>>1&1}${r.association&1}（Table 7.3.1.1.2-26: MSB が port 0、LSB が port 1 を共有する DM-RS port の何番目か）`:`PTRS-DMRS association = ${r.association}（Table 7.3.1.1.2-25）`,T=r.ports.map(t=>`PT-RS port ${t.port}: ${y?`${t.associationValue+1} 番目 → `:``}layer ${t.layer} の DM-RS port ${e(`p̃`)} = ${t.dmrsPort} → ${e(`k`)}${l(`ref`)}<sup>RE</sup> = ${t.k_ref_RE}、${e(`k`)} = ${t.subcarriers.slice(0,5).join(`, `)}${t.subcarriers.length>5?`, …`:``}（${t.subcarriers.length} 個 / symbol）`).join(`<br>`),E=r.ports.map(e=>e.layer).join(` と `),D=s%r.K===0?`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = 0 なので ${e(`n`)}${l(`RNTI`)} mod ${e(`K`)} = ${c} mod ${r.K}`:`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = ${s%r.K} ≠ 0 なので ${e(`n`)}${l(`RNTI`)} mod ${s%r.K}`;p=`
        <p>CP-OFDM では、MCS が高いほど時間方向に密に（Table 6.2.3.1-1）、帯域が広いほど周波数方向に疎に（Table 6.2.3.1-2）置く。</p>
        <dl class="vals"><dt>時間密度 ${e(`L`)}${l(`PT-RS`)}</dt><dd>${g}</dd><dt>周波数密度 ${e(`K`)}${l(`PT-RS`)}</dt><dd>${_}</dd>
          ${C}
          <dt>電力</dt><dd>ptrs-Power = ${v?`00（nonCodebook は 00 とみなす）`:a?.ptrs_Power??`p00`}、${e(`υ`)} = ${t.mimo.nLayers}、${v?`non-codebook`:Ne[t.mimo.coherence]}、${e(`Q`)}${l(`p`)} = ${r.ports.length} → α = ${r.alpha_dB} dB（Table 6.2.3.1-3）→ ${e(`β`)}${l(`PTRS`)} = 10<sup>α/20</sup> = ${r.beta.toFixed(4)}</dd></dl>`,m=`
        <p class="eq">${e(`k`)} = ${e(`k`)}${l(`ref`)}<sup>RE</sup> + (${e(`i`)}${e(`K`)}${l(`PT-RS`)} + ${e(`k`)}${l(`ref`)}<sup>RB</sup>)·12（割当の先頭 subcarrier を 0 とする）</p>
        <p class="eq-num">${w}、offset${[`00`,`01`,`10`,`11`][r.resourceElementOffset]}（${e(`k`)}${l(`ref`)}<sup>RE</sup> は Table 6.4.1.2.2.1-1）<br>${D} = ${r.k_ref_RB}<br>${T}</p>
        ${f}
        <p class="eq">系列: ${d?`hop ごとの最初の DM-RS symbol（1st hop: ${e(`l`)} = ${d[0]}、2nd hop: ${e(`l`)} = ${d[1]}。38.211 6.4.1.2.1.1）`:`最初の DM-RS symbol ${e(`l`)} = ${r.dmrsSymbol}`} の DM-RS 系列 ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′) を、PT-RS の subcarrier ${e(`k`)} = ${t.mimo.dmrsType2?6:4}${e(`n`)} + ${t.mimo.dmrsType2?``:`2`}${e(`k`)}′ + Δ（Δ はその port の DM-RS port の値）で取る（${e(`w`)}<sub>f</sub> は掛けない）。${r.ports.length>1?`port 0 の ${e(`k`)} は layer ${r.ports[0].layer}（${e(`j`)}′）、port 1 の ${e(`k`)} は layer ${r.ports[1].layer}（${e(`j`)}″）にだけ入れ`:`layer ${E} にだけ入れ`}て ${e(`β`)}${l(`PTRS`)} ${e(`W`)} を掛ける</p>`,h=nt(s*12,r.subcarriers,`subcarrier（割当内）`)}return`
  <article class="st" id="ptrs" aria-labelledby="ptrs-h">
    ${G(`ptrs`,`PT-RS`,`PT-RS（Phase-tracking reference signal）`,i?`6.4.1.2.1.2, 6.4.1.2.2.2`:`6.4.1.2.1.1, 6.4.1.2.2.1`)}
    <div class="st-b">
      <div class="explain">
        <p>位相雑音（局部発振器のゆらぎ）で symbol ごとに回る位相を受信側が追うための reference signal。DM-RS だけでは時間方向に足りない分を、データの間に疎に置く。</p>
        <h4 class="sub">38.214 6.2.3: 送るか・どの密度か</h4>
        ${p}
        <h4 class="sub">38.211 6.4.1.2: どこに・何を置くか</h4>
        ${m}
      </div>
      <div class="viz">
        ${Je(n.alloc.S,n.alloc.L,t.derived.dmrsSymbols,r.symbols)}
        ${h}
        <div class="chart sq" id="c-pt"></div>
        <p class="viz-cap">${i?`${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)（1 symbol 分 ${r.m.length} 点）。π/2 ずつ回る点と ${e(`w`)} の符号`:`${e(`r`)}(${e(`m`)})（1 symbol 分 ${r.subcarriers.length} 点、${e(`β`)} を掛ける前）`}</p>
      </div>
    </div>
  </article>`}function et(t,n){let r=n.ofdm?.carrierMu0;return t.mu0===null||!r||r.subcarrierSpacing===null?`<p class="eq-num">μ<sub>0</sub> = μ = ${t.mu}（scs-SpecificCarrierList に大きい SCS の carrier が無い）なので ${e(`k`)}<sub>0</sub> = 0。${e(`N`)}<sub>grid</sub><sup>start</sup> = ${t.N_grid_start} でも baseband の中心は grid の中心のまま</p>`:`<p class="eq-num">= (${t.N_grid_start} + ${t.N_grid_size}/2)·12 − (${r.offsetToCarrier} + ${r.carrierBandwidth}/2)·12·2<sup>${t.mu0-t.mu}</sup> = ${t.k0}</p>
    <p>μ<sub>0</sub> = ${t.mu0}（${r.subcarrierSpacing} kHz）の carrier の中心が baseband の 0 Hz になる。PUSCH の grid は ${e(`k`)}<sub>0</sub> = ${t.k0} subcarrier（${(t.k0*15*2**t.mu/1e3).toFixed(3)} MHz）ずれた位置に乗る。</p>`}function tt(t,n){if(t.f0_kHz===null||!t.upconversionPhase)return`<p class="note">upconversion（5.4）の周波数 ${e(`f`)}<sub>0</sub> が未設定なので位相補償はかけない（${e(`f`)}<sub>0</sub> = 0 と同じ）。設定パネルの「OFDM の ${e(`k`)}<sub>0</sub> と upconversion」で入れられる。</p>`;let r=e=>(e*180/Math.PI).toFixed(1),i=t.upconversionPhase,a=(t,n)=>`<tr><th>${e(`l`)}</th>${i.slice(t,n).map((e,n)=>`<td>${t+n}</td>`).join(``)}</tr><tr><th>φ<sub>${e(`l`)}</sub> [°]</th>${i.slice(t,n).map(e=>`<td>${r(e)}</td>`).join(``)}</tr>`;return`<p>5.4 の upconversion は ${e(`e`)}<sup>${e(`j`)}2π${e(`f`)}<sub>0</sub>(${e(`t`)} − ${e(`t`)}<sub>start,${e(`l`)}</sub> − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)</sup> を掛ける。symbol ごとに carrier の位相を CP の後で 0 にそろえる形なので、連続した carrier ${e(`e`)}<sup>${e(`j`)}2π${e(`f`)}<sub>0</sub>${e(`t`)}</sup> で見た baseband には、symbol ごとの一定の位相 φ<sub>${e(`l`)}</sub> が乗る（波形はこれを掛けた後のもの）。</p>
    <p class="eq">φ<sub>${e(`l`)}</sub> = −2π${e(`f`)}<sub>0</sub>(${e(`t`)}<sub>start,${e(`l`)}</sub> + ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)、${e(`t`)} = 0 は subframe の先頭</p>
    <p class="eq-num">${e(`f`)}<sub>0</sub> = ${W(t.f0_kHz)} kHz、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${n.slot.n_sf}（subframe 内の slot ${n.slot.n_sf%2**t.mu}）</p>
    <table class="tbl">${a(0,7)}${a(7,14)}</table>`}function nt(e,t,n){return`<div class="pos-strip" role="img" aria-label="${n}">${t.map(t=>`<i style="left:${(100*t/e).toFixed(3)}%;width:${Math.max(100/e,.25).toFixed(3)}%" title="${t}"></i>`).join(``)}</div>
  <div class="buf-ax"><span>0</span><span>${n}</span><span>${e-1}</span></div>`}function rt({r:t,cfg:n},r){let i=t.derived,a=i.transformPrecoding,o=j(i.Q_m),s=ke[o],c=t.d.length/2,{data:l,dmrs:u,ptrs:d,rsv:f}=Ae(t.grid.kind),p=a?t.y[0].length/2/i.M_sc:0,m=t.ptrs,h=t.mimo.nPorts,g=t.mimo.nLayers,_=t.grid.layerKinds.some(e=>e.includes(5)),v=`拡大: ${e(`k`)} = ${r.win[0]}〜${r.win[0]+r.win[1]-1}（RB ${Math.floor(r.win[0]/12)}〜${Math.floor((r.win[0]+r.win[1]-1)/12)}）`,y=h>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="antenna port">${Array.from({length:h},(e,t)=>`<button type="button" role="radio" aria-checked="${r.port===t}" data-v="${t}">${Pe(t)}</button>`).join(``)}</div>`:``,b=n.pusch.dataScramblingIdentityPUSCH===null?`physCellId（${e(`N`)}<sub>ID</sub><sup>cell</sup>）`:`dataScramblingIdentityPUSCH`,x=n.slot.n_sf,S=Le(t.cpLengths),C=Ie(t.ccdf[Math.min(r.port,t.ccdf.length-1)],.001),w=De(i.M_sc),T=i.dmrs.map(e=>a?`<tr><td>${e.l}</td><td>${e.n_ID_RS}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td><td>${e.M_ZC}</td></tr>`:`<tr><td>${e.l}</td><td>${e.N_ID}</td><td>${we(e.c_init)}</td><td>${W(e.c_init)}</td></tr>`).join(``),E=t.mimo.dmrsType2?4:6,D=i.hops?.find(e=>i.dmrsSymbols[0]>=e.lStart&&i.dmrsSymbols[0]<e.lStart+e.nSymbols)??i.hops?.[0],O=i.N_grid_start+(D?.RB_start??n.alloc.RB_start),k=a?0:E*O,A=Array.from({length:Math.min(4,t.r.length/2)},(n,r)=>`${e(`r`)}(${k+r}) = ${de(t.r[2*r],t.r[2*r+1])}`).join(`<br>`),M=`${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)}`,N=t.mimo.dmrsDuration===2?`（double-symbol DM-RS の ${e(`l`)} は 1 symbol 目の番号）`:``,P=a?i.groupHopping?`<p>group hopping が有効（groupHoppingEnabledTransformPrecoding${n.pusch.sequenceGroupHopping===`disabled`?``:`、sequenceGroupHopping は省略`}）。DMRS symbol ごとに sequence group ${e(`u`)} が変わる。${e(`c`)}(${e(`i`)}) は radio frame の先頭で初期化するので、slot 番号も効く${N}。</p>
       <p class="eq">${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup> ${e(`c`)}(8(${M}) + ${e(`m`)})) mod 30, &nbsp;${e(`v`)} = 0</p>
       <p class="eq-num">${e(`c`)}<sub>init</sub> = ⌊${e(`n`)}<sub>ID</sub><sup>RS</sup>/30⌋ = ⌊${i.n_ID_RS}/30⌋ = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:i.sequenceHopping?`<p>系列 hopping が有効（sequenceHopping = enabled）。${e(`u`)} は固定で、${e(`M`)}<sub>ZC</sub> ≥ 6${e(`N`)}<sub>sc</sub><sup>RB</sup> = 72 のとき DMRS symbol ごとに系列番号 ${e(`v`)} が 0 か 1 に変わる${i.M_ZC>=72?``:`（いまは ${e(`M`)}<sub>ZC</sub> = ${i.M_ZC} &lt; 72 なので ${e(`v`)} = 0）`}${N}。</p>
         <p class="eq">${e(`f`)}<sub>gh</sub> = 0, &nbsp;${e(`v`)} = ${e(`c`)}(${M})（${e(`M`)}<sub>ZC</sub> ≥ 72）、それ以外は 0</p>
         <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>RS</sup> = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:`<p class="eq-num">hopping なし: ${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0 → ${e(`u`)} = ${i.n_ID_RS} mod 30 = ${i.u}${n.cell.groupHoppingEnabledTransformPrecoding===`enabled`?`（セルの group hopping は sequenceGroupHopping = disabled で止めている）`:``}</p>`:``,F=a?`<p>Transform precoding 有効時は low-PAPR 系列 type 1（5.2.2）を使う。長さ ${e(`M`)}<sub>ZC</sub> = ${e(`M`)}<sub>sc</sub>/2 で、振幅は全要素 1。${i.M_ZC>=36?`${e(`M`)}<sub>ZC</sub> ≥ 36 なので Zadoff–Chu 系列を巡回拡張する（5.2.2.1）。`:`${e(`M`)}<sub>ZC</sub> &lt; 36 なので表で与えられる系列を使う（5.2.2.2）。`}</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)}), α = 0, δ = 1</p>
       <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub> + ${e(`n`)}<sub>ID</sub><sup>RS</sup>) mod 30</p>
       ${P}`:`<p>Transform precoding 無効時は、擬似ランダム系列 ${e(`c`)}(${e(`i`)})（5.2.1）から QPSK 状の点を作る。DMRS symbol ${e(`l`)} ごとに ${e(`c`)}<sub>init</sub> が変わる。</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)})) + ${e(`j`)} ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)}+1))</p>
       <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub> + 1) + 2${e(`N`)}<sub>ID</sub> + ${e(`n`)}<sub>SCID</sub>) mod 2<sup>31</sup></p>
       <p class="eq-num">${e(`N`)}<sub>symb</sub><sup>slot</sup> = 14, ${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}, ${e(`n`)}<sub>SCID</sub> = ${n.alloc.n_SCID}, ${e(`N`)}<sub>ID</sub> = ${i.N_ID}</p>
       <p>系列の添字 ${e(`m`)} = 2${e(`n`)} + ${e(`k`)}′ は CRB 0（point A）から数える（6.4.1.1.3: ${e(`k`)} の基準点は CRB 0 の subcarrier 0）。割当の先頭は CRB ${e(`N`)}<sub>grid</sub><sup>start</sup> + ${e(`RB`)}<sub>start</sub> = ${i.N_grid_start} + ${O-i.N_grid_start} = ${O} なので、1 RB あたり ${E} 個の ${e(`r`)} のうち ${e(`r`)}(${E}·${O} = ${k}) から使う。同じ RB でも ${e(`N`)}<sub>grid</sub><sup>start</sup>（offsetToCarrier）が変わると系列の値が変わる。</p>`;return`
  ${Ye(t,n)}

  ${We(t,n)}

  <article class="st" id="s8" aria-labelledby="s8-h">
    ${G(`s8`,`b̃`,`Scrambling`,`6.3.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p>38.212 の符号化後のビット ${e(`b`)}（= ${e(`g`)}）に擬似ランダム系列 ${e(`c`)}(${e(`i`)}) を XOR して、他の UE やセルからの干渉を白色化する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub> · 2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.slot.n_RNTI} · 2<sup>15</sup> + ${i.n_ID} = ${W(i.c_init)}（${we(i.c_init)}）</p>
        <dl class="vals"><dt>${e(`n`)}<sub>RNTI</sub></dt><dd>${we(n.slot.n_RNTI)}</dd><dt>${e(`n`)}<sub>ID</sub></dt><dd>${i.n_ID}（${b}）</dd><dt>系列の長さ</dt><dd>${e(`G`)} = ${W(i.G)}</dd></dl>
        <p class="note">${e(`b`)} は 38.212 の出力 ${e(`g`)}（UL-SCH 符号化、前のステップ）。単一 codeword（${e(`q`)} = 0）、UCI プレースホルダ ${e(`x`)} なし。</p>
      </div>
      <div class="viz">
        <div class="bits">${Re(`b`,t.b)}${Re(`c`,t.c)}${Re(`b̃`,t.bTilde)}</div>
        <div class="viz-foot"><span>${e(`i`)} = 0〜31 を表示（全 ${e(`G`)} = ${W(i.G)} ビット）</span><button type="button" class="ghost" data-dl="bits">ビット列を保存</button></div>
      </div>
    </div>
  </article>

  <article class="st" id="s9" aria-labelledby="s9-h">
    ${G(`s9`,`d̃`,`Modulation`,`6.3.1.2 → ${s.cl}`)}
    <div class="st-b">
      <div class="explain">
        <p>${i.Q_m} ビットずつ ${Te[o]??o} の点に写す（Rel-19 では出力を ${e(`d̃`)} と書く）。平均電力が 1 になるよう係数で割る。</p>
        <p class="eq">${s.eq}</p>
        <dl class="vals"><dt>${e(`Q`)}<sub>m</sub></dt><dd>${i.Q_m}</dd><dt>symbol 数</dt><dd>${W(c)} = ${e(`G`)} / ${i.Q_m}</dd><dt>平均電力</dt><dd>${Fe(t.d).toFixed(3)}</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div><p class="viz-cap">${o===`pi/2-BPSK`?`π/2-BPSK は `+e(`i`)+` ごとに点が 90° 回る。点にカーソルを合わせると `+e(`d̃`)+`(`+e(`i`)+`) が出る`:`点にカーソルを合わせると、対応するビットが出る（この slot に現れた点）`}</p></div>
    </div>
  </article>

  ${Oe(`s9a`,`d`,`Inter-slot cover code`,`6.3.1.2a`,`${e(`w`)}<sub>${e(`i`)}</sub> = 1 なので ${e(`d`)} = ${e(`d̃`)}（OCC 付き repetition は扱わない）`)}

  ${Xe(t)}

  <article class="st${a?``:` skipped`}" id="s11" aria-labelledby="s11-h">
    ${G(`s11`,`y`,`Transform precoding`,`6.3.1.4`,a?``:`スキップ`)}
    <div class="st-b">
      <div class="explain">
        ${a?`<p>OFDM symbol ごとに ${e(`M`)}<sub>sc</sub> 点の DFT をかける。点はガウス状に広がるが、時間波形の PAPR は下がる。</p>
        <p class="eq">${e(`y`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`k`)}) = ¹⁄√${e(`M`)}<sub>sc</sub> Σ<sub>${e(`i`)}=0</sub><sup>${e(`M`)}<sub>sc</sub>−1</sup> ${e(`x`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`i`)}) ${e(`e`)}<sup>−j2π${e(`ik`)}/${e(`M`)}<sub>sc</sub></sup></p>
        <dl class="vals"><dt>${e(`M`)}<sub>sc</sub></dt><dd>${i.M_sc}${w?` = ${w}`:``}</dd><dt>DFT の回数</dt><dd>${p} symbol 分</dd><dt>平均電力</dt><dd>${Fe(t.y[0]).toFixed(3)}</dd></dl>
        ${m.present?`<p>PT-RS があるので、PT-RS の symbol（${e(`l`)} = ${m.symbols.join(`, `)}）では DFT の前の ${e(`x̃`)}<sub>${e(`l`)}</sub> の ${m.m.length} か所（${e(`m`)}）に PT-RS を入れ、データは残りの ${i.M_sc-m.m.length} 個になる（ε<sub>${e(`l`)}</sub> = 1）。下の「PT-RS」参照。</p>`:``}`:`<p>Transform precoding は無効（CP-OFDM）なので、DFT はかけない。${e(`y`)} = ${e(`x`)} = ${e(`d`)} がそのまま次へ進む。</p>
        <p class="eq">${e(`y`)}(${e(`i`)}) = ${e(`x`)}(${e(`i`)})</p>
        <p>上の「Transform precoding」スイッチを入れると DFT-s-OFDM になり、点がガウス状に広がる代わりに PAPR が下がる。</p>`}
        <p class="note">${e(`M`)}<sub>sc</sub> = ${e(`L`)}<sub>RBs</sub> · 12 = ${i.M_sc}。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-y"></div><p class="viz-cap">${a?`DFT 後の ${e(`y`)}。変調の点 ${e(`d̃`)} と比べる`:`スキップ中: ${e(`y`)} は ${e(`d̃`)} と同じ点`}</p></div>
    </div>
  </article>

  ${Ze(t,n)}

  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${G(`dmrs`,`r`,`DMRS sequence`,a?`6.4.1.1.1.2 → 5.2.2`:`6.4.1.1.1.1 → 5.2.1`)}
    <div class="st-b">
      <div class="explain">
        ${F}
        <table class="tbl"><thead><tr>${a?`<th>${e(`l`)}</th><th>${e(`n`)}<sub>ID</sub><sup>RS</sup></th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th><th>${e(`M`)}<sub>ZC</sub></th>`:`<th>${e(`l`)}</th><th>${e(`N`)}<sub>ID</sub></th><th>${e(`c`)}<sub>init</sub></th><th>10 進</th>`}</tr></thead><tbody>${T}</tbody></table>
        <p class="eq-num">${A}<br>…（${a?``:`割当に当たる ${e(`m`)} だけ、`}全 ${W(t.r.length/2)} 点、DMRS symbol ${i.dmrsSymbols.length} 個分を連結）</p>
        ${Qe(t)}
        <p class="note">DMRS configuration type ${t.mimo.dmrsType2?2:1}・${t.mimo.dmrsDuration===2?`double`:`single`}-symbol（mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}、DM-RS 位置は Table 6.4.1.1.3-${t.mimo.dmrsDuration===2?4:3}）。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">${a?`単位円上に並ぶ（振幅 1）`:`QPSK 状の 4 点（振幅 1/√2 の各成分）`}</p></div>
    </div>
  </article>

  ${$e(t,n)}

  <article class="st" id="s13" aria-labelledby="s13-h">
    ${G(`s13`,`a<sub>k,l</sub>`,`Mapping to resource elements`,`6.3.1.6, 6.4.1.1.3`)}
    <div class="st-b wide">
      <div class="explain">
        <p>割り当てた RB の中で、DMRS・データを置かない CDM group・PT-RS 以外の RE に周波数 → 時間の順で ${e(`z`)} を詰める。</p>
        ${g>1?`<p>precoding 後の antenna port（${Array.from({length:h},(e,t)=>Pe(t)).join(`, `)}）はどれも同じ RE を使うので、右の図は precoding 前の layer（DM-RS port ${e(`p̃`)}<sub>${e(`j`)}</sub>）ごとに描く。データ RE は全 layer 共通で、違いは DM-RS の CDM group ${e(`λ`)} と OCC ${e(`w`)}<sub>f</sub>(${e(`k`)}′)${t.mimo.dmrsDuration===2?`${e(`w`)}<sub>t</sub>(${e(`l`)}′)`:``}（マスの ± の符号）${d?`、PT-RS を入れる layer`:``}。同じ CDM group の layer は同じ RE を OCC の符号だけで分ける。</p>`:``}
        <dl class="vals"><dt>データ RE</dt><dd>${W(l)}${t.mimo.nLayers>1?`（× ${t.mimo.nLayers} layer）`:``}</dd><dt>DMRS RE</dt><dd>${W(u)}</dd>${f?`<dt>データなし CDM group</dt><dd>${W(f)}</dd>`:``}${d?`<dt>PT-RS RE</dt><dd>${W(d)}</dd>`:``}<dt>${e(`β`)}<sub>DMRS</sub></dt><dd>${i.beta_DMRS.toFixed(3)}</dd><dt>${e(`β`)}<sub>PUSCH</sub></dt><dd>${i.beta_PUSCH.toFixed(3)}</dd><dt>grid</dt><dd>${t.grid.nSymb} symbol × ${t.grid.nSc} subcarrier（${i.N_grid_size} RB）</dd></dl>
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

  ${Oe(`s14`,`–`,`Mapping from VRB to PRB`,`6.3.1.7`,`uplink は non-interleaved なので VRB = PRB`)}

  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${G(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>symbol ごとに IFFT して CP を付ける。CP 長は subframe 内の ${e(`l`)} = 0 と 7·2<sup>μ</sup> だけ 16κ 長い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)} + ${e(`k`)}<sub>0</sub> − ${e(`N`)}<sub>grid</sub><sup>size</sup>${e(`N`)}<sub>sc</sub><sup>RB</sup>/2)Δ${e(`f`)}(${e(`t`)} − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub> − ${e(`t`)}<sub>start,${e(`l`)}</sub>)</sup></p>
        <p class="eq">${e(`k`)}<sub>0</sub> = (${e(`N`)}<sub>grid</sub><sup>start,μ</sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ</sup>/2)${e(`N`)}<sub>sc</sub><sup>RB</sup> − (${e(`N`)}<sub>grid</sub><sup>start,μ<sub>0</sub></sup> + ${e(`N`)}<sub>grid</sub><sup>size,μ<sub>0</sub></sup>/2)${e(`N`)}<sub>sc</sub><sup>RB</sup>2<sup>μ<sub>0</sub>−μ</sup></p>
        ${et(i,n)}
        ${tt(i,n)}
        ${y?`<p>antenna port ごとに波形がある。${y}</p>`:``}
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${S.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${W(t.waveforms[0].length/2)} サンプル</dd><dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${C===null?`—`:C.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${t.ccdf[Math.min(r.port,t.ccdf.length-1)].maxPaprDb.toFixed(1)} dB</dd></dl>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示する symbol">
          <option value="-1"${r.sym===-1?` selected`:``}>slot 全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（割当帯域の平均 = 0 dB${h>1?`、port ${Pe(r.port)}`:``}${i.k0?`。grid の中心は ${e(`k`)}<sub>0</sub>Δ${e(`f`)} = ${(i.k0*15*2**i.mu/1e3).toFixed(2)} MHz`:``}）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF${h>1?`（全 port）`:``}</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function it(e,t){if(t===`pi/2-BPSK`)return;let n=e.derived.Q_m,r=Math.min(e.d.length/2,2e4),i=new Map;for(let t=0;t<r;t++){let r=Array.from(e.bTilde.subarray(n*t,n*t+n)).join(``),a=e.d[2*t],o=e.d[2*t+1],s=i.get(r);if(!s)i.set(r,{re:a,im:o,bits:r});else if(Math.abs(s.re-a)>1e-4||Math.abs(s.im-o)>1e-4)return}return[...i.values()]}var q=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function at(e,{r:t,cfg:n},r){let i=t=>e.querySelector(`#${t}`),a=t.derived.transformPrecoding,o=t.mcs;i(`t-m1`).innerHTML=`<span class="th-t"><b>${j(o.Q_m)}</b><br><small>R ${Number((o.R_x1024/1024).toFixed(3))}</small></span>`,i(`t-m2`).innerHTML=`<span class="th-t">${Je(o.S,o.L,t.derived.dmrsSymbols).split(`<div class="legend`)[0]}</span>`,i(`t-m3`).innerHTML=`<span class="th-t"><b>${W(o.TBS)}</b><br><small>bit</small></span>`,me(i(`t-in`),t.ulsch.a),me(i(`t-u1`),t.ulsch.b),me(i(`t-u3`),t.ulsch.c),me(i(`t-u4`),t.ulsch.d),me(i(`t-u5`),t.ulsch.f),me(i(`t-u6`),t.ulsch.g),me(i(`t-s8`),t.bTilde),H(i(`t-s9`),t.d,{color:q(`--series-1`),mini:!0}),H(i(`t-s10`),t.x[0],{color:q(`--series-1`),mini:!0}),H(i(`t-s11`),t.y[0],{color:q(`--series-1`),mini:!0,range:a?2.4:1.6}),H(i(`t-s12`),t.z[0],{color:q(`--series-1`),mini:!0,range:a?2.4:1.6}),t.ptrs.present?H(i(`t-ptrs`),t.ptrs.sequence,{color:q(`--series-4`),mini:!0}):i(`t-ptrs`).innerHTML=`<span class="th-t"><small>${t.ptrs.configured?`なし`:`未設定`}</small></span>`,H(i(`t-dmrs`),t.r,{color:q(`--series-2`),mini:!0}),Se(i(`t-s13`),ot(t,0),`kind`,r.win,()=>{},!0),he(i(`t-ofdm`),t.waveforms[0])}var ot=(e,t)=>({grid:e.grid.ports[Math.min(t,e.grid.ports.length-1)],kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb});function st(e,t,n,r){let{r:i,cfg:a}=t,o=t=>e.querySelector(`#${t}`),s=i.derived.transformPrecoding;H(o(`c-d`),i.d,{color:q(`--series-1`),ideal:it(i,j(i.derived.Q_m)),label:`d̃`}),H(o(`c-y`),i.y[0],{color:q(`--series-1`),label:`y`,range:s?2.4:1.6}),H(o(`c-r`),i.r,{color:q(`--series-2`),label:`r`}),i.mimo.nLayers>1&&i.x.forEach((e,t)=>H(o(`c-x${t}`),e,{color:q(`--series-1`),label:`x^(${t})`})),(i.mimo.nPorts>1||i.mimo.nLayers>1)&&i.z.forEach((e,t)=>H(o(`c-z${t}`),e,{color:q(`--series-1`),label:`z^(${Pe(t)})`,range:s?2.4:1.6})),i.ptrs.present&&H(o(`c-pt`),i.ptrs.sequence,{color:q(`--series-4`),label:i.ptrs.transformPrecoding?`β'r`:`r`,range:1.6}),lt(e,t,n,r);let c=a.nFft,l=i.cpLengths,u=Math.min(n.port,i.waveforms.length-1),d=i.waveforms[u],f=i.psd[u],p=[],m=0;for(let e of l)p.push(m),m+=e+c;let[h,g]=n.sym<0?[0,d.length/2]:[p[n.sym],l[n.sym]+c],_=n.sym<0?l.map((e,t)=>[p[t],p[t]+e,`CP`]):[[0,l[n.sym],`CP`]],v=e=>Float32Array.from({length:g},(t,n)=>d[2*(h+n)+e]);U(o(`c-t`),{x:Float32Array.from({length:g},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:q(`--series-1`),y:v(0)},{name:`Q`,color:q(`--series-3`),y:v(1)}],bands:_,xFmt:e=>String(Math.round(e))}),U(o(`c-psd`),{x:Float32Array.from(f.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:q(`--series-1`),y:f.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let y=1e-4;U(o(`c-ccdf`),{x:ct(i).paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:i.ccdf.map((e,t)=>({name:i.ccdf.length>1?Pe(t):s?`DFT-s-OFDM`:`CP-OFDM`,color:q([`--series-1`,`--series-2`,`--series-3`,`--series-4`][t%4]),y:Float32Array.from(ct(i).paprDb,(t,n)=>Math.max(e.prob[n]??0,y))})),xFmt:e=>e.toFixed(0)})}var ct=e=>e.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e);function lt(e,{r:t},n,r){let i=t.mimo.nLayers;Se(e.querySelector(`#c-g`),ot(t,0),n.mode,n.win,r,!1,i>1?200:300),t.mimo.dmrsPorts.forEach((r,a)=>{let o={grid:t.grid.layers[a],kind:t.grid.layerKinds[a],nSc:t.grid.nSc,nSymb:t.grid.nSymb},s=t.derived.dmrsSymbols,c=t.mimo.dmrsDuration===2,l=e=>t.mimo.dmrsType2?(e-r.Delta)%6:(e-r.Delta)/2%2,u=e=>c&&s.indexOf(e)%2==1?1:0,d=i>1?(e,t)=>o.kind[t*o.nSc+e]===2?r.w_f[l(e)]*r.w_t[u(t)]>0?`+`:`−`:null:void 0;Ce(e.querySelector(`#c-gd${a}`),o,n.mode,n.win,{h:i>1?260:300,mark:d})})}var ut=[[`m1`,`Q<sub>m</sub>, R`,`MCS`],[`m2`,`S, L`,`Time alloc.`],[`m3`,`TBS`,`TBS`],[`in`,`a`,`Input bits`],[`u1`,`b`,`TB CRC`],[`u3`,`c<sub>r</sub>`,`CB segm.`],[`u4`,`d<sub>r</sub>`,`LDPC`],[`u5`,`f<sub>r</sub>`,`Rate match`],[`u6`,`g`,`CB concat.`],[`s8`,`b̃`,`Scrambling`],[`s9`,`d̃`,`Modulation`],[`s10`,`x<sup>(j)</sup>`,`Layer map`],[`s11`,`y`,`Transform prec.`],[`s12`,`z<sup>(p)</sup>`,`Precoding`],[`dmrs`,`r`,`DMRS sequence`],[`ptrs`,`PT-RS`,`PT-RS`],[`s13`,`a<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],dt=60;function ft(n){document.title=`PUSCH シミュレータ — NR PHY`,n.innerHTML=`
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
      ${ut.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${e===`m1`?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=A(location.hash),l=[],p=null,m=null,h=[],g={},b=!1,x=null,C=0,E=!1,O=0,j=0,M={mode:`kind`,win:[0,24],sym:3,port:0},N=new Map;async function P(){let e=`${c.bw}/${c.scs}/${c.tp}`;return N.has(e)||N.set(e,await f(c.bw,c.scs,c.tp)),N.get(e)??null}let F=()=>h.length>0||Object.keys(g).length>0;function I(){i.querySelector(`.panel`)&&R(i,{st:c,base:p,derived:m?.r.derived??null,ulsch:m?.r.ulsch.info??null,mcs:m?.r.mcs??null,mimo:m?.r.mimo??null,ptrs:m?.r.ptrs??null,cfg:m?.cfg??null,errors:h,bad:g,table:l,busy:b,ms:x}),a.classList.toggle(`stale`,F()&&!!m),n.querySelector(`.path`)?.classList.toggle(`stale`,F()&&!!m),F()?(o.hidden=!1,o.textContent=m?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let ee=null;function te(){ee?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];ee=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st:not(.thin), #u6`).forEach(e=>ee.observe(e))}let L=e=>{m&&(M.win=[Math.max(0,Math.min(e-12,m.r.grid.nSc-24)),24],re(!1))};function re(t=!0){if(!m)return;let r=null;if(t||!a.querySelector(`#u1`))r=ie(),a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=rt(m,M),te();else{let t=a.querySelector(`#gd-cap`);t&&(t.innerHTML=`拡大: ${e(`k`)} = ${M.win[0]}〜${M.win[0]+M.win[1]-1}（RB ${Math.floor(M.win[0]/12)}〜${Math.floor((M.win[0]+M.win[1]-1)/12)}）`)}at(n,m,M),t?st(n,m,M,L):lt(n,m,M,L),a.style.minHeight=``,r&&ae(r)}function ie(){if(window.scrollY===0)return null;let e=n.querySelector(`.path`)?.getBoundingClientRect().bottom??0,t=[...a.querySelectorAll(`:scope > .st`)],r=t.findIndex(t=>t.getBoundingClientRect().bottom>e);return r<0?null:{ids:t.slice(r).map(e=>e.id),top:t[r].getBoundingClientRect().top}}function ae(e){for(let t of e.ids){let n=a.querySelector(`:scope > #${t}`);if(!n)continue;let r=n.getBoundingClientRect().top-e.top;Math.abs(r)>=1&&window.scrollBy({top:r,behavior:`instant`});return}}function z(){history.replaceState(null,``,k(c))}function B(e=dt){b=!0,clearTimeout(O),O=window.setTimeout(oe,e),I()}async function oe(){let e=++C;b=!0;let n=await P();if(e!==C||E||!n&&(c.bw=20,c.scs=30,n=await P(),!n||e!==C))return;p=n,V&&(V=!1,ue());for(let e of v)e.key in c.ov&&_(S(n,e.path),c.ov[e.key])&&delete c.ov[e.key];z();let r=w(n,c),i=performance.now(),a;try{a=await u(r)}catch(e){if(e instanceof t)return;b=!1,h=[{field:``,message:`計算に失敗しました: ${e.message}`}],I();return}if(!(e!==C||E)){if(b=!1,x={worker:a.ms,total:performance.now()-i},a.result.ok){h=[],m={r:a.result,cfg:r};let e=a.result.grid.nSc;e!==j&&(j=e,M.win=[Math.max(0,Math.min(r.alloc.RB_start*12,e-24)),24]),M.win=[Math.min(M.win[0],Math.max(0,e-24)),Math.min(24,e)],M.sym>=a.result.cpLengths.length&&(M.sym=3),M.port>=a.result.mimo.nPorts&&(M.port=0),I(),re()}else h=a.result.errors,I()}}let se=e=>(e<50?[Math.floor(e/2),Math.floor(e/4)]:[Math.floor(e/2),Math.floor(e/4),e-Math.floor(e/4),3*Math.floor(e/8)]).map(e=>Math.max(1,e)),ce=e=>{for(let t of[2,3,5])for(;e%t===0;)e/=t;return e===1},V=!1,le=null;function ue(){if(!p)return;let e=w(p,c),t=e.carrier.carrierBandwidth,n=t<50?2:4;(e.pusch.frequencyHoppingOffsetLists??[]).length!==n&&D(c,p,`fhol`,se(t)),D(c,p,`fhf`,!0),e=w(p,c);let r=e.pusch.frequencyHoppingOffsetLists,i=e.alloc.frequencyHoppingOffsetIndex??0;(i<0||i>=r.length)&&(i=0,D(c,p,`fhi`,0));let a=Math.ceil(Math.log2(t*(t+1)/2))-(n===2?1:2),o=(e,n)=>n-1<=Math.floor(t/2)?t*(n-1)+e:t*(t-n+1)+(t-1-e),s=(e,n)=>e+n<=t&&(e+r[i])%t+n<=t&&o(e,n)<2**a&&(!c.tp||ce(n)),l=e.alloc.RB_start,u=e.alloc.L_RBs;if(!s(l,u)){for(let e of[l,0])for(let t=u;t>=1;t--)if(s(e,t)){D(c,p,`rb0`,e),D(c,p,`nrb`,t),le={rb0:e,nrb:t};for(let e of[`rb0`,`nrb`,`fhol`,`fhf`,`fhi`])delete g[e];return}}}function de(e,t){if(p){if(D(c,p,e,t),delete g[e],e===`layers`||e===`nports`||e===`tx`){let e=w(p,c).alloc.nrofLayers??1;D(c,p,`tpmi`,0),D(c,p,`aport`,c.tp?0:{1:2,2:1}[e]??0),D(c,p,`assoc`,0);for(let e of[`tpmi`,`aport`,`assoc`])delete g[e]}if(e===`scs0`){if(t===null)for(let e of[`ofs0`,`cbw0`])delete c.ov[e],delete g[e];else H()}if(e===`fh`){if(t===null){for(let e of[`fhol`,`fhf`,`fhi`])delete c.ov[e],delete g[e];let e=w(p,c);le&&e.alloc.RB_start===le.rb0&&e.alloc.L_RBs===le.nrb&&(delete c.ov.rb0,delete c.ov.nrb),le=null}else ue()}B()}}function H(){if(!p)return;let e=c.ov.scs0;if(e==null)return;let t=l.find(t=>t.bwMHz===c.bw&&t.scsKHz===e);t&&(D(c,p,`cbw0`,t.nRb),delete g.cbw0)}function U(e){if(Object.assign(c,e),typeof c.ov.scs0==`number`&&c.ov.scs0<=c.scs)for(let e of[`scs0`,`ofs0`,`cbw0`])delete c.ov[e],delete g[e];else H();for(let t of[`grid`,`fft`,`rb0`,`nrb`,...`tp`in e?[`aport`,`layers`,`tpmi`,`assoc`]:[]])delete c.ov[t],delete g[t];c.ov.fh&&(delete c.ov.fhol,delete c.ov.fhi,V=!0),B(0)}let fe=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=T(y[n].type,t.value);`err`in r?(g[n]=r.err,I()):de(n,r.v)},pe=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)U({bw:+t.value});else if(r===`wsym`)M.sym=+t.value,m&&st(n,m,M,L);else if(r&&y[r]){let e=T(y[r].type,t.value);`v`in e&&de(r,e.v)}},me=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gport`)M.port=+r.dataset.v,re(!0);else if(e===`gmode`)M.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),re(!1);else if(e===`scs`)U({scs:+r.dataset.v});else{let t=T(y[e].type,r.dataset.v);`v`in t&&de(e,t.v)}return}if(t.closest(`.switch`)){U({tp:!c.tp});return}let a=t.closest(`[data-reset]`);if(a){let e=a.dataset.reset;delete c.ov[e],delete g[e];let t=i.querySelector(`[data-k=${e}]`);t&&t===document.activeElement&&t.blur(),B(0);return}if(t.closest(`[data-dl]`)&&m){he(m.r);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let o=t.closest(`[data-go]`);if(o){e.preventDefault();let t=o.dataset.go===`in`?`u1`:o.dataset.go;n.querySelector(`#${t}`)?.scrollIntoView({behavior:`smooth`,block:`start`})}};function he(e){let t=e=>Array.from(e).join(``),n=new Blob([`a=${t(e.ulsch.a)}\nb=${t(e.b)}\nc=${t(e.c)}\nbTilde=${t(e.bTilde)}\n`],{type:`text/plain`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`pusch-bits.txt`,r.click(),URL.revokeObjectURL(r.href)}s.addEventListener(`input`,fe),s.addEventListener(`change`,pe),n.addEventListener(`click`,me);let ge=0,_e=()=>{cancelAnimationFrame(ge),ge=requestAnimationFrame(()=>{m&&(at(n,m,M),st(n,m,M,L))})};return window.addEventListener(`resize`,_e),(async()=>{l=await d(),E||(i.innerHTML=ne(l),c=A(location.hash),p=await P(),E||(I(),await oe()))})(),()=>{E=!0,clearTimeout(O),cancelAnimationFrame(ge),s.removeEventListener(`input`,fe),s.removeEventListener(`change`,pe),n.removeEventListener(`click`,me),window.removeEventListener(`resize`,_e),ee?.disconnect()}}var pt={srs:`SRS → PUSCH`,csi:`CSI（periodic）`,acsi:`CSI（aperiodic）`,harq:`HARQ-ACK`,sr:`SR`,mux:`UCI on PUSCH`},mt=(e,t)=>({id:`RRC`,tier:`up`,x:e,label:`RRC`,full:`Radio Resource Control`,ref:`TS 38.331`,desc:t?[`system information の報知、paging、RRC 接続の確立・再設定・解放、AS セキュリティ、測定の設定などを担う。`,`system information（MIB / SIB）と paging は radio bearer を通らず、BCCH / PCCH に直接載る（RLC は TM。TS 38.300 6.3.1）。`,`NAS のメッセージも RRC メッセージに入れて SRB1 / SRB2 で運ぶ。`]:[`RRC 接続の確立要求・再設定完了・測定報告などを UE から送る。`,`NAS のメッセージも RRC メッセージに入れて SRB1 / SRB2 で運ぶ（最初の NAS メッセージは接続確立時に同梱する）。`]}),ht=e=>({id:`SDAP`,tier:`up`,x:e,label:`SDAP`,full:`Service Data Adaptation Protocol`,ref:`TS 37.324 / TS 38.300 6.5`,desc:[`user plane だけにある。5GC の QoS flow を DRB に対応付け、uplink・downlink のパケットに QoS flow ID（QFI）を付ける。`,`PDU セッションごとに 1 つの SDAP エンティティがある。`]}),gt=(e,t)=>({id:`SRB${e}`,tier:`rb`,x:t,label:`SRB${e}`,full:`Signalling Radio Bearer ${e}`,ref:`TS 38.331 4.2.2`,desc:{0:[`CCCH を使う RRC メッセージ用（RRCSetupRequest / RRCSetup / RRCReject など、RRC 接続がまだない状態のやりとり）。`,`RLC は TM（TS 38.300 6.3.1）。`],1:[`RRC メッセージ（NAS メッセージを同梱することがある）と、SRB2 を確立する前の NAS メッセージ用。DCCH を使う。`,`RLC は AM。AS セキュリティの有効化後は PDCP で完全性保護と暗号化をする。`],2:[`NAS メッセージと、logged measurement を含む RRC メッセージ用。DCCH を使う。`,`SRB1 より優先度が低く、AS セキュリティの有効化後に網が設定する。`]}[e]}),_t=e=>({id:`SRB3-6`,tier:`rb`,x:e,label:`SRB3〜6`,full:`Signalling Radio Bearer 3–6`,ref:`TS 38.331 4.2.2`,desc:[`いずれも DCCH を使う。`,`SRB3: (NG)EN-DC / NR-DC のときの特定の RRC メッセージ（SN との直接のやりとり）。`,`SRB4: アプリケーション層の測定報告を含む RRC メッセージ。`,`SRB5: NR-DC で SCG 側の SN が設定する、アプリケーション層の測定報告用。`,`SRB6: 網側のデータ収集のための logged measurement を含む RRC メッセージ。`]}),vt=e=>({id:`DRB`,tier:`rb`,x:e,label:`DRB`,full:`Data Radio Bearer`,ref:`TS 38.300 6.1 / 6.5`,desc:[`user plane のデータを運ぶ radio bearer。SDAP が QoS flow を DRB に割り当てる。DTCH を使う。`,`RLC は UM か AM（TS 38.300 6.3.1）。`]}),yt=(e,t)=>({id:e,tier:`log`,x:t,label:e,ref:`TS 38.300 6.2.2`,...{BCCH:{full:`Broadcast Control Channel`,desc:[`system information を報知する downlink の channel。`,`MIB は BCH、SIB1 などの system information は DL-SCH で送る。`]},PCCH:{full:`Paging Control Channel`,desc:[`paging message を運ぶ downlink の channel。`]},CCCH:{full:`Common Control Channel`,desc:[`UE と網の間で control information を送る channel。RRC 接続を持たない UE が使う（SRB0）。`]},DCCH:{full:`Dedicated Control Channel`,desc:[`UE と網の間で個別の control information を送る 1 対 1・双方向の channel。RRC 接続を持つ UE が使う（SRB1〜6）。`]},DTCH:{full:`Dedicated Traffic Channel`,desc:[`1 つの UE 専用のユーザ情報を送る 1 対 1 の channel。uplink にも downlink にもある（DRB）。`]}}[e]}),J=`TS 38.331 4.2.2`,bt=`TS 38.300 6.2.3`,xt={key:`dl`,title:`Downlink`,sub:`gNB → UE`,cols:7,nodes:[mt(2.6,!0),ht(6),gt(`0`,2),gt(`1`,3),gt(`2`,4),_t(5),vt(6),yt(`BCCH`,0),yt(`PCCH`,1),yt(`CCCH`,2),yt(`DCCH`,4),yt(`DTCH`,6),{id:`BCH`,tier:`tr`,x:0,label:`BCH`,full:`Broadcast Channel`,ref:`TS 38.300 5.5`,desc:[`transport format は固定。`,`セル全体に報知する（1 つのメッセージとして、またはビームを変えた複数の BCH として）。`]},{id:`PCH`,tier:`tr`,x:1.4,label:`PCH`,full:`Paging Channel`,ref:`TS 38.300 5.5`,desc:[`UE の DRX（間欠受信）に対応する。`,`セル全体に報知する。`,`トラフィックや他の制御 channel と動的に共用できる物理リソース（PDSCH）に載る。`]},{id:`DL-SCH`,tier:`tr`,x:3.6,label:`DL-SCH`,full:`Downlink Shared Channel`,ref:`TS 38.300 5.5`,desc:[`HARQ、変調・符号化・送信電力を変える動的リンクアダプテーションに対応する。`,`セル全体への報知もできる。ビームフォーミングを使える。`,`動的・準静的なリソース割当、UE の DRX に対応する。`],procs:[`harq`]},{id:`DCI`,tier:`tr`,x:5.8,label:`DCI`,ctrl:!0,full:`Downlink Control Information`,ref:`TS 38.212 Table 4.2-2`,desc:[`transport channel ではなく PHY の control information。スケジューリング（PDSCH / PUSCH の割当）などを UE に伝える。`,`フォーマットは TS 38.212 7.3。`],procs:[`harq`,`srs`,`acsi`]},{id:`PBCH`,tier:`phy`,x:.3,label:`PBCH`,full:`Physical Broadcast Channel`,ref:`TS 38.211 7.3.3`,desc:[`BCH（MIB）を運ぶ。PSS・SSS と合わせて SS/PBCH block（SSB）を組む。`]},{id:`PDSCH`,tier:`phy`,x:2.8,label:`PDSCH`,full:`Physical Downlink Shared Channel`,ref:`TS 38.211 7.3.1`,desc:[`DL-SCH と PCH を運ぶ。`],procs:[`harq`,`csi`]},{id:`PDCCH`,tier:`phy`,x:5.8,label:`PDCCH`,full:`Physical Downlink Control Channel`,ref:`TS 38.211 7.3.2`,desc:[`DCI を運ぶ。CORESET の中の CCE に載り、UE は search space を監視して受ける。`],procs:[`harq`,`srs`,`acsi`]},{id:`PSS`,tier:`sig`,x:0,label:`PSS`,full:`Primary Synchronization Signal`,ref:`TS 38.211 7.4.2.2 / 7.4.3`,desc:[`セル探索で最初に捕まえる synchronization signal。長さ 127 の m 系列で、cell ID の一部 N<sub>ID</sub><sup>(2)</sup>を運ぶ。`,`SSS・PBCH（とその DM-RS）と合わせて SS/PBCH block（4 シンボル × 20 RB）を組む。`]},{id:`SSS`,tier:`sig`,x:.85,label:`SSS`,full:`Secondary Synchronization Signal`,ref:`TS 38.211 7.4.2.3 / 7.4.3`,desc:[`cell ID の残り N<sub>ID</sub><sup>(1)</sup>を運ぶ。PSS と合わせて physical cell ID N<sub>ID</sub><sup>cell</sup> = 3N<sub>ID</sub><sup>(1)</sup> + N<sub>ID</sub><sup>(2)</sup>が決まる（7.4.2.1）。`,`SS/PBCH block の 3 シンボル目に載る。`]},{id:`PRS`,tier:`sig`,x:1.7,label:`PRS`,full:`Positioning Reference Signal`,ref:`TS 38.211 7.4.1.7`,desc:[`測位（到来時間差の測定など）のための reference signal。他の channel には付随しない。`]},{id:`DM-RS`,tier:`sig`,x:2.6,label:`DM-RS`,full:`Demodulation Reference Signal`,ref:`TS 38.211 7.4.1.1 / 7.4.1.3 / 7.4.1.4`,desc:[`受信側が channel を推定して復調するための reference signal。PDSCH・PDCCH・PBCH それぞれに付随し、系列と配置は channel ごとに違う。`]},{id:`PT-RS`,tier:`sig`,x:3.45,label:`PT-RS`,full:`Phase-Tracking Reference Signal`,ref:`TS 38.211 7.4.1.2`,desc:[`PDSCH に付随し、位相雑音（主に FR2）による共通位相誤差を追従するための reference signal。`]},{id:`CSI-RS`,tier:`sig`,x:4.3,label:`CSI-RS`,full:`Channel-State Information Reference Signal`,ref:`TS 38.211 7.4.1.5`,desc:[`downlink の channel 状態の測定（CSI）、ビーム管理、時間・周波数の追従（TRS）、RRM 測定などに使う。他の channel には付随しない。`,`測定した CSI は uplink の UCI で報告する（uplink の図の UCI）。`,`手順のページで、CSI-RS → CSI → DCI → PDSCH の流れをたどれる。`],procs:[`csi`,`acsi`]},{id:`WUS`,tier:`sig`,x:5.15,label:`WUS`,full:`Wake-up Signal (LP-WUS)`,ref:`TS 38.211 7.4.4 / TS 38.300 11`,desc:[`Rel-19 の low-power wake-up signal（LP-WUS）。OOK で送り、UE は主受信機（MR）とは別の低電力受信機（LR）で受ける。`,`検出すると、主受信機で paging や DRX の PDCCH の監視を始める。`]},{id:`LPSS`,tier:`sig`,x:6,label:`LPSS`,full:`Low-Power Synchronization Signal (LP-SS)`,ref:`TS 38.211 7.4.5 / TS 38.300 11`,desc:[`LP-WUS を設定された RRC_IDLE / RRC_INACTIVE の UE の低電力受信機が、同期の維持とサービングセルの RRM 測定に使う。`,`RRC_CONNECTED では使わない。`]}],edges:[[`RRC`,`BCCH`,`TS 38.300 6.3.1`],[`RRC`,`PCCH`,`TS 38.300 6.3.1`],[`RRC`,`SRB0`,J],[`RRC`,`SRB1`,J],[`RRC`,`SRB2`,J],[`RRC`,`SRB3-6`,J],[`SDAP`,`DRB`,`TS 38.300 6.5`],[`SRB0`,`CCCH`,J],[`SRB1`,`DCCH`,J],[`SRB2`,`DCCH`,J],[`SRB3-6`,`DCCH`,J],[`DRB`,`DTCH`,`TS 38.300 6.2.2`],[`BCCH`,`BCH`,bt],[`BCCH`,`DL-SCH`,bt],[`PCCH`,`PCH`,bt],[`CCCH`,`DL-SCH`,bt],[`DCCH`,`DL-SCH`,bt],[`DTCH`,`DL-SCH`,bt],[`BCH`,`PBCH`,`TS 38.212 Table 4.2-1`],[`PCH`,`PDSCH`,`TS 38.212 Table 4.2-1`],[`DL-SCH`,`PDSCH`,`TS 38.212 Table 4.2-1`],[`DCI`,`PDCCH`,`TS 38.212 Table 4.2-2`],[`PSS`,`PBCH`,`TS 38.211 7.4.3`,`with`],[`SSS`,`PBCH`,`TS 38.211 7.4.3`,`with`],[`DM-RS`,`PBCH`,`TS 38.211 7.4.1.4`,`with`],[`DM-RS`,`PDSCH`,`TS 38.211 7.4.1.1`,`with`],[`DM-RS`,`PDCCH`,`TS 38.211 7.4.1.3`,`with`],[`PT-RS`,`PDSCH`,`TS 38.211 7.4.1.2`,`with`],[`WUS`,`PDCCH`,`TS 38.300 11`,`rel`],[`LPSS`,`WUS`,`TS 38.300 11`,`rel`]]},St={key:`ul`,title:`Uplink`,sub:`UE → gNB`,cols:6,nodes:[mt(2,!1),ht(5),gt(`0`,1),gt(`1`,2),gt(`2`,3),_t(4),vt(5),yt(`CCCH`,1),yt(`DCCH`,3),yt(`DTCH`,5),{id:`RACH`,tier:`tr`,x:0,label:`RACH`,full:`Random Access Channel`,ref:`TS 38.300 5.5`,desc:[`運べる control information は限られる。`,`衝突の可能性がある。`,`logical channel はつながらない（preamble だけを送る）。`]},{id:`UL-SCH`,tier:`tr`,x:2.6,label:`UL-SCH`,full:`Uplink Shared Channel`,ref:`TS 38.300 5.5`,desc:[`ビームフォーミングを使える。`,`送信電力と、場合により変調・符号化を変える動的リンクアダプテーションに対応する。`,`HARQ、動的・準静的なリソース割当に対応する。`],procs:[`srs`,`mux`]},{id:`UCI`,tier:`tr`,x:4.6,label:`UCI`,ctrl:!0,full:`Uplink Control Information`,ref:`TS 38.212 Table 4.1-2`,procs:[`harq`,`sr`,`csi`,`acsi`,`mux`],desc:[`transport channel ではなく PHY の control information（HARQ-ACK・SR・CSI）。`,`PUCCH で送るか、PUSCH があればそこに多重する。`,`手順のページで、HARQ-ACK・SR・CSI がどの手順のどこで送られるかをたどれる。`]},{id:`PRACH`,tier:`phy`,x:0,label:`PRACH`,full:`Physical Random Access Channel`,ref:`TS 38.211 6.3.3`,desc:[`random access の preamble を送る。`]},{id:`PUSCH`,tier:`phy`,x:2.6,label:`PUSCH`,full:`Physical Uplink Shared Channel`,ref:`TS 38.211 6.3.1`,href:`#/pusch/sim`,procs:[`srs`,`acsi`,`mux`],desc:[`UL-SCH を運ぶ。UCI を多重することもある。`,`シミュレータで、MCS・TBS から符号化・変調・プリコーディング・RE マッピング・OFDM 信号までを 1 スロット分たどれる。`]},{id:`PUCCH`,tier:`phy`,x:4.8,label:`PUCCH`,full:`Physical Uplink Control Channel`,ref:`TS 38.211 6.3.2`,href:`#/pucch/sim`,procs:[`harq`,`sr`,`csi`,`mux`],desc:[`UCI を運ぶ。フォーマット 0〜4。0 と 1 は 2 ビットまでの HARQ-ACK・SR を系列の巡回シフトや BPSK / QPSK で、2〜4 は CSI などをチャネル符号化（RM 符号・Polar）して送る。`,`シミュレータで、PUCCH resource と UCI から符号化・スクランブル・系列・拡散・DM-RS・RE マッピング・OFDM 信号までをフォーマットごとにたどれる。`]},{id:`SRS`,tier:`sig`,x:1,label:`SRS`,full:`Sounding Reference Signal`,ref:`TS 38.211 6.4.1.4`,href:`#/srs/sim`,procs:[`srs`],desc:[`uplink の channel を gNB が測るための reference signal。用途（usage）は beamManagement・codebook・nonCodebook・antennaSwitching。測位用の SRS もある。`,`txConfig が codebook / nonCodebook の PUSCH は、DCI の SRI が指す SRS リソースを基準にプリコーディングを決める（TS 38.214 6.1.1.1 / 6.1.1.2）。`,`シミュレータで、SRS resource の設定から系列・巡回シフト・周波数ホッピング・RE マッピング・OFDM 信号までをたどれる。`]},{id:`PT-RS`,tier:`sig`,x:2,label:`PT-RS`,full:`Phase-Tracking Reference Signal`,ref:`TS 38.211 6.4.1.2`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータで見る`,desc:[`PUSCH に付随し、位相雑音による共通位相誤差を追従するための reference signal。transform precoding の有無で系列と配置が違う。`,`PUSCH シミュレータで配置を確かめられる。`]},{id:`DM-RS`,tier:`sig`,x:3.7,label:`DM-RS`,full:`Demodulation Reference Signal`,ref:`TS 38.211 6.4.1.1 / 6.4.1.3`,href:`#/pusch/sim`,goLabel:`PUSCH シミュレータで見る`,desc:[`gNB が channel を推定して復調するための reference signal。PUSCH と PUCCH（フォーマット 1〜4。フォーマット 0 にはない）に付随する。`,`PUSCH の DM-RS は PUSCH シミュレータ、PUCCH の DM-RS は PUCCH シミュレータで系列と配置を確かめられる。`]}],edges:[[`RRC`,`SRB0`,J],[`RRC`,`SRB1`,J],[`RRC`,`SRB2`,J],[`RRC`,`SRB3-6`,J],[`SDAP`,`DRB`,`TS 38.300 6.5`],[`SRB0`,`CCCH`,J],[`SRB1`,`DCCH`,J],[`SRB2`,`DCCH`,J],[`SRB3-6`,`DCCH`,J],[`DRB`,`DTCH`,`TS 38.300 6.2.2`],[`CCCH`,`UL-SCH`,bt],[`DCCH`,`UL-SCH`,bt],[`DTCH`,`UL-SCH`,bt],[`RACH`,`PRACH`,`TS 38.212 Table 4.1-1`],[`UL-SCH`,`PUSCH`,`TS 38.212 Table 4.1-1`],[`UCI`,`PUCCH`,`TS 38.212 Table 4.1-2`],[`UCI`,`PUSCH`,`TS 38.212 Table 4.1-2`],[`DM-RS`,`PUSCH`,`TS 38.211 6.4.1.1`,`with`],[`DM-RS`,`PUCCH`,`TS 38.211 6.4.1.3`,`with`],[`PT-RS`,`PUSCH`,`TS 38.211 6.4.1.2`,`with`],[`SRS`,`PUSCH`,`TS 38.214 6.1.1`,`rel`]]},Ct=[{kind:`tier`,tier:`up`,name:`RRC / SDAP`,note:`L3 の制御（RRC）とユーザデータ（SDAP）`},{kind:`tier`,tier:`rb`,name:`Radio bearer`,note:`PDCP が RRC・SDAP に提供する`},{kind:`band`,name:`PDCP・RLC`,spec:`38.323・38.322`,note:`暗号化・完全性保護 / 分割・ARQ`},{kind:`tier`,tier:`log`,name:`Logical channel`,note:`MAC が RLC に提供する（何を送るか）`},{kind:`band`,name:`MAC`,spec:`38.321`,note:`多重化・HARQ・スケジューリング`},{kind:`tier`,tier:`tr`,name:`Transport channel`,note:`PHY が MAC に提供する（どう送るか）`},{kind:`band`,name:`PHY`,spec:`38.212・38.211`,note:`符号化・変調・リソースへのマッピング`},{kind:`tier`,tier:`phy`,name:`Physical channel`,note:`上位レイヤの情報を運ぶ RE の集まり`},{kind:`tier`,tier:`sig`,name:`Physical signal`,note:`上位レイヤの情報を運ばない。線は付随・関連する channel`}],wt={up:`Protocol`,rb:`Radio bearer`,log:`Logical channel`,tr:`Transport channel`,phy:`Physical channel`,sig:`Physical signal`},Tt=(e,t)=>`
  <button type="button" class="cm-node t-${t.tier}${t.ctrl?` ctrl`:``}"
    style="left:${(t.x+.5)/e.cols*100}%" data-id="${t.id}" title="${t.full}" aria-pressed="false">
    <span class="cm-abbr">${t.label}</span>
  </button>`;function Et(e){return Ct.map((t,n)=>{let r=n+1+ +(n>=1)+ +(n>=Ct.length-1);return t.kind===`band`?`<div class="cm-band" style="grid-row:${r}"><b>${t.name}</b><span class="cm-spec">TS ${t.spec}<br>${t.note}</span></div>`:`<div class="cm-axis" data-tier="${t.tier}" style="grid-row:${r}"><b>${t.name}</b><span>${t.note}</span></div>
      <div class="cm-row" style="grid-row:${r}">${e.nodes.filter(e=>e.tier===t.tier).map(t=>Tt(e,t)).join(``)}</div>`}).join(``)+`<svg class="cm-edges" aria-hidden="true"></svg>`}function Dt(){return new URLSearchParams(location.hash.split(`?`)[1]??``).get(`dir`)===`ul`?`ul`:`dl`}function Ot(e){document.title=`Protocol stack と channel — NR`,e.innerHTML=`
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
  </div>`;let t=e.querySelector(`.cm-stage`),n=e.querySelector(`.cm-detail`),r=e.querySelector(`.cm-seg`),i={dl:xt,ul:St},a={dl:`DL-SCH`,ul:`PUSCH`},o=i[Dt()];function s(e){let t=new Set([e]),n=new Set,r=(e,i)=>o.edges.forEach(([a,o],s)=>{let[c,l]=i?[a,o]:[o,a];c===e&&(n.add(s),t.has(l)||(t.add(l),r(l,i)))});return r(e,!0),r(e,!1),{nodes:t,edges:n}}function c(){let e=t.querySelector(`.cm-edges`),n=e.getBoundingClientRect();e.setAttribute(`viewBox`,`0 0 ${n.width} ${n.height}`);let r=e=>t.querySelector(`.cm-node[data-id="${e}"]`).getBoundingClientRect(),i={with:`付随`,rel:`関連`};e.innerHTML=o.edges.map(([e,t,a,s],c)=>{let l=r(e),u=r(t),d=o.nodes.find(t=>t.id===e)?.ctrl?` ctrl`:``,f=`<title>${e} → ${t}${s?`（${i[s]}）`:``}　${a}</title>`,p=`ln${d}${s?` k-${s}`:``}`,m=e=>e.left+e.width/2-n.left;if(Math.abs(l.top-u.top)<4){let e=u.left>l.left,t=(e?l.right:l.left)-n.left,r=(e?u.left:u.right)-n.left,i=l.top+l.height/2-n.top,a=e?-1:1;return`<path data-e="${c}" class="${p}" d="M${t},${i} L${r+a*6},${i}">${f}</path>
          <path data-e="${c}" class="head k-${s}" d="M${r+a*7},${i-4.5} L${r+a},${i} L${r+a*7},${i+4.5}"/>`}if(l.top>u.top){let e=m(l),t=l.top-n.top,r=m(u),i=u.bottom-n.top,a=(t+i)/2,o=s===`rel`?`<path data-e="${c}" class="head k-rel" d="M${r-4.5},${i+7} L${r},${i+1} L${r+4.5},${i+7}"/>`:`<circle data-e="${c}" class="dot" cx="${r}" cy="${i+2}" r="2.6"/>`;return`<path data-e="${c}" class="${p}" d="M${e},${t} C${e},${a} ${r},${a} ${r},${i+6}">${f}</path>${o}`}let h=m(l),g=l.bottom-n.top,_=m(u),v=u.top-n.top,y=(g+v)/2;return`<path data-e="${c}" class="${p}" d="M${h},${g} C${h},${y} ${_},${y} ${_},${v-6}">${f}</path>
        <path data-e="${c}" class="head" d="M${_-4.5},${v-7} L${_},${v-1} L${_+4.5},${v-7}"/>`}).join(``),l()}function l(e){let n=e??a[o.key],r=n?s(n):null;t.classList.toggle(`focus`,!!r),t.querySelectorAll(`.cm-node`).forEach(e=>{let t=e.dataset.id;e.classList.toggle(`hot`,!!r?.nodes.has(t)),e.classList.toggle(`sel`,t===a[o.key]),e.setAttribute(`aria-pressed`,String(t===a[o.key]))}),t.querySelectorAll(`.cm-edges [data-e]`).forEach(e=>e.classList.toggle(`hot`,!!r?.edges.has(+e.dataset.e)))}function u(){let e=o.nodes.find(e=>e.id===a[o.key]);if(!e){n.innerHTML=`<p class="cm-hint">channel や bearer を選ぶと、ここに説明が出る。</p>`;return}let t=t=>o.edges.filter(n=>n[3]===t&&(n[0]===e.id||n[1]===e.id)).map(t=>t[0]===e.id?t[1]:t[0]),r=o.edges.filter(t=>!t[3]&&t[1]===e.id).map(e=>e[0]),i=o.edges.filter(t=>!t[3]&&t[0]===e.id).map(e=>e[1]),s=t(`with`),c=t(`rel`);n.innerHTML=`
      <div class="cm-d-h t-${e.tier}">
        <span class="cm-d-tier">${e.ctrl?`Control information`:wt[e.tier]}・${o.title}</span>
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
      ${e.procs?`<div class="cm-procs"><span>手順</span>${e.procs.map(e=>`<a href="#/procedures?p=${e}">${pt[e]}<span aria-hidden="true">→</span></a>`).join(``)}</div>`:``}`}function d(e){o=i[e],r.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-checked`,String(t.dataset.dir===e))),t.dataset.dir=e,t.style.setProperty(`--cols`,String(o.cols)),t.innerHTML=Et(o),c(),u()}r.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-dir]`);t&&t.dataset.dir!==o.key&&(history.replaceState(null,``,`#/channels?dir=${t.dataset.dir}`),d(t.dataset.dir))}),t.addEventListener(`click`,e=>{let t=e.target.closest(`.cm-node`);t&&(a[o.key]=a[o.key]===t.dataset.id?null:t.dataset.id,l(),u())});let f=e=>e.target.closest(`.cm-node`)?.dataset.id;t.addEventListener(`pointerover`,e=>{let t=f(e);t&&l(t)}),t.addEventListener(`pointerleave`,()=>l()),t.addEventListener(`focusin`,e=>{let t=f(e);t&&l(t)}),t.addEventListener(`focusout`,()=>l()),d(o.key);let p=new ResizeObserver(()=>c());return p.observe(t),document.fonts?.ready.then(()=>c()),()=>p.disconnect()}var kt=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`usage`,url:`use`,path:`srs.usage`,type:`str`},{key:`rtype`,url:`rt`,path:`srs.resourceType`,type:`str`},{key:`tsrs`,url:`t`,path:`srs.periodicityAndOffset.T_SRS`,type:`int`},{key:`toff`,url:`to`,path:`srs.periodicityAndOffset.T_offset`,type:`int`},{key:`nports`,url:`ports`,path:`srs.nrofSRS_Ports`,type:`int`},{key:`ktc`,url:`comb`,path:`srs.transmissionComb.K_TC`,type:`int`},{key:`koff`,url:`co`,path:`srs.transmissionComb.combOffset`,type:`int`},{key:`ncs`,url:`cs`,path:`srs.transmissionComb.cyclicShift`,type:`int`},{key:`lofs`,url:`sp`,path:`srs.resourceMapping.startPosition`,type:`int`},{key:`nsym`,url:`ns`,path:`srs.resourceMapping.nrofSymbols`,type:`int`},{key:`rep`,url:`rf`,path:`srs.resourceMapping.repetitionFactor`,type:`int`},{key:`csrs`,url:`c`,path:`srs.freqHopping.c_SRS`,type:`int`},{key:`bsrs`,url:`b`,path:`srs.freqHopping.b_SRS`,type:`int`},{key:`bhop`,url:`bh`,path:`srs.freqHopping.b_hop`,type:`int`},{key:`nrrc`,url:`pos`,path:`srs.freqDomainPosition`,type:`int`},{key:`nshift`,url:`sh`,path:`srs.freqDomainShift`,type:`int`},{key:`gsh`,url:`gsh`,path:`srs.groupOrSequenceHopping`,type:`str`},{key:`seqid`,url:`id`,path:`srs.sequenceId`,type:`int`},{key:`nf`,url:`sfn`,path:`slot.n_f`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`}],At=Object.fromEntries(kt.map(e=>[e.key,e])),jt=new Map(kt.map(e=>[e.url,e])),Mt=()=>({bw:20,scs:30,ov:{}});function Nt(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function Pt(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))Nt(n,At[e].path,r);return n}function Ft(e,t,n,r){_(S(t,At[n].path),r)?delete e.ov[n]:e.ov[n]=r}var It=`#/srs/sim`;function Lt(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs));for(let n of kt){let r=e.ov[n.key];r!=null&&t.set(n.url,E(n.type,r))}let n=t.toString();return It+(n?`?${n}`:``)}function Rt(e){let t=Mt(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i);for(let[e,r]of n){let n=jt.get(e);if(!n)continue;let i=T(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var zt=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,Y=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button></div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,Bt=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,Vt=(e,t)=>`<select data-k="${e}">${t.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select>`,Ht=e=>Array.from({length:e},(e,t)=>t),Ut=[128,256,512,1024,2048,4096,8192],Wt=[1,2,4,5,8,10,16,20,32,40,64,80,160,320,640,1280,2560],Gt={2:8,4:12,8:6};function Kt(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="SRS のパラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${zt(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${Y(`grid`,`Grid 幅`,Bt(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${Y(`fft`,`FFT サイズ`,Vt(`fft`,Ut.map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      ${Y(`ofs`,`Grid の開始（offsetToCarrier）`,Bt(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`,hint:`BWP は carrier 全体とみなす（`+e(`N`)+`<sub>BWP</sub><sup>start</sup> = `+e(`N`)+`<sub>grid</sub><sup>start</sup>）。n<sub>shift</sub> との大小で k<sub>0</sub> の基準点が変わる`})}
    </section>

    <section>
      <h3>SRS-ResourceSet</h3>
      ${Y(`usage`,`usage`,Vt(`usage`,[[`codebook`,`codebook`],[`nonCodebook`,`nonCodebook`],[`antennaSwitching`,`antennaSwitching`],[`beamManagement`,`beamManagement`]]))}
      ${Y(`rtype`,`resourceType`,zt(`rtype`,[[`aperiodic`,`aperiodic`],[`semi-persistent`,`semi-persistent`],[`periodic`,`periodic`]]))}
      <div class="row2" id="period-row">
        ${Y(`tsrs`,`Periodicity`,Vt(`tsrs`,Wt.map(e=>[String(e),`sl${e}`])),{sym:`${e(`T`)}<sub>SRS</sub>`})}
        ${Y(`toff`,`Offset`,Vt(`toff`,[[`0`,`0`]]),{sym:`${e(`T`)}<sub>offset</sub>`})}
      </div>
    </section>

    <section>
      <h3>SRS-Resource: port と comb</h3>
      ${Y(`nports`,`nrofSRS-Ports`,zt(`nports`,[[`1`,`1`],[`2`,`2`],[`4`,`4`]]),{sym:`${e(`N`)}<sub>ap</sub><sup>SRS</sup>`})}
      ${Y(`ktc`,`transmissionComb`,zt(`ktc`,[[`2`,`n2`],[`4`,`n4`],[`8`,`n8（r17）`]]),{sym:`${e(`K`)}<sub>TC</sub>`})}
      <div class="row2">
        ${Y(`koff`,`combOffset`,Vt(`koff`,Ht(8).map(e=>[String(e),String(e)])),{sym:`${e(`k̄`)}<sub>TC</sub>`})}
        ${Y(`ncs`,`cyclicShift`,Vt(`ncs`,Ht(12).map(e=>[String(e),String(e)])),{sym:`${e(`n`)}<sub>SRS</sub><sup>cs</sup>`})}
      </div>
    </section>

    <section>
      <h3>SRS-Resource: symbol</h3>
      ${Y(`lofs`,`startPosition`,Vt(`lofs`,Ht(14).map(t=>[String(t),`${t}（${e(`l`)}<sub>0</sub> = ${13-t}）`.replace(/<[^>]+>/g,``)])),{sym:`${e(`l`)}<sub>offset</sub>`})}
      ${Y(`nsym`,`nrofSymbols`,zt(`nsym`,[1,2,4,8,10,12,14].map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>symb</sub><sup>SRS</sup>`})}
      ${Y(`rep`,`repetitionFactor`,zt(`rep`,[1,2,3,4,5,6,7,8,10,12,14].map(e=>[String(e),String(e)])),{sym:e(`R`)})}
      <div class="slot-strip" id="srs-strip" aria-hidden="true">${Ht(14).map(e=>`<i data-l="${e}">${e}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-s"></i>SRS</span><span><i class="ss-n"></i>使わない</span></div>
    </section>

    <section>
      <h3>SRS-Resource: 周波数</h3>
      ${Y(`csrs`,`c-SRS（Table 6.4.1.4.3-1 の行）`,Vt(`csrs`,Ht(64).map(e=>[String(e),String(e)])),{sym:`${e(`C`)}<sub>SRS</sub>`})}
      <div class="row2">
        ${Y(`bsrs`,`b-SRS`,zt(`bsrs`,Ht(4).map(e=>[String(e),String(e)])),{sym:`${e(`B`)}<sub>SRS</sub>`})}
        ${Y(`bhop`,`b-hop`,zt(`bhop`,Ht(4).map(e=>[String(e),String(e)])),{sym:`${e(`b`)}<sub>hop</sub>`})}
      </div>
      <div class="row2">
        ${Y(`nrrc`,`freqDomainPosition`,Bt(`nrrc`),{sym:`${e(`n`)}<sub>RRC</sub>`})}
        ${Y(`nshift`,`freqDomainShift`,Bt(`nshift`),{sym:`${e(`n`)}<sub>shift</sub>`})}
      </div>
      <div class="alloc" aria-hidden="true"><span id="srs-win" class="hop2"></span><span id="srs-bar"></span></div>
      <p class="fd-hint" id="bw-hint"></p>
    </section>

    <section>
      <h3>SRS-Resource: 系列</h3>
      ${Y(`gsh`,`groupOrSequenceHopping`,zt(`gsh`,[[`neither`,`neither`],[`groupHopping`,`groupHopping`],[`sequenceHopping`,`sequenceHopping`]]))}
      ${Y(`seqid`,`sequenceId`,Bt(`seqid`),{sym:`${e(`n`)}<sub>ID</sub><sup>SRS</sup>`,hint:`0〜1023`})}
    </section>

    <section>
      <h3>時刻</h3>
      <div class="row2">
        ${Y(`nf`,`SFN`,Bt(`nf`),{sym:`${e(`n`)}<sub>f</sub>`,hint:`0〜1023`})}
        ${Y(`nsf`,`Slot 番号`,Bt(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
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
  </form>`}function qt(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?S(i,At[e].path):null,s=Math.log2(r.scs/15),c=n.last?.derived??null,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v)}),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}, ${e(`C`)}<sub>SRS</sub> = ${i.srs.freqHopping.c_SRS}（収まる最大の ${e(`m`)}<sub>SRS,0</sub>）`:``;let d=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r)},f=Number(o(`ktc`))||2;d(`koff`,Ht(f).map(e=>[String(e),String(e)])),d(`ncs`,Ht(Gt[f]??8).map(e=>[String(e),String(e)])),d(`toff`,Ht(Number(o(`tsrs`))||1).map(e=>[String(e),String(e)]));let p=n.last?.bwTable,m=Number(o(`grid`))||0;p&&d(`csrs`,p.map((e,t)=>[String(t),`${t}: ${e[0]} / ${e[2]} / ${e[4]} / ${e[6]} RB`,e[0]>m]));let h=new Map,g=new Set(Object.values(At).map(e=>e.path)),_=[];for(let e of n.errors)g.has(e.field)?h.set(e.field,[...h.get(e.field)??[],e.message]):_.push(`${e.field}: ${e.message}`);let v=a(`#panel-err`);v.hidden=_.length===0,v.textContent=_.join(` / `);let y=c?.resourceMappingIe,b={nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,usage:`nonCodebook の SRS resource は 1 port（38.214 6.1.1.2）。それ以外は物理層の生成に違いはない`,rtype:`38.211 6.4.1.4.4。aperiodic は DCI でトリガーされた slot（ここでは今の slot）に送る`,lofs:`${e(`l`)}<sub>0</sub> = 13 − ${e(`l`)}<sub>offset</sub>（slot の最後から数える）。0〜5 は resourceMapping、6〜13 は resourceMapping-r16 / -r17`,nsym:y===17?`8 以上は resourceMapping-r17`:`1, 2, 4 は resourceMapping（Rel-15）。8〜14 は resourceMapping-r17`,rep:`${e(`R`)} ≤ ${e(`N`)}<sub>symb</sub><sup>SRS</sup> で割り切れる値。3 は repetitionFactor-v1730、5 以上は -r17`,ktc:`${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> = ${Gt[f]}（Table 6.4.1.4.2-1）`,nrrc:`0〜67。hopping なしでも `+e(`n`)+`<sub>b</sub> の初期位置を決める`,nshift:`0〜268 RB。${e(`N`)}<sub>BWP</sub><sup>start</sup> ≤ ${e(`n`)}<sub>shift</sub> なら CRB 0、それ以外は BWP の下端が基準${c?`（いまは ${c.refCrb0?`CRB 0`:`BWP の下端`}）`:``}`,bhop:`${e(`b`)}<sub>hop</sub> &lt; ${e(`B`)}<sub>SRS</sub> で周波数ホッピング${c?`（いまは${c.hoppingEnabled?`有効、1 周期 ${c.hoppingPeriod} 回`:`なし`}）`:``}`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=At[t],a=t in r.ov,s=n.bad[t]??h.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in b&&(u.innerHTML=b[t]),u.hidden=!!s||!u.innerHTML;let d=o(t),f=e.querySelector(`input, select`);f&&(f!==document.activeElement&&!(t in n.bad)&&(f.value=E(i.type,d)),f instanceof HTMLSelectElement&&![...f.options].some(e=>e.value===f.value)&&(f.add(new Option(`${d}（範囲外）`,String(d))),f.value=String(d))),e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===E(i.type,d))))}a(`#period-row`).hidden=o(`rtype`)===`aperiodic`,a(`.seg[data-k=nports]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=o(`usage`)===`nonCodebook`&&e.dataset.v!==`1`});let x=Number(o(`lofs`))||0,C=Number(o(`nsym`))||1,w=Number(o(`rep`))||1,T=13-x;a(`#srs-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l,n=t>=T&&t<T+C;e.className=n?`ss-s`:`ss-n`,n&&w<C&&(t-T)%w===0&&t>T&&e.classList.add(`hop-start`)});let D=a(`#srs-bar`),O=a(`#srs-win`),k=a(`#bw-hint`);if(c&&c.symbols.length&&m){let t=m*12,n=c.symbols[0].kGrid[0],r=Number(o(`nshift`))*12+c.kRef,i=(e,n,r)=>{e.style.left=`${Math.min(Math.max(n/t,0),1)*100}%`,e.style.width=`${Math.max(Math.min(r/t,1)*100,.8)}%`};i(O,r,c.m_SRS[0]*12),i(D,n,c.K_TC*(c.M_sc-1)+1),k.innerHTML=`${e(`m`)}<sub>SRS,${e(`b`)}</sub> = ${c.m_SRS.join(` / `)} RB、${e(`N`)}<sub>b</sub> = ${c.N_b.join(` / `)}。濃い帯 = ${e(`l`)} = ${c.symbols[0].l} の SRS、薄い帯 = ${e(`m`)}<sub>SRS,0</sub> の範囲`}else k.innerHTML=``;let A=[];if(c&&(A.push([`${e(`l`)}<sub>0</sub> / ${e(`N`)}<sub>symb</sub> / ${e(`R`)}`,`${c.l0} / ${c.N_symb} / ${c.R}`]),A.push([`${e(`M`)}<sub>sc,b</sub><sup>SRS</sup>`,`${c.M_sc}（${e(`m`)}<sub>SRS,${e(`B`)}</sub> = ${c.m_SRS[Number(o(`bsrs`))||0]} RB / ${e(`K`)}<sub>TC</sub> = ${c.K_TC}）`]),A.push([`この slot`,c.transmitted?`送る`:`送らない（候補 slot ではない）`]),A.push([`port`,c.ports.map(t=>`${t.p}: ${e(`n`)}<sup>cs</sup> ${t.n_cs_i}, ${e(`k`)}<sub>TC</sub> ${t.k_TC}`).join(`<br>`)]),A.push([`${e(`u`)} / ${e(`v`)}`,c.symbols.map(e=>`${e.u}/${e.v}`).join(`, `)]),A.push([`基準点`,c.refCrb0?`CRB 0`:`BWP の下端`]),A.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`])),n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;A.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`])}a(`#derived`).innerHTML=A.length?A.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var Jt=[[`res`,`${e(`l`)}<sub>0</sub>, ${e(`N`)}<sub>symb</sub>`,`SRS resource`],[`slot`,`${e(`T`)}<sub>SRS</sub>`,`Slot config.`],[`bw`,`${e(`m`)}<sub>SRS,b</sub>`,`Bandwidth`],[`hop`,`${e(`n`)}<sub>b</sub>`,`Freq. hopping`],[`seq`,`r`,`Sequence`],[`cs`,`α<sub>i</sub>`,`Cyclic shift`],[`map`,`${e(`a`)}<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],Yt=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `),Xt=e=>[...new Set(e)],Zt=[`--series-1`,`--series-2`,`--series-3`,`--series-4`];function Qt(e,t,n,r,i=`38.211`,a=``){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${a?`<span class="skip">${a}</span>`:``}<span class="cl">${i} ${r}</span></header>`}var $t=e=>`<sub>${e}</sub>`,en=t=>`${e(`m`)}${$t(`SRS,${t}`)}`,X=t=>`${e(`N`)}${$t(String(t))}`,tn={codebook:`codebook: gNB が SRS で上り channel を測り、PUSCH の TPMI（precoding 行列）を選ぶ（38.214 6.1.1.1）`,nonCodebook:`nonCodebook: UE が下りの CSI-RS から決めた precoder を SRS resource ごとに掛けて送り、gNB が SRI で選ぶ（38.214 6.1.1.2）。1 resource = 1 port`,antennaSwitching:`antennaSwitching: 下りの CSI 取得用。TDD の相反性で、UE の各受信アンテナから順に送る（38.214 6.2.1.2）`,beamManagement:`beamManagement: 上りの beam を選ぶため、resource ごとに別の空間フィルタで送る（38.214 6.2.1）`},nn={0:`resourceMapping（Rel-15）`,16:`resourceMapping-r16`,17:`resourceMapping-r17`};function rn(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var an=(e,t,n=0)=>[e.kGrid[n],e.kGrid[n]+t.K_TC*(t.M_sc-1)];function on({r:t,cfg:n}){let r=t.derived,i=n.srs,a=r.N_symb/r.R,o=Array.from({length:14},(e,t)=>{let n=t-r.l0,i=n>=0&&n<r.N_symb,a=i?Math.floor(n/r.R):-1;return`<i class="${i?`ss-s`:`ss-n`}${i&&n>0&&n%r.R===0?` hop-start`:``}" title="${i?`l' = ${n}（組 ${a}）`:``}">${t}</i>`}).join(``);return`
  <article class="st" id="res" aria-labelledby="res-h">
    ${Qt(`res`,`${e(`l`)}<sub>0</sub>`,`SRS resource`,`6.4.1.4.1`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        <p>SRS は UE が送る上りの参照信号で、gNB はこれで上りの channel を測る。データを載せないので、38.212 の符号化も変調もなく、系列を決めて RE に置くだけ。</p>
        <p class="note">${tn[i.usage]}</p>
        <p>1 つの SRS resource は ${e(`N`)}<sub>ap</sub><sup>SRS</sup> 個の antenna port と、slot の最後から数えた連続 ${e(`N`)}<sub>symb</sub><sup>SRS</sup> symbol でできている。</p>
        <p class="eq">${e(`l`)}<sub>0</sub> = ${e(`N`)}<sub>symb</sub><sup>slot</sup> − 1 − ${e(`l`)}<sub>offset</sub>, &nbsp;${e(`l`)}<sub>offset</sub> ≥ ${e(`N`)}<sub>symb</sub><sup>SRS</sup> − 1</p>
        <p class="eq-num">= 14 − 1 − ${i.resourceMapping.startPosition} = ${r.l0}、${e(`l`)} = ${r.l0}〜${r.l0+r.N_symb-1}</p>
        <dl class="vals">
          <dt>${e(`N`)}<sub>ap</sub><sup>SRS</sup></dt><dd>${r.N_ap}（port ${r.ports.map(e=>e.p).join(`, `)}）</dd>
          <dt>${e(`N`)}<sub>symb</sub><sup>SRS</sup></dt><dd>${r.N_symb}</dd>
          <dt>repetitionFactor ${e(`R`)}</dt><dd>${r.R}（${a} 組${r.R>1?`、${r.R} symbol ずつ同じ周波数`:``}）</dd>
          <dt>RRC の IE</dt><dd>${nn[r.resourceMappingIe]??`—`}</dd>
        </dl>
        <p class="note">port 番号 ${e(`p`)}<sub>${e(`i`)}</sub> = 1000 + ${e(`i`)}（usage ≠ nonCodebook。nonCodebook も 1 port なので 1000）。${e(`R`)} は周波数ホッピングの単位で、${e(`R`)} = ${e(`N`)}<sub>symb</sub><sup>SRS</sup> なら slot 内ではホップしない（38.214 6.2.1.1）。</p>
      </div>
      <div class="viz">
        <div class="slot-strip big" aria-label="slot 内の SRS symbol">${o}</div>
        <div class="legend strip-lg"><span><i class="ss-s"></i>SRS</span><span><i class="ss-n"></i>使わない（PUSCH・PUCCH など）</span></div>
        <p class="viz-cap">縦線は repetition の組（${e(`R`)} = ${r.R}）の区切り。同じ組の symbol は同じ周波数に置く</p>
      </div>
    </div>
  </article>`}function sn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=10*2**r.mu,o=i.resourceType===`aperiodic`,s=i.periodicityAndOffset?.T_SRS??1,c=i.periodicityAndOffset?.T_offset??0,l=a*n.slot.n_f+n.slot.n_sf-c,u=new Set(t.occasions.map(e=>e.n_f*a+e.n_sf)),d=[n.slot.n_f,(n.slot.n_f+1)%1024],f=(e,t)=>o?e===n.slot.n_f&&t===n.slot.n_sf:((a*e+t-c)%s+s)%s===0||u.has(e*a+t),p=d.map(e=>`<div class="frame-row"><span class="fr-l">SFN ${e}</span><div class="frame-cells n${a}">${Array.from({length:a},(t,r)=>`<i class="${f(e,r)?`on`:``}${e===n.slot.n_f&&r===n.slot.n_sf?` cur`:``}" title="n_f = ${e}, n_s,f = ${r}"></i>`).join(``)}</div></div>`).join(``),m=t.occasions.slice(0,6).map(e=>`${e.n_f}.${e.n_sf}`).join(`, `);return`
  <article class="st" id="slot" aria-labelledby="slot-h">
    ${Qt(`slot`,`${e(`T`)}<sub>SRS</sub>`,`Slot configuration`,`6.4.1.4.4`,`38.211`,r.transmitted?``:`この slot は送らない`)}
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
  </article>`}function cn({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.freqHopping.b_SRS,o=r.symbols[0],s=[0,1,2,3].map(t=>{let n=r.m_SRS[0]/r.m_SRS[t],i=o?o.n_b.slice(0,t+1).reduce((e,t,n)=>e+r.m_SRS[n]*t,0):0,s=t<=a?Math.round(i/r.m_SRS[t]):-1,c=Array.from({length:n},(e,n)=>`<i class="${n===s?`on`:``}" title="${t} 段目の ${n} 番目（${r.m_SRS[t]} RB）"></i>`).join(``);return`<div class="bw-row${t>a?` off`:``}"><span class="bw-l">${e(`b`)} = ${t}<small>${en(``)}= ${r.m_SRS[t]}, ${X(`b`)} = ${r.N_b[t]}</small></span><div class="bw-segs">${c}</div></div>`}).join(``),c=`<table class="tbl"><thead><tr><th>${e(`C`)}<sub>SRS</sub></th>${[0,1,2,3].map(e=>`<th>${en(e)}</th><th>${X(e)}</th>`).join(``)}</tr></thead>
    <tbody><tr><td>${i.freqHopping.c_SRS}</td>${[0,1,2,3].map(e=>`<td${e===a?` class="hl"`:``}>${r.m_SRS[e]}</td><td>${r.N_b[e]}</td>`).join(``)}</tr></tbody></table>`;return`
  <article class="st" id="bw" aria-labelledby="bw-h">
    ${Qt(`bw`,`${e(`m`)}<sub>SRS,b</sub>`,`SRS bandwidth configuration`,`6.4.1.4.3, Table 6.4.1.4.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p>帯域は木の形で決まる。${e(`C`)}<sub>SRS</sub> で表の行を選ぶと、全体 ${en(0)} RB を ${X(1)} 個、さらに ${X(2)} 個、${X(3)} 個に分ける段ができる。${e(`B`)}<sub>SRS</sub> の段の 1 区間が 1 回（1 symbol）に送る帯域。</p>
        ${c}
        <p class="eq">${e(`M`)}<sub>sc,${e(`b`)}</sub><sup>SRS</sup> = ${en(e(`b`))}${e(`N`)}<sub>sc</sub><sup>RB</sup> / ${e(`K`)}<sub>TC</sub>, &nbsp;${e(`b`)} = ${e(`B`)}<sub>SRS</sub></p>
        <p class="eq-num">= ${r.m_SRS[a]} · 12 / ${r.K_TC} = ${r.M_sc}（系列の長さ。comb なので ${e(`K`)}<sub>TC</sub> 本に 1 本の subcarrier を使う）</p>
        <p>区間の位置は段ごとの番号 ${e(`n`)}<sub>b</sub> で決まり、周波数の先頭は</p>
        <p class="eq">${e(`k`)}<sub>0</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> = ${e(`n`)}<sub>shift</sub>${e(`N`)}<sub>sc</sub><sup>RB</sup> + ${e(`k`)}<sub>TC</sub><sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup> + Σ<sub>${e(`b`)}=0</sub><sup>${e(`B`)}<sub>SRS</sub></sup> ${en(e(`b`))}${e(`N`)}<sub>sc</sub><sup>RB</sup>${e(`n`)}<sub>${e(`b`)}</sub></p>
        ${o?`<p class="eq-num">${e(`l`)} = ${o.l}: ${i.freqDomainShift}·12 + ${r.ports[0].k_TC} + ${o.n_offset_FH} = ${o.k0[0]}（${e(`n`)}<sub>b</sub> = ${o.n_b.join(`, `)}）</p>`:``}
        <p class="note">${e(`k`)}<sub>0</sub> の基準点は、${e(`N`)}<sub>BWP</sub><sup>start</sup> = ${r.N_grid_start} ${r.refCrb0?`≤`:`&gt;`} ${e(`n`)}<sub>shift</sub> = ${i.freqDomainShift} なので <b>${r.refCrb0?`CRB 0 の subcarrier 0`:`BWP の最下端`}</b>。${r.refCrb0&&r.N_grid_start?`grid の ${e(`k`)} は ${e(`k`)}<sub>0</sub> − ${r.N_grid_start}·12 = ${e(`k`)}<sub>0</sub> − ${-r.kRef}。`:``}${r.refCrb0?``:`${e(`n`)}<sub>shift</sub> は BWP から数える。`}</p>
      </div>
      <div class="viz">
        <div class="bw-tree" aria-label="帯域の木">${s}</div>
        <p class="viz-cap">濃い区間 = ${e(`l`)} = ${o?.l??`—`} の ${e(`n`)}<sub>b</sub> の組。${e(`B`)}<sub>SRS</sub> = ${a} より下の段は使わない（薄い）</p>
      </div>
    </div>
  </article>`}function ln({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.freqHopping,o=a.b_SRS,s=a.b_hop,c=i.resourceType===`aperiodic`,l=r.symbols.map(e=>`<tr><td>${e.l}</td><td>${e.n_SRS}</td>${e.n_b.map(e=>`<td>${e}</td>`).join(``)}<td>${e.n_offset_FH}</td><td>${e.kGrid[0]}</td></tr>`).join(``),u=i.periodicityAndOffset?.T_SRS??1,d=i.periodicityAndOffset?.T_offset??0,f=10*2**r.mu;return`
  <article class="st" id="hop" aria-labelledby="hop-h">
    ${Qt(`hop`,`${e(`n`)}<sub>b</sub>`,`Frequency hopping`,`6.4.1.4.3 / 38.214 6.2.1.1`,`38.211`,r.hoppingEnabled?``:`hopping なし`)}
    <div class="st-b wide">
      <div class="explain">
        ${r.hoppingEnabled?`<p>${e(`b`)}<sub>hop</sub> = ${s} &lt; ${e(`B`)}<sub>SRS</sub> = ${o} なので周波数ホッピングする。${e(`b`)}<sub>hop</sub> 段目までは固定、それより下の段の番号 ${e(`n`)}<sub>b</sub> が SRS を送るたびに変わり、${r.hoppingPeriod} 回で ${en(s)} = ${r.m_SRS[s]} RB を一巡する。狭い帯域ずつ送っても、何回かで広い帯域を測れる（電力を集中できる）。</p>`:`<p>${e(`b`)}<sub>hop</sub> = ${s} ≥ ${e(`B`)}<sub>SRS</sub> = ${o} なので周波数ホッピングしない。${e(`n`)}<sub>b</sub> は ${e(`n`)}<sub>RRC</sub> だけで決まり、毎回同じ帯域に送る。</p>`}
        <p class="eq">${e(`n`)}<sub>${e(`b`)}</sub> = ⌊4${e(`n`)}<sub>RRC</sub>/${en(e(`b`))}⌋ mod ${X(e(`b`))}${r.hoppingEnabled?`（${e(`b`)} ≤ ${e(`b`)}<sub>hop</sub>）, &nbsp;(${e(`F`)}<sub>${e(`b`)}</sub>(${e(`n`)}<sub>SRS</sub>) + ⌊4${e(`n`)}<sub>RRC</sub>/${en(e(`b`))}⌋) mod ${X(e(`b`))}（それ以外）`:``}</p>
        ${r.hoppingEnabled?`<p class="eq">${e(`F`)}<sub>${e(`b`)}</sub>(${e(`n`)}<sub>SRS</sub>) = (${X(e(`b`))}/2)⌊(${e(`n`)}<sub>SRS</sub> mod Π<sub>${e(`b`)}′=${e(`b`)}<sub>hop</sub></sub><sup>${e(`b`)}</sup>${X(e(`b`)+`′`)}) / Π<sub>${e(`b`)}′=${e(`b`)}<sub>hop</sub></sub><sup>${e(`b`)}−1</sup>${X(e(`b`)+`′`)}⌋ + ⌊(${e(`n`)}<sub>SRS</sub> mod Π<sup>${e(`b`)}</sup>) / 2Π<sup>${e(`b`)}−1</sup>⌋（${X(e(`b`))} 偶数）、⌊${X(e(`b`))}/2⌋⌊${e(`n`)}<sub>SRS</sub>/Π<sup>${e(`b`)}−1</sup>⌋（奇数）。積の中では ${X(e(`b`)+`<sub>hop</sub>`)} = 1</p>`:``}
        <p>${e(`n`)}<sub>SRS</sub> は SRS を送った回数（${e(`R`)} symbol の組ごとに 1 つ進む）。</p>
        <p class="eq">${c?`${e(`n`)}<sub>SRS</sub> = ⌊${e(`l`)}′/${e(`R`)}⌋（aperiodic: slot ごとに 0 から）`:`${e(`n`)}<sub>SRS</sub> = ((${e(`N`)}<sub>slot</sub><sup>frame,μ</sup>${e(`n`)}<sub>f</sub> + ${e(`n`)}<sub>s,f</sub><sup>μ</sup> − ${e(`T`)}<sub>offset</sub>)/${e(`T`)}<sub>SRS</sub>)(${e(`N`)}<sub>symb</sub><sup>SRS</sup>/${e(`R`)}) + ⌊${e(`l`)}′/${e(`R`)}⌋`}</p>
        ${c?``:`<p class="eq-num">= ((${f}·${n.slot.n_f} + ${n.slot.n_sf} − ${d})/${u})·${r.N_symb/r.R} + ⌊${e(`l`)}′/${r.R}⌋</p>`}
        <table class="tbl"><thead><tr><th>${e(`l`)}</th><th>${e(`n`)}<sub>SRS</sub></th>${Array.from({length:o+1},(t,n)=>`<th>${e(`n`)}<sub>${n}</sub></th>`).join(``)}<th>${e(`n`)}<sub>offset</sub><sup>FH</sup></th><th>grid の ${e(`k`)}</th></tr></thead><tbody>${l}</tbody></table>
        <p class="note">${e(`n`)}<sub>RRC</sub> = ${i.freqDomainPosition}（freqDomainPosition）。${c?`aperiodic は slot をまたいで続かないので、hop は slot 内の symbol 間（`+e(`R`)+` &lt; `+e(`N`)+`<sub>symb</sub><sup>SRS</sup>）だけ。`:`periodic / semi-persistent は slot をまたいで `+e(`n`)+`<sub>SRS</sub> が進む（inter-slot hopping）。`}</p>
      </div>
      <div class="viz">
        <figure><figcaption>${c?`この slot の SRS symbol ごとの帯域`:`今の slot から先の SRS slot（${t.occasions.length} 回）の帯域`}。縦 = grid の RB、薄い帯 = ${en(0)} の範囲</figcaption><div class="chart" id="c-hop"></div></figure>
      </div>
    </div>
  </article>`}function un({r:t,cfg:n}){let r=t.derived,i=n.srs,a=i.groupOrSequenceHopping,o=n.slot.n_sf,s=`${e(`n`)}<sub>s,f</sub><sup>μ</sup>${e(`N`)}<sub>symb</sub><sup>slot</sup> + ${e(`l`)}<sub>0</sub> + ${e(`l`)}′`,c=r.symbols.map((e,t)=>`<tr><td>${t}</td><td>${e.l}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td></tr>`).join(``),l=a===`groupHopping`?`<p>groupHopping: symbol ごとに系列グループ ${e(`u`)} が変わる。隣のセルの SRS と同じ系列が続かないようにする。</p>
       <p class="eq">${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> ${e(`c`)}(8(${s}) + ${e(`m`)})·2<sup>${e(`m`)}</sup>) mod 30, &nbsp;${e(`v`)} = 0</p>
       <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>SRS</sup> = ${i.sequenceId}（radio frame の先頭で初期化）、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${o}</p>`:a===`sequenceHopping`?`<p>sequenceHopping: ${e(`u`)} は固定で、${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> ≥ 6${e(`N`)}<sub>sc</sub><sup>RB</sup> = 72 のとき symbol ごとに系列番号 ${e(`v`)} が 0 / 1 に変わる${r.M_sc>=72?``:`（いまは ${r.M_sc} &lt; 72 なので ${e(`v`)} = 0）`}。</p>
         <p class="eq">${e(`f`)}<sub>gh</sub> = 0, &nbsp;${e(`v`)} = ${e(`c`)}(${s})</p>
         <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>SRS</sup> = ${i.sequenceId}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${o}</p>`:`<p class="eq-num">neither: ${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0 → ${e(`u`)} = ${i.sequenceId} mod 30 = ${i.sequenceId%30}（全 symbol 同じ）</p>`,u=Array.from({length:Math.min(3,t.r[0].length/2)},(n,r)=>`${e(`r`)}<sup>(1000)</sup>(${r}, 0) = ${de(t.r[0][2*r],t.r[0][2*r+1])}`).join(`<br>`);return`
  <article class="st" id="seq" aria-labelledby="seq-h">
    ${Qt(`seq`,`r`,`Sequence generation`,`6.4.1.4.2 → 5.2.2`)}
    <div class="st-b">
      <div class="explain">
        <p>系列は PUSCH の DFT-s-OFDM の DM-RS と同じ low-PAPR 系列 type 1（5.2.2）。振幅が一定で、自己相関が鋭い（Zadoff–Chu 系列とその仲間）。長さは comb の分だけ短い。</p>
        <p class="eq">${e(`r`)}<sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>(${e(`n`)}, ${e(`l`)}′) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α<sub>${e(`i`)}</sub>, δ)</sup>(${e(`n`)}), &nbsp;0 ≤ ${e(`n`)} ≤ ${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> − 1</p>
        <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub>(${e(`n`)}<sub>s,f</sub><sup>μ</sup>, ${e(`l`)}′) + ${e(`n`)}<sub>ID</sub><sup>SRS</sup>) mod 30, &nbsp;δ = log<sub>2</sub>${e(`K`)}<sub>TC</sub> = ${r.delta}</p>
        ${l}
        <table class="tbl"><thead><tr><th>${e(`l`)}′</th><th>${e(`l`)}</th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th></tr></thead><tbody>${c}</tbody></table>
        <dl class="vals"><dt>${e(`M`)}<sub>ZC</sub></dt><dd>${r.M_sc}（= ${e(`m`)}${e(`N`)}<sub>sc</sub><sup>RB</sup>/2<sup>δ</sup>）</dd><dt>基底系列</dt><dd>${r.M_sc>=36?`Zadoff–Chu、${e(`N`)}<sub>ZC</sub> = ${r.N_ZC}（${r.M_sc} 未満の最大の素数）を巡回拡張（5.2.2.1）`:r.M_sc===30?`5.2.2.2 の式（長さ 30）`:`Table 5.2.2.2-${{6:1,12:2,18:3,24:4}[r.M_sc]??`?`} の位相（5.2.2.2）`}</dd><dt>${e(`w`)}<sub>TDM</sub></dt><dd>1（ports8tdm は扱わない）</dd></dl>
        <p class="eq-num">${u}<br>…（port ごとに ${e(`N`)}<sub>symb</sub><sup>SRS</sup>·${e(`M`)}<sub>sc,b</sub><sup>SRS</sup> = ${Yt(r.N_symb*r.M_sc)} 点）</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">port ${r.ports[0].p} の ${e(`r`)}（全 symbol）。振幅は全点 1（単位円上）</p></div>
    </div>
  </article>`}function dn({r:t,cfg:n}){let r=t.derived,i=n.srs.transmissionComb,a=r.N_ap,o=r.n_cs_max,s=a===4&&o===6?`(${e(`n`)}<sub>SRS</sub><sup>cs</sup> + ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>⌊(${e(`p`)}<sub>${e(`i`)}</sub> − 1000)/2⌋ / (${e(`N`)}<sub>ap</sub><sup>SRS</sup>/2)) mod ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>`:`(${e(`n`)}<sub>SRS</sub><sup>cs</sup> + ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>(${e(`p`)}<sub>${e(`i`)}</sub> − 1000) / ${e(`N`)}<sub>ap</sub><sup>SRS</sup>) mod ${e(`n`)}<sub>SRS</sub><sup>cs,max</sup>`,c=r.ports.some(e=>e.k_TC!==i.combOffset),l=r.ports.map(e=>`<tr><td>${e.p}</td><td>${e.n_cs_i}</td><td>2π·${e.n_cs_i}/${o} = ${e.alpha.toFixed(3)}</td><td>${e.k_TC}</td></tr>`).join(``);return`
  <article class="st" id="cs" aria-labelledby="cs-h">
    ${Qt(`cs`,`α<sub>i</sub>`,`Cyclic shift と comb（port の分け方）`,`6.4.1.4.2, 6.4.1.4.3`)}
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
      <div class="viz"><div class="legend">${r.ports.map((e,t)=>`<span><i style="background:var(${Zt[t%4]})"></i>${e.p}</span>`).join(``)}</div><div class="chart" id="c-cs"></div><p class="viz-cap">|DFT(${e(`r`)}<sup>(${e(`p`)}<sub>${e(`i`)}</sub>)</sup>·${e(`r̄`)}<sup>*</sup>)|²（最初の symbol、横軸は ${e(`n`)}<sub>SRS</sub><sup>cs,${e(`i`)}</sup>/${e(`n`)}<sub>SRS</sub><sup>cs,max</sup> に当たる位置）。時間波形では 1 symbol の 1/${e(`K`)}<sub>TC</sub> の周期の中の巡回シフトになる</p></div>
    </div>
  </article>`}function fn({r:t},n){let r=t.derived,i=r.N_ap,a=`拡大: ${e(`k`)} = ${n.win[0]}〜${n.win[0]+n.win[1]-1}（RB ${Math.floor(n.win[0]/12)}〜${Math.floor((n.win[0]+n.win[1]-1)/12)}）`,o=i>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="antenna port">${r.ports.map((e,t)=>`<button type="button" role="radio" aria-checked="${n.port===t}" data-v="${t}">${e.p}</button>`).join(``)}</div>`:``,s=t.grid.kinds[Math.min(n.port,t.grid.kinds.length-1)].includes(5);return`
  <article class="st" id="map" aria-labelledby="map-h">
    ${Qt(`map`,`${e(`a`)}<sub>k,l</sub>`,`Mapping to physical resources`,`6.4.1.4.3`,`38.211`,r.transmitted?``:`送らない slot`)}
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
  </article>`}function pn({r:t,cfg:n},r){let i=t.derived,a=i.N_ap,o=Math.min(r.port,a-1),s=Xt(t.cpLengths),c=rn(t.ccdf[o],.001);return`
  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${Qt(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>PUSCH と同じく symbol ごとに IFFT して CP を付ける。SRS は low-PAPR 系列を comb に置くので、時間波形の PAPR は DFT-s-OFDM のデータより低い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)} + ${e(`k`)}<sub>0</sub> − ${e(`N`)}<sub>grid</sub><sup>size</sup>${e(`N`)}<sub>sc</sub><sup>RB</sup>/2)Δ${e(`f`)}(${e(`t`)} − ${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub> − ${e(`t`)}<sub>start,${e(`l`)}</sub>)</sup></p>
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${s.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${Yt(i.waveformLength)} サンプル</dd>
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
  </article>`}function mn(e,t){return[on(e),sn(e),cn(e),ln(e),un(e),dn(e),fn(e,t),pn(e,t)].join(`
`)}var hn=[`空き`,`この port の SRS`,``,``,``,`他の port の SRS（この port は 0）`];function gn(e,t){let n=Math.min(t,e.grid.ports.length-1);return{grid:e.grid.ports[n],kind:e.grid.kinds[n],nSc:e.grid.nSc,nSymb:e.grid.nSymb,names:hn,colors:[z(`--empty`),z(`--series-2`),z(`--empty`),z(`--empty`),z(`--empty`),z(`--empty`)],hatch:{5:z(`--series-2`)}}}function _n(e,{r:t,cfg:n},r=!1){let i=t.derived,a=t.occasions,o=[];a.forEach((e,t)=>e.symbols.forEach(e=>o.push({o:t,s:e})));let{ctx:s,w:c,h:l}=B(e,r?e.clientHeight||56:260),u=r?0:44,d=r?0:34,f=r?0:6,p=t.grid.nSc,m=r?1:6,h=Math.max(a.length-1,0),g=(c-u-m*h)/Math.max(o.length,1),_=l-d-f,v=e=>f+_-e/p*_,y=e=>u+e*g+o[e].o*m,b=n.srs.freqDomainShift*12+i.kRef;s.fillStyle=z(`--empty`),s.fillRect(u,f,c-u,_),s.fillStyle=`#F8DCCD`,s.fillRect(u,v(b+i.m_SRS[0]*12),c-u,v(b)-v(b+i.m_SRS[0]*12));let x=e=>a[e].n_f===n.slot.n_f&&a[e].n_sf===n.slot.n_sf;if(o.forEach(({o:e,s:t},n)=>{let[a,o]=an(t,i);s.fillStyle=z(`--series-2`),s.globalAlpha=x(e)||r?1:.75;let c=v(o+1),l=v(a);s.fillRect(y(n)+ +!r,c,Math.max(g-(r?0:2),1),Math.max(l-c,1.5))}),s.globalAlpha=1,r)return;s.font=`11px ${z(`--sans`)}`,s.fillStyle=z(`--ink-3`),s.textAlign=`right`;let S=p/12;for(let e of[0,Math.round(S/2),S])s.fillText(`RB ${e}`,u-6,Math.min(Math.max(v(e*12)+4,10),f+_));s.textAlign=`center`,a.forEach((e,t)=>{let n=o.findIndex(e=>e.o===t),r=e.symbols.length;if(n<0)return;let i=y(n)+r*g/2;s.fillStyle=x(t)?z(`--ink`):z(`--ink-3`);let c=Math.ceil(a.length/12);a.length===1?e.symbols.forEach((e,t)=>s.fillText(`l = ${e.l}`,y(n+t)+g/2,l-18)):(t%c===0||x(t))&&s.fillText(`${e.n_f}.${e.n_sf}`,i,l-18)}),s.fillStyle=z(`--ink-3`),s.fillText(a.length>1?`SFN.slot（SRS を送る slot）`:`symbol`,u+(c-u)/2,l-3),le(e,(e,t)=>{if(e<u||t>f+_||e<0)return null;let n=o.findIndex((t,n)=>e>=y(n)&&e<y(n)+g);if(n<0)return null;let{o:r,s}=o[n],[c,l]=an(s,i);return`<b>SFN ${a[r].n_f}, slot ${a[r].n_sf}, l = ${s.l}</b><span>n_SRS = ${s.n_SRS}、n_b = ${s.n_b.join(`, `)}</span><span>k = ${c}〜${l}（RB ${Math.floor(c/12)}〜${Math.floor(l/12)}）</span>`})}var vn=e=>z(e);function yn(e,t,n){let{r}=t,i=r.derived,a=t=>e.querySelector(`#${t}`);a(`t-res`).innerHTML=`<span class="th-t"><div class="mini-strip">${Array.from({length:14},(e,t)=>`<i class="${t>=i.l0&&t<i.l0+i.N_symb?`on`:``}"></i>`).join(``)}</div></span>`,a(`t-slot`).innerHTML=`<span class="th-t"><b>${i.transmitted?`送る`:`送らない`}</b><br><small>${i.resourceType}</small></span>`,a(`t-bw`).innerHTML=`<span class="th-t"><b>${i.m_SRS[t.cfg.srs.freqHopping.b_SRS]} RB</b><br><small>M<sub>sc</sub> ${i.M_sc}</small></span>`,_n(a(`t-hop`),t,!0),H(a(`t-seq`),r.r[0],{color:vn(`--series-2`),mini:!0}),a(`t-cs`).innerHTML=`<span class="th-t"><b>${i.N_ap} port</b><br><small>n<sup>cs</sup> ${i.ports.map(e=>e.n_cs_i).join(`,`)}</small></span>`,Se(a(`t-map`),gn(r,0),`kind`,n.win,()=>{},!0),he(a(`t-ofdm`),r.waveforms[0])}function bn(e,{r:t},n,r){let i=gn(t,n.port);Se(e.querySelector(`#c-g`),i,n.mode,n.win,r,!1,300),Ce(e.querySelector(`#c-gd`),i,n.mode,n.win,{h:300})}function xn(e,t,n,r){let{r:i,cfg:a}=t,o=i.derived,s=t=>e.querySelector(`#${t}`);_n(s(`c-hop`),t),H(s(`c-r`),i.r[0],{color:vn(`--series-2`),label:`r`});let c=o.M_sc;U(s(`c-cs`),{x:Float32Array.from({length:c},(e,t)=>t/c),xLabel:`巡回シフト（n_cs,i / n_cs,max）`,yLabel:`電力`,h:220,yMin:0,yMax:1,series:i.delay.map((e,t)=>({name:String(o.ports[t].p),color:vn(Zt[t%4]),y:e})),xFmt:e=>e.toFixed(2),yFmt:e=>e.toFixed(1)}),bn(e,t,n,r);let l=a.nFft,u=i.cpLengths,d=Math.min(n.port,i.waveforms.length-1),f=i.waveforms[d],p=i.psd[d],m=[],h=0;for(let e of u)m.push(h),h+=e+l;let[g,_]=n.sym<0?[0,f.length/2]:[m[n.sym],u[n.sym]+l],v=n.sym<0?u.map((e,t)=>[m[t],m[t]+e,`CP`]):[[0,u[n.sym],`CP`]],y=e=>Float32Array.from({length:_},(t,n)=>f[2*(g+n)+e]);U(s(`c-t`),{x:Float32Array.from({length:_},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:vn(`--series-1`),y:y(0)},{name:`Q`,color:vn(`--series-3`),y:y(1)}],bands:v,xFmt:e=>String(Math.round(e))}),U(s(`c-psd`),{x:Float32Array.from(p.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:vn(`--series-2`),y:p.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let b=i.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e),x=1e-4;U(s(`c-ccdf`),{x:b.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:x,yMax:1,series:i.ccdf.map((e,t)=>({name:String(o.ports[t].p),color:vn(Zt[t%4]),y:Float32Array.from(b.paprDb,(t,n)=>Math.max(e.prob[n]??0,x))})),xFmt:e=>e.toFixed(0)})}var Sn=60;function Cn(n){document.title=`SRS シミュレータ — NR PHY`,n.innerHTML=`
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
      ${Jt.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${r===0?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=Rt(location.hash),l=[],u=null,f=null,h=[],g={},v=!1,y=null,b=0,x=0,C=``,w=!1,E={mode:`kind`,win:[0,24],sym:-1,port:0},D=new Map;async function O(){let e=`${c.bw}/${c.scs}`;return D.has(e)||D.set(e,await m(c.bw,c.scs)),D.get(e)??null}let k=()=>h.length>0||Object.keys(g).length>0;function A(){i.querySelector(`.panel`)&&qt(i,{st:c,base:u,last:f?.r??null,errors:h,bad:g,table:l,busy:v,ms:y}),a.classList.toggle(`stale`,k()&&!!f),n.querySelector(`.path`)?.classList.toggle(`stale`,k()&&!!f),k()?(o.hidden=!1,o.textContent=f?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let j=null;function M(){j?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];j=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st`).forEach(e=>j.observe(e))}let N=()=>`拡大: ${e(`k`)} = ${E.win[0]}〜${E.win[0]+E.win[1]-1}（RB ${Math.floor(E.win[0]/12)}〜${Math.floor((E.win[0]+E.win[1]-1)/12)}）`,P=e=>{f&&(E.win=[Math.max(0,Math.min(e-12,f.r.grid.nSc-24)),24],F(!1))};function F(e=!0){if(!f)return;let t={r:f.r,cfg:f.cfg};if(e){let e=window.scrollY;a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=mn(t,E),M(),yn(n,t,E),xn(n,t,E,P),a.style.minHeight=``,Math.abs(window.scrollY-e)>=1&&window.scrollTo({top:e,behavior:`instant`})}else{let e=a.querySelector(`#gd-cap`);e&&(e.innerHTML=N()),bn(n,t,E,P)}}function I(e=Sn){v=!0,clearTimeout(x),x=window.setTimeout(ee,e),A()}async function ee(){let e=++b;v=!0;let n=await O();if(e!==b||w||!n&&(c.bw=20,c.scs=30,n=await O(),!n||e!==b))return;u=n;for(let e of kt)e.key in c.ov&&_(S(n,e.path),c.ov[e.key])&&delete c.ov[e.key];history.replaceState(null,``,Lt(c));let r=Pt(n,c),i=performance.now(),a;try{a=await p(r)}catch(e){if(e instanceof t)return;v=!1,h=[{field:``,message:`計算に失敗しました: ${e.message}`}],A();return}if(!(e!==b||w)){if(v=!1,y={worker:a.ms,total:performance.now()-i},a.result.ok){h=[],f={r:a.result,cfg:r};let e=a.result,t=e.derived.symbols[0]?.kGrid[0]??0,n=`${e.grid.nSc}/${t}`;n!==C&&(C=n,E.win=[Math.max(0,Math.min(t,e.grid.nSc-24)),24]),E.win=[Math.min(E.win[0],Math.max(0,e.grid.nSc-24)),Math.min(24,e.grid.nSc)],E.port>=e.derived.N_ap&&(E.port=0),A(),F()}else h=a.result.errors,A()}}function te(e){return e in c.ov?c.ov[e]:u?S(u,At[e].path):null}function L(e,t){if(!u)return;Ft(c,u,e,t),delete g[e];let n=(e,t)=>{Number(te(e))>=t&&(Ft(c,u,e,0),delete g[e])};if(e===`ktc`&&(n(`koff`,Number(t)),n(`ncs`,{2:8,4:12,8:6}[Number(t)]??8)),e===`tsrs`&&n(`toff`,Number(t)),e===`usage`&&t===`nonCodebook`&&(Ft(c,u,`nports`,1),delete g.nports),e===`nsym`){let e=Number(t);Number(te(`lofs`))<e-1&&Ft(c,u,`lofs`,e-1);let n=Number(te(`rep`));(n>e||e%n!==0)&&Ft(c,u,`rep`,e),delete g.lofs,delete g.rep}I()}function ne(e){Object.assign(c,e);for(let e of[`grid`,`fft`,`csrs`,`nshift`,`nsf`])delete c.ov[e],delete g[e];I(0)}function re(e){if(!u)return;let t=Pt(u,c),n=10*(t.carrier.subcarrierSpacing/15),r=1024*n,i=t.slot.n_f*n+t.slot.n_sf,a=t.srs.periodicityAndOffset,o=t.srs.resourceType===`aperiodic`||!a||!Wt.includes(a.T_SRS);for(let t=0;t<r&&(i=(i+e+r)%r,!(o||((i-a.T_offset)%a.T_SRS+a.T_SRS)%a.T_SRS===0));t++);Ft(c,u,`nf`,Math.floor(i/n)),Ft(c,u,`nsf`,i%n),delete g.nf,delete g.nsf,I(0)}let ie=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=T(At[n].type,t.value);`err`in r?(g[n]=r.err,A()):L(n,r.v)},ae=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)ne({bw:+t.value});else if(r===`wsym`)E.sym=+t.value,f&&xn(n,f,E,P);else if(r&&At[r]){let e=T(At[r].type,t.value);`v`in e&&L(r,e.v)}},R=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gport`)E.port=+r.dataset.v,F(!0);else if(e===`gmode`)E.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),F(!1);else if(e===`scs`)ne({scs:+r.dataset.v});else if(At[e]){let t=T(At[e].type,r.dataset.v);`v`in t&&L(e,t.v)}return}let i=t.closest(`[data-reset]`);if(i){let e=i.dataset.reset;delete c.ov[e],delete g[e],I(0);return}if(t.closest(`[data-act=next-occ]`)){re(1);return}if(t.closest(`[data-act=prev-occ]`)){re(-1);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let a=t.closest(`[data-go]`);a&&(e.preventDefault(),n.querySelector(`#${a.dataset.go}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))};s.addEventListener(`input`,ie),s.addEventListener(`change`,ae),n.addEventListener(`click`,R);let z=0,B=()=>{cancelAnimationFrame(z),z=requestAnimationFrame(()=>{f&&(yn(n,f,E),xn(n,f,E,P))})};return window.addEventListener(`resize`,B),(async()=>{l=await d(),w||(i.innerHTML=Kt(l),c=Rt(location.hash),u=await O(),w||(A(),await ee()))})(),()=>{w=!0,clearTimeout(x),cancelAnimationFrame(z),s.removeEventListener(`input`,ie),s.removeEventListener(`change`,ae),n.removeEventListener(`click`,R),window.removeEventListener(`resize`,B),j?.disconnect()}}var wn=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`ofs`,url:`ofs`,path:`carrier.offsetToCarrier`,type:`int`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`src`,url:`src`,path:`pucch.resourceSource`,type:`str`},{key:`rc`,url:`rc`,path:`pucch.common.pucch_ResourceCommon`,type:`int`},{key:`ncce0`,url:`cce`,path:`pucch.pdcch.n_CCE_0`,type:`int`},{key:`ncce`,url:`ncce`,path:`pucch.pdcch.N_CCE`,type:`int`},{key:`pri`,url:`pri`,path:`pucch.pdcch.deltaPRI`,type:`int`},{key:`prb`,url:`prb`,path:`pucch.resource.startingPRB`,type:`int`},{key:`hop`,url:`hop`,path:`pucch.resource.intraSlotFrequencyHopping`,type:`bool`},{key:`prb2`,url:`prb2`,path:`pucch.resource.secondHopPRB`,type:`nint`},{key:`start`,url:`st`,path:`pucch.resource.startingSymbolIndex`,type:`int`},{key:`nsym`,url:`ns`,path:`pucch.resource.nrofSymbols`,type:`int`},{key:`ics`,url:`ics`,path:`pucch.resource.initialCyclicShift`,type:`int`},{key:`occ`,url:`occ`,path:`pucch.resource.timeDomainOCC`,type:`int`},{key:`nprb`,url:`nprb`,path:`pucch.resource.nrofPRBs`,type:`int`},{key:`occl`,url:`occl`,path:`pucch.resource.occ_Length`,type:`int`},{key:`occi`,url:`occi`,path:`pucch.resource.occ_Index`,type:`int`},{key:`mcr`,url:`mcr`,path:`pucch.formatConfig.maxCodeRate`,type:`nint`},{key:`adm`,url:`adm`,path:`pucch.formatConfig.additionalDMRS`,type:`bool`},{key:`pi2`,url:`pi2`,path:`pucch.formatConfig.pi2BPSK`,type:`bool`},{key:`gh`,url:`gh`,path:`pucch.common.pucch_GroupHopping`,type:`str`},{key:`hid`,url:`hid`,path:`pucch.common.hoppingId`,type:`nint`},{key:`nid`,url:`nid`,path:`pucch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`sid0`,url:`sid0`,path:`pucch.scramblingID0`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`ack`,url:`ack`,path:`uci.harqAck`,type:`str`},{key:`sr`,url:`sr`,path:`uci.sr`,type:`str`},{key:`csil`,url:`csi`,path:`uci.csi.length`,type:`int`},{key:`csis`,url:`cseed`,path:`uci.csi.seed`,type:`int`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`}],Tn=Object.fromEntries(wn.map(e=>[e.key,e])),En=new Map(wn.map(e=>[e.url,e])),Dn=()=>({bw:20,scs:30,fmt:2,ov:{}}),On=[`prb2`,`start`,`nsym`,`ics`,`occ`,`nprb`,`occl`,`occi`,`ack`,`sr`,`csil`,`mcr`,`adm`,`pi2`];function kn(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function An(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))kn(n,Tn[e].path,r);return n}function jn(e,t,n,r){_(S(t,Tn[n].path),r)?delete e.ov[n]:e.ov[n]=r}var Mn=`#/pucch/sim`;function Nn(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.fmt!==2&&t.set(`fmt`,String(e.fmt));for(let n of wn){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nint`||n.type===`nstr`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):E(n.type,r)))}let n=t.toString();return Mn+(n?`?${n}`:``)}function Pn(e){let t=Dn(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`)),a=Number(n.get(`fmt`)??2);Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),[0,1,2,3,4].includes(a)&&(t.fmt=a);for(let[e,r]of n){let n=En.get(e);if(!n)continue;let i=T(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var Fn=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,Z=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button></div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,Q=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,In=(e,t)=>`<select data-k="${e}">${t.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select>`,Ln=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),Rn=[[`0`,`なし`],[`1`,`あり`]],zn=[128,256,512,1024,2048,4096,8192],Bn=[`0.08`,`0.15`,`0.25`,`0.35`,`0.45`,`0.60`,`0.80`],Vn=[[0,12,2,`0`,`0, 3`],[0,12,2,`0`,`0, 4, 8`],[0,12,2,`3`,`0, 4, 8`],[1,10,4,`0`,`0, 6`],[1,10,4,`0`,`0, 3, 6, 9`],[1,10,4,`2`,`0, 3, 6, 9`],[1,10,4,`4`,`0, 3, 6, 9`],[1,4,10,`0`,`0, 6`],[1,4,10,`0`,`0, 3, 6, 9`],[1,4,10,`2`,`0, 3, 6, 9`],[1,4,10,`4`,`0, 3, 6, 9`],[1,0,14,`0`,`0, 6`],[1,0,14,`0`,`0, 3, 6, 9`],[1,0,14,`2`,`0, 3, 6, 9`],[1,0,14,`4`,`0, 3, 6, 9`],[1,0,14,`⌊N/4⌋`,`0, 3, 6, 9`]];function Hn(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="PUCCH のパラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>Carrier</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">Channel bandwidth</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${Fn(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${Z(`grid`,`Grid 幅`,Q(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${Z(`fft`,`FFT サイズ`,In(`fft`,zn.map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
      <div class="row2">
        ${Z(`ofs`,`offsetToCarrier`,Q(`ofs`),{sym:`${e(`N`)}<sub>grid</sub><sup>start</sup>`})}
        ${Z(`pci`,`PCI`,Q(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
      </div>
    </section>

    <section>
      <h3>PUCCH resource</h3>
      ${Z(`src`,`決め方`,Fn(`src`,[[`dedicated`,`PUCCH-Resource`],[`common`,`pucch-ResourceCommon`]]))}
      <div class="fd" data-pre="fmt"><div class="fd-h"><span class="fd-l">format</span></div>
        ${Fn(`fmt`,[0,1,2,3,4].map(e=>[String(e),String(e)]))}<p class="fd-hint" id="fmt-hint"></p></div>
      <div data-show="common">
        ${Z(`rc`,`pucch-ResourceCommon（Table 9.2.1-1 の行）`,In(`rc`,Vn.map((e,t)=>[String(t),`${t}: format ${e[0]}, symbol ${e[1]}〜${e[1]+e[2]-1}, offset ${e[3]}`])))}
        <div class="row2">
          ${Z(`ncce0`,`最初の CCE`,Q(`ncce0`),{sym:`${e(`n`)}<sub>CCE,0</sub>`})}
          ${Z(`ncce`,`CORESET の CCE 数`,Q(`ncce`),{sym:`${e(`N`)}<sub>CCE</sub>`})}
        </div>
        ${Z(`pri`,`PUCCH resource indicator`,In(`pri`,Ln(0,7).map(e=>[String(e),String(e)])),{sym:`Δ<sub>PRI</sub>`})}
      </div>
      <div data-show="dedicated">
        <div class="row2">
          ${Z(`prb`,`startingPRB`,Q(`prb`))}
          ${Z(`prb2`,`secondHopPRB`,Q(`prb2`))}
        </div>
        ${Z(`hop`,`intraSlotFrequencyHopping`,Fn(`hop`,Rn))}
        <div class="row2">
          ${Z(`start`,`startingSymbolIndex`,In(`start`,Ln(0,13).map(e=>[String(e),String(e)])),{sym:`${e(`l`)}′`})}
          ${Z(`nsym`,`nrofSymbols`,In(`nsym`,Ln(1,14).map(e=>[String(e),String(e)])),{sym:`${e(`N`)}<sub>symb</sub><sup>PUCCH</sup>`})}
        </div>
        <div class="row2" data-show="f01">
          ${Z(`ics`,`initialCyclicShift`,In(`ics`,Ln(0,11).map(e=>[String(e),String(e)])),{sym:`${e(`m`)}<sub>0</sub>`})}
          ${Z(`occ`,`timeDomainOCC`,In(`occ`,Ln(0,6).map(e=>[String(e),String(e)])),{sym:e(`i`)})}
        </div>
        <div data-show="f23">${Z(`nprb`,`nrofPRBs`,In(`nprb`,Ln(1,16).map(e=>[String(e),String(e)])),{sym:`${e(`M`)}<sub>RB</sub><sup>PUCCH</sup>`})}</div>
        <div class="row2" data-show="f4">
          ${Z(`occl`,`occ-Length`,Fn(`occl`,[[`2`,`n2`],[`4`,`n4`]]),{sym:`${e(`N`)}<sub>SF</sub>`})}
          ${Z(`occi`,`occ-Index`,Fn(`occi`,Ln(0,3).map(e=>[String(e),`n${e}`])),{sym:e(`n`)})}
        </div>
      </div>
      <div class="slot-strip" id="pucch-strip" aria-hidden="true">${Ln(0,13).map(e=>`<i data-l="${e}">${e}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ps-u"></i>UCI</span><span><i class="ps-d"></i>DM-RS</span><span><i class="ps-n"></i>使わない</span></div>
    </section>

    <section data-show="f234">
      <h3>PUCCH-FormatConfig</h3>
      ${Z(`mcr`,`maxCodeRate`,In(`mcr`,[[``,`なし（nrofPRBs をすべて使う）`],...Bn.map((e,t)=>[String(t),`${t}: ${e}`])]),{sym:e(`r`)})}
      <div class="row2" data-show="f34">
        ${Z(`adm`,`additionalDMRS`,Fn(`adm`,Rn))}
        ${Z(`pi2`,`pi2BPSK`,Fn(`pi2`,Rn))}
      </div>
    </section>

    <section>
      <h3>UCI</h3>
      ${Z(`ack`,`HARQ-ACK`,Q(`ack`,`例: 10`),{sym:`${e(`O`)}<sup>ACK</sup>`})}
      ${Z(`sr`,`SR`,Q(`sr`,`空 = SR の機会なし`),{sym:`${e(`O`)}<sup>SR</sup>`})}
      <div class="row2" data-show="f234">
        ${Z(`csil`,`CSI のビット数`,Q(`csil`),{sym:`${e(`O`)}<sup>CSI</sup>`})}
        ${Z(`csis`,`CSI の乱数の種`,Q(`csis`))}
      </div>
    </section>

    <section>
      <h3>系列とスクランブル</h3>
      ${Z(`gh`,`pucch-GroupHopping`,Fn(`gh`,[[`neither`,`neither`],[`enable`,`enable`],[`disable`,`disable`]]))}
      <div class="row2">
        ${Z(`hid`,`hoppingId`,Q(`hid`,`空 = PCI`),{sym:`${e(`n`)}<sub>ID</sub>`})}
        ${Z(`nsf`,`Slot 番号`,Q(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
      </div>
      <div class="row2" data-show="f234">
        ${Z(`nid`,`dataScramblingIdentityPUSCH`,Q(`nid`,`空 = PCI`),{sym:`${e(`n`)}<sub>ID</sub>`})}
        ${Z(`rnti`,`C-RNTI`,Q(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
      </div>
      <div data-show="f2">${Z(`sid0`,`scramblingID0（DM-RS）`,Q(`sid0`,`空 = PCI`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}</div>
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}function Un(e,t){return e(`src`)===`common`?Vn[Number(e(`rc`))||0]?.[0]??0:t.fmt}function Wn(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?S(i,Tn[e].path):null,s=Math.log2(r.scs/15),c=n.last?.derived??null,l=o(`src`)===`common`,u=Un(o,r),d=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),f=a(`select[data-k=bw]`);f.value=String(r.bw),f.querySelectorAll(`option`).forEach(e=>{e.disabled=!d(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!d(r.bw,+e.dataset.v)}),a(`.seg[data-k=fmt]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===u)),e.disabled=l}),a(`#fmt-hint`).innerHTML=l?`共通の resource では format は Table 9.2.1-1 の行で決まる（いまは format ${u}）`:[`1〜2 symbol、HARQ-ACK / SR 2 ビットまで。系列の巡回シフトだけで送る`,`4〜14 symbol、HARQ-ACK / SR 2 ビットまで。BPSK / QPSK の 1 シンボルを系列に掛けて時間方向に拡散`,`1〜2 symbol、3 ビット以上（UCI を符号化）。QPSK を OFDM のまま置く`,`4〜14 symbol、3 ビット以上。DFT-s-OFDM（transform precoding）`,`4〜14 symbol、3 ビット以上。1 PRB に OCC で複数 UE を多重する DFT-s-OFDM`][u],a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let p=e=>({common:l,dedicated:!l,f01:u<=1,f23:u===2||u===3,f4:u===4,f234:u>=2,f34:u>=3,f2:u===2})[e];t.querySelectorAll(`[data-show]`).forEach(e=>{e.hidden=!p(e.dataset.show)}),a(`[data-fd=occ]`).hidden=u!==1,a(`[data-fd=prb2]`).hidden=o(`hop`)!==!0;let m=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r)};m(`nsym`,(u===0||u===2?Ln(1,2):Ln(4,14)).map(e=>[String(e),String(e)]));let h=Number(o(`nsym`))||1;m(`start`,Ln(0,u===0||u===2?13:10).map(e=>[String(e),String(e),e+h>14])),m(`nprb`,Ln(1,16).map(e=>[String(e),String(e),u===3&&![1,2,3,4,5,6,8,9,10,12,15,16].includes(e)])),a(`.seg[data-k=occi]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.disabled=+e.dataset.v>=(Number(o(`occl`))||2)});let g=new Map,_=e=>e.replace(/^pucch\.resource\.format\d\./,`pucch.resource.`),v=new Set(Object.values(Tn).map(e=>e.path)),y={uci:`uci.harqAck`,"uci.csi":`uci.csi.length`,"pucch.n_CCE_0":`pucch.pdcch.n_CCE_0`,"pucch.N_CCE":`pucch.pdcch.N_CCE`,"pucch.deltaPRI":`pucch.pdcch.deltaPRI`,"pucch.formatConfig.maxCodeRate":`pucch.formatConfig.maxCodeRate`},b=[];for(let e of n.errors){let t=_(e.field);!v.has(t)&&y[t]&&(t=y[t]),t===`uci.harqAck`&&e.field===`uci`&&u>=2&&(t=`uci.csi.length`),v.has(t)?g.set(t,[...g.get(t)??[],e.message]):b.push(`${e.field}: ${e.message}`)}let x=a(`#panel-err`);x.hidden=b.length===0,x.textContent=b.join(` / `);let C={nsf:`0〜${10*2**s-1}。group / sequence hopping と cyclic shift hopping、DM-RS の系列が slot で変わる`,src:l?`PUCCH-Config が無い初期アクセス（Msg4 の HARQ-ACK など）。38.213 9.2.1`:`専用の PUCCH-Resource（PUCCH-Config）。resource set と PRI での選択は済んでいるとする`,ack:u<=1?`0〜2 ビット（"" で HARQ-ACK なし）`:`HARQ-ACK のビット（a の先頭）`,sr:u<=1?`"" = SR の機会なし、"1" = positive、"0" = negative`:`⌈log₂(K+1)⌉ ビットの SR フィールド（HARQ-ACK の後ろ）`,prb:`BWP の中の PRB 番号（BWP = carrier）`,hop:`1 つ目の hop は ⌊N/2⌋ symbol（38.211 6.3.2.1）`,gh:`neither: 固定、enable: group hopping（u）、disable: sequence hopping（v）`,mcr:`38.213 9.2.3 / 9.2.5: format 2 / 3 は、この符号化率に収まる最小の PRB 数 M<sub>RB,min</sub> だけ使う`,ncce0:l?`${e(`r`)}<sub>PUCCH</sub> = ⌊2${e(`n`)}<sub>CCE,0</sub>/${e(`N`)}<sub>CCE</sub>⌋ + 2Δ<sub>PRI</sub>${c&&c.common?` = ${c.r_PUCCH}`:``}`:``};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=Tn[t],a=t in r.ov,s=n.bad[t]??g.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in C&&(u.innerHTML=C[t]),u.hidden=!!s||!u.innerHTML;let d=o(t),f=e.querySelector(`input, select`);f&&(f!==document.activeElement&&!(t in n.bad)&&(f.value=E(i.type,d)),f instanceof HTMLSelectElement&&![...f.options].some(e=>e.value===f.value)&&(f.add(new Option(`${d}（範囲外）`,String(d))),f.value=String(d))),e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===E(i.type,d))))}let w=c?c.startSymbol:Number(o(`start`))||0,T=c?c.nSymb:h,D=new Set;c&&c.symbols.forEach(e=>{e.dmrs&&D.add(e.lSlot)}),a(`#pucch-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l,n=t>=w&&t<w+T;e.className=n?D.has(t)?`ps-d`:`ps-u`:`ps-n`,n&&c&&c.nHop0<c.nSymb&&t===w+c.nHop0&&e.classList.add(`hop-start`)});let O=[];if(c&&(O.push([`format`,`${c.format}${c.common?`（Table 9.2.1-1 の行 ${c.commonIndex}）`:``}`]),O.push([`PRB（hop 1 / 2）`,c.nHop0<c.nSymb?`${c.prb[0]} / ${c.prb[1]}`:String(c.prb[0])]),O.push([`${e(`l`)}′ / ${e(`N`)}<sub>symb</sub>`,`${c.startSymbol} / ${c.nSymb}`]),c.format<=1&&O.push([`${e(`m`)}<sub>0</sub> / ${e(`m`)}<sub>cs</sub>`,`${c.m0} / ${c.m_cs}`]),c.format>=2&&(O.push([`${e(`M`)}<sub>RB</sub>`,`${c.nPrb}${c.nPrb===c.nPrbConfigured?``:`（nrofPRBs ${c.nPrbConfigured}）`}`]),O.push([`${e(`A`)} / ${e(`E`)}<sub>tot</sub>`,`${n.last.coding.A} / ${c.E_tot}`]),O.push([`符号`,n.last.coding.polar?`Polar（${e(`C`)} = ${n.last.coding.C}）`:n.last.coding.A<=2?`繰り返し`:`(32, K) 符号`])),O.push([`送信`,c.transmit?`する`:`しない（送る UCI が無い）`]),O.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`])),n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;O.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`])}a(`#derived`).innerHTML=O.length?O.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var Gn=[[`res`,`PRB`,`PUCCH resource`],[`uci`,e(`a`),`UCI`],[`code`,e(`g`),`Channel coding`],[`scr`,e(`d`),`Scrambling・Mod.`],[`seq`,`α<sub>l</sub>`,`Sequence`],[`spr`,e(`z`),`Spreading・TP`],[`dmrs`,e(`r`),`DM-RS`],[`map`,`${e(`a`)}<sub>k,l</sub>`,`RE mapping`],[`ofdm`,`s(t)`,`OFDM signal`]],Kn=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `),qn=e=>`<sub>${e}</sub>`,Jn=[`format 0`,`format 1`,`format 2`,`format 3`,`format 4`];function $(e,t,n,r,i=`38.211`,a=``){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${a?`<span class="skip">${a}</span>`:``}<span class="cl">${i} ${r}</span></header>`}function Yn(e,t,n,r,i,a,o){return`
  <article class="st skipped" id="${e}" aria-labelledby="${e}-h">
    ${$(e,t,n,r,i,`${Jn[a]} では使わない`)}
    <div class="st-b one"><div class="explain"><p>${o}</p></div></div>
  </article>`}function Xn(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}function Zn(e,t,n=()=>``,r=32,i=0){let a=Math.min(t.length,i+r);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from({length:Math.max(a-i,0)},(e,r)=>{let a=i+r,o=t[a],s=o===3?`y`:o===2?`x`:String(o);return`<i class="${o===1?`one`:``}${o>=2?` ph`:``} ${n(a,o)}">${s}</i>`}).join(``)}</span></div>`}var Qn=(e,t=32)=>e>t?`<p class="viz-cap">先頭 ${t} 個（全 ${Kn(e)} 個）</p>`:``;function $n({r:t}){let n=t.derived,r=n.format,i=n.nHop0<n.nSymb,a=[[`0`,`1 – 2`,`≤ 2`],[`1`,`4 – 14`,`≤ 2`],[`2`,`1 – 2`,`> 2`],[`3`,`4 – 14`,`> 2`],[`4`,`4 – 14`,`> 2`]].map((e,t)=>`<tr${t===r?` class="hl"`:``}><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td></tr>`).join(``),o=n.common?`
        <p>PUCCH-Config がまだ無い初期アクセスでは、SIB1 の <i>pucch-ResourceCommon</i> が Table 9.2.1-1 の行を選び、DCI の PRI と PDCCH の最初の CCE から 16 個の resource の 1 つを決める。</p>
        <p class="eq">${e(`r`)}<sub>PUCCH</sub> = ⌊2${e(`n`)}<sub>CCE,0</sub>/${e(`N`)}<sub>CCE</sub>⌋ + 2Δ<sub>PRI</sub> = ${n.r_PUCCH}</p>
        <p class="eq">${n.r_PUCCH<8?`1 つ目の hop の PRB = ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> + ⌊${e(`r`)}<sub>PUCCH</sub>/${e(`N`)}<sub>CS</sub>⌋、2 つ目 = ${e(`N`)}<sub>BWP</sub><sup>size</sup> − 1 − ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> − ⌊${e(`r`)}<sub>PUCCH</sub>/${e(`N`)}<sub>CS</sub>⌋`:`1 つ目の hop の PRB = ${e(`N`)}<sub>BWP</sub><sup>size</sup> − 1 − ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> − ⌊(${e(`r`)}<sub>PUCCH</sub> − 8)/${e(`N`)}<sub>CS</sub>⌋、2 つ目 = ${e(`RB`)}<sub>BWP</sub><sup>offset</sup> + ⌊(${e(`r`)}<sub>PUCCH</sub> − 8)/${e(`N`)}<sub>CS</sub>⌋`}</p>
        <p class="eq-num">行 ${n.commonIndex}: format ${r}、symbol ${n.startSymbol}〜${n.startSymbol+n.nSymb-1}、${e(`RB`)}<sub>BWP</sub><sup>offset</sup> = ${n.rbOffset}、initial CS の組 {${n.csSet.join(`, `)}}（${e(`N`)}<sub>CS</sub> = ${n.N_CS}）→ PRB ${n.prb[0]} / ${n.prb[1]}、${e(`m`)}<sub>0</sub> = ${n.m0}</p>
        <p class="note">${n.r_PUCCH<8?`⌊r/8⌋ = 0 は下端から上端へ`:`⌊r/8⌋ = 1 は上端から下端へ`} hop する。共通の resource は interlace なしなら常に周波数ホッピング、OCC は index 0。</p>`:`<p>専用の <i>PUCCH-Resource</i> が PRB・symbol・format のパラメータを持つ。DCI の PRI で resource set の中から 1 つを選ぶ手順（9.2.3）は済んでいるとして、選ばれた resource を使う。</p>`;return`
  <article class="st" id="res" aria-labelledby="res-h">
    ${$(`res`,`PRB`,`PUCCH resource`,`9.2.1, 9.2.2 / 38.211 6.3.2.1`,`38.213`)}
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
  </article>`}function er({r:t}){let n=t.derived,r=n.format,i=n.harqAck.join(``),a=n.sr.join(``);if(r===0){let t=n.sr.length===1&&n.sr[0]===1,r=n.O_ACK===0?``:n.O_ACK===1?`<table class="tbl"><thead><tr><th>HARQ-ACK</th><th>0</th><th>1</th></tr></thead><tbody><tr><td>${e(`m`)}<sub>cs</sub>${t?`（positive SR）`:``}</td><td>${t?3:0}</td><td>${t?9:6}</td></tr></tbody></table>`:`<table class="tbl"><thead><tr><th>HARQ-ACK</th><th>{0, 0}</th><th>{0, 1}</th><th>{1, 1}</th><th>{1, 0}</th></tr></thead><tbody><tr><td>${e(`m`)}<sub>cs</sub>${t?`（positive SR）`:``}</td><td>${+!!t}</td><td>${t?4:3}</td><td>${t?7:6}</td><td>${t?10:9}</td></tr></tbody></table>`;return`
  <article class="st" id="uci" aria-labelledby="uci-h">
    ${$(`uci`,e(`m`)+qn(`cs`),`UCI → 巡回シフト`,`9.2.3, 9.2.4, 9.2.5.1`,`38.213`,n.transmit?``:`送らない`)}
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
    ${$(`uci`,e(`b`),`UCI → b`,`9.2.3, 9.2.4`,`38.213`,n.transmit?``:`送らない`)}
    <div class="st-b">
      <div class="explain">
        <p>format 1 は 1〜2 ビットの HARQ-ACK をそのまま ${e(`b`)}(0), ${e(`b`)}(1) にする。符号化はしない。SR だけを送るときは ${e(`b`)}(0) = 0（9.2.4）。</p>
        <dl class="vals"><dt>HARQ-ACK</dt><dd>${i||`—`}（${n.O_ACK} ビット）</dd><dt>SR</dt><dd>${a===``?`機会なし`:a===`1`?`positive`:`negative`}</dd><dt>${e(`b`)}</dt><dd>${n.b.join(` `)||`—`}（${e(`M`)}<sub>bit</sub> = ${n.b.length}）</dd></dl>
        ${n.transmit?``:`<p class="eq-num">送るビットが無いので PUCCH を送らない</p>`}
        <p class="note">positive SR と HARQ-ACK が重なると、HARQ-ACK を SR 用の resource で送る（9.2.5.1。resource の選択はここでは扱わない）。</p>
      </div>
      <div class="viz">${Zn(e(`b`),n.b)}</div>
    </div>
  </article>`;let o=t.coding.A;return`
  <article class="st" id="uci" aria-labelledby="uci-h">
    ${$(`uci`,e(`a`),`UCI bit sequence`,`6.3.1.1`,`38.212`)}
    <div class="st-b">
      <div class="explain">
        <p>format 2 / 3 / 4 は、HARQ-ACK・SR・CSI をこの順につないだ 1 本のビット列 ${e(`a`)} を符号化して送る（CSI は Part 2 なしとする）。</p>
        <p class="eq">${e(`a`)} = ${e(`õ`)}<sup>ACK</sup> ‖ ${e(`õ`)}<sup>SR</sup> ‖ CSI, &nbsp;${e(`A`)} = ${e(`O`)}<sup>ACK</sup> + ${e(`O`)}<sup>SR</sup> + ${e(`O`)}<sup>CSI</sup></p>
        <p class="eq-num">= ${n.O_ACK} + ${n.O_SR} + ${n.O_CSI} = ${o}</p>
        <p class="note">SR は ⌈log₂(${e(`K`)}+1)⌉ ビットのフィールドで、どの SR 設定が positive かを表す（9.2.5.1）。CSI のビットは乱数で作る（中身の意味は 38.214 / Table 6.3.1.1.2-x。ここでは扱わない）。</p>
      </div>
      <div class="viz b212">
        ${Zn(e(`a`),t.a,e=>e<n.O_ACK?`k-ack`:e<n.O_ACK+n.O_SR?`k-sr`:`k-csi`,64)}${Qn(t.a.length,64)}
        <div class="legend"><span><i class="k-ack"></i>HARQ-ACK</span><span><i class="k-sr"></i>SR</span><span><i class="k-csi"></i>CSI</span></div>
      </div>
    </div>
  </article>`}function tr(e){return`<div class="legend"><span><i class="pm-f"></i>凍結（0）</span><span><i class="pm-t"></i>rate matching で凍結（Q̄<sub>F,tmp</sub>）</span><span><i class="pm-i"></i>情報ビット</span>${e.nPC?`<span><i class="pm-p"></i>parity check</span>`:``}</div>`}function nr({r:t,cfg:n},r){let i=t.derived,a=i.format,o=t.coding;if(a<=1)return Yn(`code`,e(`g`),`Channel coding`,`6.3.1`,`38.212`,a,a===0?`format 0 は送る値を系列の巡回シフトの選び方で表すので、チャネル符号化はない。`:`format 1 は 1〜2 ビットをそのまま BPSK / QPSK の 1 シンボルにするので、チャネル符号化はない。`);let s=n.pucch.formatConfig,c=i.nSF,l=a===2?16:i.Q_m===1?12:24,u=`<p class="eq">${e(`E`)}<sub>tot</sub> = ${l}·${e(`N`)}<sub>symb,UCI</sub>·${e(`N`)}<sub>PRB</sub>${c>1?`/${e(`N`)}<sub>SF</sub>`:``}${a===2?``:`（${i.Q_m===1?`π/2-BPSK`:`QPSK`}）`}</p>
        <p class="eq-num">= ${l}·${i.nSymbUci}·${i.nPrb}${c>1?`/${c}`:``} = ${i.E_tot}${a===2?`（1 PRB の 12 RE のうち DM-RS の 4 を除く 8 RE × QPSK 2 ビット）`:``}</p>`,d=i.maxCodeRate100?`<p>${e(`M`)}<sub>RB</sub> は 9.2.3 / 9.2.5 で、符号化率が maxCodeRate ${e(`r`)} = ${Bn[s.maxCodeRate??0]} 以下に収まる最小の PRB 数 ${e(`M`)}<sub>RB,min</sub> にする:</p>
        <p class="eq">(${e(`O`)}<sub>UCI</sub> + ${e(`O`)}<sub>CRC</sub>) ≤ ${e(`M`)}<sub>RB,min</sub>·${e(`N`)}<sub>sc,ctrl</sub><sup>RB</sup>·${e(`N`)}<sub>symb-UCI</sub>·${e(`Q`)}<sub>m</sub>·${e(`r`)}</p>
        <p class="eq-num">${o.A} + ${i.O_CRC} = ${o.A+i.O_CRC} ≤ ${e(`M`)}·${a===2?8:12}·${i.nSymbUci}·${i.Q_m}·${Bn[s.maxCodeRate??0]} → ${e(`M`)}<sub>RB,min</sub> = ${i.nPrb}${a===3&&i.nPrb!==i.nPrbConfigured?`（format 3 は 2<sup>α2</sup>3<sup>α3</sup>5<sup>α5</sup> に切り上げ）`:``}（nrofPRBs = ${i.nPrbConfigured}）</p>`:``;if(!o.polar){let n=o.A===1?`${e(`K`)} = 1: [${e(`c`)}<sub>0</sub> ${e(`y`)}]（Table 5.3.3.1-1、${e(`Q`)}<sub>m</sub> = 2）`:o.A===2?`${e(`K`)} = 2: [${e(`c`)}<sub>0</sub> ${e(`c`)}<sub>1</sub> ${e(`c`)}<sub>2</sub> ${e(`c`)}<sub>0</sub> ${e(`c`)}<sub>1</sub> ${e(`c`)}<sub>2</sub>]、${e(`c`)}<sub>2</sub> = ${e(`c`)}<sub>0</sub> ⊕ ${e(`c`)}<sub>1</sub>（Table 5.3.3.2-1）`:`3 ≤ ${e(`K`)} ≤ 11: (32, ${e(`K`)}) 符号 ${e(`d`)}<sub>${e(`i`)}</sub> = (Σ<sub>${e(`k`)}</sub> ${e(`c`)}<sub>${e(`k`)}</sub>${e(`M`)}<sub>${e(`i`)},${e(`k`)}</sub>) mod 2（Table 5.3.3.3-1 の基底。Reed–Muller 符号の仲間）`;return`
  <article class="st" id="code" aria-labelledby="code-h">
    ${$(`code`,e(`g`),`Channel coding（小ブロック）`,`6.3.1.2.2 → 5.3.3, 6.3.1.4.2 → 5.4.3`,`38.212`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`A`)} = ${o.A} ≤ 11 なので CRC を付けず、短い符号で符号化する。</p>
        <p class="eq">${n}</p>
        <p>レートマッチングは符号語を巡回して並べるだけ: ${e(`f`)}<sub>${e(`k`)}</sub> = ${e(`d`)}<sub>${e(`k`)} mod ${e(`N`)}</sub>、${e(`k`)} = 0..${e(`E`)} − 1。</p>
        ${u}${d}
        ${o.A<=2?`<p class="note">${e(`y`)} は placeholder: 38.211 のスクランブルで「直前のスクランブル後のビット」にする。QPSK の 2 ビットが同じ値になり、点が対角線上の 2 点だけになる（BPSK と同じユークリッド距離）。</p>`:``}
      </div>
      <div class="viz b212">
        ${Zn(e(`c`),t.a)}
        ${Zn(e(`d`),o.d)}${Qn(o.d.length)}
        ${Zn(e(`g`),t.g)}${Qn(t.g.length)}
        <p class="viz-cap">${e(`N`)} = ${o.N} → ${e(`E`)} = ${i.E_tot}（${(i.E_tot/o.N).toFixed(2)} 周）</p>
      </div>
    </div>
  </article>`}let f=o.blocks[Math.min(r.cb,o.blocks.length-1)],p=f.E>=f.N?`repetition（E ≥ N）`:f.puncturing?`puncturing（K/E ≤ 7/16: 先頭を捨てる）`:`shortening（K/E > 7/16: 末尾を捨てる）`,m=o.C>1?`<div class="seg" role="radiogroup" data-k="cb">${o.blocks.map((e,t)=>`<button type="button" role="radio" aria-checked="${t===r.cb}" data-v="${t}">CB ${t}</button>`).join(``)}</div>`:``;return`
  <article class="st" id="code" aria-labelledby="code-h">
    ${$(`code`,e(`g`),`Channel coding（Polar）`,`6.3.1.2.1 → 5.2.1, 6.3.1.3.1 → 5.3.1, 6.3.1.4.1 → 5.4.1`,`38.212`)}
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
        <figure><figcaption>Polar の ${e(`u`)} のビット位置（${e(`N`)} = ${f.N}、左上から 0, 1, …、1 行 32 個）</figcaption><div class="chart" id="c-polar"></div>${tr(f)}</figure>
        ${Zn(e(`c`),f.c,e=>e>=f.K-o.L?`par`:``)}
        ${Zn(e(`d`),f.d)}
        ${Zn(e(`f`),f.f)}${Qn(f.f.length)}
      </div>
    </div>
  </article>`}function rr({r:t}){let n=t.derived,r=n.format;if(r===0)return Yn(`scr`,e(`d`),`Scrambling と変調`,`6.3.2`,`38.211`,r,`format 0 は系列そのものを送るので、スクランブルも変調もない。`);if(r===1){let r=de(t.d[0],t.d[1]);return`
  <article class="st" id="scr" aria-labelledby="scr-h">
    ${$(`scr`,e(`d`)+`(0)`,`Modulation`,`6.3.2.4.1 → 5.1`,`38.211`,n.transmit?``:`送らない`)}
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
    ${$(`scr`,e(`d`),`Scrambling と modulation`,r===2?`6.3.2.5.1, 6.3.2.5.2`:`6.3.2.6.1, 6.3.2.6.2`,`38.211`)}
    <div class="st-b">
      <div class="explain">
        <p>符号化ビットを UE ごとの擬似乱数 ${e(`c`)}(${e(`i`)}) でスクランブルし、${a?`π/2-BPSK`:`QPSK`} で変調する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2、placeholder ${e(`y`)} なら ${e(`b̃`)}(${e(`i`)}) = ${e(`b̃`)}(${e(`i`)} − 1)</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub>·2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.n_RNTI}·32768 + ${n.n_ID_data} = ${Kn(i)}（${e(`n`)}<sub>ID</sub> は dataScramblingIdentityPUSCH、無ければ PCI）</p>
        <dl class="vals"><dt>${e(`M`)}<sub>bit</sub></dt><dd>${n.E_tot}</dd><dt>${e(`M`)}<sub>symb</sub></dt><dd>${t.d.length/2}（${a?`= `+e(`M`)+`<sub>bit</sub>`:e(`M`)+`<sub>bit</sub>/2`}）</dd></dl>
        ${a?`<p class="note">π/2-BPSK（pi2BPSK）は 1 シンボルおきに 90° 回す BPSK。DFT 後の PAPR が QPSK より低く、セル端の UE に向く（format 3 / 4 だけ）。</p>`:``}
      </div>
      <div class="viz b212">
        ${Zn(e(`b`),t.g)}
        ${Zn(e(`c`),t.scramble)}
        ${Zn(e(`b̃`),t.btilde)}${Qn(t.g.length)}
        <div class="chart sq" id="c-d"></div><p class="viz-cap">${e(`d`)}（${a?`π/2-BPSK: 偶数番目は 45° / 225°、奇数番目は 135° / 315°`:`QPSK`}）</p>
      </div>
    </div>
  </article>`}function ir({r:t,cfg:n}){let r=t.derived,i=r.format;if(i===2)return Yn(`seq`,`α<sub>l</sub>`,`Sequence と cyclic shift hopping`,`6.3.2.2`,`38.211`,i,`format 2 は low-PAPR 系列を使わない（データは QPSK をそのまま置き、DM-RS は Gold 系列の QPSK。下の DM-RS 参照）。`);let a=n.pucch.common.pucch_GroupHopping,o=(i>=3?r.symbols.filter(e=>e.dmrs):r.symbols).map(e=>`<tr><td>${e.lSlot}</td><td>${e.hop}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td><td>${e.n_cs}</td><td>${e.cs}</td></tr>`).join(``),s=i===3?r.nPrb*12:12,c=a===`neither`?`${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0`:a===`enable`?`${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup>${e(`c`)}(8(2${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`n`)}<sub>hop</sub>) + ${e(`m`)})) mod 30, ${e(`v`)} = 0、${e(`c`)}<sub>init</sub> = ⌊${e(`n`)}<sub>ID</sub>/30⌋`:`${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = ${e(`c`)}(2${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`n`)}<sub>hop</sub>)、${e(`c`)}<sub>init</sub> = 2<sup>5</sup>⌊${e(`n`)}<sub>ID</sub>/30⌋ + (${e(`n`)}<sub>ID</sub> mod 30)`;return`
  <article class="st" id="seq" aria-labelledby="seq-h">
    ${$(`seq`,`α<sub>l</sub>`,`Sequence と cyclic shift hopping`,`6.3.2.2 → 5.2.2`)}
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
  </article>`}function ar({r:t}){let n=t.derived,r=n.format;if(r===0)return Yn(`spr`,e(`z`),`Spreading と transform precoding`,`6.3.2`,`38.211`,r,`format 0 は 1〜2 symbol の系列だけで、時間方向の拡散も DFT もない。`);if(r===2)return Yn(`spr`,e(`z`),`Spreading と transform precoding`,`6.3.2.5.2A`,`38.211`,r,`format 2 は OFDM（CP-OFDM）のまま QPSK を置く。拡散（occ-Length）は interlace のときだけで、ここでは扱わない（N<sub>SF</sub> = 1）。`);if(r===1){let r=n.f1NSF.map((e,t)=>`<tr><td>${n.f1NSF.length>1?`m′ = ${t}`:`なし`}</td><td>${e.data}</td><td>${e.dmrs}</td></tr>`).join(``);return`
  <article class="st" id="spr" aria-labelledby="spr-h">
    ${$(`spr`,e(`z`),`Sequence modulation と時間方向の OCC`,`6.3.2.4.1`,`38.211`)}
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
    ${$(`spr`,e(`z`),r===4?`Block-wise spreading と transform precoding`:`Transform precoding`,r===4?`6.3.2.6.3, 6.3.2.6.4`:`6.3.2.6.4`,`38.211`)}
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
  </article>`}function or({r:t}){let n=t.derived,r=n.format;if(r===0)return Yn(`dmrs`,e(`r`),`DM-RS`,`6.4.1.3`,`38.211`,r,`format 0 には DM-RS がない。gNB は 12 通りの巡回シフトの系列との相関を取り、どれが届いたかを直接判定する（チャネル推定が要らない）。`);let i=n.symbols.filter(e=>e.dmrs).map(e=>e.lSlot),a=``;return a=r===1?`<p>偶数番目の symbol（${e(`l`)} = 0, 2, 4, …）が DM-RS。データと同じ系列 ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α)</sup> に同じ ${e(`i`)} の OCC ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)}) を掛ける（${e(`d`)}(0) は掛けない）。データと DM-RS が交互に並ぶ。</p>
        <p class="eq">${e(`z`)}(${e(`m`)}′${e(`N`)}<sub>SF,0</sub>·12 + ${e(`m`)}·12 + ${e(`n`)}) = ${e(`w`)}<sub>${e(`i`)}</sub>(${e(`m`)})${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)})（6.4.1.3.1）</p>`:r===2?`<p>各 PRB の subcarrier 1, 4, 7, 10 が DM-RS（PUCCH の全 symbol）。系列は Gold 系列の QPSK で、PUSCH の CP-OFDM の DM-RS と同じ作り方。</p>
        <p class="eq">${e(`r`)}<sub>${e(`l`)}</sub>(${e(`m`)}) = (1/√2)(1 − 2${e(`c`)}(2${e(`m`)})) + ${e(`j`)}(1/√2)(1 − 2${e(`c`)}(2${e(`m`)}+1)), &nbsp;${e(`k`)} = 3${e(`m`)} + 1</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(14${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub><sup>0</sup> + 1) + 2${e(`N`)}<sub>ID</sub><sup>0</sup>) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}<sub>ID</sub><sup>0</sup> = ${n.N_ID0}（scramblingID0、無ければ PCI）。${e(`k`)} と ${e(`m`)} は CRB 0 から数える（offsetToCarrier = ${n.N_grid_start} なので、PRB ${n.prb[0]} の最初の ${e(`m`)} は ${4*(n.N_grid_start+n.prb[0])}）</p>`:`<p>DM-RS の symbol 全体（${e(`M`)}<sub>sc</sub> = ${n.nPrb*12} subcarrier）に、上の系列ステップの α<sub>${e(`l`)}</sub> を使った low-PAPR 系列を置く。位置は長さ・hopping・additionalDMRS で決まる（Table 6.4.1.3.3.2-1）。</p>
        <p class="eq">${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`m`)}), &nbsp;${e(`k`)} = ${e(`m`)}（割当の最も低い RB から）</p>
        <p class="eq-num">${n.nSymb} symbol、hopping ${n.nHop0<n.nSymb?`あり`:`なし`}、additionalDMRS ${n.additionalDmrs?`あり`:`なし`} → PUCCH の中の ${e(`l`)} = ${n.dmrsSymbols.join(`, `)}（slot では ${i.join(`, `)}）。UCI は残りの ${n.nSymbUci} symbol</p>
        <p class="note">10 symbol 以上で additionalDMRS を入れると DM-RS が 4 つになり、高速移動でもチャネルを追える代わりに UCI の symbol が減る。</p>`,`
  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${$(`dmrs`,e(`r`),`DM-RS`,r===1?`6.4.1.3.1`:r===2?`6.4.1.3.2`:`6.4.1.3.3`)}
    <div class="st-b">
      <div class="explain">
        ${a}
        <dl class="vals"><dt>DM-RS の RE</dt><dd>${t.dmrs.length/2}</dd><dt>UCI の RE</dt><dd>${t.data.length/2}</dd><dt>DM-RS の割合</dt><dd>${(100*t.dmrs.length/Math.max(t.dmrs.length+t.data.length,1)).toFixed(0)} %</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">DM-RS の RE の値（${t.dmrs.length/2} 点）</p></div>
    </div>
  </article>`}function sr({r:t},n){let r=t.derived,i=r.format,a=`拡大: ${e(`k`)} = ${n.win[0]}〜${n.win[0]+n.win[1]-1}（RB ${Math.floor(n.win[0]/12)}〜${Math.floor((n.win[0]+n.win[1]-1)/12)}）`,o=i===0?`系列 x(n) を PRB の 12 subcarrier に、k の昇順、次に l の順に置く（6.3.2.3.2）。`:i===1?`データの z を DM-RS 以外の symbol に、DM-RS を偶数 symbol に置く（6.3.2.4.2、6.4.1.3.1.2）。`:i===2?`DM-RS（k = 3m+1）以外の RE に、k の昇順、次に l の順に z を置く（6.3.2.5.3）。`:`DM-RS 以外の symbol に、k の昇順、次に l の順に z を置く（6.3.2.6.5）。`;return`
  <article class="st" id="map" aria-labelledby="map-h">
    ${$(`map`,`${e(`a`)}<sub>k,l</sub>`,`Mapping to physical resources`,i<=1?i===0?`6.3.2.3.2`:`6.3.2.4.2`:i===2?`6.3.2.5.3`:`6.3.2.6.5`,`38.211`,r.transmit?``:`送らない`)}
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
  </article>`}function cr({r:t,cfg:n},r){let i=t.derived,a=[...new Set(t.cpLengths)],o=Xn(t.ccdf,.001);return`
  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${$(`ofdm`,`s(t)`,`OFDM baseband signal generation`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>PUSCH と同じく symbol ごとに IFFT して CP を付ける。${i.format===2?`format 2 は CP-OFDM のままなので PAPR が高め。`:i.format>=3?`format 3 / 4 は DFT-s-OFDM なので PAPR が低い。`:`1 PRB の low-PAPR 系列なので PAPR は低い。`}</p>
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${a.join(` / `)} サンプル</dd><dt>1 slot</dt><dd>${Kn(i.waveformLength)} サンプル</dd>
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
  </article>`}function lr(e,t){return[$n(e),er(e),nr(e,t),rr(e),ir(e),ar(e),or(e),sr(e,t),cr(e,t)].join(`
`)}var ur=[`空き`,`UCI`,`DM-RS`];function dr(e){return{grid:e.grid.data,kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb,names:ur,colors:[z(`--empty`),z(`--series-1`),z(`--series-2`)]}}function fr(e,t,n=!1){let r=t.derived,{ctx:i,w:a,h:o}=B(e,n?e.clientHeight||56:240),s=n?0:44,c=n?0:22,l=r.N_grid_size,u=(a-s)/14,d=o-c,f=e=>d-e/l*d;i.fillStyle=z(`--empty`),i.fillRect(s,0,a-s,d);for(let e of r.symbols){if(!r.transmit)break;let t=f(e.prb+r.nPrb),a=f(e.prb);i.fillStyle=z(e.dmrs?`--series-2`:`--series-1`),i.fillRect(s+e.lSlot*u+ +!n,t,Math.max(u-(n?0:2),1),Math.max(a-t,n?2:3))}if(!n){i.strokeStyle=z(`--grid-line`);for(let e=1;e<14;e++)i.beginPath(),i.moveTo(s+e*u,0),i.lineTo(s+e*u,d),i.stroke();i.font=`11px ${z(`--sans`)}`,i.fillStyle=z(`--ink-3`),i.textAlign=`right`;for(let e of[0,Math.round(l/2),l-1])i.fillText(`RB ${e}`,s-6,Math.min(Math.max(f(e+.5)+4,10),d));i.textAlign=`center`;for(let e=0;e<14;e++)i.fillText(String(e),s+(e+.5)*u,o-6);le(e,(e,t)=>{if(e<s||t>d)return null;let n=Math.floor((e-s)/u),i=Math.floor((d-t)/d*l),a=r.symbols.find(e=>e.lSlot===n);return`<b>l = ${n}, RB ${i}</b>${a?`<span>PUCCH: hop ${a.hop}, PRB ${a.prb}〜${a.prb+r.nPrb-1}${a.dmrs?`（DM-RS）`:``}</span>`:``}`})}}function pr(e,t){let n=t.derived,{ctx:r,w:i,h:a}=B(e,Math.min(e.clientWidth,300)),o=i/2,s=a/2,c=Math.min(i,a)/2-34,l=n.sr.length===1&&n.sr[0]===1,u=n.O_ACK===0?[[0,`SR`]]:n.O_ACK===1?l?[[3,`0`],[9,`1`]]:[[0,`0`],[6,`1`]]:l?[[1,`00`],[4,`01`],[7,`11`],[10,`10`]]:[[0,`00`],[3,`01`],[6,`11`],[9,`10`]];r.strokeStyle=z(`--grid-line`),r.beginPath(),r.arc(o,s,c,0,2*Math.PI),r.stroke(),r.font=`12px ${z(`--sans`)}`,r.textAlign=`center`;for(let e=0;e<12;e++){let t=-Math.PI/2+2*Math.PI*e/12,i=o+c*Math.cos(t),a=s+c*Math.sin(t),l=u.find(([t])=>t===e),d=n.transmit&&e===n.m_cs;r.beginPath(),r.arc(i,a,d?9:6,0,2*Math.PI),d?(r.fillStyle=z(`--p211`),r.fill()):l?(r.strokeStyle=z(`--p211`),r.lineWidth=1.5,r.stroke()):(r.fillStyle=z(`--empty`),r.fill()),r.fillStyle=z(`--ink-3`),r.fillText(String(e),o+(c-22)*Math.cos(t),s+(c-22)*Math.sin(t)+4),l&&(r.fillStyle=z(`--ink`),r.fillText(l[1],o+(c+22)*Math.cos(t),s+(c+22)*Math.sin(t)+4))}r.fillStyle=z(`--ink-2`),r.fillText(`m_cs = ${n.transmit?n.m_cs:`—`}`,o,s+4)}function mr(e,t){let n=t.N/32,r=Math.max(4,Math.min(14,Math.floor((e.clientWidth||400)/32))),{ctx:i}=B(e,n*r+2),a=new Set(t.infoSet),o=new Set(t.pcSet),s=new Set(t.frozenTmp);for(let e=0;e<t.N;e++){let t=e%32*r,n=Math.floor(e/32)*r;i.fillStyle=o.has(e)?z(`--series-2`):a.has(e)?z(`--p212`):s.has(e)?`#C9CFD7`:z(`--empty`),i.fillRect(t+.5,n+.5,r-1,r-1)}le(e,(e,n)=>{let i=Math.floor(n/r)*32+Math.floor(e/r);return e<0||i<0||i>=t.N||e>=32*r?null:`<b>u<sub>${i}</sub></b><span>${o.has(i)?`parity check`:a.has(i)?`情報ビット`:s.has(i)?`rate matching で凍結`:`凍結（信頼度が低い）`}（行の重み ${2**[...i.toString(2)].filter(e=>e===`1`).length}）</span>`})}var hr=[[1,1,`00`],[-1,1,`10`],[-1,-1,`11`],[1,-1,`01`]].map(([e,t,n])=>({re:e/Math.SQRT2,im:t/Math.SQRT2,bits:n}));function gr(e,t,n){let{r}=t,i=r.derived,a=i.format,o=t=>e.querySelector(`#${t}`),s=(e,t)=>`<span class="th-t"><b>${e}</b><br><small>${t}</small></span>`;fr(o(`t-res`),r,!0),o(`t-uci`).innerHTML=a<=1?s(a===0?`m<sub>cs</sub> ${i.m_cs}`:`b = ${i.b.join(``)||`—`}`,`ACK ${i.harqAck.join(``)||`—`}`):s(`A = ${r.coding.A}`,`${i.O_ACK}+${i.O_SR}+${i.O_CSI}`),o(`t-code`).innerHTML=a<=1?s(`—`,`なし`):s(r.coding.polar?`Polar`:r.coding.A<=2?`繰り返し`:`(32,K)`,`E ${i.E_tot}`),a>=1&&i.transmit?H(o(`t-scr`),r.d,{color:z(`--series-1`),mini:!0}):o(`t-scr`).innerHTML=s(`—`,`なし`),o(`t-seq`).innerHTML=a===2?s(`—`,`なし`):s(`u ${[...new Set(i.symbols.map(e=>e.u))].join(`,`)}`,`m<sub>0</sub> ${i.m0}`),o(`t-spr`).innerHTML=a===1?s(`OCC i ${i.occIndex}`,`N<sub>SF</sub> ${i.f1NSF.map(e=>e.data).join(`/`)}`):a>=3?s(`DFT`,a===4?`N<sub>SF</sub> ${i.nSF}`:`M<sub>sc</sub> ${i.nPrb*12}`):s(`—`,`なし`),o(`t-dmrs`).innerHTML=a===0?s(`—`,`なし`):s(`${r.dmrs.length/2} RE`,a===2?`k = 3m+1`:`l ${i.symbols.filter(e=>e.dmrs).map(e=>e.l).join(`,`)}`),Se(o(`t-map`),dr(r),`kind`,n.win,()=>{},!0),he(o(`t-ofdm`),r.waveform)}function _r(e,{r:t},n,r){let i=dr(t);Se(e.querySelector(`#c-g`),i,n.mode,n.win,r,!1,300),Ce(e.querySelector(`#c-gd`),i,n.mode,n.win,{h:300})}function vr(e,t,n,r){let{r:i,cfg:a}=t,o=i.derived,s=o.format,c=t=>e.querySelector(`#${t}`);if(fr(c(`c-res`),i),s===0&&pr(c(`c-wheel`),i),s>=2&&i.coding.polar&&mr(c(`c-polar`),i.coding.blocks[Math.min(n.cb,i.coding.blocks.length-1)]),s>=1&&c(`c-d`)){let e=o.Q_m===1&&s>=3?[[1,1,`0`],[-1,-1,`1`],[-1,1,`0（奇数）`],[1,-1,`1（奇数）`]].map(([e,t,n])=>({re:e/Math.SQRT2,im:t/Math.SQRT2,bits:n})):hr;H(c(`c-d`),i.d,{color:z(`--series-1`),ideal:e,label:`d`})}if(c(`c-cs`)){let e=s>=3?o.symbols.filter(e=>e.dmrs):o.symbols;e.length&&U(c(`c-cs`),{x:Float32Array.from(e,e=>e.lSlot),xLabel:`symbol l`,yLabel:`cs`,h:200,yMin:0,yMax:11,series:[{name:`cs`,color:z(`--series-1`),y:Float32Array.from(e,e=>e.cs)}],xFmt:e=>Math.abs(e-Math.round(e))<.05?String(Math.round(e)):``,yFmt:e=>String(Math.round(e))})}c(`c-y`)&&H(c(`c-y`),i.y,{color:z(`--series-3`),label:`y`}),c(`c-z`)&&H(c(`c-z`),i.data,{color:z(`--series-1`),label:`z`,range:s>=3?2.6:1.6}),c(`c-r`)&&H(c(`c-r`),i.dmrs,{color:z(`--series-2`),label:`r`}),_r(e,t,n,r);let l=a.nFft,u=i.cpLengths,d=i.waveform,f=i.psd,p=[],m=0;for(let e of u)p.push(m),m+=e+l;let[h,g]=n.sym<0?[0,d.length/2]:[p[n.sym],u[n.sym]+l],_=n.sym<0?u.map((e,t)=>[p[t],p[t]+e,`CP`]):[[0,u[n.sym],`CP`]],v=e=>Float32Array.from({length:g},(t,n)=>d[2*(h+n)+e]);U(c(`c-t`),{x:Float32Array.from({length:g},(e,t)=>t),xLabel:n.sym<0?`サンプル（slot 内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:z(`--series-1`),y:v(0)},{name:`Q`,color:z(`--series-3`),y:v(1)}],bands:_,xFmt:e=>String(Math.round(e))}),U(c(`c-psd`),{x:Float32Array.from(f.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:z(`--series-1`),y:f.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let y=1e-4;U(c(`c-ccdf`),{x:i.ccdf.paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:[{name:`CCDF`,color:z(`--series-1`),y:Float32Array.from(i.ccdf.prob,e=>Math.max(e,y))}],xFmt:e=>e.toFixed(0)})}var yr=60;function br(n){document.title=`PUCCH シミュレータ — NR PHY`,n.innerHTML=`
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
      ${Gn.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${r===0?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),c=Pn(location.hash),l=[],u=null,f=null,p=[],m={},v=!1,y=null,b=0,x=0,C=``,w=!1,E={mode:`kind`,win:[0,24],sym:-1,cb:0},D=new Map;async function O(){let e=`${c.bw}/${c.scs}/${c.fmt}`;return D.has(e)||D.set(e,await g(c.bw,c.scs,c.fmt)),D.get(e)??null}let k=()=>p.length>0||Object.keys(m).length>0;function A(){i.querySelector(`.panel`)&&Wn(i,{st:c,base:u,last:f?.r??null,errors:p,bad:m,table:l,busy:v,ms:y}),a.classList.toggle(`stale`,k()&&!!f),n.querySelector(`.path`)?.classList.toggle(`stale`,k()&&!!f),k()?(o.hidden=!1,o.textContent=f?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let j=null;function M(){j?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];j=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st`).forEach(e=>j.observe(e))}let N=()=>`拡大: ${e(`k`)} = ${E.win[0]}〜${E.win[0]+E.win[1]-1}（RB ${Math.floor(E.win[0]/12)}〜${Math.floor((E.win[0]+E.win[1]-1)/12)}）`,P=e=>{f&&(E.win=[Math.max(0,Math.min(e-12,f.r.grid.nSc-24)),24],F(!1))};function F(e=!0){if(!f)return;let t={r:f.r,cfg:f.cfg};if(e){let e=window.scrollY;a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=lr(t,E),M(),gr(n,t,E),vr(n,t,E,P),a.style.minHeight=``,Math.abs(window.scrollY-e)>=1&&window.scrollTo({top:e,behavior:`instant`})}else{let e=a.querySelector(`#gd-cap`);e&&(e.innerHTML=N()),_r(n,t,E,P)}}function I(e=yr){v=!0,clearTimeout(x),x=window.setTimeout(ee,e),A()}async function ee(){let e=++b;v=!0;let n=await O();if(e!==b||w||!n&&(c.bw=20,c.scs=30,n=await O(),!n||e!==b))return;u=n;for(let e of wn)e.key in c.ov&&_(S(n,e.path),c.ov[e.key])&&delete c.ov[e.key];history.replaceState(null,``,Nn(c));let r=An(n,c),i=performance.now(),a;try{a=await h(r)}catch(e){if(e instanceof t)return;v=!1,p=[{field:``,message:`計算に失敗しました: ${e.message}`}],A();return}if(!(e!==b||w)){if(v=!1,y={worker:a.ms,total:performance.now()-i},a.result.ok){p=[],f={r:a.result,cfg:r};let e=a.result,t=e.derived.prb[0]*12,n=`${e.grid.nSc}/${t}`;n!==C&&(C=n,E.win=[Math.max(0,Math.min(t-6,e.grid.nSc-24)),24]),E.win=[Math.min(E.win[0],Math.max(0,e.grid.nSc-24)),Math.min(24,e.grid.nSc)],E.cb>=Math.max(e.coding.blocks.length,1)&&(E.cb=0),A(),F()}else p=a.result.errors,A()}}function te(e){return e in c.ov?c.ov[e]:u?S(u,Tn[e].path):null}function L(e,t){u&&(jn(c,u,e,t),delete m[e],e===`src`&&t===`common`&&(jn(c,u,`ack`,`1`),jn(c,u,`sr`,``),jn(c,u,`csil`,0),delete m.ack,delete m.sr,delete m.csil),e===`hop`&&t===!0&&te(`prb2`)===null&&jn(c,u,`prb2`,Math.max(0,u.carrier.carrierBandwidth-(Number(te(`nprb`))||1))),e===`nsym`&&Number(te(`start`))+Number(t)>14&&(jn(c,u,`start`,14-Number(t)),delete m.start),e===`nprb`&&te(`prb2`)!==null&&Number(te(`prb2`))+Number(t)>u.carrier.carrierBandwidth&&(jn(c,u,`prb2`,Math.max(0,u.carrier.carrierBandwidth-Number(t))),delete m.prb2),e===`occl`&&Number(te(`occi`))>=Number(t)&&(jn(c,u,`occi`,0),delete m.occi),I())}function ne(e){let t=e.fmt!==void 0&&e.fmt!==c.fmt;Object.assign(c,e);let n=[`grid`,`fft`,`prb`,`prb2`,...t?On:[]];for(let e of n)delete c.ov[e],delete m[e];I(0)}let re=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=T(Tn[n].type,t.value);`err`in r?(m[n]=r.err,A()):(n===`ack`||n===`sr`)&&!/^[01]*$/.test(String(r.v))?(m[n]=`0 と 1 だけで書いてください（例: 10）`,A()):L(n,r.v)},ie=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)ne({bw:+t.value});else if(r===`wsym`)E.sym=+t.value,f&&vr(n,f,E,P);else if(r&&Tn[r]){let e=T(Tn[r].type,t.value);`v`in e&&L(r,e.v)}},ae=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gmode`)E.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),F(!1);else if(e===`cb`)E.cb=+r.dataset.v,F(!0);else if(e===`scs`)ne({scs:+r.dataset.v});else if(e===`fmt`)ne({fmt:+r.dataset.v});else if(Tn[e]){let t=T(Tn[e].type,r.dataset.v);`v`in t&&L(e,t.v)}return}let i=t.closest(`[data-reset]`);if(i){let e=i.dataset.reset;delete c.ov[e],delete m[e],I(0);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let a=t.closest(`[data-go]`);a&&(e.preventDefault(),n.querySelector(`#${a.dataset.go}`)?.scrollIntoView({behavior:`smooth`,block:`start`}))};s.addEventListener(`input`,re),s.addEventListener(`change`,ie),n.addEventListener(`click`,ae);let R=0,z=()=>{cancelAnimationFrame(R),R=requestAnimationFrame(()=>{f&&(gr(n,f,E),vr(n,f,E,P))})};return window.addEventListener(`resize`,z),(async()=>{l=await d(),w||(i.innerHTML=Hn(l),c=Pn(location.hash),u=await O(),w||(A(),await ee()))})(),()=>{w=!0,clearTimeout(x),cancelAnimationFrame(R),s.removeEventListener(`input`,re),s.removeEventListener(`change`,ie),n.removeEventListener(`click`,ae),window.removeEventListener(`resize`,z),j?.disconnect()}}var xr={rrc:`RRC`,rs:`Reference signal`,dci:`DCI`,data:`Data`,uci:`UCI`},Sr=`#/pusch/sim`,Cr=`#/pucch/sim`,wr=`RRC のメッセージも DCCH（SRB1）→ DL-SCH → PDSCH で運ぶ。`,Tr=[{key:`srs`,name:`SRS → PUSCH`,chain:[{s:`SRS`},{s:`DCI 0_1`},{s:`PUSCH`}],title:`Uplink の link adaptation（codebook）`,loop:`gNB が SRS で uplink の channel を測り、PUSCH の送り方（SRI・TPMI・MCS）を決める。`,uci:`測るのも決めるのも gNB なので、UCI は出てこない。次の「CSI」の手順はこれの downlink 版で、測るのが UE なので結果を UCI で返す段が加わる。`,steps:[{t:`msg`,id:`rrc`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`RRCReconfiguration`,sub:`SRS-Config（usage = codebook）・PUSCH-Config（txConfig = codebook）`,desc:[`SRS resource set の用途（usage）を codebook にし、PUSCH を codebook で送るよう設定する。`,wr],ref:`TS 38.331 SRS-Config / PUSCH-Config、TS 38.214 6.1.1.1`},{t:`msg`,id:`srs`,kind:`rs`,from:`UE`,ch:`SRS`,label:`SRS`,sub:`SRS resource のポートごとに送る`,desc:[`設定された SRS resource（1・2・4 ポートなど）で送る。periodic・semi-persistent・aperiodic（DCI の SRS request で起動）がある。`,`gNB はこれで uplink の channel をポートごとに推定する。`],ref:`TS 38.214 6.2.1、TS 38.211 6.4.1.4`,href:`#/srs/sim`,goLabel:`SRS シミュレータを開く`},{t:`proc`,id:`decide`,at:`gNB`,label:`SRI・TPMI・MCS を決める`,sub:`uplink の channel 推定から`,desc:[`SRS から推定した channel をもとに、どの SRS resource（SRI）、どのプリコーダとレイヤ数（TPMI）、どの MCS で送らせるかを決める。`,`決め方は仕様で規定されない（gNB の実装）。`],ref:`TS 38.214 6.1.1.1`},{t:`msg`,id:`dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_1`,sub:`SRI・TPMI・MCS・K2`,slot:`n`,desc:[`UL grant。PUSCH の送り方を UE に伝える。`],fields:[[`SRS resource indicator`,`使う SRS resource（SRI）`],[`Precoding information and number of layers`,`TPMI とレイヤ数`],[`Modulation and coding scheme`,`I_MCS`],[`Time domain resource assignment`,`K2・S・L の行`],[`Frequency domain resource assignment`,`割り当てる RB`]],ref:`TS 38.212 7.3.1.1.2`},{t:`gap`,k:`K2`,text:`Time domain resource assignment が指す行の K2`,ref:`TS 38.214 6.1.2.1`},{t:`msg`,id:`pusch`,kind:`data`,from:`UE`,ch:`PUSCH`,label:`PUSCH（UL-SCH）`,sub:`TPMI のプリコーダ W を掛けて送る`,slot:`n + K2`,desc:[`DCI で指示された MCS・レイヤ数・プリコーダで UL-SCH を送る。`,`codebook では、SRI が指す SRS resource のポートを PUSCH のアンテナポートに使い、TPMI のプリコーダ W（38.211 6.3.1.5）を掛ける。`],ref:`TS 38.214 6.1.1.1、TS 38.211 6.3.1`,href:Sr}]},{key:`csi`,name:`CSI（periodic）`,chain:[{s:`CSI-RS`},{s:`CSI`,uci:!0},{s:`DCI 1_1`},{s:`PDSCH`}],title:`Downlink の link adaptation（periodic CSI）`,loop:`UE が CSI-RS で downlink の channel を測って CSI を報告し、gNB が PDSCH の送り方を決める。`,uci:`SRS → PUSCH の downlink 版。測るのが UE なので、測った結果を UCI（CSI）で gNB に返す。`,steps:[{t:`msg`,id:`rrc`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`RRCReconfiguration`,sub:`CSI-MeasConfig: CSI-ResourceConfig・CSI-ReportConfig（reportConfigType = periodic）`,desc:[`測る CSI-RS（NZP-CSI-RS-Resource）と、何をどう報告するか（CSI-ReportConfig）を設定する。`,`CSI-ReportConfig は reportQuantity（cri-RI-PMI-CQI など）、報告の周期と offset（reportSlotConfig）、使う PUCCH resource（pucch-CSI-ResourceList）を持つ。`,wr],ref:`TS 38.331 CSI-MeasConfig / CSI-ReportConfig、TS 38.214 5.2.1.1`},{t:`msg`,id:`csirs`,kind:`rs`,from:`gNB`,ch:`CSI-RS`,label:`NZP CSI-RS`,sub:`周期的に送る`,desc:[`channel 測定用の CSI-RS。ポート数は 1〜32。`],ref:`TS 38.211 7.4.1.5、TS 38.214 5.1.6.1`},{t:`proc`,id:`calc`,at:`UE`,label:`RI・PMI・CQI を計算する`,sub:`CSI-RS で channel を推定`,desc:[`CSI-RS から channel を推定し、rank（RI）、プリコーダ（PMI）、CQI を計算する。`,`CQI は「その RI・PMI で PDSCH を送ったとき、transport block の誤り率が 0.1（cqi-Table が table3 なら 0.00001）を超えない最大の CQI index」。`],ref:`TS 38.214 5.2.2.1 / 5.2.2.2`},{t:`msg`,id:`csi`,kind:`uci`,from:`UE`,ch:`PUCCH`,label:`UCI: CSI`,sub:`CRI・RI・PMI・CQI（PUCCH format 2 / 3 / 4）`,slot:`reportSlotConfig の slot`,desc:[`periodic CSI は PUCCH で送る。ビット数が多いので format 2・3・4 を使い、38.212 6.3.1 で符号化する（12 ビット以上は Polar）。`,`その slot に PUSCH があれば、PUCCH の代わりに PUSCH に多重する（「UCI on PUSCH」の手順）。`],ref:`TS 38.214 5.2.4、TS 38.213 9.2、TS 38.212 6.3.1`,href:Cr},{t:`proc`,id:`decide`,at:`gNB`,label:`MCS・レイヤ数・プリコーダを決める`,sub:`報告された CSI を参考に`,desc:[`報告された CSI を参考に、PDSCH の MCS・レイヤ数・プリコーダ・割り当てる RB を決める。`,`CSI は UE の推奨で、従うかどうかは gNB が決める（gNB の実装）。`],ref:`TS 38.214 5.2.2`},{t:`msg`,id:`dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_1`,sub:`MCS・Antenna port(s)・K0・K1・PRI`,slot:`n`,desc:[`DL assignment。PDSCH の送り方を UE に伝える。`,`PDSCH のプリコーダは DM-RS にも同じものを掛けるので、UE はプリコーダを知らなくても復調できる（DCI では伝えない）。`],fields:[[`Modulation and coding scheme`,`I_MCS（CQI をもとに選ぶ）`],[`Antenna port(s)`,`DM-RS ポート（= レイヤ数）`],[`Time domain resource assignment`,`K0・S・L の行`],[`PDSCH-to-HARQ_feedback timing indicator`,`HARQ-ACK を返す slot（K1）`],[`PUCCH resource indicator`,`HARQ-ACK を送る PUCCH resource`]],ref:`TS 38.212 7.3.1.2.2`},{t:`gap`,k:`K0`,text:`Time domain resource assignment が指す行の K0（0 なら同じ slot）`,ref:`TS 38.214 5.1.2.1`},{t:`msg`,id:`pdsch`,kind:`data`,from:`gNB`,ch:`PDSCH`,label:`PDSCH（DL-SCH）`,sub:`選んだ MCS・レイヤ数・プリコーダで送る`,slot:`n + K0`,desc:[`この後、受信結果を UCI（HARQ-ACK）で返す（「HARQ-ACK」の手順）。`],ref:`TS 38.211 7.3.1、TS 38.214 5.1`}]},{key:`acsi`,name:`CSI（aperiodic）`,chain:[{s:`DCI 0_1`},{s:`CSI-RS`},{s:`CSI on PUSCH`,uci:!0}],title:`Aperiodic CSI（PUSCH で報告）`,loop:`gNB が必要なときに DCI で CSI を要求し、UE が PUSCH で報告する。`,uci:`UCI（CSI）を PUCCH ではなく PUSCH で送る。DCI 0_1 で PUSCH ごと割り当てるので、Type II のような大きな CSI も送れる。`,steps:[{t:`msg`,id:`rrc`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`RRCReconfiguration`,sub:`CSI-AperiodicTriggerStateList・CSI-ReportConfig（reportConfigType = aperiodic）`,desc:[`trigger state ごとに、どの CSI-ReportConfig とどの CSI-RS resource set を起動するかを設定する。`,`CSI-ReportConfig の reportSlotOffsetList が、DCI から報告までの slot 数 Y の候補になる。`,wr],ref:`TS 38.331 CSI-MeasConfig、TS 38.214 5.2.1.5.1`},{t:`msg`,id:`dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_1`,sub:`CSI request・UL-SCH indicator・beta_offset indicator`,slot:`n`,desc:[`CSI request で trigger state を指して、aperiodic CSI の報告を起動する。報告に使う PUSCH の割当も同じ DCI に入る。`],fields:[[`CSI request`,`起動する trigger state（全ビット 0 なら要求なし）`],[`UL-SCH indicator`,`0 なら UL-SCH なし（CSI だけの PUSCH）`],[`beta_offset indicator`,`UCI に使う RE の量（β_offset）`],[`Time domain resource assignment`,`報告の slot・S・L の行`]],ref:`TS 38.212 7.3.1.1.2、TS 38.214 5.2.1.5.1`},{t:`gap`,k:`X`,text:`CSI-RS resource set の aperiodicTriggeringOffset`,ref:`TS 38.214 5.2.1.5.1`},{t:`msg`,id:`csirs`,kind:`rs`,from:`gNB`,ch:`CSI-RS`,label:`Aperiodic CSI-RS`,sub:`trigger state が指す resource set`,slot:`n + X`,desc:[`trigger state が aperiodic の CSI-RS resource set を含むとき、その CSI-RS を送る（periodic・semi-persistent の CSI-RS を測ることもある）。`,`UE は、CSI-RS が起動した DCI より前に送られることは想定しない。`],ref:`TS 38.214 5.2.1.5.1`},{t:`proc`,id:`calc`,at:`UE`,label:`CSI Part 1 / Part 2 を作る`,desc:[`CSI を計算し、Part 1（RI・CRI・最初の codeword の CQI など、大きさが前もって決まる部分）と Part 2（PMI など、RI によって大きさが変わる部分）に分ける。`,`gNB は Part 1 を先に復号して RI を知り、Part 2 の大きさを決める。`],ref:`TS 38.214 5.2.3`},{t:`gap`,k:`K2`,text:`CSI だけの PUSCH では、起動した報告の reportSlotOffsetList の値 Y の最大`,ref:`TS 38.214 6.1.2.1`},{t:`msg`,id:`csi`,kind:`uci`,from:`UE`,ch:`PUSCH`,label:`UCI: CSI Part 1 / Part 2`,sub:`PUSCH に多重（UL-SCH なしでもよい）`,slot:`n + K2`,desc:[`CSI を PUSCH に載せる。Part 1 と Part 2 は別々に符号化し、使う RE の数は β_offset^CSI-1・β_offset^CSI-2 で決まる。`,`UL-SCH indicator が 0 なら、PUSCH は CSI だけを運ぶ。`],ref:`TS 38.212 6.3.2、TS 38.213 9.3、TS 38.214 5.2.3`}]},{key:`harq`,name:`HARQ-ACK`,chain:[{s:`DCI 1_1`},{s:`PDSCH`},{s:`HARQ-ACK`,uci:!0},{s:`再送`}],title:`Downlink の HARQ`,loop:`UE が PDSCH の受信結果を返し、gNB が再送するかどうかを決める。`,uci:`UCI（HARQ-ACK）で downlink の HARQ のループを閉じる。いつ（K1）・どの PUCCH resource で（PRI）返すかは、PDSCH を割り当てた DCI が決める。`,steps:[{t:`msg`,id:`dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_1`,sub:`HARQ process number・NDI・RV・K1・PRI・DAI`,slot:`n`,desc:[`PDSCH の割当に加えて、HARQ-ACK をいつ（K1）、どの PUCCH resource で（PRI）返すかも指定する。`],fields:[[`HARQ process number`,`どの HARQ process か`],[`New data indicator`,`前回からトグルすれば新しい TB`],[`Redundancy version`,`送る RV`],[`PDSCH-to-HARQ_feedback timing indicator`,`K1（dl-DataToUL-ACK の何番目か）`],[`PUCCH resource indicator`,`PUCCH resource set の中の resource`],[`Downlink assignment index`,`Type-2 codebook での数え上げ（DAI）`]],ref:`TS 38.212 7.3.1.2.2、TS 38.213 9.2.3`},{t:`gap`,k:`K0`,text:`Time domain resource assignment が指す行の K0`,ref:`TS 38.214 5.1.2.1`},{t:`msg`,id:`pdsch`,kind:`data`,from:`gNB`,ch:`PDSCH`,label:`PDSCH（DL-SCH）`,sub:`初送（RV = 0）`,slot:`n + K0`,desc:[`transport block を送る。`],ref:`TS 38.211 7.3.1、TS 38.214 5.1`},{t:`proc`,id:`decode`,at:`UE`,label:`復号して CRC を確かめる`,sub:`ACK / NACK を作る`,desc:[`transport block（CBG を設定したときは code block group）ごとに、復号できたら ACK、できなければ NACK。`,`同じ slot で返す複数の PDSCH の分を HARQ-ACK codebook にまとめる（Type-1: 準静的に並べる、Type-2: DAI で数える）。`],ref:`TS 38.213 9.1`},{t:`gap`,k:`K1`,text:`PDSCH の slot から K1（PDSCH-to-HARQ_feedback timing indicator）`,ref:`TS 38.213 9.2.3`},{t:`msg`,id:`ack`,kind:`uci`,from:`UE`,ch:`PUCCH`,label:`UCI: HARQ-ACK`,sub:`2 ビットまでは format 0 / 1、それより多いと 2 / 3 / 4`,slot:`n + K0 + K1`,desc:[`HARQ-ACK のビット数で PUCCH resource set を選び、その中の resource を PRI で選ぶ。`,`その slot に PUSCH があれば、PUSCH に多重する（「UCI on PUSCH」の手順）。`],ref:`TS 38.213 9.2.1 / 9.2.3`,href:Cr},{t:`proc`,id:`retx`,at:`gNB`,label:`NACK なら再送する`,sub:`同じ HARQ process で`,desc:[`NACK なら（HARQ-ACK を受けられなかったときも）、同じ HARQ process で再送する。新しい TB ではないので NDI はトグルせず、RV を変える。`,`UE は前回の受信値と合成（soft combining）して復号する。`],ref:`TS 38.321 5.3.2`},{t:`msg`,id:`dci2`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_1`,sub:`同じ HARQ process number・NDI はそのまま・RV を変える`,slot:`n′`,desc:[`再送の割当。TBS は初送と同じ。`],ref:`TS 38.212 7.3.1.2.2、TS 38.214 5.1.3`},{t:`msg`,id:`pdsch2`,kind:`data`,from:`gNB`,ch:`PDSCH`,label:`PDSCH（再送）`,sub:`例: RV = 2`,slot:`n′ + K0`,desc:[`この再送にも、また HARQ-ACK を返す。`],ref:`TS 38.214 5.1.3`}]},{key:`sr`,name:`SR`,chain:[{s:`SR`,uci:!0},{s:`DCI 0_1`},{s:`PUSCH（BSR）`}],title:`Scheduling request`,loop:`UE が「uplink で送りたいデータがある」と伝え、gNB が UL grant を出す。`,uci:`UCI（SR）は uplink のスケジューリングの入口。SR は PUSCH には多重しない（38.212 6.3.2.1 の UCI に SR はない）。PUSCH を送れるなら、データ量は BSR で伝える。`,steps:[{t:`msg`,id:`rrc`,kind:`rrc`,from:`gNB`,ch:`PDSCH`,label:`RRCReconfiguration`,sub:`SchedulingRequestResourceConfig（periodicityAndOffset・PUCCH resource）`,desc:[`SR を送れる機会（SR transmission occasion）の周期と offset、使う PUCCH resource（format 0 か 1）を設定する。`,wr],ref:`TS 38.331 SchedulingRequestResourceConfig、TS 38.213 9.2.4`},{t:`proc`,id:`arrive`,at:`UE`,label:`uplink のデータが来る`,sub:`BSR が起動し、grant がないので SR を起動`,desc:[`logical channel にデータが来ると、MAC で BSR が起動する。それを送る UL-SCH の resource（grant）がなければ、SR を起動する。`],ref:`TS 38.321 5.4.5 / 5.4.4`},{t:`msg`,id:`sr`,kind:`uci`,from:`UE`,ch:`PUCCH`,label:`UCI: SR`,sub:`SR transmission occasion で、positive SR のときだけ送る`,slot:`SR の機会`,desc:[`PUCCH format 0 か 1 で送る。PUCCH を送ること自体が positive SR を意味し、negative SR のときは何も送らない。`,`周期が 1 slot より長いとき、機会は (n<sub>f</sub>·N<sub>slot</sub><sup>frame,μ</sup> + n<sub>s,f</sub><sup>μ</sup> − SR<sub>OFFSET</sub>) mod SR<sub>PERIODICITY</sub> = 0 の slot。`],ref:`TS 38.213 9.2.4、TS 38.321 5.4.4`,href:Cr},{t:`msg`,id:`dci`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_1`,sub:`UL grant`,slot:`n`,desc:[`SR を受けた gNB が UL grant を出す。SR はデータ量を伝えないので、最初の grant の大きさは gNB が決める。`],ref:`TS 38.212 7.3.1.1.2`},{t:`gap`,k:`K2`,text:`Time domain resource assignment が指す行の K2`,ref:`TS 38.214 6.1.2.1`},{t:`msg`,id:`pusch`,kind:`data`,from:`UE`,ch:`PUSCH`,label:`PUSCH（UL-SCH + BSR）`,sub:`BSR（MAC CE）で残りのデータ量を伝える`,slot:`n + K2`,desc:[`grant に入るだけのデータと、buffer に残っているデータ量を伝える BSR（MAC CE）を送る。`,`BSR を含む MAC PDU を送ると、保留中の SR は取り消される。`],ref:`TS 38.321 5.4.4 / 5.4.5`,href:Sr},{t:`proc`,id:`next`,at:`gNB`,label:`次の grant を決める`,sub:`BSR のデータ量から`,desc:[`以降は BSR のデータ量をもとに DCI 0_1 → PUSCH を繰り返す（送り方は「SRS → PUSCH」の手順で決める）。`],ref:`TS 38.321 5.4.5`}]},{key:`mux`,name:`UCI on PUSCH`,chain:[{s:`DCI 1_1 + DCI 0_1`},{s:`PUCCH と PUSCH が重なる`},{s:`UCI on PUSCH`,uci:!0}],title:`PUCCH と PUSCH が重なるとき`,loop:`HARQ-ACK を返す slot に PUSCH も割り当てられると、UCI を PUSCH に乗せて PUCCH は送らない。`,uci:`UCI の行き先が PUCCH から PUSCH に変わる。PUSCH のデータの RE の一部を UCI（HARQ-ACK・CSI）に回す。`,steps:[{t:`msg`,id:`dci1`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 1_1`,sub:`K1 で HARQ-ACK は slot m の PUCCH`,slot:`n`,desc:[`PDSCH を割り当て、HARQ-ACK を slot m の PUCCH で返すよう指示する。`],ref:`TS 38.213 9.2.3`},{t:`msg`,id:`pdsch`,kind:`data`,from:`gNB`,ch:`PDSCH`,label:`PDSCH（DL-SCH）`,sub:`HARQ-ACK は m = PDSCH の slot + K1`,slot:`n + K0`,desc:[`この受信結果の HARQ-ACK を slot m で返す。`],ref:`TS 38.213 9.2.3`},{t:`msg`,id:`dci0`,kind:`dci`,from:`gNB`,ch:`PDCCH`,label:`DCI 0_1`,sub:`K2 で PUSCH も slot m・beta_offset indicator`,slot:`n′`,desc:[`別の DCI で、同じ slot m に PUSCH を割り当てる。`,`beta_offset indicator（RRC の betaOffsets が semiStatic なら RRC の値）で、UCI を多重するときの β_offset を決める。`],fields:[[`Time domain resource assignment`,`K2（n′ + K2 = m）`],[`beta_offset indicator`,`β_offset^HARQ-ACK・β_offset^CSI-1・β_offset^CSI-2 の組`]],ref:`TS 38.212 7.3.1.1.2、TS 38.213 9.3`},{t:`proc`,id:`overlap`,at:`UE`,label:`slot m で PUCCH と PUSCH が重なる`,sub:`UCI を PUSCH に多重し、PUCCH は送らない`,desc:[`重なる PUCCH と PUSCH が 38.213 9.2.5 の時間の条件を満たせば、PUCCH で送るはずだった UCI を PUSCH に多重し、PUCCH は送らない。`,`その PUSCH で aperiodic・semi-persistent CSI を送るときは、PUCCH の CSI は多重せず、HARQ-ACK だけを多重する。`],ref:`TS 38.213 9 / 9.2.5`},{t:`msg`,id:`pusch`,kind:`uci`,from:`UE`,ch:`PUSCH`,label:`PUSCH: UL-SCH + UCI`,sub:`HARQ-ACK・CSI Part 1・Part 2 が UL-SCH の RE の一部を使う`,slot:`m`,desc:[`UCI に使う RE の数 Q′ は、UCI のビット数 × β_offset を UL-SCH の 1 RE あたりのビット数（ΣK<sub>r</sub> / ΣM<sub>sc</sub>）で割った数。α（scaling）× 置ける RE の数が上限。`,`HARQ-ACK は最初の DM-RS シンボル群の直後のシンボルから、CSI は DM-RS のない最初のシンボルから置き、残りを UL-SCH が埋める。`,`HARQ-ACK が 2 ビット以下なら UL-SCH を puncture し、3 ビット以上なら UL-SCH がその RE を避けてレートマッチングする。`],fields:[[`β_offset`,`UCI を UL-SCH より強く守る倍率（38.213 Table 9.3-1 / 9.3-2）`],[`α（scaling）`,`UCI に使える RE の上限の割合`]],ref:`TS 38.212 6.2.7 / 6.3.2.4、TS 38.213 9.3`}]}],Er=[{name:`HARQ-ACK`,what:`PDSCH（TB または CBG）を受けられたか`,trigger:`PDSCH の受信`,when:`PDSCH の slot + K1（DCI で指示）`,on:`PUCCH format 0〜4。重なれば PUSCH`,ref:`TS 38.213 9.1 / 9.2.3、TS 38.212 6.3.1 / 6.3.2`,p:`harq`},{name:`SR`,what:`uplink で送りたいデータがある`,trigger:`MAC の SR（BSR が起動し、grant がない）`,when:`SR の周期と offset（RRC）`,on:`PUCCH format 0 / 1。PUSCH には多重しない`,ref:`TS 38.213 9.2.4、TS 38.321 5.4.4`,p:`sr`},{name:`CSI（periodic）`,what:`CRI・RI・PMI・CQI・L1-RSRP など`,trigger:`RRC の設定`,when:`reportSlotConfig の周期と offset`,on:`PUCCH format 2 / 3 / 4。重なれば PUSCH`,ref:`TS 38.214 5.2.1.4 / 5.2.4`,p:`csi`},{name:`CSI（semi-persistent）`,what:`同上`,trigger:`PUCCH は MAC CE、PUSCH は DCI（SP-CSI-RNTI）で activate`,when:`設定の周期と offset`,on:`PUCCH または PUSCH`,ref:`TS 38.214 5.2.1.5.2`,p:`csi`},{name:`CSI（aperiodic）`,what:`同上（Type II のような大きいものも）`,trigger:`DCI の CSI request`,when:`DCI の slot + Y（reportSlotOffsetList）`,on:`PUSCH`,ref:`TS 38.214 5.2.1.5.1 / 5.2.3`,p:`acsi`}],Dr=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`);function Or(){let e=new URLSearchParams(location.hash.split(`?`)[1]??``).get(`p`);return Tr.some(t=>t.key===e)?e:`csi`}function kr(e,t){if(e.t===`gap`)return`<div class="pr-gap" style="grid-row:${t+2}">
        <span class="pr-gap-k">+ ${e.k}</span>
        <span class="pr-gap-t">${e.text}<small>${e.ref}</small></span>
      </div>`;if(e.t===`proc`)return`<button type="button" class="pr-proc at-${e.at}" style="grid-row:${t+2}" data-id="${e.id}" aria-pressed="false">
        <b>${e.label}</b>${e.sub?`<small>${e.sub}</small>`:``}
      </button>`;let n=e.from===`gNB`;return`<span class="pr-slot" style="grid-row:${t+2}">${e.slot??``}</span>
    <button type="button" class="pr-msg k-${e.kind} ${n?`dl`:`ul`}" style="grid-row:${t+2}" data-id="${e.id}" aria-pressed="false"
      title="${n?`gNB → UE`:`UE → gNB`}">
      <span class="pr-lbl"><em>${e.ch}</em><b>${e.label}</b></span>
      <span class="pr-line" aria-hidden="true"></span>
      <span class="pr-sub">${e.sub}</span>
    </button>`}function Ar(e){let t=e.steps.length;return`<div class="pr-msc" style="grid-template-rows:auto repeat(${t}, auto) 18px">
      <span class="pr-slot-h" style="grid-row:1">Slot</span>
      <div class="pr-actor a-gNB" style="grid-row:1"><b>gNB</b></div>
      <div class="pr-actor a-UE" style="grid-row:1"><b>UE</b></div>
      <i class="pr-life l-gNB" style="grid-row:2 / ${t+3}"></i>
      <i class="pr-life l-UE" style="grid-row:2 / ${t+3}"></i>
      ${e.steps.map(kr).join(``)}
    </div>`}function jr(){return`<section class="pr-sum">
      <h2>UCI の種類と載せ方</h2>
      <div class="pr-sum-scroll">
      <table>
        <thead><tr><th>UCI</th><th>伝えること</th><th>送るきっかけ</th><th>いつ</th><th>載る channel</th><th>出典</th></tr></thead>
        <tbody>${Er.map(e=>`<tr>
          <th scope="row"><a href="#/procedures?p=${e.p}">${e.name}</a></th>
          <td>${e.what}</td><td>${e.trigger}</td><td>${e.when}</td><td>${e.on}</td><td class="pr-ref">${e.ref}</td></tr>`).join(``)}
        </tbody>
      </table>
      </div>
    </section>`}function Mr(e){document.title=`UCI と手順の流れ — NR`,e.innerHTML=`
  <div class="cm pr">
    <header class="cm-top">
      <div>
        <p class="cm-kicker"><a href="#/channels?dir=ul">← Protocol stack と channel</a></p>
        <h1>UCI と手順の流れ</h1>
        <p class="cm-lead">gNB と UE のあいだで、DCI・reference signal・data・UCI がどの順に行き来するか。UCI（HARQ-ACK・SR・CSI）は、downlink の手順を uplink で閉じる報告と、uplink の手順を始める要求として出てくる。手順を選び、図のステップを選ぶと説明と出典が出る。</p>
      </div>
      <p class="sim-badge">TS 38.213 V19.5.0・38.214 V19.5.0・38.212 V19.4.0・38.321 V19.4.0</p>
    </header>
    <div class="cm-body">
      <section class="cm-card">
        <nav class="pr-tabs" role="tablist" aria-label="手順">
          ${Tr.map((e,t)=>`<button type="button" role="tab" data-p="${e.key}" aria-selected="false">
            <span class="pr-tab-n">${t+1}</span>
            <span class="pr-tab-b"><b>${e.name}</b>
              <small>${e.chain.map(e=>e.uci?`<u>${e.s}</u>`:e.s).join(` → `)}</small></span>
          </button>`).join(``)}
        </nav>
        <div class="pr-intro"></div>
        <div class="pr-stage"></div>
        <footer class="pr-legend">
          ${[`dci`,`rs`,`data`,`uci`,`rrc`].map(e=>`<span><i class="lg k-${e}"></i>${xr[e]}</span>`).join(``)}
          <span><i class="lg lg-proc"></i>gNB / UE の中の処理</span>
        </footer>
      </section>
      <aside class="cm-detail" aria-live="polite"></aside>
    </div>
    ${jr()}
  </div>`;let t=e.querySelector(`.pr-tabs`),n=e.querySelector(`.pr-intro`),r=e.querySelector(`.pr-stage`),i=e.querySelector(`.cm-detail`),a=Tr.find(e=>e.key===Or()),o=null,s=e=>a.steps.find(t=>t.t!==`gap`&&t.id===e);function c(){let e=s(o);if(!e){i.innerHTML=`<p class="cm-hint">図のステップを選ぶと、ここに説明が出る。</p>`;return}if(e.t===`proc`){i.innerHTML=`
        <div class="cm-d-h pr-d k-proc">
          <span class="cm-d-tier">${e.at} の中の処理</span>
          <h3>${e.label}</h3>${e.sub?`<small>${e.sub}</small>`:``}
        </div>
        <ul>${e.desc.map(e=>`<li>${e}</li>`).join(``)}</ul>
        <dl><dt>出典</dt><dd>${e.ref}</dd></dl>`;return}let t=e.from===`gNB`;i.innerHTML=`
      <div class="cm-d-h pr-d k-${e.kind}">
        <span class="cm-d-tier">${xr[e.kind]}・${t?`Downlink`:`Uplink`}</span>
        <h3>${e.label}</h3>
        <small>${e.sub}</small>
      </div>
      <ul>${e.desc.map(e=>`<li>${e}</li>`).join(``)}</ul>
      ${e.fields?`<table class="pr-fields"><caption>主なフィールド</caption>
        ${e.fields.map(([e,t])=>`<tr><th>${Dr(e)}</th><td>${t}</td></tr>`).join(``)}</table>`:``}
      <dl>
        <dt>向き</dt><dd>${t?`gNB → UE`:`UE → gNB`}</dd>
        <dt>載る</dt><dd>${e.ch}</dd>
        ${e.slot?`<dt>Slot</dt><dd>${e.slot}</dd>`:``}
        <dt>出典</dt><dd>${e.ref}</dd>
      </dl>
      ${e.href?`<a class="cm-go" href="${e.href}">${e.goLabel??`${e.ch} シミュレータを開く`}<span aria-hidden="true">→</span></a>`:``}`}function l(){r.querySelectorAll(`[data-id]`).forEach(e=>{let t=e.dataset.id===o;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))}),c()}function u(e){a=Tr.find(t=>t.key===e),t.querySelectorAll(`[data-p]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.p===e))),n.innerHTML=`
      <h2>${a.title}</h2>
      <p>${a.loop}</p>
      <p class="pr-uci"><b>UCI</b>${a.uci}</p>`,r.innerHTML=Ar(a);let i=a.steps.find(e=>e.t===`msg`&&e.kind===`uci`)??a.steps.find(e=>e.t===`msg`);o=i&&i.t!==`gap`?i.id:null,l()}return t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-p]`);t&&t.dataset.p!==a.key&&(history.replaceState(null,``,`#/procedures?p=${t.dataset.p}`),u(t.dataset.p))}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-id]`);t&&(o=t.dataset.id,l())}),u(a.key),()=>{}}var Nr=document.getElementById(`app`),Pr=()=>{};function Fr(){Pr(),Pr=()=>{},window.scrollTo(0,0),location.hash.startsWith(`#/pusch/sim`)?Pr=ft(Nr):location.hash.startsWith(`#/srs/sim`)?Pr=Cn(Nr):location.hash.startsWith(`#/pucch/sim`)?Pr=br(Nr):location.hash.startsWith(`#/procedures`)?Pr=Mr(Nr):location.hash.startsWith(`#/channels`)?Pr=Ot(Nr):location.replace(`#/channels`)}window.addEventListener(`hashchange`,Fr),Fr();