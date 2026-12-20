function collect_action_data()
{
    let isValidApp = collect_action_app();
    let isValidNote = collect_action_note();

    if (isValidApp && isValidNote)
    {
        apply_decision_to_table();
        return false;
    }
    return false;
}

function collect_action_app()
{
    let appVal = document.getElementById("app-select").value;
    let errorBox = document.getElementById("ActionAppError");
    errorBox.innerHTML = "";

    if (appVal === "")
    {
        errorBox.innerHTML = "Please select an application";
        return false;
    }
    console.log(appVal);
    return true;
}

function collect_action_note()
{
    let noteVal = document.getElementById("decision-note").value.trim();
    let errorBox = document.getElementById("ActionNoteError");
    errorBox.innerHTML = "";

    if (noteVal.length < 10)
    {
        errorBox.innerHTML = "Please enter at least 10 characters";
        return false;
    }
    console.log(noteVal);
    return true;
}

function apply_decision_to_table()
{
    let appId = document.getElementById("app-select").value;
    let selectedRadio = document.querySelector('input[name="decision"]:checked');
    let decision = selectedRadio ? selectedRadio.value : "accept";
    let noteVal = document.getElementById("decision-note").value.trim();

    let tbody = document.getElementById("seeker-apps-tbody");
    let rows = tbody.querySelectorAll("tr");
    for (let i = 0; i < rows.length; i++)
    {
        if (rows[i].cells[0].textContent.trim() === appId)
        {
            if (decision === "withdraw")
            {
                rows[i].remove();
            }
            else
            {
                let badge = rows[i].querySelector(".badge");
                if (badge)
                {
                    badge.className = "badge badge-success";
                    badge.innerHTML = '<span class="badge-dot" aria-hidden="true"></span>Offer Accepted';
                }
            }
            break;
        }
    }

    let list = document.getElementById("decision-history-list");
    let card = document.createElement("div");
    card.className = "dom-item";

    let head = document.createElement("div");
    head.className = "dom-item-head";
    let title = document.createElement("strong");
    title.textContent = appId + " - " + (decision === "accept" ? "Offer Accepted" : "Application Withdrawn");
    let badge = document.createElement("span");
    badge.className = decision === "accept" ? "badge badge-success" : "badge badge-danger";
    badge.textContent = decision === "accept" ? "Accepted" : "Withdrawn";
    head.appendChild(title);
    head.appendChild(badge);

    let noteP = document.createElement("p");
    noteP.textContent = "Message: " + noteVal;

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
    card.appendChild(noteP);
    card.appendChild(actions);
    list.appendChild(card);

    document.getElementById("app-decision-form").reset();
}

function collect_filter_status_data()
{
    let statusVal = document.getElementById("seeker-status-filter").value;
    let tbody = document.getElementById("seeker-apps-tbody");
    let msg = document.getElementById("seeker-filter-msg");
    let rows = tbody.querySelectorAll("tr");
    let visibleCount = 0;

    for (let i = 0; i < rows.length; i++)
    {
        let badge = rows[i].querySelector(".badge");
        let rowStatus = badge ? badge.textContent.trim() : "";
        if (statusVal === "all" || rowStatus === statusVal)
        {
            rows[i].classList.remove("hidden-row");
            visibleCount++;
        }
        else
        {
            rows[i].classList.add("hidden-row");
        }
    }
    msg.textContent = "Showing " + visibleCount + " application(s).";
    return false;
}

document.addEventListener("DOMContentLoaded", function ()
{
    let filterForm = document.getElementById("seeker-filter-form");
    if (filterForm)
    {
        filterForm.addEventListener("submit", function (event)
        {
            event.preventDefault();
            collect_filter_status_data();
        });
    }
});
