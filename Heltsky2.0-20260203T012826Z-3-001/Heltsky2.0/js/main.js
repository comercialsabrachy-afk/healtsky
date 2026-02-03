// Healt Sky — Main interactions

const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const revealItems = document.querySelectorAll(".reveal");

const setMenuState = (open) => {
  if (!navToggle || !navMenu) return;
  navToggle.setAttribute("aria-expanded", String(open));
  navMenu.classList.toggle("is-open", open);
  navMenu.setAttribute("aria-hidden", String(!open));
};

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isExpanded);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) {
    setMenuState(false);
  }
});

// Reveal animation
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Flow steps
const stepButtons = document.querySelectorAll("[data-step]");
const stepTitle = document.querySelector("[data-step-title]");
const stepDescription = document.querySelector("[data-step-description]");
const stepList = document.querySelector("[data-step-list]");
const stepCount = document.querySelector("[data-step-count]");
const stepChips = document.querySelector("[data-step-chips]");

const stepData = [
  {
    title: "Usuário inicia interação",
    description: "Acolhemos o primeiro contato com linguagem humana e segura.",
    bullets: [
      "Entrada imediata, sem julgamentos.",
      "Resposta inicial com respiração e presença.",
      "Registro do contexto emocional em tempo real."
    ]
  },
  {
    title: "Coleta multimodal de dados",
    description: "Compreensão profunda do momento emocional e do histórico.",
    bullets: [
      "Texto, voz, horário e padrão de uso.",
      "Histórico emocional respeitado e protegido.",
      "Sinais contextuais interpretados com cuidado."
    ]
  },
  {
    title: "Análise emocional avançada",
    description: "A IA interpreta ansiedade, crise e gatilhos com NLP emocional.",
    bullets: [
      "Análise de linguagem e tom emocional.",
      "Mapeamento de ansiedade e sobrecarga.",
      "Contexto noturno reconhecido."
    ]
  },
  {
    title: "Classificação do estado mental",
    description: "A IA define o nível de estabilidade e risco para agir corretamente.",
    bullets: [
      "Estável, vulnerável, crise emocional ou alto risco.",
      "Classificação guiada por sinais clínicos.",
      "Base para decisões seguras."
    ],
    chips: {
      estavel: {
        description: "Usuário estável, precisa de apoio leve e continuidade.",
        bullets: [
          "Orientações preventivas e check-ins.",
          "Recursos de autocuidado e rotina saudável.",
          "Monitoramento leve e respeitoso."
        ]
      },
      vulneravel: {
        description: "Usuário vulnerável, necessita acolhimento mais frequente.",
        bullets: [
          "Conversas mais longas e compassivas.",
          "Recomendações de suporte humano.",
          "Sinais de risco monitorados."
        ]
      },
      crise: {
        description: "Crise emocional ativa, requer resposta imediata e segura.",
        bullets: [
          "Intervenções de estabilização emocional.",
          "Sugestão de contato humano rápido.",
          "Ativação de protocolo de emergência."
        ]
      },
      risco: {
        description: "Alto risco identificado, prioridade máxima de proteção.",
        bullets: [
          "Encaminhamento urgente para suporte.",
          "Protocolo de emergência ativado.",
          "Acompanhamento contínuo até segurança."
        ]
      }
    }
  },
  {
    title: "Motor de decisão inteligente",
    description: "Orquestra respostas e intervenções com base clínica.",
    bullets: [
      "Plano de cuidado personalizado.",
      "Ações alinhadas ao nível de risco.",
      "Prioridade para segurança e empatia."
    ]
  },
  {
    title: "Acompanhamento empático",
    description: "Conversa humanizada com técnicas terapêuticas e escuta ativa.",
    bullets: [
      "Técnicas de grounding e respiração.",
      "Escuta ativa sem julgamentos.",
      "Suporte contínuo e acompanhamento."
    ]
  },
  {
    title: "Intervenção humana",
    description: "Psicólogo disponível para chamadas e apoio aprofundado.",
    bullets: [
      "Contato humano quando necessário.",
      "Equipe treinada em crise emocional.",
      "Continuidade do cuidado."
    ]
  },
  {
    title: "Modo emergência",
    description: "Sinais críticos ativam protocolos de emergência.",
    bullets: [
      "Alerta de risco suicida.",
      "Encaminhamento urgente.",
      "Acompanhamento até segurança."
    ]
  },
  {
    title: "Aprendizado contínuo",
    description: "Feedback e ajustes para melhorar o suporte emocional.",
    bullets: [
      "Relatórios de progresso.",
      "Ajustes conforme histórico.",
      "Evolução contínua do cuidado."
    ]
  }
];

const updateStep = (index) => {
  if (!stepTitle || !stepDescription || !stepList || !stepCount) return;
  const data = stepData[index];
  stepTitle.textContent = data.title;
  stepDescription.textContent = data.description;
  stepList.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join("");
  stepCount.textContent = String(index + 1);

  stepButtons.forEach((button) => {
    const isActive = Number(button.dataset.step) === index;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-current", isActive ? "step" : "false");
  });

  if (stepChips) {
    if (data.chips) {
      stepChips.hidden = false;
      stepChips.dataset.activeStep = String(index);
    } else {
      stepChips.hidden = true;
      stepChips.dataset.activeStep = "";
    }
  }
};

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateStep(Number(button.dataset.step));
  });
});

