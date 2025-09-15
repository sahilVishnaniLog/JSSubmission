// --- DATA ---
// An array of objects to hold our image data.
const images = [
  {
    src: "https://picsum.photos/id/10/800/450",
    alt: "A rocky mountain landscape",
  },
  {
    src: "https://picsum.photos/id/20/800/450",
    alt: "A foggy forest path",
  },
  {
    src: "https://picsum.photos/id/30/800/450",
    alt: "A person standing on a cliff",
  },
  {
    src: "https://picsum.photos/id/40/800/450",
    alt: "A vibrant city street at night",
  },
  {
    src: "https://picsum.photos/id/50/800/450",
    alt: "A serene beach with waves",
  },
];

let currentIndex = 0;

const heroImage = document.getElementById("heroImage");
const thumbnailContainer = document.getElementById("thumbnailContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showImage(index) {
  // Update the hero image's src and alt attributes
  heroImage.src = images[index].src;
  heroImage.alt = images[index].alt;

  // Update the global current index
  currentIndex = index;

  // Update the active thumbnail
  const thumbnails = document.querySelectorAll(".thumbnail-container img");
  thumbnails.forEach((thumb, i) => {
    if (i === index) {
      thumb.classList.add("active");
    } else {
      thumb.classList.remove("active");
    }
  });
}

images.forEach((image, index) => {
  const thumb = document.createElement("img");
  thumb.src = image.src;
  thumb.alt = image.alt;

  thumb.addEventListener("click", () => {
    showImage(index);
  });

  thumbnailContainer.appendChild(thumb);
});

nextBtn.addEventListener("click", () => {
  // Calculate the next index, wrapping around if at the end
  const nextIndex = (currentIndex + 1) % images.length;
  showImage(nextIndex);
});

prevBtn.addEventListener("click", () => {
  // Calculate the previous index, wrapping around if at the beginning
  const prevIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(prevIndex);
});

showImage(0);
