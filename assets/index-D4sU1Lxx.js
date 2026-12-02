(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>`<span class="v">${e}</span>`,t=class extends Error{constructor(){super(`stale response dropped`),this.name=`StaleError`}},n=null,r=0,i=0,a=new Map;function o(){return n||(n=new Worker(new URL(`/assets/worker-0u0mGZN1.js`,``+import.meta.url),{type:`module`}),n.onmessage=e=>{let n=e.data,r=a.get(n.seq);r&&(a.delete(n.seq),n.kind===`error`?r.reject(Error(n.message)):n.kind===`compute`&&n.seq!==i?r.reject(new t):r.resolve(n))},n.onerror=e=>{let t=Error(e.message||`worker error`);for(let e of a.values())e.reject(t);a.clear()},n)}function s(e){let t=++r,n=new Promise((e,n)=>a.set(t,{resolve:e,reject:n}));return o().postMessage({...e,seq:t}),{seq:t,promise:n}}async function c(e){let{seq:t,promise:n}=s({kind:`compute`,config:e});i=t;let r=await n;return{result:r.result,ms:r.ms}}async function l(){let{promise:e}=s({kind:`presetTable`});return(await e).table}async function u(e,t,n){let{promise:r}=s({kind:`presetFr1`,bwMHz:e,scsKHz:t,tp:n});return(await r).config}var d=(e,t)=>Array.isArray(e)||Array.isArray(t)?JSON.stringify(e)===JSON.stringify(t):e===t,f=[{key:`grid`,url:`cbw`,path:`carrier.carrierBandwidth`,type:`int`},{key:`fft`,url:`fft`,path:`nFft`,type:`int`},{key:`rb0`,url:`rb0`,path:`alloc.RB_start`,type:`int`},{key:`nrb`,url:`nrb`,path:`alloc.L_RBs`,type:`int`},{key:`mcs`,url:`mcs`,path:`alloc.I_MCS`,type:`int`},{key:`map`,url:`map`,path:`alloc.mappingType`,type:`str`},{key:`s`,url:`s`,path:`alloc.S`,type:`int`},{key:`len`,url:`l`,path:`alloc.L`,type:`int`},{key:`mtab`,url:`mtab`,path:`pusch.mcs_Table`,type:`nstr`},{key:`mtabtp`,url:`mtabtp`,path:`pusch.mcs_TableTransformPrecoder`,type:`nstr`},{key:`pi2`,url:`pi2`,path:`pusch.tp_pi2BPSK`,type:`bool`},{key:`xoh`,url:`xoh`,path:`pusch.xOverhead`,type:`nint`},{key:`rnti`,url:`rnti`,path:`slot.n_RNTI`,type:`hex`},{key:`nid`,url:`nid`,path:`pusch.dataScramblingIdentityPUSCH`,type:`nint`},{key:`pci`,url:`pci`,path:`cell.physCellId`,type:`int`},{key:`sid0`,url:`sid0`,path:`pusch.scramblingID0`,type:`nint`},{key:`sid1`,url:`sid1`,path:`pusch.scramblingID1`,type:`nint`},{key:`npid`,url:`npid`,path:`pusch.nPUSCH_Identity`,type:`nint`},{key:`ghop`,url:`gh`,path:`cell.groupHoppingEnabledTransformPrecoding`,type:`nstr`},{key:`sghop`,url:`sgh`,path:`pusch.sequenceGroupHopping`,type:`nstr`},{key:`shop`,url:`sh`,path:`pusch.sequenceHopping`,type:`nstr`},{key:`scid`,url:`scid`,path:`alloc.n_SCID`,type:`int`},{key:`fh`,url:`fh`,path:`pusch.frequencyHopping`,type:`nstr`},{key:`fhol`,url:`fho`,path:`pusch.frequencyHoppingOffsetLists`,type:`nlist`},{key:`fhf`,url:`fhf`,path:`alloc.frequencyHoppingFlag`,type:`bool`},{key:`fhi`,url:`fhi`,path:`alloc.frequencyHoppingOffsetIndex`,type:`int`},{key:`l0`,url:`pos`,path:`cell.dmrs_TypeA_Position`,type:`int`},{key:`add`,url:`add`,path:`pusch.dmrs_AdditionalPosition`,type:`int`},{key:`dtype`,url:`dt`,path:`pusch.dmrs_Type`,type:`nstr`},{key:`mlen`,url:`ml`,path:`pusch.maxLength`,type:`nstr`},{key:`nsf`,url:`nsf`,path:`slot.n_sf`,type:`int`},{key:`rv`,url:`rv`,path:`alloc.rv_id`,type:`int`},{key:`bits`,url:`bits`,path:`bits.kind`,type:`str`},{key:`tx`,url:`tx`,path:`pusch.txConfig`,type:`nstr`},{key:`nports`,url:`ports`,path:`srs.nrofSRS_Ports`,type:`int`},{key:`subset`,url:`cbs`,path:`pusch.codebookSubset`,type:`nstr`},{key:`layers`,url:`v`,path:`alloc.nrofLayers`,type:`int`},{key:`tpmi`,url:`tpmi`,path:`alloc.TPMI`,type:`int`},{key:`aport`,url:`ap`,path:`alloc.antennaPorts`,type:`int`},{key:`ptrs`,url:`ptrs`,path:`pusch.ptrs.enabled`,type:`bool`},{key:`ptd`,url:`ptd`,path:`pusch.ptrs.timeDensity`,type:`nlist`},{key:`pfd`,url:`pfd`,path:`pusch.ptrs.frequencyDensity`,type:`nlist`},{key:`pre`,url:`pre`,path:`pusch.ptrs.resourceElementOffset`,type:`nstr`},{key:`ppw`,url:`ppw`,path:`pusch.ptrs.ptrs_Power`,type:`str`},{key:`assoc`,url:`pa`,path:`alloc.ptrs_DMRS_association`,type:`int`},{key:`pmax`,url:`pmax`,path:`pusch.ptrs.maxNrofPorts`,type:`str`},{key:`ppi`,url:`ppi`,path:`srs.ptrs_PortIndex`,type:`nlist`},{key:`psd`,url:`psd`,path:`pusch.ptrs.sampleDensity`,type:`list`},{key:`ptdt`,url:`ptdt`,path:`pusch.ptrs.timeDensityTransformPrecoding`,type:`nstr`},{key:`seed`,url:`seed`,path:`bits.seed`,type:`int`}],p=Object.fromEntries(f.map(e=>[e.key,e])),m=new Map(f.map(e=>[e.url,e])),h=()=>({bw:20,scs:30,tp:!1,ov:{}});function g(e,t){let n=e;for(let e of t.split(`.`))n=n?.[e];return n??null}function _(e,t,n){let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i=i[e]??={};i[r[r.length-1]]=n}function v(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.ov))_(n,p[e].path,r);return n}function y(e,t){let n=t.trim();switch(e){case`str`:return{v:n};case`nstr`:return{v:n===``?null:n};case`bool`:return n===`1`||n===`true`?{v:!0}:n===`0`||n===`false`?{v:!1}:{err:`1 か 0 で指定してください`};case`nint`:case`int`:return e===`nint`&&n===``?{v:null}:/^-?\d+$/.test(n)?{v:Number(n)}:{err:`整数で入力してください`};case`list`:case`nlist`:{if(e===`nlist`&&n===``)return{v:null};let t=n.split(/[\s,、]+/).filter(Boolean);return t.length&&t.every(e=>/^-?\d+$/.test(e))?{v:t.map(Number)}:{err:`整数をカンマ区切りで入力してください（例: 5, 10, 20）`}}case`hex`:{let e=/^(?:0x)?([0-9a-f]+)$/i.exec(n);return e&&e[1].length<=8?{v:parseInt(e[1],16)}:{err:`16 進数で入力してください（例: 0x4601）`}}}}function b(e,t){return t==null?``:e===`bool`?t?`1`:`0`:Array.isArray(t)?t.join(`,`):e===`hex`?`0x${t.toString(16).toUpperCase()}`:String(t)}function x(e,t,n,r){d(g(t,p[n].path),r)?delete e.ov[n]:e.ov[n]=r}var S=`#/pusch/sim`;function C(e){let t=new URLSearchParams;e.bw!==20&&t.set(`bw`,String(e.bw)),e.scs!==30&&t.set(`scs`,String(e.scs)),e.tp&&t.set(`tp`,`1`);for(let n of f){let r=e.ov[n.key];r!==void 0&&(r===null?(n.type===`nstr`||n.type===`nint`||n.type===`nlist`)&&t.set(n.url,``):t.set(n.url,n.type===`hex`?r.toString(16):b(n.type,r)))}let n=t.toString();return S+(n?`?${n}`:``)}function w(e){let t=h(),n=new URLSearchParams(e.split(`?`)[1]??``),r=Number(n.get(`bw`)),i=Number(n.get(`scs`));Number.isInteger(r)&&r>0&&(t.bw=r),Number.isInteger(i)&&i>0&&(t.scs=i),t.tp=n.get(`tp`)===`1`;for(let[e,r]of n){let n=m.get(e);if(!n)continue;let i=y(n.type,r);`v`in i&&(t.ov[n.key]=i.v)}return t}var T=(e,t=!1)=>e===1?`pi/2-BPSK`:e===2?`QPSK`:e===4?`16QAM`:e===6?`64QAM`:e===8?`256QAM`:t?`pi/2-BPSK`:`QPSK`,E=(e,t)=>`<div class="seg" role="radiogroup" data-k="${e}">${t.map(([e,t])=>`<button type="button" role="radio" aria-checked="false" data-v="${e}">${t}</button>`).join(``)}</div>`,D=(e,t,n,r={})=>`
  <div class="fd" data-fd="${e}">
    <div class="fd-h"><span class="fd-l">${t}</span>${r.sym?`<span class="fd-s">${r.sym}</span>`:``}${r.reset===!1?``:`<button type="button" class="reset" data-reset="${e}" title="プリセットの値に戻す" hidden>戻す</button>`}</div>
    ${n}
    <p class="fd-err" hidden><span aria-hidden="true">!</span><span class="msg"></span></p>
    <p class="fd-hint">${r.hint??``}</p>
  </div>`,O=(e,t=``)=>`<input type="text" inputmode="numeric" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,k=(e,t=``)=>`<input type="text" data-k="${e}" autocomplete="off" spellcheck="false"${t?` placeholder="${t}"`:``}>`,A=(e,t)=>`<select data-k="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</select>`,j={"pi/2-BPSK":`π/2-BPSK`},M=e=>e.slot.n_sf%2==1?`奇数`:`偶数`,N=[128,256,512,1024,2048,4096,8192];function ee(t){let n=[...new Set(t.map(e=>e.bwMHz))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e.scsKHz))].sort((e,t)=>e-t);return`
  <form class="panel" aria-label="送信パラメータ" onsubmit="return false">
    <p class="panel-err" id="panel-err" hidden></p>
    <section>
      <h3>キャリア</h3>
      <div class="row2">
        <div class="fd"><div class="fd-h"><span class="fd-l">チャネル帯域幅</span></div>
          <select data-k="bw">${n.map(e=>`<option value="${e}">${e} MHz</option>`).join(``)}</select></div>
        <div class="fd"><div class="fd-h"><span class="fd-l">SCS</span><span class="fd-s">kHz</span></div>
          ${E(`scs`,r.map(e=>[String(e),String(e)]))}</div>
      </div>
      <p class="preset-note" id="preset-note"></p>
      <div class="row2">
        ${D(`grid`,`グリッド幅`,O(`grid`),{sym:`${e(`N`)}<sub>grid</sub><sup>size</sup>`})}
        ${D(`fft`,`FFT サイズ`,A(`fft`,N.map(String)),{sym:`${e(`N`)}<sub>FFT</sub>`})}
      </div>
    </section>

    <section>
      <h3>割当</h3>
      <div class="alloc" aria-hidden="true"><span id="alloc-bar"></span><span id="alloc-bar2" class="hop2" hidden></span></div>
      <div class="row2">
        ${D(`rb0`,`開始`,O(`rb0`),{sym:`${e(`RB`)}<sub>start</sub>`})}
        ${D(`nrb`,`RB 数`,O(`nrb`),{sym:`${e(`L`)}<sub>RBs</sub>`})}
      </div>
      ${D(`map`,`PUSCH mapping type`,E(`map`,[[`typeA`,`type A`],[`typeB`,`type B`]]))}
      <div class="row2">
        ${D(`s`,`開始シンボル`,O(`s`),{sym:e(`S`)})}
        ${D(`len`,`シンボル数`,O(`len`),{sym:e(`L`)})}
      </div>
      <p class="fd-hint" id="sliv-hint"></p>
      <div class="slot-strip" id="slot-strip" aria-hidden="true">${Array.from({length:14},(e,t)=>`<i data-l="${t}">${t}</i>`).join(``)}</div>
      <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span><span><i class="ss-n"></i>使わない</span></div>
      ${D(`fh`,`周波数ホッピング（frequencyHopping）`,E(`fh`,[[``,`未設定`],[`intraSlot`,`intraSlot`],[`interSlot`,`interSlot`]]),{hint:`38.214 6.3.1。選ぶと RB<sub>offset</sub> の候補と DCI の flag = 1 を入れ、2 つ目のホップが収まらなければ RB 数を減らす`})}
      ${D(`fhf`,`Frequency hopping flag（DCI）`,E(`fhf`,[[`0`,`0（ホップしない）`],[`1`,`1`]]),{hint:`frequencyHopping が未設定なら DCI 0_1 のこのフィールドは 0 ビット（38.212 7.3.1.1.2）`})}
      <div id="fh-detail">
        ${D(`fhi`,`RB<sub>offset</sub>（DCI で候補から選ぶ）`,`<select data-k="fhi"></select>`,{hint:`Frequency domain resource assignment の上位 N<sub>UL,hop</sub> ビット`})}
        <details class="fd-more"><summary>詳細（RRC の候補リスト）</summary>
          ${D(`fhol`,`frequencyHoppingOffsetLists`,k(`fhol`,`例: 5, 10`),{sym:`${e(`RB`)}<sub>offset</sub>`,hint:``})}
        </details>
      </div>
    </section>

    <section>
      <h3>MCS</h3>
      ${D(`mcs`,`MCS インデックス`,`<select data-k="mcs">${Array.from({length:32},(e,t)=>`<option value="${t}">${t}</option>`).join(``)}</select>`,{sym:`${e(`I`)}<sub>MCS</sub>`})}
      ${D(`mtab`,`MCS テーブル（mcs-Table）`,E(`mtab`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]),{reset:!0})}
      ${D(`mtabtp`,`MCS テーブル（mcs-TableTransformPrecoder）`,E(`mtabtp`,[[``,`未設定 = 64QAM`],[`qam256`,`qam256`],[`qam64LowSE`,`qam64LowSE`]]))}
      ${D(`pi2`,`π/2-BPSK（tp-pi2BPSK）`,E(`pi2`,[[`0`,`無効`],[`1`,`有効`]]),{sym:`${e(`q`)} = 1`,hint:`有効にすると表の `+e(`I`)+`<sub>MCS</sub> 0, 1 が π/2-BPSK になる（Table 6.1.4.1-x）`})}
      <div class="fd"><div class="fd-h"><span class="fd-l">Transform precoding</span></div>
        <button type="button" class="switch" role="switch" data-k="tp" aria-checked="false"><span></span>DFT-s-OFDM</button>
        <p class="fd-hint">オフにすると CP-OFDM。プリセットの RB 数も変わる</p></div>
    </section>

    <section>
      <h3>識別子</h3>
      <div class="row2">
        ${D(`rnti`,`C-RNTI`,O(`rnti`),{sym:`${e(`n`)}<sub>RNTI</sub>`})}
        ${D(`nid`,`スクランブル ID`,O(`nid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub>`,hint:``})}
        ${D(`pci`,`セル ID`,O(`pci`),{sym:`${e(`N`)}<sub>ID</sub><sup>cell</sup>`})}
        ${D(`nsf`,`スロット番号`,O(`nsf`),{sym:`${e(`n`)}<sub>s,f</sub><sup>μ</sup>`})}
        ${D(`sid0`,`scramblingID0`,O(`sid0`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>0</sup>`})}
        ${D(`sid1`,`scramblingID1`,O(`sid1`,`未設定`),{sym:`${e(`N`)}<sub>ID</sub><sup>1</sup>`})}
        ${D(`npid`,`nPUSCH-Identity`,O(`npid`,`未設定`),{sym:`${e(`n`)}<sub>ID</sub><sup>PUSCH</sup>`})}
        ${D(`scid`,`n_SCID`,E(`scid`,[[`0`,`0`],[`1`,`1`]]),{sym:`${e(`n`)}<sub>SCID</sub>`})}
      </div>
    </section>

    <section>
      <h3>DMRS</h3>
      ${D(`l0`,`dmrs-TypeA-Position`,E(`l0`,[[`2`,`pos2`],[`3`,`pos3`]]),{sym:`${e(`l`)}<sub>0</sub>`})}
      ${D(`add`,`dmrs-AdditionalPosition`,E(`add`,[[`0`,`pos0`],[`1`,`pos1`],[`2`,`pos2`],[`3`,`pos3`]]),{hint:`maxLength = len2 では pos0, pos1 だけ（38.214 6.2.2）`})}
      ${D(`dtype`,`dmrs-Type`,E(`dtype`,[[``,`type 1（省略）`],[`type2`,`type 2`]]),{hint:`transform precoding 有効時は type 1 だけ`})}
      ${D(`mlen`,`maxLength`,E(`mlen`,[[``,`len1（省略）`],[`len2`,`len2`]]),{hint:`len2 なら DCI の Antenna ports で single / double-symbol を選ぶ`})}
      <div id="dmrs-hop">
        ${D(`ghop`,`groupHoppingEnabledTransformPrecoding`,E(`ghop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`セル共通（PUSCH-ConfigCommon）のグループホッピング`})}
        ${D(`sghop`,`sequenceGroupHopping`,E(`sghop`,[[``,`省略`],[`disabled`,`disabled`]]),{hint:`disabled でセルのグループホッピングを止める。省略は Msg3 と同じ`})}
        ${D(`shop`,`sequenceHopping`,E(`shop`,[[``,`省略`],[`enabled`,`enabled`]]),{hint:`省略は Msg3 と同じ（なし）。グループホッピングとは同時に使えない`})}
      </div>
    </section>

    <section>
      <h3>アンテナとレイヤ</h3>
      ${D(`tx`,`txConfig`,E(`tx`,[[``,`未設定`],[`codebook`,`codebook`],[`nonCodebook`,`nonCodebook`]]),{hint:`未設定は 1 ポート・1 レイヤ（W = 1）`})}
      ${D(`nports`,`アンテナポート数（nrofSRS-Ports）`,E(`nports`,[[`1`,`1`],[`2`,`2`],[`4`,`4`]]),{sym:e(`ρ`)})}
      ${D(`layers`,`レイヤ数（DCI）`,E(`layers`,[[`1`,`1`],[`2`,`2`],[`3`,`3`],[`4`,`4`]]),{sym:e(`υ`)})}
      ${D(`subset`,`codebookSubset`,E(`subset`,[[`fullyAndPartialAndNonCoherent`,`full`],[`partialAndNonCoherent`,`partial`],[`nonCoherent`,`non`]]),{hint:`DCI で指せる TPMI のコヒーレンス（38.212 Table 7.3.1.1.2-2〜-5）`})}
      ${D(`tpmi`,`TPMI（DCI）`,`<select data-k="tpmi"></select>`,{sym:`38.211 6.3.1.5`})}
      ${D(`aport`,`Antenna ports（DCI）`,`<select data-k="aport"></select>`)}
    </section>

    <section>
      <h3>PT-RS</h3>
      ${D(`ptrs`,`phaseTrackingRS`,E(`ptrs`,[[`0`,`未設定`],[`1`,`設定`]]),{hint:`DMRS-UplinkConfig の PTRS-UplinkConfig`})}
      <div id="ptrs-cp">
        <div class="row2">
          ${D(`ptd`,`timeDensity`,k(`ptd`,`省略 → L = 1`),{sym:`ptrs-MCS<sub>1..3</sub>`})}
          ${D(`pfd`,`frequencyDensity`,k(`pfd`,`省略 → K = 2`),{sym:`${e(`N`)}<sub>RB0</sub>, ${e(`N`)}<sub>RB1</sub>`})}
        </div>
        ${D(`pre`,`resourceElementOffset`,E(`pre`,[[``,`00（省略）`],[`offset01`,`01`],[`offset10`,`10`],[`offset11`,`11`]]))}
        ${D(`pmax`,`maxNrofPorts`,E(`pmax`,[[`n1`,`n1`],[`n2`,`n2`]]),{hint:`n2 は codebook（2・4 ポート、codebookSubset = partial / non）か nonCodebook（38.214 6.2.3.1）`})}
        ${D(`ppi`,`ptrs-PortIndex（SRS リソースごと）`,k(`ppi`,`省略 → すべて n0`),{hint:`nonCodebook のレイヤ 0, 1, … の SRS リソースの値（0 = n0, 1 = n1）をカンマ区切り`})}
        <div class="row2">
          ${D(`ppw`,`ptrs-Power`,E(`ppw`,[[`p00`,`00`],[`p01`,`01`]]))}
          ${D(`assoc`,`PTRS-DMRS association（DCI）`,`<select data-k="assoc"></select>`)}
        </div>
      </div>
      <div id="ptrs-tp">
        ${D(`psd`,`sampleDensity`,k(`psd`),{sym:`${e(`N`)}<sub>RB0</sub>..${e(`N`)}<sub>RB4</sub>`,hint:`Table 6.2.3.2-1 のしきい値 5 個（カンマ区切り）`})}
        ${D(`ptdt`,`timeDensityTransformPrecoding`,E(`ptdt`,[[``,`d1（省略）`],[`d2`,`d2`]]))}
      </div>
      <p class="fd-hint ptrs-status" id="ptrs-status"></p>
    </section>

    <section>
      <h3>トランスポートブロック</h3>
      ${D(`xoh`,`xOverhead`,E(`xoh`,[[``,`なし`],[`6`,`6`],[`12`,`12`],[`18`,`18`]]),{sym:`${e(`N`)}<sub>oh</sub><sup>PRB</sup>`,hint:`PUSCH-ServingCellConfig の xOverhead。TBS の RE 数から引く`})}
      ${D(`rv`,`冗長バージョン`,E(`rv`,[[`0`,`0`],[`1`,`1`],[`2`,`2`],[`3`,`3`]]),{sym:e(`rv`)+`<sub>id</sub>`})}
      ${D(`bits`,`ビット列の種類`,E(`bits`,[[`random`,`乱数`],[`zeros`,`全 0`],[`ones`,`全 1`],[`alternating`,`交互`]]),{hint:`TB の中身 a の生成方法`})}
      ${D(`seed`,`シード`,O(`seed`))}
    </section>

    <section class="derived" aria-label="派生値">
      <h3>この設定で決まる値</h3>
      <dl id="derived"></dl>
    </section>
  </form>`}var te=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`);function ne(e,t,n){let r=e.map(([e,t])=>Math.hypot(e,t)).filter(e=>e>1e-6),i=r.length?Math.max(...r):1,a=[[1,`1`],[Math.SQRT2,`1/√2`],[2,`1/2`],[2*Math.SQRT2,`1/(2√2)`],[2*Math.sqrt(3),`1/(2√3)`],[4,`1/4`]].find(([e])=>Math.abs(1/e-i)<1e-5)?.[1]??i.toFixed(3),o=([e,t])=>Math.hypot(e,t)<1e-6?`0`:Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`,s=Array.from({length:n},(r,i)=>Array.from({length:t},(t,r)=>o(e[r*n+i])).join(` `));return`${a===`1`?``:a+` `}[${s.join(` | `)}]`}var P={fullCoherent:`full`,partialCoherent:`partial`,nonCoherent:`non`};function re(t,n){let{st:r,base:i}=n,a=e=>t.querySelector(e),o=e=>e in r.ov?r.ov[e]:i?g(i,p[e].path):null,s=Math.log2(r.scs/15),c=n.derived,l=(e,t)=>n.table.some(n=>n.bwMHz===e&&n.scsKHz===t),u=a(`select[data-k=bw]`);u.value=String(r.bw),u.querySelectorAll(`option`).forEach(e=>{e.disabled=!l(+e.value,r.scs)}),a(`.seg[data-k=scs]`).querySelectorAll(`[role=radio]`).forEach(e=>{e.setAttribute(`aria-checked`,String(+e.dataset.v===r.scs)),e.disabled=!l(r.bw,+e.dataset.v),e.title=e.disabled?`${r.bw} MHz は 38.101-1 Table 5.3.2-1 に ${e.dataset.v} kHz の定義がありません`:``}),a(`[data-k=tp]`).setAttribute(`aria-checked`,String(r.tp)),a(`#preset-note`).innerHTML=i?`38.101-1 Table 5.3.2-1 のプリセット: ${e(`N`)}<sub>grid</sub> = ${i.carrier.carrierBandwidth} RB, ${e(`N`)}<sub>FFT</sub> = ${i.nFft}`:``;let d=new Map,f=new Set(Object.values(p).map(e=>e.path)),m=[];for(let e of n.errors)f.has(e.field)?d.set(e.field,[...d.get(e.field)??[],e.message]):m.push(`${e.field}: ${e.message}`);let h=a(`#panel-err`);h.hidden=m.length===0,h.textContent=m.join(` / `);let _={nsf:`0〜${10*2**s-1}（10·2<sup>μ</sup> − 1, μ = ${s}）`,nid:n.derived?`未設定のときセル ID を使う。いまの ${e(`n`)}<sub>ID</sub> = ${n.derived.n_ID}`:``,rnti:`16 進数（0x を付けても可）`};for(let e of t.querySelectorAll(`[data-fd]`)){let t=e.dataset.fd,i=p[t],a=t in r.ov,s=n.bad[t]??d.get(i.path)?.join(` `);e.classList.toggle(`changed`,a),e.classList.toggle(`bad`,!!s);let c=e.querySelector(`.reset`);c&&(c.hidden=!a);let l=e.querySelector(`.fd-err`);l.hidden=!s,l.querySelector(`.msg`).textContent=s??``;let u=e.querySelector(`.fd-hint`);t in _&&(u.innerHTML=_[t]),u.hidden=!!s||!u.innerHTML;let f=o(t),m=e.querySelector(`input, select`);if(m&&(m!==document.activeElement&&!(t in n.bad)&&(m.value=b(i.type,f)),m instanceof HTMLSelectElement&&![...m.options].some(e=>e.value===m.value))){let e=new Option(String(f),String(f));m.add(e),m.value=String(f)}e.querySelector(`.seg`)?.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e.dataset.v===b(i.type,f))))}let v=n.mimo??null,y=(e,t)=>{let n=a(`select[data-k=${e}]`),r=JSON.stringify(t);if(n.dataset.sig!==r&&(n.innerHTML=t.map(([e,t,n])=>`<option value="${e}"${n?` disabled`:``}>${t}</option>`).join(``),n.dataset.sig=r),n!==document.activeElement&&(n.value=b(`int`,o(e))),![...n.options].some(e=>e.value===n.value)){let t=String(o(e));n.add(new Option(`${t}（この表に無い）`,t)),n.value=t}};if(v){let e=String(o(`subset`)??`fullyAndPartialAndNonCoherent`),t=t=>e===`nonCoherent`?t===`nonCoherent`:e!==`partialAndNonCoherent`||t!==`fullCoherent`;if(y(`tpmi`,v.tpmis.length?v.tpmis.map((e,n)=>[String(n),`${n}: ${ne(e.W,v.nPorts,v.nLayers)}（${P[e.coherence]}）`,!t(e.coherence)]):[[`0`,`0（W = 1、表を使わない）`]]),y(`aport`,v.antennaPortsRows.map(e=>[String(e.value),`${e.value}: ポート ${e.ports.join(`, `)}・CDM グループ ${e.nCdm}${v.antennaPortsLen2?`・${e.frontLoad===2?`double`:`single`}`:``}`])),o(`pmax`)===`n2`){let e=n.ptrs?.ports??[],t=(t,n)=>{let r=e.find(e=>e.port===t);if(!r)return`ポート ${t} は送らない`;let i=r.sharingLayers[n];return i===void 0?`ポート ${t} は ${n+1} 番目が無い`:`ポート ${t} → DM-RS ${v.dmrsPorts[i]?.port??`?`}`};y(`assoc`,[0,1,2,3].map(e=>[String(e),`${e>>1&1}${e&1}: ${t(0,e>>1&1)}、${t(1,e&1)}`]))}else y(`assoc`,Array.from({length:v.nLayers},(e,t)=>[String(t),`${t}: ${t+1} 番目の DM-RS ポート（${v.dmrsPorts[t]?.port??`?`}）`]));let i=a(`[data-fd=aport] .fd-hint`);i.innerHTML=`38.212 ${v.antennaPortsTable}（rank ${v.nLayers}${r.tp?`、TP 有効`:``}、dmrs-Type ${v.dmrsType2?2:1}、maxLength ${v.antennaPortsLen2?2:1}）`,i.hidden=!!d.get(`alloc.antennaPorts`);let s=a(`[data-fd=tpmi] .fd-hint`);s.innerHTML=v.codebookTable>0?`Table 6.3.1.5-${v.codebookTable}（${v.nPorts} ポート・${v.nLayers} レイヤ）。灰色は codebookSubset で指せない`:``,s.hidden=!s.innerHTML||!!d.get(`alloc.TPMI`)}let x=o(`tx`);a(`[data-fd=nports]`).hidden=x!==`codebook`,a(`[data-fd=subset]`).hidden=x!==`codebook`,a(`[data-fd=tpmi]`).hidden=x!==`codebook`;let S=o(`ptrs`)===!0;a(`[data-fd=ppi]`).hidden=x!==`nonCodebook`||o(`pmax`)!==`n2`,a(`#ptrs-cp`).hidden=!S||r.tp,a(`#ptrs-tp`).hidden=!S||!r.tp;let C=a(`#ptrs-status`),w=n.ptrs??null;C.innerHTML=!w||!S?``:w.present?w.transformPrecoding?`PT-RS あり: ${w.N_group} グループ × ${w.N_samp} サンプル、${e(`L`)}<sub>PT-RS</sub> = ${w.L}`:`PT-RS あり: ${e(`L`)}<sub>PT-RS</sub> = ${w.L}、${e(`K`)}<sub>PT-RS</sub> = ${w.K}、${w.ports.map(e=>`PT-RS ポート ${e.port} → DM-RS ポート ${e.dmrsPort}（レイヤ ${e.layer}）`).join(`、`)}`:`PT-RS なし: ${w.reason}`,C.hidden=!C.innerHTML;let E=o(`fh`)!==null&&o(`fh`)!==``;a(`#fh-detail`).hidden=!E,a(`[data-fd=fhi]`).hidden=o(`fhf`)!==!0;{let t=o(`fhol`)??[],r=Number(o(`grid`))||0,i=e=>r&&e===r-Math.floor(r/4)?`${e} RB（= −⌊N/4⌋ mod N）`:`${e} RB`;y(`fhi`,t.length?t.map((e,n)=>[String(n),`${n.toString(2).padStart(t.length>2?2:1,`0`)}: ${i(e)}`]):[[`0`,`0（候補が未設定）`]]);let s=Number(o(`grid`))||0,c=a(`[data-fd=fhol] .fd-hint`);c.innerHTML=`${e(`N`)}<sub>BWP</sub><sup>size</sup> = ${s} なので ${s<50?2:4} 個（50 PRB 未満は 2 個、以上は 4 個。値は 1〜274）。初期値は Msg3 の 38.213 Table 8.3-1 にならう（⌊N/2⌋, ⌊N/4⌋${s<50?``:`、−⌊N/4⌋、4 個目は 3⌊N/8⌋`}）`,c.hidden=!!d.get(`pusch.frequencyHoppingOffsetLists`);let l=a(`#fh-detail .fd-more`);(d.get(`pusch.frequencyHoppingOffsetLists`)||n.bad.fhol)&&(l.open=!0)}let D=r.tp;a(`[data-fd=mtab]`).hidden=D,a(`[data-fd=mtabtp]`).hidden=!D,a(`[data-fd=pi2]`).hidden=!D,a(`#dmrs-hop`).hidden=!D;let O=n.mcs??null;[...a(`select[data-k=mcs]`).options].forEach((e,t)=>{let n=O?.rows[t];e.textContent=n?n.R_x1024===null?`${t}: reserved`:`${t}: ${j[T(n.Q_m)]??T(n.Q_m)} ${n.R_x1024}/1024`:String(t),e.disabled=!!n&&n.R_x1024===null});let k=a(`[data-fd=mcs] .fd-hint`);O&&(k.innerHTML=`${O.table} の行 ${O.I_MCS}: ${e(`Q`)}<sub>m</sub> = ${O.Q_m}（${j[T(O.Q_m)]??T(O.Q_m)}）, ${e(`R`)} = ${O.R_x1024}/1024`,k.hidden=!!(n.bad.mcs||d.get(`alloc.I_MCS`)));let A=a(`#sliv-hint`);A.innerHTML=O?`SLIV = ${O.SLIV}（${e(`S`)} = ${O.S}, ${e(`L`)} = ${O.L}）`:``,A.hidden=!O;let N=Number(o(`s`))||0,ee=Number(o(`len`))||0,re=c&&O&&O.S===N&&O.L===ee?c.dmrsSymbols:[],F=c&&O&&O.S===N&&O.L===ee?c.hops??[]:[];a(`#slot-strip`).querySelectorAll(`i`).forEach(e=>{let t=+e.dataset.l;e.className=re.includes(t)?`ss-d`:t>=N&&t<N+ee?`ss-p`:`ss-n`,F.length>1&&t===F[1].lStart&&e.classList.add(`hop-start`)});let I=Number(o(`grid`))||1,L=Number(o(`nrb`))||0,R=F.length?F[0].RB_start:Number(o(`rb0`))||0,ie=(e,t)=>{let n=Math.min(Math.max(t/I,0),1),r=Math.min(Math.max(L/I,0),1-n);e.style.left=`${n*100}%`,e.style.width=`${Math.max(r*100,.8)}%`};ie(a(`#alloc-bar`),R);let ae=a(`#alloc-bar2`);ae.hidden=F.length<2,F.length>1&&ie(ae,F[1].RB_start);let z=[];if(c&&n.cfg){if(z.push([`${e(`M`)}<sub>sc</sub><sup>PUSCH</sup>`,String(c.M_sc)]),z.push([`${e(`G`)}（ビット数）`,te(c.G)]),n.ulsch){let t=n.ulsch;z.push([`${e(`B`)} / ${e(`C`)} / ${e(`Z`)}<sub>c</sub>`,`${t.B} / ${t.C} / ${t.Z_c}（BG${t.BG}）`])}if(n.mcs&&(z.push([`TBS（${e(`A`)}）`,`${te(n.mcs.TBS)} ビット`]),z.push([`${e(`R`)}×1024`,`${n.mcs.R_x1024}（${(n.mcs.R_x1024/1024).toFixed(4)}）`])),z.push([`${e(`Q`)}<sub>m</sub>`,`${c.Q_m}（${j[T(c.Q_m)]??T(c.Q_m)}）`]),z.push([`${e(`c`)}<sub>init</sub>`,`0x${c.c_init.toString(16).toUpperCase()}`]),z.push([`${e(`n`)}<sub>ID</sub>`,String(c.n_ID)]),z.push([`DMRS シンボル ${e(`l`)}`,c.dmrsSymbols.join(`, `)]),c.frequencyHopping&&c.hops?.length){let t=c.hops;z.push([`周波数ホッピング`,c.frequencyHopping===`intraSlot`?`intra-slot: ${e(`RB`)}<sub>start</sub> ${t[0].RB_start} → ${t[1].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}、${t[0].nSymbols} + ${t[1].nSymbols} シンボル）`:`inter-slot: このスロット（${e(`n`)}<sub>s</sub> ${M(n.cfg)}）は ${e(`RB`)}<sub>start</sub> = ${t[0].RB_start}（${e(`RB`)}<sub>offset</sub> = ${c.RB_offset}）`])}n.mimo&&z.push([`${e(`ρ`)} / ${e(`υ`)}`,`${n.mimo.nPorts} ポート / ${n.mimo.nLayers} レイヤ`]),n.ptrs?.present&&z.push([`PT-RS シンボル`,n.ptrs.symbols.join(`, `)]),z.push([`サンプルレート`,`${(c.sampleRateHz/1e6).toFixed(2)} MHz`]),c.transformPrecoding?(z.push([`${e(`n`)}<sub>ID</sub><sup>RS</sup>`,String(c.n_ID_RS)]),z.push([`${e(`u`)} / ${e(`v`)} / ${e(`M`)}<sub>ZC</sub>`,`${c.u} / ${c.v} / ${c.M_ZC}${c.groupHopping||c.sequenceHopping?`（最初の DMRS シンボル）`:``}`]),z.push([`DMRS のホッピング`,c.groupHopping?`グループ`:c.sequenceHopping?`系列`:`なし`])):z.push([`DMRS の ${e(`N`)}<sub>ID</sub>`,String(c.N_ID)])}if(n.ms){let e=c?.timingMs,t=e?Object.entries(e).map(([e,t])=>`${e} ${t.toFixed(1)}`).join(`, `)+` (ms)`:``;z.push([`計算時間`,`<span title="${t}">${n.ms.worker.toFixed(1)} ms</span>`]),z.push([`往復（ワーカー込み）`,`${n.ms.total.toFixed(0)} ms`])}a(`#derived`).innerHTML=z.length?z.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)+(n.busy?`<dt class="busy">計算中…</dt><dd></dd>`:``):`<dt>計算中…</dt><dd></dd>`}var F=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function I(e,t){e.querySelector(`canvas`)?.remove();let n=document.createElement(`canvas`),r=Math.max(e.clientWidth,80),i=devicePixelRatio||1;n.width=Math.round(r*i),n.height=Math.round(t*i),n.style.width=`${r}px`,n.style.height=`${t}px`,e.prepend(n);let a=n.getContext(`2d`);return a.scale(i,i),{cv:n,ctx:a,w:r,h:t}}function L(e){let t=e.querySelector(`.tip`);return t||(t=document.createElement(`div`),t.className=`tip`,t.setAttribute(`role`,`status`),e.append(t)),t}function R(e,t,n,r){let i=L(e);i.innerHTML=r,i.hidden=!1;let a=e.clientWidth,o=t+14+i.offsetWidth>a?t-14-i.offsetWidth:t+14;i.style.transform=`translate(${Math.max(0,o)}px, ${Math.max(0,n-i.offsetHeight-10)}px)`}var ie=e=>{let t=e.querySelector(`.tip`);t&&(t.hidden=!0)},ae=new WeakMap;function z(e,t){let n=ae.get(e);n&&(e.removeEventListener(`pointermove`,n.move),e.removeEventListener(`pointerleave`,n.leave));let r={move:n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=t(i,a);o?R(e,i,a,o):ie(e)},leave:()=>{ie(e),t(-1,-1)}};e.addEventListener(`pointermove`,r.move),e.addEventListener(`pointerleave`,r.leave),ae.set(e,r)}var B=(e,t=3)=>(Math.abs(e)<5e-4?`0`:e.toFixed(t)).replace(`-`,`−`),V=(e,t)=>`${B(e)} ${t<0?`−`:`+`} j${B(Math.abs(t))}`;function H(e,t,n){let{ctx:r,w:i,h:a}=I(e,n.mini?e.clientHeight||56:Math.min(e.clientWidth,340)),o=n.range??1.6,s=i/2,c=a/2,l=(Math.min(i,a)/2-(n.mini?2:22))/o,u=e=>s+e*l,d=e=>c-e*l;n.mini||(r.strokeStyle=F(`--grid-line`),r.lineWidth=1,r.beginPath(),r.moveTo(u(-o),c),r.lineTo(u(o),c),r.moveTo(s,d(o)),r.lineTo(s,d(-o)),r.stroke(),r.setLineDash([3,4]),r.beginPath(),r.arc(s,c,l,0,2*Math.PI),r.stroke(),r.setLineDash([]),r.fillStyle=F(`--ink-3`),r.font=`12px ${F(`--sans`)}`,r.fillText(`I`,u(o)-10,c-6),r.fillText(`Q`,s+6,d(o)+12),r.fillText(`|x| = 1`,s+l*.72,c-l*.72-4));let f=t.length/2,p=n.max??(n.mini?1500:6e3),m=Math.max(1,Math.floor(f/p));r.fillStyle=n.color,r.globalAlpha=n.mini?.55:f/m>1500?.35:.8;let h=n.mini?1:2;for(let e=0;e<f;e+=m)r.fillRect(u(t[2*e])-h,d(t[2*e+1])-h,2*h,2*h);if(r.globalAlpha=1,!n.mini){if(n.ideal&&n.ideal.length<=64)for(let e of n.ideal)r.strokeStyle=F(`--ink`),r.lineWidth=1,r.beginPath(),r.arc(u(e.re),d(e.im),4,0,2*Math.PI),r.stroke();z(e,(e,r)=>{if(e<0)return null;if(n.ideal){let t=n.ideal[0],i=1/0;for(let a of n.ideal){let n=(u(a.re)-e)**2+(d(a.im)-r)**2;n<i&&(i=n,t=a)}return i<400?`<b>${t.bits}</b><span>${V(t.re,t.im)}</span>`:null}let i=-1,a=1/0;for(let n=0;n<f;n+=m){let o=(u(t[2*n])-e)**2+(d(t[2*n+1])-r)**2;o<a&&(a=o,i=n)}return i>=0&&a<100?`<b>${n.label??`x`}(${i})</b><span>${V(t[2*i],t[2*i+1])}</span>`:null})}}function oe(e,t){let{ctx:n,w:r,h:i}=I(e,t.h??220),a={l:48,r:12,t:12,b:34},o=t.x.length,s=t.x[0],c=t.x[o-1],l=e=>t.logY?Math.log10(Math.max(e,1e-6)):e,u=1/0,d=-1/0;for(let e of t.series)for(let t=0;t<o;t++){let n=l(e.y[t]);isFinite(n)&&(u=Math.min(u,n),d=Math.max(d,n))}t.yMin!==void 0&&(u=l(t.yMin)),t.yMax!==void 0&&(d=l(t.yMax)),d===u&&(d=u+1);let f=e=>a.l+(e-s)/(c-s)*(r-a.l-a.r),p=e=>a.t+(1-(l(e)-u)/(d-u))*(i-a.t-a.b),m=t.xFmt??(e=>B(e,0)),h=t.yFmt??(e=>B(e,2));n.font=`11.5px ${F(`--sans`)}`;for(let[e,r,o]of t.bands??[])n.fillStyle=F(`--band`),n.fillRect(f(e),a.t,f(r)-f(e),i-a.t-a.b),o&&f(r)-f(e)>22&&(n.fillStyle=F(`--ink-3`),n.fillText(o,f(e)+3,a.t+12));n.strokeStyle=F(`--grid-line`),n.fillStyle=F(`--ink-3`),n.lineWidth=1;let g=t.logY?Array.from({length:Math.floor(d)-Math.ceil(u)+1},(e,t)=>10**(Math.ceil(u)+t)):U(u,d,4);for(let e of g){let i=Math.round(p(e))+.5;n.beginPath(),n.moveTo(a.l,i),n.lineTo(r-a.r,i),n.stroke(),n.textAlign=`right`,n.fillText(t.logY?`10${se(Math.round(Math.log10(e)))}`:h(e),a.l-6,i+4)}n.textAlign=`center`;for(let e of U(s,c,5))n.fillText(m(e),f(e),i-a.b+16);n.textAlign=`left`,n.fillText(t.xLabel,a.l,i-3),n.save(),n.translate(11,a.t+(i-a.t-a.b)/2),n.rotate(-Math.PI/2),n.textAlign=`center`,n.fillText(t.yLabel,0,0),n.restore(),(()=>{for(let e of t.series){n.strokeStyle=e.color,n.lineWidth=1.5,n.lineJoin=`round`,n.beginPath();let i=Math.max(1,Math.floor(o/(r-a.l-a.r)));for(let r=0;r<o;r+=i){let a=e.y[r],s=e.y[r];for(let t=r;t<Math.min(o,r+i);t++)a=Math.min(a,e.y[t]),s=Math.max(s,e.y[t]);let c=f(t.x[r]);r===0&&n.moveTo(c,p(e.y[r])),i>1?(n.lineTo(c,p(a)),n.lineTo(c,p(s))):n.lineTo(c,p(e.y[r]))}n.stroke()}})();let _=n.getImageData(0,0,n.canvas.width,n.canvas.height);z(e,e=>{if(n.putImageData(_,0,0),e<a.l||e>r-a.r)return null;let l=s+(e-a.l)/(r-a.l-a.r)*(c-s),u=0,d=1/0;for(let e=0;e<o;e+=Math.max(1,Math.floor(o/4e3))){let n=Math.abs(t.x[e]-l);n<d&&(d=n,u=e)}let g=f(t.x[u]);n.strokeStyle=F(`--ink-2`),n.beginPath(),n.moveTo(g,a.t),n.lineTo(g,i-a.b),n.stroke();for(let e of t.series)n.fillStyle=e.color,n.strokeStyle=F(`--card`),n.lineWidth=2,n.beginPath(),n.arc(g,p(e.y[u]),4,0,2*Math.PI),n.fill(),n.stroke();return`<b>${t.xLabel} ${m(t.x[u])}</b>${t.series.map(e=>`<span><i style="background:${e.color}"></i>${e.name} ${t.logY?e.y[u].toExponential(1):h(e.y[u])}</span>`).join(``)}`})}var se=e=>String(e).replace(`-`,`⁻`).replace(/\d/g,e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[+e]);function U(e,t,n){let r=t-e,i=10**Math.floor(Math.log10(r/n)),a=[1,2,5,10].map(e=>e*i).find(e=>r/e<=n)??i*10,o=[];for(let n=Math.ceil(e/a)*a;n<=t+1e-9;n+=a)o.push(+n.toFixed(10));return o}function W(e,t){let{ctx:n,w:r,h:i}=I(e,e.clientHeight||56),a=r/24,o=i/6;n.fillStyle=F(`--ink`);for(let e=0;e<144&&e<t.length;e++)t[e]&&n.fillRect(e%24*a+.5,Math.floor(e/24)*o+.5,a-1,o-1)}function ce(e,t){let{ctx:n,w:r,h:i}=I(e,e.clientHeight||56),a=t.length/2,o=1e-9;for(let e=0;e<a;e++)o=Math.max(o,Math.hypot(t[2*e],t[2*e+1]));n.fillStyle=F(`--series-1`);for(let e=0;e<r;e++){let s=Math.floor(e/r*a),c=Math.floor((e+1)/r*a),l=0;for(let e=s;e<c;e++)l=Math.max(l,Math.hypot(t[2*e],t[2*e+1]));let u=l/o*(i-4);n.fillRect(e,(i-u)/2,1,u)}}var G=[`#cde2fb`,`#9ec5f4`,`#6da7ec`,`#3987e5`,`#256abf`,`#184f95`,`#0d366b`];function le(e){let t=Math.min(Math.max(e,0),1)*(G.length-1),n=Math.min(Math.floor(t),G.length-2),r=t-n,i=parseInt(G[n].slice(1),16),a=parseInt(G[n+1].slice(1),16),o=e=>Math.round((i>>e&255)*(1-r)+(a>>e&255)*r);return`rgb(${o(16)},${o(8)},${o(0)})`}var ue=[`空き`,`データ`,`DMRS`,`PT-RS`,`データなし（CDM グループ）`,`他の CDM グループの DMRS（このレイヤは 0）`,`他のレイヤの PT-RS（このレイヤは 0）`],de=()=>[F(`--empty`),F(`--series-1`),F(`--series-2`),F(`--series-4`),F(`--cdm-rsv`),F(`--empty`),F(`--empty`)],fe=()=>({5:F(`--series-2`),6:F(`--series-4`)});function pe(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.strokeStyle=a,e.lineWidth=1.2,e.beginPath();for(let a=-i;a<r;a+=4)e.moveTo(t+a,n+i),e.lineTo(t+a+i,n);e.stroke(),e.restore()}function me(e,t,n,r,i,a=!1,o=300){let{ctx:s,w:c,h:l}=I(e,a?e.clientHeight||56:o),u=a?0:40,d=a?0:22,f=(c-u)/t.nSymb,p=l-d,m=t.nSc/p,h=de();for(let e=0;e<t.nSymb;e++)for(let r=0;r<p;r++){let i=Math.floor((p-1-r)*m),o=Math.max(i+1,Math.floor((p-r)*m)),c=0,l=0,d=0,g=0,_=0;for(let n=i;n<o;n++){let r=e*t.nSc+n,i=t.kind[r];i===2?c++:i===1?l++:i===3?d++:i===4&&g++,_+=Math.hypot(t.grid[2*r],t.grid[2*r+1])}s.fillStyle=n===`amp`?c+l+d?le(_/(o-i)/1.6):h[0]:d?h[3]:c?h[2]:l?h[1]:g?h[4]:h[0],s.fillRect(u+e*f+(a?.5:1),r,f-(a?1:2),1)}if(a)return;s.font=`11.5px ${F(`--sans`)}`,s.fillStyle=F(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),u+(e+.5)*f,l-6);s.textAlign=`right`;let g=e=>p-e/m,_=t.nSc/12;for(let e of[0,Math.round(_/2),_])s.fillText(`RB ${e}`,u-6,Math.min(Math.max(g(e*12)+4,10),p));let[v,y]=r;s.strokeStyle=F(`--ink`),s.lineWidth=2;let b=g(v+y),x=g(v);s.strokeRect(u+1,b-1,c-u-2,Math.max(x-b+2,3)),e.onclick=t=>{let n=e.getBoundingClientRect(),r=t.clientY-n.top;r<p&&i(Math.floor((p-r)*m))},z(e,(e,t)=>{if(e<u||t>=p||e<0)return null;let n=Math.floor((e-u)/f),r=Math.floor((p-t)*m);return`<b>l = ${n}, RB ${Math.floor(r/12)}</b><span>クリックで拡大</span>`})}function he(e,t,n,r,i={}){let[a,o]=r,{ctx:s,w:c,h:l}=I(e,i.h??300),u=fe(),d=(c-44)/t.nSymb,f=(l-22)/o,p=de();for(let e=0;e<t.nSymb;e++)for(let r=0;r<o;r++){let o=a+r,c=e*t.nSc+o,m=Math.hypot(t.grid[2*c],t.grid[2*c+1]),h=t.kind[c],g=44+e*d+1,_=l-22-(r+1)*f+1;s.fillStyle=n===`amp`?h===1||h===2||h===3?le(m/1.6):p[h===4?0:h]??p[0]:p[h]??p[0],s.fillRect(g,_,d-2,f-2),u[h]&&pe(s,g,_,d-2,f-2,u[h]);let v=i.mark?.(o,e);v&&f>=9&&d>=9&&(s.font=`600 ${Math.min(f-2,d-2,12)}px ${F(`--sans`)}`,s.fillStyle=`#fff`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(v,g+(d-2)/2,_+(f-2)/2+.5),s.textBaseline=`alphabetic`)}s.font=`11.5px ${F(`--sans`)}`,s.fillStyle=F(`--ink-3`),s.textAlign=`center`;for(let e=0;e<t.nSymb;e++)s.fillText(String(e),44+(e+.5)*d,l-6);s.textAlign=`right`;for(let e=0;e<o;e+=12)s.fillText(`k ${a+e}`,38,l-22-e*f-2);z(e,(e,n)=>{if(e<44||n>=l-22||e<0)return null;let r=Math.floor((e-44)/d),o=Math.floor((l-22-n)/f),s=a+o,c=r*t.nSc+s,u=ue[t.kind[c]],p=i.mark?.(s,r),m=t.kind[c]===1||t.kind[c]===2||t.kind[c]===3?`<span>${V(t.grid[2*c],t.grid[2*c+1])}</span>`:``;return`<b>(k, l) = (${s}, ${r})</b><span>${u}${p?`（OCC ${p}1）`:``}</span>${m}`})}var K=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`),ge=e=>`0x${e.toString(16).toUpperCase()}`,_e={"pi/2-BPSK":`π/2-BPSK`},ve=e=>`<sup>${e}</sup>`;function ye(e){let t=[0,0,0],n=e;return[2,3,5].forEach((e,r)=>{for(;n%e===0;)n/=e,t[r]++}),n===1?[2,3,5].map((e,n)=>t[n]?`${e}${t[n]>1?ve(String(t[n])):``}`:``).filter(Boolean).join(`·`):null}function q(e,t,n,r,i=``,a=`38.211`){return`<header class="st-h"><span class="num v">${t}</span><h2 id="${e}-h">${n}</h2>${i?`<span class="skip">${i}</span>`:``}<span class="cl">${a} ${r}</span></header>`}var J=(e,t,n,r,i,a=`38.211`)=>`<article class="st thin" id="${e}"><span class="num v"${t===`–`?` aria-hidden="true"`:``}>${t}</span><b>${n}</b><span class="cl">${a} ${r}</span><span class="pass">${i}</span></article>`,Y=t=>`${e(`b`)}(${t})`,be={"pi/2-BPSK":{cl:`5.1.1`,eq:`${e(`d̃`)}(${e(`i`)}) = ${e(`e`)}<sup>${e(`j`)}π/2·(${e(`i`)} mod 2)</sup> · ¹⁄√2 [(1−2${Y(e(`i`))}) + ${e(`j`)}(1−2${Y(e(`i`))})]`},QPSK:{cl:`5.1.3`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√2 [(1−2${Y(`2`+e(`i`))}) + ${e(`j`)}(1−2${Y(`2`+e(`i`)+`+1`)})]`},"16QAM":{cl:`5.1.4`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√10 {(1−2${Y(`4`+e(`i`))})[2−(1−2${Y(`4`+e(`i`)+`+2`)})] + ${e(`j`)}(1−2${Y(`4`+e(`i`)+`+1`)})[2−(1−2${Y(`4`+e(`i`)+`+3`)})]}`},"64QAM":{cl:`5.1.5`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√42 {(1−2${Y(`6`+e(`i`))})[4−(1−2${Y(`6`+e(`i`)+`+2`)})[2−(1−2${Y(`6`+e(`i`)+`+4`)})]] + ${e(`j`)}(1−2${Y(`6`+e(`i`)+`+1`)})[4−(1−2${Y(`6`+e(`i`)+`+3`)})[2−(1−2${Y(`6`+e(`i`)+`+5`)})]]}`},"256QAM":{cl:`5.1.6`,eq:`${e(`d̃`)}(${e(`i`)}) = ¹⁄√170 {(1−2${Y(`8`+e(`i`))})[8−(1−2${Y(`8`+e(`i`)+`+2`)})[4−(1−2${Y(`8`+e(`i`)+`+4`)})[2−(1−2${Y(`8`+e(`i`)+`+6`)})]]] + ${e(`j`)}(1−2${Y(`8`+e(`i`)+`+1`)})[8−(1−2${Y(`8`+e(`i`)+`+3`)})[4−(1−2${Y(`8`+e(`i`)+`+5`)})[2−(1−2${Y(`8`+e(`i`)+`+7`)})]]]}`}};function xe(e){let t=0,n=0,r=0,i=0;for(let a=0;a<e.length;a++)e[a]===1?t++:e[a]===2?n++:e[a]===3?r++:e[a]===4&&i++;return{data:t,dmrs:n,ptrs:r,rsv:i}}function Se(e,t){let n=Math.hypot(e,t);if(n<1e-6)return`0`;let r=[[1,``],[Math.SQRT2,`√2`],[2,`2`],[2*Math.SQRT2,`2√2`],[2*Math.sqrt(3),`2√3`],[4,`4`]].find(([e])=>Math.abs(1/e-n)<1e-5);if(!r)return V(e,t);let i=Math.abs(t)>Math.abs(e)?t>0?`j`:`−j`:e>0?`1`:`−1`;return r[1]?`${i}/${r[1]}`:i}function Ce(e,t,n,r=-1){let i=`<table class="mat" role="img" aria-label="プリコーディング行列 W"><tbody>`;for(let a=0;a<t;a++){i+=`<tr>`;for(let t=0;t<n;t++){let[o,s]=e[a*n+t];i+=`<td${t===r?` class="hl"`:``}>${Se(o,s)}</td>`}i+=`</tr>`}return i+`</tbody></table>`}var we={fullCoherent:`full coherent`,partialCoherent:`partial coherent`,nonCoherent:`non-coherent`},X=e=>String(1e3+e);function Te(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t/(e.length/2)}function Ee(e,t){for(let n=0;n<e.prob.length;n++)if(e.prob[n]<=t)return e.paprDb[n];return null}var De=e=>[...new Set(e)],Oe=(e,t)=>`<div class="bits-r"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(0,32),e=>`<i class="${e?`one`:``}">${e}</i>`).join(``)}</span></div>`,Z=`38.212`,ke=(e,t,n,r)=>{let i=0;for(let a=t;a<n;a++)e[a]===r&&i++;return i},Ae=(e,t,n,r=0)=>{let i=Math.min(t.length,n+32);return`<div class="bits-r w"><span class="v">${e}</span><span class="cells">${Array.from(t.slice(n,i),(e,t)=>`<i class="${e===255?`nul`:e?`one`:``}${i-(n+t)<=r?` par`:``}">${e===255?`–`:e}</i>`).join(``)}</span></div>`},je=(e,t,n=``)=>`<div class="sbar" role="img" aria-label="${n}">${e.filter(([,e])=>e>0).map(([e,t])=>`<span class="${e}" style="flex:${t} 0 0" title="${K(t)}"></span>`).join(``)}</div>`,Me=`<div class="legend"><span><i class="k-info"></i>情報（TB + TB CRC）</span><span><i class="k-cbcrc"></i>CB CRC（24B）</span><span><i class="k-fill"></i>filler（&lt;NULL&gt;）</span><span><i class="k-par"></i>パリティ</span></div>`;function Ne(t,n){let r=t.ulsch,i=r.info,a=t.derived.G,o=t.derived.Q_m,s=e=>`<sub>${e}</sub>`,c=i.R,l=`BG${i.BG}`,u=i.A<=292?`${e(`A`)} = ${i.A} ≤ 292`:i.A<=3824&&c<=.67?`${e(`A`)} = ${i.A} ≤ 3824 かつ ${e(`R`)} = ${c.toFixed(3)} ≤ 0.67`:c<=.25?`${e(`R`)} = ${c.toFixed(3)} ≤ 0.25`:`どの BG2 条件にも当てはまらない（${e(`A`)} = ${i.A}, ${e(`R`)} = ${c.toFixed(3)}）`,d=i.crc===`CRC16`?`${e(`g`)}<sub>CRC16</sub>(${e(`D`)}) = ${e(`D`)}<sup>16</sup> + ${e(`D`)}<sup>12</sup> + ${e(`D`)}<sup>5</sup> + 1`:`${e(`g`)}<sub>CRC24A</sub>(${e(`D`)}) = ${e(`D`)}<sup>24</sup> + ${e(`D`)}<sup>23</sup> + ${e(`D`)}<sup>18</sup> + ${e(`D`)}<sup>17</sup> + ${e(`D`)}<sup>14</sup> + ${e(`D`)}<sup>11</sup> + ${e(`D`)}<sup>10</sup> + ${e(`D`)}<sup>7</sup> + ${e(`D`)}<sup>6</sup> + ${e(`D`)}<sup>5</sup> + ${e(`D`)}<sup>4</sup> + ${e(`D`)}<sup>3</sup> + ${e(`D`)} + 1`,f=i.BG===1?8448:3840,p=i.BG===1?`BG1 は ${e(`K`)}<sub>b</sub> = 22`:`BG2: ${e(`B`)} = ${K(i.B)} → ${i.B>640?`> 640 → 10`:i.B>560?`> 560 → 9`:i.B>192?`> 192 → 8`:`≤ 192 → 6`}`,m=i.K_prime-i.L_CB,h=Math.min(i.C,6),g=Array.from({length:h},(t,n)=>`<div class="cb-r"><span class="v">${e(`c`)}${s(String(n))}</span>${je([[`k-info`,m],[`k-cbcrc`,i.L_CB],[`k-fill`,i.F]],i.K,`c_${n}`)}</div>`).join(``),_=r.d.subarray(0,i.N),v=ke(_,0,i.N,255),y=i.K-2*i.Z_c,b=y-v,x=i.N-y,S=i.E[0],C=[];{let e=i.k0,t=0,n=i.k0;for(;t<S&&C.length<8;)_[e]!==255&&t++,e++,(e===i.N_cb||t===S)&&(C.push([n,e]),n=0,e===i.N_cb&&(e=0))}let w=e=>`${(100*e/i.N_cb).toFixed(3)}%`,T=C.slice(0,4).map(([e,t],n)=>`<div class="cb-r"><span class="v lap">${n+1} 周目</span><div class="sbar buf"><span class="rd" style="left:${w(e)};width:${w(t-e)}"></span></div></div>`).join(``),E=[[0,17,33,56],[0,13,25,43]][i.BG-1][n.alloc.rv_id],D=i.BG===1?66:50,O=n.alloc.rv_id===0?`${e(`k`)}<sub>0</sub> = 0`:`${e(`k`)}<sub>0</sub> = ⌊ ${E}${e(`N`)}<sub>cb</sub> / (${D}${e(`Z`)}<sub>c</sub>) ⌋ · ${e(`Z`)}<sub>c</sub>`,k=n.alloc.rv_id===0?``:`<p class="eq-num">= ⌊ ${E} · ${K(i.N_cb)} / (${D} · ${i.Z_c}) ⌋ · ${i.Z_c} = ${K(i.k0)}</p>`,A=i.E.length<=8?i.E.join(`, `):`${i.E.slice(0,4).join(`, `)}, … , ${i.E.slice(-2).join(`, `)}`,j=[...new Set(i.E)];return`
  <article class="st" id="u1" aria-labelledby="u1-h">
    ${q(`u1`,`b`,`TB CRC 付加`,`6.2.1 → 5.1`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>トランスポートブロック ${e(`a`)}（${e(`A`)} = ${K(i.A)} ビット）の末尾に CRC パリティ ${e(`p`)} を付ける。${e(`A`)} &gt; 3824 のとき CRC24A、それ以外は CRC16。</p>
        <p class="eq">${e(`b`)} = [${e(`a`)}<sub>0</sub> … ${e(`a`)}<sub>A−1</sub>, ${e(`p`)}<sub>0</sub> … ${e(`p`)}<sub>L−1</sub>]</p>
        <p class="eq">${d}</p>
        <dl class="vals"><dt>${e(`A`)} ≤ 3824 ?</dt><dd>${i.A<=3824?`はい`:`いいえ`} → ${i.crc}</dd><dt>${e(`L`)}</dt><dd>${i.L_TB}</dd><dt>${e(`B`)} = ${e(`A`)} + ${e(`L`)}</dt><dd>${K(i.A)} + ${i.L_TB} = ${K(i.B)}</dd></dl>
      </div>
      <div class="viz">
        <div class="bits b212">${Ae(`a 先頭`,r.a,0)}${Ae(`b 先頭`,r.b,0)}${Ae(`b 末尾`,r.b,Math.max(0,i.B-32),i.L_TB)}</div>
        <div class="viz-foot"><span>末尾の下線のビットがパリティ ${e(`p`)}（${i.L_TB} ビット）</span></div>
      </div>
    </div>
  </article>

  ${J(`u2`,`–`,`LDPC ベースグラフの選択`,`6.2.2`,`${e(`A`)} ≤ 292、または ${e(`A`)} ≤ 3824 かつ ${e(`R`)} ≤ 0.67、または ${e(`R`)} ≤ 0.25 なら BG2、他は BG1。いま ${u} → <b>${l}</b>`,Z)}

  <article class="st" id="u3" aria-labelledby="u3-h">
    ${q(`u3`,`c<sub>r</sub>`,`コードブロック分割`,`6.2.3 → 5.2.2`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`b`)} を最大長 ${e(`K`)}<sub>cb</sub> = ${K(f)}（${l}）以下のコードブロックに分ける。2 つ以上に分けるときは各 CB に CRC24B（${e(`L`)} = 24）を付ける。残りは filler で ${e(`K`)} まで埋める。</p>
        <p class="eq">${e(`B`)} ≤ ${e(`K`)}<sub>cb</sub> なら ${e(`L`)} = 0, ${e(`C`)} = 1。他は ${e(`L`)} = 24, ${e(`C`)} = ⌈${e(`B`)}/(${e(`K`)}<sub>cb</sub> − ${e(`L`)})⌉</p>
        <p class="eq">${e(`B`)}′ = ${e(`B`)} + ${e(`C`)}·${e(`L`)}, ${e(`K`)}′ = ${e(`B`)}′/${e(`C`)}</p>
        <p class="eq-num">= ${K(i.B)} + ${i.C}·${i.L_CB} = ${K(i.B_prime)}, ${e(`K`)}′ = ${K(i.B_prime)}/${i.C} = ${K(i.K_prime)}</p>
        <p class="eq">${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> ≥ ${e(`K`)}′ を満たす Table 5.3.2-1 の最小の ${e(`Z`)}<sub>c</sub>、${e(`K`)} = ${i.BG===1?22:10}${e(`Z`)}<sub>c</sub></p>
        <dl class="vals"><dt>${e(`C`)}</dt><dd>${i.C}</dd><dt>${e(`L`)}（CB CRC）</dt><dd>${i.L_CB}</dd><dt>${e(`B`)}′</dt><dd>${K(i.B_prime)}</dd><dt>${e(`K`)}′</dt><dd>${K(i.K_prime)}</dd><dt>${e(`K`)}<sub>b</sub></dt><dd>${i.K_b}（${p}）</dd><dt>${e(`Z`)}<sub>c</sub></dt><dd>${i.Z_c}（${e(`K`)}<sub>b</sub>·${e(`Z`)}<sub>c</sub> = ${i.K_b*i.Z_c} ≥ ${i.K_prime}）</dd><dt>${e(`i`)}<sub>LS</sub></dt><dd>${i.i_LS}</dd><dt>${e(`K`)}</dt><dd>${K(i.K)}</dd><dt>filler ${e(`F`)} = ${e(`K`)} − ${e(`K`)}′</dt><dd>${i.F}</dd></dl>
      </div>
      <div class="viz">
        ${Me}
        <div class="cbs">${g}</div>
        <p class="viz-cap">${i.C>h?`先頭 ${h} 個を表示（全 ${i.C} 個）。`:``}棒の長さは ${e(`K`)} = ${K(i.K)} に対する比率。filler は ${e(`c`)}<sub>r</sub> では &lt;NULL&gt;</p>
      </div>
    </div>
  </article>

  <article class="st" id="u4" aria-labelledby="u4-h">
    ${q(`u4`,`d<sub>r</sub>`,`LDPC 符号化`,`6.2.4 → 5.3.2`,``,Z)}
    <div class="st-b">
      <div class="explain">
        <p>${l}・${e(`Z`)}<sub>c</sub> = ${i.Z_c} でコードブロックごとに符号化する。出力は ${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub> ビット。情報ビットの先頭 2${e(`Z`)}<sub>c</sub> は送らない（パンクチャ済み）ので、${e(`d`)} は ${e(`c`)} の 2${e(`Z`)}<sub>c</sub> 以降とパリティを並べたものになる。</p>
        <p class="eq">${e(`d`)}<sub>k</sub> = ${e(`c`)}<sub>k+2${e(`Z`)}<sub>c</sub></sub>（0 ≤ ${e(`k`)} &lt; ${e(`K`)} − 2${e(`Z`)}<sub>c</sub>）、続けてパリティ ${e(`w`)}（${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) 個）</p>
        <dl class="vals"><dt>${e(`N`)} = ${D}${e(`Z`)}<sub>c</sub></dt><dd>${K(i.N)}</dd><dt>送らない先頭</dt><dd>2${e(`Z`)}<sub>c</sub> = ${2*i.Z_c} ビット</dd><dt>${e(`d`)} の情報部</dt><dd>${e(`K`)} − 2${e(`Z`)}<sub>c</sub> = ${K(y)}（うち &lt;NULL&gt; ${v}）</dd><dt>パリティ</dt><dd>${e(`N`)} − (${e(`K`)} − 2${e(`Z`)}<sub>c</sub>) = ${K(x)}</dd></dl>
      </div>
      <div class="viz">
        ${Me}
        <div class="cbs"><div class="cb-r"><span class="v">${e(`d`)}<sub>0</sub></span>${je([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N,`d_0`)}</div></div>
        <p class="viz-cap">${e(`d`)}<sub>0</sub>（${e(`N`)} = ${K(i.N)}）の構成: 情報 ${K(b)} + &lt;NULL&gt; ${v} + パリティ ${K(x)}。filler は符号化で 0 として扱われ、${e(`d`)} には &lt;NULL&gt; で残る</p>
      </div>
    </div>
  </article>

  <article class="st" id="u5" aria-labelledby="u5-h">
    ${q(`u5`,`f<sub>r</sub>`,`レートマッチング`,`6.2.5 → 5.4.2`,``,Z)}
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
          <div class="cb-r"><span class="v lap">${e(`d`)}<sub>0</sub></span>${je([[`k-info`,b],[`k-fill`,v],[`k-par`,x]],i.N_cb,`d_0 の循環バッファ`)}</div>
          ${T}
        </div>
        <div class="buf-ax"><span>0</span><span class="k0lab" style="left:${w(i.k0)}">${e(`k`)}<sub>0</sub> = ${K(i.k0)}</span><span>${e(`N`)}<sub>cb</sub> = ${K(i.N_cb)}</span></div>
        <p class="viz-cap">${C.length>1?`${e(`E`)}<sub>0</sub> が 1 周分を超えるので、${C.length} 周読む（同じビットを繰り返し送る）。`:`1 周に収まる。`}&lt;NULL&gt; は数えずに飛ばす。${e(`f`)} の先頭: ${Array.from(r.f.subarray(0,16)).join(``)}…</p>
      </div>
    </div>
  </article>

  ${J(`u6`,`g`,`コードブロック連結`,`6.2.6 → 5.5`,`${e(`G`)} = Σ ${e(`E`)}<sub>r</sub> = ${K(i.E.reduce((e,t)=>e+t,0))}（${e(`C`)} = ${i.C}）。${e(`f`)}<sub>0</sub> … ${e(`f`)}<sub>C−1</sub> をこの順に並べて ${e(`g`)}（= 次の ${e(`b`)}）`,Z)}
  `}var Pe=`38.214`,Q=(e,t=4)=>e.toFixed(t),Fe=e=>_e[T(e)]??T(e),Ie=(e,t,n,r=[])=>`<div class="slot-strip" role="img" aria-label="スロット内の 14 シンボル">${Array.from({length:14},(i,a)=>`<i class="${n.includes(a)?`ss-d`:r.includes(a)?`ss-t`:a>=e&&a<e+t?`ss-p`:`ss-n`}" title="l = ${a}">${a}</i>`).join(``)}</div>
  <div class="legend strip-lg"><span><i class="ss-p"></i>PUSCH</span><span><i class="ss-d"></i>DMRS</span>${r.length?`<span><i class="ss-t"></i>PT-RS あり</span>`:``}<span><i class="ss-n"></i>使わない</span></div>`;function Le(t,n){let r=t.mcs,i=t.derived,a=i.transformPrecoding,o=e=>`<sub>${e}</sub>`,s=r.mappingType===`typeA`,c=a?`mcs-TableTransformPrecoder`:`mcs-Table`,l=a?n.pusch.mcs_TableTransformPrecoder:n.pusch.mcs_Table,u=r.table.includes(`6.1.4.1`)?`この表は ${e(`q`)} を使う。tp-pi2BPSK = ${n.pusch.tp_pi2BPSK?`有効 → q = 1（行 0, 1 は π/2-BPSK）`:`無効 → q = 0（行 0, 1 は QPSK）`}。実際の ${e(`q`)} = ${r.q}`:`${r.table} は ${e(`q`)} を使わない（${e(`q`)} = ${r.q}）`,d=e=>{let t=r.rows[e],n=e===r.I_MCS?` class="cur"`:t.R_x1024===null?` class="rsv"`:``;return t.R_x1024===null?`<tr${n}><td>${e}</td><td colspan="3">reserved</td></tr>`:`<tr${n}><td>${e}</td><td>${t.Q_m}（${Fe(t.Q_m)}）</td><td>${String(t.R_x1024)}</td><td>${Q(t.R_x1024/1024)}</td></tr>`},f=`<thead><tr><th>${e(`I`)}${o(`MCS`)}</th><th>${e(`Q`)}${o(`m`)}</th><th>${e(`R`)}×1024</th><th>${e(`R`)}</th></tr></thead>`,p=e=>`<table class="tbl mcs-tbl">${f}<tbody>${Array.from({length:16},(t,n)=>d(e+n)).join(``)}</tbody></table>`,m=r.L-1<=7?`${e(`L`)} − 1 = ${r.L-1} ≤ 7 なので 14(${e(`L`)} − 1) + ${e(`S`)} = 14·${r.L-1} + ${r.S}`:`${e(`L`)} − 1 = ${r.L-1} &gt; 7 なので 14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)}) = 14·${14-r.L+1} + ${13-r.S}`,h=s?`${e(`l`)}${o(`0`)} = dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}（スロットの先頭から）, ${e(`l`)}${o(`d`)} = ${e(`S`)} + ${e(`L`)} = ${r.S+r.L}`:`${e(`l`)}${o(`0`)} = 0（PUSCH の先頭シンボルから）, ${e(`l`)}${o(`d`)} = ${e(`L`)} = ${r.L}`,g=n.pusch.frequencyHopping??null,_=i.frequencyHopping??null,v=i.hops??[],y=i.N_grid_size,b=n.alloc.L_RBs,x=`${e(`RB`)}${o(`start`)}`,S=`${e(`RB`)}${o(`offset`)}`,C=`${e(`N`)}${o(`BWP`)}<sup>size</sup>`,w=(n.pusch.frequencyHoppingOffsetLists??[]).join(`, `),T=``;if(!g)T=`<p class="note">周波数ホッピング（38.214 6.3.1）: frequencyHopping が未設定なのでなし（DCI 0_1 の Frequency hopping flag は 0 ビット）。</p>`;else if(!_||v.length===0)T=`<p class="note">周波数ホッピング（38.214 6.3.1）: frequencyHopping = ${g} だが DCI の Frequency hopping flag = 0 なのでホップしない。</p>`;else{let t=`<p>周波数ホッピング（frequencyHopping = ${_}、DCI の Frequency hopping flag = 1）。${S} は frequencyHoppingOffsetLists = {${w}} のうち、Frequency domain resource assignment の上位 ${e(`N`)}${o(`UL,hop`)} = ${i.N_UL_hop} ビット（38.212 7.3.1.1.2）が指す ${i.RB_offset}。BWP はキャリア全体（${C} = ${y}）。</p>`;T=_===`intraSlot`?`${t}
        <p class="eq">${x}(${e(`i`)}) = ${x}（${e(`i`)} = 0）、(${x} + ${S}) mod ${C}（${e(`i`)} = 1）</p>
        <p class="eq-num">= ${v[0].RB_start}、(${n.alloc.RB_start} + ${i.RB_offset}) mod ${y} = ${v[1].RB_start}</p>
        <p class="eq">1st hop は ⌊${e(`L`)}/2⌋ = ${v[0].nSymbols} シンボル（${e(`l`)} = ${v[0].lStart}〜）、2nd hop は ${e(`L`)} − ⌊${e(`L`)}/2⌋ = ${v[1].nSymbols} シンボル（${e(`l`)} = ${v[1].lStart}〜）</p>
        <p>DM-RS 位置は 38.211 Table 6.4.1.1.3-6（single-symbol DM-RS だけ）で引く。${e(`l`)} は各ホップの先頭から数え、${e(`l`)}${o(`d`)} はホップの長さ（${v[0].nSymbols}, ${v[1].nSymbols}）。dmrs-AdditionalPosition が pos0 以外なら各ホップで pos1 とみなす（いまは ${n.pusch.dmrs_AdditionalPosition===0?`pos0`:`pos1 とみなす`}）。</p>`:`${t}
        <p class="eq">${x}(${e(`n`)}${o(`s`)}<sup>μ</sup>) = ${x}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 0）、(${x} + ${S}) mod ${C}（${e(`n`)}${o(`s`)}<sup>μ</sup> mod 2 = 1）</p>
        <p class="eq-num">${e(`n`)}${o(`s`)}<sup>μ</sup> = ${n.slot.n_sf}（${n.slot.n_sf%2==1?`奇数`:`偶数`}）→ ${x} = ${v[0].RB_start}</p>
        <p class="note">inter-slot はスロットごとに RB を変える（pusch-DMRS-Bundling なし）。このシミュレータは 1 スロットだけ作るので、スロット番号の偶奇で決まる 1 つのホップになる。DM-RS 位置はホッピングなしと同じ表。</p>`}let E=_&&v.length?`<div class="hop-map" role="img" aria-label="シンボルごとの割当 RB">${Array.from({length:14},(e,t)=>{let n=v.find(e=>t>=e.lStart&&t<e.lStart+e.nSymbols),r=v.length>1&&t===v[1].lStart?` class="hop-start"`:``;if(!n)return`<div${r} title="l = ${t}"></div>`;let a=100*(y-n.RB_start-b)/y,o=100*b/y;return`<div${r} title="l = ${t}: RB ${n.RB_start}〜${n.RB_start+b-1}"><i${i.dmrsSymbols.includes(t)?` class="ss-d"`:``} style="top:${a}%;height:${Math.max(o,1)}%"></i></div>`}).join(``)}</div>
      <p class="viz-cap">シンボル ${e(`l`)} = 0〜13（横）ごとの割当 RB（縦。下が RB 0、上が RB ${y-1}）。${v.map((e,t)=>`${v.length>1?`${t===0?`1st`:`2nd`} hop: `:``}RB ${e.RB_start}〜${e.RB_start+b-1}`).join(`、`)}</p>`:``,D=_===`intraSlot`?`${e(`l`)}${o(`0`)} = ${s?`dmrs-TypeA-Position = ${n.cell.dmrs_TypeA_Position}`:`0`}（各ホップの先頭から）, ${e(`l`)}${o(`d`)} = ${v[0].nSymbols}（1st hop）, ${v[1].nSymbols}（2nd hop）`:h,O=r.R_x1024/1024,k=e=>String(2**e),A=r.N_info,j=r.step===3,M=O<=.25?`${e(`R`)} = ${Q(O)} ≤ 1/4 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/3816⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:r.N_info_prime>8424?`${e(`R`)} = ${Q(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${K(r.N_info_prime)} &gt; 8424 なので ${e(`C`)} = ⌈(${e(`N`)}′<sub>info</sub> + 24)/8424⌉ = ${r.C}、${e(`TBS`)} = 8·${e(`C`)}·⌈(${e(`N`)}′<sub>info</sub> + 24)/(8·${e(`C`)})⌉ − 24`:`${e(`R`)} = ${Q(O)} &gt; 1/4 かつ ${e(`N`)}′<sub>info</sub> = ${K(r.N_info_prime)} ≤ 8424 なので ${e(`C`)} = 1、${e(`TBS`)} = 8·⌈(${e(`N`)}′<sub>info</sub> + 24)/8⌉ − 24`,N=j?`<p class="eq">ステップ 3（${e(`N`)}<sub>info</sub> ≤ 3824）: ${e(`n`)} = max(3, ⌊log<sub>2</sub> ${e(`N`)}<sub>info</sub>⌋ − 6)、${e(`N`)}′<sub>info</sub> = max(24, 2<sup>${e(`n`)}</sup>·⌊${e(`N`)}<sub>info</sub>/2<sup>${e(`n`)}</sup>⌋)</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(24, ${k(r.n)}·⌊${Q(A,2)}/${k(r.n)}⌋) = ${K(r.N_info_prime)}</p>
       <p class="eq">${e(`TBS`)} = Table 5.1.3.2-1 で ${e(`N`)}′<sub>info</sub> 以上の最小の値</p>`:`<p class="eq">ステップ 4（${e(`N`)}<sub>info</sub> &gt; 3824）: ${e(`n`)} = ⌊log<sub>2</sub>(${e(`N`)}<sub>info</sub> − 24)⌋ − 5、${e(`N`)}′<sub>info</sub> = max(3840, 2<sup>${e(`n`)}</sup>·round((${e(`N`)}<sub>info</sub> − 24)/2<sup>${e(`n`)}</sup>))</p>
       <p class="eq-num">${e(`n`)} = ${r.n}、${e(`N`)}′<sub>info</sub> = max(3840, ${k(r.n)}·round(${Q(A-24,2)}/${k(r.n)})) = ${K(r.N_info_prime)}</p>
       <p class="eq">${M}</p>`;return`
  <article class="st" id="m1" aria-labelledby="m1-h">
    ${q(`m1`,`${e(`Q`)}<sub>m</sub>, ${e(`R`)}`,`MCS 表から Q<sub>m</sub> と R`,`6.1.4.1 → 5.1.3.1`,``,Pe)}
    <div class="st-b">
      <div class="explain">
        <p>MCS インデックス ${e(`I`)}<sub>MCS</sub> から、表を引いて変調次数 ${e(`Q`)}<sub>m</sub> と目標符号化率 ${e(`R`)} を決める。どの表を使うかは transform precoding の有無と上位層パラメータで決まる。</p>
        <dl class="vals"><dt>Transform precoding</dt><dd>${a?`有効`:`無効`} → ${c}</dd><dt>${c}</dt><dd>${l??`未設定`}</dd><dt>使う表</dt><dd><b>${r.table}</b></dd><dt>${e(`q`)}</dt><dd>${r.q}</dd><dt>${e(`I`)}<sub>MCS</sub></dt><dd>${r.I_MCS}</dd></dl>
        <p class="eq">${e(`Q`)}<sub>m</sub> = ${r.Q_m}（${Fe(r.Q_m)}）、${e(`R`)} = ${String(r.R_x1024)}/1024 = ${Q(O)}</p>
        <p class="note">${u}。行 28〜31 は再送用（reserved）で、この GUI では選べない。</p>
      </div>
      <div class="viz"><div class="mcs-wrap">${p(0)}${p(16)}</div>
        <p class="viz-cap">${r.table}（反転した行が現在の ${e(`I`)}<sub>MCS</sub>。灰色は reserved）</p></div>
    </div>
  </article>

  <article class="st" id="m2" aria-labelledby="m2-h">
    ${q(`m2`,`${e(`S`)}, ${e(`L`)}`,_?`時間領域割当と周波数ホッピング`:`時間領域割当`,_?`6.1.2.1, 6.3.1 / 38.211 6.4.1.1.3`:`6.1.2.1 / 38.211 6.4.1.1.3`,``,Pe)}
    <div class="st-b">
      <div class="explain">
        <p>スロット内の PUSCH の開始シンボル ${e(`S`)} と長さ ${e(`L`)}。mapping type ${s?`A`:`B`} で取れる範囲は Table 6.1.2.1-1（通常 CP）で決まる。DMRS 位置の表（38.211 ${_===`intraSlot`?`Table 6.4.1.1.3-6`:`Table 6.4.1.1.3-3, -4`}）は ${e(`l`)}<sub>0</sub> と ${e(`l`)}<sub>d</sub> で引く。</p>
        <dl class="vals"><dt>mapping type</dt><dd>type ${s?`A`:`B`}</dd><dt>${e(`S`)} / ${e(`L`)}</dt><dd>${r.S} / ${r.L}</dd><dt>範囲（Table 6.1.2.1-1）</dt><dd>${s?`${e(`S`)} = 0、${e(`L`)} = 4〜14`:`${e(`S`)} = 0〜13、${e(`L`)} = 1〜14、${e(`S`)} + ${e(`L`)} ≤ 14`}</dd><dt>${e(`N`)}<sub>symb</sub><sup>sh</sup></dt><dd>${r.N_symb_sh}（= ${e(`L`)}）</dd></dl>
        <p class="eq">SLIV = 14(${e(`L`)} − 1) + ${e(`S`)}（${e(`L`)} − 1 ≤ 7 のとき）、14(14 − ${e(`L`)} + 1) + (14 − 1 − ${e(`S`)})（それ以外）</p>
        <p class="eq-num">${m} = <b>${r.SLIV}</b></p>
        <p class="eq">${D}</p>
        ${T}
      </div>
      <div class="viz">${Ie(r.S,r.L,i.dmrsSymbols)}
        <p class="viz-cap">DMRS シンボル ${e(`l`)} = ${i.dmrsSymbols.join(`, `)}（スロットの先頭からの番号）。PUSCH の ${e(`S`)}〜${e(`S`)} + ${e(`L`)} − 1 = ${r.S}〜${r.S+r.L-1}</p>
        ${E}</div>
    </div>
  </article>

  <article class="st" id="m3" aria-labelledby="m3-h">
    ${q(`m3`,`TBS`,`トランスポートブロック長`,`6.1.4.2 → 5.1.3.2`,``,Pe)}
    <div class="st-b">
      <div class="explain">
        <p>割り当てた RE 数から、PUSCH に載せられる情報ビット数 ${e(`N`)}<sub>info</sub> を求め、量子化して TBS を決める。</p>
        <p class="eq">${e(`N`)}′<sub>RE</sub> = 12·${e(`N`)}<sub>symb</sub><sup>sh</sup> − ${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> − ${e(`N`)}<sub>oh</sub><sup>PRB</sup></p>
        <p class="eq-num">= 12·${r.N_symb_sh} − ${r.N_DMRS_PRB} − ${r.N_oh_PRB} = ${r.N_RE_prime}</p>
        <p class="eq">${e(`N`)}<sub>RE</sub> = min(156, ${e(`N`)}′<sub>RE</sub>)·${e(`n`)}<sub>PRB</sub></p>
        <p class="eq-num">= min(156, ${r.N_RE_prime})·${r.n_PRB} = ${K(r.N_RE)}</p>
        <p class="eq">${e(`N`)}<sub>info</sub> = ${e(`N`)}<sub>RE</sub>·${e(`R`)}·${e(`Q`)}<sub>m</sub>·υ</p>
        <p class="eq-num">= ${K(r.N_RE)}·${Q(O)}·${r.Q_m}·${r.v} = ${Q(A,2)}</p>
        ${N}
        <p class="eq-num"><b>${e(`TBS`)} = ${e(`A`)} = ${K(r.TBS)}</b>${r.step===4&&r.C>1?`（${e(`C`)} = ${r.C}）`:``}</p>
        <p class="note">この ${e(`A`)} が 38.212 6.2.1 の TB 長として次のステップ（UL-SCH 符号化）に渡る。${e(`N`)}<sub>DMRS</sub><sup>PRB</sup> は PUSCH の期間内で DM-RS に使う RE 数（1 PRB あたり。データを置かない CDM グループの分を含む。1 グループは 1 シンボルあたり type 1 で 6 RE、type 2 で 4 RE なので ${t.mimo.dmrsType2?4:6} × ${t.mimo.nCdmGroupsWithoutData} グループ × DM-RS シンボル数 ${t.derived.dmrsSymbols.length}${t.mimo.dmrsDuration===2?`（double-symbol は 2 シンボルずつ数える）`:``}）、${e(`N`)}<sub>oh</sub><sup>PRB</sup> は xOverhead。</p>
      </div>
      <div class="viz">
        <dl class="vals big"><dt>${e(`N`)}′<sub>RE</sub></dt><dd>${r.N_RE_prime}</dd><dt>${e(`N`)}<sub>RE</sub></dt><dd>${K(r.N_RE)}</dd><dt>${e(`N`)}<sub>info</sub></dt><dd>${Q(A,2)}</dd><dt>${e(`N`)}′<sub>info</sub></dt><dd>${K(r.N_info_prime)}</dd><dt>TBS</dt><dd><b>${K(r.TBS)}</b> ビット</dd></dl>
        <p class="viz-cap">ステップ ${r.step} を使用（${e(`N`)}<sub>info</sub> ${j?`≤`:`&gt;`} 3824）</p>
      </div>
    </div>
  </article>
`}function Re(t){let n=t.mimo.nLayers;if(n===1)return J(`s10`,`x`,`レイヤマッピング`,`6.3.1.3`,`1 レイヤなのでそのまま（${e(`x`)}<sup>(0)</sup>(${e(`i`)}) = ${e(`d`)}(${e(`i`)})）`);let r=t.d.length/2,i=t.x[0].length/2,a=Array.from({length:4},(t,r)=>`<tr><td>${r}</td>${Array.from({length:n},(t,i)=>`<td><span class="lay l${i}">${e(`d`)}(${n*r+i})</span></td>`).join(``)}</tr>`).join(``);return`
  <article class="st" id="s10" aria-labelledby="s10-h">
    ${q(`s10`,`x`,`レイヤマッピング`,`6.3.1.3 → Table 7.3.1.3-1`)}
    <div class="st-b">
      <div class="explain">
        <p>1 つのコードワードの変調シンボル ${e(`d`)} を、${e(`υ`)} = ${n} 本のレイヤに 1 個ずつ順番に配る。各レイヤのシンボル数は 1/${n} になる。</p>
        <p class="eq">${e(`x`)}<sup>(${e(`j`)})</sup>(${e(`i`)}) = ${e(`d`)}(${e(`υ`)}${e(`i`)} + ${e(`j`)})、${e(`j`)} = 0, …, ${e(`υ`)} − 1</p>
        <p class="eq">${e(`M`)}<sub>symb</sub><sup>layer</sup> = ${e(`M`)}<sub>symb</sub><sup>(0)</sup> / ${e(`υ`)} = ${K(r)} / ${n} = ${K(i)}</p>
        <table class="tbl"><thead><tr><th>${e(`i`)}</th>${Array.from({length:n},(t,n)=>`<th>${e(`x`)}<sup>(${n})</sup>(${e(`i`)})</th>`).join(``)}</tr></thead><tbody>${a}</tbody></table>
        <p class="note">${e(`υ`)} は DCI 0_1 の Precoding information and number of layers（38.212 Table 7.3.1.1.2-2〜-5）が指す値。TBS の ${e(`N`)}<sub>info</sub> にも ${e(`υ`)} が掛かる（38.214 6.1.4.2）。</p>
      </div>
      <div class="viz"><div class="layers n${n}">${Array.from({length:n},(t,n)=>`<figure><figcaption>${e(`x`)}<sup>(${n})</sup></figcaption><div class="chart sq" id="c-x${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">どのレイヤも同じ変調の点。レイヤごとに ${e(`d`)} の別の部分が入る</p></div>
    </div>
  </article>`}function ze(t,n){let r=t.mimo;if(r.nPorts===1&&r.nLayers===1)return J(`s12`,`z`,`プリコーディング`,`6.3.1.5`,r.txConfig===null?`txConfig が未設定なので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`:`1 アンテナポート・1 レイヤなので ${e(`W`)} = 1（${e(`z`)} = ${e(`y`)}）`);let i=r.txConfig===`nonCodebook`?`nonCodebook なので ${e(`W`)} は単位行列（各レイヤを SRI が選んだ SRS リソースのポートでそのまま送る。38.214 6.1.1.2）`:`codebook: Table 6.3.1.5-${r.codebookTable}（${r.nPorts} ポート・${r.nLayers} レイヤ${t.derived.transformPrecoding?`・transform precoding 有効`:``}）の TPMI ${r.TPMI}`,a=Array.from({length:r.nLayers},(t,n)=>`${e(`y`)}<sup>(${n})</sup>`).join(`, `),o=Array.from({length:r.nPorts},(t,n)=>`${e(`z`)}<sup>(${X(n)})</sup>`).join(`, `);return`
  <article class="st" id="s12" aria-labelledby="s12-h">
    ${q(`s12`,`z`,`プリコーディング`,`6.3.1.5`)}
    <div class="st-b">
      <div class="explain">
        <p>${e(`υ`)} = ${r.nLayers} レイヤの ${a} に行列 ${e(`W`)}（${r.nPorts} 行 × ${r.nLayers} 列）を掛けて、${r.nPorts} 本のアンテナポートの信号にする。${i}。</p>
        <p class="eq">[${o}]<sup>T</sup> = ${e(`W`)} [${a}]<sup>T</sup></p>
        <div class="mat-wrap"><span class="eq">${e(`W`)} =</span>${Ce(r.W,r.nPorts,r.nLayers)}</div>
        <dl class="vals"><dt>アンテナポート数 ρ</dt><dd>${r.nPorts}（${Array.from({length:r.nPorts},(e,t)=>X(t)).join(`, `)}）</dd>
          <dt>txConfig</dt><dd>${r.txConfig??`未設定`}</dd>
          ${r.txConfig===`codebook`?`<dt>TPMI</dt><dd>${r.TPMI}（${we[r.coherence]}）</dd><dt>codebookSubset</dt><dd>${n.pusch.codebookSubset??`未設定`}</dd>`:``}
          ${t.z.map((t,n)=>`<dt>${e(`z`)}<sup>(${X(n)})</sup> の平均電力</dt><dd>${Te(t).toFixed(3)}</dd>`).join(``)}</dl>
        <p class="note">コヒーレンス: 各レイヤが 1 本のポートだけを使う行列が non-coherent、すべてのポートを使う行列が full coherent、その間（ポートの組 {1000, 1002} / {1001, 1003}）が partial coherent。codebookSubset でどこまで使えるかが決まる（38.212 Table 7.3.1.1.2-2〜-5）。ポートの電力が 1/ρ のものは、全ポート合計で 1 になる。</p>
      </div>
      <div class="viz"><div class="layers n${r.nPorts}">${Array.from({length:r.nPorts},(t,n)=>`<figure><figcaption>${e(`z`)}<sup>(${X(n)})</sup></figcaption><div class="chart sq" id="c-z${n}"></div></figure>`).join(``)}</div>
        <p class="viz-cap">ポートごとのプリコーディング後の点（0 の行はそのポートから何も送らない）</p></div>
    </div>
  </article>`}function Be(t){let n=t.mimo,r=t.derived,i=n.dmrsType2,a=n.dmrsDuration===2,o=e=>e.map(e=>e>0?`+1`:`−1`).join(`, `),s=n.dmrsPorts.map((e,t)=>`<tr><td>${t}</td><td>${e.port}</td><td>${e.lambda}</td><td>${e.Delta}</td><td>${o(e.w_f)}</td>${a?`<td>${o(e.w_t)}</td>`:``}</tr>`).join(``),c=n.nCdmGroupsWithoutData===1?`0 dB`:n.nCdmGroupsWithoutData===2?`−3 dB`:`−4.77 dB`,l=i?`6${e(`n`)} + ${e(`k`)}′ + Δ（configuration type 2）`:`4${e(`n`)} + 2${e(`k`)}′ + Δ（configuration type 1）`,u=i?`${e(`k`)} mod 6 ∈ {2λ, 2λ + 1}`:`${e(`k`)} mod 2 = λ`,d=[`{0}`,`{0, 1}`,`{0, 1, 2}`][n.nCdmGroupsWithoutData-1]??``,f=i?3:2;return`
    <p>DCI の Antenna ports = ${n.antennaPorts}（38.212 ${n.antennaPortsTable}）→ DM-RS ポート ${n.dmrsPorts.map(e=>e.port).join(`, `)}、データを置かない CDM グループ ${n.nCdmGroupsWithoutData} 個（λ ∈ ${d}）、${a?`double-symbol（front-load 2 シンボル）`:`single-symbol`}。</p>
    <table class="tbl"><thead><tr><th>レイヤ ${e(`j`)}</th><th>${e(`p̃`)}</th><th>CDM グループ λ</th><th>Δ</th><th>${e(`w`)}<sub>f</sub>(0), ${e(`w`)}<sub>f</sub>(1)</th>${a?`<th>${e(`w`)}<sub>t</sub>(0), ${e(`w`)}<sub>t</sub>(1)</th>`:``}</tr></thead><tbody>${s}</tbody></table>
    <p class="eq">${e(`ã`)}<sub>${e(`k`)},${e(`l`)}</sub><sup>(${e(`p̃`)}<sub>${e(`j`)}</sub>)</sup> = ${e(`w`)}<sub>f</sub>(${e(`k`)}′) ${e(`w`)}<sub>t</sub>(${e(`l`)}′) ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′)、${e(`k`)} = ${l}、${e(`k`)}′ = 0, 1、${e(`l`)} = ${e(`l̄`)} + ${e(`l`)}′</p>
    <p class="eq">[${e(`a`)}<sup>(${e(`p`)}<sub>0</sub>)</sup> …]<sup>T</sup> = ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> ${e(`W`)} [${e(`ã`)}<sup>(${e(`p̃`)}<sub>0</sub>)</sup> …]<sup>T</sup>、${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = 10<sup>−β<sub>DMRS</sub>/20</sup></p>
    <p class="eq-num">CDM グループ ${n.nCdmGroupsWithoutData} 個 → β<sub>DMRS</sub> = ${c}（38.214 Table 6.2.2-1）→ ${e(`β`)}<sub>PUSCH</sub><sup>DMRS</sup> = ${r.beta_DMRS.toFixed(4)}</p>
    <p class="note">CDM グループ λ は ${u} のサブキャリア（Δ = ${i?`2λ`:`λ`}）。同じ CDM グループのポートは ${e(`w`)}<sub>f</sub>（隣り合う 2 RE で [+1, +1] と [+1, −1]）${a?`と ${e(`w`)}<sub>t</sub>（double-symbol の 2 シンボルで [+1, +1] と [+1, −1]）`:``}で分ける。dmrs-Uplink-r16 が無いので系列 ${e(`r`)} はどのポートも同じ（λ̄ = 0）${a?`。double-symbol の 2 シンボル目の系列は、そのシンボルの番号 l で作った c<sub>init</sub> を使う`:``}。${n.nCdmGroupsWithoutData<f?`λ ≥ ${n.nCdmGroupsWithoutData} のサブキャリアは DM-RS シンボルでもデータに使う。`:`CDM グループ ${f} 個とも空けるので、DM-RS シンボルにデータは置かない。`}</p>`}function Ve(t,n){let r=t.ptrs,i=r.transformPrecoding,a=n.pusch.ptrs,o=`38.214 6.2.3 → 38.211 6.4.1.2`;if(!r.configured)return J(`ptrs`,`–`,`PT-RS`,o,`phaseTrackingRS が未設定なので送らない（左の「PT-RS」で設定できる）`);if(!r.present)return J(`ptrs`,`–`,`PT-RS`,o,`送らない: ${r.reason}`);let s=n.alloc.L_RBs,c=n.slot.n_RNTI,l=e=>`<sub>${e}</sub>`,u=t.derived.hops??[],d=t.derived.frequencyHopping===`intraSlot`&&u.length===2?u.map(e=>t.derived.dmrsSymbols.find(t=>t>=e.lStart&&t<e.lStart+e.nSymbols)):null,f=`<p class="eq">シンボル（PUSCH の先頭を 0 とする）: ${e(`i`)} = 0, ${e(`l`)}${l(`ref`)} = 0 から始め、区間 max(${e(`l`)}${l(`ref`)} + (${e(`i`)} − 1)${e(`L`)}${l(`PT-RS`)} + 1, ${e(`l`)}${l(`ref`)}) … ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} に DM-RS があれば ${e(`l`)}${l(`ref`)} をその DM-RS にして ${e(`i`)} = 1 からやり直し、無ければ ${e(`l`)}${l(`ref`)} + ${e(`i`)}${e(`L`)}${l(`PT-RS`)} を PT-RS のシンボルにする</p>
        <p class="eq-num">${e(`L`)}${l(`PT-RS`)} = ${r.L} → ${e(`l`)} = ${r.symbols.join(`, `)}（スロットの先頭から）</p>`,p,m,h;if(i){let n=a?.sampleDensity??[];p=`
        <p>DFT-s-OFDM では PT-RS を DFT の前（${e(`x̃`)}）にサンプルのかたまり（グループ）として入れる。帯域でグループ数とサンプル数が決まる（Table 6.2.3.2-1）。</p>
        <dl class="vals"><dt>sampleDensity</dt><dd>${e(`N`)}${l(`RB0`)}〜${e(`N`)}${l(`RB4`)} = ${n.join(`, `)}</dd>
          <dt>${e(`N`)}${l(`RB`)} = ${s}</dt><dd>→ ${e(`N`)}${l(`group`)}<sup>PT-RS</sup> = ${r.N_group}、${e(`N`)}${l(`samp`)}<sup>group</sup> = ${r.N_samp}</dd>
          <dt>${e(`L`)}${l(`PT-RS`)}</dt><dd>${a?.timeDensityTransformPrecoding===`d2`?`d2 → 2`:`省略（d1）→ 1`}</dd>
          <dt>${e(`β`)}′</dt><dd>${r.beta.toFixed(4)}（Table 6.2.3.2-2: ${Fe(t.derived.Q_m)} の外側の点 / π/2-BPSK の点）</dd></dl>`,m=`
        <p class="eq">${e(`r`)}${l(e(`m`))}(${e(`m`)}′) = ${e(`w`)}(${e(`k`)}′) ${e(`e`)}<sup>${e(`j`)}π/2 (${e(`m`)} mod 2)</sup>/√2 [(1 − 2${e(`c`)}(${e(`m`)}′)) + ${e(`j`)}(1 − 2${e(`c`)}(${e(`m`)}′))]、${e(`m`)}′ = ${e(`N`)}${l(`samp`)}${e(`s`)}′ + ${e(`k`)}′</p>
        <p class="eq">${e(`c`)}${l(`init`)} = (2<sup>17</sup>(14${e(`n`)}${l(`s,f`)} + ${e(`l`)} + 1)(2${e(`N`)}${l(`ID`)} + 1) + 2${e(`N`)}${l(`ID`)}) mod 2<sup>31</sup></p>
        <p class="eq-num">${e(`N`)}${l(`ID`)} = nPUSCH-Identity = ${r.N_ID}、${e(`l`)} = ${r.symbols[0]}（PT-RS を含む最初のシンボル）→ ${e(`c`)}${l(`init`)} = ${K(r.c_init)}<br>${e(`w`)} の行 = ${e(`n`)}${l(`RNTI`)} mod ${r.N_samp} = ${c%r.N_samp}（Table 6.4.1.2.1.2-1）<br>${e(`m`)} = ${r.m.slice(0,12).join(`, `)}${r.m.length>12?`, …`:``}（Table 6.4.1.2.2.2-1、${e(`M`)}${l(`sc`)} = ${t.derived.M_sc}）</p>
        ${f}
        <p class="eq">PT-RS のあるシンボルでは ${e(`x̃`)}${l(e(`l`))}(${e(`m`)}) = ${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)、残りの ${e(`M`)}${l(`sc`)} − ${r.N_samp*r.N_group} 個にデータ（38.211 6.3.1.4）</p>`,h=He(t.derived.M_sc,r.m,`DFT 前の位置 m`)}else{let i=a?.timeDensity,o=a?.frequencyDensity,u=r.I_MCS,g=i?`ptrs-MCS = ${i.join(`, `)}, ${r.ptrsMcs4}（ptrs-MCS4）、${e(`I`)}${l(`MCS`)} = ${u} → ${r.L}`:`timeDensity が省略 → 1`,_=o?`${e(`N`)}${l(`RB0`)}, ${e(`N`)}${l(`RB1`)} = ${o.join(`, `)}、${e(`N`)}${l(`RB`)} = ${s} → ${r.K}`:`frequencyDensity が省略 → 2`,v=n.pusch.txConfig===`nonCodebook`,y=r.maxNrofPorts===2,b=e=>t.mimo.dmrsPorts[e]?.port??`?`,x=t=>t.length?t.map(t=>`レイヤ ${t}（${e(`p̃`)} = ${b(t)}）`).join(`, `):`なし`,S=e=>r.ports.find(t=>t.port===e)?.sharingLayers??[],C=y?`<dt>PT-RS ポート（maxNrofPorts = n2）</dt><dd>${v?`SRI が指す SRS リソースの ptrs-PortIndex で分ける。`:`PUSCH アンテナポート 1000, 1002 に乗るレイヤがポート 0、1001, 1003 に乗るレイヤがポート 1 を共有する（TPMI ${n.alloc.TPMI??0}）。`}
          ポート 0: ${x(S(0))}／ポート 1: ${x(S(1))} → 実際に送るのは ${r.ports.length} ポート（${e(`Q`)}${l(`p`)}）</dd>`:``,w=y?`PTRS-DMRS association = ${r.association>>1&1}${r.association&1}（Table 7.3.1.1.2-26: MSB がポート 0、LSB がポート 1 を共有する DM-RS ポートの何番目か）`:`PTRS-DMRS association = ${r.association}（Table 7.3.1.1.2-25）`,T=r.ports.map(t=>`PT-RS ポート ${t.port}: ${y?`${t.associationValue+1} 番目 → `:``}レイヤ ${t.layer} の DM-RS ポート ${e(`p̃`)} = ${t.dmrsPort} → ${e(`k`)}${l(`ref`)}<sup>RE</sup> = ${t.k_ref_RE}、${e(`k`)} = ${t.subcarriers.slice(0,5).join(`, `)}${t.subcarriers.length>5?`, …`:``}（${t.subcarriers.length} 個 / シンボル）`).join(`<br>`),E=r.ports.map(e=>e.layer).join(` と `),D=s%r.K===0?`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = 0 なので ${e(`n`)}${l(`RNTI`)} mod ${e(`K`)} = ${c} mod ${r.K}`:`${e(`N`)}${l(`RB`)} mod ${e(`K`)} = ${s%r.K} ≠ 0 なので ${e(`n`)}${l(`RNTI`)} mod ${s%r.K}`;p=`
        <p>CP-OFDM では、MCS が高いほど時間方向に密に（Table 6.2.3.1-1）、帯域が広いほど周波数方向に疎に（Table 6.2.3.1-2）置く。</p>
        <dl class="vals"><dt>時間密度 ${e(`L`)}${l(`PT-RS`)}</dt><dd>${g}</dd><dt>周波数密度 ${e(`K`)}${l(`PT-RS`)}</dt><dd>${_}</dd>
          ${C}
          <dt>電力</dt><dd>ptrs-Power = ${v?`00（nonCodebook は 00 とみなす）`:a?.ptrs_Power??`p00`}、${e(`υ`)} = ${t.mimo.nLayers}、${v?`non-codebook`:we[t.mimo.coherence]}、${e(`Q`)}${l(`p`)} = ${r.ports.length} → α = ${r.alpha_dB} dB（Table 6.2.3.1-3）→ ${e(`β`)}${l(`PTRS`)} = 10<sup>α/20</sup> = ${r.beta.toFixed(4)}</dd></dl>`,m=`
        <p class="eq">${e(`k`)} = ${e(`k`)}${l(`ref`)}<sup>RE</sup> + (${e(`i`)}${e(`K`)}${l(`PT-RS`)} + ${e(`k`)}${l(`ref`)}<sup>RB</sup>)·12（割当の先頭サブキャリアを 0 とする）</p>
        <p class="eq-num">${w}、offset${[`00`,`01`,`10`,`11`][r.resourceElementOffset]}（${e(`k`)}${l(`ref`)}<sup>RE</sup> は Table 6.4.1.2.2.1-1）<br>${D} = ${r.k_ref_RB}<br>${T}</p>
        ${f}
        <p class="eq">系列: ${d?`ホップごとの最初の DM-RS シンボル（1st hop: ${e(`l`)} = ${d[0]}、2nd hop: ${e(`l`)} = ${d[1]}。38.211 6.4.1.2.1.1）`:`最初の DM-RS シンボル ${e(`l`)} = ${r.dmrsSymbol}`} の DM-RS 系列 ${e(`r`)}(2${e(`n`)} + ${e(`k`)}′) を、PT-RS のサブキャリア ${e(`k`)} = ${t.mimo.dmrsType2?6:4}${e(`n`)} + ${t.mimo.dmrsType2?``:`2`}${e(`k`)}′ + Δ（Δ はそのポートの DM-RS ポートの値）で取る（${e(`w`)}<sub>f</sub> は掛けない）。${r.ports.length>1?`ポート 0 の ${e(`k`)} はレイヤ ${r.ports[0].layer}（${e(`j`)}′）、ポート 1 の ${e(`k`)} はレイヤ ${r.ports[1].layer}（${e(`j`)}″）にだけ入れ`:`レイヤ ${E} にだけ入れ`}て ${e(`β`)}${l(`PTRS`)} ${e(`W`)} を掛ける</p>`,h=He(s*12,r.subcarriers,`サブキャリア（割当内）`)}return`
  <article class="st" id="ptrs" aria-labelledby="ptrs-h">
    ${q(`ptrs`,`PT-RS`,`PT-RS（位相追従用の参照信号）`,i?`6.4.1.2.1.2, 6.4.1.2.2.2`:`6.4.1.2.1.1, 6.4.1.2.2.1`)}
    <div class="st-b">
      <div class="explain">
        <p>位相雑音（局部発振器のゆらぎ）でシンボルごとに回る位相を受信側が追うための参照信号。DM-RS だけでは時間方向に足りない分を、データの間に疎に置く。</p>
        <h4 class="sub">38.214 6.2.3: 送るか・どの密度か</h4>
        ${p}
        <h4 class="sub">38.211 6.4.1.2: どこに・何を置くか</h4>
        ${m}
      </div>
      <div class="viz">
        ${Ie(n.alloc.S,n.alloc.L,t.derived.dmrsSymbols,r.symbols)}
        ${h}
        <div class="chart sq" id="c-pt"></div>
        <p class="viz-cap">${i?`${e(`β`)}′${e(`r`)}${l(e(`m`))}(${e(`m`)}′)（1 シンボル分 ${r.m.length} 点）。π/2 ずつ回る点と ${e(`w`)} の符号`:`${e(`r`)}(${e(`m`)})（1 シンボル分 ${r.subcarriers.length} 点、${e(`β`)} を掛ける前）`}</p>
      </div>
    </div>
  </article>`}function He(e,t,n){return`<div class="pos-strip" role="img" aria-label="${n}">${t.map(t=>`<i style="left:${(100*t/e).toFixed(3)}%;width:${Math.max(100/e,.25).toFixed(3)}%" title="${t}"></i>`).join(``)}</div>
  <div class="buf-ax"><span>0</span><span>${n}</span><span>${e-1}</span></div>`}function Ue({r:t,cfg:n},r){let i=t.derived,a=i.transformPrecoding,o=T(i.Q_m),s=be[o],c=t.d.length/2,{data:l,dmrs:u,ptrs:d,rsv:f}=xe(t.grid.kind),p=a?t.y[0].length/2/i.M_sc:0,m=t.ptrs,h=t.mimo.nPorts,g=t.mimo.nLayers,_=t.grid.layerKinds.some(e=>e.includes(5)),v=`拡大: ${e(`k`)} = ${r.win[0]}〜${r.win[0]+r.win[1]-1}（RB ${Math.floor(r.win[0]/12)}〜${Math.floor((r.win[0]+r.win[1]-1)/12)}）`,y=h>1?`<div class="seg port-seg" role="radiogroup" data-k="gport" aria-label="アンテナポート">${Array.from({length:h},(e,t)=>`<button type="button" role="radio" aria-checked="${r.port===t}" data-v="${t}">${X(t)}</button>`).join(``)}</div>`:``,b=n.pusch.dataScramblingIdentityPUSCH===null?`physCellId（${e(`N`)}<sub>ID</sub><sup>cell</sup>）`:`dataScramblingIdentityPUSCH`,x=n.slot.n_sf,S=De(t.cpLengths),C=Ee(t.ccdf[Math.min(r.port,t.ccdf.length-1)],.001),w=ye(i.M_sc),E=i.dmrs.map(e=>a?`<tr><td>${e.l}</td><td>${e.n_ID_RS}</td><td>${e.f_gh}</td><td>${e.u}</td><td>${e.v}</td><td>${e.M_ZC}</td></tr>`:`<tr><td>${e.l}</td><td>${e.N_ID}</td><td>${ge(e.c_init)}</td><td>${K(e.c_init)}</td></tr>`).join(``),D=Array.from({length:Math.min(4,t.r.length/2)},(n,r)=>`${e(`r`)}(${r}) = ${V(t.r[2*r],t.r[2*r+1])}`).join(`<br>`),O=`${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)}`,k=t.mimo.dmrsDuration===2?`（double-symbol DM-RS の ${e(`l`)} は 1 シンボル目の番号）`:``,A=a?i.groupHopping?`<p>グループホッピングが有効（groupHoppingEnabledTransformPrecoding${n.pusch.sequenceGroupHopping===`disabled`?``:`、sequenceGroupHopping は省略`}）。DMRS シンボルごとに系列グループ ${e(`u`)} が変わる。${e(`c`)}(${e(`i`)}) は無線フレームの先頭で初期化するので、スロット番号も効く${k}。</p>
       <p class="eq">${e(`f`)}<sub>gh</sub> = (Σ<sub>${e(`m`)}=0</sub><sup>7</sup> 2<sup>${e(`m`)}</sup> ${e(`c`)}(8(${O}) + ${e(`m`)})) mod 30, &nbsp;${e(`v`)} = 0</p>
       <p class="eq-num">${e(`c`)}<sub>init</sub> = ⌊${e(`n`)}<sub>ID</sub><sup>RS</sup>/30⌋ = ⌊${i.n_ID_RS}/30⌋ = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:i.sequenceHopping?`<p>系列ホッピングが有効（sequenceHopping = enabled）。${e(`u`)} は固定で、${e(`M`)}<sub>ZC</sub> ≥ 6${e(`N`)}<sub>sc</sub><sup>RB</sup> = 72 のとき DMRS シンボルごとに系列番号 ${e(`v`)} が 0 か 1 に変わる${i.M_ZC>=72?``:`（いまは ${e(`M`)}<sub>ZC</sub> = ${i.M_ZC} &lt; 72 なので ${e(`v`)} = 0）`}${k}。</p>
         <p class="eq">${e(`f`)}<sub>gh</sub> = 0, &nbsp;${e(`v`)} = ${e(`c`)}(${O})（${e(`M`)}<sub>ZC</sub> ≥ 72）、それ以外は 0</p>
         <p class="eq-num">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>ID</sub><sup>RS</sup> = ${i.hopping_c_init}、${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}</p>`:`<p class="eq-num">ホッピングなし: ${e(`f`)}<sub>gh</sub> = 0, ${e(`v`)} = 0 → ${e(`u`)} = ${i.n_ID_RS} mod 30 = ${i.u}${n.cell.groupHoppingEnabledTransformPrecoding===`enabled`?`（セルのグループホッピングは sequenceGroupHopping = disabled で止めている）`:``}</p>`:``,j=a?`<p>Transform precoding 有効時は low-PAPR 系列 type 1（5.2.2）を使う。長さ ${e(`M`)}<sub>ZC</sub> = ${e(`M`)}<sub>sc</sub>/2 で、振幅は全要素 1。${i.M_ZC>=36?`${e(`M`)}<sub>ZC</sub> ≥ 36 なので Zadoff–Chu 系列を巡回拡張する（5.2.2.1）。`:`${e(`M`)}<sub>ZC</sub> &lt; 36 なので表で与えられる系列を使う（5.2.2.2）。`}</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ${e(`r`)}<sub>${e(`u`)},${e(`v`)}</sub><sup>(α,δ)</sup>(${e(`n`)}), α = 0, δ = 1</p>
       <p class="eq">${e(`u`)} = (${e(`f`)}<sub>gh</sub> + ${e(`n`)}<sub>ID</sub><sup>RS</sup>) mod 30</p>
       ${A}`:`<p>Transform precoding 無効時は、擬似ランダム系列 ${e(`c`)}(${e(`i`)})（5.2.1）から QPSK 状の点を作る。DMRS シンボル ${e(`l`)} ごとに ${e(`c`)}<sub>init</sub> が変わる。</p>
       <p class="eq">${e(`r`)}(${e(`n`)}) = ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)})) + ${e(`j`)} ¹⁄√2 (1−2${e(`c`)}(2${e(`n`)}+1))</p>
       <p class="eq">${e(`c`)}<sub>init</sub> = (2<sup>17</sup>(${e(`N`)}<sub>symb</sub><sup>slot</sup>${e(`n`)}<sub>s,f</sub><sup>μ</sup> + ${e(`l`)} + 1)(2${e(`N`)}<sub>ID</sub> + 1) + 2${e(`N`)}<sub>ID</sub> + ${e(`n`)}<sub>SCID</sub>) mod 2<sup>31</sup></p>
       <p class="eq-num">${e(`N`)}<sub>symb</sub><sup>slot</sup> = 14, ${e(`n`)}<sub>s,f</sub><sup>μ</sup> = ${x}, ${e(`n`)}<sub>SCID</sub> = ${n.alloc.n_SCID}, ${e(`N`)}<sub>ID</sub> = ${i.N_ID}</p>`;return`
  ${Le(t,n)}

  ${Ne(t,n)}

  <article class="st" id="s8" aria-labelledby="s8-h">
    ${q(`s8`,`b̃`,`スクランブル`,`6.3.1.1`)}
    <div class="st-b">
      <div class="explain">
        <p>38.212 の符号化後のビット ${e(`b`)}（= ${e(`g`)}）に擬似ランダム系列 ${e(`c`)}(${e(`i`)}) を XOR して、他の UE やセルからの干渉を白色化する。</p>
        <p class="eq">${e(`b̃`)}(${e(`i`)}) = (${e(`b`)}(${e(`i`)}) + ${e(`c`)}(${e(`i`)})) mod 2</p>
        <p class="eq">${e(`c`)}<sub>init</sub> = ${e(`n`)}<sub>RNTI</sub> · 2<sup>15</sup> + ${e(`n`)}<sub>ID</sub></p>
        <p class="eq-num">= ${n.slot.n_RNTI} · 2<sup>15</sup> + ${i.n_ID} = ${K(i.c_init)}（${ge(i.c_init)}）</p>
        <dl class="vals"><dt>${e(`n`)}<sub>RNTI</sub></dt><dd>${ge(n.slot.n_RNTI)}</dd><dt>${e(`n`)}<sub>ID</sub></dt><dd>${i.n_ID}（${b}）</dd><dt>系列の長さ</dt><dd>${e(`G`)} = ${K(i.G)}</dd></dl>
        <p class="note">${e(`b`)} は 38.212 の出力 ${e(`g`)}（UL-SCH 符号化、前のステップ）。単一コードワード（${e(`q`)} = 0）、UCI プレースホルダ ${e(`x`)} なし。</p>
      </div>
      <div class="viz">
        <div class="bits">${Oe(`b`,t.b)}${Oe(`c`,t.c)}${Oe(`b̃`,t.bTilde)}</div>
        <div class="viz-foot"><span>${e(`i`)} = 0〜31 を表示（全 ${e(`G`)} = ${K(i.G)} ビット）</span><button type="button" class="ghost" data-dl="bits">ビット列を保存</button></div>
      </div>
    </div>
  </article>

  <article class="st" id="s9" aria-labelledby="s9-h">
    ${q(`s9`,`d̃`,`変調`,`6.3.1.2 → ${s.cl}`)}
    <div class="st-b">
      <div class="explain">
        <p>${i.Q_m} ビットずつ ${_e[o]??o} の点に写す（Rel-19 では出力を ${e(`d̃`)} と書く）。平均電力が 1 になるよう係数で割る。</p>
        <p class="eq">${s.eq}</p>
        <dl class="vals"><dt>${e(`Q`)}<sub>m</sub></dt><dd>${i.Q_m}</dd><dt>シンボル数</dt><dd>${K(c)} = ${e(`G`)} / ${i.Q_m}</dd><dt>平均電力</dt><dd>${Te(t.d).toFixed(3)}</dd></dl>
      </div>
      <div class="viz"><div class="chart sq" id="c-d"></div><p class="viz-cap">${o===`pi/2-BPSK`?`π/2-BPSK は `+e(`i`)+` ごとに点が 90° 回る。点にカーソルを合わせると `+e(`d̃`)+`(`+e(`i`)+`) が出る`:`点にカーソルを合わせると、対応するビットが出る（このスロットに現れた点）`}</p></div>
    </div>
  </article>

  ${J(`s9a`,`d`,`Inter-slot cover code`,`6.3.1.2a`,`${e(`w`)}<sub>${e(`i`)}</sub> = 1 なので ${e(`d`)} = ${e(`d̃`)}（OCC 付き repetition は扱わない）`)}

  ${Re(t)}

  <article class="st${a?``:` skipped`}" id="s11" aria-labelledby="s11-h">
    ${q(`s11`,`y`,`Transform precoding`,`6.3.1.4`,a?``:`スキップ`)}
    <div class="st-b">
      <div class="explain">
        ${a?`<p>OFDM シンボルごとに ${e(`M`)}<sub>sc</sub> 点の DFT をかける。点はガウス状に広がるが、時間波形の PAPR は下がる。</p>
        <p class="eq">${e(`y`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`k`)}) = ¹⁄√${e(`M`)}<sub>sc</sub> Σ<sub>${e(`i`)}=0</sub><sup>${e(`M`)}<sub>sc</sub>−1</sup> ${e(`x`)}(${e(`l`)}${e(`M`)}<sub>sc</sub>+${e(`i`)}) ${e(`e`)}<sup>−j2π${e(`ik`)}/${e(`M`)}<sub>sc</sub></sup></p>
        <dl class="vals"><dt>${e(`M`)}<sub>sc</sub></dt><dd>${i.M_sc}${w?` = ${w}`:``}</dd><dt>DFT の回数</dt><dd>${p} シンボル分</dd><dt>平均電力</dt><dd>${Te(t.y[0]).toFixed(3)}</dd></dl>
        ${m.present?`<p>PT-RS があるので、PT-RS のシンボル（${e(`l`)} = ${m.symbols.join(`, `)}）では DFT の前の ${e(`x̃`)}<sub>${e(`l`)}</sub> の ${m.m.length} か所（${e(`m`)}）に PT-RS を入れ、データは残りの ${i.M_sc-m.m.length} 個になる（ε<sub>${e(`l`)}</sub> = 1）。下の「PT-RS」参照。</p>`:``}`:`<p>Transform precoding は無効（CP-OFDM）なので、DFT はかけない。${e(`y`)} = ${e(`x`)} = ${e(`d`)} がそのまま次へ進む。</p>
        <p class="eq">${e(`y`)}(${e(`i`)}) = ${e(`x`)}(${e(`i`)})</p>
        <p>上の「Transform precoding」スイッチを入れると DFT-s-OFDM になり、点がガウス状に広がる代わりに PAPR が下がる。</p>`}
        <p class="note">${e(`M`)}<sub>sc</sub> = ${e(`L`)}<sub>RBs</sub> · 12 = ${i.M_sc}。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-y"></div><p class="viz-cap">${a?`DFT 後の ${e(`y`)}。変調の点 ${e(`d̃`)} と比べる`:`スキップ中: ${e(`y`)} は ${e(`d̃`)} と同じ点`}</p></div>
    </div>
  </article>

  ${ze(t,n)}

  <article class="st" id="dmrs" aria-labelledby="dmrs-h">
    ${q(`dmrs`,`r`,`DMRS 系列`,a?`6.4.1.1.1.2 → 5.2.2`:`6.4.1.1.1.1 → 5.2.1`)}
    <div class="st-b">
      <div class="explain">
        ${j}
        <table class="tbl"><thead><tr>${a?`<th>${e(`l`)}</th><th>${e(`n`)}<sub>ID</sub><sup>RS</sup></th><th>${e(`f`)}<sub>gh</sub></th><th>${e(`u`)}</th><th>${e(`v`)}</th><th>${e(`M`)}<sub>ZC</sub></th>`:`<th>${e(`l`)}</th><th>${e(`N`)}<sub>ID</sub></th><th>${e(`c`)}<sub>init</sub></th><th>10 進</th>`}</tr></thead><tbody>${E}</tbody></table>
        <p class="eq-num">${D}<br>…（全 ${K(t.r.length/2)} 点、DMRS シンボル ${i.dmrsSymbols.length} 個分を連結）</p>
        ${Be(t)}
        <p class="note">DMRS configuration type ${t.mimo.dmrsType2?2:1}・${t.mimo.dmrsDuration===2?`double`:`single`}-symbol（mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}、DM-RS 位置は Table 6.4.1.1.3-${t.mimo.dmrsDuration===2?4:3}）。</p>
      </div>
      <div class="viz"><div class="chart sq" id="c-r"></div><p class="viz-cap">${a?`単位円上に並ぶ（振幅 1）`:`QPSK 状の 4 点（振幅 1/√2 の各成分）`}</p></div>
    </div>
  </article>

  ${Ve(t,n)}

  <article class="st" id="s13" aria-labelledby="s13-h">
    ${q(`s13`,`a<sub>k,l</sub>`,`RE へのマッピング`,`6.3.1.6, 6.4.1.1.3`)}
    <div class="st-b wide">
      <div class="explain">
        <p>割り当てた RB の中で、DMRS・データを置かない CDM グループ・PT-RS 以外の RE に周波数 → 時間の順で ${e(`z`)} を詰める。</p>
        ${g>1?`<p>プリコーディング後のアンテナポート（${Array.from({length:h},(e,t)=>X(t)).join(`, `)}）はどれも同じ RE を使うので、右の図はプリコーディング前のレイヤ（DM-RS ポート ${e(`p̃`)}<sub>${e(`j`)}</sub>）ごとに描く。データ RE は全レイヤ共通で、違いは DM-RS の CDM グループ ${e(`λ`)} と OCC ${e(`w`)}<sub>f</sub>(${e(`k`)}′)${t.mimo.dmrsDuration===2?`${e(`w`)}<sub>t</sub>(${e(`l`)}′)`:``}（マスの ± の符号）${d?`、PT-RS を入れるレイヤ`:``}。同じ CDM グループのレイヤは同じ RE を OCC の符号だけで分ける。</p>`:``}
        <dl class="vals"><dt>データ RE</dt><dd>${K(l)}${t.mimo.nLayers>1?`（× ${t.mimo.nLayers} レイヤ）`:``}</dd><dt>DMRS RE</dt><dd>${K(u)}</dd>${f?`<dt>データなし CDM グループ</dt><dd>${K(f)}</dd>`:``}${d?`<dt>PT-RS RE</dt><dd>${K(d)}</dd>`:``}<dt>${e(`β`)}<sub>DMRS</sub></dt><dd>${i.beta_DMRS.toFixed(3)}</dd><dt>${e(`β`)}<sub>PUSCH</sub></dt><dd>${i.beta_PUSCH.toFixed(3)}</dd><dt>グリッド</dt><dd>${t.grid.nSymb} シンボル × ${t.grid.nSc} サブキャリア（${i.N_grid_size} RB）</dd></dl>
        <div class="legend">
          <span><i style="background:var(--series-1)"></i>データ</span>
          <span><i style="background:var(--series-2)"></i>DMRS</span>
          ${d?`<span><i style="background:var(--series-4)"></i>PT-RS</span>`:``}
          ${f?`<span><i style="background:var(--cdm-rsv)"></i>データなし（CDM グループ）</span>`:``}
          ${_?`<span><i class="hatch-dmrs"></i>他の CDM グループの DMRS（このレイヤは 0）</span>`:``}
          ${g>1&&d?`<span><i class="hatch-ptrs"></i>他のレイヤの PT-RS（このレイヤは 0）</span>`:``}
          <span><i style="background:var(--empty)"></i>空き</span>
        </div>
        <div class="seg" role="radiogroup" data-k="gmode">${[`kind`,`amp`].map(e=>`<button type="button" role="radio" aria-checked="${r.mode===e}" data-v="${e}">${e===`kind`?`種別`:`振幅`}</button>`).join(``)}</div>
        <p class="note">${e(`N`)}<sub>grid</sub><sup>start</sup> = 0、PUSCH mapping type ${n.alloc.mappingType===`typeA`?`A`:`B`}（${e(`S`)} = ${n.alloc.S}, ${e(`L`)} = ${n.alloc.L}）、${i.frequencyHopping===`intraSlot`&&i.hops?.length===2?`intra-slot 周波数ホッピング（${e(`l`)} = ${i.hops[1].lStart} から RB ${i.hops[1].RB_start}〜。データ・DM-RS・PT-RS の ${e(`k`)} はそのホップの RB から数え、PT-RS の ${e(`r`)}(${e(`m`)}) はそのホップの最初の DM-RS シンボルのもの）`:i.frequencyHopping===`interSlot`?`inter-slot 周波数ホッピング（このスロットは RB ${i.hops?.[0]?.RB_start??n.alloc.RB_start}〜）`:`周波数ホッピングなし`}。PUSCH 以外のシンボルは空き。</p>
      </div>
      ${g>1?`<div class="viz">
        <figure><figcaption>スロット全体（${e(`l`)} = 0〜${t.grid.nSymb-1} × 全 ${i.N_grid_size} RB、全レイヤ合わせた種別）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <p class="re-cap" id="gd-cap">${v}</p>
        <div class="layers re-layers n${g}">${t.mimo.dmrsPorts.map((n,r)=>`<figure><figcaption>レイヤ ${r}（${e(`p̃`)} = ${n.port}、CDM グループ ${e(`λ`)} = ${n.lambda}、${e(`w`)}<sub>f</sub> = ${n.w_f.map(e=>e>0?`+`:`−`).join(``)}${t.mimo.dmrsDuration===2?`、${e(`w`)}<sub>t</sub> = ${n.w_t.map(e=>e>0?`+`:`−`).join(``)}`:``}${d&&!m.transformPrecoding&&m.ports.some(e=>e.layer===r)?`、PT-RS ポート ${m.ports.filter(e=>e.layer===r).map(e=>e.port).join(`, `)}`:``}）</figcaption><div class="chart" id="c-gd${r}"></div></figure>`).join(``)}</div>
      </div>`:`<div class="viz grid2">
        <figure><figcaption>スロット全体（${e(`l`)} = 0〜${t.grid.nSymb-1} × 全 ${i.N_grid_size} RB）。クリックで拡大位置を動かす</figcaption><div class="chart" id="c-g"></div></figure>
        <figure><figcaption id="gd-cap">${v}</figcaption><div class="chart" id="c-gd0"></div></figure>
      </div>`}
    </div>
  </article>

  ${J(`s14`,`–`,`VRB から PRB へ`,`6.3.1.7`,`上りは非インターリーブなので VRB = PRB`)}

  <article class="st" id="ofdm" aria-labelledby="ofdm-h">
    ${q(`ofdm`,`s(t)`,`OFDM 信号の生成`,`5.3.1`)}
    <div class="st-b wide">
      <div class="explain">
        <p>シンボルごとに IFFT して CP を付ける。CP 長はサブフレーム内の ${e(`l`)} = 0 と 7·2<sup>μ</sup> だけ 16κ 長い。</p>
        <p class="eq">${e(`s`)}<sub>${e(`l`)}</sub>(${e(`t`)}) = Σ<sub>${e(`k`)}</sub> ${e(`a`)}<sub>${e(`k`)},${e(`l`)}</sub> ${e(`e`)}<sup>${e(`j`)}2π(${e(`k`)}+${e(`k`)}<sub>0</sub>)Δ${e(`f`)}(${e(`t`)}−${e(`N`)}<sub>CP,${e(`l`)}</sub>${e(`T`)}<sub>c</sub>)</sup></p>
        ${y?`<p>アンテナポートごとに波形がある。${y}</p>`:``}
        <dl class="vals"><dt>${e(`N`)}<sub>FFT</sub></dt><dd>${n.nFft}</dd><dt>サンプルレート</dt><dd>${(i.sampleRateHz/1e6).toFixed(2)} MHz</dd><dt>${e(`N`)}<sub>CP</sub></dt><dd>${S.join(` / `)} サンプル</dd><dt>1 スロット</dt><dd>${K(t.waveforms[0].length/2)} サンプル</dd><dt>PAPR（CCDF 10<sup>−3</sup>）</dt><dd>${C===null?`—`:C.toFixed(1)+` dB`}</dd><dt>PAPR（最大）</dt><dd>${t.ccdf[Math.min(r.port,t.ccdf.length-1)].maxPaprDb.toFixed(1)} dB</dd></dl>
        <p class="note">アップコンバートの位相補償 ${e(`e`)}<sup>−j2π${e(`f`)}<sub>0</sub>${e(`t`)}</sup> は省略（docs/spec/cpp-core.md）。</p>
      </div>
      <div class="viz grid3">
        <figure><figcaption>時間波形<select class="wsel" data-k="wsym" aria-label="表示するシンボル">
          <option value="-1"${r.sym===-1?` selected`:``}>スロット全体</option>${Array.from({length:t.cpLengths.length},(e,t)=>`<option value="${t}"${r.sym===t?` selected`:``}>l = ${t}</option>`).join(``)}</select>
          <span class="legend in"><span><i style="background:var(--series-1)"></i>I</span><span><i style="background:var(--series-3)"></i>Q</span></span></figcaption><div class="chart" id="c-t"></div></figure>
        <figure><figcaption>電力スペクトル密度（割当帯域の平均 = 0 dB${h>1?`、ポート ${X(r.port)}`:``}）</figcaption><div class="chart" id="c-psd"></div></figure>
        <figure><figcaption>PAPR の CCDF${h>1?`（全ポート）`:``}</figcaption><div class="chart" id="c-ccdf"></div></figure>
      </div>
    </div>
  </article>`}function We(e,t){if(t===`pi/2-BPSK`)return;let n=e.derived.Q_m,r=Math.min(e.d.length/2,2e4),i=new Map;for(let t=0;t<r;t++){let r=Array.from(e.bTilde.subarray(n*t,n*t+n)).join(``),a=e.d[2*t],o=e.d[2*t+1],s=i.get(r);if(!s)i.set(r,{re:a,im:o,bits:r});else if(Math.abs(s.re-a)>1e-4||Math.abs(s.im-o)>1e-4)return}return[...i.values()]}var $=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function Ge(e,{r:t,cfg:n},r){let i=t=>e.querySelector(`#${t}`),a=t.derived.transformPrecoding,o=t.mcs;i(`t-m1`).innerHTML=`<span class="th-t"><b>${T(o.Q_m)}</b><br><small>R ${Number((o.R_x1024/1024).toFixed(3))}</small></span>`,i(`t-m2`).innerHTML=`<span class="th-t">${Ie(o.S,o.L,t.derived.dmrsSymbols).split(`<div class="legend`)[0]}</span>`,i(`t-m3`).innerHTML=`<span class="th-t"><b>${K(o.TBS)}</b><br><small>bit</small></span>`,W(i(`t-in`),t.ulsch.a),W(i(`t-u1`),t.ulsch.b),W(i(`t-u3`),t.ulsch.c),W(i(`t-u4`),t.ulsch.d),W(i(`t-u5`),t.ulsch.f),W(i(`t-u6`),t.ulsch.g),W(i(`t-s8`),t.bTilde),H(i(`t-s9`),t.d,{color:$(`--series-1`),mini:!0}),H(i(`t-s10`),t.x[0],{color:$(`--series-1`),mini:!0}),H(i(`t-s11`),t.y[0],{color:$(`--series-1`),mini:!0,range:a?2.4:1.6}),H(i(`t-s12`),t.z[0],{color:$(`--series-1`),mini:!0,range:a?2.4:1.6}),t.ptrs.present?H(i(`t-ptrs`),t.ptrs.sequence,{color:$(`--series-4`),mini:!0}):i(`t-ptrs`).innerHTML=`<span class="th-t"><small>${t.ptrs.configured?`なし`:`未設定`}</small></span>`,H(i(`t-dmrs`),t.r,{color:$(`--series-2`),mini:!0}),me(i(`t-s13`),Ke(t,0),`kind`,r.win,()=>{},!0),ce(i(`t-ofdm`),t.waveforms[0])}var Ke=(e,t)=>({grid:e.grid.ports[Math.min(t,e.grid.ports.length-1)],kind:e.grid.kind,nSc:e.grid.nSc,nSymb:e.grid.nSymb});function qe(e,t,n,r){let{r:i,cfg:a}=t,o=t=>e.querySelector(`#${t}`),s=i.derived.transformPrecoding;H(o(`c-d`),i.d,{color:$(`--series-1`),ideal:We(i,T(i.derived.Q_m)),label:`d̃`}),H(o(`c-y`),i.y[0],{color:$(`--series-1`),label:`y`,range:s?2.4:1.6}),H(o(`c-r`),i.r,{color:$(`--series-2`),label:`r`}),i.mimo.nLayers>1&&i.x.forEach((e,t)=>H(o(`c-x${t}`),e,{color:$(`--series-1`),label:`x^(${t})`})),(i.mimo.nPorts>1||i.mimo.nLayers>1)&&i.z.forEach((e,t)=>H(o(`c-z${t}`),e,{color:$(`--series-1`),label:`z^(${X(t)})`,range:s?2.4:1.6})),i.ptrs.present&&H(o(`c-pt`),i.ptrs.sequence,{color:$(`--series-4`),label:i.ptrs.transformPrecoding?`β'r`:`r`,range:1.6}),Ye(e,t,n,r);let c=a.nFft,l=i.cpLengths,u=Math.min(n.port,i.waveforms.length-1),d=i.waveforms[u],f=i.psd[u],p=[],m=0;for(let e of l)p.push(m),m+=e+c;let[h,g]=n.sym<0?[0,d.length/2]:[p[n.sym],l[n.sym]+c],_=n.sym<0?l.map((e,t)=>[p[t],p[t]+e,`CP`]):[[0,l[n.sym],`CP`]],v=e=>Float32Array.from({length:g},(t,n)=>d[2*(h+n)+e]);oe(o(`c-t`),{x:Float32Array.from({length:g},(e,t)=>t),xLabel:n.sym<0?`サンプル（スロット内）`:`サンプル（l = ${n.sym}）`,yLabel:`振幅`,h:200,series:[{name:`I`,color:$(`--series-1`),y:v(0)},{name:`Q`,color:$(`--series-3`),y:v(1)}],bands:_,xFmt:e=>String(Math.round(e))}),oe(o(`c-psd`),{x:Float32Array.from(f.freqHz,e=>e/1e6),xLabel:`MHz`,yLabel:`dB`,h:200,yMin:-60,yMax:6,series:[{name:`PSD`,color:$(`--series-1`),y:f.dB.map(e=>Math.min(Math.max(e,-60),6))}],xFmt:e=>e.toFixed(0),yFmt:e=>e.toFixed(0)});let y=1e-4;oe(o(`c-ccdf`),{x:Je(i).paprDb,xLabel:`dB`,yLabel:`確率`,h:200,logY:!0,yMin:y,yMax:1,series:i.ccdf.map((e,t)=>({name:i.ccdf.length>1?X(t):s?`DFT-s-OFDM`:`CP-OFDM`,color:$([`--series-1`,`--series-2`,`--series-3`,`--series-4`][t%4]),y:Float32Array.from(Je(i).paprDb,(t,n)=>Math.max(e.prob[n]??0,y))})),xFmt:e=>e.toFixed(0)})}var Je=e=>e.ccdf.reduce((e,t)=>t.paprDb.length>e.paprDb.length?t:e);function Ye(e,{r:t},n,r){let i=t.mimo.nLayers;me(e.querySelector(`#c-g`),Ke(t,0),n.mode,n.win,r,!1,i>1?200:300),t.mimo.dmrsPorts.forEach((r,a)=>{let o={grid:t.grid.layers[a],kind:t.grid.layerKinds[a],nSc:t.grid.nSc,nSymb:t.grid.nSymb},s=t.derived.dmrsSymbols,c=t.mimo.dmrsDuration===2,l=e=>t.mimo.dmrsType2?(e-r.Delta)%6:(e-r.Delta)/2%2,u=e=>c&&s.indexOf(e)%2==1?1:0,d=i>1?(e,t)=>o.kind[t*o.nSc+e]===2?r.w_f[l(e)]*r.w_t[u(t)]>0?`+`:`−`:null:void 0;he(e.querySelector(`#c-gd${a}`),o,n.mode,n.win,{h:i>1?260:300,mark:d})})}var Xe=[[`m1`,`Q<sub>m</sub>, R`,`MCS`],[`m2`,`S, L`,`時間割当`],[`m3`,`TBS`,`TBS`],[`in`,`a`,`入力ビット`],[`u1`,`b`,`TB CRC`],[`u3`,`c<sub>r</sub>`,`CB 分割`],[`u4`,`d<sub>r</sub>`,`LDPC`],[`u5`,`f<sub>r</sub>`,`レートマッチ`],[`u6`,`g`,`CB 連結`],[`s8`,`b̃`,`スクランブル`],[`s9`,`d̃`,`変調`],[`s10`,`x<sup>(j)</sup>`,`レイヤ`],[`s11`,`y`,`DFT 拡散`],[`s12`,`z<sup>(p)</sup>`,`プリコード`],[`dmrs`,`r`,`DMRS 系列`],[`ptrs`,`PT-RS`,`PT-RS`],[`s13`,`a<sub>k,l</sub>`,`RE マッピング`],[`ofdm`,`s(t)`,`OFDM 信号`]],Ze=60;function Qe(n){document.title=`PUSCH シミュレータ — NR PHY`,n.innerHTML=`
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
      ${Xe.map(([e,t,n],r)=>`${r?`<span class="path-arr" aria-hidden="true"></span>`:``}<a href="#${e}" class="node${e===`m1`?` on`:``}" data-go="${e}">
        <span class="thumb" id="t-${e}"></span><span class="node-l"><span class="v">${t}</span>${n}</span></a>`).join(``)}
    </nav>
    <div class="sim-body">
      <div id="panel-host"><p class="loading">コアを読み込み中…</p></div>
      <main class="stages">
        <div id="banner" class="banner" role="status" hidden></div>
        <div id="stages-in" class="stages-in"><p class="loading">計算中…</p></div>
      </main>
    </div>
  </div>`;let r=e=>n.querySelector(e),i=r(`#panel-host`),a=r(`#stages-in`),o=r(`#banner`),s=r(`.sim-body`),m=w(location.hash),h=[],_=null,b=null,S=[],T={},E=!1,D=null,O=0,k=!1,A=0,j=0,M={mode:`kind`,win:[0,24],sym:3,port:0},N=new Map;async function te(){let e=`${m.bw}/${m.scs}/${m.tp}`;return N.has(e)||N.set(e,await u(m.bw,m.scs,m.tp)),N.get(e)??null}let ne=()=>S.length>0||Object.keys(T).length>0;function P(){i.querySelector(`.panel`)&&re(i,{st:m,base:_,derived:b?.r.derived??null,ulsch:b?.r.ulsch.info??null,mcs:b?.r.mcs??null,mimo:b?.r.mimo??null,ptrs:b?.r.ptrs??null,cfg:b?.cfg??null,errors:S,bad:T,table:h,busy:E,ms:D}),a.classList.toggle(`stale`,ne()&&!!b),n.querySelector(`.path`)?.classList.toggle(`stale`,ne()&&!!b),ne()?(o.hidden=!1,o.textContent=b?`設定にエラーがあります。直前に計算できた結果を薄く表示しています。`:`設定にエラーがあります。左の項目を直してください。`):o.hidden=!0}let F=null;function I(){F?.disconnect();let e=[...n.querySelectorAll(`.path .node`)];F=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&e.forEach(e=>e.classList.toggle(`on`,e.dataset.go===t.target.id))}),{rootMargin:`-180px 0px -55% 0px`}),n.querySelectorAll(`.st:not(.thin), #u6`).forEach(e=>F.observe(e))}let L=e=>{b&&(M.win=[Math.max(0,Math.min(e-12,b.r.grid.nSc-24)),24],R(!1))};function R(t=!0){if(!b)return;let r=null;if(t||!a.querySelector(`#u1`))r=ie(),a.style.minHeight=`${a.offsetHeight}px`,a.innerHTML=Ue(b,M),I();else{let t=a.querySelector(`#gd-cap`);t&&(t.innerHTML=`拡大: ${e(`k`)} = ${M.win[0]}〜${M.win[0]+M.win[1]-1}（RB ${Math.floor(M.win[0]/12)}〜${Math.floor((M.win[0]+M.win[1]-1)/12)}）`)}Ge(n,b,M),t?qe(n,b,M,L):Ye(n,b,M,L),a.style.minHeight=``,r&&ae(r)}function ie(){if(window.scrollY===0)return null;let e=n.querySelector(`.path`)?.getBoundingClientRect().bottom??0,t=[...a.querySelectorAll(`:scope > .st`)],r=t.findIndex(t=>t.getBoundingClientRect().bottom>e);return r<0?null:{ids:t.slice(r).map(e=>e.id),top:t[r].getBoundingClientRect().top}}function ae(e){for(let t of e.ids){let n=a.querySelector(`:scope > #${t}`);if(!n)continue;let r=n.getBoundingClientRect().top-e.top;Math.abs(r)>=1&&window.scrollBy({top:r,behavior:`instant`});return}}function z(){history.replaceState(null,``,C(m))}function B(e=Ze){E=!0,clearTimeout(A),A=window.setTimeout(V,e),P()}async function V(){let e=++O;E=!0;let n=await te();if(e!==O||k||!n&&(m.bw=20,m.scs=30,n=await te(),!n||e!==O))return;_=n,se&&(se=!1,W());for(let e of f)e.key in m.ov&&d(g(n,e.path),m.ov[e.key])&&delete m.ov[e.key];z();let r=v(n,m),i=performance.now(),a;try{a=await c(r)}catch(e){if(e instanceof t)return;E=!1,S=[{field:``,message:`計算に失敗しました: ${e.message}`}],P();return}if(!(e!==O||k)){if(E=!1,D={worker:a.ms,total:performance.now()-i},a.result.ok){S=[],b={r:a.result,cfg:r};let e=a.result.grid.nSc;e!==j&&(j=e,M.win=[Math.max(0,Math.min(r.alloc.RB_start*12,e-24)),24]),M.win=[Math.min(M.win[0],Math.max(0,e-24)),Math.min(24,e)],M.sym>=a.result.cpLengths.length&&(M.sym=3),M.port>=a.result.mimo.nPorts&&(M.port=0),P(),R()}else S=a.result.errors,P()}}let H=e=>(e<50?[Math.floor(e/2),Math.floor(e/4)]:[Math.floor(e/2),Math.floor(e/4),e-Math.floor(e/4),3*Math.floor(e/8)]).map(e=>Math.max(1,e)),oe=e=>{for(let t of[2,3,5])for(;e%t===0;)e/=t;return e===1},se=!1,U=null;function W(){if(!_)return;let e=v(_,m),t=e.carrier.carrierBandwidth,n=t<50?2:4;(e.pusch.frequencyHoppingOffsetLists??[]).length!==n&&x(m,_,`fhol`,H(t)),x(m,_,`fhf`,!0),e=v(_,m);let r=e.pusch.frequencyHoppingOffsetLists,i=e.alloc.frequencyHoppingOffsetIndex??0;(i<0||i>=r.length)&&(i=0,x(m,_,`fhi`,0));let a=Math.ceil(Math.log2(t*(t+1)/2))-(n===2?1:2),o=(e,n)=>n-1<=Math.floor(t/2)?t*(n-1)+e:t*(t-n+1)+(t-1-e),s=(e,n)=>e+n<=t&&(e+r[i])%t+n<=t&&o(e,n)<2**a&&(!m.tp||oe(n)),c=e.alloc.RB_start,l=e.alloc.L_RBs;if(!s(c,l)){for(let e of[c,0])for(let t=l;t>=1;t--)if(s(e,t)){x(m,_,`rb0`,e),x(m,_,`nrb`,t),U={rb0:e,nrb:t};for(let e of[`rb0`,`nrb`,`fhol`,`fhf`,`fhi`])delete T[e];return}}}function ce(e,t){if(_){if(x(m,_,e,t),delete T[e],e===`layers`||e===`nports`||e===`tx`){let e=v(_,m).alloc.nrofLayers??1;x(m,_,`tpmi`,0),x(m,_,`aport`,m.tp?0:{1:2,2:1}[e]??0),x(m,_,`assoc`,0);for(let e of[`tpmi`,`aport`,`assoc`])delete T[e]}if(e===`fh`){if(t===null){for(let e of[`fhol`,`fhf`,`fhi`])delete m.ov[e],delete T[e];let e=v(_,m);U&&e.alloc.RB_start===U.rb0&&e.alloc.L_RBs===U.nrb&&(delete m.ov.rb0,delete m.ov.nrb),U=null}else W()}B()}}function G(e){Object.assign(m,e);for(let t of[`grid`,`fft`,`rb0`,`nrb`,...`tp`in e?[`aport`,`layers`,`tpmi`,`assoc`]:[]])delete m.ov[t],delete T[t];m.ov.fh&&(delete m.ov.fhol,delete m.ov.fhi,se=!0),B(0)}let le=e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||t.type!==`text`||!t.dataset.k)return;let n=t.dataset.k,r=y(p[n].type,t.value);`err`in r?(T[n]=r.err,P()):ce(n,r.v)},ue=e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let r=t.dataset.k;if(r===`bw`)G({bw:+t.value});else if(r===`wsym`)M.sym=+t.value,b&&qe(n,b,M,L);else if(r&&p[r]){let e=y(p[r].type,t.value);`v`in e&&ce(r,e.v)}},de=e=>{let t=e.target,r=t.closest(`.seg [role=radio]`);if(r&&!r.disabled){let e=r.parentElement.dataset.k;if(e===`gport`)M.port=+r.dataset.v,R(!0);else if(e===`gmode`)M.mode=r.dataset.v,r.parentElement.querySelectorAll(`[role=radio]`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),R(!1);else if(e===`scs`)G({scs:+r.dataset.v});else{let t=y(p[e].type,r.dataset.v);`v`in t&&ce(e,t.v)}return}if(t.closest(`.switch`)){G({tp:!m.tp});return}let a=t.closest(`[data-reset]`);if(a){let e=a.dataset.reset;delete m.ov[e],delete T[e];let t=i.querySelector(`[data-k=${e}]`);t&&t===document.activeElement&&t.blur(),B(0);return}if(t.closest(`[data-dl]`)&&b){fe(b.r);return}if(t.closest(`[data-act=copy]`)){navigator.clipboard?.writeText(location.href);let e=t.closest(`[data-act=copy]`);e.textContent=`コピーしました`,setTimeout(()=>{e.textContent=`URL をコピー`},1500);return}let o=t.closest(`[data-go]`);if(o){e.preventDefault();let t=o.dataset.go===`in`?`u1`:o.dataset.go;n.querySelector(`#${t}`)?.scrollIntoView({behavior:`smooth`,block:`start`})}};function fe(e){let t=e=>Array.from(e).join(``),n=new Blob([`a=${t(e.ulsch.a)}\nb=${t(e.b)}\nc=${t(e.c)}\nbTilde=${t(e.bTilde)}\n`],{type:`text/plain`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`pusch-bits.txt`,r.click(),URL.revokeObjectURL(r.href)}s.addEventListener(`input`,le),s.addEventListener(`change`,ue),n.addEventListener(`click`,de);let pe=0,me=()=>{cancelAnimationFrame(pe),pe=requestAnimationFrame(()=>{b&&(Ge(n,b,M),qe(n,b,M,L))})};return window.addEventListener(`resize`,me),(async()=>{h=await l(),k||(i.innerHTML=ee(h),m=w(location.hash),_=await te(),k||(P(),await V()))})(),()=>{k=!0,clearTimeout(A),cancelAnimationFrame(pe),s.removeEventListener(`input`,le),s.removeEventListener(`change`,ue),n.removeEventListener(`click`,de),window.removeEventListener(`resize`,me),F?.disconnect()}}var $e=document.getElementById(`app`),et=()=>{};function tt(){et(),et=()=>{},location.hash.startsWith(`#/pusch/sim`)?et=Qe($e):location.replace(`#/pusch/sim`)}window.addEventListener(`hashchange`,tt),tt();