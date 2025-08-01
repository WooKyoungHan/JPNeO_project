window.HELP_IMPROVE_VIDEOJS = false;


$(document).ready(function() {
    // Check for click events on the navbar burger icon

    var options = {
			slidesToScroll: 1,
			slidesToShow: 1,
			loop: true,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 5000,
    }

		// Initialize all div with carousel class
    var carousels = bulmaCarousel.attach('.carousel', options);
	
    bulmaSlider.attach();

})

function initComparisons() {
  const overlays = document.getElementsByClassName("img-comp-overlay");
  for (let i = 0; i < overlays.length; i++) {
    compareImages(overlays[i]);
  }

  function compareImages(img) {
    let slider, clicked = 0, w, h;

    w = img.offsetWidth;
    h = img.offsetHeight;

    img.style.width = (w / 2) + "px";

    slider = document.createElement("DIV");
    slider.setAttribute("class", "img-comp-slider");
    img.parentElement.insertBefore(slider, img);

    slider.style.top = (h / 2 - slider.offsetHeight / 2) + "px";
    slider.style.left = (w / 2 - slider.offsetWidth / 2) + "px";

    slider.addEventListener("mousedown", () => {
      clicked = 1;
      window.addEventListener("mousemove", slideMove);
      window.addEventListener("mouseup", () => clicked = 0);
    });

    function slideMove(e) {
      if (clicked === 0) return;
      const pos = getCursorPos(e);
      if (pos < 0) pos = 0;
      if (pos > w) pos = w;
      slide(pos);
    }

    function getCursorPos(e) {
      const a = img.getBoundingClientRect();
      return e.pageX - a.left - window.pageXOffset;
    }

    function slide(x) {
      img.style.width = x + "px";
      slider.style.left = img.offsetWidth - (slider.offsetWidth / 2) + "px";
    }
  }
}

// 슬라이더 초기화 실행
window.onload = initComparisons;
