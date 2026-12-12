document.addEventListener("click", (event) => {
  const button = event.target;
  const type = button.dataset.type;
  const item = button.closest("li");

  if (type === "remove") {
    const id = button.dataset.id;

    remove(id).then(() => {
      item.remove();
    });
  }

  if (type === "edit") {
    item.querySelector(".note__title").classList.add("d-none");
    item.querySelector(".note__input").classList.remove("d-none");

    button.classList.add("d-none");
    item.querySelector('[data-type="save"]').classList.remove("d-none");
    item.querySelector('[data-type="cancel"]').classList.remove("d-none");
    item.querySelector('[data-type="remove"]').classList.add("d-none");
  }

  if (type === "save") {
    const id = button.dataset.id;
    const input = item.querySelector(".note__input");
    const newTitle = input.value.trim();

    if (!newTitle) {
      return;
    }

    update({ id, title: newTitle }).then(() => {
      item.querySelector(".note__title").innerText = newTitle;
      toggleEditMode(item, false);
    });
  }

  if (type === "cancel") {
    const input = item.querySelector(".note__input");
    const title = item.querySelector(".note__title").innerText;

    input.value = title;
    toggleEditMode(item, false);
  }
});

function toggleEditMode(item, isEditing) {
  item.querySelector(".note__title").classList.toggle("d-none", isEditing);
  item.querySelector(".note__input").classList.toggle("d-none", !isEditing);

  item
    .querySelector('[data-type="edit"]')
    .classList.toggle("d-none", isEditing);
  item
    .querySelector('[data-type="save"]')
    .classList.toggle("d-none", !isEditing);
  item
    .querySelector('[data-type="cancel"]')
    .classList.toggle("d-none", !isEditing);
  item
    .querySelector('[data-type="remove"]')
    .classList.toggle("d-none", isEditing);
}

async function update(newNote) {
  const response = await fetch(`/${newNote.id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newNote),
  });

  if (!response.ok) {
    throw new Error("Не удалось обновить заметку");
  }
}

async function remove(id) {
  await fetch(`/${id}`, { method: "DELETE" });
}
