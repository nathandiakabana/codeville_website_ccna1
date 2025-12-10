function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function searchQuestions() {
    var input = document.getElementById("search");
    if (!input) {
        return;
    }

    var filter = normalizeText(input.value.trim());
    var list = document.getElementById("questions-list");
    if (!list) {
        return;
    }

    var items = list.getElementsByTagName("li");
    var noResult = document.getElementById("no-result");
    var visibleCount = 0;

    if (filter === "") {
        for (var i = 0; i < items.length; i++) {
            items[i].style.display = "";
        }
        if (noResult) {
            noResult.hidden = true;
        }
        return;
    }

    for (var j = 0; j < items.length; j++) {
        var item = items[j];
        var text = item.textContent || item.innerText || "";
        var keywords = item.getAttribute("data-keywords") || "";
        var haystack = normalizeText(text + " " + keywords);

        if (haystack.indexOf(filter) !== -1) {
            item.style.display = "";
            visibleCount++;
        } else {
            item.style.display = "none";
        }
    }

    if (noResult) {
        noResult.hidden = visibleCount !== 0;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("search");
    if (input) {
        input.addEventListener("search", searchQuestions);
    }
});
