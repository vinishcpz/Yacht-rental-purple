document.addEventListener("DOMContentLoaded", function () {
  const listItems = document.querySelectorAll("#navlist li");
  const sections = document.querySelectorAll(".specific-section");
  const navLinks = document.querySelectorAll("#navlist a");

  listItems.forEach((item) => {
    item.addEventListener("click", function () {
      listItems.forEach((li) => li.classList.remove("active"));
      this.classList.add("active");
    });
  });

  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(function (header) {
    header.addEventListener("click", function () {
      const item = this.parentElement;
      const openItem = document.querySelector(".accordion-item.active");

      if (openItem === item) {
        item.classList.remove("active");
      } else {
        if (openItem) {
          openItem.classList.remove("active");
        }
        item.classList.add("active");
      }
    });
  });

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.parentElement.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.parentElement.classList.add("active");
      }
    });
  });
});


function updateDubaiTime() {
  const options = {
    timeZone: 'Asia/Dubai',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    
   
    hour12: true
  };

  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', options);
  document.getElementById('dubai-time').textContent = formatter.format(now);
}


updateDubaiTime();





document.addEventListener('DOMContentLoaded', function () {
  new Splide('.splide', {
    type: 'slide', // Enables looping
    perPage: 3, // Show 3 images at a time
    perMove: 3, // Move one image at a time
    gap: '1rem', // Space between slides
    pagination: true, // Show pagination dots
    arrows: true, // Show navigation arrows
    breakpoints: {
      768: {
        perPage: 1, // Show 2 images on smaller screens
      },
      480: {
        perPage: 1, // Show 1 image on mobile
      }
    }
  }).mount();
});