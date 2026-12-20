// Recruiter module validation and live DOM updates (Omi)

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
  if (status === "Selected") {
    return "tag-green";
  }
  if (status === "Shortlisted") {
    return "tag-blue";
  }
  if (status === "Under Review") {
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

// 1. Filter Screening Queue (dashboard.html)
function handleFilterQueue(event) {
  event.preventDefault();
  var statusVal = document.getElementById("queue-status").value;
  var searchText = document.getElementById("queue-search").value.trim().toLowerCase();
  var tbody = document.getElementById("screening-queue-tbody");
  var msg = document.getElementById("queue-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var rowStatus = rows[i].querySelector(".tag").textContent.trim();
    var matchesStatus = statusVal === "all" || rowStatus === statusVal;
    var matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;

    if (matchesStatus && matchesSearch) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
  msg.textContent = "Showing " + visibleCount + " candidate(s) in screening queue.";
}

// 2. Filter Assigned Applicants (review_applicants.html)
function handleFilterRecruiterList(event) {
  event.preventDefault();
  var jobVal = document.getElementById("rec-job").value;
  var searchText = document.getElementById("rec-search").value.trim().toLowerCase();
  var tbody = document.getElementById("recruiter-applicants-tbody");
  var msg = document.getElementById("recruiter-filter-msg");
  var rows = tbody.querySelectorAll("tr");
  var visibleCount = 0;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var matchesJob = jobVal === "all" || rows[i].textContent.indexOf(jobVal) !== -1;
    var matchesSearch = searchText === "" || rowText.indexOf(searchText) !== -1;

    if (matchesJob && matchesSearch) {
      rows[i].classList.remove("hidden-row");
      visibleCount++;
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
  msg.textContent = "Showing " + visibleCount + " applicant(s).";
}

// 3. Bulk Update Applicants (review_applicants.html)
function handleRecruiterBulkUpdate(event) {
  event.preventDefault();
  var form = document.getElementById("recruiter-bulk-form");
  clearErrors(form);

  var checkboxes = form.querySelectorAll('input[name="app_ids[]"]');
  var newStatus = document.getElementById("rec-bulk-status").value;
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
    showError(document.getElementById("rec-bulk-status"), "Please select at least one candidate row.");
    return;
  }

  var logBox = document.getElementById("recruiter-bulk-log");
  var card = document.createElement("div");
  card.className = "dom-item";
  var text = document.createElement("p");
  text.textContent = "Updated " + selectedIds.join(", ") + " to " + newStatus + ".";
  card.appendChild(text);
  createActionButtons(card, "", "");
  logBox.appendChild(card);
}

// 4. Candidate Evaluation (candidate_evaluation.html)
function handleCandidateEvaluation(event) {
  event.preventDefault();
  var form = document.getElementById("candidate-eval-form");
  clearErrors(form);

  var appSelect = document.getElementById("eval-app");
  var scoreEl = document.getElementById("eval-score");
  var dateEl = document.getElementById("interview-date");
  var verifiedEl = document.getElementById("eval-verified");
  var notesEl = document.getElementById("eval-notes");

  var scoreNum = Number(scoreEl.value);
  var status = getCheckedRadio(form, "status");
  var hasError = false;

  if (scoreEl.value === "" || scoreNum < 1 || scoreNum > 10) {
    showError(scoreEl, "Score must be between 1 and 10.");
    hasError = true;
  }
  if (!dateEl.value) {
    showError(dateEl, "Please choose an interview date.");
    hasError = true;
  }
  if (!verifiedEl.checked) {
    showError(verifiedEl, "Please confirm candidate CV verification.");
    hasError = true;
  }
  if (notesEl.value.trim().length < 15) {
    showError(notesEl, "Screening notes must be at least 15 characters.");
    hasError = true;
  }
  if (hasError) {
    return;
  }

  var list = document.getElementById("evaluation-results-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = appSelect.value + " | Score: " + scoreNum + "/10";
  var badge = document.createElement("span");
  badge.className = "tag " + getStatusTagClass(status);
  badge.textContent = status;
  head.appendChild(title);
  head.appendChild(badge);

  var meta = document.createElement("p");
  meta.textContent = "Suggested Interview: " + dateEl.value;
  var notes = document.createElement("p");
  notes.textContent = "Notes: " + notesEl.value.trim();

  card.appendChild(head);
  card.appendChild(meta);
  card.appendChild(notes);
  createActionButtons(card, "Mark Reviewed", "Reviewed");
  list.appendChild(card);

  form.reset();
}

// 5. Schedule Candidate Interview (account.html)
function handleScheduleInterview(event) {
  event.preventDefault();
  var form = document.getElementById("schedule-interview-form");
  clearErrors(form);

  var appEl = document.getElementById("int-app");
  var dateEl = document.getElementById("int-date");
  var timeEl = document.getElementById("int-time");
  var locationEl = document.getElementById("int-location");
  var instEl = document.getElementById("int-instructions");
  var mode = getCheckedRadio(form, "mode") || "On-Site";

  var hasError = false;
  if (!dateEl.value) {
    showError(dateEl, "Interview date is required.");
    hasError = true;
  }
  if (!timeEl.value) {
    showError(timeEl, "Interview time is required.");
    hasError = true;
  }
  if (locationEl.value.trim().length < 3) {
    showError(locationEl, "Please enter an address or meeting link.");
    hasError = true;
  }
  if (instEl.value.trim().length < 10) {
    showError(instEl, "Instructions must be at least 10 characters.");
    hasError = true;
  }
  if (hasError) {
    return;
  }

  var list = document.getElementById("scheduled-interviews-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var head = document.createElement("div");
  head.className = "dom-item-head";
  var title = document.createElement("strong");
  title.textContent = appEl.options[appEl.selectedIndex].text;
  var badge = document.createElement("span");
  badge.className = "tag tag-blue";
  badge.textContent = mode;
  head.appendChild(title);
  head.appendChild(badge);

  var info = document.createElement("p");
  info.textContent = "Date: " + dateEl.value + " at " + timeEl.value + " | Location: " + locationEl.value.trim();
  var inst = document.createElement("p");
  inst.textContent = "Instructions: " + instEl.value.trim();

  card.appendChild(head);
  card.appendChild(info);
  card.appendChild(inst);
  createActionButtons(card, "Mark Completed", "Completed");
  list.appendChild(card);

  form.reset();
}

// 6. Send Message to Candidate (account.html)
function handleSendMessage(event) {
  event.preventDefault();
  var form = document.getElementById("candidate-message-form");
  clearErrors(form);

  var emailEl = document.getElementById("msg-email");
  var subjectEl = document.getElementById("msg-subject");
  var bodyEl = document.getElementById("msg-body");

  var hasError = false;
  if (!isValidEmail(emailEl.value.trim())) {
    showError(emailEl, "Please enter a valid recipient email.");
    hasError = true;
  }
  if (subjectEl.value.trim().length < 3) {
    showError(subjectEl, "Subject must be at least 3 characters.");
    hasError = true;
  }
  if (bodyEl.value.trim().length < 10) {
    showError(bodyEl, "Message must be at least 10 characters.");
    hasError = true;
  }
  if (hasError) {
    return;
  }

  var list = document.getElementById("sent-messages-list");
  var card = document.createElement("div");
  card.className = "dom-item";

  var title = document.createElement("strong");
  title.textContent = "To: " + emailEl.value.trim() + " - " + subjectEl.value.trim();
  var body = document.createElement("p");
  body.textContent = bodyEl.value.trim();

  card.appendChild(title);
  card.appendChild(body);
  createActionButtons(card, "", "");
  list.appendChild(card);

  form.reset();
}

// 7. Change Recruiter Password (account.html)
function handleRecruiterPassword(event) {
  event.preventDefault();
  var form = document.getElementById("recruiter-password-form");
  clearErrors(form);

  var currentEl = document.getElementById("rec-current-pass");
  var newEl = document.getElementById("rec-new-pass");
  var confirmEl = document.getElementById("rec-confirm-pass");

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

  var logBox = document.getElementById("rec-password-log");
  var card = document.createElement("div");
  card.className = "dom-item item-reviewed";
  var text = document.createElement("p");
  text.textContent = "Recruiter password updated for account U-105.";
  card.appendChild(text);
  createActionButtons(card, "", "");
  logBox.appendChild(card);

  form.reset();
}

document.addEventListener("DOMContentLoaded", function () {
  var queueForm = document.getElementById("queue-filter-form");
  if (queueForm) {
    queueForm.addEventListener("submit", handleFilterQueue);
    queueForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterQueue({ preventDefault: function () {} });
      }, 0);
    });
  }

  var recFilterForm = document.getElementById("recruiter-filter-form");
  if (recFilterForm) {
    recFilterForm.addEventListener("submit", handleFilterRecruiterList);
    recFilterForm.addEventListener("reset", function () {
      setTimeout(function () {
        handleFilterRecruiterList({ preventDefault: function () {} });
      }, 0);
    });
  }

  var recBulkForm = document.getElementById("recruiter-bulk-form");
  if (recBulkForm) {
    recBulkForm.addEventListener("submit", handleRecruiterBulkUpdate);
  }

  var evalForm = document.getElementById("candidate-eval-form");
  if (evalForm) {
    evalForm.addEventListener("submit", handleCandidateEvaluation);
  }

  var intForm = document.getElementById("schedule-interview-form");
  if (intForm) {
    intForm.addEventListener("submit", handleScheduleInterview);
  }

  var msgForm = document.getElementById("candidate-message-form");
  if (msgForm) {
    msgForm.addEventListener("submit", handleSendMessage);
  }

  var passForm = document.getElementById("recruiter-password-form");
  if (passForm) {
    passForm.addEventListener("submit", handleRecruiterPassword);
  }
});
