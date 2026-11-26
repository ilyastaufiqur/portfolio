
document.addEventListener("DOMContentLoaded",()=>{
 const $=id=>document.getElementById(id), form=$("jobForm");
 function selects(){WT.populateSelect($("jobCategory"),WT.categories(),"Pilih kategori");WT.populateSelect($("jobAssignee"),WT.staff().filter(x=>x.status==="Aktif"),"Belum ditentukan")}
 function reset(){form.reset();$("jobId").value="";$("jobProgress").value=0;$("jobSubmit").textContent="Simpan Pekerjaan"}
 function render(){
  const q=$("jobSearch").value.toLowerCase(),status=$("filterStatus").value,priority=$("filterPriority").value,tbody=$("jobsTable");tbody.replaceChildren();
  const data=WT.jobs().filter(j=>(j.name+" "+j.id).toLowerCase().includes(q)&&(!status||j.status===status)&&(!priority||j.priority===priority));
  data.forEach(j=>{const tr=WT.el("tr");WT.cell(tr,j.id);WT.cell(tr,j.name);WT.cell(tr,j.category);WT.cell(tr,j.assignee||"-");WT.cell(tr,WT.fmtDate(j.deadline));const p=WT.cell(tr,"");p.append(WT.badge(j.priority,WT.priorityClass(j.priority)));const prog=WT.cell(tr,"");prog.append(WT.progress(j.progress));const st=WT.cell(tr,"");st.append(WT.badge(j.status,WT.statusClass(j.status)));const action=WT.cell(tr,"");const group=WT.el("div","action-group");const edit=WT.el("button","action-btn","Edit");edit.type="button";edit.addEventListener("click",()=>{ $("jobId").value=j.id;$("jobName").value=j.name;$("jobCategory").value=j.category;$("jobAssignee").value=j.assignee;$("jobStart").value=j.start;$("jobDeadline").value=j.deadline;$("jobPriority").value=j.priority;$("jobStatus").value=j.status;$("jobProgress").value=j.progress;$("jobDescription").value=j.description||"";$("jobSubmit").textContent="Perbarui Pekerjaan";window.scrollTo({top:0,behavior:"smooth"})});const del=WT.el("button","action-btn","Hapus");del.type="button";del.addEventListener("click",()=>{if(confirm("Hapus pekerjaan "+j.name+"?")){WT.deleteJob(j.id);render();WT.toast("Pekerjaan dihapus.")}});group.append(edit,del);action.append(group);tbody.append(tr)});
 if(!data.length)WT.emptyRow(tbody,9,"Tidak ada pekerjaan yang sesuai.");
 $("jobCount").textContent=data.length+" data ditampilkan";
 }
 form.addEventListener("submit",e=>{e.preventDefault();const id=$("jobId").value,progress=Math.max(0,Math.min(100,Number($("jobProgress").value)||0));const status=WT.setStatusFromProgress(progress,$("jobStatus").value);const item={id:id||WT.uid("WK"),name:$("jobName").value.trim(),category:$("jobCategory").value,assignee:$("jobAssignee").value,start:$("jobStart").value,deadline:$("jobDeadline").value,priority:$("jobPriority").value,status,progress,description:$("jobDescription").value.trim(),createdAt:id?(WT.jobs().find(x=>x.id===id)||{}).createdAt:new Date().toISOString()};if(!item.name||!item.category||!item.start||!item.deadline){WT.toast("Lengkapi kolom wajib.",true);return}if(item.deadline<item.start){WT.toast("Deadline tidak boleh sebelum tanggal mulai.",true);return}id?WT.updateJob(item):WT.addJob(item);reset();render();WT.toast("Data pekerjaan berhasil disimpan.")});
 $("jobReset").addEventListener("click",reset);["jobSearch","filterStatus","filterPriority"].forEach(id=>$(id).addEventListener("input",render));
 $("exportJobs").addEventListener("click",()=>WT.exportCSV("data-pekerjaan.csv",["ID","Nama","Kategori","Petugas","Mulai","Deadline","Prioritas","Progres","Status","Deskripsi"],WT.jobs().map(j=>[j.id,j.name,j.category,j.assignee,j.start,j.deadline,j.priority,j.progress,j.status,j.description])));
 $("printJobs").addEventListener("click",()=>window.print());
 selects();render();
});
