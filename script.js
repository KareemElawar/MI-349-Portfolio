// PhotoSwipe lightbox 
import PhotoSwipeLightbox from "./photoswipe/photoswipe-lightbox.esm.min.js";

const lightbox = new PhotoSwipeLightbox({
    gallery: ".project-summary",
    children: "a.lightbox-link",
    pswpModule: () => import("./photoswipe/photoswipe.esm.min.js")
});
// Read more images without data-pswp-width/height: use the image's real size
lightbox.addFilter("itemData", (itemData) => {
    if (!itemData.width || !itemData.height) {
        const thumb = itemData.element && itemData.element.querySelector("img");
        itemData.width = (thumb && thumb.naturalWidth) || 1600;
        itemData.height = (thumb && thumb.naturalHeight) || 900;
    }
    return itemData;
});

lightbox.init();

//Made with Claude code
// Project card Read more toggle 
document.querySelectorAll(".read-more-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const card = button.closest(".project-summary");
        const opening = button.getAttribute("aria-expanded") !== "true";

        panel.hidden = !opening;
        button.setAttribute("aria-expanded", String(opening));
        button.textContent = opening ? "Read less" : "Read more";
        card.classList.toggle("is-expanded", opening);
    });
});