// Videos: assets/videos/2010_ID.mp4 ... 2019_ID.mp4
// Photos: assets/photos/2010-1 ... 2010-16 (.png, .jpg or .jpeg) (same pattern for each year)
const videoTitles = {
  2010: "Ngayong Pasko Magniningning ang Pilipino",
  2011: "Da Best Ang Pasko Ng Pilipino",
  2012: "Lumiliwanag ang Mundo sa Kwento ng Pasko",
  2013: "Magkasama Tayo Sa Kwento Ng Pasko",
  2014: "Thank You, Ang Babait Ninyo",
  2015: "Thank You For The Love",
  2016: "Isang Pamilya Tayo Ngayong Pasko",
  2017: "Just Love Ngayong Christmas",
  2018: "Family Is Love",
  2019: "Family Is Forever"
};

const yearGrid = document.getElementById("yearGrid");
const stagePhotos = document.getElementById("stagePhotos");
const memoryVideo = document.getElementById("memoryVideo");
let selectedYear = 2015;

// Position of each photo in the frame: [left %, top %, tilt in degrees]
const spots = [
  [13,18,-8], [28,15,6], [43,17,-3], [57,15,2], [72,17,7], [87,19,-5],
  [11,40,5], [89,40,6], [12,62,-4], [88,63,10],
  [13,82,7], [28,85,-5], [43,83,3], [57,85,8], [72,82,-9], [87,80,12]
];

function loadImage(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function showPhotos(year) {
  stagePhotos.innerHTML = "";
  const found = (await Promise.all(
    spots.map(async (_, i) => {
      for (const type of ["png", "jpg", "jpeg"]) {
        const src = await loadImage(`assets/photos/${year}-${i + 1}.${type}`);
        if (src) return src;
      }
      return null;
    })
  )).filter(Boolean);

  // Stop if there are no photos, or another year was picked while loading
  if (!found.length || year !== selectedYear) return;

  // With fewer than 16 photos, they repeat to fill the frame
  stagePhotos.innerHTML = spots.map(([x, y, tilt], i) =>
    `<img src="${found[i % found.length]}" alt="" style="left:${x}%; top:${y}%; transform:translate(-50%,-50%) rotate(${tilt}deg)">`
  ).join("");
}

function showYear(year) {
  selectedYear = year;
  document.getElementById("selectedYearLabel").textContent = year;
  document.getElementById("memoryTitle").textContent = `Christmas in ${year}`;
  document.getElementById("videoTitle").textContent = videoTitles[year];

  showPhotos(year);
  memoryVideo.src = `assets/videos/${year}_ID.mp4`;

  yearGrid.innerHTML = Object.keys(videoTitles).map(y => `
    <button class="year-card ${Number(y) === year ? "selected" : ""}" data-year="${y}" aria-pressed="${Number(y) === year}">
      <span class="snowflake">✳</span>
      <strong>${y}</strong>
      <small>${Number(y) === year ? "NOW REVISITING" : "UNLOCK MEMORY"}</small>
    </button>`).join("");
}

yearGrid.addEventListener("click", event => {
  const card = event.target.closest(".year-card");
  if (!card) return;
  showYear(Number(card.dataset.year));
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
  memoryVideo.play().catch(() => {});
});

showYear(selectedYear);