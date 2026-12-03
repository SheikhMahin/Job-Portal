// Administrator module validation and live DOM updates (Sk. Mahin Rahman)

function showError(inputEl, message) {
  if (!inputEl) {
    return;
  }
  var group = inputEl.closest(".form-group") || inputEl.parentElement;
  var oldErr = group.querySelector(".error-msg");
  if (oldErr) {
    oldErr.remove();
  }

  if (message) {
    inputEl.classList.add("input-error");
    var err = document.createElement("p");
    err.className = "error-msg";
    err.textContent = message;
    group.appendChild(err);
  } else {
    inputEl.classList.remove("input-error");
  }
}

function clearErrors(form) {
  var errors = form.querySelectorAll(".error-msg");
  for (var i = 0; i < errors.length; i++) {
    errors[i].remove();
  }
  var badInputs = form.querySelectorAll(".input-error");
  for (var j = 0; j < badInputs.length; j++) {
    badInputs[j].classList.remove("input-error");
  }
}

function isValidEmail(email) {
  var atPos = email.indexOf("@");
  var dotPos = email.lastIndexOf(".");
  return atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1;
}

function isStrongPassword(password) {
  if (password.length < 8) {
    return false;
  }
  var hasUpper = false;
  var hasLower = false;
  var hasDigit = false;
  var hasSymbol = false;

  for (var i = 0; i < password.length; i++) {
    var ch = password.charAt(i);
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
  return hasUpper && hasLower && hasDigit && hasSymbol;
}

function getCheckedRadio(form, name) {
  var radios = form.querySelectorAll('input[name="' + name + '"]');
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

function getStatusTagClass(status) {
  if (status === "Active" || status === "Selected") {
    return "tag-green";
  }
  if (status === "Shortlisted") {
    return "tag-blue";
  }
  if (status === "Pending" || status === "Under Review") {
    return "tag-yellow";
  }
  if (status === "Blocked" || status === "Rejected") {
    return "tag-red";
  }
  return "tag-gray";
}

function createActionButtons(card, toggleLabel, doneLabel) {
  var actions = document.createElement("div");
  actions.className = "dom-item-actions";

  if (toggleLabel) {
    var toggleBtn = document.createElement("button");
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

  var deleteBtn = document.createElement("button");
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
  var searchText = document.getElementById("search-user").value.trim().toLowerCase();
  var roleVal = document.getElementById("filter-role").value;
  var statusVal = document.getElementById("filter-status").value;
  var tbody = document.getElementById("users-tbody");
  var msg = document.getElementById("user-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var rowRole = rows[i].querySelector(".role").textContent.trim();
    var rowStatus = rows[i].querySelector(".tag").textContent.trim();

    var matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;
    var matchesRole = roleVal === "all" || rowRole === roleVal;
    var matchesStatus = statusVal === "all" || rowStatus === statusVal;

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
  var form = document.getElementById("admin-user-status-form");
  clearErrors(form);

  var userId = document.getElementById("user-select").value;
  var action = getCheckedRadio(form, "action");
  var notesEl = document.getElementById("user-notes");
  var notes = notesEl.value.trim();

  if (notes.length < 10) {
    showError(notesEl, "Notes must be at least 10 characters.");
    return;
  }

  var newStatus = action === "block" ? "Blocked" : action === "delete" ? "Deleted" : "Active";
  var tbody = document.getElementById("users-tbody");
  var rows = tbody.querySelectorAll("tr");

  for (var i = 0; i < rows.length; i++) {
    if (rows[i].cells[0].textContent.trim() === userId) {
      if (action === "delete") {
        rows[i].remove();
      } else {
        var tag = rows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  var logBox = document.getElementById("user-status-log");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = userId + " - " + newStatus;
  var badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(newStatus);
  badge.textContent = newStatus;
  head.appendChild(title);
  head.appendChild(badge);

  var noteP = document.createElement("p");
  noteP.textContent = "Admin Note: " + notes;

  card.appendChild(head);
  card.appendChild(noteP);
  createActionButtons(card, "Mark Reviewed", "Reviewed");
  logBox.appendChild(card);

  form.reset();
}

// 3. Filter Admin Jobs (manage_jobs.html)
function handleFilterAdminJobs(event) {
  event.preventDefault();
  var searchText = document.getElementById("search-job").value.trim().toLowerCase();
  var catVal = document.getElementById("filter-category").value;
  var statusVal = document.getElementById("filter-job-status").value;
  var tbody = document.getElementById("admin-jobs-tbody");
  var msg = document.getElementById("admin-job-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var rowCategory = rows[i].cells[1].querySelector(".sub-text").textContent.trim();
    var rowStatus = rows[i].querySelector(".tag").textContent.trim();

    var matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;
    var matchesCat = catVal === "all" || rowCategory === catVal;
    var matchesStatus = statusVal === "all" || rowStatus === statusVal;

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
  var form = document.getElementById("admin-job-review-form");
  clearErrors(form);

  var jobId = document.getElementById("job-select").value;
  var newStatus = getCheckedRadio(form, "status");
  var notesEl = document.getElementById("job-notes");
  var notes = notesEl.value.trim();

  if (notes.length < 10) {
    showError(notesEl, "Review notes must be at least 10 characters.");
    return;
  }

  var tbody = document.getElementById("admin-jobs-tbody");
  var rows = tbody.querySelectorAll("tr");

  for (var i = 0; i < rows.length; i++) {
    if (rows[i].cells[0].textContent.trim() === jobId) {
      if (newStatus === "Delete") {
        rows[i].remove();
      } else {
        var tag = rows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  var logBox = document.getElementById("job-review-log");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = jobId + " - " + (newStatus === "Delete" ? "Deleted" : newStatus);
  var badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(newStatus);
  badge.textContent = newStatus;
  head.appendChild(title);
  head.appendChild(badge);

  var noteP = document.createElement("p");
  noteP.textContent = "Notes: " + notes;

  card.appendChild(head);
  card.appendChild(noteP);
  createActionButtons(card, "Mark Reviewed", "Reviewed");
  logBox.appendChild(card);

  form.reset();
}

// 5. Filter Applications (manage_applications.html)
function handleFilterAdminApps(event) {
  event.preventDefault();
  var searchText = document.getElementById("search-app").value.trim().toLowerCase();
  var statusVal = document.getElementById("filter-app-status").value;
  var tbody = document.getElementById("admin-apps-tbody");
  var msg = document.getElementById("admin-app-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var rowStatus = rows[i].querySelector(".tag").textContent.trim();

    var matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;
    var matchesStatus = statusVal === "all" || rowStatus === statusVal;

    if (matchesSearch && matchesStatus) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
  msg.textContent = "Showing " + visibleCount + " application(s).";
}

// 6. Update Application Status & Insert Activity Log Row (manage_applications.html)
function handleUpdateAdminApp(event) {
  event.preventDefault();
  var form = document.getElementById("admin-app-update-form");
  clearErrors(form);

  var appId = document.getElementById("app-select").value;
  var newStatus = document.getElementById("app-status").value;
  var notesEl = document.getElementById("app-notes");
  var notes = notesEl.value.trim();

  if (notes.length < 10) {
    showError(notesEl, "Notes must be at least 10 characters.");
    return;
  }

  var appsTbody = document.getElementById("admin-apps-tbody");
  var appRows = appsTbody.querySelectorAll("tr");
  for (var i = 0; i < appRows.length; i++) {
    if (appRows[i].cells[0].textContent.trim() === appId) {
      if (newStatus === "Delete") {
        appRows[i].remove();
      } else {
        var tag = appRows[i].querySelector(".tag");
        tag.textContent = newStatus;
        tag.className = "tag " + getStatusTagClass(newStatus);
      }
      break;
    }
  }

  // Add a live row to Recent Activity Log table
  var logTbody = document.getElementById("activity-log-tbody");
  var tr = document.createElement("tr");

  var tdTime = document.createElement("td");
  tdTime.className = "log-time";
  tdTime.textContent = "Just now";

  var tdUser = document.createElement("td");
  var userStrong = document.createElement("strong");
  userStrong.textContent = "ADM-01";
  tdUser.appendChild(userStrong);

  var tdAction = document.createElement("td");
  var actionSpan = document.createElement("span");
  actionSpan.className = "log-action";
  actionSpan.textContent = newStatus === "Delete" ? "REMOVED_APP" : "UPDATED_APP";
  tdAction.appendChild(actionSpan);

  var tdTarget = document.createElement("td");
  var targetCode = document.createElement("code");
  targetCode.textContent = appId;
  tdTarget.appendChild(targetCode);

  var tdDetails = document.createElement("td");
  tdDetails.textContent = "Status: " + newStatus + " — " + notes + " ";
  var removeBtn = document.createElement("button");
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
  var form = document.getElementById("admin-create-user-form");
  clearErrors(form);

  var nameEl = document.getElementById("new-user-name");
  var emailEl = document.getElementById("new-user-email");
  var roleEl = document.getElementById("new-user-role");
  var orgEl = document.getElementById("new-user-org");
  var passEl = document.getElementById("new-user-password");
  var confirmEl = document.getElementById("new-user-confirm");

  var hasError = false;
  if (nameEl.value.trim().length < 3) {
    showError(nameEl, "Full name must be at least 3 characters.");
    hasError = true;
  }
  if (!isValidEmail(emailEl.value.trim())) {
    showError(emailEl, "Please enter a valid email address.");
    hasError = true;
  }
  if (roleEl.value === "") {
    showError(roleEl, "Please select a role.");
    hasError = true;
  }
  if (orgEl.value.trim().length < 2) {
    showError(orgEl, "City or company is required.");
    hasError = true;
  }
  if (!isStrongPassword(passEl.value)) {
    showError(passEl, "Password needs 8+ chars with upper, lower, digit, and symbol.");
    hasError = true;
  }
  if (confirmEl.value !== passEl.value || confirmEl.value === "") {
    showError(confirmEl, "Passwords do not match.");
    hasError = true;
  }
  if (hasError) {
    return;
  }

  var list = document.getElementById("created-users-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = nameEl.value.trim() + " (" + roleEl.value + ")";
  var badge = document.createElement("span");
  badge.className = "tag tag-green";
  badge.textContent = "Created";
  head.appendChild(title);
  head.appendChild(badge);

  var info = document.createElement("p");
  info.textContent = emailEl.value.trim() + " | City/Company: " + orgEl.value.trim();

  card.appendChild(head);
  card.appendChild(info);
  createActionButtons(card, "Mark Verified", "Verified");
  list.appendChild(card);

  form.reset();
}

// 8. Change Admin Password (account_settings.html)
function handleAdminPassword(event) {
  event.preventDefault();
  var form = document.getElementById("admin-password-form");
  clearErrors(form);

  var currentEl = document.getElementById("admin-current-pass");
  var newEl = document.getElementById("admin-new-pass");
  var confirmEl = document.getElementById("admin-confirm-pass");

  var hasError = false;
  if (currentEl.value.length < 8) {
    showError(currentEl, "Current password must be at least 8 characters.");
    hasError = true;
  }
  if (!isStrongPassword(newEl.value)) {
    showError(newEl, "New password needs 8+ chars with upper, lower, digit, and symbol.");
    hasError = true;
  } else if (newEl.value === currentEl.value) {
    showError(newEl, "New password must be different from current password.");
    hasError = true;
  }
  if (confirmEl.value !== newEl.value || confirmEl.value === "") {
    showError(confirmEl, "Passwords do not match.");
    hasError = true;
  }
  if (hasError) {
    return;
  }

  var logBox = document.getElementById("admin-password-log");
  var card = document.createElement("div");
  card.className = "dom-item item-reviewed";
  var text = document.createElement("p");
  text.textContent = "Password updated for administrator account ADM-01.";
  card.appendChild(text);
  createActionButtons(card, "", "");
  logBox.appendChild(card);

  form.reset();
}

document.addEventListener("DOMContentLoaded", function () {
  var userFilterForm = document.getElementById("admin-user-filter-form");
  if (userFilterForm) {
    userFilterForm.addEventListener("submit", handleFilterUsers);
    userFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterUsers({ preventDefault: function () {} });
      }, 0);
    });
  }

  var userStatusForm = document.getElementById("admin-user-status-form");
  if (userStatusForm) {
    userStatusForm.addEventListener("submit", handleUpdateUserStatus);
  }

  var jobFilterForm = document.getElementById("admin-job-filter-form");
  if (jobFilterForm) {
    jobFilterForm.addEventListener("submit", handleFilterAdminJobs);
    jobFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterAdminJobs({ preventDefault: function () {} });
      }, 0);
    });
  }

  var jobReviewForm = document.getElementById("admin-job-review-form");
  if (jobReviewForm) {
    jobReviewForm.addEventListener("submit", handleReviewJob);
  }

  var appFilterForm = document.getElementById("admin-app-filter-form");
  if (appFilterForm) {
    appFilterForm.addEventListener("submit", handleFilterAdminApps);
    appFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterAdminApps({ preventDefault: function () {} });
      }, 0);
    });
  }

  var appUpdateForm = document.getElementById("admin-app-update-form");
  if (appUpdateForm) {
    appUpdateForm.addEventListener("submit", handleUpdateAdminApp);
  }

  var createUserForm = document.getElementById("admin-create-user-form");
  if (createUserForm) {
    createUserForm.addEventListener("submit", handleCreateUser);
  }

  var adminPassForm = document.getElementById("admin-password-form");
  if (adminPassForm) {
    adminPassForm.addEventListener("submit", handleAdminPassword);
  }
});
