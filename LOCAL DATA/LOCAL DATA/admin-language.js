/* Multilingual layer for WELDER JETTY PRODUCTION 3 Admin Dashboard.
   Uses the same localStorage key as the public homepage: websiteLanguage.
   This file only translates the interface; it does not read or modify project,
   service, or Job Plan records. */
(() => {
    "use strict";

    const STORAGE_KEY = "websiteLanguage";
    const dictionary = {
  "Dashboard": [
    "Dashboard",
    "Dasbor",
    "仪表盘"
  ],
  "Job Plan": [
    "Job Plan",
    "Rencana Kerja",
    "工作计划"
  ],
  "Projects On Progress": [
    "Projects On Progress",
    "Proyek Berjalan",
    "进行中的项目"
  ],
  "Projects Finished": [
    "Projects Finished",
    "Proyek Selesai",
    "已完成项目"
  ],
  "Back to Website": [
    "Back to Website",
    "Kembali ke Website",
    "返回网站"
  ],
  "Welcome to Engineering Local Data Panel": [
    "Welcome to Engineering Local Data Panel",
    "Selamat datang di Panel Data Lokal Engineering",
    "欢迎使用工程本地数据面板"
  ],
  "Total Projects": [
    "Total Projects",
    "Total Proyek",
    "项目总数"
  ],
  "Total Services": [
    "Total Services",
    "Total Layanan",
    "服务总数"
  ],
  "Add New Project": [
    "Add New Project",
    "Tambah Proyek Baru",
    "添加新项目"
  ],
  "Project Name": [
    "Project Name",
    "Nama Proyek",
    "项目名称"
  ],
  "Category": [
    "Category",
    "Kategori",
    "类别"
  ],
  "Location": [
    "Location",
    "Lokasi",
    "地点"
  ],
  "Start Date": [
    "Start Date",
    "Tanggal Mulai",
    "开始日期"
  ],
  "End Date": [
    "End Date",
    "Tanggal Selesai",
    "结束日期"
  ],
  "Project Progress (%)": [
    "Project Progress (%)",
    "Progres Proyek (%)",
    "项目进度 (%)"
  ],
  "Description": [
    "Description",
    "Deskripsi",
    "描述"
  ],
  "Project Image": [
    "Project Image",
    "Gambar Proyek",
    "项目图片"
  ],
  "Add Project": [
    "Add Project",
    "Tambah Proyek",
    "添加项目"
  ],
  "Recent Projects": [
    "Recent Projects",
    "Proyek Terbaru",
    "最近项目"
  ],
  "No": [
    "No",
    "No.",
    "序号"
  ],
  "Image": [
    "Image",
    "Gambar",
    "图片"
  ],
  "Progress": [
    "Progress",
    "Progres",
    "进度"
  ],
  "Status": [
    "Status",
    "Status",
    "状态"
  ],
  "Action": [
    "Action",
    "Aksi",
    "操作"
  ],
  "Service Management": [
    "Service Management",
    "Manajemen Layanan",
    "服务管理"
  ],
  "Equipment Name": [
    "Equipment Name",
    "Nama Peralatan",
    "设备名称"
  ],
  "Equipment Number": [
    "Equipment Number",
    "Nomor Unit",
    "设备编号"
  ],
  "Service Category": [
    "Service Category",
    "Kategori Layanan",
    "服务类别"
  ],
  "Select Service": [
    "Select Service",
    "Pilih Layanan",
    "选择服务"
  ],
  "Welding Repair": [
    "Welding Repair",
    "Perbaikan Pengelasan",
    "焊接维修"
  ],
  "Mechanical Repair": [
    "Mechanical Repair",
    "Perbaikan Mekanis",
    "机械维修"
  ],
  "Hydraulic Repair": [
    "Hydraulic Repair",
    "Perbaikan Hidraulik",
    "液压维修"
  ],
  "Electrical Repair": [
    "Electrical Repair",
    "Perbaikan Elektrikal",
    "电气维修"
  ],
  "Maintenance": [
    "Maintenance",
    "Pemeliharaan",
    "维护"
  ],
  "Other": [
    "Other",
    "Lainnya",
    "其他"
  ],
  "Problem Description": [
    "Problem Description",
    "Deskripsi Masalah",
    "问题描述"
  ],
  "Service Location": [
    "Service Location",
    "Lokasi Layanan",
    "服务地点"
  ],
  "Target Completion": [
    "Target Completion",
    "Target Penyelesaian",
    "目标完成日期"
  ],
  "Service Progress (%)": [
    "Service Progress (%)",
    "Progres Layanan (%)",
    "服务进度 (%)"
  ],
  "Before Repair Photo": [
    "Before Repair Photo",
    "Foto Sebelum Perbaikan",
    "维修前照片"
  ],
  "Add Service": [
    "Add Service",
    "Tambah Layanan",
    "添加服务"
  ],
  "Recent Services": [
    "Recent Services",
    "Layanan Terbaru",
    "最近服务"
  ],
  "Service ID": [
    "Service ID",
    "ID Layanan",
    "服务编号"
  ],
  "Equipment": [
    "Equipment",
    "Peralatan",
    "设备"
  ],
  "Unit Number": [
    "Unit Number",
    "Nomor Unit",
    "设备编号"
  ],
  "Before Photo": [
    "Before Photo",
    "Foto Sebelum",
    "维修前照片"
  ],
  "Job Plan Management": [
    "Job Plan Management",
    "Manajemen Rencana Kerja",
    "工作计划管理"
  ],
  "Create, organize, and manage engineering work plans.": [
    "Create, organize, and manage engineering work plans.",
    "Buat, susun, dan kelola rencana kerja engineering.",
    "创建、组织和管理工程工作计划。"
  ],
  "Total Job Plans": [
    "Total Job Plans",
    "Total Rencana Kerja",
    "工作计划总数"
  ],
  "In Progress": [
    "In Progress",
    "Sedang Berjalan",
    "进行中"
  ],
  "Completed": [
    "Completed",
    "Selesai",
    "已完成"
  ],
  "Create New Job Plan": [
    "Create New Job Plan",
    "Buat Rencana Kerja Baru",
    "创建新工作计划"
  ],
  "01. Job Plan Information": [
    "01. Job Plan Information",
    "01. Informasi Rencana Kerja",
    "01. 工作计划信息"
  ],
  "Job Plan Title": [
    "Job Plan Title",
    "Judul Rencana Kerja",
    "工作计划标题"
  ],
  "Work Location": [
    "Work Location",
    "Lokasi Pekerjaan",
    "工作地点"
  ],
  "Work Category": [
    "Work Category",
    "Kategori Pekerjaan",
    "工作类别"
  ],
  "Select Category": [
    "Select Category",
    "Pilih Kategori",
    "选择类别"
  ],
  "Fabrication": [
    "Fabrication",
    "Fabrikasi",
    "制造"
  ],
  "Installation": [
    "Installation",
    "Instalasi",
    "安装"
  ],
  "Welding": [
    "Welding",
    "Pengelasan",
    "焊接"
  ],
  "Mechanical": [
    "Mechanical",
    "Mekanis",
    "机械"
  ],
  "Construction": [
    "Construction",
    "Konstruksi",
    "施工"
  ],
  "Job Description": [
    "Job Description",
    "Deskripsi Pekerjaan",
    "工作描述"
  ],
  "02. Work Schedule": [
    "02. Work Schedule",
    "02. Jadwal Pekerjaan",
    "02. 工作进度安排"
  ],
  "Target Completion Date": [
    "Target Completion Date",
    "Tanggal Target Selesai",
    "目标完成日期"
  ],
  "03. Manpower Requirements": [
    "03. Manpower Requirements",
    "03. Kebutuhan Tenaga Kerja",
    "03. 人员需求"
  ],
  "Total Manpower": [
    "Total Manpower",
    "Jumlah Tenaga Kerja",
    "人员总数"
  ],
  "Supervisor": [
    "Supervisor",
    "Pengawas",
    "主管"
  ],
  "04. Material & Equipment": [
    "04. Material & Equipment",
    "04. Material & Peralatan",
    "04. 材料与设备"
  ],
  "Required Materials": [
    "Required Materials",
    "Material yang Dibutuhkan",
    "所需材料"
  ],
  "Required Equipment": [
    "Required Equipment",
    "Peralatan yang Dibutuhkan",
    "所需设备"
  ],
  "05. Documents & Engineering Drawings": [
    "05. Documents & Engineering Drawings",
    "05. Dokumen & Gambar Teknik",
    "05. 文件与工程图纸"
  ],
  "06. Job Plan Status": [
    "06. Job Plan Status",
    "06. Status Rencana Kerja",
    "06. 工作计划状态"
  ],
  "Draft": [
    "Draft",
    "Draf",
    "草稿"
  ],
  "Planned": [
    "Planned",
    "Direncanakan",
    "已计划"
  ],
  "Save Job Plan": [
    "Save Job Plan",
    "Simpan Rencana Kerja",
    "保存工作计划"
  ],
  "Update Job Plan": [
    "Update Job Plan",
    "Perbarui Rencana Kerja",
    "更新工作计划"
  ],
  "Reset Form": [
    "Reset Form",
    "Atur Ulang Formulir",
    "重置表单"
  ],
  "Job Plan Records": [
    "Job Plan Records",
    "Daftar Rencana Kerja",
    "工作计划记录"
  ],
  "Job Plan ID": [
    "Job Plan ID",
    "ID Rencana Kerja",
    "工作计划编号"
  ],
  "Project": [
    "Project",
    "Proyek",
    "项目"
  ],
  "Documents": [
    "Documents",
    "Dokumen",
    "文件"
  ],
  "Manage ongoing engineering projects.": [
    "Manage ongoing engineering projects.",
    "Kelola proyek engineering yang sedang berjalan.",
    "管理正在进行的工程项目。"
  ],
  "Manage completed engineering projects.": [
    "Manage completed engineering projects.",
    "Kelola proyek engineering yang telah selesai.",
    "管理已完成的工程项目。"
  ],
  "View": [
    "View",
    "Lihat",
    "查看"
  ],
  "Edit": [
    "Edit",
    "Ubah",
    "编辑"
  ],
  "Delete": [
    "Delete",
    "Hapus",
    "删除"
  ],
  "No Image": [
    "No Image",
    "Tidak Ada Gambar",
    "无图片"
  ],
  "No projects available.": [
    "No projects available.",
    "Belum ada proyek.",
    "暂无项目。"
  ],
  "Delete this document?": [
    "Delete this document?",
    "Hapus dokumen ini?",
    "删除此文件？"
  ],
  "Delete this Job Plan and all its documents?": [
    "Delete this Job Plan and all its documents?",
    "Hapus rencana kerja ini beserta seluruh dokumennya?",
    "删除此工作计划及其所有文件？"
  ],
  "Close": [
    "Close",
    "Tutup",
    "关闭"
  ],
  "Download": [
    "Download",
    "Unduh",
    "下载"
  ]
};
    const supported = ["en", "id", "zh"];
    let currentLanguage = "en";

    function translate(value) {
        const original = String(value ?? "");
        const trimmed = original.trim();
        if (!trimmed) return original;
        const entry = dictionary[trimmed];
        if (!entry) return original;
        const translated = entry[{en: 0, id: 1, zh: 2}[currentLanguage]];
        return original.replace(trimmed, translated || trimmed);
    }

    function translateTree(root) {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
            const next = translate(node.nodeValue);
            if (next !== node.nodeValue) node.nodeValue = next;
        });

        if (root.nodeType === Node.ELEMENT_NODE || root === document) {
            const elements = root.querySelectorAll ? root.querySelectorAll("[placeholder], [title], [aria-label]") : [];
            elements.forEach(el => {
                ["placeholder", "title", "aria-label"].forEach(attr => {
                    if (el.hasAttribute(attr)) {
                        const next = translate(el.getAttribute(attr));
                        if (next !== el.getAttribute(attr)) el.setAttribute(attr, next);
                    }
                });
            });
        }
    }

    function applyLanguage(language) {
        currentLanguage = supported.includes(language) ? language : "en";
        translateTree(document.body);
        const selector = document.getElementById("adminLanguageSwitcher");
        if (selector && selector.value !== currentLanguage) selector.value = currentLanguage;
        document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : currentLanguage;
    }

    const selector = document.getElementById("adminLanguageSwitcher");
    const savedLanguage = localStorage.getItem(STORAGE_KEY);
    applyLanguage(savedLanguage || "en");

    if (selector) {
        selector.addEventListener("change", () => {
            localStorage.setItem(STORAGE_KEY, selector.value);
            applyLanguage(selector.value);
        });
    }

    // Translate text added later by the existing project/service/job-plan scripts.
    const observer = new MutationObserver(records => {
        records.forEach(record => {
            record.addedNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const next = translate(node.nodeValue);
                    if (next !== node.nodeValue) node.nodeValue = next;
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    translateTree(node);
                }
            });
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Translate native browser alert/confirm messages generated by script.js.
    const nativeAlert = window.alert.bind(window);
    const nativeConfirm = window.confirm.bind(window);
    window.alert = message => nativeAlert(translate(message));
    window.confirm = message => nativeConfirm(translate(message));
})();
