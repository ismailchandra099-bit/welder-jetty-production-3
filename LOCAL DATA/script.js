
/* ==================================================
   WELDER JETTY PRODUCTION 3
   ADMIN PANEL SYSTEM
================================================== */


/* ==================================================
   1. LOAD PROJECT DATA
================================================== */

function loadProjects() {

    try {

        const saved = localStorage.getItem("engineeringProjects");

        if (saved !== null) {

            const data = JSON.parse(saved);

            return Array.isArray(data) ? data : [];

        }

        // Default data only for first installation

        const initialProjects = [
            {
                name: "Steel Structure",
                category: "Construction",
                location: "Morowali",
                year: "2026",
                description: "Steel structure project",
                image: "",
                startDate: "",
                endDate: "",
                progress: 100
            },
            {
                name: "Heavy Equipment",
                category: "Mechanical",
                location: "Morowali",
                year: "2026",
                description: "Heavy equipment maintenance",
                image: "",
                startDate: "",
                endDate: "",
                progress: 50
            }
        ];

        localStorage.setItem(
            "engineeringProjects",
            JSON.stringify(initialProjects)
        );

        return initialProjects;

    } catch (error) {

        console.error("Project loading error:", error);

        return [];

    }

}

let projects = loadProjects();


/* ==================================================
   2. SAVE PROJECT DATA
================================================== */

function saveProjects() {

    try {

        localStorage.setItem(
            "engineeringProjects",
            JSON.stringify(projects)
        );

        return true;

    } catch (error) {

        console.error(error);

        alert(
            "Project tidak dapat disimpan. Penyimpanan browser mungkin penuh."
        );

        return false;

    }

}


/* ==================================================
   3. PROJECT STATUS
================================================== */

function getProjectStatus(progress) {

    if (progress >= 100) return "Completed";

    if (progress > 0) return "In Progress";

    return "Not Started";

}


/* ==================================================
   4. DISPLAY PROJECTS
================================================== */

function displayProjects() {

    const table = document.getElementById("projectsTable");

    if (table) {

        table.innerHTML = "";

        projects.forEach(function(project, index) {

            const row = table.insertRow();

            row.insertCell(0).textContent = index + 1;

            row.insertCell(1).textContent =
                project.name || "-";

            row.insertCell(2).textContent =
                project.category || "-";


            // Project Image

            const imageCell = row.insertCell(3);

            if (project.image) {

                const image = document.createElement("img");

                image.alt = project.name || "Project Image";
                setStoredImageSource(image, project.image);

                image.style.width = "80px";
                image.style.height = "60px";
                image.style.objectFit = "cover";

                imageCell.appendChild(image);

            } else {

                imageCell.textContent = "No Image";

            }


            row.insertCell(4).textContent =
                project.startDate || "-";

            row.insertCell(5).textContent =
                project.endDate || "-";


            // Progress

            const progress = Math.min(
                100,
                Math.max(0, Number(project.progress) || 0)
            );

            const progressCell = row.insertCell(6);

            const progressBar = document.createElement("progress");

            progressBar.max = 100;
            progressBar.value = progress;

            progressCell.appendChild(progressBar);

            const progressText = document.createElement("span");

            progressText.textContent = " " + progress + "%";

            progressCell.appendChild(progressText);


            // Status

            row.insertCell(7).textContent =
                getProjectStatus(progress);


            // Action

            const actionCell = row.insertCell(8);


            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.textContent = "View";
            viewButton.onclick = function() {
                viewProject(index);
            };
            actionCell.appendChild(viewButton);

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";

            editButton.onclick = function() {
                editProject(index);
            };

            actionCell.appendChild(editButton);


            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";

            deleteButton.onclick = function() {
                deleteProject(index);
            };

            actionCell.appendChild(deleteButton);

        });

    }


    // Update Dashboard Total Projects

    const totalElement =
        document.getElementById("totalProjects");

    if (totalElement) {
        totalElement.textContent = projects.length;
    }


    // Update Project Category Pages

    displayProjectCategories();

}


/* ==================================================
   5. DISPLAY PROJECT CATEGORIES
================================================== */

function displayProjectCategories() {

    const progressSection =
        document.getElementById("projectsProgressSection");

    const finishedSection =
        document.getElementById("projectsFinishedSection");


    function createProjectTable(container, projectList) {

        if (!container) return;

        container.innerHTML = "";

        if (projectList.length === 0) {

            const message = document.createElement("p");

            message.textContent = "No projects available.";

            container.appendChild(message);

            return;

        }

        const table = document.createElement("table");

        const header = table.createTHead();

        const headerRow = header.insertRow();

        [
            "No",
            "Project Name",
            "Category",
            "Location",
            "Progress",
            "Status"
        ].forEach(function(title) {

            const th = document.createElement("th");

            th.textContent = title;

            headerRow.appendChild(th);

        });


        const body = table.createTBody();

        projectList.forEach(function(project, index) {

            const row = body.insertRow();

            row.insertCell(0).textContent = index + 1;

            row.insertCell(1).textContent = project.name || "-";

            row.insertCell(2).textContent = project.category || "-";

            row.insertCell(3).textContent = project.location || "-";

            const progress = Math.min(
                100,
                Math.max(0, Number(project.progress) || 0)
            );

            row.insertCell(4).textContent = progress + "%";

            row.insertCell(5).textContent =
                getProjectStatus(progress);

        });

        container.appendChild(table);

    }


    const ongoingProjects = projects.filter(function(project) {

        return Number(project.progress) < 100;

    });

    const completedProjects = projects.filter(function(project) {

        return Number(project.progress) >= 100;

    });


    createProjectTable(
        progressSection,
        ongoingProjects
    );

    createProjectTable(
        finishedSection,
        completedProjects
    );

}


/* ==================================================
   6. ADD NEW PROJECT
================================================== */

const projectForm = document.getElementById("projectForm");

