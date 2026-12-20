function collect_apply_data()
{
    let isValidName = collect_apply_name();
    let isValidEmail = collect_apply_email();
    let isValidPhone = collect_apply_phone();
    let isValidCv = collect_apply_cv();
    let isValidNote = collect_apply_note();

    if (isValidName && isValidEmail && isValidPhone && isValidCv && isValidNote)
    {
        append_submitted_application();
    }
    return false;
}

function collect_apply_name()
{
    let nameVal = document.getElementById("apply-name").value.trim();
    let errorBox = document.getElementById("ApplyNameError");
    errorBox.innerHTML = "";

    if (nameVal.length < 2)
    {
        errorBox.innerHTML = "Full name is required (at least 2 characters)";
        return false;
    }
    console.log(nameVal);
    return true;
}

function collect_apply_email()
{
    let emailVal = document.getElementById("apply-email").value.trim();
    let errorBox = document.getElementById("ApplyEmailError");
    errorBox.innerHTML = "";

    let atPos = emailVal.indexOf("@");
    let dotPos = emailVal.lastIndexOf(".");
    if (atPos < 1 || dotPos < atPos + 2 || dotPos >= emailVal.length - 1)
    {
        errorBox.innerHTML = "Please enter a valid email address";
        return false;
    }
    console.log(emailVal);
    return true;
}

function collect_apply_phone()
{
    let phoneVal = document.getElementById("apply-phone").value.trim();
    let errorBox = document.getElementById("ApplyPhoneError");
    errorBox.innerHTML = "";

    let digits = 0;
    for (let i = 0; i < phoneVal.length; i++)
    {
        let ch = phoneVal.charAt(i);
        if (ch >= "0" && ch <= "9")
        {
            digits++;
        }
    }

    if (digits < 10 || digits > 15)
    {
        errorBox.innerHTML = "Phone number must have 10 to 15 digits (BD format e.g. +880 1712-345678)";
        return false;
    }
    console.log(phoneVal);
    return true;
}

function collect_apply_cv()
{
    let cvEl = document.getElementById("apply-cv");
    let errorBox = document.getElementById("ApplyCvError");
    errorBox.innerHTML = "";

    if (cvEl.files && cvEl.files.length > 0)
    {
        let file = cvEl.files[0];
        if (file.name.toLowerCase().slice(-4) !== ".pdf")
        {
            errorBox.innerHTML = "Only PDF files (.pdf) are allowed";
            return false;
        }
        if (file.size > 5 * 1024 * 1024)
        {
            errorBox.innerHTML = "File size must be 5 MB or smaller";
            return false;
        }
    }
    return true;
}

function collect_apply_note()
{
    let noteVal = document.getElementById("apply-note").value.trim();
    let errorBox = document.getElementById("ApplyNoteError");
    errorBox.innerHTML = "";

    if (noteVal.length < 20)
    {
        errorBox.innerHTML = "Cover note must be at least 20 characters";
        return false;
    }
    console.log(noteVal);
    return true;
}

function append_submitted_application()
{
    let nameVal = document.getElementById("apply-name").value.trim();
    let emailVal = document.getElementById("apply-email").value.trim();
    let phoneVal = document.getElementById("apply-phone").value.trim();
    let availVal = document.getElementById("apply-availability").value;
    let noteVal = document.getElementById("apply-note").value.trim();
    let cvEl = document.getElementById("apply-cv");
    let cvName = cvEl.files && cvEl.files.length > 0 ? cvEl.files[0].name : "Tanvir_Ahmed_CV.pdf";

    let list = document.getElementById("submitted-applications-list");
    let card = document.createElement("div");
    card.className = "dom-item";

    let head = document.createElement("div");
    head.className = "dom-item-head";
    let title = document.createElement("strong");
    title.textContent = "Application Submitted - " + nameVal;
    let badge = document.createElement("span");
    badge.className = "badge badge-info";
    badge.textContent = "Applied";
    head.appendChild(title);
    head.appendChild(badge);

    let info = document.createElement("p");
    info.textContent = emailVal + " | " + phoneVal + " | Availability: " + availVal + " | CV: " + cvName;

    let noteP = document.createElement("p");
    noteP.textContent = "Cover Note: " + noteVal;

    let actions = document.createElement("div");
    actions.className = "dom-item-actions";

    let confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "btn btn-secondary btn-sm";
    confirmBtn.textContent = "Mark Confirmed";
    confirmBtn.addEventListener("click", function ()
    {
        card.classList.toggle("item-reviewed");
        confirmBtn.textContent = card.classList.contains("item-reviewed") ? "Confirmed" : "Mark Confirmed";
    });

    let withdrawBtn = document.createElement("button");
    withdrawBtn.type = "button";
    withdrawBtn.className = "btn btn-danger btn-sm";
    withdrawBtn.textContent = "Withdraw";
    withdrawBtn.addEventListener("click", function ()
    {
        card.remove();
    });

    actions.appendChild(confirmBtn);
    actions.appendChild(withdrawBtn);

    card.appendChild(head);
    card.appendChild(info);
    card.appendChild(noteP);
    card.appendChild(actions);
    list.appendChild(card);

    document.getElementById("apply-job-form").reset();
}

function collect_save_job_data()
{
    let btn = document.getElementById("save-job-btn");
    let output = document.getElementById("saved-job-output");
    output.innerHTML = "";
    btn.textContent = "Job Saved";

    let card = document.createElement("div");
    card.className = "dom-item item-reviewed";
    let text = document.createElement("p");
    text.textContent = "Saved JOB-101 (Junior Web Developer) to your bookmarks.";

    let actions = document.createElement("div");
    actions.className = "dom-item-actions";
    let removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-danger btn-sm";
    removeBtn.textContent = "Remove Bookmark";
    removeBtn.addEventListener("click", function ()
    {
        card.remove();
        btn.textContent = "Save Job";
    });

    actions.appendChild(removeBtn);
    card.appendChild(text);
    card.appendChild(actions);
    output.appendChild(card);
    return false;
}

document.addEventListener("DOMContentLoaded", function ()
{
    let saveForm = document.getElementById("save-job-form");
    if (saveForm)
    {
        saveForm.addEventListener("submit", function (event)
        {
            event.preventDefault();
            collect_save_job_data();
        });
    }
});
