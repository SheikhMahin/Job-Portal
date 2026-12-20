function collect_search_data()
{
    let isValidKeyword = collect_keyword_data();
    let isValidLocation = collect_location_data();
    let isValidCategory = collect_category_data();
    let isValidType = collect_type_data();
    let isValidSort = collect_sort_data();

    if (isValidKeyword && isValidLocation && isValidCategory && isValidType && isValidSort)
    {
        filter_job_cards();
    }
    return false;
}

function collect_keyword_data()
{
    let keywordInput = document.getElementById("filter-q").value.trim();
    let errorBox = document.getElementById("FilterKeywordError");
    errorBox.innerHTML = "";

    if (keywordInput.length > 100)
    {
        errorBox.innerHTML = "Keyword must be 100 characters or less";
        return false;
    }
    console.log(keywordInput);
    return true;
}

function collect_location_data()
{
    let locationInput = document.getElementById("filter-location").value.trim();
    let errorBox = document.getElementById("FilterLocationError");
    errorBox.innerHTML = "";

    if (locationInput.length > 100)
    {
        errorBox.innerHTML = "Location must be 100 characters or less";
        return false;
    }
    console.log(locationInput);
    return true;
}

function collect_category_data()
{
    let categoryVal = document.getElementById("filter-category").value;
    let errorBox = document.getElementById("FilterCategoryError");
    errorBox.innerHTML = "";
    console.log(categoryVal);
    return true;
}

function collect_type_data()
{
    let typeVal = document.getElementById("filter-type").value;
    let errorBox = document.getElementById("FilterTypeError");
    errorBox.innerHTML = "";
    console.log(typeVal);
    return true;
}

function collect_sort_data()
{
    let sortVal = document.getElementById("sort-jobs").value;
    let errorBox = document.getElementById("FilterSortError");
    errorBox.innerHTML = "";
    console.log(sortVal);
    return true;
}

function filter_job_cards()
{
    let qVal = document.getElementById("filter-q").value.trim().toLowerCase();
    let locVal = document.getElementById("filter-location").value.trim().toLowerCase();
    let catVal = document.getElementById("filter-category").value.toLowerCase();
    let typeVal = document.getElementById("filter-type").value.toLowerCase();

    let cards = document.querySelectorAll("#job-listings .job-card");
    let visibleCount = 0;

    for (let i = 0; i < cards.length; i++)
    {
        let text = cards[i].textContent.toLowerCase();
        let matchQ = qVal === "" || text.indexOf(qVal) !== -1;
        let matchLoc = locVal === "" || text.indexOf(locVal) !== -1;
        let matchCat = catVal === "all" || text.indexOf(catVal) !== -1;
        let matchType = typeVal === "all" || text.indexOf(typeVal) !== -1;

        if (matchQ && matchLoc && matchCat && matchType)
        {
            cards[i].classList.remove("hidden-card");
            visibleCount++;
        }
        else
        {
            cards[i].classList.add("hidden-card");
        }
    }

    let heading = document.getElementById("jobs-count-heading");
    if (heading)
    {
        heading.textContent = "Showing " + visibleCount + " Available Jobs";
    }
}
