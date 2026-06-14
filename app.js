// Initial guest list transcribed from the image
const INITIAL_GUESTS = [
  // Column 1
  { id: 1, name: "Socorro Maciel", status: "pending" },
  { id: 2, name: "Gizele", status: "pending" },
  { id: 3, name: "Rosa", status: "pending" },
  { id: 4, name: "Tânia", status: "pending" },
  { id: 5, name: "Mariana", status: "pending" },
  { id: 6, name: "Mell", status: "pending" },
  { id: 7, name: "Larissa", status: "pending" },
  { id: 8, name: "Vó", status: "pending" },
  { id: 9, name: "Régia", status: "confirmed" }, // Checkmark
  { id: 10, name: "Nahégia", status: "pending" },
  { id: 11, name: "Maria Rita", status: "pending" },
  { id: 12, name: "Cecília", status: "pending" },
  { id: 13, name: "Renata", status: "confirmed" }, // Checkmark
  { id: 14, name: "Thaís", status: "pending" },
  { id: 15, name: "Lara", status: "pending" },
  { id: 16, name: "Rita", status: "pending" },
  { id: 17, name: "Rejane", status: "confirmed" }, // Checkmark
  { id: 18, name: "Amanda", status: "pending" },
  { id: 19, name: "Rosane", status: "pending" },
  { id: 20, name: "Angélica", status: "pending" },
  { id: 21, name: "Iza", status: "pending" },
  { id: 24, name: "Jack", status: "confirmed" }, // Checkmark
  { id: 25, name: "Joeline", status: "confirmed" }, // Checkmark
  { id: 26, name: "Judy", status: "confirmed" }, // Checkmark
  { id: 27, name: "Rita Luiza", status: "pending" },
  { id: 28, name: "Andreza", status: "pending" },
  { id: 29, name: "Irisa", status: "pending" },
  { id: 31, name: "Meiriadny", status: "pending" },
  { id: 32, name: "Joane Sherida", status: "pending" },
  { id: 33, name: "Célia", status: "confirmed" }, // Checkmark
  { id: 34, name: "Penha Rocha", status: "pending" },
  { id: 36, name: "Claudinha", status: "pending" },
  { id: 37, name: "Ila", status: "pending" },
  { id: 38, name: "Priscilla", status: "pending" },
  { id: 39, name: "Fabiana", status: "pending" },
  { id: 40, name: "Rosa Borges", status: "pending" },
  { id: 41, name: "Fátima Bianca", status: "pending" },
  { id: 42, name: "Fabi Bastos", status: "pending" },
  { id: 43, name: "Cleo", status: "pending" },
  { id: 44, name: "Fernanda", status: "pending" },
  { id: 45, name: "Neusa", status: "pending" },
  { id: 46, name: "Gio", status: "pending" },
  { id: 47, name: "Selma", status: "pending" },
  { id: 51, name: "Cleinha", status: "pending" },
  { id: 52, name: "Delne", status: "pending" },
  { id: 53, name: "Neide", status: "confirmed" }, // Checkmark
  { id: 54, name: "Geyza", status: "pending" },

  // Column 2
  { id: 61, name: "Raquel", status: "pending" },
  { id: 62, name: "Aninha", status: "pending" },
  { id: 63, name: "Evelyny", status: "confirmed" }, // Checkmark
  { id: 64, name: "Fatinha", status: "pending" },
  { id: 65, name: "Dayane", status: "pending" },
  { id: 66, name: "Sheryda", status: "pending" },
  { id: 67, name: "Nayary", status: "pending" },
  { id: 69, name: "Socorro Biá", status: "pending" },
  { id: 70, name: "Iana", status: "pending" },
  { id: 72, name: "Georgia", status: "pending" },
  { id: 74, name: "Milena (Mari)", status: "confirmed" }, // Checkmark
  { id: 75, name: "Conceição", status: "pending" },
  { id: 76, name: "Marcia", status: "pending" },
  { id: 80, name: "Mac. Fil", status: "pending" },
  { id: 81, name: "Thiago", status: "pending" },
  { id: 82, name: "Mac Neto", status: "pending" },
  { id: 83, name: "Gervanio", status: "confirmed" }, // Checkmark
  { id: 84, name: "Luizinho", status: "pending" },
  { id: 85, name: "Wilker", status: "pending" },
  { id: 87, name: "Italo", status: "confirmed" }, // Checkmark
  { id: 88, name: "Hellom", status: "confirmed" }, // Checkmark
  { id: 89, name: "Sávio", status: "confirmed" }, // Checkmark
  { id: 90, name: "Sávio Jr", status: "pending" },
  { id: 91, name: "Raimundo", status: "pending" },
  { id: 92, name: "Wellton", status: "pending" },
  { id: 93, name: "Igor", status: "pending" },
  { id: 95, name: "Edilson", status: "confirmed" }, // Checkmark
  { id: 96, name: "Jr", status: "pending" },
  { id: 97, name: "Milena", status: "pending" },
  { id: 98, name: "Benone", status: "pending" },
  { id: 99, name: "Rivelino", status: "confirmed" }, // Checkmark
  { id: 100, name: "Vicente", status: "pending" },
  { id: 101, name: "Paulo", status: "pending" },
  { id: 102, name: "Miguel", status: "declined" }, // X Mark
  { id: 103, name: "Elder", status: "pending" },
  { id: 104, name: "Edgar", status: "pending" },
  { id: 105, name: "Oto", status: "pending" },
  { id: 106, name: "Tico", status: "pending" },
  { id: 107, name: "Artur", status: "pending" },
  { id: 108, name: "Ricardo", status: "pending" },
  { id: 109, name: "Rômulo", status: "confirmed" }, // Checkmark
  { id: 110, name: "Esdras", status: "pending" },
  { id: 111, name: "Cláudio", status: "pending" },
  { id: 112, name: "Kaio", status: "pending" },

  // Column 3
  { id: 115, name: "Will", status: "pending" },
  { id: 116, name: "Edvan", status: "pending" },
  { id: 117, name: "Marcos Aurélio", status: "pending" },
  { id: 118, name: "Vitor", status: "pending" },
  { id: 120, name: "João Paulo", status: "pending" },
  { id: 121, name: "Vinicius", status: "pending" },
  { id: 122, name: "Berg", status: "pending" },
  { id: 124, name: "Bui", status: "pending" },
  { id: 125, name: "R. Filho", status: "pending" },
  { id: 126, name: "Denise", status: "confirmed" }, // Checkmark
  { id: 127, name: "Luiza", status: "confirmed" }, // Checkmark
  { id: 128, name: "Pedro (Tânia)", status: "confirmed" }, // Checkmark
  { id: 129, name: "Hozane", status: "pending" },
  { id: 130, name: "Gabriel", status: "pending" },
  { id: 131, name: "Julie", status: "confirmed" }, // Checkmark
  { id: 132, name: "Liz", status: "confirmed" }, // Checkmark
  { id: 133, name: "Letícia", status: "pending" },
  { id: 134, name: "Giovane", status: "pending" },
  { id: 135, name: "Gabriel", status: "pending" }
];

