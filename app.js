// Static seed employee dataset for QA testing
const initialEmployees = [
  {
    id: "EMP-101",
    name: "Aarav Mehta",
    email: "aarav.mehta.senior.engineering@employeehub-corp.example.com",
    phone: "+1 555-0101",
    department: "Engineering",
    role: "Senior Frontend Engineer",
    salary: 105000,
    joinDate: "2022-03-14",
    status: "Active",
    emergencyContact: "Rhea Mehta (+1 555-9101)"
  },
  {
    id: "EMP-102",
    name: "Maya Patel",
    email: "maya.patel@employeehub-corp.example.com",
    phone: "+1 555-0102",
    department: "Human Resources",
    role: "HR Business Partner",
    salary: 78000,
    joinDate: "2021-07-01",
    status: "Active",
    emergencyContact: "Dev Patel (+1 555-9102)"
  },
  {
    id: "EMP-103",
    name: "Liam O'Connor",
    email: "liam.oconnor@employeehub-corp.example.com",
    phone: "+1 555-0103",
    department: "Marketing",
    role: "Growth Lead",
    salary: 86000,
    joinDate: "2023-01-19",
    status: "On Leave",
    emergencyContact: "Nora O'Connor (+1 555-9103)"
  },
  {
    id: "EMP-104",
    name: "Sofia Rodriguez",
    email: "sofia.rodriguez.finance.ops@employeehub-corp.example.com",
    phone: "+1 555-0104",
    department: "Finance",
    role: "Financial Analyst",
    salary: 72000,
    joinDate: "2020-11-09",
    status: "Active",
    emergencyContact: "Carlos Rodriguez (+1 555-9104)"
  },
  {
    id: "EMP-105",
    name: "Noah Kim",
    email: "noah.kim@employeehub-corp.example.com",
    phone: "+1 555-0105",
    department: "Engineering",
    role: "QA Automation Engineer",
    salary: 92000,
    joinDate: "2024-02-05",
    status: "Active",
    emergencyContact: "Jina Kim (+1 555-9105)"
  },
  {
    id: "EMP-106",
    name: "Emma Watson",
    email: "emma.watson@employeehub-corp.example.com",
    phone: "+1 555-0106",
    department: "Operations",
    role: "Operations Manager",
    salary: 88000,
    joinDate: "2019-06-22",
    status: "Inactive",
    emergencyContact: "Luke Watson (+1 555-9106)"
  },
  {
    id: "EMP-107",
    name: "Rohan Sharma",
    email: "rohan.sharma@employeehub-corp.example.com",
    phone: "+1 555-0107",
    department: "Engineering",
    role: "Backend Developer",
    salary: 52000,
    joinDate: "2024-08-12",
    status: "Active",
    emergencyContact: "Ananya Sharma (+1 555-9107)"
  },
  {
    id: "EMP-108",
    name: "Chloe Bennett",
    email: "chloe.bennett@employeehub-corp.example.com",
    phone: "+1 555-0108",
    department: "Marketing",
    role: "Content Strategist",
    salary: 64000,
    joinDate: "2023-09-03",
    status: "Active",
    emergencyContact: "Owen Bennett (+1 555-9108)"
  },
  {
    id: "EMP-109",
    name: "Ethan Brooks",
    email: "ethan.brooks@employeehub-corp.example.com",
    phone: "+1 555-0109",
    department: "Finance",
    role: "Payroll Specialist",
    salary: 61500,
    joinDate: "2022-05-18",
    status: "On Leave",
    emergencyContact: "Grace Brooks (+1 555-9109)"
  },
  {
    id: "EMP-110",
    name: "Zara Ali",
    email: "zara.ali@employeehub-corp.example.com",
    phone: "+1 555-0110",
    department: "Human Resources",
    role: "Talent Acquisition Lead",
    salary: 81000,
    joinDate: "2021-10-27",
    status: "Active",
    emergencyContact: "Omar Ali (+1 555-9110)"
  }
];