const chipButtons = document.querySelectorAll("[data-chip]");

chipButtons.forEach((chip) => {
  chip.addEventListener("click", () => {
    const activeStep = Number(stepChips?.dataset.activeStep);
    if (!stepData[activeStep]?.chips) return;
    const key = chip.dataset.chip;
    const chipData = stepData[activeStep].chips[key];
    if (!chipData) return;

    chipButtons.forEach((btn) => btn.classList.remove("is-active"));
    chip.classList.add("is-active");
    stepDescription.textContent = chipData.description;
    stepList.innerHTML = chipData.bullets.map((item) => `<li>${item}</li>`).join("");
  });
});

if (stepData.length) {
  updateStep(0);
}

// Modal
const modal = document.querySelector("[data-modal]");
const modalOverlay = document.querySelector("[data-modal-overlay]");
const modalOpenButton = document.querySelector("[data-modal-open]");
const modalCloseButton = document.querySelector("[data-modal-close]");
let lastFocusedElement = null;

const openModal = () => {
  if (!modal || !modalOverlay) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  modalOverlay.hidden = false;
  document.body.classList.add("is-open");
  const focusable = modal.querySelector("button");
  focusable?.focus();
};

const closeModal = () => {
  if (!modal || !modalOverlay) return;
  modal.hidden = true;
  modalOverlay.hidden = true;
  document.body.classList.remove("is-open");
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
};

modalOpenButton?.addEventListener("click", openModal);
modalCloseButton?.addEventListener("click", closeModal);
modalOverlay?.addEventListener("click", closeModal);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Forms
const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

const formHandlers = {
  waitlist: (form) => {
    const name = form.querySelector("[name='nome']");
    const email = form.querySelector("[name='email']");
    const platform = form.querySelector("[name='plataforma']:checked");
    const lgpd = form.querySelector("[name='lgpd']");
    const errors = {
      nome: "",
      email: "",
      plataforma: "",
      lgpd: ""
    };

    if (!name.value.trim() || name.value.trim().length < 2) {
      errors.nome = "Informe seu nome completo (mínimo 2 letras).";
    }

    if (!validateEmail(email.value.trim())) {
      errors.email = "Digite um e-mail válido.";
    }

    if (!platform) {
      errors.plataforma = "Selecione iOS ou Android.";
    }

    if (!lgpd.checked) {
      errors.lgpd = "É necessário aceitar o termo LGPD.";
    }

    Object.entries(errors).forEach(([key, message]) => {
      const field = form.querySelector(`[data-error='${key}']`);
      if (field) field.textContent = message;
    });

    const hasError = Object.values(errors).some((value) => value !== "");

    if (!hasError) {
      form.reset();
      form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
      const success = form.querySelector(".form-success");
      if (success) {
        success.hidden = false;
        setTimeout(() => {
          success.hidden = true;
        }, 5000);
      }
    }
  },
  contato: (form) => {
    const name = form.querySelector("[name='nome']");
    const email = form.querySelector("[name='email']");
    const message = form.querySelector("[name='mensagem']");
    const errors = {
      nome: "",
      email: "",
      mensagem: ""
    };

    if (!name.value.trim() || name.value.trim().length < 2) {
      errors.nome = "Informe seu nome completo (mínimo 2 letras).";
    }

    if (!validateEmail(email.value.trim())) {
      errors.email = "Digite um e-mail válido.";
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
      errors.mensagem = "Conte um pouco mais (mínimo 10 caracteres).";
    }

    Object.entries(errors).forEach(([key, messageText]) => {
      const field = form.querySelector(`[data-error='${key}']`);
      if (field) field.textContent = messageText;
    });

    const hasError = Object.values(errors).some((value) => value !== "");

    if (!hasError) {
      form.reset();
      form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
      const success = form.querySelector(".form-success");
      if (success) {
        success.hidden = false;
        setTimeout(() => {
          success.hidden = true;
        }, 5000);
      }
    }
  }
};

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = form.dataset.form;
    const handler = formHandlers[type];
    handler?.(form);
  });
});

// Carousel Logic
const carousel = document.querySelector('.carousel');
if (carousel) {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const indicators = carousel.querySelectorAll('.indicator');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoPlayInterval;

    const showSlide = (index) => {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        currentSlide = index;

        slides.forEach((slide, i) => {
            // Remove active from all
             slide.classList.remove('active');
             if (i === currentSlide) {
                 slide.classList.add('active');
             }
        });

        indicators.forEach((indicator, i) => {
            indicator.classList.remove('active');
            if (i === currentSlide) {
                indicator.classList.add('active');
            }
        });
    };

    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            resetAutoPlay();
        });
    });

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(nextSlide, 5000); 
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };

    startAutoPlay();
}
