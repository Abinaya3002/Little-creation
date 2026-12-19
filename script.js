
const memories = [
  {
    title: "That random afternoon",
    date: "A day worth keeping",
    image: "images/memory1.jpg",
    story: "One of those ordinary moments that somehow became a favourite little memory."
  },
  {
    title: "The silly little incident",
    date: "A tiny flashback",
    image: "images/memory2.jpg",
    story: "The kind of moment that makes no sense to anyone else, but belongs here."
  },
  {
    title: "Somewhere in between",
    date: "A forgotten chapter",
    image: "images/memory3.jpg",
    story: "A small detail, a familiar place, and a moment that stayed."
  },
  {
    title: "The unexpected plot twist",
    date: "One for the archive",
    image: "images/memory4.jpg",
    story: "It wasn't planned. Maybe that's why it's worth remembering."
  },
  {
    title: "Little chaos",
    date: "A classic moment",
    image: "images/memory5.jpg",
    story: "A collection of tiny things that made this chapter what it was."
  },
  {
    title: "A scene from somewhere",
    date: "Still in the scrapbook",
    image: "images/memory6.jpg",
    story: "No big explanation. Just a memory that deserves its own page."
  }
];

// SECRET ENVELOPES

const secrets = [
  {
    title: "The little coincidence",
    text: "A tiny unexpected moment that somehow became part of the story."
  },
  {
    title: "The familiar chaos",
    text: "A scene that would probably make no sense to anyone else."
  },
  {
    title: "A day in the archive",
    text: "Somewhere between ordinary and unforgettable."
  }
];

// HIDDEN PAGES

const pages = [
  "A familiar place, a random conversation, and a day that stayed.",
  "A little detail from the past, still tucked between these pages.",
  "Not every chapter needs a name. Some can simply exist here."
];

const grid = document.getElementById("memoryGrid");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

// CREATE MEMORY CARDS

memories.forEach((memory, index) => {

  const card = document.createElement("article");
  card.className = "memory";

  const img = document.createElement("img");
  img.src = memory.image;
  img.alt = memory.title;
  img.loading = "lazy";

  img.onerror = () => {
    img.alt = "Add your photo to the images folder";
    img.src = "images/crab-boy.png";
    img.style.objectFit = "contain";
    img.style.padding = "20px";
  };

  const title = document.createElement("h3");
  title.textContent = memory.title;

  const date = document.createElement("p");
  date.textContent = memory.date;

  card.append(img, title, date);

  card.addEventListener("click", () => {
    openMemory(memory);
  });

  grid.appendChild(card);

});

// OPEN MEMORY

function openMemory(memory) {

  modalContent.replaceChildren();

  const img = document.createElement("img");
  img.src = memory.image;
  img.alt = memory.title;

  const title = document.createElement("h2");
  title.textContent = memory.title;

  const story = document.createElement("p");
  story.textContent = memory.story;

  modalContent.append(img, title, story);

  modal.classList.add("show");
}

// CLOSE MODAL

document.getElementById("close").onclick = () => {
  modal.classList.remove("show");
};

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

// EXPLORE BUTTON

document.getElementById("explore").onclick = () => {
  document.getElementById("memories").scrollIntoView({
    behavior: "smooth"
  });
};

// RANDOM MEMORY

document.getElementById("shuffle").onclick = () => {

  const random = memories[
    Math.floor(Math.random() * memories.length)
  ];

  const container = document.getElementById("randomMemory");

  container.textContent = "";

  const title = document.createElement("div");
  title.textContent = "✳ " + random.title + " ✳";

  const story = document.createElement("p");
  story.textContent = random.story;

  container.append(title, story);

};

// SECRET ENVELOPES

document.querySelectorAll(".envelope").forEach((envelope) => {

  envelope.addEventListener("click", () => {

    const item = secrets[
      Number(envelope.dataset.secret)
    ];

    modalContent.replaceChildren();

    const icon = document.createElement("div");
    icon.className = "sketch";
    icon.textContent = "✉";

    const title = document.createElement("h2");
    title.textContent = item.title;

    const text = document.createElement("p");
    text.textContent = item.text;

    modalContent.append(icon, title, text);

    modal.classList.add("show");

  });

});

// HIDDEN SCRAPBOOK PAGES

let pageIndex = 0;

document.getElementById("revealPages")
  .addEventListener("click", () => {

    const page = document.getElementById("hiddenPage");
    const text = document.getElementById("hiddenText");

    text.textContent = pages[pageIndex];

    page.classList.remove("visible");

    void page.offsetWidth;

    page.classList.add("visible");

    pageIndex = (pageIndex + 1) % pages.length;

    page.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });
