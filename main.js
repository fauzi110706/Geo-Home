/* script.js — manage modal, next/prev, load more, dark toggle, progress animation */

document.addEventListener("DOMContentLoaded", () => {
  // --------------------------
  // DATA (10 rumah, detailed)
  // --------------------------
  const houseData = {
    1: {
      title: "Green Valley",
      location: "Cikarang Selatan",
      img: "foto perumahan1.jpg",
      lb: "90 m²",
      lt: "120 m²",
      kt: 3,
      km: 2,
      carport: "1 Mobil",
      listrik: "2200 VA",
      air: "PDAM",
      school: "0.8 km",
      hospital: "1.5 km",
      transport: "0.6 km",
      env: "Perumahan (Tenang)", 
      material: "Bata, Beton",
      year: "2018",
      score_k: 8,
      score_f: 8,
      score_b: 8,
      desc: "Rumah nyaman di perumahan tinggi, drainase baik, dekat sekolah dan transportasi umum. Keamanan lingkungan aktif."
    },
    2: {
      title: "Emerald Park",
      location: "Tangerang",
      img: "foto perumahan2.jpg",
      lb: "110 m²",
      lt: "140 m²",
      kt: 3,
      km: 2,
      carport: "2 Mobil",
      listrik: "3500 VA",
      air: "Sumur+PDAM",
      school: "0.4 km",
      hospital: "2.0 km",
      transport: "1.0 km",
      env: "Perumahan (Semi-Urban)",
      material: "Bata Ringan",
      year: "2020",
      score_k: 9,
      score_f: 8,
      score_b: 9,
      desc: "Perumahan modern, CCTV & pos keamanan, fasilitas dekat. Aman dari banjir karena elevasi cukup tinggi."
    },
    3: {
      title: "Sentosa Residence",
      location: "Surabaya",
      img: "foto perumaha3jpg.jpg",
      lb: "130 m²",
      lt: "180 m²",
      kt: 4,
      km: 3,
      carport: "2 Mobil",
      listrik: "4400 VA",
      air: "PDAM",
      school: "1.2 km",
      hospital: "2.5 km",
      transport: "1.0 km",
      env: "Residensial (Premium)",
      material: "Beton Bertulang",
      year: "2016",
      score_k: 7,
      score_f: 8,
      score_b: 6,
      desc: "Lingkungan premium dengan taman, keamanan baik, akses fasilitas bagus namun beberapa area rendah banjir di pinggir jalan."
    },
    4: {
      title: "Sakura Residence",
      location: "Bekasi",
      img: "foto perumaha4jpg.jpg",
      lb: "85 m²",
      lt: "100 m²",
      kt: 2,
      km: 1,
      carport: "1 Mobil",
      listrik: "1300 VA",
      air: "Sumur",
      school: "1.8 km",
      hospital: "3.0 km",
      transport: "2.2 km",
      env: "Perumahan (Perkotaan)",
      material: "Bata",
      year: "2012",
      score_k: 8,
      score_f: 7,
      score_b: 5,
      desc: "Kawasan berkembang, akses terutama dengan kendaraan pribadi. Perlu perbaikan drainase di beberapa titik."
    },
    5: {
      title: "Mawar Estate",
      location: "Bandung",
      img: "foto perumahan5.jpg",
      lb: "150 m²",
      lt: "220 m²",
      kt: 4,
      km: 3,
      carport: "2 Mobil",
      listrik: "5500 VA",
      air: "PDAM",
      school: "0.6 km",
      hospital: "1.3 km",
      transport: "0.9 km",
      env: "Residensial (Premium)",
      material: "Beton, Batu Alam",
      year: "2019",
      score_k: 9,
      score_f: 9,
      score_b: 8,
      desc: "Rumah mewah dekat fasilitas, lingkungan hijau dan elevasi tinggi membuatnya aman dari banjir."
    },
    6: {
      title: "Mentari Residence",
      location: "Depok",
      img: "foto perumahan6.jpg",
      lb: "95 m²",
      lt: "110 m²",
      kt: 3,
      km: 2,
      carport: "1 Mobil",
      listrik: "2200 VA",
      air: "PDAM",
      school: "1.1 km",
      hospital: "2.0 km",
      transport: "0.8 km",
      env: "Perumahan (Suburban)",
      material: "Bata Ringan",
      year: "2015",
      score_k: 7,
      score_f: 7,
      score_b: 6,
      desc: "Lingkungan nyaman untuk keluarga muda, beberapa titik rawan genangan saat hujan lebat."
    },
  };

  // --------------------------
  // LOAD MORE LOGIC
  // --------------------------
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const hiddenCards = document.querySelectorAll(".house-card.hidden");
  let visibleCount = 3;

  if(loadMoreBtn){
    loadMoreBtn.addEventListener("click", () => {
      // reveal next 3 hidden
      for(let i=0;i<3 && i<hiddenCards.length;i++){
        if(hiddenCards[i]) hiddenCards[i].classList.remove("hidden");
      }
      // after reveal update list (re-query)
      const remain = document.querySelectorAll(".house-card.hidden").length;
      // remove revealed from NodeList by reloading page state
      const newHidden = document.querySelectorAll(".house-card.hidden");
      newHidden.forEach((c, idx) => {
        // do nothing here
      });
      // if none left hide button
      if(document.querySelectorAll(".house-card.hidden").length === 0){
        loadMoreBtn.style.display = "none";
      }
      // rebind learn buttons for newly shown (delegation better)
      bindLearnBtns();
    });
  }

  // --------------------------
  // MODAL & NAV BUTTONS
  // --------------------------
  const modal = document.getElementById("modal");
  const modalClose = document.getElementById("modalClose") || document.querySelector(".modal-close");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const contactSeller = document.getElementById("contactSeller");

  let currentId = 1;

  function openModalById(id){
    const data = houseData[id];
    if(!data) return;
    currentId = id;

    // set image & text
    document.getElementById("modal-img").src = data.img;
    document.getElementById("modal-title").innerText = data.title;
    document.getElementById("modal-location").innerText = "📍 " + data.location;

    // specs
    document.getElementById("spec-lb").innerText = data.lb;
    document.getElementById("spec-lt").innerText = data.lt;
    document.getElementById("spec-kt").innerText = data.kt + " kamar";
    document.getElementById("spec-km").innerText = data.km + " kamar";
    document.getElementById("spec-carport").innerText = data.carport;
    document.getElementById("spec-listrik").innerText = data.listrik;
    document.getElementById("spec-air").innerText = data.air;

    document.getElementById("spec-school").innerText = data.school;
    document.getElementById("spec-hospital").innerText = data.hospital;
    document.getElementById("spec-transport").innerText = data.transport;
    document.getElementById("spec-env").innerText = data.env;
    document.getElementById("spec-material").innerText = data.material;
    document.getElementById("spec-year").innerText = data.year;

    // scores (progress)
    const sec = document.getElementById("score-sec");
    const fas = document.getElementById("score-fas");
    const ban = document.getElementById("score-ban");
    const secText = document.getElementById("score-sec-text");
    const fasText = document.getElementById("score-fas-text");
    const banText = document.getElementById("score-ban-text");

    sec.style.width = (data.score_k * 10) + "%";
    fas.style.width = (data.score_f * 10) + "%";
    ban.style.width = (data.score_b * 10) + "%";

    secText.innerText = data.score_k + "/10";
    fasText.innerText = data.score_f + "/10";
    banText.innerText = data.score_b + "/10";

    // desc
    document.getElementById("modal-desc").innerText = data.desc;

    // contact seller link (mailTo example)
    if(contactSeller) contactSeller.href = `mailto:info@geo-home.com?subject=Info%20Rumah%20${encodeURIComponent(data.title)}&body=Halo,%20saya%20ingin%20tahu%20lebih%20lanjut%20mengenai%20${encodeURIComponent(data.title)}.`;

    // show modal
    modal.style.display = "flex";

    // small animation reset then animate progress (reflow)
    sec.style.width = "0%";
    fas.style.width = "0%";
    ban.style.width = "0%";
    setTimeout(() => {
      sec.style.width = (data.score_k * 10) + "%";
      fas.style.width = (data.score_f * 10) + "%";
      ban.style.width = (data.score_b * 10) + "%";
    }, 50);
  }

  function closeModal(){
    modal.style.display = "none";
  }

  // bind to close buttons
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("closeBottom").addEventListener("click", closeModal);
  window.addEventListener("click", (e) => { if(e.target === modal) closeModal(); });

  // prev / next
  document.getElementById("prevBtn").addEventListener("click", () => {
    let prev = currentId - 1;
    if(prev < 1) prev = Object.keys(houseData).length;
    openModalById(prev);
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    let next = currentId + 1;
    if(next > Object.keys(houseData).length) next = 1;
    openModalById(next);
  });

  // bottom close bound
  document.getElementById("closeBottom").addEventListener("click", closeModal);

  // bind learn buttons (delegation)
  function bindLearnBtns(){
    const buttons = document.querySelectorAll(".learn-btn");
    buttons.forEach(btn => {
      btn.onclick = () => {
        const id = parseInt(btn.getAttribute("data-id"),10);
        openModalById(id);
      };
    });
  }
  bindLearnBtns();

  // init open first modal by default? (not necessary)
  // openModalById(1);

  // DARK MODE TOGGLE
  const darkToggle = document.getElementById("darkToggle");
  darkToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("light-mode");
    // store preference
    if(document.documentElement.classList.contains("light-mode")){
      localStorage.setItem("theme","light");
    } else {
      localStorage.setItem("theme","dark");
    }
  });

  // load theme preference
  const saved = localStorage.getItem("theme");
  if(saved === "light"){
    document.documentElement.classList.add("light-mode");
  }

});
