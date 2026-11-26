
const WT = (() => {
  const KEYS = {jobs:"wt_jobs", staff:"wt_staff", categories:"wt_categories", activities:"wt_activities", settings:"wt_settings"};
  const defaults = {
    categories:[
      {id:"CAT-01",name:"Administrasi",description:"Pekerjaan administrasi umum"},
      {id:"CAT-02",name:"Operasional",description:"Kegiatan operasional"},
      {id:"CAT-03",name:"Keuangan",description:"Pencatatan dan administrasi keuangan"},
      {id:"CAT-04",name:"Inventaris",description:"Pendataan aset dan barang"},
      {id:"CAT-05",name:"Pelaporan",description:"Penyusunan laporan"},
      {id:"CAT-06",name:"Dokumentasi",description:"Dokumentasi dan pengarsipan"}
    ],
    staff:[
      {id:"ST-001",name:"Andi Saputra",role:"Staf Administrasi",department:"Administrasi",contact:"andi@example.com",status:"Aktif"},
      {id:"ST-002",name:"Siti Rahma",role:"Admin Operasional",department:"Operasional",contact:"siti@example.com",status:"Aktif"},
      {id:"ST-003",name:"Budi Santoso",role:"Petugas Data",department:"Data",contact:"budi@example.com",status:"Aktif"}
    ],
    jobs:[
      {id:"WK-0001",name:"Rekapitulasi laporan bulanan",category:"Pelaporan",assignee:"Andi Saputra",start:dateOffset(-8),deadline:dateOffset(2),priority:"Tinggi",progress:70,status:"Dalam Proses",description:"Mengumpulkan dan merekap laporan kegiatan bulanan.",createdAt:new Date().toISOString()},
      {id:"WK-0002",name:"Pembaruan data inventaris",category:"Inventaris",assignee:"Siti Rahma",start:dateOffset(-4),deadline:dateOffset(4),priority:"Sedang",progress:35,status:"Dalam Proses",description:"Memeriksa dan memperbarui data inventaris kantor.",createdAt:new Date().toISOString()},
      {id:"WK-0003",name:"Pengarsipan dokumen kontrak",category:"Dokumentasi",assignee:"Andi Saputra",start:dateOffset(-12),deadline:dateOffset(-2),priority:"Tinggi",progress:45,status:"Dalam Proses",description:"Mengelompokkan dokumen kontrak berdasarkan tahun.",createdAt:new Date().toISOString()},
      {id:"WK-0004",name:"Penyusunan daftar kebutuhan ATK",category:"Administrasi",assignee:"Budi Santoso",start:dateOffset(-2),deadline:dateOffset(1),priority:"Rendah",progress:0,status:"Belum Mulai",description:"Menyusun daftar kebutuhan alat tulis kantor.",createdAt:new Date().toISOString()},
      {id:"WK-0005",name:"Pemeriksaan dokumen pengadaan",category:"Operasional",assignee:"Siti Rahma",start:dateOffset(-15),deadline:dateOffset(-5),priority:"Mendesak",progress:100,status:"Selesai",description:"Pemeriksaan kelengkapan dokumen pengadaan.",createdAt:new Date().toISOString()},
      {id:"WK-0006",name:"Rekapitulasi kas operasional",category:"Keuangan",assignee:"Budi Santoso",start:dateOffset(-1),deadline:dateOffset(7),priority:"Sedang",progress:15,status:"Dalam Proses",description:"Merekap transaksi kas operasional.",createdAt:new Date().toISOString()}
    ],
    activities:[],
    settings:{orgName:"Contoh Instansi / Perusahaan",adminName:"Administrator",orgEmail:"",dateFormat:"id-ID"}
  };
  function dateOffset(n){const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
  function read(key){try{return JSON.parse(localStorage.getItem(KEYS[key]))}catch{return null}}
  function write(key,val){localStorage.setItem(KEYS[key],JSON.stringify(val))}
  function init(){
    Object.keys(KEYS).forEach(k=>{if(read(k)===null)write(k,defaults[k])});
    if(!read("activities").length) log("Inisialisasi aplikasi","Data contoh WORKTRACK dibuat untuk demonstrasi.");
  }
  function all(key){return read(key)||[]}
  function save(key,val){write(key,val)}
  function log(action,detail){const list=all("activities");list.unshift({id:"ACT-"+Date.now(),at:new Date().toISOString(),action,detail});save("activities",list.slice(0,500))}
  function uid(prefix){return prefix+"-"+Date.now().toString().slice(-8)+"-"+Math.floor(Math.random()*90+10)}
  function fmtDate(s){if(!s)return "-";const d=new Date(s+"T00:00:00");return Number.isNaN(d.getTime())?s:d.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"})}
  function today(){return new Date().toISOString().slice(0,10)}
  function isLate(job){return job.status!=="Selesai"&&job.deadline&&job.deadline<today()}
  function daysLeft(s){if(!s)return null;return Math.ceil((new Date(s+"T00:00:00")-new Date(today()+"T00:00:00"))/86400000)}
  function statusClass(s){return s==="Selesai"?"badge-done":s==="Dalam Proses"?"badge-progress":s==="Ditunda"?"badge-paused":"badge-pending"}
  function priorityClass(s){return s==="Mendesak"?"badge-urgent":s==="Tinggi"?"badge-high":s==="Sedang"?"badge-medium":"badge-low"}
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
  function cell(tr,text,cls){const td=el("td",cls,text);tr.appendChild(td);return td}
  function emptyRow(tbody,cols,msg){const tr=el("tr");const td=el("td","empty-state",msg);td.colSpan=cols;tr.appendChild(td);tbody.appendChild(tr)}
  function badge(text,cls){return el("span","badge "+cls,text)}
  function progress(value){const wrap=el("div","progress-cell");const track=el("div","progress-track");const fill=el("div","progress-fill");fill.style.width=Math.max(0,Math.min(100,Number(value)||0))+"%";track.appendChild(fill);wrap.append(track,el("span","",`${Number(value)||0}%`));return wrap}
  function download(name,content,type="text/csv;charset=utf-8;"){const blob=new Blob(["\ufeff"+content],{type});const url=URL.createObjectURL(blob);const a=el("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)}
  function csv(rows){return rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n")}
  function exportCSV(name,headers,rows){download(name,csv([headers,...rows]))}
  function populateSelect(select,items,firstLabel){if(!select)return;select.replaceChildren();if(firstLabel!==null){const opt=el("option","",firstLabel);opt.value="";select.appendChild(opt)}items.forEach(x=>{const o=el("option","",typeof x==="string"?x:x.name);o.value=typeof x==="string"?x:x.name;select.appendChild(o)})}
  function toast(msg,error=false){const region=document.getElementById("toastRegion");if(!region)return;const t=el("div","toast"+(error?" error":""),msg);region.appendChild(t);setTimeout(()=>t.remove(),3200)}
  function setup(){init();const label=document.getElementById("todayLabel");if(label)label.textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});const toggle=document.getElementById("menuToggle");if(toggle)toggle.addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"))}
  function jobs(){return all("jobs")}
  function staff(){return all("staff")}
  function categories(){return all("categories")}
  function settings(){return read("settings")||defaults.settings}
  function setSetting(s){save("settings",s);log("Pengaturan diperbarui","Identitas aplikasi diperbarui.")}
  function setJobs(v){save("jobs",v)}
  function setStaff(v){save("staff",v)}
  function setCategories(v){save("categories",v)}
  function addJob(j){const list=jobs();list.unshift(j);setJobs(list);log("Pekerjaan ditambahkan",j.name)}
  function updateJob(j){setJobs(jobs().map(x=>x.id===j.id?j:x));log("Pekerjaan diperbarui",j.name)}
  function deleteJob(id){const j=jobs().find(x=>x.id===id);setJobs(jobs().filter(x=>x.id!==id));if(j)log("Pekerjaan dihapus",j.name)}
  function setStatusFromProgress(p,status){if(Number(p)>=100)return "Selesai";if(Number(p)===0&&status==="Selesai")return "Belum Mulai";return status}
  return {init,all,save,log,uid,fmtDate,today,isLate,daysLeft,statusClass,priorityClass,el,cell,emptyRow,badge,progress,download,csv,exportCSV,populateSelect,toast,setup,jobs,staff,categories,settings,setSetting,setJobs,setStaff,setCategories,addJob,updateJob,deleteJob,setStatusFromProgress};
})();
document.addEventListener("DOMContentLoaded",WT.setup);