let employees = [...initialEmployees];
let filteredEmployees = [...employees];
let editingEmployeeId = null;
let pendingDeleteFilteredIndex = null;
let sortState = { key: "id", asc: true };

// DOM References
const tbody = document.getElementById("employee-tbody");
const recordCount = document.getElementById("record-count");
const searchInput = document.getElementById("search-input");
const deptFilter = document.getElementById("filter-department");
const statusFilter = document.getElementById("filter-status");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const exportCsvBtn = document.getElementById("export-csv-btn");
const addEmployeeBtn = document.getElementById("add-employee-btn");

const kpiActive = document.getElementById("kpi-active");
const kpiLeave = document.getElementById("kpi-leave");
const kpiDepartments = document.getElementById("kpi-departments");
const kpiPayroll = document.getElementById("kpi-payroll");

const employeeModal = document.getElementById("employee-modal");
const modalTitle = document.getElementById("modal-title");
const employeeForm = document.getElementById("employee-form");
const errorBanner = document.getElementById("form-error-banner");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const clearFormBtn = document.getElementById("clear-form-btn");

const empIdInput = document.getElementById("emp-id");
const empNameInput = document.getElementById("emp-name");
const empEmailInput = document.getElementById("emp-email");
const empPhoneInput = document.getElementById("emp-phone");
const empDeptInput = document.getElementById("emp-department");
const empRoleInput = document.getElementById("emp-role");
const empSalaryInput = document.getElementById("emp-salary");
const empJoinDateInput = document.getElementById("emp-join-date");
const empStatusInput = document.getElementById("emp-status");
const empEmergencyInput = document.getElementById("emp-emergency");

const deleteModal = document.getElementById("delete-modal");
const deleteMessage = document.getElementById("delete-message");
const cancelDeleteBtn = document.getElementById("cancel-delete-btn");
const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

const toast = document.getElementById("toast");

let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function populateDepartmentFilter() {
  const depts = [...new Set(employees.map((e) => e.department))].sort();
  const current = deptFilter.value || "All";
  deptFilter.innerHTML = `<option value="All">All Departments</option>`;
  depts.forEach((dept) => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    deptFilter.appendChild(opt);
  });
  deptFilter.value = depts.includes(current) ? current : "All";
}

function updateKPIs() {
  // VAL-19: Counts ALL employees instead of filtering only status === "Active"
  kpiActive.textContent = employees.length;

  const leaveCount = employees.filter((e) => e.status === "On Leave").length;
  kpiLeave.textContent = leaveCount;

  const deptCount = new Set(employees.map((e) => e.department)).size;
  kpiDepartments.textContent = deptCount;

  const monthlyPayroll = Math.round(
    employees.reduce((sum, e) => sum + Number(e.salary || 0), 0) / 12
  );
  kpiPayroll.textContent = "$" + monthlyPayroll.toLocaleString();
}

function getStatusBadgeClass(status) {
  if (status === "Active") return "status-badge status-active";
  if (status === "On Leave") return "status-badge status-on-leave";
  return "status-badge status-inactive";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function applyFiltersAndSort() {
  const query = searchInput.value.trim().toLowerCase();
  const dept = deptFilter.value;
  const status = statusFilter.value;

  filteredEmployees = employees.filter((emp) => {
    // VAL-16: Search ignores Employee ID even though placeholder promises ID search
    const matchesQuery =
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query);

    const matchesDept = dept === "All" || emp.department === dept;
    const matchesStatus = status === "All" || emp.status === status;

    return matchesQuery && matchesDept && matchesStatus;
  });

  filteredEmployees.sort((a, b) => {
    const key = sortState.key;
    // VAL-18: Salary is sorted alphabetically as a string instead of numerically
    const valA = String(a[key] ?? "").toLowerCase();
    const valB = String(b[key] ?? "").toLowerCase();
    if (valA < valB) return sortState.asc ? -1 : 1;
    if (valA > valB) return sortState.asc ? 1 : -1;
    return 0;
  });

  renderTable();
  updateKPIs();
  renderSecondaryViews();
}