if (projectForm) {

    projectForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const imageInput =
            document.getElementById("projectImage");

        const imageFile = imageInput?.files[0];


        const startDate =
            document.getElementById("projectStartDate").value;

        const endDate =
            document.getElementById("projectEndDate").value;

        const progress =
            Number(document.getElementById("projectProgress").value);


        if (startDate && endDate && endDate < startDate) {

            alert("End Date cannot be before Start Date!");

            return;

        }


        if (!Number.isInteger(progress) ||
            progress < 0 || progress > 100) {

            alert("Progress must be between 0 and 100!");

            return;

        }


        try {
            const imageReference = imageFile
                ? await saveMediaImage("project-" + Date.now() + "-" + Math.random().toString(36).slice(2), imageFile, imageFile.name)
                : "";

            const newProject = {
                name: document.getElementById("projectName").value.trim(),
                category: document.getElementById("projectCategory").value.trim(),
                location: document.getElementById("projectLocation").value.trim(),
                year: document.getElementById("projectYear")?.value || "",
                description: document.getElementById("projectDescription").value.trim(),
                image: imageReference,
                startDate,
                endDate,
                progress
            };

            projects.push(newProject);
            if (!saveProjects()) {
                projects.pop();
                if (imageReference) await deleteMediaImage(imageReference);
                return;
            }

            projectForm.reset();
            displayProjects();
            alert("Project successfully added!");
        } catch (error) {
            console.error("Project save error:", error);
            alert("Project gagal disimpan. Foto belum berhasil disimpan ke penyimpanan browser.");
        }

    });

}


/* ==================================================
   7. EDIT PROJECT
================================================== */

let editingProjectIndex = null;


function editProject(index) {

    if (index < 0 || index >= projects.length) return;

    const project = projects[index];

    editingProjectIndex = index;


    document.getElementById("editName").value =
        project.name || "";

    document.getElementById("editCategory").value =
        project.category || "";

    document.getElementById("editLocation").value =
        project.location || "";

    document.getElementById("editYear").value =
        project.year || "";

    document.getElementById("editDescription").value =
        project.description || "";

    document.getElementById("editStartDate").value =
        project.startDate || "";

    document.getElementById("editEndDate").value =
        project.endDate || "";

    document.getElementById("editProgress").value =
        project.progress ?? 0;

    document.getElementById("editImage").value = "";


    document.getElementById("editModal").style.display =
        "block";

}


// Cancel Edit Project

const cancelEditButton =
    document.getElementById("cancelEdit");

if (cancelEditButton) {

    cancelEditButton.addEventListener("click", function() {

        document.getElementById("editModal").style.display =
            "none";

        editingProjectIndex = null;

    });

}


// Save Edited Project

const editProjectForm =
    document.getElementById("editProjectForm");

if (editProjectForm) {

    editProjectForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (
            editingProjectIndex === null ||
            !projects[editingProjectIndex]
        ) {

            alert("Project not found!");

            return;

        }


        const project = projects[editingProjectIndex];

        const startDate =
            document.getElementById("editStartDate").value;

        const endDate =
            document.getElementById("editEndDate").value;

        const progress =
            Number(document.getElementById("editProgress").value);


        if (startDate && endDate && endDate < startDate) {

            alert("End Date cannot be before Start Date!");

            return;

        }


        if (!Number.isInteger(progress) ||
            progress < 0 || progress > 100) {

            alert("Progress must be between 0 and 100!");

            return;

        }


        const imageFile =
            document.getElementById("editImage").files[0];


        const oldProject = { ...project };
        let newImageReference = null;

        try {
            if (imageFile) {
                newImageReference = await saveMediaImage(
                    "project-" + Date.now() + "-" + Math.random().toString(36).slice(2),
                    imageFile,
                    imageFile.name
                );
            }

            project.name = document.getElementById("editName").value.trim();
            project.category = document.getElementById("editCategory").value.trim();
            project.location = document.getElementById("editLocation").value.trim();
            project.year = document.getElementById("editYear").value;
            project.description = document.getElementById("editDescription").value.trim();
            project.startDate = startDate;
            project.endDate = endDate;
            project.progress = progress;

            if (newImageReference !== null) project.image = newImageReference;

            if (!saveProjects()) {
                Object.assign(project, oldProject);
                if (newImageReference) await deleteMediaImage(newImageReference);
                return;
            }

            if (newImageReference && oldProject.image) await deleteMediaImage(oldProject.image);
            displayProjects();
            document.getElementById("editModal").style.display = "none";
            editingProjectIndex = null;
            alert("Project successfully updated!");
        } catch (error) {
            Object.assign(project, oldProject);
            if (newImageReference) {
                try { await deleteMediaImage(newImageReference); } catch (cleanupError) { console.error(cleanupError); }
            }
            console.error("Project update error:", error);
            alert("Project gagal diperbarui. Data sebelumnya dipertahankan.");
        }

    });

}


/* ==================================================
   8. DELETE PROJECT
================================================== */

function deleteProject(index) {

    if (index < 0 || index >= projects.length) return;

    const confirmation = confirm(
        "Are you sure you want to delete this project?"
    );

    if (!confirmation) return;


    const deletedProject = projects[index];

    projects.splice(index, 1);


    if (!saveProjects()) {

        projects.splice(index, 0, deletedProject);

        return;

    }


    if (deletedProject.image) {
        deleteMediaImage(deletedProject.image).catch(error => console.error("Photo cleanup failed:", error));
    }

    displayProjects();

    alert("Project successfully deleted!");

}


/* ==================================================
   PROJECT & SERVICE DETAIL VIEW
================================================== */
function showRecordDetail(title, entries, imageData, imageAlt) {
    const modal = document.getElementById("recordDetailModal");
    const heading = document.getElementById("recordDetailTitle");
    const body = document.getElementById("recordDetailBody");
    if (!modal || !heading || !body) {
        alert("Record detail window is not available. Please check the Local Data page (admin/index.html).");
        return;
    }
    heading.textContent = title;
    body.replaceChildren();
    const grid = document.createElement("div");
    grid.className = "record-detail-grid";
    entries.forEach(([label, value]) => {
        const item = document.createElement("div");
        item.className = "record-detail-item";
        const strong = document.createElement("strong");
        strong.textContent = label;
        const valueNode = document.createElement("div");
        valueNode.textContent = value === undefined || value === null || value === "" ? "-" : String(value);
        item.append(strong, valueNode);
        grid.appendChild(item);
    });
    body.appendChild(grid);
    if (imageData) {
        const imageWrap = document.createElement("div");
        imageWrap.className = "record-detail-image-wrap";
        const image = document.createElement("img");
        image.alt = imageAlt || "Record image";
        setStoredImageSource(image, imageData);
        imageWrap.appendChild(image);
        body.appendChild(imageWrap);
    }
    modal.style.display = "flex";
}

function viewProject(index) {
    const project = projects[index];
    if (!project) return;
    const progress = Math.min(100, Math.max(0, Number(project.progress) || 0));
    showRecordDetail("Project Details", [
        ["Project Name", project.name], ["Category", project.category],
        ["Location", project.location], ["Year", project.year],
        ["Start Date", project.startDate], ["End Date", project.endDate],
        ["Progress", progress + "%"], ["Status", getProjectStatus(progress)],
        ["Description", project.description]
    ], project.image, project.name || "Project Image");
}

