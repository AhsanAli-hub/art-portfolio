const grid = document.querySelector("#artwork-grid");
const loadMessage = document.querySelector("#load-message");
const galleryCount = document.querySelector("#gallery-count");
const filterButtons = [...document.querySelectorAll(".filter-pill")];
const dialog = document.querySelector("#artwork-dialog");
const closeButton = document.querySelector(".dialog-close");
const dialogImage = document.querySelector("#dialog-image");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogTools = document.querySelector("#dialog-tools");
const dialogProcess = document.querySelector("#dialog-process");

let artworks = [];
let activeCategory = "All";
let previouslyFocusedElement = null;

function updateFilterCounts() {
  for (const button of filterButtons) {
    const category = button.dataset.category;
    const count = category === "All"
      ? artworks.length
      : artworks.filter((artwork) => artwork.category === category).length;
    button.querySelector(".filter-count").textContent = count;
  }
}

function createArtworkCard(artwork, index) {
  const card = document.createElement("button");
  card.className = "artwork-card";
  card.type = "button";
  card.style.animationDelay = `${Math.min(index, 8) * 45}ms`;
  card.setAttribute("aria-label", `View ${artwork.title}, ${artwork.category}`);

  const imageWrap = document.createElement("span");
  imageWrap.className = "card-image-wrap";

  const image = document.createElement("img");
  image.className = "card-image";
  image.src = artwork.image;
  image.alt = artwork.alt || artwork.title;
  image.loading = "lazy";

  const overlay = document.createElement("span");
  overlay.className = "card-overlay";

  const overlayLabel = document.createElement("span");
  overlayLabel.className = "card-overlay-label";
  overlayLabel.textContent = "View artwork";

  const openIcon = document.createElement("span");
  openIcon.className = "card-open-icon";
  openIcon.setAttribute("aria-hidden", "true");
  openIcon.textContent = "↗";
  overlay.append(overlayLabel, openIcon);
  imageWrap.append(image, overlay);

  const caption = document.createElement("span");
  caption.className = "card-caption";

  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = artwork.title;

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = artwork.category;
  caption.append(title, category);
  card.append(imageWrap, caption);

  card.addEventListener("click", () => openArtwork(artwork, card));
  return card;
}

function renderGallery() {
  const visibleArtworks = activeCategory === "All"
    ? artworks
    : artworks.filter((artwork) => artwork.category === activeCategory);

  grid.replaceChildren(...visibleArtworks.map(createArtworkCard));
  galleryCount.textContent = `${visibleArtworks.length} ${visibleArtworks.length === 1 ? "piece" : "pieces"}`;
  loadMessage.textContent = visibleArtworks.length ? "" : "No artworks in this category just yet.";
}

function openArtwork(artwork, trigger) {
  previouslyFocusedElement = trigger;
  dialogImage.src = artwork.image;
  dialogImage.alt = artwork.alt || artwork.title;
  dialogCategory.textContent = artwork.category;
  dialogTitle.textContent = artwork.title;
  dialogTools.textContent = artwork.tools;
  dialogProcess.textContent = artwork.process;
  dialog.showModal();
  closeButton.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderGallery();
  });
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  previouslyFocusedElement?.focus();
});

async function loadArtworks() {
  try {
    const response = await fetch("artworks.json");
    if (!response.ok) {
      throw new Error(`Could not load artworks.json (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("artworks.json must contain an array of artworks");
    }

    artworks = data;
    updateFilterCounts();
    renderGallery();
  } catch (error) {
    console.error("Unable to load the portfolio gallery:", error);
    loadMessage.textContent = "The gallery could not be loaded. Please try again later.";
  } finally {
    grid.setAttribute("aria-busy", "false");
  }
}

loadArtworks();