// App State
let guests = [];
let searchQuery = "";

// DOM Elements
const listPending = document.getElementById("list-pending");
const listConfirmed = document.getElementById("list-confirmed");
const listDeclined = document.getElementById("list-declined");

const countTotal = document.getElementById("count-total");
const countPending = document.getElementById("count-pending");
const countConfirmed = document.getElementById("count-confirmed");
const countDeclined = document.getElementById("count-declined");

const countColPending = document.getElementById("count-col-pending");
const countColConfirmed = document.getElementById("count-col-confirmed");
const countColDeclined = document.getElementById("count-col-declined");

const badgePending = document.getElementById("badge-pending");
const badgeConfirmed = document.getElementById("badge-confirmed");
const badgeDeclined = document.getElementById("badge-declined");

const progressPending = document.getElementById("progress-pending");
const progressConfirmed = document.getElementById("progress-confirmed");
const progressDeclined = document.getElementById("progress-declined");

const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const addGuestForm = document.getElementById("add-guest-form");
const newGuestNameInput = document.getElementById("new-guest-name");

const btnExportWhatsapp = document.getElementById("btn-export-whatsapp");
const btnResetList = document.getElementById("btn-reset-list");
const toastContainer = document.getElementById("toast-container");

const mobileTabs = document.querySelectorAll(".tab-btn");
const columns = document.querySelectorAll(".list-column");
const dropZones = document.querySelectorAll(".column-drop-zone");