function viewService(index) {
    const service = services[index];
    if (!service) return;
    const progress = Math.min(100, Math.max(0, Number(service.progress) || 0));
    showRecordDetail("Service Details", [
        ["Service ID", service.id], ["Equipment", service.equipment],
        ["Unit Number", service.unitNumber], ["Category", service.category],
        ["Problem Description", service.problem], ["Location", service.location],
        ["Start Date", service.startDate], ["Target Completion", service.endDate],
        ["Progress", progress + "%"], ["Status", getServiceStatus(progress)]
    ], service.beforeImage, "Before Repair Photo");
}

function closeRecordDetail() {
    const modal = document.getElementById("recordDetailModal");
    if (modal) modal.style.display = "none";
}

const closeRecordDetailButton = document.getElementById("closeRecordDetail");
if (closeRecordDetailButton) closeRecordDetailButton.addEventListener("click", closeRecordDetail);
const recordDetailModal = document.getElementById("recordDetailModal");
if (recordDetailModal) recordDetailModal.addEventListener("click", function(event) {
    if (event.target === recordDetailModal) closeRecordDetail();
});
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closeRecordDetail();
});


/* ==================================================
   9. LOAD SERVICE DATA
================================================== */

function loadServices() {

    try {

        const saved = localStorage.getItem("engineeringServices");

        if (saved === null) return [];

        const data = JSON.parse(saved);

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.error("Service loading error:", error);

        return [];

    }

}

let services = loadServices();


/* ==================================================
   10. SAVE SERVICES
================================================== */

function saveServices() {

    try {

        localStorage.setItem(
            "engineeringServices",
            JSON.stringify(services)
        );

        return true;

    } catch (error) {

        console.error(error);

        alert(
            "Service cannot be saved. Browser storage may be full."
        );

        return false;

    }

}


/* ==================================================
   11. SERVICE STATUS
================================================== */

function getServiceStatus(progress) {

    if (progress >= 100) return "Completed";

    if (progress > 0) return "In Progress";

    return "Not Started";

}


/* ==================================================
   12. GENERATE SERVICE ID
================================================== */

function generateServiceID() {

    let highestNumber = 0;

    services.forEach(function(service) {

        const number = Number(
            String(service.id || "").replace("SRV-", "")
        );

        if (Number.isInteger(number) &&
            number > highestNumber) {

            highestNumber = number;

        }

    });

    return "SRV-" +
        String(highestNumber + 1).padStart(3, "0");

}


/* ==================================================
   13. DISPLAY SERVICES
================================================== */

function displayServices() {

    const table = document.getElementById("servicesTable");

    if (table) {

        table.innerHTML = "";

        services.forEach(function(service, index) {

            const row = table.insertRow();

            row.insertCell(0).textContent = index + 1;

            row.insertCell(1).textContent = service.id || "-";

            row.insertCell(2).textContent =
                service.equipment || "-";

            row.insertCell(3).textContent =
                service.unitNumber || "-";

            row.insertCell(4).textContent =
                service.category || "-";


            // Before Repair Image

            const imageCell = row.insertCell(5);

            if (service.beforeImage) {

                const image = document.createElement("img");

                image.alt = "Before Repair";
                setStoredImageSource(image, service.beforeImage);

                image.style.width = "100px";

                image.style.height = "70px";

                image.style.objectFit = "cover";

                image.style.borderRadius = "5px";

                imageCell.appendChild(image);

            } else {

                imageCell.textContent = "No Image";

            }


            // Progress

            const progress = Math.min(
                100,
                Math.max(0, Number(service.progress) || 0)
            );

            const progressCell = row.insertCell(6);

            const progressBar = document.createElement("progress");

            progressBar.max = 100;

            progressBar.value = progress;

            progressCell.appendChild(progressBar);

            const progressText = document.createElement("span");

            progressText.textContent = " " + progress + "%";

            progressCell.appendChild(progressText);


            // Status

            row.insertCell(7).textContent =
                getServiceStatus(progress);


            // Actions

            const actionCell = row.insertCell(8);


            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.textContent = "View";
            viewButton.onclick = function() {
                viewService(index);
            };
            actionCell.appendChild(viewButton);

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";

            editButton.onclick = function() {
                editService(index);
            };

            actionCell.appendChild(editButton);


            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";

            deleteButton.onclick = function() {
                deleteService(index);
            };

            actionCell.appendChild(deleteButton);

        });

    }


    // Dashboard Total Services

    const totalElement =
        document.getElementById("totalServices");

    if (totalElement) {
        totalElement.textContent = services.length;
    }

}


/* ==================================================
   14. ADD NEW SERVICE
================================================== */

const serviceForm = document.getElementById("serviceForm");

if (serviceForm) {

    serviceForm.addEventListener("submit", async function(event) {

        event.preventDefault();


        const equipment =
            document.getElementById("serviceEquipment").value.trim();

        const unitNumber =
            document.getElementById("serviceUnitNumber").value.trim();

        const category =
            document.getElementById("serviceCategory").value;

        const problem =
            document.getElementById("serviceProblem").value.trim();

        const location =
            document.getElementById("serviceLocation").value.trim();

        const startDate =
            document.getElementById("serviceStartDate").value;

        const endDate =
            document.getElementById("serviceEndDate").value;

        const progress =
            Number(document.getElementById("serviceProgress").value);

        const imageFile =
            document.getElementById("serviceBeforeImage").files[0];


        if (startDate && endDate && endDate < startDate) {

            alert("Target Completion cannot be before Start Date!");

            return;

        }


        if (!Number.isInteger(progress) ||
            progress < 0 || progress > 100) {

            alert("Progress must be between 0 and 100!");

            return;

        }


        try {
            const imageReference = imageFile
                ? await saveMediaImage("service-" + Date.now() + "-" + Math.random().toString(36).slice(2), imageFile, imageFile.name)
                : "";

            const newService = {
                id: generateServiceID(),
                equipment,
                unitNumber,
                category,
                problem,
                location,
                startDate,
                endDate,
                progress,
                beforeImage: imageReference,
                createdAt: new Date().toISOString()
            };

            services.push(newService);
            if (!saveServices()) {
                services.pop();
                if (imageReference) await deleteMediaImage(imageReference);
                return;
            }

            displayServices();
            serviceForm.reset();
            alert("Service successfully added!\\nService ID: " + newService.id);
        } catch (error) {
            console.error("Service save error:", error);
            alert("Service gagal disimpan. Foto belum berhasil disimpan ke penyimpanan browser.");
        }

    });

}


