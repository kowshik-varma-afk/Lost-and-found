document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("itemForm");
    var itemsContainer = document.getElementById("itemsContainer");
    var searchInput = document.getElementById("searchInput");
    function getItems() {
        return JSON.parse(localStorage.getItem("items") || "[]");
    }
    function saveItems(items) {
        localStorage.setItem("items", JSON.stringify(items));
    }
    function displayItems(filter) {
        if (filter === void 0) { filter = ""; }
        if (!itemsContainer)
            return;
        itemsContainer.innerHTML = "";
        var filtered = getItems().filter(function (item) {
            return item.name.toLowerCase().includes(filter.toLowerCase()) ||
                item.location.toLowerCase().includes(filter.toLowerCase());
        });
        filtered.forEach(function (item) {
            var card = document.createElement("div");
            card.className = "item-card";
            card.innerHTML = "\n        ".concat(item.imageURL ? "<img src=\"".concat(item.imageURL, "\">") : "", "\n        <h3>").concat(item.name, "</h3>\n        <p><strong>").concat(item.type, "</strong></p>\n        <p>").concat(item.description, "</p>\n        <p>").concat(item.location, "</p>\n        <p>").concat(item.date, "</p>\n      ");
            itemsContainer.appendChild(card);
        });
    }
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var newItem = {
                type: document.getElementById("type").value,
                name: document.getElementById("name").value,
                description: document.getElementById("description").value,
                location: document.getElementById("location").value,
                date: document.getElementById("date").value,
                imageURL: ""
            };
            var imageInput = document.getElementById("image");
            if (imageInput.files && imageInput.files.length > 0) {
                var reader_1 = new FileReader();
                reader_1.onload = function () {
                    newItem.imageURL = reader_1.result;
                    storeItem(newItem);
                };
                reader_1.readAsDataURL(imageInput.files[0]);
            }
            else {
                storeItem(newItem);
            }
        });
    }
    function storeItem(item) {
        var items = getItems();
        items.push(item);
        saveItems(items);
        window.location.href = "index.html";
    }
    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            displayItems(searchInput.value);
        });
    }
    displayItems();
});
