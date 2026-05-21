const scenes = {
  opening: document.getElementById("openingScene"),
  countdown: document.getElementById("countdownScene"),
  balloon: document.getElementById("balloonScene"),
  cake: document.getElementById("cakeScene"),
  blow: document.getElementById("blowScene"),
  dance: document.getElementById("danceScene"),
  letter: document.getElementById("letterScene"),
  gallery: document.getElementById("galleryScene"),
  ending: document.getElementById("endingScene"),
};

const birthdayMusic = document.getElementById("birthdayMusic");
const danceMusic = document.getElementById("danceMusic");

const startBtn = document.getElementById("startBtn");
const blowBtn = document.getElementById("blowBtn");
const toGalleryBtn = document.getElementById("toGalleryBtn");
const toEndingBtn = document.getElementById("toEndingBtn");
const restartBtn = document.getElementById("restartBtn");

const countdownNumber = document.getElementById("countdownNumber");
const miniCountdown = document.getElementById("miniCountdown");
const wishText = document.getElementById("wishText");
const cakeFlames = document.querySelectorAll(".cake-flame");
const candleSmoke = document.getElementById("candleSmoke");
const blowCard = document.getElementById("blowCard");

const galleryImage = document.getElementById("galleryImage");
const galleryCaption = document.getElementById("galleryCaption");
const mainPolaroid = document.getElementById("mainPolaroid");
const photoCategory = document.getElementById("photoCategory");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const soloPreviewRail = document.getElementById("soloPreviewRail");
const togetherPreviewRail = document.getElementById("togetherPreviewRail");

const photos = [
  {
    src: "assets/photos/foto-bersama-01.JPG",
    type: "together",
    label: "Kita",
    caption: "Salah satu foto yang selalu bikin aku senyum diam-diam.",
  },
  {
    src: "assets/photos/foto-bersama-02.jpg",
    type: "together",
    label: "Kita",
    caption: "Momen kecil, tapi rasanya hangat kalau diingat lagi.",
  },
  {
    src: "assets/photos/foto-bersama-03.jpg",
    type: "together",
    label: "Kita",
    caption: "Random, tapi justru bagian random-nya yang aku suka.",
  },
  {
    src: "assets/photos/foto-bersama-04.jpg",
    type: "together",
    label: "Kita",
    caption: "Kalau ini, jangan protes fotonya ya. Aku simpan karena gemas.",
  },
  {
    src: "assets/photos/foto-bersama-05.jpg",
    type: "together",
    label: "Kita",
    caption: "Salah satu potongan hari yang pengin aku simpan baik-baik.",
  },
  {
    src: "assets/photos/foto-bersama-06.jpeg",
    type: "together",
    label: "Kita",
    caption: "Sederhana, tapi terasa seperti rumah kecil di kepala.",
  },
  {
    src: "assets/photos/foto-bersama-07.jpeg",
    type: "together",
    label: "Kita",
    caption: "Semoga nanti kita punya lebih banyak momen manis seperti ini.",
  },
  {
    src: "assets/photos/foto-dia-01.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Kamu di sini lucu banget, jujur.",
  },
  {
    src: "assets/photos/foto-dia-02.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Aku suka versi kamu yang kelihatan hangat seperti ini.",
  },
  {
    src: "assets/photos/foto-dia-03.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Ini salah satu favoritku, jangan tanya kenapa. Pokoknya iya.",
  },
  {
    src: "assets/photos/foto-dia-04.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Ada hal-hal kecil dari kamu yang selalu berhasil bikin hari terasa ringan.",
  },
  {
    src: "assets/photos/foto-dia-05.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Kalau senyummu masuk album, ya memang harus jadi halaman penting.",
  },
  {
    src: "assets/photos/foto-dia-06.jpg",
    type: "solo",
    label: "Kamu",
    caption: "Penutup kecil untuk bagian tentang kamu yang selalu aku sayang.",
  },
];

let currentPhotoIndex = 0;