// -------------------------------------------------------------
// Initialization & Storage
// -------------------------------------------------------------

function init() {
  const savedGuests = localStorage.getItem("aniver_list_guests");
  if (savedGuests) {
    try {
      guests = JSON.parse(savedGuests);
    } catch (e) {
      console.error("Erro ao ler convidados salvos, restaurando padrão.", e);
      guests = [...INITIAL_GUESTS];
      saveToStorage();
    }
  } else {
    guests = [...INITIAL_GUESTS];
    saveToStorage();
  }
  
  setupEventListeners();
  render();
  showToast("Lista carregada com sucesso!", "success");
}

function saveToStorage() {
  localStorage.setItem("aniver_list_guests", JSON.stringify(guests));
}

// -------------------------------------------------------------
// Render & Layout Updates
// -------------------------------------------------------------

function render() {
  // Clear lists
  listPending.innerHTML = "";
  listConfirmed.innerHTML = "";
  listDeclined.innerHTML = "";

  // Filter and sort guests by name
  const filteredGuests = guests.filter(guest => 
    guest.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .includes(searchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
  );

  // Group by status
  const pendingList = filteredGuests.filter(g => g.status === "pending");
  const confirmedList = filteredGuests.filter(g => g.status === "confirmed");
  const declinedList = filteredGuests.filter(g => g.status === "declined");

  // Render lists
  renderListColumn(pendingList, listPending, "pending");
  renderListColumn(confirmedList, listConfirmed, "confirmed");
  renderListColumn(declinedList, listDeclined, "declined");

  // Update Stats & Dashboard
  updateStats();
}

function renderListColumn(guestSublist, container, status) {
  const emptyState = container.previousElementSibling;
  
  if (guestSublist.length === 0) {
    emptyState.style.display = "block";
    if (searchQuery) {
      emptyState.querySelector("p").textContent = "Nenhum resultado encontrado";
    } else {
      const messages = {
        pending: "Nenhum convidado pendente",
        confirmed: "Nenhum convidado confirmado",
        declined: "Nenhum convidado recusado"
      };
      emptyState.querySelector("p").textContent = messages[status];
    }
  } else {
    emptyState.style.display = "none";
    
    // Sort names alphabetically
    guestSublist.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    guestSublist.forEach(guest => {
      const card = createGuestCard(guest);
      container.appendChild(card);
    });
  }
}

function createGuestCard(guest) {
  const li = document.createElement("li");
  li.className = `guest-card`;
  li.setAttribute("draggable", "true");
  li.setAttribute("data-id", guest.id);
  
  // Highlight card if it has matching search query (only if searching)
  if (searchQuery && guest.name.toLowerCase().includes(searchQuery.toLowerCase())) {
    li.classList.add("highlight-match");
  }

  // Create card details
  const details = document.createElement("div");
  details.className = "guest-details";
  
  const nameSpan = document.createElement("span");
  nameSpan.className = "guest-name";
  nameSpan.textContent = guest.name;
  
  const meta = document.createElement("div");
  meta.className = "guest-meta";
  
  const idSpan = document.createElement("span");
  idSpan.className = "guest-id";
  idSpan.textContent = `#${guest.id}`;
  
  meta.appendChild(idSpan);
  details.appendChild(nameSpan);
  details.appendChild(meta);
  li.appendChild(details);

  // Actions Container
  const actions = document.createElement("div");
  actions.className = "guest-actions";

  // Create buttons depending on status
  if (guest.status === "pending") {
    // Confirm button
    const btnConfirm = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`,
      "Confirmar presença",
      "confirm",
      () => moveGuest(guest.id, "confirmed")
    );
    // Decline button
    const btnDecline = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>`,
      "Recusar convite",
      "decline",
      () => moveGuest(guest.id, "declined")
    );
    actions.appendChild(btnConfirm);
    actions.appendChild(btnDecline);
  } else if (guest.status === "confirmed") {
    // Pend button
    const btnPending = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      "Mudar para pendente",
      "pending",
      () => moveGuest(guest.id, "pending")
    );
    // Decline button
    const btnDecline = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>`,
      "Recusar convite",
      "decline",
      () => moveGuest(guest.id, "declined")
    );
    actions.appendChild(btnPending);
    actions.appendChild(btnDecline);
  } else if (guest.status === "declined") {
    // Pend button
    const btnPending = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      "Mudar para pendente",
      "pending",
      () => moveGuest(guest.id, "pending")
    );
    // Confirm button
    const btnConfirm = createIconButton(
      `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`,
      "Confirmar presença",
      "confirm",
      () => moveGuest(guest.id, "confirmed")
    );
    actions.appendChild(btnPending);
    actions.appendChild(btnConfirm);
  }

  // Common Delete button
  const btnDelete = createIconButton(
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>`,
    "Excluir convidado",
    "delete",
    () => deleteGuest(guest.id, li)
  );
  actions.appendChild(btnDelete);
  
  li.appendChild(actions);

  // Setup Drag & Drop Events on Card
  li.addEventListener("dragstart", (e) => {
    li.classList.add("dragging");
    e.dataTransfer.setData("text/plain", guest.id);
    e.dataTransfer.effectAllowed = "move";
  });

  li.addEventListener("dragend", () => {
    li.classList.remove("dragging");
  });

  return li;
}