function renderTable() {
  tbody.innerHTML = "";

  if (filteredEmployees.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center; padding: 28px; color: #64748b;">
          No employee records found matching your criteria.
        </td>
      </tr>
    `;
    recordCount.textContent = "Showing 0 employees";
    return;
  }

  filteredEmployees.forEach((emp, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${escapeHtml(emp.id)}</strong></td>
      <td>${escapeHtml(emp.name)}</td>
      <td class="email-cell">${escapeHtml(emp.email)}</td>
      <td>${escapeHtml(emp.department)}</td>
      <td>${escapeHtml(emp.role)}</td>
      <td class="salary-cell">$${Number(emp.salary).toLocaleString()}</td>
      <td>${escapeHtml(emp.joinDate)}</td>
      <td><span class="${getStatusBadgeClass(emp.status)}">${escapeHtml(emp.status)}</span></td>
      <td class="actions-cell">
        <button type="button" class="action-btn edit-btn" data-id="${escapeHtml(emp.id)}">Edit</button>
        <button type="button" class="action-btn delete-btn" data-filtered-index="${idx}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  recordCount.textContent = `Showing ${filteredEmployees.length} of ${employees.length} employees`;
}

function renderSecondaryViews() {
  // Dashboard summary
  const dashboardSummary = document.getElementById("dashboard-summary");
  if (dashboardSummary) {
    const total = employees.length;
    const active = employees.filter((e) => e.status === "Active").length;
    const leave = employees.filter((e) => e.status === "On Leave").length;
    const inactive = employees.filter((e) => e.status === "Inactive").length;
    dashboardSummary.innerHTML = `
      <div class="summary-card"><strong>${total}</strong><span class="muted">Total Records</span></div>
      <div class="summary-card"><strong>${active}</strong><span class="muted">Active Staff</span></div>
      <div class="summary-card"><strong>${leave}</strong><span class="muted">On Leave</span></div>
      <div class="summary-card"><strong>${inactive}</strong><span class="muted">Inactive Staff</span></div>
    `;
  }

  // Departments grid
  const deptGrid = document.getElementById("departments-grid");
  if (deptGrid) {
    const grouped = {};
    employees.forEach((emp) => {
      if (!grouped[emp.department]) {
        grouped[emp.department] = { count: 0, budget: 0 };
      }
      grouped[emp.department].count += 1;
      grouped[emp.department].budget += Number(emp.salary || 0);
    });
    deptGrid.innerHTML = "";
    Object.entries(grouped).forEach(([dept, info], idx) => {
      const card = document.createElement("div");
      // UI-20: Second card gets broken border-radius and oversized shadow
      card.className = idx === 1 ? "dept-card dept-card-bug" : "dept-card";
      card.innerHTML = `
        <h3>${escapeHtml(dept)}</h3>
        <p class="muted" style="margin:0 0 6px;">${info.count} Employees</p>
        <strong>$${info.budget.toLocaleString()} / yr</strong>
      `;
      deptGrid.appendChild(card);
    });
  }

  // Attendance table
  const attendanceBody = document.getElementById("attendance-tbody");
  if (attendanceBody) {
    attendanceBody.innerHTML = employees
      .slice(0, 8)
      .map((emp, idx) => {
        const checkIn = emp.status === "Active" ? `09:0${idx} AM` : "—";
        const checkOut = emp.status === "Active" ? `05:3${idx} PM` : "—";
        return `
          <tr>
            <td>${escapeHtml(emp.name)}</td>
            <td>${escapeHtml(emp.department)}</td>
            <td>${checkIn}</td>
            <td>${checkOut}</td>
            <td><span class="${getStatusBadgeClass(emp.status)}">${escapeHtml(emp.status)}</span></td>
          </tr>
        `;
      })
      .join("");
  }
}

// Navigation Tabs
document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.dataset.view;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.hidden = sec.id !== `view-${target}`;
    });

    const titleMap = {
      dashboard: ["Dashbord", "High-level workforce metrics and summary"],
      employees: ["Emplyee Directory", "Manage, track, and orgnize your companys workforce data"],
      departments: ["Departmants", "Department headcount and annual payroll budgets"],
      attendance: ["Attandance", "Daily employee check-in and check-out logs"],
      settings: ["Setings", "Workspace preferences and report options"]
    };
    document.getElementById("page-title").textContent = titleMap[target][0];
    document.getElementById("page-subtitle").textContent = titleMap[target][1];
  });
});

// Notification button
document.getElementById("notif-btn").addEventListener("click", () => {
  showToast("No new notifications.");
});

// Search & Filter Events
searchInput.addEventListener("input", applyFiltersAndSort);
deptFilter.addEventListener("change", applyFiltersAndSort);
statusFilter.addEventListener("change", applyFiltersAndSort);

resetFiltersBtn.addEventListener("click", () => {
  // VAL-15: Fails to clear searchInput value
  deptFilter.value = "All";
  statusFilter.value = "All";
  applyFiltersAndSort();
  showToast("Filters reset.");
});

// Column Sorting
document.querySelectorAll("th.sortable").forEach((th) => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (sortState.key === key) {
      sortState.asc = !sortState.asc;
    } else {
      sortState.key = key;
      sortState.asc = true;
    }
    applyFiltersAndSort();
  });
});

// Export CSV
exportCsvBtn.addEventListener("click", () => {
  const headers = ["ID", "Name", "Email", "Phone", "Department", "Designation", "Salary", "Join Date", "Status"];
  const rows = filteredEmployees.map((e) => [
    e.id,
    `"${e.name.replace(/"/g, '""')}"`,
    e.email,
    e.phone,
    e.department,
    `"${e.role.replace(/"/g, '""')}"`,
    e.salary,
    e.joinDate,
    e.status
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "employees.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV exported.");
});