/* ==================================================
   15. EDIT SERVICE
================================================== */

let editingServiceIndex = null;


function editService(index) {

    if (index < 0 || index >= services.length) return;

    const service = services[index];

    editingServiceIndex = index;


    document.getElementById("editServiceEquipment").value =
        service.equipment || "";

    document.getElementById("editServiceUnitNumber").value =
        service.unitNumber || "";

    document.getElementById("editServiceCategory").value =
        service.category || "";

    document.getElementById("editServiceProblem").value =
        service.problem || "";

    document.getElementById("editServiceLocation").value =
        service.location || "";

    document.getElementById("editServiceStartDate").value =
        service.startDate || "";

    document.getElementById("editServiceEndDate").value =
        service.endDate || "";

    document.getElementById("editServiceProgress").value =
        service.progress ?? 0;

    document.getElementById("editServiceImage").value = "";


    document.getElementById("editServiceModal").style.display =
        "block";

}


// Cancel Edit Service

const cancelServiceEdit =
    document.getElementById("cancelServiceEdit");

if (cancelServiceEdit) {

    cancelServiceEdit.addEventListener("click", function() {

        document.getElementById("editServiceModal").style.display =
            "none";

        editingServiceIndex = null;

    });

}


// Save Edited Service

const editServiceForm =
    document.getElementById("editServiceForm");

if (editServiceForm) {

    editServiceForm.addEventListener("submit", async function(event) {

        event.preventDefault();


        if (
            editingServiceIndex === null ||
            !services[editingServiceIndex]
        ) {

            alert("Service not found!");

            return;

        }


        const service = services[editingServiceIndex];

        const startDate =
            document.getElementById("editServiceStartDate").value;

        const endDate =
            document.getElementById("editServiceEndDate").value;

        const progress =
            Number(document.getElementById("editServiceProgress").value);


        if (startDate && endDate && endDate < startDate) {

            alert("Target Completion cannot be before Start Date!");

            return;

        }


        if (!Number.isInteger(progress) ||
            progress < 0 || progress > 100) {

            alert("Progress must be between 0 and 100!");

            return;

        }


        const imageFile =
            document.getElementById("editServiceImage").files[0];


        const oldService = { ...service };
        let newImageReference = null;

        try {
            if (imageFile) {
                newImageReference = await saveMediaImage(
                    "service-" + Date.now() + "-" + Math.random().toString(36).slice(2),
                    imageFile,
                    imageFile.name
                );
            }

            service.equipment = document.getElementById("editServiceEquipment").value.trim();
            service.unitNumber = document.getElementById("editServiceUnitNumber").value.trim();
            service.category = document.getElementById("editServiceCategory").value;
            service.problem = document.getElementById("editServiceProblem").value.trim();
            service.location = document.getElementById("editServiceLocation").value.trim();
            service.startDate = startDate;
            service.endDate = endDate;
            service.progress = progress;

            if (newImageReference !== null) service.beforeImage = newImageReference;

            if (!saveServices()) {
                Object.assign(service, oldService);
                if (newImageReference) await deleteMediaImage(newImageReference);
                return;
            }

            if (newImageReference && oldService.beforeImage) await deleteMediaImage(oldService.beforeImage);
            displayServices();
            document.getElementById("editServiceModal").style.display = "none";
            editingServiceIndex = null;
            alert("Service successfully updated!");
        } catch (error) {
            Object.assign(service, oldService);
            if (newImageReference) {
                try { await deleteMediaImage(newImageReference); } catch (cleanupError) { console.error(cleanupError); }
            }
            console.error("Service update error:", error);
            alert("Service gagal diperbarui. Data sebelumnya dipertahankan.");
        }

    });

}


/* ==================================================
   16. DELETE SERVICE
================================================== */

function deleteService(index) {

    if (index < 0 || index >= services.length) return;

    const confirmation = confirm(
        "Are you sure you want to delete this service?"
    );

    if (!confirmation) return;


    const deletedService = services[index];

    services.splice(index, 1);


    if (!saveServices()) {

        services.splice(index, 0, deletedService);

        return;

    }


    if (deletedService.beforeImage) {
        deleteMediaImage(deletedService.beforeImage).catch(error => console.error("Photo cleanup failed:", error));
    }

    displayServices();

    alert("Service successfully deleted!");

}


/* ==================================================
   17. ADMIN NAVIGATION
================================================== */

function showAdminSection(sectionId) {

    const sectionIds = [
        "dashboardSection",
        "jobPlanSection",
        "projectsProgressSection",
        "projectsFinishedSection"
    ];


    sectionIds.forEach(function(id) {

        const section = document.getElementById(id);

        if (section) {
            section.style.display =
                id === sectionId ? "block" : "none";
        }

    });

}


function connectMenu(menuId, sectionId) {

    const menu = document.getElementById(menuId);

    if (!menu) return;

    menu.addEventListener("click", function(event) {

        event.preventDefault();

        showAdminSection(sectionId);

    });

}


connectMenu("dashboardMenu", "dashboardSection");

connectMenu("jobPlanMenu", "jobPlanSection");

connectMenu("projectsProgressMenu", "projectsProgressSection");

connectMenu("projectsFinishedMenu", "projectsFinishedSection");


/* ==================================================
   18. INITIALIZE ADMIN PANEL
================================================== */

displayProjects();

displayServices();

showAdminSection("dashboardSection");


/* =========================================
   JOB PLAN MANAGEMENT + INDEXEDDB DOCUMENTS
========================================= */

const JOBPLAN_DB_NAME = "EngineeringJobPlanDB";
const JOBPLAN_DB_VERSION = 2;
const JOBPLAN_STORE_NAME = "jobPlanDocuments";
const MEDIA_IMAGE_STORE_NAME = "projectServiceImages";
const MEDIA_IMAGE_PREFIX = "idb-image:";

