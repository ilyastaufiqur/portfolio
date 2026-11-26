(() => {
  "use strict";
  const KEY = "dt-inventaris-v1",
    THEME = "dt-inventaris-theme";
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c])
    );
  const today = () => new Date().toLocaleDateString("en-CA");
  const fmt = (d) =>
    d
      ? new Date(d + "T12:00:00").toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";
  const uid = () =>
    crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random();
  const fresh = () => ({ items: [], loans: [], history: [] });
  let db;
  try {
    db = JSON.parse(localStorage.getItem(KEY)) || fresh();
  } catch {
    db = fresh();
  }
  if (
    !Array.isArray(db.items) ||
    !Array.isArray(db.loans) ||
    !Array.isArray(db.history)
  )
    db = fresh();
  let page = "dashboard",
    chart = null,
    editId = null,
    formType = null;
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      notify(
        "Penyimpanan penuh atau tidak tersedia. Ekspor backup terlebih dahulu.",
        "danger"
      );
      return false;
    }
  };
  const notify = (message, type = "success") => {
    const id = "t" + Date.now();
    $("#toastHost").insertAdjacentHTML(
      "beforeend",
      `<div id="${id}" class="toast text-bg-${type} border-0" role="alert"><div class="d-flex"><div class="toast-body">${esc(
        message
      )}</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`
    );
    const t = new bootstrap.Toast($("#" + id), { delay: 3200 });
    t.show();
    $("#" + id).addEventListener("hidden.bs.toast", () =>
      $("#" + id)?.remove()
    );
  };
  const log = (action, description) =>
    db.history.unshift({
      id: uid(),
      date: new Date().toISOString(),
      action,
      description,
    });
  const activeLoans = (itemId) =>
    db.loans
      .filter((l) => l.itemId === itemId && l.status === "Dipinjam")
      .reduce((s, l) => s + l.qty, 0);
  const available = (i) => i.qty - activeLoans(i.id);
  const statusBadge = (s) =>
    `<span class="badge-soft ${
      s === "Dipinjam" || s === "Rusak Ringan"
        ? "badge-warn"
        : s === "Rusak Berat" || s === "Hilang"
        ? "badge-danger-soft"
        : ""
    }">${esc(s)}</span>`;
  const btn = (txt, fn, style = "success") =>
    `<button class="btn btn-${style} btn-sm" data-action="${fn}">${txt}</button>`;
  const empty = (s = "Belum ada data") =>
    `<div class="empty"><i class="bi bi-inbox"></i>${esc(s)}</div>`;
  const total = () => db.items.reduce((s, i) => s + i.qty, 0);
  const borrowed = () =>
    db.loans
      .filter((l) => l.status === "Dipinjam")
      .reduce((s, l) => s + l.qty, 0);
  const cards = () =>
    `<div class="row g-3 mb-4">${[
      ["bi-box-seam", "Jenis Peralatan", db.items.length],
      ["bi-collection", "Total Unit", total()],
      ["bi-check-circle", "Unit Tersedia", total() - borrowed()],
      ["bi-arrow-left-right", "Sedang Dipinjam", borrowed()],
    ]
      .map(
        ([ic, t, v]) =>
          `<div class="col-6 col-xl-3"><div class="stat"><i class="bi ${ic} stat-icon"></i><h3>${v}</h3><small>${t}</small></div></div>`
      )
      .join("")}</div>`;
  const itemName = (id) =>
    db.items.find((i) => i.id === id)?.name || "(Barang dihapus)";
  const itemTable = (arr, actions = true) =>
    arr.length
      ? `<div class="table-responsive"><table class="table table-hover"><thead><tr><th>KODE</th><th>PERALATAN</th><th>KATEGORI</th><th>STOK</th><th>TERSEDIA</th><th>KONDISI</th>${
          actions ? "<th>AKSI</th>" : ""
        }</tr></thead><tbody>${arr
          .map(
            (i) =>
              `<tr><td><strong>${esc(i.code)}</strong></td><td>${esc(
                i.name
              )}<div class="mini muted">${esc(
                i.location || "-"
              )}</div></td><td>${esc(i.category)}</td><td>${
                i.qty
              }</td><td>${available(i)}</td><td>${statusBadge(
                i.condition
              )}</td>${
                actions
                  ? `<td><div class="d-flex gap-1"><button class="btn btn-outline-success btn-sm btn-icon" data-action="edit-item" data-id="${i.id}" title="Edit"><i class="bi bi-pencil"></i></button><button class="btn btn-outline-danger btn-sm btn-icon" data-action="delete-item" data-id="${i.id}" title="Hapus"><i class="bi bi-trash"></i></button></div></td>`
                  : ""
              }</tr>`
          )
          .join("")}</tbody></table></div>`
      : empty("Belum ada peralatan. Tambahkan inventaris pertama.");
  const loanTable = (arr, actions = true) =>
    arr.length
      ? `<div class="table-responsive"><table class="table table-hover"><thead><tr><th>PEMINJAM</th><th>BARANG</th><th>JUMLAH</th><th>TGL PINJAM</th><th>BATAS KEMBALI</th><th>STATUS</th>${
          actions ? "<th>AKSI</th>" : ""
        }</tr></thead><tbody>${arr
          .map(
            (l) =>
              `<tr><td><strong>${esc(
                l.borrower
              )}</strong><div class="mini muted">${esc(
                l.note || ""
              )}</div></td><td>${esc(
                l.itemName || itemName(l.itemId)
              )}</td><td>${l.qty}</td><td>${fmt(l.date)}</td><td class="${
                l.status === "Dipinjam" && l.due < today() ? "loan-overdue" : ""
              }">${fmt(l.due)}</td><td>${statusBadge(l.status)}</td>${
                actions
                  ? `<td>${
                      l.status === "Dipinjam"
                        ? `<button class="btn btn-outline-success btn-sm" data-action="return-loan" data-id="${l.id}">Kembalikan</button>`
                        : '<span class="muted mini">' +
                          fmt(l.returnDate) +
                          "</span>"
                    }</td>`
                  : ""
              }</tr>`
          )
          .join("")}</tbody></table></div>`
      : empty("Belum ada transaksi peminjaman.");
  function render() {
    document
      .querySelectorAll("#nav [data-page]")
      .forEach((b) => b.classList.toggle("active", b.dataset.page === page));
    $("#pageTitle").textContent = {
      dashboard: "Dashboard",
      items: "Data Inventaris",
      loans: "Peminjaman & Pengembalian",
      history: "Riwayat Aktivitas",
      reports: "Laporan Inventaris",
      settings: "Pengaturan & Backup",
    }[page];
    if (chart) {
      chart.destroy();
      chart = null;
    }
    const c = $("#content");
    if (page === "dashboard") {
      const latest = [...db.loans].reverse().slice(0, 5);
      c.innerHTML = `<section class="hero"><div class="eyebrow text-white-50 mb-2">SELAMAT DATANG DI DT-INVENTARIS</div><h2>Peralatan Terdata,<br>Kegiatan Lebih Tertata.</h2><p>Kelola inventaris sepak bola Karang Taruna Dusun Timur dengan lebih mudah, tertib, dan transparan.</p></section>${cards()}<div class="row g-3"><div class="col-xl-5"><div class="panel h-100"><h3 class="section-title mb-3">Kondisi Peralatan</h3><div class="chart-wrap"><canvas id="conditionChart"></canvas></div></div></div><div class="col-xl-7"><div class="panel h-100"><div class="d-flex justify-content-between align-items-center mb-3"><h3 class="section-title">Peminjaman Terbaru</h3><button class="btn btn-outline-success btn-sm" data-action="goto-loans">Lihat semua</button></div>${loanTable(
        latest,
        false
      )}</div></div></div>`;
      if (db.items.length && window.Chart) {
        const counts = ["Baik", "Rusak Ringan", "Rusak Berat", "Hilang"].map(
          (x) =>
            db.items
              .filter((i) => i.condition === x)
              .reduce((s, i) => s + i.qty, 0)
        );
        chart = new Chart($("#conditionChart"), {
          type: "doughnut",
          data: {
            labels: ["Baik", "Rusak Ringan", "Rusak Berat", "Hilang"],
            datasets: [
              {
                data: counts,
                backgroundColor: ["#16a34a", "#f59e0b", "#ef4444", "#64748b"],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  color: getComputedStyle(document.body).getPropertyValue(
                    "--text"
                  ),
                },
              },
            },
          },
        });
      } else
        $("#conditionChart").parentElement.innerHTML = empty(
          "Tambahkan inventaris untuk melihat grafik."
        );
    } else if (page === "items") {
      c.innerHTML = `<p class="page-intro">Kelola seluruh peralatan sepak bola, jumlah stok, dan kondisinya.</p><div class="panel"><div class="d-flex justify-content-between flex-wrap gap-2 mb-3"><div class="toolbar"><input id="itemSearch" class="form-control" placeholder="Cari nama atau kode..."><select id="itemFilter" class="form-select"><option value="">Semua kategori</option>${[
        ...new Set(db.items.map((i) => i.category)),
      ]
        .map((x) => `<option>${esc(x)}</option>`)
        .join(
          ""
        )}</select></div><button class="btn btn-success" data-action="add-item"><i class="bi bi-plus-lg"></i> Tambah Peralatan</button></div><div id="itemResults">${itemTable(
        db.items
      )}</div></div>`;
      $("#itemSearch").addEventListener("input", filterItems);
      $("#itemFilter").addEventListener("change", filterItems);
    } else if (page === "loans") {
      c.innerHTML = `<p class="page-intro">Catat peminjaman, batas waktu, dan pengembalian peralatan.</p><div class="panel"><div class="d-flex justify-content-between gap-2 flex-wrap mb-3"><div class="toolbar"><input id="loanSearch" class="form-control" placeholder="Cari peminjam / barang..."><select id="loanFilter" class="form-select"><option value="">Semua status</option><option>Dipinjam</option><option>Dikembalikan</option></select></div><button class="btn btn-success" data-action="add-loan"><i class="bi bi-plus-lg"></i> Catat Peminjaman</button></div><div id="loanResults">${loanTable(
        db.loans
      )}</div></div>`;
      $("#loanSearch").addEventListener("input", filterLoans);
      $("#loanFilter").addEventListener("change", filterLoans);
    } else if (page === "history") {
      c.innerHTML = `<p class="page-intro">Jejak perubahan data yang tercatat di browser ini.</p><div class="panel">${
        db.history.length
          ? `<div class="table-responsive"><table class="table"><thead><tr><th>WAKTU</th><th>AKTIVITAS</th><th>KETERANGAN</th></tr></thead><tbody>${db.history
              .map(
                (h) =>
                  `<tr><td>${new Date(h.date).toLocaleString(
                    "id-ID"
                  )}</td><td>${esc(h.action)}</td><td>${esc(
                    h.description
                  )}</td></tr>`
              )
              .join("")}</tbody></table></div>`
          : empty("Belum ada riwayat aktivitas.")
      }</div>`;
    } else if (page === "reports") {
      const overdue = db.loans.filter(
        (l) => l.status === "Dipinjam" && l.due < today()
      );
      c.innerHTML = `<p class="page-intro">Ringkasan inventaris dan transaksi yang dapat dicetak sebagai PDF dari browser.</p><div class="d-flex gap-2 mb-3 no-print"><button class="btn btn-success" data-action="print"><i class="bi bi-printer"></i> Cetak / Simpan PDF</button><button class="btn btn-outline-success" data-action="export-csv"><i class="bi bi-filetype-csv"></i> Ekspor CSV</button></div><div class="panel"><div class="print-only mb-4"><h2>DT-INVENTARIS</h2><p>Karang Taruna Dusun Timur — Laporan ${fmt(
        today()
      )}</p></div><h3 class="section-title mb-3">Ringkasan Inventaris</h3><div class="row g-2 mb-4"><div class="col-md-4">Jenis Peralatan: <strong>${
        db.items.length
      }</strong></div><div class="col-md-4">Total Unit: <strong>${total()}</strong></div><div class="col-md-4">Unit Dipinjam: <strong>${borrowed()}</strong></div></div>${itemTable(
        db.items,
        false
      )}<h3 class="section-title mt-4 mb-3">Transaksi Peminjaman</h3>${loanTable(
        db.loans,
        false
      )}<h3 class="section-title mt-4 mb-3">Terlambat Dikembalikan (${
        overdue.length
      })</h3>${loanTable(overdue, false)}</div>`;
    } else if (page === "settings") {
      c.innerHTML = `<p class="page-intro">Atur tampilan serta lindungi data melalui backup berkala.</p><div class="row g-3"><div class="col-lg-6"><div class="panel h-100"><h3 class="section-title mb-3">Backup & Restore</h3><p class="muted">Unduh semua data inventaris, peminjaman, dan riwayat sebagai berkas JSON. Gunakan file ini untuk memulihkan data pada browser yang sama atau berbeda.</p><div class="d-flex flex-wrap gap-2"><button class="btn btn-success" data-action="backup"><i class="bi bi-download"></i> Unduh Backup JSON</button><label class="btn btn-outline-success mb-0"><i class="bi bi-upload"></i> Restore JSON<input id="restoreInput" type="file" accept=".json,application/json" hidden></label></div><div class="alert-info-custom mt-3 small">Penting: Restore akan mengganti seluruh data saat ini. Simpan backup sebelum melanjutkan.</div></div></div><div class="col-lg-6"><div class="panel h-100"><h3 class="section-title mb-3">Tampilan & Data</h3><p class="muted">Tema disimpan otomatis di browser. Semua data hanya tersedia pada perangkat dan profil browser ini.</p><button class="btn btn-outline-success mb-4" data-action="theme">Ganti Dark / Light Mode</button><hr><h6 class="text-danger">Zona Berbahaya</h6><p class="muted small">Hapus semua data inventaris, transaksi, dan riwayat secara permanen dari browser ini.</p><button class="btn btn-outline-danger" data-action="reset">Hapus Semua Data</button></div></div></div>`;
      $("#restoreInput").addEventListener("change", restore);
    }
  }
  function filterItems() {
    const q = $("#itemSearch").value.toLowerCase(),
      cat = $("#itemFilter").value;
    $("#itemResults").innerHTML = itemTable(
      db.items.filter(
        (i) =>
          (i.name + " " + i.code).toLowerCase().includes(q) &&
          (!cat || i.category === cat)
      )
    );
  }
  function filterLoans() {
    const q = $("#loanSearch").value.toLowerCase(),
      status = $("#loanFilter").value;
    $("#loanResults").innerHTML = loanTable(
      db.loans.filter(
        (l) =>
          (l.borrower + " " + (l.itemName || itemName(l.itemId)))
            .toLowerCase()
            .includes(q) &&
          (!status || l.status === status)
      )
    );
  }
  const field = (label, name, type = "text", value = "", extra = "") =>
    `<div class="col-md-6"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" class="form-control" value="${esc(
      value
    )}" ${extra}></div>`;
  const select = (label, name, options, value) =>
    `<div class="col-md-6"><label for="f-${name}">${label}</label><select id="f-${name}" name="${name}" class="form-select">${options
      .map((x) => `<option ${x === value ? "selected" : ""}>${esc(x)}</option>`)
      .join("")}</select></div>`;
  function modal(type, id) {
    formType = type;
    editId = id || null;
    const i = db.items.find((x) => x.id === id) || {};
    $("#modalTitle").textContent =
      type === "item"
        ? id
          ? "Edit Peralatan"
          : "Tambah Peralatan"
        : "Catat Peminjaman";
    if (type === "item") {
      $("#formFields").innerHTML = `<div class="row g-3">${field(
        "Kode Inventaris *",
        "code",
        "text",
        i.code || "",
        'required maxlength="30"'
      )}${field(
        "Nama Peralatan *",
        "name",
        "text",
        i.name || "",
        'required maxlength="100"'
      )}${select(
        "Kategori",
        "category",
        [
          "Bola",
          "Jersey",
          "Rompi",
          "Cone / Marker",
          "Perlengkapan Latihan",
          "Perlengkapan Medis",
          "Lainnya",
        ],
        i.category
      )}${field(
        "Jumlah Unit *",
        "qty",
        "number",
        i.qty ?? 1,
        'required min="0" max="999999"'
      )}${select(
        "Kondisi",
        "condition",
        ["Baik", "Rusak Ringan", "Rusak Berat", "Hilang"],
        i.condition
      )}${field(
        "Lokasi Penyimpanan",
        "location",
        "text",
        i.location || "",
        'maxlength="100"'
      )}<div class="col-12"><label for="f-note">Keterangan</label><textarea id="f-note" name="note" class="form-control" rows="2" maxlength="500">${esc(
        i.note || ""
      )}</textarea></div></div><div class="form-text mt-2">Jumlah unit tidak boleh lebih kecil dari unit yang sedang dipinjam.</div>`;
    } else {
      const opts = db.items.filter((i) => available(i) > 0);
      if (!opts.length) {
        notify(
          "Tambahkan peralatan dengan stok tersedia terlebih dahulu.",
          "warning"
        );
        return;
      }
      $("#formFields").innerHTML = `<div class="row g-3">${field(
        "Nama Peminjam *",
        "borrower",
        "text",
        "",
        'required maxlength="100"'
      )}<div class="col-md-6"><label for="f-itemId">Peralatan *</label><select id="f-itemId" name="itemId" class="form-select">${opts
        .map(
          (i) =>
            `<option value="${esc(i.id)}">${esc(i.name)} (${available(
              i
            )} tersedia)</option>`
        )
        .join("")}</select></div>${field(
        "Jumlah Dipinjam *",
        "qty",
        "number",
        1,
        'required min="1"'
      )}${field(
        "Tanggal Pinjam *",
        "date",
        "date",
        today(),
        "required"
      )}${field(
        "Batas Pengembalian *",
        "due",
        "date",
        today(),
        "required"
      )}<div class="col-12"><label for="f-note">Keperluan / Catatan</label><textarea id="f-note" name="note" class="form-control" rows="2" maxlength="500"></textarea></div></div>`;
    }
    bootstrap.Modal.getOrCreateInstance($("#formModal")).show();
  }
  $("#dataForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    if (formType === "item") {
      const qty = Number(f.qty);
      if (!Number.isInteger(qty) || qty < 0)
        return notify("Jumlah unit tidak valid.", "danger");
      if (
        db.items.some(
          (i) =>
            i.code.toLowerCase() === f.code.trim().toLowerCase() &&
            i.id !== editId
        )
      )
        return notify("Kode inventaris sudah digunakan.", "danger");
      if (editId && qty < activeLoans(editId))
        return notify(
          "Jumlah lebih kecil daripada unit yang sedang dipinjam.",
          "danger"
        );
      const item = {
        id: editId || uid(),
        code: f.code.trim(),
        name: f.name.trim(),
        category: f.category,
        qty,
        condition: f.condition,
        location: f.location.trim(),
        note: f.note.trim(),
      };
      if (!item.code || !item.name)
        return notify("Kode dan nama peralatan wajib diisi.", "danger");
      if (editId) db.items = db.items.map((x) => (x.id === editId ? item : x));
      else db.items.unshift(item);
      log(
        editId ? "Edit inventaris" : "Tambah inventaris",
        item.name + " (" + item.code + ")"
      );
    } else {
      const item = db.items.find((i) => i.id === f.itemId),
        qty = Number(f.qty);
      if (!item || !Number.isInteger(qty) || qty < 1 || qty > available(item))
        return notify("Jumlah melebihi stok tersedia.", "danger");
      if (!f.borrower.trim() || !f.date || !f.due || f.due < f.date)
        return notify("Periksa peminjam dan tanggal peminjaman.", "danger");
      db.loans.unshift({
        id: uid(),
        itemId: item.id,
        itemName: item.name,
        borrower: f.borrower.trim(),
        qty,
        date: f.date,
        due: f.due,
        note: f.note.trim(),
        status: "Dipinjam",
        returnDate: null,
      });
      log("Peminjaman", `${f.borrower.trim()} meminjam ${qty} ${item.name}`);
    }
    if (save()) {
      bootstrap.Modal.getInstance($("#formModal")).hide();
      render();
      notify("Data berhasil disimpan.");
    }
  });
  function download(data, name, type) {
    const a = document.createElement("a"),
      u = URL.createObjectURL(new Blob([data], { type }));
    a.href = u;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  function restore(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024)
      return notify("File backup maksimal 5 MB.", "danger");
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (
          !d ||
          !Array.isArray(d.items) ||
          !Array.isArray(d.loans) ||
          !Array.isArray(d.history)
        )
          throw Error("Struktur tidak valid");
        if (
          d.items.some(
            (i) =>
              typeof i.id !== "string" ||
              typeof i.name !== "string" ||
              typeof i.code !== "string" ||
              !Number.isInteger(i.qty) ||
              i.qty < 0
          ) ||
          d.loans.some(
            (l) =>
              typeof l.id !== "string" ||
              typeof l.itemId !== "string" ||
              !Number.isInteger(l.qty) ||
              l.qty < 1 ||
              !["Dipinjam", "Dikembalikan"].includes(l.status)
          )
        )
          throw Error("Isi tidak valid");
        if (!confirm("Restore akan mengganti SEMUA data saat ini. Lanjutkan?"))
          return;
        const old = db;
        db = { items: d.items, loans: d.loans, history: d.history };
        if (!save()) {
          db = old;
          return;
        }
        render();
        notify("Data berhasil dipulihkan.");
      } catch (err) {
        notify("File JSON tidak valid: " + err.message, "danger");
      }
    };
    r.readAsText(file);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (!b) return;
    const a = b.dataset.action,
      id = b.dataset.id;
    if (a === "add-item") modal("item");
    if (a === "edit-item") modal("item", id);
    if (a === "add-loan") modal("loan");
    if (a === "delete-item") {
      const i = db.items.find((x) => x.id === id);
      if (!i) return;
      if (activeLoans(id) > 0)
        return notify(
          "Peralatan masih dipinjam dan tidak dapat dihapus.",
          "warning"
        );
      if (confirm("Hapus peralatan " + i.name + "?")) {
        db.items = db.items.filter((x) => x.id !== id);
        log("Hapus inventaris", i.name);
        save();
        render();
        notify("Peralatan dihapus.");
      }
    }
    if (a === "return-loan") {
      const l = db.loans.find((x) => x.id === id);
      if (
        l &&
        l.status === "Dipinjam" &&
        confirm(`Konfirmasi pengembalian ${l.qty} unit ${l.itemName}?`)
      ) {
        l.status = "Dikembalikan";
        l.returnDate = today();
        log(
          "Pengembalian",
          `${l.borrower} mengembalikan ${l.qty} ${l.itemName}`
        );
        save();
        render();
        notify("Pengembalian berhasil dicatat.");
      }
    }
    if (a === "goto-loans") {
      page = "loans";
      render();
    }
    if (a === "print") window.print();
    if (a === "theme") toggleTheme();
    if (a === "backup")
      download(
        JSON.stringify(
          { ...db, version: 1, exportedAt: new Date().toISOString() },
          null,
          2
        ),
        "DT-INVENTARIS-backup-" + today() + ".json",
        "application/json"
      );
    if (
      a === "reset" &&
      confirm(
        "Yakin ingin menghapus SELURUH data? Tindakan ini tidak dapat dibatalkan."
      ) &&
      confirm(
        "Konfirmasi terakhir: hapus semua data inventaris dan peminjaman?"
      )
    ) {
      db = fresh();
      save();
      render();
      notify("Seluruh data telah dihapus.");
    }
    if (a === "export-csv") {
      const rows = [
        ["Kode", "Nama", "Kategori", "Total", "Tersedia", "Kondisi", "Lokasi"],
        ...db.items.map((i) => [
          i.code,
          i.name,
          i.category,
          i.qty,
          available(i),
          i.condition,
          i.location,
        ]),
      ];
      const csv =
        "\ufeff" +
        rows
          .map((row) =>
            row
              .map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"')
              .join(",")
          )
          .join("\r\n");
      download(
        csv,
        "DT-INVENTARIS-" + today() + ".csv",
        "text/csv;charset=utf-8"
      );
    }
  });
  document.querySelectorAll("#nav [data-page]").forEach((b) =>
    b.addEventListener("click", () => {
      page = b.dataset.page;
      $(".sidebar").classList.remove("open");
      render();
    })
  );
  $("#menuBtn").addEventListener("click", () =>
    $(".sidebar").classList.toggle("open")
  );
  function toggleTheme() {
    const v =
      document.body.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    document.body.setAttribute("data-bs-theme", v);
    localStorage.setItem(THEME, v);
    $("#themeBtn").innerHTML =
      v === "dark"
        ? '<i class="bi bi-sun"></i>'
        : '<i class="bi bi-moon-stars"></i>';
    render();
  }
  $("#themeBtn").addEventListener("click", toggleTheme);
  const theme = localStorage.getItem(THEME) || "dark";
  document.body.setAttribute("data-bs-theme", theme);
  $("#themeBtn").innerHTML =
    theme === "dark"
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon-stars"></i>';
  $("#year").textContent = new Date().getFullYear();
  render();
})();
