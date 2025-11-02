// ===============================
// ENERGY SAPIENS — MAIN.JS (v4 FINAL ESTABLE)
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  // === Init AOS ===
  if (window.AOS) {
    AOS.init({
      once: true,
      duration: 800,
      easing: "ease-out-quart",
      offset: 80,
    });
  }

  // === Navbar shrink ===
  const nav = document.getElementById("mainNav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  // =======================================================
  // === PÁGINA: project.html (detalle dinámico)
  // =======================================================
  const projContent = document.getElementById("projContent");
  if (projContent) {
    const projectsData = {
      "1": {
        title: "Laboratorio de Tecnología",
        subtitle: "Industrial • 320 m²",
        images: ["assets/proyectos/proyecto1.jpg"],
        description: `
          Desmantelamiento y reconstrucción de laboratorio técnico.
          Sustitución de cableado estructurado por categoría 6,
          instalación de racks y sistema eléctrico con redundancia.`,
        info: [
          { k: "Ubicación", v: "Buenos Aires, Argentina" },
          { k: "Año", v: "2024" },
          { k: "Programa", v: "Industrial" },
          { k: "Superficie", v: "320 m²" },
          { k: "Eficiencia", v: "+32% en consumo energético" },
          { k: "Tecnología", v: "IoT y control SCADA" },
          { k: "Normas", v: "IRAM / IEC / ISO 9001" },
        ],
        highlights: [
          "Iluminación inteligente LED",
          "Protección eléctrica avanzada",
          "Monitoreo energético IoT",
          "Optimización de huella ambiental",
        ],
        concept: `
          Inspirado en la transparencia técnica y la eficiencia, el proyecto se concibió como un espacio donde la ingeniería y
          el diseño coexisten. Las instalaciones eléctricas y los sistemas estructurales quedan a la vista, mostrando la lógica
          constructiva y la precisión que caracterizan la metodología de Energy Sapiens.`,
      },
      "2": {
        title: "Shop Shell General Paz",
        subtitle: "Comercial • 180 m²",
        images: ["assets/proyectos/proyecto11.jpeg"],
        description: `
          Proyecto luminotécnico, provisión e instalación
          de luminarias LED en estaciones de servicio Shell.`,
        info: [
          { k: "Ubicación", v: "Av. General Paz, CABA" },
          { k: "Año", v: "2023" },
          { k: "Programa", v: "Comercial" },
          { k: "Superficie", v: "180 m²" },
          { k: "Eficiencia", v: "+25% en consumo energético" },
          { k: "Tecnología", v: "Luminarias LED DALI" },
          { k: "Normas", v: "IRAM / IEC" },
        ],
        highlights: [
          "Iluminación LED de alta eficiencia",
          "Confort visual optimizado",
          "Control automático por zonas",
          "Instalación certificada IRAM",
        ],
        concept: `
          Diseño lumínico que prioriza el confort visual y la eficiencia,
          integrando luminarias LED de alto rendimiento y bajo consumo.`,
      },
      "3": {
        title: "Sistema de Monitoreo Energético",
        subtitle: "Industrial • 150 m²",
        images: ["assets/proyectos/proyecto6.jpeg"],
        description: `
          Diseño, ingeniería e instalación de sistema remoto de monitoreo
          de energía eléctrica para edificio corporativo.`,
        info: [
          { k: "Ubicación", v: "CABA, Argentina" },
          { k: "Año", v: "2024" },
          { k: "Programa", v: "Industrial" },
          { k: "Superficie", v: "150 m²" },
          { k: "Tecnología", v: "IoT + SCADA + Data logging" },
          { k: "Normas", v: "IRAM / IEC" },
        ],
        highlights: [
          "Plataforma SCADA personalizada",
          "Alertas automáticas de fallas",
          "Dashboard en tiempo real",
          "Integración con IoT Energy Sapiens",
        ],
        concept: `
          Integración de IoT y control remoto para gestión de consumo
          eléctrico con alarmas automáticas de eficiencia y fallas.`,
      },
    };

    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const data = projectsData[id] || projectsData["1"];

    // Inyecta contenido dinámico
    document.getElementById("projTitle").textContent = data.title;
    document.getElementById("projSubtitle").textContent = data.subtitle;

    projContent.innerHTML = `
      <div class="row g-5 align-items-start">
        <div class="col-lg-6" data-aos="fade-right">
          <div class="project-img-wrapper">
            <img src="${data.images[0]}" class="img-fluid rounded-3" alt="${data.title}">
          </div>
        </div>
        <div class="col-lg-6" data-aos="fade-left">
          <div class="ficha-tecnica p-4">
            <h3 class="mb-3"><i class="bi bi-rulers me-2"></i>Ficha técnica</h3>
            <ul class="list-unstyled">
              ${data.info
                .map(
                  (i) => `
                  <li class="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <span>${i.k}</span><strong>${i.v}</strong>
                  </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>
      <div class="row mt-5" data-aos="fade-up">
        <div class="col-lg-10 mx-auto">
          <div class="desc-box p-4">
            <h3><i class="bi bi-building-check me-2"></i>Descripción general</h3>
            <p class="text-secondary">${data.description}</p>
            <div class="highlight-grid mt-3">
              ${data.highlights
                .map(
                  (h) => `
                  <div class="highlight">
                    <i class="bi bi-check2-circle"></i><span>${h}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="row mt-5" data-aos="fade-up">
        <div class="col-lg-10 mx-auto">
          <div class="concept-box p-4">
            <h3><i class="bi bi-lightbulb me-2"></i>Concepto arquitectónico</h3>
            <p class="text-secondary">${data.concept}</p>
          </div>
        </div>
      </div>
    `;
  }

  // =======================================================
  // === PÁGINA: projects.html (grid con filtrado)
  // =======================================================
  const grid = document.getElementById("gridProjects");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectItems = document.querySelectorAll(".project-item");

  if (grid && filterButtons.length && projectItems.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        grid.classList.add("is-filtering");

        projectItems.forEach(item => {
          const match = filter === "all" || item.dataset.category === filter;
          item.style.transition = "opacity 0.35s ease, transform 0.35s ease";

          if (match) {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
            item.style.pointerEvents = "auto";
            item.style.display = "";
          } else {
            item.style.opacity = "0";
            item.style.transform = "scale(0.9)";
            item.style.pointerEvents = "none";
            setTimeout(() => (item.style.display = "none"), 300);
          }
        });

        setTimeout(() => grid.classList.remove("is-filtering"), 400);
      });
    });
  }
});

// ===== FAQ TOGGLE =====
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");

    // Cierra las demás
    document.querySelectorAll(".faq-item").forEach((other) => {
      if (other !== item) other.classList.remove("open");
    });
  });
});



  const btnTop = document.getElementById('btnTop');

  // Mostrar el botón al hacer scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btnTop.classList.add('show');
    } else {
      btnTop.classList.remove('show');
    }
  });

  // Scroll suave hacia arriba
  btnTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });



  // ===== Animación automática en mobile/tablet =====
document.addEventListener("DOMContentLoaded", () => {
  // Solo activar en pantallas pequeñas
  if (window.innerWidth <= 991) {
    const cards = document.querySelectorAll(".card-service");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.3 } // se activa cuando el 30% de la card es visible
    );

    cards.forEach((card) => observer.observe(card));
  }
});


