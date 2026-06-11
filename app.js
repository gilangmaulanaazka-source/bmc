const BMC=(()=>{const KEY="bmc_builder_v1",STEP="bmc_current_step";const blocks=[
["customer_segments","Customer Segments","Customer side","Siapa pelanggan atau pengguna utama yang ingin dilayani?",["Siapa segmen pelanggan paling penting?","Apa karakteristik, kebutuhan, dan masalah mereka?","Siapa early adopter yang paling mungkin mencoba solusi?"]],
["value_propositions","Value Propositions","Value core","Nilai, manfaat, atau solusi apa yang ditawarkan kepada pelanggan?",["Masalah pelanggan apa yang diselesaikan?","Manfaat utama apa yang diberikan?","Apa pembeda dibanding alternatif lain?"]],
["channels","Channels","Market access","Melalui saluran apa nilai disampaikan kepada pelanggan?",["Bagaimana pelanggan mengetahui produk/jasa?","Channel apa yang dipakai untuk promosi, distribusi, dan layanan?","Channel mana yang paling efektif?"]],
["customer_relationships","Customer Relationships","Relationship","Jenis hubungan apa yang dibangun dan dipertahankan dengan pelanggan?",["Apakah relasi personal, otomatis, komunitas, atau self-service?","Bagaimana cara mempertahankan pelanggan?","Bagaimana feedback dikumpulkan?"]],
["revenue_streams","Revenue Streams","Financial result","Dari mana bisnis memperoleh pendapatan atau nilai finansial?",["Apa sumber pendapatan utama?","Apa yang bersedia dibayar pelanggan?","Bagaimana pricing ditentukan?"]],
["key_resources","Key Resources","Operational asset","Aset utama apa yang dibutuhkan untuk menjalankan model bisnis?",["Aset fisik, digital, finansial, atau manusia apa yang dibutuhkan?","Teknologi apa yang diperlukan?","Kompetensi utama apa yang harus dimiliki?"]],
["key_activities","Key Activities","Operational action","Aktivitas utama apa yang harus dilakukan agar value proposition tersampaikan?",["Aktivitas apa yang wajib dilakukan?","Apa aktivitas produksi, pemasaran, distribusi, dan layanan utama?","Aktivitas apa yang paling menentukan kualitas?"]],
["key_partnerships","Key Partnerships","External support","Siapa mitra utama yang membantu model bisnis berjalan lebih efektif?",["Siapa partner strategis, supplier, komunitas, atau channel partner?","Resource apa yang dibantu partner?","Partner mana yang paling kritis?"]],
["cost_structure","Cost Structure","Cost logic","Biaya apa saja yang muncul untuk menjalankan model bisnis?",["Biaya tetap dan variabel apa yang paling besar?","Aktivitas atau resource mana yang paling mahal?","Bagaimana biaya dibandingkan dengan potensi revenue?"]]
].map(([id,title,role,desc,prompts])=>({id,title,role,desc,prompts}));function blank(){let o={};blocks.forEach(b=>o[b.id]={notes:"",assumption:"",evidence:"",status:"Ide",risk:"Sedang"});return o}function data(){try{return {...blank(),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return blank()}}function save(d){localStorage.setItem(KEY,JSON.stringify(d))}function lines(t){return String(t||"").split(/\n+/).map(x=>x.trim()).filter(Boolean)}function esc(s){return String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}function step(){return +localStorage.getItem(STEP)||0}function setStep(i){localStorage.setItem(STEP,Math.max(0,Math.min(blocks.length-1,i)))}function comp(){let d=data(),sum=0;blocks.forEach(b=>{let x=d[b.id],s=0;if(lines(x.notes).length)s+=45;if(x.assumption)s+=20;if(x.evidence)s+=20;if(["Tervalidasi","Final"].includes(x.status))s+=15;else if(["Perlu Validasi","Sedang Diuji"].includes(x.status))s+=8;sum+=Math.min(s,100)});return Math.round(sum/blocks.length)}function toast(msg){let e=document.getElementById("toast");if(!e)return alert(msg);e.textContent=msg;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2200)}function refreshScores(){["scoreHero","scoreEditor"].forEach(id=>{let e=document.getElementById(id);if(e)e.textContent=comp()+"%"})}
function order(){let e=document.getElementById("orderGrid");if(e)e.innerHTML=blocks.map((b,i)=>`<article class="order-card"><b>${String(i+1).padStart(2,"0")}</b><h3>${b.title}</h3><p>${b.desc}</p></article>`).join("")}
function side(){let e=document.getElementById("sideSteps");if(!e)return;e.innerHTML=blocks.map((b,i)=>`<button class="side-step" data-i="${i}">${i+1}. ${b.title}<small>${b.role}</small></button>`).join("");e.querySelectorAll("button").forEach(btn=>btn.onclick=()=>{saveForm();load(+btn.dataset.i)})}
function load(i){setStep(i);let b=blocks[step()],d=data()[b.id];document.getElementById("stepNo").textContent=`Step ${step()+1} dari 9`;document.getElementById("blockTitle").textContent=b.title;document.getElementById("blockDesc").textContent=b.desc;document.getElementById("prompts").innerHTML=b.prompts.map(p=>`<li>${p}</li>`).join("");["notes","assumption","evidence","status","risk"].forEach(id=>document.getElementById(id).value=d[id]||"");document.querySelectorAll(".side-step").forEach(x=>x.classList.toggle("active",+x.dataset.i===step()))}
function saveForm(){let b=blocks[step()],d=data();["notes","assumption","evidence","status","risk"].forEach(id=>d[b.id][id]=document.getElementById(id)?.value||"");save(d);renderCanvas();renderInsights();refreshScores()}
function renderCanvas(){let e=document.getElementById("canvasGrid");if(!e)return;let d=data();e.innerHTML=blocks.map(b=>{let x=d[b.id],ns=lines(x.notes);return `<article class="bmc-block" id="${b.id}"><h3>${b.title}</h3><div class="block-sub">${b.role}</div><div class="sticky-list">${ns.length?ns.map(n=>`<div class="sticky">${esc(n)}</div>`).join(""):`<div class="sticky empty">Belum diisi</div>`}</div><div class="block-footer"><span class="tag">${x.status}</span><span class="tag ${x.risk==="Tinggi"?"risk-high":x.risk==="Sedang"?"risk-mid":"risk-low"}">Risiko ${x.risk}</span></div></article>`}).join("")}
function renderInsights(){let e=document.getElementById("insightCards");if(!e)return;let d=data(),filled=blocks.filter(b=>lines(d[b.id].notes).length).length,val=blocks.filter(b=>["Tervalidasi","Final"].includes(d[b.id].status)).length,hi=blocks.filter(b=>d[b.id].risk==="Tinggi").length,ass=blocks.filter(b=>d[b.id].assumption).length;e.innerHTML=`<article class="insight-card"><h3>Kelengkapan</h3><strong>${comp()}%</strong><p>${filled} dari 9 blok memiliki poin utama.</p></article><article class="insight-card"><h3>Status Validasi</h3><strong>${val}/9</strong><p>Blok sudah tervalidasi atau final.</p></article><article class="insight-card"><h3>Risiko Tinggi</h3><strong>${hi}</strong><p>Blok perlu perhatian khusus.</p></article><article class="insight-card"><h3>Asumsi Utama</h3><strong>${ass}</strong><p>Blok memiliki asumsi yang perlu diuji.</p></article>`;let v=document.getElementById("validationList");v.innerHTML=blocks.map(b=>({b,d:d[b.id]})).filter(x=>!lines(x.d.notes).length||x.d.risk==="Tinggi"||!x.d.evidence).slice(0,9).map(x=>`<div class="validation-item"><strong>${x.b.title}</strong><p>${advice(x.b,x.d)}</p></div>`).join("")||`<div class="validation-item"><strong>Validasi cukup baik</strong><p>Semua blok utama sudah memiliki data dasar.</p></div>`;let s=document.getElementById("summaryText");if(s)s.value=synthNarrative()}
function advice(b,d){if(!lines(d.notes).length)return`Blok belum diisi. Mulai dari pertanyaan: ${b.prompts[0]}`;if(d.risk==="Tinggi")return"Risiko tinggi. Prioritaskan wawancara pelanggan, eksperimen, atau pencarian data pendukung.";if(!d.evidence)return"Belum ada bukti validasi. Tambahkan hasil riset, wawancara, observasi, atau data pasar.";return"Blok sudah memiliki dasar dan bisa dipertajam dengan validasi tambahan."}
function markdown(){let d=data(),md=`# Business Model Canvas Summary\n\nKelengkapan BMC: ${comp()}%\n\n`;blocks.forEach((b,i)=>{let x=d[b.id],ns=lines(x.notes);md+=`## ${i+1}. ${b.title}\n\n**Peran:** ${b.role}\n\n**Poin utama:**\n${ns.length?ns.map(n=>`- ${n}`).join("\n"):"- Belum diisi"}\n\n**Asumsi:** ${x.assumption||"-"}\n\n**Bukti/Validasi:** ${x.evidence||"-"}\n\n**Status:** ${x.status} | **Risiko:** ${x.risk}\n\n`});return md}
function joinList(arr){arr=arr.filter(Boolean);if(!arr.length)return"";if(arr.length===1)return arr[0];return arr.slice(0,-1).join(", ")+" dan "+arr[arr.length-1]}
function synthNarrative(){let d=data();let cs=lines(d.customer_segments.notes),vp=lines(d.value_propositions.notes),ch=lines(d.channels.notes),cr=lines(d.customer_relationships.notes),rs=lines(d.revenue_streams.notes),kr=lines(d.key_resources.notes),ka=lines(d.key_activities.notes),kp=lines(d.key_partnerships.notes),cost=lines(d.cost_structure.notes);let parts=[];if(cs.length||vp.length){parts.push(`Model bisnis ini menargetkan ${joinList(cs)||"segmen pelanggan yang masih perlu dirumuskan lebih spesifik"} sebagai pelanggan utama. Nilai utama yang ditawarkan adalah ${joinList(vp)||"value proposition yang masih perlu diperjelas agar manfaat dan pembeda bisnis dapat dipahami oleh pelanggan"}.`)}
if(ch.length||cr.length){parts.push(`Untuk menyampaikan nilai kepada pelanggan, model bisnis ini menggunakan ${joinList(ch)||"channel yang masih perlu ditentukan"} sebagai saluran utama. Hubungan dengan pelanggan dibangun melalui ${joinList(cr)||"mekanisme hubungan pelanggan yang masih perlu dirancang"}, sehingga proses akuisisi, pelayanan, dan retensi dapat berjalan lebih terarah.`)}
if(rs.length){parts.push(`Dari sisi pendapatan, model bisnis ini berpotensi memperoleh revenue melalui ${joinList(rs)}. Bagian ini perlu terus divalidasi agar harga, mekanisme pembayaran, dan kesediaan pelanggan untuk membayar dapat dibuktikan.`)}
if(kr.length||ka.length||kp.length){parts.push(`Agar model bisnis dapat dijalankan, sumber daya utama yang dibutuhkan mencakup ${joinList(kr)||"resource yang masih perlu dipetakan"}. Aktivitas kunci yang perlu dilakukan adalah ${joinList(ka)||"aktivitas operasional yang masih perlu dijabarkan"}, dengan dukungan partner seperti ${joinList(kp)||"mitra strategis yang masih perlu diidentifikasi"}.`)}
if(cost.length){parts.push(`Struktur biaya utama dalam model ini meliputi ${joinList(cost)}. Komponen biaya tersebut perlu dibandingkan dengan potensi revenue agar kelayakan ekonomi model bisnis dapat dinilai secara lebih realistis.`)}
let high=blocks.filter(b=>d[b.id].risk==="Tinggi").map(b=>b.title);let unfilled=blocks.filter(b=>!lines(d[b.id].notes).length).map(b=>b.title);let validated=blocks.filter(b=>["Tervalidasi","Final"].includes(d[b.id].status)).map(b=>b.title);
if(validated.length||high.length||unfilled.length){parts.push(`Secara keseluruhan, kelengkapan BMC saat ini adalah ${comp()}%. Blok yang sudah relatif kuat adalah ${joinList(validated)||"belum ada blok yang sepenuhnya tervalidasi"}. Area yang perlu diprioritaskan untuk validasi adalah ${joinList(high)||joinList(unfilled)||"seluruh asumsi utama yang belum memiliki bukti pendukung"}.`)}
if(!parts.length){return "Ringkasan naratif akan otomatis muncul setelah mahasiswa mengisi blok Business Model Canvas. Mulailah dari Customer Segments dan Value Propositions agar arah model bisnis lebih jelas."}
return parts.join("\n\n")}
function csv(){let d=data(),rows=[["block_id","block_title","notes","assumption","evidence","status","risk"]];blocks.forEach(b=>{let x=d[b.id];rows.push([b.id,b.title,x.notes,x.assumption,x.evidence,x.status,x.risk])});return rows.map(r=>r.map(c=>`"${String(c||"").replaceAll('"','""')}"`).join(",")).join("\n")}
function download(name,text,type){let blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}

function currentThemeColors(){
  const cs=getComputedStyle(document.body);
  const val=(name,fallback)=>cs.getPropertyValue(name).trim()||fallback;
  return {
    dark: val("--primary-900", "#064e3b"),
    mid: val("--primary-700", "#047857"),
    light: val("--theme-note", "#ecfdf5"),
    card: val("--theme-surface-soft", "#f4fffa"),
    line: val("--theme-line", "#d8eee4"),
    muted: val("--theme-muted", "#64766e")
  };
}

function draw(ctx,w,h){let d=data();ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);let theme=currentThemeColors();ctx.fillStyle=theme.dark;ctx.font="bold 46px Arial";ctx.fillText("Business Model Canvas",60,70);ctx.font="24px Arial";ctx.fillStyle=theme.muted;ctx.fillText(`Completion Score: ${comp()}%`,60,110);let m=60,g=14,t=145,cw=(w-m*2-g*4)/5,rh=310,bh=260,pos={key_partnerships:[m,t,cw,rh*2+g],key_activities:[m+(cw+g),t,cw,rh],key_resources:[m+(cw+g),t+rh+g,cw,rh],value_propositions:[m+(cw+g)*2,t,cw,rh*2+g],customer_relationships:[m+(cw+g)*3,t,cw,rh],channels:[m+(cw+g)*3,t+rh+g,cw,rh],customer_segments:[m+(cw+g)*4,t,cw,rh*2+g],cost_structure:[m,t+rh*2+g*2,cw*2+g,bh],revenue_streams:[m+(cw+g)*2,t+rh*2+g*2,cw*3+g*2,bh]};blocks.forEach(b=>{let p=pos[b.id],x=d[b.id],ns=lines(x.notes);blockDraw(ctx,...p,b.title,ns,x.status,x.risk,b.id==="value_propositions")})}
function blockDraw(ctx,x,y,w,h,title,ns,status,risk,hi){let theme=currentThemeColors();round(ctx,x,y,w,h,24,hi?theme.card:"#fff",theme.line);ctx.fillStyle=theme.dark;ctx.font="bold 23px Arial";wrap(ctx,title,x+20,y+38,w-40,26);ctx.font="16px Arial";let cy=y+82;(ns.length?ns:["Belum diisi"]).slice(0,7).forEach(n=>{if(cy+42>y+h-54)return;round(ctx,x+18,cy,w-36,42,12,theme.light,theme.line);ctx.fillStyle=theme.dark;wrap(ctx,n,x+32,cy+25,w-64,18);cy+=51});ctx.fillStyle=theme.muted;ctx.font="14px Arial";ctx.fillText(`${status} • Risiko ${risk}`,x+20,y+h-20)}
function round(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}
function wrap(ctx,text,x,y,max,lh){let words=String(text).split(" "),line="";for(let word of words){let test=line+word+" ";if(ctx.measureText(test).width>max&&line){ctx.fillText(line,x,y);line=word+" ";y+=lh}else line=test}ctx.fillText(line,x,y)}
function png(){let c=document.createElement("canvas");c.width=1800;c.height=1200;draw(c.getContext("2d"),c.width,c.height);let a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="business-model-canvas.png";a.click()}
function svg(){let c=document.createElement("canvas");c.width=1800;c.height=1200;draw(c.getContext("2d"),c.width,c.height);return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200"><image width="1800" height="1200" href="${c.toDataURL("image/png")}"/></svg>`}
function seed(){let d=blank();d.customer_segments.notes="Mahasiswa baru yang ingin belajar bisnis digital\nUMKM lokal yang membutuhkan strategi pemasaran\nKomunitas wirausaha kampus";d.customer_segments.assumption="Segmen pengguna membutuhkan alat sederhana untuk memetakan model bisnis.";d.customer_segments.evidence="Wawancara awal menunjukkan ide bisnis sering belum terdokumentasi.";d.customer_segments.status="Sedang Diuji";d.value_propositions.notes="BMC interaktif yang mudah diisi\nVisual canvas siap presentasi\nExport PDF, PNG, SVG, CSV, JSON, Markdown\nInsight validasi dan risiko";d.value_propositions.status="Tervalidasi";d.value_propositions.risk="Rendah";d.channels.notes="Website statis\nGitHub Pages/Netlify\nWorkshop kewirausahaan\nMedia sosial edukasi";d.customer_relationships.notes="Self-service builder\nTemplate contoh\nPertanyaan panduan per blok";d.revenue_streams.notes="Jasa workshop BMC\nTemplate premium\nPendampingan validasi bisnis";d.revenue_streams.risk="Tinggi";d.key_resources.notes="Website builder\nTemplate BMC\nFramework validasi\nTim fasilitator";d.key_activities.notes="Pengembangan fitur\nPenyusunan template\nWorkshop/fasilitasi";d.key_partnerships.notes="Dosen kewirausahaan\nKomunitas UMKM\nInkubator bisnis kampus";d.cost_structure.notes="Hosting/domain\nPengembangan fitur\nDesain template\nPromosi dan workshop";save(d)}

function applyTheme(name){
  const theme=name||"emerald";
  document.body.classList.remove("theme-emerald","theme-blue","theme-purple","theme-gold","theme-dark");
  document.body.classList.add("theme-"+theme);
  document.querySelectorAll(".theme-dot").forEach(b=>b.classList.toggle("active",b.dataset.theme===theme));
  localStorage.setItem("bmc_theme",theme);
}
function initTheme(){let t=localStorage.getItem("bmc_theme")||"emerald";applyTheme(t);document.querySelectorAll(".theme-dot").forEach(b=>b.onclick=()=>applyTheme(b.dataset.theme))}


/* v5: adaptive-height sticky note export for PNG/SVG */
function measureWrapLines(ctx,text,maxWidth){
  const words=String(text||"").split(/\s+/).filter(Boolean);
  const lines=[];
  let line="";
  for(const word of words){
    const test=line?line+" "+word:word;
    if(ctx.measureText(test).width>maxWidth && line){
      lines.push(line);
      line=word;
    }else{
      line=test;
    }
  }
  if(line)lines.push(line);
  return lines.length?lines:[""];
}
function drawWrappedLines(ctx,lines,x,y,lineHeight,maxLines){
  const usable=maxLines?lines.slice(0,maxLines):lines;
  usable.forEach((line,i)=>ctx.fillText(line,x,y+i*lineHeight));
  return usable.length*lineHeight;
}
function blockDraw(ctx,x,y,w,h,title,ns,status,risk,hi){
  let theme=currentThemeColors();
  round(ctx,x,y,w,h,24,hi?theme.card:"#fff",theme.line);
  ctx.fillStyle=theme.dark;
  ctx.font="bold 23px Arial";
  wrap(ctx,title,x+20,y+38,w-40,26);
  ctx.font="16px Arial";
  let cy=y+82;
  const items=(ns.length?ns:["Belum diisi"]).slice(0,10);
  for(const n of items){
    const lines=measureWrapLines(ctx,n,w-64);
    const maxLines=3;
    const shown=lines.slice(0,maxLines);
    const noteH=Math.max(42, shown.length*19+22);
    if(cy+noteH>y+h-54) break;
    round(ctx,x+18,cy,w-36,noteH,12,theme.light,theme.line);
    ctx.fillStyle=theme.dark;
    ctx.font="16px Arial";
    drawWrappedLines(ctx,shown,x+32,cy+24,19,maxLines);
    cy+=noteH+9;
  }
  ctx.fillStyle=theme.muted;
  ctx.font="14px Arial";
  ctx.fillText(`${status} • Risiko ${risk}`,x+20,y+h-20);
}

function init(){initTheme();order();side();load(step());renderCanvas();renderInsights();refreshScores();document.getElementById("bmcForm").onsubmit=e=>{e.preventDefault();saveForm();toast("Blok berhasil disimpan.")};document.getElementById("prevBtn").onclick=()=>{saveForm();load(step()-1)};document.getElementById("nextBtn").onclick=()=>{saveForm();load(step()+1)};["pngBtn","exportPng"].forEach(id=>document.getElementById(id).onclick=png);["svgBtn","exportSvg"].forEach(id=>document.getElementById(id).onclick=()=>download("business-model-canvas.svg",svg(),"image/svg+xml"));document.getElementById("exportCsv").onclick=()=>download("business-model-canvas.csv",csv(),"text/csv");document.getElementById("exportJson").onclick=()=>download("business-model-canvas.json",JSON.stringify(data(),null,2),"application/json");document.getElementById("exportMd").onclick=()=>download("business-model-canvas-summary.md",markdown(),"text/markdown");document.getElementById("copyBtn").onclick=()=>{let s=document.getElementById("summaryText");s.select();document.execCommand("copy");toast("Ringkasan disalin.")};document.getElementById("seedBtn").onclick=()=>{seed();load(0);renderCanvas();renderInsights();refreshScores();toast("Contoh BMC berhasil dimasukkan.")};document.getElementById("resetBtn").onclick=()=>{if(confirm("Reset semua data BMC?")){save(blank());load(0);renderCanvas();renderInsights();refreshScores();toast("Data direset.")}};document.getElementById("importJson").onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{save({...blank(),...JSON.parse(r.result)});load(0);renderCanvas();renderInsights();refreshScores();toast("JSON berhasil diimport.")}catch(err){toast("JSON tidak valid.")}};r.readAsText(f)}}
return{init}})();document.addEventListener("DOMContentLoaded",BMC.init);
