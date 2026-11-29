const feed = document.querySelector(".KotakReels");
const items = Array.from(feed.querySelectorAll(".reel-item"));

function getIndex() {
    const top = feed.getBoundingClientRect().top;
    let indexTerdekat = 0;
    let jarakTerkecil = Infinity;

    items.forEach((item, index) => {
        const jarak = Math.abs(item.getBoundingClientRect().top - top);
        if (jarak < jarakTerkecil) {
            jarakTerkecil = jarak;
            indexTerdekat = index;
        }
    })
    return indexTerdekat;
}

function scrollKeIndex(tujuan) {
    const batas = Math.max(0, (Math.min(items.length - 1, tujuan)));
    items[batas].scrollIntoView({ behavior: "smooth", block: "start"});
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
        event.preventDefault();
        scrollKeIndex(getIndex() + 1);
        console.log("turun");
        items.forEach((item) => {
  const video = item.querySelector("video");
  if (!video) return;

  applyMute(video, isMuted);
    })
        } else if (event.key === "ArrowUp") {
        event.preventDefault();
        scrollKeIndex(getIndex() - 1);
        console.log("naik");
        items.forEach((item) => {
  const video = item.querySelector("video");
  if (!video) return;

  applyMute(video, isMuted);
    })
}
});

const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target.querySelector("video");
      if (!video) return;

        applyMute(video, isMuted);

      if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
        video.play().catch(() => {
        });
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  },
  {
    root: feed,
    threshold: [0, 0.75, 1]
  }
);

let isMuted = true;

function applyMute(videoEl, mutedState) {
  if (!videoEl) return;
  videoEl.muted = mutedState;
}

items.forEach((item) => {
  const video = item.querySelector("video");
  if (!video) return;

  video.addEventListener("click", () => {
    if (video.muted === true) {
      isMuted = false;
    } else {
      isMuted = true;
    }

    applyMute(video, isMuted);
  });
});

items.forEach((item) => videoObserver.observe(item));

const screens = document.querySelectorAll(".screen");
const langkah = document.querySelectorAll(".step");

function goToStep(stepNumber) {
  screens.forEach((screen) => {
    // Bandingkan nomor tahap saat ini dengan target
    if (Number(screen.dataset.step) === stepNumber) {
      screen.classList.add("active");
      langkah.forEach((angka) => {
        if (angka <= stepNumber) {
            angka.className = "on";
        } else { angka.className = "";}
      });
      
    } else {
      screen.classList.remove("active");
      
      // Penting: Pause semua video di layar yang disembunyikan agar suaranya tidak bocor
      const videos = screen.querySelectorAll("video");
      videos.forEach((vid) => vid.pause());
    }
  });
}

const form = document.querySelector("form");
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzysITFUa5Cao6KPZ8AKfbnQJ-0Ith2adNPhaSFEgGtRzvL3fkINkwcjJNvi7-5CMUy7A/exec";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama")?.value.trim() || "";
  const umur = document.getElementById('umur')?.value.trim() || "";
  const sosmed = document.querySelector('input[name="sosmed"]:checked')?.value || "";
  const platform = Array.from(
    document.querySelectorAll('input[name="platform"]:checked')
  ).map((el) => el.value);

  const payload = { nama, umur, sosmed, platform };

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    alert("Data berhasil dikirim!");
    form.reset();
  } catch (error) {
    console.error("Gagal mengirim:", error);
    alert("Terjadi kesalahan saat mengirim data.");
  }
});