// Open Add Modal
addEmployeeBtn.addEventListener("click", () => {
  editingEmployeeId = null;
  modalTitle.textContent = "Register New Emplyee";
  // VAL-13: Intentionally does NOT reset errorBanner hidden state here!
  empIdInput.value = `EMP-${111 + employees.length}`;
  empNameInput.value = "";
  empEmailInput.value = "";
  empPhoneInput.value = "";
  empDeptInput.value = "-- Select Department --";
  empRoleInput.value = "";
  empSalaryInput.value = "";
  empJoinDateInput.value = "";
  empStatusInput.value = "Active";
  empEmergencyInput.value = "";
  employeeModal.showModal();
});

// Clear Form button
clearFormBtn.addEventListener("click", () => {
  // VAL-17: Fails to clear Email and Salary inputs
  empIdInput.value = "";
  empNameInput.value = "";
  empPhoneInput.value = "";
  empDeptInput.value = "-- Select Department --";
  empRoleInput.value = "";
  empJoinDateInput.value = "";
  empStatusInput.value = "Active";
  empEmergencyInput.value = "";
});

// Close Modal handlers
closeModalBtn.addEventListener("click", () => employeeModal.close());
cancelModalBtn.addEventListener("click", () => employeeModal.close());

// Submit Add / Edit Form with deliberate validation gaps
employeeForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const errors = [];
  const id = empIdInput.value.trim();
  const name = empNameInput.value.trim();
  const email = empEmailInput.value.trim();
  const phone = empPhoneInput.value.trim();
  const department = empDeptInput.value; // VAL-12: placeholder accepted
  const role = empRoleInput.value.trim();
  const salaryRaw = empSalaryInput.value.trim(); // VAL-07 & VAL-08: negative/zero/decimals allowed
  const joinDate = empJoinDateInput.value; // VAL-09 & VAL-10: future & 1900 dates allowed
  const status = empStatusInput.value;
  const emergencyContact = empEmergencyInput.value.trim(); // VAL-11: not checked even though marked *

  if (!id) errors.push("Employee ID is required.");
  // VAL-01 & VAL-02: No character restriction, min length, or max length check
  if (!name) errors.push("Full Name is required.");
  // VAL-03: Weak email check (only checks "@")
  // VAL-04: No duplicate email check
  if (!email || !email.includes("@")) {
    errors.push("Please enter a valid work email address.");
  }
  // VAL-05: No duplicate Employee ID check
  // VAL-06: Only checks phone is non-empty (allows letters & short strings)
  if (!phone) errors.push("Phone Number is required.");
  if (!role) errors.push("Designation is required.");
  if (salaryRaw === "") errors.push("Salary is required.");
  if (!joinDate) errors.push("Joining Date is required.");

  if (errors.length > 0) {
    errorBanner.textContent = errors.join(" ");
    errorBanner.hidden = false;
    return;
  }

  // Clear banner only on successful save
  errorBanner.hidden = true;
  errorBanner.textContent = "";

  const record = {
    id,
    name,
    email,
    phone,
    department,
    role,
    salary: Number(salaryRaw),
    joinDate,
    status,
    emergencyContact
  };

  if (editingEmployeeId !== null) {
    const idx = employees.findIndex((emp) => emp.id === editingEmployeeId);
    if (idx !== -1) {
      employees[idx] = record;
      showToast(`Updated ${record.name}.`);
    }
  } else {
    employees.push(record);
    showToast(`Added ${record.name}.`);
  }

  populateDepartmentFilter();
  applyFiltersAndSort();
  employeeModal.close();
});