// 1. Membuka database IndexedDB
function openJobPlanDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(
            JOBPLAN_DB_NAME,
            JOBPLAN_DB_VERSION
        );

        request.onupgradeneeded = function(event) {
            const db = event.target.result;

            if (!db.objectStoreNames.contains(JOBPLAN_STORE_NAME)) {
                const store = db.createObjectStore(
                    JOBPLAN_STORE_NAME,
                    { keyPath: "id" }
                );

                store.createIndex("jobPlanId", "jobPlanId", {
                    unique: false
                });
            }

            // Separate store for Project and Service photos.
            if (!db.objectStoreNames.contains(MEDIA_IMAGE_STORE_NAME)) {
                db.createObjectStore(MEDIA_IMAGE_STORE_NAME, { keyPath: "id" });
            }
        };

        request.onsuccess = function() {
            resolve(request.result);
        };

        request.onerror = function() {
            reject(request.error);
        };
    });
}

// Store photos as Blob objects in IndexedDB, not Base64 in localStorage.
async function saveMediaImage(recordId, fileOrBlob, fileName) {
    const db = await openJobPlanDB();
    const record = {
        id: recordId,
        blob: fileOrBlob,
        name: fileName || (fileOrBlob && fileOrBlob.name) || "image",
        type: fileOrBlob && fileOrBlob.type ? fileOrBlob.type : "image/jpeg",
        updatedAt: new Date().toISOString()
    };

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(MEDIA_IMAGE_STORE_NAME, "readwrite");
        transaction.objectStore(MEDIA_IMAGE_STORE_NAME).put(record);
        transaction.oncomplete = () => { db.close(); resolve(MEDIA_IMAGE_PREFIX + recordId); };
        transaction.onerror = () => { db.close(); reject(transaction.error); };
        transaction.onabort = () => { db.close(); reject(transaction.error || new Error("Image save aborted.")); };
    });
}

async function getMediaImage(imageReference) {
    if (!imageReference || !String(imageReference).startsWith(MEDIA_IMAGE_PREFIX)) return null;
    const imageId = String(imageReference).slice(MEDIA_IMAGE_PREFIX.length);
    const db = await openJobPlanDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(MEDIA_IMAGE_STORE_NAME, "readonly");
        const request = transaction.objectStore(MEDIA_IMAGE_STORE_NAME).get(imageId);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
        transaction.oncomplete = () => db.close();
        transaction.onerror = () => { db.close(); reject(transaction.error); };
    });
}

async function deleteMediaImage(imageReference) {
    if (!imageReference || !String(imageReference).startsWith(MEDIA_IMAGE_PREFIX)) return;
    const imageId = String(imageReference).slice(MEDIA_IMAGE_PREFIX.length);
    const db = await openJobPlanDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(MEDIA_IMAGE_STORE_NAME, "readwrite");
        transaction.objectStore(MEDIA_IMAGE_STORE_NAME).delete(imageId);
        transaction.oncomplete = () => { db.close(); resolve(); };
        transaction.onerror = () => { db.close(); reject(transaction.error); };
    });
}

async function setStoredImageSource(imageElement, imageReference) {
    // Defer until the IndexedDB constants below have been initialized.
    await Promise.resolve();
    if (!imageElement || !imageReference) return;
    if (String(imageReference).startsWith(MEDIA_IMAGE_PREFIX)) {
        try {
            const record = await getMediaImage(imageReference);
            if (record && record.blob) {
                if (imageElement.dataset.objectUrl) URL.revokeObjectURL(imageElement.dataset.objectUrl);
                const objectUrl = URL.createObjectURL(record.blob);
                imageElement.dataset.objectUrl = objectUrl;
                imageElement.src = objectUrl;
            } else {
                imageElement.alt = "Image not found in this browser storage";
            }
        } catch (error) {
            console.error("Unable to load stored image:", error);
            imageElement.alt = "Unable to load image";
        }
    } else {
        // Backward compatibility for old Base64 image data.
        imageElement.src = imageReference;
    }
}

// Move legacy Base64 photos out of localStorage. Existing records are retained.
async function migrateLegacyProjectServiceImages() {
    let changedProjects = false;
    let changedServices = false;

    const migrateOne = async (record, field, id) => {
        const value = record && record[field];
        if (typeof value !== "string" || !value.startsWith("data:image/")) return;
        const response = await fetch(value);
        const blob = await response.blob();
        const reference = await saveMediaImage(id, blob, id + ".image");
        record[field] = reference;
        return true;
    };

    try {
        for (let i = 0; i < projects.length; i++) {
            const changed = await migrateOne(projects[i], "image", "project-" + i + "-" + Date.now());
            if (changed) changedProjects = true;
        }
        for (let i = 0; i < services.length; i++) {
            const changed = await migrateOne(services[i], "beforeImage", "service-" + i + "-" + Date.now());
            if (changed) changedServices = true;
        }

        if (changedProjects) {
            localStorage.setItem("engineeringProjects", JSON.stringify(projects));
        }
        if (changedServices) {
            localStorage.setItem("engineeringServices", JSON.stringify(services));
        }
        if (changedProjects || changedServices) {
            displayProjects();
            displayServices();
            console.info("Legacy Project/Service photos migrated to IndexedDB.");
        }
    } catch (error) {
        console.error("Photo migration did not complete. Existing data was left in place where possible:", error);
        alert("Sebagian foto lama belum berhasil dipindahkan. Jangan hapus data browser. Periksa koneksi/ruang penyimpanan lalu muat ulang halaman.");
    }
}

// 2. Menyimpan dokumen ke IndexedDB
async function saveJobPlanDocument(jobPlanId, file) {
    const db = await openJobPlanDB();

    const document = {
        id: "DOC-" + Date.now() + "-" +
            Math.random().toString(36).substring(2, 9),
        jobPlanId: jobPlanId,
        name: file.name,
        type: file.type,
        size: file.size,
        blob: file,
        createdAt: new Date().toISOString()
    };

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            JOBPLAN_STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(JOBPLAN_STORE_NAME).add(document);

        transaction.oncomplete = function() {
            db.close();
            resolve({
                id: document.id,
                name: document.name,
                type: document.type,
                size: document.size
            });
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = function() {
            db.close();
            reject(transaction.error);
        };
    });
}

// 3. Mengambil dokumen dari IndexedDB
async function getJobPlanDocument(documentId) {
    const db = await openJobPlanDB();

    return new Promise((resolve, reject) => {
        let result;
        let settled = false;

        const transaction = db.transaction(
            JOBPLAN_STORE_NAME,
            "readonly"
        );

        const request = transaction.objectStore(
            JOBPLAN_STORE_NAME
        ).get(documentId);

        function finish(callback, value) {
            if (settled) return;
            settled = true;
            db.close();
            callback(value);
        }

        request.onsuccess = function() {
            result = request.result;
        };

        request.onerror = function() {
            finish(
                reject,
                request.error || new Error("Unable to read document.")
            );
        };

        transaction.oncomplete = function() {
            finish(resolve, result);
        };

        transaction.onerror = function() {
            finish(
                reject,
                transaction.error || new Error("Document read transaction failed.")
            );
        };

        transaction.onabort = function() {
            finish(
                reject,
                transaction.error || new Error("Document read transaction was aborted.")
            );
        };
    });
}

