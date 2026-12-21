// Administrator module validation and live DOM updates (Sk mahin)

// Show a red error message below an input field
function showError(inputEl, message) {
  if (!inputEl) {
    return;
  }

  let group = inputEl.closest(".form-group");
  if (!group) {
    group = inputEl.parentElement;
  }

  const oldErr = group.querySelector(".error-msg");
  if (oldErr) {
    oldErr.remove();
  }

  inputEl.classList.add("input-error");

  const err = document.createElement("p");
  err.className = "error-msg";
  err.textContent = message;
  group.appendChild(err);
}

// Remove all error messages and red borders in a form
function clearErrors(form) {
  const errors = form.querySelectorAll(".error-msg");
  for (let i = 0; i < errors.length; i++) {
    errors[i].remove();
  }

  const badInputs = form.querySelectorAll(".input-error");
  for (let j = 0; j < badInputs.length; j++) {
    badInputs[j].classList.remove("input-error");
  }
}

// Simple email check (must have @ and . in the right order)
function isValidEmail(email) {
  const atPos = email.indexOf("@");
  const dotPos = email.lastIndexOf(".");

  if (atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1) {
    return true;
  }
  return false;
}

// Password check: 8+ chars with upper, lower, digit, and symbol
function isStrongPassword(password) {
  if (password.length < 8) {
    return false;
  }

  let hasUpper = false;
  let hasLower = false;
  let hasDigit = false;
  let hasSymbol = false;

  for (let i = 0; i < password.length; i++) {
    const ch = password.charAt(i);
    if (ch >= "A" && ch <= "Z") {
      hasUpper = true;
    } else if (ch >= "a" && ch <= "z") {
      hasLower = true;
    } else if (ch >= "0" && ch <= "9") {
      hasDigit = true;
    } else {
      hasSymbol = true;
    }
  }

  if (hasUpper && hasLower && hasDigit && hasSymbol) {
    return true;
  }
  return false;
}

// Get the value of the selected radio button by name
function getCheckedRadio(form, name) {
  const radios = form.querySelectorAll('input[name="' + name + '"]');
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

// Choose badge color class based on status text
function getStatusTagClass(status) {
  if (status === "Active" || status === "Selected") {
    return "tag-green";
  } else if (status === "Shortlisted") {
    return "tag-blue";
  } else if (status === "Pending" || status === "Under Review") {
    return "tag-yellow";
  } else if (status === "Blocked" || status === "Rejected" || status === "Deleted") {
    return "tag-red";
  } else {
    return "tag-gray";
  }
}

// Remove an option from a select dropdown when a row is deleted
function removeSelectOption(selectId, value) {
  const selectEl = document.getElementById(selectId);
  if (!selectEl) {
    return;
  }

  for (let i = 0; i < selectEl.options.length; i++) {
    if (selectEl.options[i].value === value) {
      selectEl.remove(i);
      break;
    }
  }
}

// When user clicks Manage/Verify/Review/Update in a table row, pre-select that ID
function setupRowSelectLinks(tbodyId, selectId, idCellIndex) {
  const tbody = document.getElementById(tbodyId);
  const selectEl = document.getElementById(selectId);
  if (!tbody || !selectEl) {
    return;
  }

  const links = tbody.querySelectorAll('a[href^="#"]');
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      const row = this.closest("tr");
      const idText = row.cells[idCellIndex].textContent.trim();
      for (let j = 0; j < selectEl.options.length; j++) {
        if (selectEl.options[j].value === idText) {
          selectEl.value = idText;
          break;
        }
      }
    });
  }
}

// Add optional toggle button and Delete button to a dynamic card
function addActionButtons(card, toggleLabel, doneLabel) {
  const actions = document.createElement("div");
  actions.className = "dom-item-actions";

  if (toggleLabel) {
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn btn-light btn-sm";
    toggleBtn.textContent = toggleLabel;
    toggleBtn.addEventListener("click", function () {
      if (card.classList.contains("item-reviewed")) {
        card.classList.remove("item-reviewed");
        toggleBtn.textContent = toggleLabel;
      } else {
        card.classList.add("item-reviewed");
        toggleBtn.textContent = doneLabel;
      }
    });
    actions.appendChild(toggleBtn);
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    card.remove();
  });
  actions.appendChild(deleteBtn);

  card.appendChild(actions);
}

