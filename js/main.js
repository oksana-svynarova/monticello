const menuBtn = document.getElementById('burger-button');
const menu = document.getElementById('menu');

const slides = document.querySelectorAll('.slider__item');
const sliderDots = document.querySelectorAll('.slider-dot');
const slider = document.querySelector('.slider');
const dotsContainer = document.querySelector('.slider__dots');

const animateImgs = document.querySelectorAll('.animate-img');
const closeBtn = document.getElementById('closeModal');
const modal = document.getElementById('modal');
const modalInner = document.querySelector('.modal__inner');

const prevBtn = document.querySelector('.btn-prev');
const nextBtn = document.querySelector('.btn-next');
const carousel = document.querySelector('.carousel__cards');
const cards = document.querySelectorAll('.card');
const carouselDots = document.querySelectorAll('.carousel-dot');

const addGalleryBtn = document.getElementById('galleryBtn');
const additionalGallery = document.getElementById('moreGallery');


// burger----------------------

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('open');
  menuBtn.classList.toggle('open');
});

// hero slider -------------------

let counter = 0;
let slideInterval;

function slideNext() {
  slides[counter].style.animation = 'nextSlide1 0.7s ease-in forwards';

  if (counter >= slides.length - 1) {
    counter = 0;
  } else {
    counter++;
  }

  slides[counter].style.animation = 'nextSlide2 0.7s ease-in forwards';
  sliderIndicators();
}

function autoSliding() {
  if (!slideInterval) {
    slideInterval = setInterval(slideNext, 5000);
  }
    sliderIndicators();
}

function stopSliding() {
  clearInterval(slideInterval);
  slideInterval = null;
}

autoSliding();

slider.addEventListener('mouseenter', stopSliding);
slider.addEventListener('mouseleave', autoSliding);
dotsContainer.addEventListener('mouseenter', stopSliding);
dotsContainer.addEventListener('mouseleave', autoSliding);

function sliderIndicators() {
  for(i = 0; i < sliderDots.length; i++) {
    sliderDots[i].className = sliderDots[i].className.replace(' active', '');
  }
  sliderDots[counter].className += ' active';
}

function switchSlide(currentSlide){
  currentSlide.classList.add('active');
  let slideId = currentSlide.getAttribute('data-attr');
  if(slideId > counter) {
    slides[counter].style.animation = 'nextSlide1 0.7s ease-in forwards';
    counter = slideId;
    slides[counter].style.animation = 'nextSlide2 0.7s ease-in forwards';
  } else if(slideId == counter) {
    return;
  } else {
    slides[counter].style.animation = 'prevSlide1 0.7s ease-in forwards';
    counter = slideId;
    slides[counter].style.animation = 'prevSlide2 0.7s ease-in forwards';
  }
  sliderIndicators();
}

// project-section--------------------

function animateOnScroll(elements) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.intersectionRatio > 0.2) {
        entry.target.classList.add("show");
      } else if (entry.intersectionRatio < 0.05) {
        entry.target.classList.remove("show");
      }
    });
  }, {threshold: Array.from({length: 101}, (_, i) => i / 100) });

  elements.forEach(el => observer.observe(el));
};

animateOnScroll(animateImgs);

const modalContents = {
  1: "TRADE CENTER",
  2: "COMMERCE CENTRE",
};

document.querySelectorAll('.open-modal').forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.modal;

    let modalTitle = modalInner.querySelector('#modalTitle');
    if (!modalTitle) {
      modalTitle = document.createElement('h4');
      modalTitle.id = 'modalTitle';
      modalTitle.classList.add('title', 'article__title');
      modalInner.insertBefore(modalTitle, closeBtn);
    }
    modalTitle.textContent = modalContents[key];

    let modalText = modalInner.querySelector('#modalText');
    if (!modalText) {
      modalText = document.createElement('p');
      modalText.id = 'modalText';
      modalText.classList.add('article__text');
      modalInner.insertBefore(modalText, closeBtn);
    }
    modalText.textContent = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet similique deleniti sapiente explicabo distinctio?';

    modal.classList.add('open');
  });
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('open');
});

//  news carousel------------------------

const visible = 3;
let index = visible;
const totalCards = cards.length;
let isAnimating = false;

for (let i = 0; i < visible; i++) {
  const cloneFirst = cards[i].cloneNode(true);
  carousel.appendChild(cloneFirst);

  const cloneLast = cards[cards.length - 1 - i].cloneNode(true);
  carousel.prepend(cloneLast);
}

function getCardWidth() {
  return cards[0].offsetWidth + 30;
}

carousel.style.transform = `translateX(-${index * getCardWidth()}px)`;

window.addEventListener('resize', () => {
  carousel.style.transition = 'none';
  carousel.style.transform = `translateX(-${index * getCardWidth()}px)`;
});

function updateDots() {
  const active = (index - visible + Math.floor(visible / 2) + totalCards) % totalCards;
  carouselDots.forEach((dot, i) => dot.classList.toggle('active', i === active));
}

updateDots();

function moveTo(newIndex) {
  if (isAnimating) return;
  isAnimating = true;
  carousel.style.transition = 'transform 0.5s ease';
  carousel.style.transform = `translateX(-${newIndex * getCardWidth()}px)`;
  index = newIndex;
  updateDots();
}

carousel.addEventListener('transitionend', () => {
  isAnimating = false;
  if (index >= totalCards + visible) {
    carousel.style.transition = 'none';
    index = visible;
    carousel.style.transform = `translateX(-${index * getCardWidth()}px)`;
    updateDots();
  }

  if (index < visible - 2) {
    carousel.style.transition = 'none';
    index = totalCards + visible - 3;
    carousel.style.transform = `translateX(-${index * getCardWidth()}px)`;
    updateDots();
  }
});

nextBtn.addEventListener('click', () => moveTo(index + 1));
prevBtn.addEventListener('click', () => moveTo(index - 1));

function switchCard(dot) {
  const dataIndex = parseInt(dot.getAttribute("data-attr"), 10);
  const offset = Math.floor(visible / 2);
  const targetIndex = dataIndex + visible - offset;
  moveTo(targetIndex);
}

// gallery -------------------------

document.querySelectorAll('.gallery').forEach(gallery => {
  gallery.addEventListener('click', (e) => {
    const img = e.target.closest('.gallery__item');
    if (!img) return;

    const firstImg = gallery.querySelector('.gallery__item.col-2.row-2');

    if (img !== firstImg) {
      const parent = firstImg.parentNode;
      const nextFirst = firstImg.nextElementSibling === img ? firstImg : firstImg.nextElementSibling;

      parent.insertBefore(firstImg, img);
      parent.insertBefore(img, nextFirst);

      firstImg.classList.remove('col-2', 'row-2');
      img.classList.add('col-2', 'row-2');

      return;
    }

    const links = gallery.querySelectorAll('a[data-fancybox]');
    const startIndex = Array.from(links).indexOf(img.querySelector('a[data-fancybox]'));

    if (startIndex >= 0) {
      e.preventDefault();
      Fancybox.show(
        Array.from(links).map(a => ({ src: a.href, type: "image" })),
        { startIndex }
      );
    }
  });
});

addGalleryBtn.addEventListener('click', () => {
  additionalGallery.classList.toggle('more');
   if (additionalGallery.classList.contains('more')) {
    addGalleryBtn.textContent = 'SEE LESS';
  } else {
    addGalleryBtn.textContent = 'SEE MORE';
  }
});