function createIconButton(svgHtml, title, className, onClick) {
  const btn = document.createElement("button");
  btn.className = `btn-icon ${className}`;
  btn.innerHTML = svgHtml;
  btn.title = title;
  btn.setAttribute("aria-label", title);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    onClick();
  });
  return btn;
}

function updateStats() {
  const total = guests.length;
  const pending = guests.filter(g => g.status === "pending").length;
  const confirmed = guests.filter(g => g.status === "confirmed").length;
  const declined = guests.filter(g => g.status === "declined").length;

  // Update counts in dashboard cards
  countTotal.textContent = total;
  countPending.textContent = pending;
  countConfirmed.textContent = confirmed;
  countDeclined.textContent = declined;

  // Update counts in column headers
  countColPending.textContent = pending;
  countColConfirmed.textContent = confirmed;
  countColDeclined.textContent = declined;

  // Update badges on mobile tabs
  badgePending.textContent = pending;
  badgeConfirmed.textContent = confirmed;
  badgeDeclined.textContent = declined;

  // Update progress bars
  const pPending = total > 0 ? (pending / total) * 100 : 0;
  const pConfirmed = total > 0 ? (confirmed / total) * 100 : 0;
  const pDeclined = total > 0 ? (declined / total) * 100 : 0;

  progressPending.style.width = `${pPending}%`;
  progressConfirmed.style.width = `${pConfirmed}%`;
  progressDeclined.style.width = `${pDeclined}%`;
}

// -------------------------------------------------------------
// Guest Mutations
// -------------------------------------------------------------

function moveGuest(id, newStatus) {
  const guestIndex = guests.findIndex(g => g.id === id);
  if (guestIndex === -1) return;

  const oldStatus = guests[guestIndex].status;
  if (oldStatus === newStatus) return;

  // Get card element to perform short visual fade out before render
  const card = document.querySelector(`.guest-card[data-id="${id}"]`);
  if (card) {
    card.style.opacity = "0";
    card.style.transform = "scale(0.85)";
    card.style.transition = "all 0.15s ease";
  }

  setTimeout(() => {
    guests[guestIndex].status = newStatus;
    saveToStorage();
    render();
    
    const statusLabels = {
      pending: "Pendente",
      confirmed: "Confirmado(a)",
      declined: "Recusado(a)"
    };
    showToast(`${guests[guestIndex].name} movido(a) para ${statusLabels[newStatus]}.`, "info");
  }, 150);
}

function deleteGuest(id, cardElement) {
  const guestIndex = guests.findIndex(g => g.id === id);
  if (guestIndex === -1) return;
  
  const name = guests[guestIndex].name;
  
  if (confirm(`Deseja realmente remover ${name} da lista?`)) {
    // Fade out animation
    cardElement.style.opacity = "0";
    cardElement.style.transform = "translateX(50px)";
    cardElement.style.transition = "all 0.2s ease";
    
    setTimeout(() => {
      guests.splice(guestIndex, 1);
      saveToStorage();
      render();
      showToast(`${name} foi removido(a) da lista.`, "warning");
    }, 200);
  }
}

