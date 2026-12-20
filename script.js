document.addEventListener("DOMContentLoaded", function () {
  var nameCells = document.querySelectorAll(".pet-name");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src='Images/'+src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }

  nameCells.forEach(function (nameCell) {
    nameCell.addEventListener("click", function () {
      var src = nameCell.getAttribute("data-photo");
      var alt = nameCell.getAttribute("data-alt");
      if (src) {
        openLightbox(src, alt);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
});