// 4. Menghapus satu dokumen
async function deleteJobPlanDocument(documentId) {
    const db = await openJobPlanDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            JOBPLAN_STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(JOBPLAN_STORE_NAME).delete(documentId);

        transaction.oncomplete = function() {
            db.close();
            resolve();
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };
    });
}

// 5. Menghapus semua dokumen milik satu Job Plan
async function deleteAllJobPlanDocuments(jobPlanId) {
    const db = await openJobPlanDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            JOBPLAN_STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(JOBPLAN_STORE_NAME);
        const index = store.index("jobPlanId");
        const request = index.openCursor(
            IDBKeyRange.only(jobPlanId)
        );

        request.onsuccess = function(event) {
            const cursor = event.target.result;

            if (cursor) {
                cursor.delete();
                cursor.continue();
            }
        };

        transaction.oncomplete = function() {
            db.close();
            resolve();
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };
    });
}

// 6. Membaca Job Plan dari LocalStorage
function loadJobPlans() {
    try {
        return JSON.parse(
            localStorage.getItem("engineeringJobPlans")
        ) || [];
    } catch (error) {
        console.error("Error loading Job Plans:", error);
        return [];
    }
}

let jobPlans = loadJobPlans();

// 7. Menyimpan Job Plan
function saveJobPlans() {
    localStorage.setItem(
        "engineeringJobPlans",
        JSON.stringify(jobPlans)
    );
}

// 8. Membuat ID Job Plan
function generateJobPlanID() {
    const numbers = jobPlans.map(plan => {
        const match = String(plan.id || "").match(/^JP-(\d+)$/);
        return match ? Number(match[1]) : 0;
    });

    const nextNumber = Math.max(0, ...numbers) + 1;

    return "JP-" + String(nextNumber).padStart(3, "0");
}

// Job Plan edit mode. Null means the form creates a new record.
let editingJobPlanIndex = null;

function resetJobPlanEditMode() {
    editingJobPlanIndex = null;
    const submitButton = jobPlanForm?.querySelector('button[type="submit"]');
    if (submitButton) submitButton.textContent = "Save Job Plan";
}

