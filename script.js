const slider = document.getElementById("projectSlider");

function slideRight() {
  const maxScroll = slider.scrollWidth - slider.clientWidth;

  if (slider.scrollLeft >= maxScroll - 5) {
    // kalau sudah di ujung → balik ke awal
    slider.scrollTo({
      left: 0,
      behavior: "smooth"
    });
  } else {
    slider.scrollBy({
      left: slider.clientWidth,
      behavior: "smooth"
    });
  }
}

function slideLeft() {
  if (slider.scrollLeft <= 0) {
    // kalau di awal → lompat ke ujung
    slider.scrollTo({
      left: slider.scrollWidth,
      behavior: "smooth"
    });
  } else {
    slider.scrollBy({
      left: -slider.clientWidth,
      behavior: "smooth"
    });
  }
}
