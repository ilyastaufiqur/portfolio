
document.addEventListener("DOMContentLoaded",()=>{
 const $=id=>document.getElementById(id);
 function render(){const q=$("activitySearch").value.toLowerCase(),tb=$("activityTable");tb.replaceChildren();const list=WT.all("activities").filter(a=>(a.action+" "+a.detail).toLowerCase().includes(q));list.forEach(a=>{const tr=WT.el("tr");WT.cell(tr,new Date(a.at).toLocaleString("id-ID"));WT.cell(tr,a.action);WT.cell(tr,a.detail,"activity-detail");tb.append(tr)});if(!list.length)WT.emptyRow(tb,3,"Belum ada riwayat aktivitas.")}
 $("activitySearch").addEventListener("input",render);$("exportActivities").addEventListener("click",()=>WT.exportCSV("riwayat-aktivitas.csv",["Waktu","Aktivitas","Detail"],WT.all("activities").map(a=>[a.at,a.action,a.detail])));$("clearActivities").addEventListener("click",()=>{if(confirm("Hapus seluruh riwayat aktivitas?")){WT.save("activities",[]);WT.log("Riwayat dibersihkan","Riwayat aktivitas dihapus oleh administrator.");render()}});render();
});