// 1. Filter User Directory (manage_users.html)
function handleFilterUsers(event) {
  event.preventDefault();

  const searchText = document.getElementById("search-user").value.trim().toLowerCase();
  const roleVal = document.getElementById("filter-role").value;
  const statusVal = document.getElementById("filter-status").value;
  const tbody = document.getElementById("users-tbody");
  const msg = document.getElementById("user-filter-msg");
  const rows = tbody.querySelectorAll("tr");
  let visibleCount = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowText = rows[i].textContent.toLowerCase();
    const rowRole = rows[i].querySelector(".role").textContent.trim();
    const rowStatus = rows[i].querySelector(".tag").textContent.trim();

    let matchesSearch = false;
    if (searchText === "" || rowText.indexOf(searchText) !== -1) {
      matchesSearch = true;
    }

    let matchesRole = false;
    if (roleVal === "all" || rowRole === roleVal) {
      matchesRole = true;
    }

    let matchesStatus = false;
    if (statusVal === "all" || rowStatus === statusVal) {
      matchesStatus = true;
    }

    if (matchesSearch && matchesRole && matchesStatus) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }

  msg.textContent = "Showing " + visibleCount + " user(s).";
}

// 2. Update User Status (manage_users.html)
function handleUpdateUserStatus(event) {
  event.preventDefault();

  const form = document.getElementById("admin-user-status-form");
  clearErrors(form);

  const userSelect = document.getElementById("user-select");
  if (userSelect.options.length === 0) {
    showError(userSelect, "No users available to update.");
    return;
  }

  const userId = userSelect.value;
  const action = getCheckedRadio(form, "action");
  const notesEl = document.getElementById("user-notes");
  const notes = notesEl.value.trim();

  if (notes === "") {
    showError(notesEl, "Notes cannot be empty.");
    return;
  } else if (notes.length < 10) {
    showError(notesEl, "Notes must be at least 10 characters.");
    return;
  }

  let newStatus = "Active";
  if (action === "block") {
    newStatus = "Blocked";
  } else if (action === "delete") {
    newStatus = "Deleted";
  }

  const tbody = document.getElementById("users-tbody");
  const rows = tbody.querySelectorAll("tr");
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].cells[0].textContent.trim() === userId) {
      if (action === "delete") {
        rows[i].remove();
        removeSelectOption("user-select", userId);
      } else {
        const tag = rows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  const logBox = document.getElementById("user-status-log");
  const card = document.createElement("div");
  card.className = "dom-item";

  const head = document.createElement("div");
  head.className = "dom-item-head";

  const title = document.createElement("strong");
  title.textContent = userId + " - " + newStatus;

  const badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(newStatus);
  badge.textContent = newStatus;

  head.appendChild(title);
  head.appendChild(badge);

  const noteP = document.createElement("p");
  noteP.textContent = "Admin Note: " + notes;

  card.appendChild(head);
  card.appendChild(noteP);
  addActionButtons(card, "Mark Reviewed", "Reviewed");
  logBox.appendChild(card);

  form.reset();
}

// 3. Filter Admin Jobs (manage_jobs.html)
function handleFilterAdminJobs(event) {
  event.preventDefault();

  const searchText = document.getElementById("search-job").value.trim().toLowerCase();
  const catVal = document.getElementById("filter-category").value;
  const statusVal = document.getElementById("filter-job-status").value;
  const tbody = document.getElementById("admin-jobs-tbody");
  const msg = document.getElementById("admin-job-filter-msg");
  const rows = tbody.querySelectorAll("tr");
  let visibleCount = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowText = rows[i].textContent.toLowerCase();
    const rowCategory = rows[i].cells[1].querySelector(".sub-text").textContent.trim();
    const rowStatus = rows[i].querySelector(".tag").textContent.trim();

    let matchesSearch = false;
    if (searchText === "" || rowText.indexOf(searchText) !== -1) {
      matchesSearch = true;
    }

    let matchesCat = false;
    if (catVal === "all" || rowCategory === catVal) {
      matchesCat = true;
    }

    let matchesStatus = false;
    if (statusVal === "all" || rowStatus === statusVal) {
      matchesStatus = true;
    }

    if (matchesSearch && matchesCat && matchesStatus) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }

  msg.textContent = "Showing " + visibleCount + " job post(s).";
}