function addGuest(name) {
  const trimmedName = name.trim();
  if (!trimmedName) return;

  // ID Generation
  const newId = guests.length > 0 ? Math.max(...guests.map(g => g.id)) + 1 : 1;
  
  const newGuest = {
    id: newId,
    name: trimmedName,
    status: "pending"
  };

  guests.push(newGuest);
  saveToStorage();
  
  // Reset search to make sure the added guest is visible
  if (searchQuery) {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
  }

  render();
  showToast(`${trimmedName} foi adicionado(a) como Pendente.`, "success");
  
  // Highlight the newly created card briefly
  setTimeout(() => {
    const newCard = document.querySelector(`.guest-card[data-id="${newId}"]`);
    if (newCard) {
      newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      newCard.classList.add("highlight-match");
      setTimeout(() => {
        newCard.classList.remove("highlight-match");
      }, 2000);
    }
  }, 300);
}

// -------------------------------------------------------------
// Interactive Event Listeners
// -------------------------------------------------------------

function setupEventListeners() {
  // Search Events
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (searchQuery.trim().length > 0) {
      clearSearchBtn.style.display = "block";
    } else {
      clearSearchBtn.style.display = "none";
    }
    render();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    render();
    searchInput.focus();
  });

  // Add Guest Submit
  addGuestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = newGuestNameInput.value;
    if (name) {
      addGuest(name);
      newGuestNameInput.value = "";
      newGuestNameInput.focus();
    }
  });

  // Reset list
  btnResetList.addEventListener("click", () => {
    if (confirm("ATENÇÃO: Isso irá apagar todas as alterações e restaurar a lista original de convidados do papel. Deseja continuar?")) {
      guests = [...INITIAL_GUESTS];
      saveToStorage();
      render();
      showToast("Lista original restaurada!", "success");
    }
  });

  // Export to Whatsapp Copy
  btnExportWhatsapp.addEventListener("click", () => {
    const confirmedGuests = guests
      .filter(g => g.status === "confirmed")
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      
    if (confirmedGuests.length === 0) {
      showToast("Não há convidados confirmados na lista para copiar.", "error");
      return;
    }

    const textToCopy = `📋 *Lista de Confirmados - Aniversário* 🥳\n` + 
      `Total: ${confirmedGuests.length} confirmados\n\n` +
      confirmedGuests.map((g, idx) => `${idx + 1}. ${g.name}`).join("\n");

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        showToast("Lista de confirmados copiada para a área de transferência!", "success");
      })
      .catch(err => {
        console.error("Erro ao copiar lista", err);
        showToast("Não foi possível copiar automaticamente. Tente novamente.", "error");
      });
  });

  // Mobile Tabs Clicks
  mobileTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Deactivate current active tab
      mobileTabs.forEach(t => t.classList.remove("active"));
      columns.forEach(c => c.classList.remove("active"));

      // Activate clicked tab
      tab.classList.add("active");
      const targetTab = tab.getAttribute("data-tab");
      
      const colMap = {
        pending: "col-pending",
        confirmed: "col-confirmed",
        declined: "col-declined"
      };
      
      const activeCol = document.getElementById(colMap[targetTab]);
      if (activeCol) {
        activeCol.classList.add("active");
      }
    });
  });

  // Drag and drop events on zones
  dropZones.forEach(zone => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drag-over");
    });

    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      
      const guestId = parseInt(e.dataTransfer.getData("text/plain"), 10);
      const targetStatus = zone.getAttribute("data-status");
      
      if (!isNaN(guestId)) {
        moveGuest(guestId, targetStatus);
      }
    });
  });
}

// -------------------------------------------------------------
// Toast Notification Helper
// -------------------------------------------------------------

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  // Icon select depending on type
  let icon = "ℹ️";
  if (type === "success") icon = "✅";
  if (type === "warning") icon = "⚠️";
  if (type === "error") icon = "❌";

  toast.innerHTML = `
    <span>${icon} &nbsp;${message}</span>
    <button class="toast-close">&times;</button>
  `;

  toastContainer.appendChild(toast);

  // Close button listener
  toast.querySelector(".toast-close").addEventListener("click", () => {
    dismissToast(toast);
  });

  // Auto dismiss after 3.5s
  setTimeout(() => {
    dismissToast(toast);
  }, 3500);
}

function dismissToast(toast) {
  toast.style.opacity = "0";
  toast.style.transform = "translateY(8px) scale(0.95)";
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 300);
}

// Launch app!
window.addEventListener("DOMContentLoaded", init);
