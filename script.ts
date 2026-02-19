interface Item {
  type: string;
  name: string;
  description: string;
  location: string;
  date: string;
  imageURL: string;
}

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("itemForm") as HTMLFormElement | null;
  const itemsContainer = document.getElementById("itemsContainer") as HTMLDivElement | null;
  const searchInput = document.getElementById("searchInput") as HTMLInputElement | null;

  function getItems(): Item[] {
    return JSON.parse(localStorage.getItem("items") || "[]");
  }

  function saveItems(items: Item[]): void {
    localStorage.setItem("items", JSON.stringify(items));
  }

  function displayItems(filter: string = ""): void {
    if (!itemsContainer) return;
    itemsContainer.innerHTML = "";

    const filtered = getItems().filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.location.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        ${item.imageURL ? `<img src="${item.imageURL}">` : ""}
        <h3>${item.name}</h3>
        <p><strong>${item.type}</strong></p>
        <p>${item.description}</p>
        <p>${item.location}</p>
        <p>${item.date}</p>
      `;
      itemsContainer.appendChild(card);
    });
  }

  if (form) {
    form.addEventListener("submit", (e: Event) => {
      e.preventDefault();

      const newItem: Item = {
        type: (document.getElementById("type") as HTMLSelectElement).value,
        name: (document.getElementById("name") as HTMLInputElement).value,
        description: (document.getElementById("description") as HTMLTextAreaElement).value,
        location: (document.getElementById("location") as HTMLInputElement).value,
        date: (document.getElementById("date") as HTMLInputElement).value,
        imageURL: ""
      };

      const imageInput = document.getElementById("image") as HTMLInputElement;

      if (imageInput.files && imageInput.files.length > 0) {
        const reader = new FileReader();
        reader.onload = () => {
          newItem.imageURL = reader.result as string;
          storeItem(newItem);
        };
        reader.readAsDataURL(imageInput.files[0]);
      } else {
        storeItem(newItem);
      }
    });
  }

  function storeItem(item: Item) {
    const items = getItems();
    items.push(item);
    saveItems(items);
    window.location.href = "index.html";
  }

  if (searchInput) {
    searchInput.addEventListener("keyup", () => {
      displayItems(searchInput.value);
    });
  }

  displayItems();
});