// 4. Review Job Post (manage_jobs.html)
function handleReviewJob(event) {
  event.preventDefault();

  const form = document.getElementById("admin-job-review-form");
  clearErrors(form);

  const jobSelect = document.getElementById("job-select");
  if (jobSelect.options.length === 0) {
    showError(jobSelect, "No jobs available to review.");
    return;
  }

  const jobId = jobSelect.value;
  const newStatus = getCheckedRadio(form, "status");
  const notesEl = document.getElementById("job-notes");
  const notes = notesEl.value.trim();

  if (notes === "") {
    showError(notesEl, "Review notes cannot be empty.");
    return;
  } else if (notes.length < 10) {
    showError(notesEl, "Review notes must be at least 10 characters.");
    return;
  }

  let displayStatus = newStatus;
  if (newStatus === "Delete") {
    displayStatus = "Deleted";
  }

  const tbody = document.getElementById("admin-jobs-tbody");
  const rows = tbody.querySelectorAll("tr");
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].cells[0].textContent.trim() === jobId) {
      if (newStatus === "Delete") {
        rows[i].remove();
        removeSelectOption("job-select", jobId);
      } else {
        const tag = rows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  const logBox = document.getElementById("job-review-log");
  const card = document.createElement("div");
  card.className = "dom-item";

  const head = document.createElement("div");
  head.className = "dom-item-head";

  const title = document.createElement("strong");
  title.textContent = jobId + " - " + displayStatus;

  const badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(displayStatus);
  badge.textContent = displayStatus;

  head.appendChild(title);
  head.appendChild(badge);

  const noteP = document.createElement("p");
  noteP.textContent = "Notes: " + notes;

  card.appendChild(head);
  card.appendChild(noteP);
  addActionButtons(card, "Mark Reviewed", "Reviewed");
  logBox.appendChild(card);

  form.reset();
}

// 5. Filter Applications (manage_applications.html)
function handleFilterAdminApps(event) {
  event.preventDefault();

  const searchText = document.getElementById("search-app").value.trim().toLowerCase();
  const statusVal = document.getElementById("filter-app-status").value;
  const tbody = document.getElementById("admin-apps-tbody");
  const msg = document.getElementById("admin-app-filter-msg");
  const rows = tbody.querySelectorAll("tr");
  let visibleCount = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowText = rows[i].textContent.toLowerCase();
    const rowStatus = rows[i].querySelector(".tag").textContent.trim();

    let matchesSearch = false;
    if (searchText === "" || rowText.indexOf(searchText) !== -1) {
      matchesSearch = true;
    }

    let matchesStatus = false;
    if (statusVal === "all" || rowStatus === statusVal) {
      matchesStatus = true;
    }

    if (matchesSearch && matchesStatus) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }

  msg.textContent = "Showing " + visibleCount + " application(s).";
}

