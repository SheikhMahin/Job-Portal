function is_valid_email_value(email)
{
    let atPos = email.indexOf("@");
    let dotPos = email.lastIndexOf(".");
    return atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1;
}

function is_valid_bd_phone_value(phone)
{
    let digits = 0;
    for (let i = 0; i < phone.length; i++)
    {
        let ch = phone.charAt(i);
        if (ch >= "0" && ch <= "9")
        {
            digits++;
        }
    }
    return digits >= 10 && digits <= 15;
}

function is_strong_password_value(password)
{
    if (password.length < 8)
    {
        return false;
    }
    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;
    let hasSymbol = false;

    for (let i = 0; i < password.length; i++)
    {
        let ch = password.charAt(i);
        if (ch >= "A" && ch <= "Z")
        {
            hasUpper = true;
        }
        else if (ch >= "a" && ch <= "z")
        {
            hasLower = true;
        }
        else if (ch >= "0" && ch <= "9")
        {
            hasDigit = true;
        }
        else
        {
            hasSymbol = true;
        }
    }
    return hasUpper && hasLower && hasDigit && hasSymbol;
}

/* 1. Profile & Education Validation */
function collect_profile_data()
{
    let okName = collect_prof_name();
    let okEmail = collect_prof_email();
    let okPhone = collect_prof_phone();
    let okUniv = collect_prof_univ();
    let okDegree = collect_prof_degree();
    let okCgpa = collect_prof_cgpa();
    let okSkills = collect_prof_skills();

    if (okName && okEmail && okPhone && okUniv && okDegree && okCgpa && okSkills)
    {
        render_profile_summary();
    }
    return false;
}

function collect_prof_name()
{
    let val = document.getElementById("prof-name").value.trim();
    let err = document.getElementById("ProfNameError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "Full name is required";
        return false;
    }
    console.log(val);
    return true;
}

function collect_prof_email()
{
    let val = document.getElementById("prof-email").value.trim();
    let err = document.getElementById("ProfEmailError");
    err.innerHTML = "";
    if (!is_valid_email_value(val))
    {
        err.innerHTML = "Please enter a valid email";
        return false;
    }
    console.log(val);
    return true;
}

function collect_prof_phone()
{
    let val = document.getElementById("prof-phone").value.trim();
    let err = document.getElementById("ProfPhoneError");
    err.innerHTML = "";
    if (!is_valid_bd_phone_value(val))
    {
        err.innerHTML = "Phone number must have 10 to 15 digits (BD format e.g. +880 1712-345678)";
        return false;
    }
    console.log(val);
    return true;
}

function collect_prof_univ()
{
    let val = document.getElementById("prof-univ").value.trim();
    let err = document.getElementById("ProfUnivError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "University is required";
        return false;
    }
    console.log(val);
    return true;
}

function collect_prof_degree()
{
    let val = document.getElementById("prof-degree").value.trim();
    let err = document.getElementById("ProfDegreeError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "Degree is required";
        return false;
    }
    console.log(val);
    return true;
}

function collect_prof_cgpa()
{
    let rawVal = document.getElementById("prof-cgpa").value;
    let cgpaNum = Number(rawVal);
    let err = document.getElementById("ProfCgpaError");
    err.innerHTML = "";
    if (rawVal === "" || isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 4)
    {
        err.innerHTML = "CGPA must be between 0.00 and 4.00";
        return false;
    }
    console.log(cgpaNum);
    return true;
}

function collect_prof_skills()
{
    let val = document.getElementById("prof-skills").value.trim();
    let err = document.getElementById("ProfSkillsError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "Please list at least one skill";
        return false;
    }
    console.log(val);
    return true;
}

function render_profile_summary()
{
    let nameVal = document.getElementById("prof-name").value.trim();
    let emailVal = document.getElementById("prof-email").value.trim();
    let univVal = document.getElementById("prof-univ").value.trim();
    let degreeVal = document.getElementById("prof-degree").value.trim();
    let cgpaVal = document.getElementById("prof-cgpa").value;
    let skillsVal = document.getElementById("prof-skills").value.trim();

    let headerName = document.getElementById("header-user-name");
    if (headerName)
    {
        headerName.textContent = nameVal;
    }

    let output = document.getElementById("profile-summary-output");
    output.innerHTML = "";

    let card = document.createElement("div");
    card.className = "dom-item item-reviewed";
    let title = document.createElement("strong");
    title.textContent = "Updated Profile: " + nameVal;
    let details = document.createElement("p");
    details.textContent =
        degreeVal + " at " + univVal + " (CGPA " + cgpaVal + ") | " +
        emailVal + " | Skills: " + skillsVal;

    let actions = document.createElement("div");
    actions.className = "dom-item-actions";
    let dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "btn btn-danger btn-sm";
    dismissBtn.textContent = "Dismiss";
    dismissBtn.addEventListener("click", function ()
    {
        card.remove();
    });
    actions.appendChild(dismissBtn);

    card.appendChild(title);
    card.appendChild(details);
    card.appendChild(actions);
    output.appendChild(card);
}

/* 2. Job Seeker Registration Validation */
function collect_register_data()
{
    let okName = collect_reg_name();
    let okEmail = collect_reg_email();
    let okPhone = collect_reg_phone();
    let okCity = collect_reg_city();
    let okPass = collect_reg_password();
    let okConfirm = collect_reg_confirm_password();

    if (okName && okEmail && okPhone && okCity && okPass && okConfirm)
    {
        render_registered_seeker();
    }
    return false;
}

