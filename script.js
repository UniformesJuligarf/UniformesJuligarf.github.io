// Optional JavaScript for progressive enhancements.
// Keeps the mega menu open when the user hovers over it.

const catalogTrigger = document.querySelector('.dropdown');
if (catalogTrigger) {
  catalogTrigger.addEventListener('mouseenter', () => {
    catalogTrigger.classList.add('open');
  });
  catalogTrigger.addEventListener('mouseleave', () => {
    catalogTrigger.classList.remove('open');
  });
}

// Image zoom modal functionality
document.addEventListener('DOMContentLoaded', () => {
  const galleryImages = document.querySelectorAll('.gallery-item img');
  const modal = document.createElement('div');
  modal.className = 'zoom-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>
      <img class="modal-image" src="" alt="">
      <div class="zoom-controls">
        <button class="zoom-in" title="Acercar">+</button>
        <button class="zoom-out" title="Alejar">-</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImage = modal.querySelector('.modal-image');
  const closeBtn = modal.querySelector('.close');
  const zoomInBtn = modal.querySelector('.zoom-in');
  const zoomOutBtn = modal.querySelector('.zoom-out');
  const zoomControls = modal.querySelector('.zoom-controls');

  let currentScale = 1;
  let hideTimeout;

  function showControls() {
    zoomControls.style.opacity = '1';
    zoomControls.style.pointerEvents = 'auto';
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      zoomControls.style.opacity = '0';
      zoomControls.style.pointerEvents = 'none';
    }, 1500);
  }

  function hideControls() {
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      zoomControls.style.opacity = '0';
      zoomControls.style.pointerEvents = 'none';
    }, 1000);
  }

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modal.style.display = 'block';
      currentScale = 1;
      modalImage.style.transform = `scale(${currentScale})`;
      showControls();
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  zoomInBtn.addEventListener('click', () => {
    currentScale += 0.2;
    modalImage.style.transform = `scale(${currentScale})`;
    showControls();
  });

  zoomOutBtn.addEventListener('click', () => {
    if (currentScale > 0.2) {
      currentScale -= 0.2;
      modalImage.style.transform = `scale(${currentScale})`;
    }
    showControls();
  });

  // Auto-hide controls on mouse movement
  modal.addEventListener('mousemove', showControls);
  modal.addEventListener('mouseleave', hideControls);

  // Show controls when modal opens
  modal.addEventListener('mouseenter', showControls);

  // Contact page helpers (WhatsApp & mailto form)
  const whatsappTriggers = document.querySelectorAll('.whatsapp-trigger');
  if (whatsappTriggers.length) {
    const baseMessage = 'Buen Día Uniformes Juligarf, quiero realizar una cotización';
    const waPhone = '50689175769';
    whatsappTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const url = `https://api.whatsapp.com/send?phone=${waPhone}&text=${encodeURIComponent(baseMessage)}`;
        window.open(url, '_blank');
      });
    });
  }

  // Mega menu image preview for each Catalog item
  const megaMenu = document.querySelector('.mega-menu');
  if (megaMenu) {
    const title = megaMenu.querySelector('.mega-menu-title');
    if (title) {
      const preview = document.createElement('div');
      preview.className = 'mega-menu-preview active'; // visible by default
      const img = document.createElement('img');
      img.src = "images/uniformes-empresariales-para-empresas-en-costa-rica-1024x683.jpg";
      img.alt = "Vista previa del catálogo";
      img.setAttribute('aria-hidden', 'true');
      preview.appendChild(img);
      title.insertAdjacentElement('afterend', preview);

      const previewImg = img;
      const imageMap = {
        ejecutivo: 'images/uniformes-empresariales-para-empresas-en-costa-rica-1024x683.jpg',
        'camisas-blusas': 'images/uniformes-para-empresas-en-costa-rica-empresariales.jpg',
        escolares: 'images/about-us-2-1170x780-1024x683.jpg',
        cocina: 'images/Nosotros-uniformesjuligarf.jpg',
        'camisetas-polo': 'images/Empresa-GRADDO-II-Necesita-Telefonista-y-Recepcionista-para-Madrid-1024x682-1.jpg',
        'operativos-industriales': 'images/about-us-2-1170x780-1024x683.jpg',
        vestidos: 'images/uniformes-empresariales-para-empresas-en-costa-rica-1024x683.jpg'
      };

      // Position the mega menu just below the trigger button
      const trigger = document.querySelector('.catalog-trigger');
      if (trigger) {
        const triggerRect = trigger.getBoundingClientRect();
        megaMenu.style.top = (triggerRect.bottom + window.scrollY) + 'px';

        // Adjust padding-left so first column is under the button
        const header = document.querySelector('header');
        const headerRect = header.getBoundingClientRect();
        const leftOffset = triggerRect.left - headerRect.left;
        const waterfall = megaMenu.querySelector('.waterfall');
        if (waterfall) {
          waterfall.style.paddingLeft = Math.max(0, leftOffset) + 'px';
        }
      }

      const pageMap = {
        ejecutivo: 'ejecutivo.html',
        'camisas-blusas': 'camisas-blusas.html',
        escolares: 'uniformes-escolares.html',
        cocina: 'restaurantes-cocinas.html',
        'camisetas-polo': 'camisetas-polo.html',
        'operativos-industriales': 'operativos-industriales.html',
        vestidos: 'vestidos.html'
      };

      megaMenu.querySelectorAll('.waterfall a').forEach(link => {
        const hash = (link.getAttribute('href') || '').split('#')[1];
        const key = hash || link.textContent.trim().toLowerCase().replace(/\s+/g, '-');
        const src = imageMap[key] || imageMap.ejecutivo;

        link.addEventListener('mouseenter', () => {
          previewImg.src = src;
          // Keep active, no need to add again
        });

        link.addEventListener('click', (e) => {
          e.preventDefault();
          const target = pageMap[key] || link.href;
          window.location.href = target;
        });
        // No mouseleave to hide, stays with last hovered
      });
    }
  }

  // Floating WhatsApp button (all pages)
  if (!document.querySelector('.whatsapp-float')) {
    const floatButton = document.createElement('div');
    floatButton.className = 'whatsapp-float';
    floatButton.innerHTML = `
      <a href="#" class="whatsapp-trigger" aria-label="Escribir por WhatsApp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12.035 2C6.48 2 2 6.48 2 12.035c0 2.104.642 4.08 1.748 5.72L2 22l4.52-1.188A9.975 9.975 0 0012.035 22C17.59 22 22.07 17.52 22.07 12.035 22.07 6.48 17.59 2 12.035 2zm5.873 13.64c-.243.68-1.42 1.33-1.98 1.4-.518.07-1.13.1-2.06-.36-.92-.46-2.206-1.36-4.07-2.64-1.53-1.06-2.56-2.36-2.86-2.72-.3-.36-1.44-1.71-1.44-3.28 0-1.56.82-2.45 1.11-2.78.28-.33.63-.4.84-.4.2 0 .43 0 .62.01.2.01.46-.07.7.52.24.59.81 2.05.88 2.2.07.14.12.3.02.47-.1.18-.15.3-.3.46-.15.16-.32.36-.46.48-.15.12-.3.27-.12.55.18.27.8 1.32 1.72 2.14 1.2 1.04 2.2 1.35 2.52 1.5.32.15.5.12.68-.07.18-.19.77-.89.97-1.19.2-.3.4-.25.68-.15.27.1 1.73.82 2.03.97.3.15.5.23.57.35.07.12.07.7-.16 1.38z" fill="#fff"/>
        </svg>
      </a>
    `;
    document.body.appendChild(floatButton);

    // Attach click handler to floating button
    floatButton.querySelector('.whatsapp-trigger').addEventListener('click', (e) => {
      e.preventDefault();
      const baseMessage = 'Buen Día Uniformes Juligarf, quiero realizar una cotización';
      const waPhone = '50689175769';
      const url = `https://api.whatsapp.com/send?phone=${waPhone}&text=${encodeURIComponent(baseMessage)}`;
      window.open(url, '_blank');
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const subject = encodeURIComponent('Solicitud de cotización - Uniformes Juligarf');
      const body = encodeURIComponent(`Nombre: ${name}%0ACorreo: ${email}%0A%0A${message}`);
      const mailto = `mailto:juligarf@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailto;
    });
  }
});

// --- Carrusel: ocupa todo el espacio, sin scroll bar, movimiento parabólico de derecha a izquierda, 3 imágenes por cuadro ---
(function(){
  const carousel = document.getElementById('menuCarousel');
  if (!carousel) return;
  const track = carousel.querySelector('.carousel-track');
  let isDown = false;
  let startX;
  let scrollLeft;
  let isDragging = false;
  let dragStartTarget = null;
  let cardWidth = 340 + 22;

  // Ocupa todo el espacio visible
  carousel.style.overflow = 'hidden';
  carousel.style.width = '100vw';
  carousel.style.maxWidth = '100vw';
  carousel.style.marginLeft = 'calc(-50vw + 50%)';
  carousel.style.marginRight = 'calc(-50vw + 50%)';
  track.style.width = 'max-content';

  // Loop infinito: duplicar nodos para efecto seamless
  function cloneForLoop() {
    const cards = Array.from(track.children);
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.classList.add('clone');
      track.appendChild(clone);
    });
  }
  cloneForLoop();

  // Drag to scroll (no pausa en click, solo mueve)
  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    dragStartTarget = e.target;
    carousel.classList.add('dragging');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });
  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('dragging');
  });
  carousel.addEventListener('mouseup', () => {
    isDown = false;
    dragStartTarget = null;
    carousel.classList.remove('dragging');
    setTimeout(() => { isDragging = false; }, 0);
  });
  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.2;
    if (Math.abs(walk) > 8) {
      isDragging = true;
    }
    // Allow native image drag behavior (drag-to-new-tab) while still enabling carousel drag
    if (dragStartTarget && !dragStartTarget.closest('.carousel-image')) {
      e.preventDefault();
    }
    carousel.scrollLeft = scrollLeft - walk;
  });
  // Touch events
  carousel.addEventListener('touchstart', (e) => {
    isDown = true;
    startX = e.touches[0].pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });
  carousel.addEventListener('touchend', () => {
    isDown = false;
  });
  carousel.addEventListener('touchmove', (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.2;
    carousel.scrollLeft = scrollLeft - walk;
  });

  // --- Imágenes clickables: redirigen según data-link (ignora clicks cuando se arrastra) ---
  track.addEventListener('click', function(e) {
    if (isDragging) return;
    const card = e.target.closest('.carousel-card');
    if (card && card.dataset.link) {
      window.location.href = card.dataset.link;
    }
  });

  // --- Imágenes no clickables ni arrastrables en el carrusel ---
  track.querySelectorAll('.carousel-image').forEach(img => {
    img.setAttribute('draggable', 'false');
    img.addEventListener('contextmenu', (e) => e.preventDefault());
    img.addEventListener('dragstart', (e) => e.preventDefault());
    img.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
  });

  // --- Cambio de imágenes en fila, 3 imágenes por cuadro ---
  const cards = Array.from(track.querySelectorAll('.carousel-card'));
  cards.forEach(card => {
    card.currentImageIndex = 0;
    card.lastOffset = 1;
  });
  let filaIdx = 0;
  function filaChange() {
    const card = cards[filaIdx % cards.length];
    const img = card.querySelector('.carousel-image');
    let images = JSON.parse(img.getAttribute('data-images'));
    if(images.length < 3) {
      const base = images[0];
      while(images.length < 3) images.push(base);
    }
    card.currentImageIndex = (card.currentImageIndex + 1) % images.length;
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = images[card.currentImageIndex];
      img.style.opacity = 1;
    }, 350);
    filaIdx = (filaIdx + 1) % cards.length;
    setTimeout(filaChange, 900);
  }
  setTimeout(filaChange, 1200);

  // --- Carrusel auto-scroll infinito, movimiento parabólico de derecha a izquierda ---
  function scrollStep() {
    carousel.scrollLeft += 1.2;
    if (carousel.scrollLeft >= track.scrollWidth / 2) {
      carousel.scrollLeft -= track.scrollWidth / 2;
    }

    // Movimiento parabólico de derecha a izquierda
    const cards = track.querySelectorAll('.carousel-card');
    const center = carousel.offsetWidth / 2;
    cards.forEach((card, i) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width/2 - carousel.getBoundingClientRect().left;
      const offset = (cardCenter - center) / center;
      // Parábola: y = -a(x-b)^2 + c
      let y = -120 * Math.pow(offset,2) + 60;
      const scale = 1 - Math.abs(offset)*0.22;
      card.style.transform = `scale(${scale}) translateY(${y}px)`;
      card.style.zIndex = 1000 - Math.abs(Math.round(offset*100));
      card.style.opacity = 0.7 + 0.3*(1-Math.abs(offset));
    });
    requestAnimationFrame(scrollStep);
  }
  scrollStep();

  // --- Controla la visibilidad del carrusel para iniciar/pausar las tijeras ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Reiniciar la animación desde el inicio al reaparecer
        carousel.classList.remove('cut-active');
        void carousel.offsetWidth;
        carousel.classList.add('cut-active');
      } else {
        carousel.classList.remove('cut-active');
      }
    });
  }, { threshold: 0.3 });

  observer.observe(carousel);

  // --- Fondo hero dinámico con imágenes de catalogo.html, más lento ---
  const hero = document.querySelector('.hero.hero-rolex');
  if(hero) {
    const catalogImgs = [
      'images/about-us-2-1170x780-1024x683.jpg',
      'images/Empresa-GRADDO-II-Necesita-Telefonista-y-Recepcionista-para-Madrid-1024x682-1.jpg',
      'images/Nosotros-uniformesjuligarf.jpg',
      'images/uniformes-empresariales-para-empresas-en-costa-rica-1024x683.jpg',
      'images/uniformes-para-empresas-en-costa-rica-empresariales.jpg',
      'images/about-us-2-1170x780-1024x683.jpg',
      'images/Empresa-GRADDO-II-Necesita-Telefonista-y-Recepcionista-para-Madrid-1024x682-1.jpg'
    ];
    let heroIdx = 0;
    setInterval(()=>{
      hero.style.background = `linear-gradient(130deg,  rgba(7, 35, 196, 0.5), rgba(212,175,55,0.5)), url('${catalogImgs[heroIdx]}') center/cover fixed no-repeat`;
      heroIdx = (heroIdx+1)%catalogImgs.length;
    }, 7000);
  }
})();