// Table Row Actions (Edit & Delete)
tbody.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  if (editBtn) {
    const id = editBtn.dataset.id;
    const emp = employees.find((item) => item.id === id);
    if (!emp) return;

    editingEmployeeId = emp.id;
    modalTitle.textContent = "Edit Employee";
    empIdInput.value = emp.id;
    empNameInput.value = emp.name;
    empEmailInput.value = emp.email;
    empPhoneInput.value = emp.phone;
    empDeptInput.value = emp.department;
    empRoleInput.value = emp.role;
    empSalaryInput.value = emp.salary;
    empJoinDateInput.value = emp.joinDate;
    // VAL-14: Always resets Status dropdown to "Active" when opening Edit modal
    empStatusInput.value = "Active";
    empEmergencyInput.value = emp.emergencyContact || "";
    employeeModal.showModal();
    return;
  }

  const deleteBtn = e.target.closest(".delete-btn");
  if (deleteBtn) {
    pendingDeleteFilteredIndex = Number(deleteBtn.dataset.filteredIndex);
    const target = filteredEmployees[pendingDeleteFilteredIndex];
    if (!target) return;
    deleteMessage.textContent = `Are you sure you want to remove ${target.name} (${target.id})?`;
    deleteModal.showModal();
  }
});

cancelDeleteBtn.addEventListener("click", () => {
  pendingDeleteFilteredIndex = null;
  deleteModal.close();
});

confirmDeleteBtn.addEventListener("click", () => {
  if (pendingDeleteFilteredIndex !== null) {
    // VAL-20: Deletes using the filtered table index against the master `employees` array!
    const removed = employees.splice(pendingDeleteFilteredIndex, 1)[0];
    if (removed) {
      showToast(`Deleted ${removed.name}.`);
    }
    pendingDeleteFilteredIndex = null;
    populateDepartmentFilter();
    applyFiltersAndSort();
  }
  deleteModal.close();
});

// Initialize
populateDepartmentFilter();
applyFiltersAndSort();