function collect_reg_name()
{
    let val = document.getElementById("reg-name").value.trim();
    let err = document.getElementById("RegNameError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "Full name is required";
        return false;
    }
    console.log(val);
    return true;
}

function collect_reg_email()
{
    let val = document.getElementById("reg-email").value.trim();
    let err = document.getElementById("RegEmailError");
    err.innerHTML = "";
    if (!is_valid_email_value(val))
    {
        err.innerHTML = "Please enter a valid email address";
        return false;
    }
    console.log(val);
    return true;
}

function collect_reg_phone()
{
    let val = document.getElementById("reg-phone").value.trim();
    let err = document.getElementById("RegPhoneError");
    err.innerHTML = "";
    if (!is_valid_bd_phone_value(val))
    {
        err.innerHTML = "Phone number must have 10 to 15 digits (BD format e.g. +880 1711-000111)";
        return false;
    }
    console.log(val);
    return true;
}

function collect_reg_city()
{
    let val = document.getElementById("reg-city").value.trim();
    let err = document.getElementById("RegCityError");
    err.innerHTML = "";
    if (val.length < 2)
    {
        err.innerHTML = "City is required";
        return false;
    }
    console.log(val);
    return true;
}

function collect_reg_password()
{
    let val = document.getElementById("reg-password").value;
    let err = document.getElementById("RegPasswordError");
    err.innerHTML = "";
    if (!is_strong_password_value(val))
    {
        err.innerHTML = "Password needs 8+ chars with upper, lower, digit, and symbol";
        return false;
    }
    return true;
}

function collect_reg_confirm_password()
{
    let passVal = document.getElementById("reg-password").value;
    let confirmVal = document.getElementById("reg-confirm-password").value;
    let err = document.getElementById("RegConfirmPassError");
    err.innerHTML = "";
    if (confirmVal === "" || confirmVal !== passVal)
    {
        err.innerHTML = "Passwords do not match";
        return false;
    }
    return true;
}

function render_registered_seeker()
{
    let nameVal = document.getElementById("reg-name").value.trim();
    let emailVal = document.getElementById("reg-email").value.trim();
    let phoneVal = document.getElementById("reg-phone").value.trim();
    let cityVal = document.getElementById("reg-city").value.trim();

    let list = document.getElementById("registered-seekers-list");
    let card = document.createElement("div");
    card.className = "dom-item";

    let head = document.createElement("div");
    head.className = "dom-item-head";
    let title = document.createElement("strong");
    title.textContent = nameVal;
    let badge = document.createElement("span");
    badge.className = "badge badge-success";
    badge.textContent = "Registered";
    head.appendChild(title);
    head.appendChild(badge);

    let info = document.createElement("p");
    info.textContent = emailVal + " | " + phoneVal + " | City: " + cityVal;

    let actions = document.createElement("div");
    actions.className = "dom-item-actions";
    let delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function ()
    {
        card.remove();
    });
    actions.appendChild(delBtn);

    card.appendChild(head);
    card.appendChild(info);
    card.appendChild(actions);
    list.appendChild(card);

    document.getElementById("seeker-register-form").reset();
}

/* 3. Password Change Validation */
function collect_password_data()
{
    let okCurrent = collect_js_current_pass();
    let okNew = collect_js_new_pass();
    let okConfirm = collect_js_confirm_pass();

    if (okCurrent && okNew && okConfirm)
    {
        render_password_log();
    }
    return false;
}

function collect_js_current_pass()
{
    let val = document.getElementById("js-current-pass").value;
    let err = document.getElementById("JsCurrentPassError");
    err.innerHTML = "";
    if (val.length < 8)
    {
        err.innerHTML = "Current password must be at least 8 characters";
        return false;
    }
    return true;
}

function collect_js_new_pass()
{
    let currentVal = document.getElementById("js-current-pass").value;
    let newVal = document.getElementById("js-new-pass").value;
    let err = document.getElementById("JsNewPassError");
    err.innerHTML = "";
    if (!is_strong_password_value(newVal))
    {
        err.innerHTML = "New password needs 8+ chars with upper, lower, digit, and symbol";
        return false;
    }
    if (newVal === currentVal)
    {
        err.innerHTML = "New password must be different from current password";
        return false;
    }
    return true;
}

function collect_js_confirm_pass()
{
    let newVal = document.getElementById("js-new-pass").value;
    let confirmVal = document.getElementById("js-confirm-pass").value;
    let err = document.getElementById("JsConfirmPassError");
    err.innerHTML = "";
    if (confirmVal === "" || confirmVal !== newVal)
    {
        err.innerHTML = "Passwords do not match";
        return false;
    }
    return true;
}

function render_password_log()
{
    let logBox = document.getElementById("seeker-password-log");
    let card = document.createElement("div");
    card.className = "dom-item item-reviewed";
    let text = document.createElement("p");
    text.textContent = "Password updated for Job Seeker account U-101.";

    let actions = document.createElement("div");
    actions.className = "dom-item-actions";
    let remBtn = document.createElement("button");
    remBtn.type = "button";
    remBtn.className = "btn btn-danger btn-sm";
    remBtn.textContent = "Remove";
    remBtn.addEventListener("click", function ()
    {
        card.remove();
    });
    actions.appendChild(remBtn);

    card.appendChild(text);
    card.appendChild(actions);
    logBox.appendChild(card);

    document.getElementById("seeker-password-form").reset();
}