// 6. Update Application Status & Add Activity Log Row (manage_applications.html)
function handleUpdateAdminApp(event) {
  event.preventDefault();

  const form = document.getElementById("admin-app-update-form");
  clearErrors(form);

  const appSelect = document.getElementById("app-select");
  if (appSelect.options.length === 0) {
    showError(appSelect, "No applications available to update.");
    return;
  }

  const appId = appSelect.value;
  const newStatus = document.getElementById("app-status").value;
  const notesEl = document.getElementById("app-notes");
  const notes = notesEl.value.trim();

  if (notes === "") {
    showError(notesEl, "Notes cannot be empty.");
    return;
  } else if (notes.length < 10) {
    showError(notesEl, "Notes must be at least 10 characters.");
    return;
  }

  const appsTbody = document.getElementById("admin-apps-tbody");
  const appRows = appsTbody.querySelectorAll("tr");
  for (let i = 0; i < appRows.length; i++) {
    if (appRows[i].cells[0].textContent.trim() === appId) {
      if (newStatus === "Delete") {
        appRows[i].remove();
        removeSelectOption("app-select", appId);
      } else {
        const tag = appRows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  // Create a new row at the top of the Recent Activity Log table
  const logTbody = document.getElementById("activity-log-tbody");
  const tr = document.createElement("tr");

  const tdTime = document.createElement("td");
  tdTime.className = "log-time";
  tdTime.textContent = "Just now";

  const tdUser = document.createElement("td");
  const userStrong = document.createElement("strong");
  userStrong.textContent = "ADM-01";
  tdUser.appendChild(userStrong);

  const tdAction = document.createElement("td");
  const actionSpan = document.createElement("span");
  actionSpan.className = "log-action";
  if (newStatus === "Delete") {
    actionSpan.textContent = "REMOVED_APP";
  } else {
    actionSpan.textContent = "UPDATED_APP";
  }
  tdAction.appendChild(actionSpan);

  const tdTarget = document.createElement("td");
  const targetCode = document.createElement("code");
  targetCode.textContent = appId;
  tdTarget.appendChild(targetCode);

  const tdDetails = document.createElement("td");
  if (newStatus === "Delete") {
    tdDetails.textContent = "Removed application - " + notes + " ";
  } else {
    tdDetails.textContent = "Status: " + newStatus + " - " + notes + " ";
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn btn-danger btn-sm";
  removeBtn.textContent = "Delete";
  removeBtn.addEventListener("click", function () {
    tr.remove();
  });
  tdDetails.appendChild(removeBtn);

  tr.appendChild(tdTime);
  tr.appendChild(tdUser);
  tr.appendChild(tdAction);
  tr.appendChild(tdTarget);
  tr.appendChild(tdDetails);

  logTbody.insertBefore(tr, logTbody.firstChild);
  form.reset();
}

// 7. Create New User Account (account_settings.html)
function handleCreateUser(event) {
  event.preventDefault();

  const form = document.getElementById("admin-create-user-form");
  clearErrors(form);

  const nameEl = document.getElementById("new-user-name");
  const emailEl = document.getElementById("new-user-email");
  const roleEl = document.getElementById("new-user-role");
  const orgEl = document.getElementById("new-user-org");
  const passEl = document.getElementById("new-user-password");
  const confirmEl = document.getElementById("new-user-confirm");

  let isValid = true;

  if (nameEl.value.trim().length < 3) {
    showError(nameEl, "Full name must be at least 3 characters.");
    isValid = false;
  }
  if (!isValidEmail(emailEl.value.trim())) {
    showError(emailEl, "Please enter a valid email address.");
    isValid = false;
  }
  if (roleEl.value === "") {
    showError(roleEl, "Please select a role.");
    isValid = false;
  }
  if (orgEl.value.trim().length < 2) {
    showError(orgEl, "City or company is required.");
    isValid = false;
  }
  if (!isStrongPassword(passEl.value)) {
    showError(passEl, "Password needs 8+ chars with upper, lower, digit, and symbol.");
    isValid = false;
  }
  if (confirmEl.value === "" || confirmEl.value !== passEl.value) {
    showError(confirmEl, "Passwords do not match.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  const list = document.getElementById("created-users-list");
  const card = document.createElement("div");
  card.className = "dom-item";

  const head = document.createElement("div");
  head.className = "dom-item-head";

  const title = document.createElement("strong");
  title.textContent = nameEl.value.trim() + " (" + roleEl.value + ")";

  const badge = document.createElement("span");
  badge.className = "tag tag-green";
  badge.textContent = "Created";

  head.appendChild(title);
  head.appendChild(badge);

  const info = document.createElement("p");
  info.textContent = emailEl.value.trim() + " | City/Company: " + orgEl.value.trim();

  card.appendChild(head);
  card.appendChild(info);
  addActionButtons(card, "Mark Verified", "Verified");
  list.appendChild(card);

  form.reset();
}

// 8. Change Admin Password (account_settings.html)
function handleAdminPassword(event) {
  event.preventDefault();

  const form = document.getElementById("admin-password-form");
  clearErrors(form);

  const currentEl = document.getElementById("admin-current-pass");
  const newEl = document.getElementById("admin-new-pass");
  const confirmEl = document.getElementById("admin-confirm-pass");

  let isValid = true;

  if (currentEl.value === "") {
    showError(currentEl, "Current password is required.");
    isValid = false;
  } else if (currentEl.value.length < 8) {
    showError(currentEl, "Current password must be at least 8 characters.");
    isValid = false;
  }

  if (!isStrongPassword(newEl.value)) {
    showError(newEl, "New password needs 8+ chars with upper, lower, digit, and symbol.");
    isValid = false;
  } else if (newEl.value === currentEl.value) {
    showError(newEl, "New password must be different from current password.");
    isValid = false;
  }

  if (confirmEl.value === "" || confirmEl.value !== newEl.value) {
    showError(confirmEl, "Passwords do not match.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  const logBox = document.getElementById("admin-password-log");
  const card = document.createElement("div");
  card.className = "dom-item item-reviewed";

  const text = document.createElement("p");
  text.textContent = "Password updated for administrator account ADM-01.";
  card.appendChild(text);
  addActionButtons(card, "", "");
  logBox.appendChild(card);

  form.reset();
}

// Clear inline validation errors whenever a form is reset
function setupResetClear(form) {
  form.addEventListener("reset", function () {
    clearErrors(form);
  });
}

// Attach events when the page finishes loading
document.addEventListener("DOMContentLoaded", function () {
  const userFilterForm = document.getElementById("admin-user-filter-form");
  if (userFilterForm) {
    userFilterForm.addEventListener("submit", handleFilterUsers);
    userFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterUsers({ preventDefault: function () {} });
      }, 0);
    });
  }

  const userStatusForm = document.getElementById("admin-user-status-form");
  if (userStatusForm) {
    userStatusForm.addEventListener("submit", handleUpdateUserStatus);
    setupResetClear(userStatusForm);
    setupRowSelectLinks("users-tbody", "user-select", 0);
  }

  const jobFilterForm = document.getElementById("admin-job-filter-form");
  if (jobFilterForm) {
    jobFilterForm.addEventListener("submit", handleFilterAdminJobs);
    jobFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterAdminJobs({ preventDefault: function () {} });
      }, 0);
    });
  }

  const jobReviewForm = document.getElementById("admin-job-review-form");
  if (jobReviewForm) {
    jobReviewForm.addEventListener("submit", handleReviewJob);
    setupResetClear(jobReviewForm);
    setupRowSelectLinks("admin-jobs-tbody", "job-select", 0);
  }

  const appFilterForm = document.getElementById("admin-app-filter-form");
  if (appFilterForm) {
    appFilterForm.addEventListener("submit", handleFilterAdminApps);
    appFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterAdminApps({ preventDefault: function () {} });
      }, 0);
    });
  }

  const appUpdateForm = document.getElementById("admin-app-update-form");
  if (appUpdateForm) {
    appUpdateForm.addEventListener("submit", handleUpdateAdminApp);
    setupResetClear(appUpdateForm);
    setupRowSelectLinks("admin-apps-tbody", "app-select", 0);
  }

  const createUserForm = document.getElementById("admin-create-user-form");
  if (createUserForm) {
    createUserForm.addEventListener("submit", handleCreateUser);
    setupResetClear(createUserForm);
  }

  const adminPassForm = document.getElementById("admin-password-form");
  if (adminPassForm) {
    adminPassForm.addEventListener("submit", handleAdminPassword);
    setupResetClear(adminPassForm);
  }
});
