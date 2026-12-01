const feeds = document.querySelectorAll(".KotakReels");
const items = Array.from(feeds).flatMap((feed) =>
  Array.from(feed.querySelectorAll(".reel-item"))
);

function getIndex() {
  const activeFeed =
    document.querySelector(".screen.active .KotakReels") ||
    document.querySelector(".KotakReels");

  if (!activeFeed) return 0;

  const top = activeFeed.getBoundingClientRect().top;
  const feedItems = Array.from(activeFeed.querySelectorAll(".reel-item"));

  let indexTerdekat = 0;
  let jarakTerkecil = Infinity;

  feedItems.forEach((item, idx) => {
    const jarak = Math.abs(item.getBoundingClientRect().top - top);
    if (jarak < jarakTerkecil) {
      jarakTerkecil = jarak;
      indexTerdekat = idx;
    }
  });

  return indexTerdekat;
}

const tombol2 = document.getElementById("selanjutnya2");

function munculkan(jenis) {
  const targetItems = document.querySelectorAll(`.reel-item.${jenis}`);

  targetItems.forEach((el) => {
    el.classList.remove(jenis);
  });

  const penutup4 = document.querySelector(`.reel-item.off`);
  penutup4.classList.remove("off");

  scrollKeIndex(getIndex() + 1);
tombol2.classList.add("on");
}

const tombol = document.getElementById("selanjutnya");

function scrollKeIndex(tujuan) {
    const batas = Math.max(0, (Math.min(items.length - 1, tujuan)));
    items[batas].scrollIntoView({ behavior: "smooth", block: "start"});
    tombol.classList.add("on");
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
feeds.forEach((feed) => {
  const feeditems = Array.from(feed.querySelectorAll(".reel-item"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector("video");
        if (!video) return;

        applyMute(video, isMuted);

        if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
          video.play().catch(() => {});
          if (typeof tombol !== "undefined" && tombol) {
            tombol.classList.add("on");
          }
        } else {
          video.pause();
          video.currentTime = 0;
        }
      });
    },
    {
      root: feed,
      threshold: [0.75]
    }
  );

  items.forEach((item) => observer.observe(item));
});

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

const screens = document.querySelectorAll(".screen");
const langkah = document.querySelectorAll(".step > div");

function goToStep(stepNumber) {
  screens.forEach((screen) => {
    // Bandingkan nomor tahap saat ini dengan target
    if (Number(screen.dataset.step) === stepNumber) {
      screen.classList.add("active");
      
      }
      
    else {
      screen.classList.remove("active");

      // Penting: Pause semua video di layar yang disembunyikan agar suaranya tidak bocor
      const videos = screen.querySelectorAll("video");
      videos.forEach((vid) => vid.pause());
    }
  });

  langkah.forEach((angka) => {
    const nilaiStep = Number(angka.dataset.step);
        if (nilaiStep <= stepNumber) {
            angka.className = "on";
        } else { angka.className = "";}
  });
  };

const form1 = document.getElementById("form1");
const form2 = document.getElementById("form2");
const form3 = document.getElementById("form3");
const form4 = document.getElementById("form4");
const form5 = document.getElementById("form5");
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyb8P1sMwODY0Ru4Zvu6H3-oeQQ5hNTcqejxsompP5kyko-oL2WmFycx_Vp3kVtfzlGtg/exec";

// Fungsi pembantu agar kode fetch tidak ditulis berulang-ulang
async function kirimData(payload, formElement) {
  await fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });

  alert("Data berhasil dikirim!");
  formElement.reset();
}

if (form1) {
  form1.addEventListener("submit", async (e) => {
    e.preventDefault(); 
    const fd = new FormData(form1); 
    const payload = {
      formType: "Sheet1", // 3. Penanda tujuan sheet
      nama: fd.get("nama"),
      umur: fd.get("umur"),
      sosmed: fd.get("sosmed"),
      platform: fd.get("platform")
    };

    await kirimData(payload, form1);
    goToStep(2);

  });
}

let waktuPlayPertama = null; // Menyimpan timestamp saat video pertama kali play

// Pasang listener 'play' ke semua video di feed
document.querySelectorAll(".reel-vid video").forEach((video) => {
  video.addEventListener("play", () => {
    if (waktuPlayPertama === null) {
      waktuPlayPertama = performance.now();
    }
  });
});

function hitungWaktuHinggaSubmit() {
  if (waktuPlayPertama === null) {
    return 0; // Belum ada video yang pernah di-play sebelum submit
  }

  const selisihDetik = (performance.now() - waktuPlayPertama) / 1000;
  return Number(selisihDetik.toFixed(2)); // Dibulatkan 2 desimal
}

if (form2) {
form2.addEventListener("submit", async (e) => {
  e.preventDefault();

  const durasiSampaiSubmit = hitungWaktuHinggaSubmit();

  const payload = {
    formType: "Sheet2",
    indexTerdekat: getIndex(),
    waktuHinggaSubmitDetik: durasiSampaiSubmit
  };

  await kirimData(payload, form2);

  goToStep(3);
  waktuPlayPertama = null;
});
}

if (form3) {
  form3.addEventListener("submit", async (e) => {
    e.preventDefault(); 
    const fd = new FormData(form3); 
    const payload = {
      formType: "Sheet3", // 3. Penanda tujuan sheet
      dorongan: fd.get("dorongan"),
      penasaran: fd.get("penasaran"),
      emosi: fd.get("emosi"),
      relevansi: fd.get("relevansi")
    };

    await kirimData(payload, form3);
    goToStep(4);

  });
}

if (form4) {
form4.addEventListener("submit", async (e) => {
  e.preventDefault();

  const durasiSampaiSubmit = hitungWaktuHinggaSubmit();

  const payload = {
    formType: "Sheet4",
    indexTerdekat: getIndex(),
    waktuHinggaSubmitDetik: durasiSampaiSubmit
  };

  await kirimData(payload, form4);

  goToStep(5);
  waktuPlayPertama = null;
});
}

if (form5) {
  form5.addEventListener("submit", async (e) => {
    e.preventDefault(); 
    const fd = new FormData(form5); 
    const payload = {
      formType: "Sheet5", // 3. Penanda tujuan sheet
      dorongan1: fd.get("dorongan1"),
      penasaran1: fd.get("penasaran1"),
      emosi1: fd.get("emosi1"),
      relevansi1: fd.get("relevansi1"),
      kurang: fd.get("kurang"),
      bagian: fd.get("bagian")
    };

    await kirimData(payload, form5);
    goToStep(6);

  });
}