function editJobPlan(index) {
    const plan = jobPlans[index];
    if (!plan) {
        alert("Job Plan not found.");
        return;
    }

    editingJobPlanIndex = index;
    const values = {
        jobPlanTitle: plan.title,
        jobPlanProject: plan.project,
        jobPlanLocation: plan.location,
        jobPlanCategory: plan.category,
        jobPlanDescription: plan.description,
        jobPlanStartDate: plan.startDate,
        jobPlanEndDate: plan.endDate,
        jobPlanManpower: plan.manpower,
        jobPlanSupervisor: plan.supervisor,
        jobPlanMaterials: plan.materials,
        jobPlanEquipment: plan.equipment,
        jobPlanStatus: plan.status
    };
    Object.entries(values).forEach(([id, value]) => {
        const field = document.getElementById(id);
        if (field) field.value = value ?? "";
    });

    const fileInput = document.getElementById("jobPlanFiles");
    if (fileInput) fileInput.value = "";
    const submitButton = jobPlanForm?.querySelector('button[type="submit"]');
    if (submitButton) submitButton.textContent = "Update Job Plan";
    jobPlanForm?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// 9. Menampilkan daftar Job Plan
function displayJobPlans() {
    const table = document.getElementById("jobPlansTable");

    if (!table) return;

    table.innerHTML = "";

    jobPlans.forEach((plan, index) => {
        const documents = Array.isArray(plan.documents)
            ? plan.documents
            : [];

        const documentHTML = documents.length
            ? documents.map(doc => {
                if (doc.id) {
                    return `
                        <div class="jobplan-document-item">
                            <span>${escapeJobPlanHTML(doc.name)}</span>
                            <button type="button"
                                onclick="openJobPlanDocument('${doc.id}')">
                                Open
                            </button>
                            <button type="button"
                                onclick="removeJobPlanDocument('${plan.id}', '${doc.id}')">
                                Delete
                            </button>
                        </div>
                    `;
                }

                return `
                    <div class="jobplan-document-item">
                        ${escapeJobPlanHTML(doc.name)}
                        <small>(Metadata lama)</small>
                    </div>
                `;
            }).join("")
            : "No documents";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${escapeJobPlanHTML(plan.id)}</td>
            <td>${escapeJobPlanHTML(plan.title)}</td>
            <td>${escapeJobPlanHTML(plan.project)}</td>
            <td>${escapeJobPlanHTML(plan.location)}</td>
            <td>${escapeJobPlanHTML(plan.startDate)}</td>
            <td>${escapeJobPlanHTML(plan.endDate)}</td>
            <td>${escapeJobPlanHTML(plan.status)}</td>
            <td>${documentHTML}</td>
            <td>
                <button type="button"
                    onclick="showJobPlanDetail(${index})"
                    style="background:#1b2d4b;color:white;margin:3px;padding:9px 12px;border:0;border-radius:6px;cursor:pointer;">
                    View Detail
                </button>
                <button type="button"
                    onclick="editJobPlan(${index})"
                    style="background:#f28c28;color:white;margin:3px;padding:9px 12px;border:0;border-radius:6px;cursor:pointer;">
                    Edit Job Plan
                </button>
                <button type="button"
                    onclick="deleteJobPlan(${index})">
                    Delete Job Plan
                </button>
            </td>
        `;

        table.appendChild(row);
    });

    updateJobPlanStatistics();
}

// 10. Mengamankan teks sebelum dimasukkan ke HTML
function escapeJobPlanHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// 11. Statistik Job Plan
function updateJobPlanStatistics() {
    const total = document.getElementById("totalJobPlans");
    const active = document.getElementById("activeJobPlans");
    const completed = document.getElementById("completedJobPlans");

    if (total) total.textContent = jobPlans.length;

    if (active) {
        active.textContent = jobPlans.filter(
            plan => plan.status === "In Progress"
        ).length;
    }

    if (completed) {
        completed.textContent = jobPlans.filter(
            plan => plan.status === "Completed"
        ).length;
    }
}

// 12. Menyimpan Job Plan baru beserta dokumennya
const jobPlanForm = document.getElementById("jobPlanForm");

if (jobPlanForm) {
    jobPlanForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const startDate = document.getElementById("jobPlanStartDate").value;
        const endDate = document.getElementById("jobPlanEndDate").value;
        if (startDate && endDate && endDate < startDate) {
            alert("Target Completion Date cannot be earlier than Start Date.");
            return;
        }

        const selectedFiles = Array.from(document.getElementById("jobPlanFiles").files);
        const isEditing = editingJobPlanIndex !== null;
        const existingPlan = isEditing ? jobPlans[editingJobPlanIndex] : null;
        if (isEditing && !existingPlan) {
            resetJobPlanEditMode();
            alert("Job Plan not found. Please select Edit again.");
            return;
        }

        const jobPlanId = isEditing ? existingPlan.id : generateJobPlanID();
        const previousPlan = isEditing ? { ...existingPlan, documents: [...(existingPlan.documents || [])] } : null;
        const savedDocuments = [];
        const submitButton = jobPlanForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = isEditing ? "Updating..." : "Saving...";

        const updatedValues = {
            id: jobPlanId,
            title: document.getElementById("jobPlanTitle").value.trim(),
            project: document.getElementById("jobPlanProject").value.trim(),
            location: document.getElementById("jobPlanLocation").value.trim(),
            category: document.getElementById("jobPlanCategory").value,
            description: document.getElementById("jobPlanDescription").value,
            startDate,
            endDate,
            manpower: document.getElementById("jobPlanManpower").value,
            supervisor: document.getElementById("jobPlanSupervisor").value,
            materials: document.getElementById("jobPlanMaterials").value,
            equipment: document.getElementById("jobPlanEquipment").value,
            status: document.getElementById("jobPlanStatus").value,
            documents: isEditing && Array.isArray(existingPlan.documents) ? [...existingPlan.documents] : [],
            createdAt: isEditing ? existingPlan.createdAt : new Date().toISOString(),
            updatedAt: isEditing ? new Date().toISOString() : undefined
        };

        try {
            for (const file of selectedFiles) {
                const savedDocument = await saveJobPlanDocument(jobPlanId, file);
                savedDocuments.push(savedDocument);
            }
            updatedValues.documents.push(...savedDocuments);

            if (isEditing) {
                Object.assign(existingPlan, updatedValues);
            } else {
                jobPlans.push(updatedValues);
            }

            try {
                saveJobPlans();
            } catch (storageError) {
                if (isEditing) Object.assign(existingPlan, previousPlan);
                else jobPlans.pop();
                throw storageError;
            }

            jobPlanForm.reset();
            resetJobPlanEditMode();
            displayJobPlans();
            alert(isEditing ? "Job Plan updated successfully!" : "Job Plan and documents saved successfully!");

        } catch (error) {
            console.error("Job Plan save/update error:", error);
            for (const document of savedDocuments) {
                try { await deleteJobPlanDocument(document.id); }
                catch (cleanupError) { console.error(cleanupError); }
            }
            alert("Failed to save Job Plan. Please check browser storage and try again.");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = editingJobPlanIndex === null ? "Save Job Plan" : "Update Job Plan";
        }
    });

    jobPlanForm.addEventListener("reset", function() {
        // Native form reset runs after this event; clear edit state immediately.
        editingJobPlanIndex = null;
        const submitButton = jobPlanForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.textContent = "Save Job Plan";
    });
}

/* ==========================================
   13. DOCUMENT VIEWER MANAGEMENT
========================================== */

let currentViewerURL = null;
let currentViewerFile = null;


// OPEN DOCUMENT VIEWER
async function openJobPlanDocument(documentId) {

    try {

        const fileRecord = await getJobPlanDocument(documentId);

        if (!fileRecord || !fileRecord.blob) {
            alert("Document not found in storage.");
            return;
        }

        // Create document URL
        if (currentViewerURL) {
            URL.revokeObjectURL(currentViewerURL);
            currentViewerURL = null;
        }

        currentViewerURL = URL.createObjectURL(
            fileRecord.blob
        );

        currentViewerFile = fileRecord;

        // Get viewer elements
        const modal = document.getElementById(
            "documentViewerModal"
        );

        const content = document.getElementById(
            "documentViewerContent"
        );

        const name = document.getElementById(
            "viewerDocumentName"
        );

        const size = document.getElementById(
            "viewerDocumentSize"
        );

        const downloadButton = document.getElementById(
            "viewerDownloadButton"
        );

        // Check HTML elements
        if (
            !modal ||
            !content ||
            !name ||
            !size ||
            !downloadButton
        ) {
            throw new Error(
                "Document Viewer HTML elements were not found."
            );
        }

        // Display file information
        name.textContent = fileRecord.name;

        size.textContent =
            (fileRecord.size / (1024 * 1024)).toFixed(2) +
            " MB";

        content.innerHTML = "";

        // Detect file extension
        const extension = fileRecord.name
            .split(".")
            .pop()
            .toLowerCase();

        const fileType = (
            fileRecord.type || ""
        ).toLowerCase();


        // PDF PREVIEW
        if (
            fileType === "application/pdf" ||
            extension === "pdf"
        ) {

            const iframe = document.createElement("iframe");

            iframe.src = currentViewerURL;

            iframe.title = fileRecord.name;

            content.appendChild(iframe);

        }


        // IMAGE PREVIEW
        else if (
            fileType.startsWith("image/") ||
            ["jpg", "jpeg", "png"].includes(extension)
        ) {

            const image = document.createElement("img");

            image.src = currentViewerURL;

            image.alt = fileRecord.name;

            content.appendChild(image);

        }


        // OTHER FILE FORMATS
        else {

            const message = document.createElement("div");

            message.className = "document-viewer-message";

            message.innerHTML = `
                <h3>Preview Not Available</h3>
                <p>This document format cannot be previewed directly.</p>
                <p>Please use the Download button.</p>
            `;

            content.appendChild(message);

        }


        // DOWNLOAD BUTTON
        downloadButton.onclick = function() {

            if (!currentViewerFile || !currentViewerURL) {
                alert("Document is not available.");
                return;
            }

            const link = document.createElement("a");

            link.href = currentViewerURL;

            link.download = currentViewerFile.name;

            document.body.appendChild(link);

            link.click();

            link.remove();

        };


        // Show viewer
        modal.style.display = "block";

    } catch (error) {

        console.error("DOCUMENT VIEWER ERROR:", error);

        // Clean up viewer state if loading fails.
        if (currentViewerURL) {
            URL.revokeObjectURL(currentViewerURL);
            currentViewerURL = null;
        }

        currentViewerFile = null;

        const content = document.getElementById(
            "documentViewerContent"
        );

        const modal = document.getElementById(
            "documentViewerModal"
        );

        if (content) {
            content.innerHTML = "";
        }

        if (modal) {
            modal.style.display = "none";
        }

        alert(
            "Unable to load document: " +
            (error && error.message ? error.message : "Unknown error")
        );

    }

}


// CLOSE DOCUMENT VIEWER
function closeJobPlanDocumentViewer() {

    const modal = document.getElementById(
        "documentViewerModal"
    );

    const content = document.getElementById(
        "documentViewerContent"
    );

    if (modal) {
        modal.style.display = "none";
    }

    if (content) {
        content.innerHTML = "";
    }

    if (currentViewerURL) {

        URL.revokeObjectURL(currentViewerURL);

        currentViewerURL = null;

    }

    currentViewerFile = null;

}


// CLOSE BUTTON
const closeViewerButton = document.getElementById(
    "closeDocumentViewer"
);

if (closeViewerButton) {

    closeViewerButton.addEventListener(
        "click",
        closeJobPlanDocumentViewer
    );

}


// CLOSE WHEN CLICKING OUTSIDE
const viewerModal = document.getElementById(
    "documentViewerModal"
);

if (viewerModal) {

    viewerModal.addEventListener(
        "click",
        function(event) {

            if (event.target === viewerModal) {

                closeJobPlanDocumentViewer();

            }

        }
    );

}


// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        const modal = document.getElementById(
            "documentViewerModal"
        );

        if (modal && modal.style.display === "block") {

            closeJobPlanDocumentViewer();

        }

    }

});


// 14. Menghapus satu dokumen dari Job Plan
async function removeJobPlanDocument(jobPlanId, documentId) {
    if (!confirm("Delete this document?")) return;

    const plan = jobPlans.find(item => item.id === jobPlanId);

    if (!plan) return;

    try {
        await deleteJobPlanDocument(documentId);

        plan.documents = plan.documents.filter(
            doc => doc.id !== documentId
        );

        saveJobPlans();
        displayJobPlans();

        alert("Document deleted successfully.");

    } catch (error) {
        console.error(error);
        alert("Failed to delete document.");
    }
}

// 15. Menghapus Job Plan beserta semua dokumennya
async function deleteJobPlan(index) {
    const plan = jobPlans[index];

    if (!plan) return;

    if (!confirm("Delete this Job Plan and all its documents?")) {
        return;
    }

    const previousPlans = [...jobPlans];

    try {
        await deleteAllJobPlanDocuments(plan.id);

        jobPlans.splice(index, 1);

        try {
            saveJobPlans();
        } catch (storageError) {
            jobPlans = previousPlans;
            throw storageError;
        }

        displayJobPlans();
        alert("Job Plan deleted successfully.");

    } catch (error) {
        console.error(error);
        alert("Failed to delete Job Plan.");
    }
}



// 17. Menampilkan detail lengkap Job Plan tanpa mengubah data tersimpan
function showJobPlanDetail(index) {
    const plan = jobPlans[index];
    if (!plan) {
        alert("Job Plan not found.");
        return;
    }

    let modal = document.getElementById("jobPlanDetailModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "jobPlanDetailModal";
        modal.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;";

        const panel = document.createElement("div");
        panel.style.cssText = "background:#fff;color:#202938;width:min(760px,100%);max-height:90vh;overflow:auto;border-radius:12px;padding:24px;box-sizing:border-box;box-shadow:0 12px 40px rgba(0,0,0,.3);";

        const header = document.createElement("div");
        header.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid #ddd;padding-bottom:12px;margin-bottom:16px;";
        const heading = document.createElement("h2");
        heading.id = "jobPlanDetailHeading";
        heading.textContent = "Job Plan Detail";
        heading.style.margin = "0";
        const close = document.createElement("button");
        close.type = "button";
        close.textContent = "Close";
        close.style.cssText = "background:#c94343;color:#fff;border:0;border-radius:6px;padding:9px 14px;cursor:pointer;";
        close.addEventListener("click", () => { modal.style.display = "none"; });
        header.append(heading, close);

        const details = document.createElement("div");
        details.id = "jobPlanDetailContent";
        panel.append(header, details);
        modal.appendChild(panel);
        modal.addEventListener("click", event => {
            if (event.target === modal) modal.style.display = "none";
        });
        document.body.appendChild(modal);
    }

    const content = document.getElementById("jobPlanDetailContent");
    content.innerHTML = "";
    const fields = [
        ["Job Plan ID", plan.id],
        ["Job Plan Title", plan.title],
        ["Project Name", plan.project],
        ["Work Location", plan.location],
        ["Work Category", plan.category],
        ["Job Description", plan.description],
        ["Start Date", plan.startDate],
        ["Target Completion Date", plan.endDate],
        ["Total Manpower", plan.manpower],
        ["Supervisor", plan.supervisor],
        ["Required Materials", plan.materials],
        ["Required Equipment", plan.equipment],
        ["Status", plan.status]
    ];

    fields.forEach(([label, value]) => {
        const item = document.createElement("div");
        item.style.cssText = "display:grid;grid-template-columns:minmax(145px,1fr) 2fr;gap:12px;padding:10px 0;border-bottom:1px solid #eee;white-space:pre-wrap;";
        const name = document.createElement("strong");
        name.textContent = label;
        const text = document.createElement("span");
        text.textContent = value === undefined || value === null || value === "" ? "-" : String(value);
        item.append(name, text);
        content.appendChild(item);
    });

    const docsHeading = document.createElement("h3");
    docsHeading.textContent = "Engineering Documents";
    docsHeading.style.marginTop = "20px";
    content.appendChild(docsHeading);

    const documents = Array.isArray(plan.documents) ? plan.documents : [];
    if (documents.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No documents attached.";
        content.appendChild(empty);
    } else {
        const list = document.createElement("ul");
        documents.forEach(doc => {
            const entry = document.createElement("li");
            entry.textContent = doc.name || "Unnamed document";
            list.appendChild(entry);
        });
        content.appendChild(list);
    }

    modal.style.display = "flex";
}


// 16. Menampilkan data saat halaman dibuka
displayJobPlans();

// Migrate old Base64 Project/Service photos after all data functions are ready.
migrateLegacyProjectServiceImages();
