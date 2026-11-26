
document.addEventListener("DOMContentLoaded",()=>{
 const jobs=WT.jobs(), active=jobs.filter(j=>j.status!=="Selesai"), done=jobs.filter(j=>j.status==="Selesai"), late=jobs.filter(WT.isLate);
 document.getElementById("statTotal").textContent=jobs.length;
 document.getElementById("statDone").textContent=done.length;
 document.getElementById("statProgress").textContent=jobs.filter(j=>j.status==="Dalam Proses").length;
 document.getElementById("statLate").textContent=late.length;
 const summary=document.getElementById("statusSummary");
 ["Selesai","Dalam Proses","Belum Mulai","Ditunda"].forEach(s=>{
   const count=jobs.filter(j=>j.status===s).length, row=WT.el("div","summary-row");
   row.append(WT.el("span","",s));const bar=WT.el("div","summary-bar"),fill=WT.el("span");fill.style.width=(jobs.length?count/jobs.length*100:0)+"%";bar.append(fill);row.append(bar,WT.el("strong","",count));summary.append(row);
 });
 const urgent=document.getElementById("urgentList");
 const due=active.filter(j=>WT.isLate(j)||WT.daysLeft(j.deadline)<=3).sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,5);
 if(!due.length)urgent.append(WT.el("div","empty-state","Tidak ada pekerjaan yang perlu perhatian."));
 due.forEach(j=>{const item=WT.el("div","compact-item"),left=WT.el("div");left.append(WT.el("strong","",j.name),WT.el("small","",j.assignee||"Belum ada petugas"));item.append(left,WT.badge(WT.isLate(j)?"Terlambat":WT.fmtDate(j.deadline),WT.isLate(j)?"badge-late":"badge-high"));urgent.append(item)});
 const tbody=document.getElementById("recentJobs");
 jobs.slice(0,6).forEach(j=>{const tr=WT.el("tr");WT.cell(tr,j.id);WT.cell(tr,j.name);WT.cell(tr,j.assignee||"-");WT.cell(tr,WT.fmtDate(j.deadline));const p=WT.cell(tr,"");p.append(WT.progress(j.progress));const s=WT.cell(tr,"");s.append(WT.badge(j.status,WT.statusClass(j.status)));tbody.append(tr)});
 if(!jobs.length)WT.emptyRow(tbody,6,"Belum ada data pekerjaan.");
});