function showScene(sceneName) {
  Object.values(scenes).forEach((scene) => {
    scene.classList.remove("active");
  });

  scenes[sceneName].classList.add("active");
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playMusic(audio) {
  try {
    audio.currentTime = 0;
    audio.volume = 0.8;
    await audio.play();
  } catch (error) {
    console.log("Musik belum bisa diputar:", error);
  }
}

function stopMusic(audio) {
  audio.pause();
  audio.currentTime = 0;
}

function resetCandleMoment() {
  cakeFlames.forEach((flame) => flame.classList.remove("off"));
  candleSmoke.classList.remove("active");
  blowCard.classList.remove("wish-revealed");
  blowBtn.disabled = false;
  miniCountdown.textContent = "3";
  wishText.textContent = "siap-siap tiup...";
}

async function runMainCountdown() {
  showScene("countdown");

  const numbers = ["3", "2", "1"];

  for (const number of numbers) {
    countdownNumber.textContent = number;
    await delay(900);
  }

  showScene("balloon");
  await delay(5200);

  resetCandleMoment();
  showScene("cake");
}

async function runBlowCandle() {
  blowBtn.disabled = true;
  cakeFlames.forEach((flame) => flame.classList.add("off"));
  candleSmoke.classList.remove("active");
  void candleSmoke.offsetWidth;
  candleSmoke.classList.add("active");

  await delay(950);

  showScene("blow");
  blowCard.classList.remove("wish-revealed");

  const numbers = ["3", "2", "1"];

  for (const number of numbers) {
    miniCountdown.textContent = number;
    wishText.textContent = number === "1" ? "sekarang tiup pelan-pelan..." : "tiup dalam hitungan...";
    await delay(850);
  }

  miniCountdown.textContent = "✨";
  wishText.textContent = "Semoga semua harapan baikmu satu per satu jadi nyata.";
  blowCard.classList.add("wish-revealed");

  stopMusic(birthdayMusic);
  await playMusic(danceMusic);

  await delay(2200);

  showScene("dance");
  await delay(4200);

  showScene("letter");
}

const photoCounter = document.getElementById("photoCounter");
const galleryDots = document.getElementById("galleryDots");

function renderPreviewRail(rail, type) {
  const currentPhoto = photos[currentPhotoIndex];
  const groupedPhotos = photos.filter((photo) => photo.type === type);
  const activeIndex = groupedPhotos.findIndex((photo) => photo.src === currentPhoto.src);
  const windowStart = activeIndex === -1
    ? 0
    : Math.min(Math.max(activeIndex - 1, 0), Math.max(groupedPhotos.length - 4, 0));

  rail.innerHTML = "";

  groupedPhotos.slice(windowStart, windowStart + 4).forEach((photo) => {
    const frame = document.createElement("div");
    const image = document.createElement("img");

    frame.classList.add("mini-memory-frame");
    frame.dataset.src = photo.src;

    if (photo.src === currentPhoto.src) {
      frame.classList.add("active");
    }

    image.src = photo.src;
    image.alt = `Foto ${photo.label.toLowerCase()}`;

    frame.appendChild(image);
    rail.appendChild(frame);
  });
}

function renderGalleryPreviewRails() {
  renderPreviewRail(soloPreviewRail, "solo");
  renderPreviewRail(togetherPreviewRail, "together");
}

function createGalleryDots() {
  galleryDots.innerHTML = "";

  photos.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("gallery-dot");

    if (index === currentPhotoIndex) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      currentPhotoIndex = index;
      renderGallery();
    });

    galleryDots.appendChild(dot);
  });
}

function renderGallery() {
  galleryImage.style.opacity = "0";
  galleryCaption.style.opacity = "0";
  mainPolaroid.style.opacity = "0.82";

  setTimeout(() => {
    const currentPhoto = photos[currentPhotoIndex];

    galleryImage.src = currentPhoto.src;
    galleryCaption.textContent = currentPhoto.caption;
    photoCategory.textContent = currentPhoto.label;
    photoCategory.classList.toggle("is-solo", currentPhoto.type === "solo");

    const currentNumber = String(currentPhotoIndex + 1).padStart(2, "0");
    const totalNumber = String(photos.length).padStart(2, "0");
    photoCounter.textContent = `Memory ${currentNumber} / ${totalNumber}`;

    createGalleryDots();
    renderGalleryPreviewRails();

    galleryImage.style.opacity = "1";
    galleryCaption.style.opacity = "1";
    mainPolaroid.style.opacity = "1";
  }, 180);
}

function nextPhoto() {
  currentPhotoIndex++;

  if (currentPhotoIndex >= photos.length) {
    currentPhotoIndex = 0;
  }

  renderGallery();
}

function prevPhoto() {
  currentPhotoIndex--;

  if (currentPhotoIndex < 0) {
    currentPhotoIndex = photos.length - 1;
  }

  renderGallery();
}

startBtn.addEventListener("click", async () => {
  await playMusic(birthdayMusic);
  await runMainCountdown();
});

blowBtn.addEventListener("click", async () => {
  await runBlowCandle();
});

toGalleryBtn.addEventListener("click", () => {
  renderGallery();
  showScene("gallery");
});

toEndingBtn.addEventListener("click", () => {
  showScene("ending");
});

restartBtn.addEventListener("click", () => {
  stopMusic(birthdayMusic);
  stopMusic(danceMusic);
  resetCandleMoment();
  currentPhotoIndex = 0;
  showScene("opening");
});

nextBtn.addEventListener("click", nextPhoto);
prevBtn.addEventListener("click", prevPhoto);
