// Employer module validation and live DOM updates (Mahin)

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

function isValidPhone(phone) {
  var digits = 0;
  for (var i = 0; i < phone.length; i++) {
    var ch = phone.charAt(i);
    if (ch >= "0" && ch <= "9") {
      digits++;
    }
  }
  return digits >= 10 && digits <= 15;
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
  if (status === "Active" || status === "Selected" || status === "Published") {
    return "tag-green";
  }
  if (status === "Shortlisted") {
    return "tag-blue";
  }
  if (status === "Draft" || status === "Under Review" || status === "Pending") {
    return "tag-yellow";
  }
  if (status === "Rejected") {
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

// 1. Filter Job Postings (dashboard.html)
function handleFilterJobs(event) {
  event.preventDefault();
  var searchText = document.getElementById("search-job").value.trim().toLowerCase();
  var tbody = document.getElementById("employer-jobs-tbody");
  var msg = document.getElementById("job-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    if (searchText === "" || rowText.indexOf(searchText) !== -1) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
  msg.textContent = "Showing " + visibleCount + " job posting(s).";
}

// 2. Update or Close Job Post (dashboard.html)
function handleJobStatusUpdate(event) {
  event.preventDefault();
  var form = document.getElementById("job-status-form");
  clearErrors(form);

  var jobId = document.getElementById("manage-job-id").value;
  var action = getCheckedRadio(form, "action");
  var reasonEl = document.getElementById("change-reason");
  var reason = reasonEl.value.trim();

  if (reason.length > 0 && reason.length < 10) {
    showError(reasonEl, "Note must be at least 10 characters.");
    return;
}

  var newStatus = action === "publish" ? "Active" : action === "archive" ? "Archived" : "Deleted";
  var tbody = document.getElementById("employer-jobs-tbody");
  var rows = tbody.querySelectorAll("tr");

  for (var i = 0; i < rows.length; i++) {
    if (rows[i].cells[0].textContent.trim() === jobId) {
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

  var logBox = document.getElementById("job-status-log");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = jobId + " - Status changed to " + newStatus;
  var badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(newStatus);
  badge.textContent = newStatus;
  head.appendChild(title);
  head.appendChild(badge);

  var noteText = document.createElement("p");
  noteText.textContent = "Note: " + reason;

  card.appendChild(head);
  card.appendChild(noteText);
  createActionButtons(card, "Mark Done", "Done");
  logBox.appendChild(card);

  form.reset();
}

// 3. Post a New Job (post_job.html)
function handlePostJob(event) {
  event.preventDefault();
  var form = document.getElementById("post-job-form");
  clearErrors(form);

  var titleEl = document.getElementById("job-title");
  var categoryEl = document.getElementById("job-category");
  var typeEl = document.getElementById("job-type");
  var locationEl = document.getElementById("job-location");
  var salaryEl = document.getElementById("job-salary");
  var deadlineEl = document.getElementById("job-deadline");
  var descEl = document.getElementById("job-desc");
  var respEl = document.getElementById("job-resp");
  var reqEl = document.getElementById("job-req");
  var confirmEl = document.getElementById("job-confirm");

 

  var status = getCheckedRadio(form, "status") || "Active";
  var list = document.getElementById("posted-jobs-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = titleEl.value.trim() + " (" + typeEl.value + ")";
  var badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(status);
  badge.textContent = status;
  head.appendChild(title);
  head.appendChild(badge);

  var info = document.createElement("p");
  info.textContent = categoryEl.value + " | " + locationEl.value.trim() + " | Salary: " + salaryEl.value.trim() + " | Deadline: " + deadlineEl.value;

  var summary = document.createElement("p");
  summary.textContent = descEl.value.trim();

  card.appendChild(head);
  card.appendChild(info);
  card.appendChild(summary);

  var actions = document.createElement("div");
  actions.className = "dom-item-actions";
  var toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn btn-light btn-sm";
  toggleBtn.textContent = "Toggle Active/Closed";
  toggleBtn.addEventListener("click", function () {
    if (badge.textContent === "Closed") {
      badge.textContent = "Active";
      badge.className = "tag tag-green";
    } else {
      badge.textContent = "Closed";
      badge.className = "tag tag-gray";
    }
  });
  var deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    card.remove();
  });
  actions.appendChild(toggleBtn);
  actions.appendChild(deleteBtn);
  card.appendChild(actions);

  list.appendChild(card);
  form.reset();
}

// 4. Filter Applicants (manage_applicants.html)
function handleFilterApplicants(event) {
  event.preventDefault();
  var searchText = document.getElementById("search-cand").value.trim().toLowerCase();
  var tbody = document.getElementById("employer-applicants-tbody");
  var msg = document.getElementById("applicant-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    if (searchText === "" || rowText.indexOf(searchText) !== -1) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
  msg.textContent = "Showing " + visibleCount + " applicant(s).";
}

// 5. Bulk Update Selected Applicants (manage_applicants.html)
function handleBulkStatusUpdate(event) {
  event.preventDefault();
  var form = document.getElementById("bulk-applicant-form");
  clearErrors(form);

  var checkboxes = form.querySelectorAll('input[name="app_ids[]"]');
  var newStatus = document.getElementById("bulk-status").value;
  var selectedIds = [];

  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      selectedIds.push(checkboxes[i].value);
      var row = checkboxes[i].closest("tr");
      var tag = row.querySelector(".tag");
      tag.textContent = newStatus;
      tag.className = "tag " + getStatusTagClass(newStatus);
      checkboxes[i].checked = false;
    }
  }

if (selectedIds.length === 0) {
    return;
}

  var logBox = document.getElementById("bulk-update-log");
  var card = document.createElement("div");
  card.className = "dom-item";
  var text = document.createElement("p");
  text.textContent = "Updated " + selectedIds.join(", ") + " to " + newStatus + ".";
  card.appendChild(text);
  createActionButtons(card, "", "");
  logBox.appendChild(card);
}

// 6. Individual Candidate Evaluation (manage_applicants.html)
function handleEmployerEvaluation(event) {
  event.preventDefault();
  var form = document.getElementById("employer-eval-form");
  clearErrors(form);

  var appId = document.getElementById("eval-app").value;
  var newStatus = document.getElementById("eval-status").value;
  var notesEl = document.getElementById("eval-notes");
  var notes = notesEl.value.trim();

  if (notes.length < 10) {
    showError(notesEl, "Interview notes must be at least 10 characters.");
    return;
  }

  var tbody = document.getElementById("employer-applicants-tbody");
  var rows = tbody.querySelectorAll("tr");
  for (var i = 0; i < rows.length; i++) {
    if (rows[i].cells[1].textContent.trim() === appId) {
      var tag = rows[i].querySelector(".tag");
      tag.textContent = newStatus;
      tag.className = "tag " + getStatusTagClass(newStatus);
      break;
    }
  }

  var list = document.getElementById("employer-eval-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = appId + " Evaluation";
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
  list.appendChild(card);

  form.reset();
}

// 7. Update Company Profile (company_account.html)
function handleCompanyProfile(event) {
  event.preventDefault();
  var form = document.getElementById("company-profile-form");
  clearErrors(form);

  var companyEl = document.getElementById("emp-company");
  var contactEl = document.getElementById("emp-contact");
  var emailEl = document.getElementById("emp-email");
  var phoneEl = document.getElementById("emp-phone");
  var cityEl = document.getElementById("emp-city");
  var licenseEl = document.getElementById("emp-license");
  var websiteEl = document.getElementById("emp-website");

 

  var headerName = document.getElementById("header-user-name");
  if (headerName) {
    headerName.textContent = contactEl.value.trim();
  }

  var output = document.getElementById("company-summary-output");
  output.textContent = "";

  var card = document.createElement("div");
  card.className = "dom-item item-reviewed";
  var title = document.createElement("strong");
  title.textContent = "Saved Company Profile: " + companyEl.value.trim();
  var details = document.createElement("p");
  details.textContent =
    contactEl.value.trim() + " | " + emailEl.value.trim() + " | " + phoneEl.value.trim() +
    " | " + cityEl.value.trim() + " | License: " + licenseEl.value.trim() +
    (websiteEl.value.trim() ? " | " + websiteEl.value.trim() : "");

  card.appendChild(title);
  card.appendChild(details);
  createActionButtons(card, "", "");
  output.appendChild(card);
}

// 8. Change Employer Password (company_account.html)
function handleEmployerPassword(event) {
  event.preventDefault();
  var form = document.getElementById("employer-password-form");
  clearErrors(form);

  var emailEl = document.getElementById("emp-pass-email");
  var currentEl = document.getElementById("emp-current-pass");
  var newEl = document.getElementById("emp-new-pass");
  var confirmEl = document.getElementById("emp-confirm-pass");

  

  var logBox = document.getElementById("emp-password-log");
  var card = document.createElement("div");
  card.className = "dom-item item-reviewed";
  var text = document.createElement("p");
  text.textContent = "Password updated for " + emailEl.value.trim() + " (U-103).";
  card.appendChild(text);
  createActionButtons(card, "", "");
  logBox.appendChild(card);

  form.reset();
}

// Attach event listeners based on which page is open
document.addEventListener("DOMContentLoaded", function () {
  var empFilterForm = document.getElementById("employer-filter-form");
  if (empFilterForm) {
    empFilterForm.addEventListener("submit", handleFilterJobs);
    empFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterJobs({ preventDefault: function () {} });
      }, 0);
    });
  }

  var jobStatusForm = document.getElementById("job-status-form");
  if (jobStatusForm) {
    jobStatusForm.addEventListener("submit", handleJobStatusUpdate);
  }

  var postJobForm = document.getElementById("post-job-form");
  if (postJobForm) {
    postJobForm.addEventListener("submit", handlePostJob);
  }

  var appFilterForm = document.getElementById("applicant-filter-form");
  if (appFilterForm) {
    appFilterForm.addEventListener("submit", handleFilterApplicants);
    appFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterApplicants({ preventDefault: function () {} });
      }, 0);
    });
  }

  var bulkForm = document.getElementById("bulk-applicant-form");
  if (bulkForm) {
    bulkForm.addEventListener("submit", handleBulkStatusUpdate);
  }

  var evalForm = document.getElementById("employer-eval-form");
  if (evalForm) {
    evalForm.addEventListener("submit", handleEmployerEvaluation);
  }

  var companyForm = document.getElementById("company-profile-form");
  if (companyForm) {
    companyForm.addEventListener("submit", handleCompanyProfile);
  }

  var empPassForm = document.getElementById("employer-password-form");
  if (empPassForm) {
    empPassForm.addEventListener("submit", handleEmployerPassword);
  }
});
