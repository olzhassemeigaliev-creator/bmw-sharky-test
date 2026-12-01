document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------------------------------------
  // 1. Создаем структуру блока истории "About us" (если он нужен на странице)
  // -------------------------------------------------------------
  let aboutSection =
    document.getElementById("expertise") || document.getElementById("about");

  if (aboutSection) {
    aboutSection.id = "about";
    aboutSection.className = "py-24 bg-carbon-card border-t border-gray-900";
    aboutSection.innerHTML = `
        <div class="max-w-7xl mx-auto px-6">
            <div class="mb-16 text-center md:text-left">
                <span id="about-subtitle" class="text-blue-500 text-xs font-mono uppercase tracking-widest block mb-2">History & Heritage</span>
                <h2 id="about-title" class="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-4">The History of BMW: From 1916 to the Present Day</h2>
                <p id="about-intro" class="text-gray-400 max-w-3xl text-sm sm:text-base leading-relaxed">
                    Explore the evolution of Bavarian engineering excellence — from aircraft engines to iconic racing sports cars and high-performance electric vehicles.
                </p>
            </div>
        </div>
    `;
  }

  // -------------------------------------------------------------
  // 2. Исправление клика: РАЗРЕШАЕМ переход на Aboutus.html
  // -------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) {
      const href = link.getAttribute("href") || "";

      // Если ссылка ведет на страницу Aboutus.html — не отменяем стандартный переход браузера
      if (href.toLowerCase().includes("aboutus")) {
        return;
      }
    }
  });

  // -------------------------------------------------------------
  // 3. Работа переключателя языков (EN / DE / RU)
  // -------------------------------------------------------------
  const desktopNavTexts = {
    en: [
      "Home",
      "About us",
      "Models",
      "Specifications",
      "Engineering",
      "Contact",
      "About the author",
    ],
    de: [
      "Startseite",
      "Über uns",
      "Modelle",
      "Spezifikationen",
      "Ingenieurwesen",
      "Kontakt",
      "Über den Autor",
    ],
    ru: [
      "Главная",
      "О нас",
      "Модели",
      "Характеристики",
      "Инжиниринг",
      "Контакты",
      "Об авторе",
    ],
  };
  const mobileNavTexts = {
    en: ["About us", "Models", "Specifications", "Contact"],
    de: ["Über uns", "Modelle", "Spezifikationen", "Kontakt"],
    ru: ["О нас", "Модели", "Спецификации", "Контакты"],
  };

  // <-- ВОТ СЮДА ВСТАВЛЯЕШЬ НОВЫЙ const pageTranslations (вместо старого)
  const pageTranslations = {
    en: {
      "sharky-hero-quote":
        "“Beyond the limits of automotive design. A unique engineering concept created to redefine the future of performance.”",
      "sharky-hero-rear-quote":
        "“Engineered to redefine the future of performance with rear architecture and quad exhausts.”",
      "hero-subtitle":
        "“Bridging robust system architecture and advanced automotive-grade digital concepts to create the next-generation BMW M D-Power Sharky — and I am pleased to present it to you.”",
      "about-subtitle": "History & Heritage",
      "about-title": "The History of BMW: From 1916 to the Present Day",
      "about-intro":
        "Explore the evolution of Bavarian engineering excellence — from aircraft engines to iconic racing sports cars and high-performance electric vehicles.",
      "facts-title": "5 Interesting Facts About BMW",
    },
    de: {
      "sharky-hero-quote":
        "„Jenseits der Grenzen des Automobildesigns. Ein einzigartiges Ingenieurkonzept, geschaffen, um die Zukunft der Leistung neu zu definieren.“",
      "sharky-hero-rear-quote":
        "„Entwickelt, um die Zukunft der Performance mit Heckarchitektur und Vierfach-Abgasanlage neu zu definieren.“",
      "hero-subtitle":
        "“Durch die Verbindung einer robusten Systemarchitektur mit fortschrittlichen digitalen Konzepten auf Automobilniveau entsteht der BMW M D-Power Sharky der nächsten Generation — und ich freue mich, ihn Ihnen zu präsentieren.”",
      "about-subtitle": "GESCHICHTE & ERBE",
      "about-title": "Die Geschichte von BMW: Von 1916 bis heute",
      "about-intro":
        "Entdecken Sie die Entwicklung bayerischer Ingenieurskunst — von Flugmotoren bis hin zu ikonischen Rennsportwagen und Elektrofahrzeugen.",
      "facts-title": "5 Interessante Fakten über BMW",
    },
    ru: {
      "sharky-hero-quote":
        "«За пределами автомобильного дизайна. Уникальный инженерный концепт, созданный, чтобы по-новому определить будущее динамики.»",
      "sharky-hero-rear-quote":
        "«Создан, чтобы по-новому определить будущее динамики благодаря архитектуре задней части и четырём патрубкам выхлопа.»",
      "hero-subtitle":
        "“Объединив надёжную системную архитектуру с передовыми цифровыми концепциями автомобильного уровня, мы получаем BMW M D-Power Sharky следующего поколения — и мне приятно представить его вам.”",
      "about-subtitle": "ИСТОРИЯ И НАСЛЕДИЕ",
      "about-title": "История BMW: С 1916 года до наших дней",
      "about-intro":
        "Погрузитесь в эволюцию баварской инженерной мысли — от авиационных двигателей до легендарных спорткаров и электромобилей.",
      "facts-title": "5 Интересных фактов о BMW",
    },
  };

  const localSetLanguage =
    typeof setLanguage === "function" ? setLanguage : null;

  window.setLanguage = function (lang) {
    if (localSetLanguage) {
      localSetLanguage(lang);
      return;
    }

    if (!pageTranslations[lang]) return;

    // Переводим десктопное меню
    const desktopLinks = document.querySelectorAll("header nav a");
    const mainNavLinks = Array.from(desktopLinks).filter(
      (link) => !link.closest("#mobile-menu"),
    );
    mainNavLinks.forEach((link, idx) => {
      if (desktopNavTexts[lang] && desktopNavTexts[lang][idx]) {
        link.textContent = desktopNavTexts[lang][idx];
      }
    });

    // Переводим мобильное меню
    const mobileLinks = document.querySelectorAll("#mobile-menu a");
    mobileLinks.forEach((link, idx) => {
      if (mobileNavTexts[lang] && mobileNavTexts[lang][idx]) {
        link.textContent = mobileNavTexts[lang][idx];
      }
    });

    // Переводим hero-subtitle и тексты истории (если они есть на странице)
    Object.keys(pageTranslations[lang]).forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        if (id === "facts-title") {
          el.innerHTML = `<i class="fa-solid fa-flag-checkered"></i> ${pageTranslations[lang][id]}`;
        } else {
          el.textContent = pageTranslations[lang][id];
        }
      }
    });

    document.querySelectorAll('[id^="lang-"]').forEach((btn) => {
      const active = btn.id === `lang-${lang}`;
      btn.classList.toggle("bg-blue-600", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("font-bold", active);
      btn.classList.toggle("text-gray-400", !active);
    });

    // Подсветка активной кнопки языка
    const langButtons = document.querySelectorAll('[id^="lang-"]');
    langButtons.forEach((btn) => {
      if (btn.id === `lang-${lang}`) {
        btn.className =
          "px-2.5 py-1 rounded bg-blue-600 text-white font-bold transition-all";
      } else {
        btn.className =
          "px-2.5 py-1 rounded text-gray-400 hover:text-white transition-all";
      }
    });
  };

  // Навешиваем слушатели на кнопки смены языка
  const langButtons = document.querySelectorAll('[id^="lang-"]');
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.id.replace("lang-", "");
      window.setLanguage(lang);
    });
  });
});

// --- ДОПИСЫВАЕМ ЛОГИКУ УВЕЛИЧЕНИЯ ФОТО ПО КЛИКУ ---
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("imageModal")) {
    const modalHTML = `
          <div id="imageModal" class="fixed inset-0 z-50 bg-black/90 backdrop-blur-md hidden items-center justify-center p-4 cursor-pointer">
              <span class="absolute top-6 right-8 text-white text-4xl font-bold hover:text-blue-400 transition-colors">&times;</span>
              <img id="expandedImg" class="max-w-[90vw] max-h-[85vh] rounded-xl shadow-2xl object-contain border border-gray-700">
          </div>
        `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
  }

  const modal = document.getElementById("imageModal");
  const expandedImg = document.getElementById("expandedImg");

  window.openModal = function (element) {
    const clickedImg = element.querySelector("img");
    if (clickedImg && expandedImg && modal) {
      expandedImg.src = clickedImg.src;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }
  };

  window.closeModal = function () {
    if (modal) {
      modal.classList.remove("flex");
      modal.classList.add("hidden");
    }
  };

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.tagName === "SPAN") {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
});

// ========================================
// MUSIC PLAYER — музыка между страницами
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  const musicButton = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");

  if (!musicButton || !musicIcon) return;

  const music = new Audio("music/music.mp3");
  music.loop = true;
  music.volume = 0.25;

  const savedTime = sessionStorage.getItem("bmwMusicTime");
  const savedPlaying = sessionStorage.getItem("bmwMusicPlaying");

  if (savedTime !== null) {
    music.currentTime = Number(savedTime);
  }

  function updateMusicButton(isPlaying) {
    musicIcon.classList.toggle("animate-pulse", isPlaying);

    musicButton.setAttribute(
      "aria-label",
      isPlaying ? "Остановить музыку" : "Включить музыку",
    );

    musicButton.title = isPlaying ? "Остановить музыку" : "Включить музыку";
  }

  function saveMusicState() {
    sessionStorage.setItem("bmwMusicTime", String(music.currentTime));
    sessionStorage.setItem("bmwMusicPlaying", String(!music.paused));
  }

  music.addEventListener(
    "canplay",
    async () => {
      if (savedPlaying === "true") {
        try {
          await music.play();
          updateMusicButton(true);
        } catch (error) {
          updateMusicButton(false);
          console.log("Нажми на молнию, чтобы включить музыку.");
        }
      } else {
        updateMusicButton(false);
      }
    },
    { once: true },
  );

  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        sessionStorage.setItem("bmwMusicPlaying", "true");
        updateMusicButton(true);
      } catch (error) {
        console.error("Не удалось включить музыку:", error);
      }
    } else {
      music.pause();
      sessionStorage.setItem("bmwMusicPlaying", "false");
      saveMusicState();
      updateMusicButton(false);
    }
  });

  window.addEventListener("pagehide", saveMusicState);
  setInterval(saveMusicState, 1000);
});
// -------------------------------------------------------------
// Подсветка активного раздела (в т.ч. Specifications при переходе кнопкой)
// -------------------------------------------------------------
const sectionNavLinks = document.querySelectorAll("header nav a[href^='#']");
const discoverHeroBtn = document.querySelector(".hero-button[href='#design']");

function highlightSection(hash) {
  sectionNavLinks.forEach((link) => {
    const active = link.getAttribute("href") === hash;
    link.classList.toggle("text-blue-400", active);
    link.classList.toggle("font-semibold", active);
    link.classList.toggle("text-gray-300", !active);
  });
}

if (discoverHeroBtn) {
  discoverHeroBtn.addEventListener("click", () => {
    highlightSection("#design");
  });
}

sectionNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    highlightSection(link.getAttribute("href"));
  });
});

window.addEventListener("scroll", () => {
  const pos = window.scrollY + 180;
  const designEl = document.querySelector("#design");
  const engEl = document.querySelector("#engineering");
  const contactEl = document.querySelector("#contact");

  if (contactEl && pos >= contactEl.offsetTop) {
    highlightSection("#contact");
  } else if (engEl && pos >= engEl.offsetTop) {
    highlightSection("#engineering");
  } else if (designEl && pos >= designEl.offsetTop) {
    highlightSection("#design");
  } else {
    sectionNavLinks.forEach((link) => {
      link.classList.remove("text-blue-400", "font-semibold");
      link.classList.add("text-gray-300");
    });
  }
});
window.toggleSeriesPhotos = function (cardClass, buttonId, seriesName) {
  const cards = document.querySelectorAll("." + cardClass);
  const btn = document.getElementById(buttonId);
  if (!cards.length || !btn) return;

  const isHidden = cards[0].classList.contains("hidden");
  cards.forEach((card) => {
    card.classList.toggle("hidden", !isHidden);
  });

  btn.textContent = isHidden
    ? `Hide extra photos — ${seriesName}`
    : `Show more photos — ${seriesName} (10–15 slots)`;
};
const sharkyTranslations = {
  en: {
    gtHeroQuote:
      "“Twin-engine grand touring engineered for relentless high-speed endurance.”",
    lemansHeroQuote:
      "“Pure aerodynamic downforce and endurance track telemetry built for 24-hour dominance.”",
    lemansClosingQuote:
      "“Built for the final hour of endurance: twin-engine output, razor aerodynamics and unyielding pace.”",
    specSectionLabel: "SPECIFICATIONS & CONCEPT",
    specHeroTitle: "NOT JUST A CAR. A NEW IDENTITY.",
    specHeroQuote:
      "“BMW M D-POWER SHARKY is an exclusive automotive concept combining aggressive proportions, futuristic optics and expressive engineering design. Every detail reflects a vision of power, technology and individuality. The lineup includes three versions: Base Series — a balanced base architecture, GT Series — maximum power and grand touring dynamics, and Le Mans Series — a track configuration focused on endurance and downforce.”",
    tdBase450: "— (415 km/h max)",
    tdLemans450: "— (395 km/h track setup)",
    lblTopSpeed: "Top speed:",
    specAccelSub: "ESTIMATED CONCEPT PERFORMANCE",
    specAccelTitle: "ACCELERATION BENCHMARKS (0–450 KM/H)",
    thMetric: "Metric",
    thLemansSub: "1,500 hp / 1,500 Nm / 2×7-speed (High Downforce)",
    tdLemans400: "35.0 – 38.0 s (cornering downforce focus)",
    lblPower: "Powertrain:",
    lblTorque: "Torque:",
    lblTrans: "Transmission:",
    lblDims: "Dimensions (L×W×H):",
    lblTrunk: "Luggage capacity:",
    lblWeight: "Curb weight:",
    lblFuel: "Fuel tank / Consumption:",
    valBasePower: "Front 750 hp + Rear 750 hp (1,500 hp total)",
    valBaseTrans: "Dual 7-speed gearboxes (AWD)",
    valBaseFuel: "95 L / 22.5 L/100 km",
    valGtPower: "Front 1,500 hp + Rear 1,500 hp (3,000 hp total)",
    valGtTrans: "Reinforced dual 7-speed gearboxes (AWD)",
    valGtFuel: "95 L / 28.0 L/100 km",
    valLemansPower: "Front 750 hp + Rear 750 hp (1,500 hp total)",
    valLemansTrans: "Endurance dual 7-speed gearboxes (AWD)",
    valLemansTrunk: "0 L (endurance cooling & telemetry)",
    valLemansFuel: "110 L / 24.0 L/100 km (45–55 L track)",
    archEngineLabel: "ENGINE ARCHITECTURE",
    archEngineDesc:
      "Independent front & rear twin-turbo powertrains with dry-sump lubrication and dedicated axle cooling circuits.",
    archChassisLabel: "WHEELBASE & CLEARANCE",
    archChassisDesc:
      "Wheelbase: 2,740 mm | Width with mirrors: 2,190 mm | Ground clearance: 95–115 mm (Base/GT) / 75 mm (Le Mans).",
    eng_line1: "ENGINEERED",
    eng_line2: "WITHOUT LIMITS.",
    eng_text:
      "A concept where mechanical architecture meets futuristic automotive design.Twin-engine drivetrain layout, independent cooling circuits and aerodynamic engineering of BMW M D-Power Sharky.",
    engineeringTitle:
      "ENGINEERING IMPLEMENTATION, TECHNICAL ARCHITECTURAL DESIGN.",
    eng_img_alt: "Sharky Engineering Concept",
  },
  de: {
    gtHeroQuote:
      "“Zweimotoriger Gran Turismo, entwickelt für kompromisslose Hochgeschwindigkeits-Ausdauer.”",
    lemansHeroQuote:
      "“Reiner aerodynamischer Abtrieb und Langstrecken-Telemetrie für 24-Stunden-Dominanz.”",
    lemansClosingQuote:
      "“Gebaut für die letzte Stunde der Ausdauer: Zweimotoren-Leistung, scharfe Aerodynamik und unnachgiebiges Tempo.”",
    specSectionLabel: "SPEZIFIKATIONEN & KONZEPT",
    specHeroTitle: "NICHT NUR EIN AUTO. EINE NEUE IDENTITÄT.",
    specHeroQuote:
      "„BMW M D-POWER SHARKY ist ein exklusives Automobilkonzept, das aggressive Proportionen, futuristische Optik und ausdrucksstarkes Ingenieurdesign vereint. Jedes Detail steht für eine Vision von Kraft, Technologie und Individualität. Die Linie umfasst drei Versionen: Base Series — eine ausgewogene Basisarchitektur, GT Series — maximale Leistung und Grand-Touring-Dynamik, und Le Mans Series — eine Rennstreckenkonfiguration mit Schwerpunkt auf Ausdauer und Abtrieb.“",
    tdBase450: "— (415 km/h max.)",
    tdLemans450: "— (395 km/h Track-Setup)",
    lblTopSpeed: "Höchstgeschwindigkeit:",
    specAccelSub: "BERECHNETE KONZEPT-LEISTUNGSDATEN",
    specAccelTitle: "BESCHLEUNIGUNGSWERTE (0–450 KM/H)",
    thMetric: "Messwert",
    thLemansSub: "1.500 PS / 1.500 Nm / 2×7-Gang (Hoher Abtrieb)",
    tdLemans400: "35,0 – 38,0 s (Fokus auf Kurvenabtrieb)",
    lblPower: "Antrieb:",
    lblTorque: "Drehmoment:",
    lblTrans: "Getriebe:",
    lblDims: "Abmessungen (L×B×H):",
    lblTrunk: "Kofferraumvolumen:",
    lblWeight: "Leergewicht:",
    lblFuel: "Tank / Verbrauch:",
    valBasePower: "Vorne 750 PS + Hinten 750 PS (1.500 PS gesamt)",
    valBaseTrans: "Zwei separate 7-Gang-Getriebe (Allrad)",
    valBaseFuel: "95 L / 22,5 L/100 km",
    valGtPower: "Vorne 1.500 PS + Hinten 1.500 PS (3.000 PS gesamt)",
    valGtTrans: "Verstärkte duale 7-Gang-Getriebe (Allrad)",
    valGtFuel: "95 L / 28,0 L/100 km",
    valLemansPower: "Vorne 750 PS + Hinten 750 PS (1.500 PS gesamt)",
    valLemansTrans: "Langstrecken-Doppel-7-Gang-Getriebe (Allrad)",
    valLemansTrunk: "0 L (Langstrecken-Kühlung & Telemetrie)",
    valLemansFuel: "110 L / 24,0 L/100 km (45–55 L Rennstrecke)",
    archEngineLabel: "MOTORARCHITEKTUR",
    archEngineDesc:
      "Unabhängige Front- und Heck-Biturbo-Aggregate mit Trockensumpfschmierung und getrennten Achskühlkreisläufen.",
    archChassisLabel: "RADSTAND & BODENFREIHEIT",
    archChassisDesc:
      "Radstand: 2.740 mm | Breite inkl. Spiegel: 2.190 mm | Bodenfreiheit: 95–115 mm (Base/GT) / 75 mm (Le Mans).",
    eng_line1: "ENTWICKELT",
    eng_line2: "OHNE GRENZEN.",
    eng_text:
      "Ein Konzept, bei dem mechanische Architektur auf futuristisches Automobildesign trifft. Zweimotoriges Antriebsstrang-Layout, unabhängige Kühlkreisläufe und aerodynamische Ingenieurskunst des BMW M D-Power Sharky.",
    engineeringTitle: "TECHNISCHE UMSETZUNG, ARCHITEKTONISCHES ENGINEERING.",
    eng_img_alt: "Sharky Engineering Konzept",
  },
  ru: {
    gtHeroQuote:
      "“Двухмоторный гранд-туризм, созданный для бескомпромиссной скоростной выносливости.”",
    lemansHeroQuote:
      "“Чистая прижимная сила и трековая телеметрия выносливости, созданные для доминирования в 24-часовых гонках.”",
    lemansClosingQuote:
      "“Создан для финального часа выносливости: мощность двух моторов, острая аэродинамика и несгибаемый темп.”",
    specSectionLabel: "ХАРАКТЕРИСТИКИ И КОНЦЕПЦИЯ",
    specHeroTitle: "НЕ ПРОСТО АВТОМОБИЛЬ. НОВАЯ ИДЕНТИЧНОСТЬ.",
    specHeroQuote:
      "«BMW M D-POWER SHARKY — это эксклюзивный автомобильный концепт, объединяющий агрессивные пропорции, футуристичную оптику и выразительный инженерный дизайн. Каждая деталь отражает видение мощности, технологий и индивидуальности. Линейка включает три версии: Base Series — сбалансированная базовая архитектура, GT Series — максимальная мощность и динамика гранд-турера, и Le Mans Series — трековая конфигурация с акцентом на выносливость и прижимную силу.»",
    tdBase450: "— (макс. 415 км/ч)",
    tdLemans450: "— (395 км/ч трек-настройка)",
    lblTopSpeed: "Максимальная скорость:",
    specAccelSub: "РАСЧЁТНЫЕ ПОКАЗАТЕЛИ КОНЦЕПТА",
    specAccelTitle: "ДИНАМИКА РАЗГОНА (0–450 КМ/Ч)",
    thMetric: "Показатель",
    thLemansSub: "1 500 л.с. / 1 500 Н·м / 2×7-ступ. (акцент на прижим)",
    tdLemans400: "35.0 – 38.0 с (упор на прижим в поворотах)",
    lblPower: "Силовая установка:",
    lblTorque: "Крутящий момент:",
    lblTrans: "Трансмиссия:",
    lblDims: "Габариты (Д×Ш×В):",
    lblTrunk: "Объём багажника:",
    lblWeight: "Снаряжённая масса:",
    lblFuel: "Бак / Расход топлива:",
    valBasePower: "Перед 750 л.с. + Зад 750 л.с. (1 500 л.с. суммарно)",
    valBaseTrans: "Две раздельные 7-ступенчатые КПП (полный привод)",
    valBaseFuel: "95 л / 22.5 л/100 км",
    valGtPower: "Перед 1 500 л.с. + Зад 1 500 л.с. (3 000 л.с. суммарно)",
    valGtTrans: "Усиленные две 7-ступенчатые КПП (полный привод)",
    valGtFuel: "95 л / 28.0 л/100 км",
    valLemansPower: "Перед 750 л.с. + Зад 750 л.с. (1 500 л.с. суммарно)",
    valLemansTrans: "Две 7-ступенчатые КПП под выносливость (полный привод)",
    valLemansTrunk: "0 л (охлаждение и телеметрия 24ч)",
    valLemansFuel: "110 л / 24.0 л/100 км (45–55 л на треке)",
    archEngineLabel: "АРХИТЕКТУРА ДВИГАТЕЛЕЙ",
    archEngineDesc:
      "Два независимых битурбо-агрегата (передний и задний) с сухим картером и раздельными контурами охлаждения осей.",
    archChassisLabel: "КОЛЁСНАЯ БАЗА И КЛИРЕНС",
    archChassisDesc:
      "Колёсная база: 2 740 мм | Ширина с зеркалами: 2 190 мм | Клиренс: 95–115 мм (Base/GT) / 75 мм (Le Mans).",
    eng_line1: "СОЗДАН",
    eng_line2: "БЕЗ ГРАНИЦ.",
    eng_text:
      "Концепт, в котором механическая архитектура сочетается с футуристичным автомобильным дизайном. Двухмоторная компоновка силового агрегата, независимые контуры охлаждения и аэродинамическая инженерия BMW M D-Power Sharky.",
    engineeringTitle:
      "ИНЖЕНЕРНАЯ РЕАЛИЗАЦИЯ, ТЕХНИЧЕСКОЕ АРХИТЕКТУРНОЕ ПРОЕКТИРОВАНИЕ.",
    eng_img_alt: "Концепт Sharky Engineering",
  },
};

function applySharkyLanguage(lang) {
  const selectedLang = sharkyTranslations[lang] ? lang : "en";
  const dict = sharkyTranslations[selectedLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  try {
    localStorage.setItem("sharkyLang", selectedLang);
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = (() => {
    try {
      return localStorage.getItem("sharkyLang");
    } catch (e) {
      return null;
    }
  })();

  applySharkyLanguage(savedLang || "en");

  document
    .getElementById("lang-en")
    ?.addEventListener("click", () => applySharkyLanguage("en"));
  document
    .getElementById("lang-de")
    ?.addEventListener("click", () => applySharkyLanguage("de"));
  document
    .getElementById("lang-ru")
    ?.addEventListener("click", () => applySharkyLanguage("ru"));
});

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("slider-track");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  const dots = document.querySelectorAll(".slider-dot");

  let currentSlide = 1; // 0 = LEMANS (слева), 1 = SHARKY (центр), 2 = GT (справа)
  const totalSlides = 3;

  function updateSlider(index) {
    if (!track) return;
    currentSlide = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 33.3333}%)`;
    dots.forEach((dot, i) =>
      dot.classList.toggle("active", i === currentSlide),
    );
  }

  prevBtn?.addEventListener("click", () => updateSlider(currentSlide - 1));
  nextBtn?.addEventListener("click", () => updateSlider(currentSlide + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () =>
      updateSlider(Number(dot.getAttribute("data-slide"))),
    );
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") updateSlider(currentSlide - 1);
    if (e.key === "ArrowRight") updateSlider(currentSlide + 1);
  });

  // Горизонтальный свайп (не мешает вертикальному скроллу страницы вниз)
  let startX = 0;
  let startY = 0;
  track?.addEventListener(
    "touchstart",
    (e) => {
      startX = e.changedTouches[0].screenX;
      startY = e.changedTouches[0].screenY;
    },
    { passive: true },
  );

  track?.addEventListener(
    "touchend",
    (e) => {
      const diffX = e.changedTouches[0].screenX - startX;
      const diffY = e.changedTouches[0].screenY - startY;
      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 0) updateSlider(currentSlide - 1);
        else updateSlider(currentSlide + 1);
      }
    },
    { passive: true },
  );
});

// Прямой перевод заголовка и описания в #design при клике на EN / DE / RU
(function () {
  const designTexts = {
    en: {
      title: "NOT JUST A CAR.<br><span>A NEW IDENTITY.</span>",
      desc: "“BMW M D-POWER SHARKY is an exclusive automotive concept combining aggressive proportions, futuristic optics and expressive engineering design. Every detail reflects a vision of power, technology and individuality. The lineup includes three versions: Base Series — a balanced base architecture, GT Series — maximum power and grand touring dynamics, and Le Mans Series — a track configuration focused on endurance and downforce.”",
    },
    de: {
      title: "NICHT NUR EIN AUTO.<br><span>EINE NEUE IDENTITÄT.</span>",
      desc: "„BMW M D-POWER SHARKY ist ein exklusives Automobilkonzept, das aggressive Proportionen, futuristische Optik und ausdrucksstarkes Ingenieurdesign vereint. Jedes Detail steht für eine Vision von Kraft, Technologie und Individualität. Die Linie umfasst drei Versionen: Base Series — eine ausgewogene Basisarchitektur, GT Series — maximale Leistung und Grand-Touring-Dynamik, und Le Mans Series — eine Rennstreckenkonfiguration mit Schwerpunkt auf Ausdauer und Abtrieb.“",
    },
    ru: {
      title: "НЕ ПРОСТО АВТОМОБИЛЬ.<br><span>НОВАЯ ИДЕНТИЧНОСТЬ.</span>",
      desc: "«BMW M D-POWER SHARKY — это эксклюзивный автомобильный концепт, объединяющий агрессивные пропорции, футуристичную оптику и выразительный инженерный дизайн. Каждая деталь отражает видение мощности, технологий и индивидуальности. Линейка включает три версии: Base Series — сбалансированная базовая архитектура, GT Series — максимальная мощность и динамика гранд-тур, и Le Mans Series — трековая конфигурация с акцентом на выносливость и прижимную силу.»",
    },
  };

  function updateDesignSection(lang) {
    const data = designTexts[lang] || designTexts.en;
    const titleEl =
      document.getElementById("spec-main-title") ||
      document.querySelector('#design [data-i18n="specMainTitle"]');
    const descEl =
      document.getElementById("spec-intro-text") ||
      document.querySelector('#design [data-i18n="specIntroText"]');

    if (titleEl) titleEl.innerHTML = data.title;
    if (descEl) descEl.textContent = data.desc;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("sharkyLang") || "en";
    updateDesignSection(saved);

    ["en", "de", "ru"].forEach((lang) => {
      document.getElementById(`lang-${lang}`)?.addEventListener("click", () => {
        // Небольшая задержка на случай, если другой скрипт отрабатывает при клике
        setTimeout(() => updateDesignSection(lang), 0);
      });
    });
  });
})();

// =========================================================
// ПОЛОСКА СНИЗУ ДЛЯ ВСЕХ ПУНКТОВ НАВБАРА
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = Array.from(document.querySelectorAll("header nav a")).filter(
    (link) => !link.closest("#mobile-menu"),
  );
  if (!navLinks.length) return;

  const currentFile = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();

  let manualLockUntil = 0;

  function setActiveLink(target) {
    navLinks.forEach((link) => {
      const active = link === target;
      link.classList.toggle("nav-active", active);
      link.classList.toggle("text-blue-400", active);
      link.classList.toggle("font-semibold", active);
      link.classList.toggle("text-gray-300", !active);
    });
  }

  function findLinkByHrefPart(part) {
    const p = part.toLowerCase();
    return (
      navLinks.find(
        (a) => (a.getAttribute("href") || "").toLowerCase() === p,
      ) ||
      navLinks.find((a) =>
        (a.getAttribute("href") || "").toLowerCase().endsWith(p),
      ) ||
      null
    );
  }

  function resolveByLocation() {
    if (window.location.hash) {
      const byHash = findLinkByHrefPart(window.location.hash);
      if (byHash) return byHash;
    }

    if (currentFile === "models.html") {
      return findLinkByHrefPart("models.html");
    }

    if (currentFile === "aboutus.html") {
      return findLinkByHrefPart("aboutus.html");
    }

    return findLinkByHrefPart(currentFile) || null;
  }

  // При загрузке страницы
  const initial = resolveByLocation();
  if (initial) setActiveLink(initial);

  // При клике на любой пункт навбара
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveLink(link);
      manualLockUntil = Date.now() + 800;
    });
  });

  // При изменении #hash в адресной строке (например, #contact)
  window.addEventListener("hashchange", () => {
    const byHash = findLinkByHrefPart(window.location.hash);
    if (byHash) {
      setActiveLink(byHash);
      manualLockUntil = Date.now() + 800;
    }
  });

  // При прокрутке страницы (включая доскролл до самого низа для #contact)
  window.addEventListener("scroll", () => {
    if (Date.now() < manualLockUntil) return;

    const designEl = document.querySelector("#design");
    const engEl = document.querySelector("#engineering");
    const contactEl = document.querySelector("#contact");

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 120;

    const pos = window.scrollY + 220;

    if (nearBottom && contactEl) {
      const contactLink = findLinkByHrefPart("#contact");
      if (contactLink) {
        setActiveLink(contactLink);
        return;
      }
    }

    if (contactEl && pos >= contactEl.offsetTop) {
      const contactLink = findLinkByHrefPart("#contact");
      if (contactLink) {
        setActiveLink(contactLink);
        return;
      }
    }

    if (engEl && pos >= engEl.offsetTop) {
      const engLink = findLinkByHrefPart("#engineering");
      if (engLink) {
        setActiveLink(engLink);
        return;
      }
    }

    if (designEl && pos >= designEl.offsetTop) {
      const designLink = findLinkByHrefPart("#design");
      if (designLink) {
        setActiveLink(designLink);
        return;
      }
    }

    const fallback = resolveByLocation();
    if (fallback) setActiveLink(fallback);
  });
});

// =========================================================
// МОБИЛЬНОЕ МЕНЮ (ОТКРЫТИЕ / ЗАКРЫТИЕ)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!mobileMenuBtn || !mobileMenu) return;

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = mobileMenu.classList.toggle("hidden");
    const icon = mobileMenuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", isHidden);
      icon.classList.toggle("fa-xmark", !isHidden);
    }
  });

  // Закрываем меню при клике на любую ссылку внутри него
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    });
  });

  // Закрываем меню при клике вне шапки
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) {
      mobileMenu.classList.add("hidden");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    }
  });
});
(function () {
  const drawer = document.getElementById("bmw-side-drawer");
  const backdrop = document.getElementById("side-nav-backdrop");
  const navList = drawer
    ? drawer.querySelector(".bmw-side-drawer__list")
    : null;

  if (!drawer || !navList) return;

  let closeTimer = null;

  function openDrawer() {
    clearTimeout(closeTimer);
    drawer.classList.add("is-open");
    if (backdrop) backdrop.classList.remove("hidden");
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      drawer.classList.remove("is-open");
      if (backdrop) backdrop.classList.add("hidden");
    }, 350);
  }

  // Наведение на кнопку меню в навбаре открывает список; увод запускает таймер закрытия
  ["side-nav-open", "mobile-menu-btn"].forEach((btnId) => {
    const rawBtn = document.getElementById(btnId);
    if (!rawBtn) return;

    const btn = rawBtn.cloneNode(true);
    rawBtn.parentNode.replaceChild(btn, rawBtn);

    btn.addEventListener("mouseenter", openDrawer);
    btn.addEventListener("pointerenter", openDrawer);
    btn.addEventListener("mouseleave", scheduleClose);
    btn.addEventListener("pointerleave", scheduleClose);

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  });

  // Пока курсор на списке ссылок — держим открытым; при уходе со списка — закрываем
  navList.addEventListener("mouseenter", openDrawer);
  navList.addEventListener("pointerenter", openDrawer);
  navList.addEventListener("mouseleave", scheduleClose);
  navList.addEventListener("pointerleave", scheduleClose);
})();
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href") || "";
  if (href.includes("#contact")) {
    const hashPart = href.split("#")[1];
    const target = document.getElementById(hashPart);

    // Если блок #contact уже есть на этой странице — плавно прокручиваем к нему
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${hashPart}`);
    }
    // Если блока нет на текущей странице — не мешаем браузеру перейти по ссылке (например, на Models.html#contact)
  }
});

(() => {
  const LANG_KEY = "sharky_lang";

  // Словарь замен по точному тексту на странице (EN -> DE / RU)
  const TEXT_MAP = {
    en: {
      "Project: BMW M D-Power Sharky": "Project: BMW M D-Power Sharky",
      "Engineering concept by Olzhas Semeygaliev":
        "Engineering concept by Olzhas Semeygaliev",
      Home: "Home",
      "About us": "About us",
      Models: "Models",
      Specifications: "Specifications",
      Engineering: "Engineering",
      Contact: "Contact",
      "About the author": "About the author",
      "Initialize Contact": "Initialize Contact",
      "SYSTEM ARCHITECTURE": "SYSTEM ARCHITECTURE",
      "Twin-engine drivetrain layout, independent cooling circuits and aerodynamic engineering of BMW M D-Power Sharky.":
        "Twin-engine drivetrain layout, independent cooling circuits and aerodynamic engineering of BMW M D-Power Sharky.",
    },
    de: {
      "Project: BMW M D-Power Sharky": "Projekt: BMW M D-Power Sharky",
      "Engineering concept by Olzhas Semeygaliev":
        "Engineering-Konzept von Olzhas Semeygaliev",
      Home: "Startseite",
      "About us": "Über uns",
      Models: "Modelle",
      Specifications: "Spezifikationen",
      Engineering: "Engineering",
      Contact: "Kontakt",
      "About the author": "Über den Autor",
      "Initialize Contact": "Kontakt starten",
      "SYSTEM ARCHITECTURE": "SYSTEMARCHITEKTUR",
      "Twin-engine drivetrain layout, independent cooling circuits and aerodynamic engineering of BMW M D-Power Sharky.":
        "Doppelmotor-Antriebsstrang, getrennte Kühlkreisläufe und Aerodynamik-Engineering des BMW M D-Power Sharky.",
    },
    ru: {
      "Project: BMW M D-Power Sharky": "Проект: BMW M D-Power Sharky",
      "Engineering concept by Olzhas Semeygaliev":
        "Инженерный концепт — Олжас Семейгалиев",
      Home: "Главная",
      "About us": "О нас",
      Models: "Модели",
      Specifications: "Характеристики",
      Engineering: "Инженерия",
      Contact: "Контакты",
      "About the author": "Об авторе",
      "Initialize Contact": "Связаться",
      "SYSTEM ARCHITECTURE": "АРХИТЕКТУРА СИСТЕМ",
      "Twin-engine drivetrain layout, independent cooling circuits and aerodynamic engineering of BMW M D-Power Sharky.":
        "Компоновка с двумя двигателями, раздельные контуры охлаждения и аэродинамика концепта BMW M D-Power Sharky.",
    },
  };

  const TITLES = {
    en: "Engineering | BMW M D-Power Sharky",
    de: "Engineering | BMW M D-Power Sharky",
    ru: "Инженерия | BMW M D-Power Sharky",
  };

  // Обратная карта: любой известный перевод -> исходный EN-ключ
  const REVERSE_TO_EN = {};
  Object.values(TEXT_MAP).forEach((dict) => {
    Object.entries(dict).forEach(([enText, translatedText]) => {
      REVERSE_TO_EN[translatedText.trim()] = enText;
    });
  });

  function normalizeText(str) {
    return str.replace(/\s+/g, " ").trim();
  }

  function updateLangButtons(activeLang) {
    const mapIds = {
      en: "lang-en",
      de: "lang-de",
      ru: "lang-ru",
    };

    Object.entries(mapIds).forEach(([lang, id]) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const isActive = lang === activeLang;
      btn.classList.toggle("bg-blue-600", isActive);
      btn.classList.toggle("text-white", isActive);
      btn.classList.toggle("font-bold", isActive);
      btn.classList.toggle("text-gray-400", !isActive);
    });
  }

  function translatePage(lang) {
    const targetLang = TEXT_MAP[lang] ? lang : "en";
    const dict = TEXT_MAP[targetLang];
    document.documentElement.lang = targetLang;

    if (TITLES[targetLang]) {
      document.title = TITLES[targetLang];
    }

    // Обходим текстовые узлы внутри body (кроме script и style)
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parentTag = node.parentElement
            ? node.parentElement.tagName
            : "";
          if (
            parentTag === "SCRIPT" ||
            parentTag === "STYLE" ||
            parentTag === "NOSCRIPT"
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          const clean = normalizeText(node.nodeValue || "");
          if (!clean) return NodeFilter.FILTER_REJECT;
          return REVERSE_TO_EN[clean]
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
        },
      },
    );

    let currentNode;
    while ((currentNode = walker.nextNode())) {
      const clean = normalizeText(currentNode.nodeValue);
      const enKey = REVERSE_TO_EN[clean];
      if (enKey && dict[enKey] !== undefined) {
        const raw = currentNode.nodeValue;
        const leading = raw.match(/^\s*/)[0];
        const trailing = raw.match(/\s*$/)[0];
        currentNode.nodeValue = `${leading}${dict[enKey]}${trailing}`;
      }
    }

    updateLangButtons(targetLang);

    try {
      localStorage.setItem(LANG_KEY, targetLang);
    } catch (_) {}
  }

  function bindLanguageControls() {
    const buttons = [
      { id: "lang-en", lang: "en" },
      { id: "lang-de", lang: "de" },
      { id: "lang-ru", lang: "ru" },
    ];

    buttons.forEach(({ id, lang }) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        translatePage(lang);
      });
    });

    let saved = "en";
    try {
      saved = localStorage.getItem(LANG_KEY) || "en";
    } catch (_) {}
    translatePage(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindLanguageControls);
  } else {
    bindLanguageControls();
  }
})();

(() => {
  const isContactPage =
    Boolean(document.getElementById("contact-page")) ||
    window.location.pathname.toLowerCase().endsWith("contact.html");
  if (!isContactPage) return;

  const MAIL_TO = "Olzhas22011987@outlook.com";
  const MAIL_BCC = "Olzhassemeigaliev@gmail.com";
  const WA_PHONES = ["77077405009", "77074905616"];
  const TG_PHONES = ["+77077405009", "+77074905616"];

  const contactDict = {
    en: {
      navHome: "Home",
      navAboutUs: "About us",
      navModels: "Models",
      navSpecs: "Specifications",
      navEngineering: "Engineering",
      navContact: "Contact",
      navAuthor: "About the author",
      contactBadge: "DIRECT COMMUNICATION",
      contactHeading: "Contact",
      contactLead:
        "Get in touch regarding the BMW M D-Power Sharky concept, engineering architecture, or collaboration.",
      lblName: "Your Name",
      phName: "Olzhas",
      lblEmail: "Email Address",
      phEmail: "name@example.com",
      lblTopic: "Topic / Series",
      optBase: "Base Series (1,500 hp)",
      optGt: "GT Series (3,000 hp)",
      optLemans: "Le Mans Series (Endurance)",
      optCollab: "Engineering / Development",
      lblMessage: "Message",
      phMessage: "Write your message here...",
      btnSend: "Send Message",
      cardLocTitle: "Location",
      cardLocVal: "Almaty, Kazakhstan",
      cardLocSub: "Available for remote & technical inquiries",
      cardAuthorTitle: "Concept Author",
      cardAuthorSub: "BMW M D-Power Sharky — Engineering & Concept",
      cardLinksTitle: "Quick Links",
      msgPrepared: "Message prepared — mail client opened with both addresses.",
      msgFallback: "sender",
    },
    de: {
      navHome: "Startseite",
      navAboutUs: "Über uns",
      navModels: "Modelle",
      navSpecs: "Spezifikationen",
      navEngineering: "Ingenieurwesen",
      navContact: "Kontakt",
      navAuthor: "Über den Autor",
      contactBadge: "DIREKTE KOMMUNIKATION",
      contactHeading: "Kontakt",
      contactLead:
        "Kontaktieren Sie uns zum Konzept BMW M D-Power Sharky, zur Technik oder für eine Zusammenarbeit.",
      lblName: "Ihr Name",
      phName: "Olzhas",
      lblEmail: "E-Mail-Adresse",
      phEmail: "name@example.com",
      lblTopic: "Thema / Serie",
      optBase: "Base Series (1.500 PS)",
      optGt: "GT Series (3.000 PS)",
      optLemans: "Le Mans Series (Langstrecke)",
      optCollab: "Engineering / Entwicklung",
      lblMessage: "Nachricht",
      phMessage: "Schreiben Sie hier Ihre Nachricht...",
      btnSend: "Nachricht senden",
      cardLocTitle: "Standort",
      cardLocVal: "Almaty, Kasachstan",
      cardLocSub: "Verfügbar für Remote- und technische Anfragen",
      cardAuthorTitle: "Konzeptautor",
      cardAuthorSub: "BMW M D-Power Sharky — Engineering & Konzept",
      cardLinksTitle: "Schnellzugriff",
      msgPrepared:
        "Nachricht vorbereitet — E-Mail-Programm mit beiden Adressen geöffnet.",
      msgFallback: "Absender",
    },
    ru: {
      navHome: "Главная",
      navAboutUs: "О нас",
      navModels: "Модели",
      navSpecs: "Характеристики",
      navEngineering: "Инжиниринг",
      navContact: "Контакты",
      navAuthor: "Об авторе",
      contactBadge: "ПРЯМАЯ СВЯЗЬ",
      contactHeading: "Контакты",
      contactLead:
        "Свяжитесь по вопросам концепта BMW M D-Power Sharky, инженерии или сотрудничества.",
      lblName: "Ваше имя",
      phName: "Олжас",
      lblEmail: "Электронная почта",
      phEmail: "name@example.com",
      lblTopic: "Тема / Серия",
      optBase: "Base Series (1 500 л.с.)",
      optGt: "GT Series (3 000 л.с.)",
      optLemans: "Le Mans Series (Выносливость)",
      optCollab: "Инженерия / Разработка",
      lblMessage: "Сообщение",
      phMessage: "Напишите ваше сообщение здесь...",
      btnSend: "Отправить сообщение",
      cardLocTitle: "Локация",
      cardLocVal: "Алматы, Казахстан",
      cardLocSub: "Открыт к удалённым и техническим запросам",
      cardAuthorTitle: "Автор концепта",
      cardAuthorSub: "BMW M D-Power Sharky — Инженерия и концепт",
      cardLinksTitle: "Быстрые ссылки",
      msgPrepared:
        "Сообщение подготовлено — открыт почтовый клиент с обоими адресами.",
      msgFallback: "отправитель",
    },
  };

  function getLang() {
    try {
      return (
        localStorage.getItem("sharky_lang") ||
        localStorage.getItem("sharkyLang") ||
        "en"
      );
    } catch (_) {
      return "en";
    }
  }

  function applyContactLang(lang) {
    const safeLang = contactDict[lang] ? lang : "en";
    const dict = contactDict[safeLang];
    document.documentElement.lang = safeLang;

    try {
      localStorage.setItem("sharky_lang", safeLang);
      localStorage.setItem("sharkyLang", safeLang);
    } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-lang") === safeLang,
      );
    });
  }

  function buildMessage() {
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const topicText =
      document
        .getElementById("contact-topic")
        ?.selectedOptions?.[0]?.textContent?.trim() || "";
    const message =
      document.getElementById("contact-message")?.value.trim() || "";

    return [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic / Series: ${topicText}`,
      "",
      message,
    ].join("\n");
  }

  function syncLinks() {
    const encoded = encodeURIComponent(buildMessage());
    const subject = encodeURIComponent("BMW M D-Power Sharky — Contact");
    const mailHref = `mailto:${encodeURIComponent(MAIL_TO)}?bcc=${encodeURIComponent(MAIL_BCC)}&subject=${subject}&body=${encoded}`;

    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      a.setAttribute("href", mailHref);
    });

    const wa0 = `https://wa.me/${WA_PHONES[0]}${encoded ? `?text=${encoded}` : ""}`;
    const wa1 = `https://wa.me/${WA_PHONES[1]}${encoded ? `?text=${encoded}` : ""}`;
    const tg0 = `https://t.me/${TG_PHONES[0]}`;
    const tg1 = `https://t.me/${TG_PHONES[1]}`;

    document.querySelectorAll('[data-wa="0"]').forEach((a) => {
      a.href = wa0;
    });
    document.querySelectorAll('[data-wa="1"]').forEach((a) => {
      a.href = wa1;
    });
    document.querySelectorAll('[data-tg="0"]').forEach((a) => {
      a.href = tg0;
    });
    document.querySelectorAll('[data-tg="1"]').forEach((a) => {
      a.href = tg1;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyContactLang(getLang());
    syncLinks();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyContactLang(btn.getAttribute("data-lang"));
      });
    });

    [
      "contact-name",
      "contact-email",
      "contact-topic",
      "contact-message",
    ].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", syncLinks);
      document.getElementById(id)?.addEventListener("change", syncLinks);
    });

    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-status");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = contactDict[getLang()] || contactDict.en;
      const name =
        document.getElementById("contact-name")?.value.trim() ||
        dict.msgFallback;
      const topicText =
        document
          .getElementById("contact-topic")
          ?.selectedOptions?.[0]?.textContent?.trim() || "BMW M D-Power Sharky";
      const subject = encodeURIComponent(
        `BMW M D-Power Sharky: ${topicText} (${name})`,
      );
      const body = encodeURIComponent(buildMessage());

      window.location.href = `mailto:${encodeURIComponent(MAIL_TO)}?bcc=${encodeURIComponent(MAIL_BCC)}&subject=${subject}&body=${body}`;

      if (statusEl) {
        statusEl.textContent = dict.msgPrepared;
        statusEl.classList.remove("hidden");
      }
      syncLinks();
    });
  });
})();
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = decodeURIComponent(
    window.location.pathname.split("/").pop() || "",
  ).toLowerCase();

  // Срабатывает ТОЛЬКО на странице Aboutus.html
  if (currentPage !== "aboutus.html") return;

  document.querySelectorAll("header button").forEach((btn) => {
    if (
      btn.id === "side-nav-open" ||
      btn.id === "mobile-menu-btn" ||
      btn.querySelector(".fa-bars")
    ) {
      btn.classList.remove(
        "border-blue-500/40",
        "text-blue-400",
        "hover:bg-blue-600",
        "hover:text-white",
      );
      btn.style.color = "#07e51a";
      btn.style.borderColor = "rgba(7, 229, 26, 0.45)";
      btn.style.backgroundColor = "rgba(7, 229, 26, 0.1)";
      btn.style.boxShadow = "0 0 12px rgba(7, 229, 26, 0.35)";

      btn.addEventListener("mouseenter", () => {
        btn.style.backgroundColor = "#07e51a";
        btn.style.color = "#000000";
        btn.style.boxShadow = "0 0 18px rgba(7, 229, 26, 0.75)";
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.backgroundColor = "rgba(7, 229, 26, 0.1)";
        btn.style.color = "#07e51a";
        btn.style.boxShadow = "0 0 12px rgba(7, 229, 26, 0.35)";
      });
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const drawerLinks = document.querySelectorAll("#bmw-side-drawer a");
  if (!drawerLinks.length) return;

  const currentFile = decodeURIComponent(
    window.location.pathname.split("/").pop() || "",
  ).toLowerCase();

  drawerLinks.forEach((link) => {
    const href = decodeURIComponent(
      link.getAttribute("href") || "",
    ).toLowerCase();
    const isCurrentPage =
      (currentFile === "aboutus.html" && href.includes("aboutus.html")) ||
      (currentFile !== "" && href.endsWith(currentFile));

    // Пропускаем активную салатовую страницу (например, About us на Aboutus.html)
    if (isCurrentPage) return;

    link.style.transition = "color 0.2s ease";
    link.style.pointerEvents = "auto";
    link.style.position = "relative";
    link.style.zIndex = "60";

    link.addEventListener("mouseenter", () => {
      link.style.setProperty("color", "#3b82f6", "important");
    });

    link.addEventListener("mouseleave", () => {
      link.style.removeProperty("color");
    });
  });
});

// =========================================================
// АВТОМАТИЧЕСКОЕ ПРИМЕНЕНИЕ ЯЗЫКА ПРИ ПЕРЕХОДЕ МЕЖДУ СТРАНИЦАМИ
// =========================================================
(() => {
  function syncSavedLanguage() {
    let savedLang = "en";
    try {
      savedLang =
        localStorage.getItem("sharky_lang") ||
        localStorage.getItem("sharkyLang") ||
        "en";
    } catch (_) {}

    if (!["en", "de", "ru"].includes(savedLang)) {
      savedLang = "en";
    }

    // Синхронизируем оба ключа в localStorage, чтобы все страницы видели один язык
    try {
      localStorage.setItem("sharky_lang", savedLang);
      localStorage.setItem("sharkyLang", savedLang);
    } catch (_) {}

    const targetBtn = document.getElementById(`lang-${savedLang}`);
    if (targetBtn) {
      targetBtn.click();
    }
  }

  // Запускаем после полной загрузки страницы и всех инлайн-скриптов
  window.addEventListener("load", () => {
    syncSavedLanguage();
    // Повторная проверка через 50 мс на случай отложенных скриптов страницы
    setTimeout(syncSavedLanguage, 50);
  });

  // Срабатывает также при переходе кнопками браузера «Назад / Вперёд»
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      syncSavedLanguage();
    }
  });
})();

document.querySelectorAll(".bmw-side-drawer__link").forEach((link) => {
  const setBlue = () => {
    link.style.setProperty("color", "#3b82f6", "important");
    link.style.setProperty(
      "text-shadow",
      "0 2px 12px rgba(0, 0, 0, 0.95), 0 0 18px rgba(59, 130, 246, 0.75)",
      "important",
    );
  };

  const resetColor = () => {
    link.style.removeProperty("color");
    link.style.removeProperty("text-shadow");
  };

  link.addEventListener("pointerenter", setBlue);
  link.addEventListener("pointerdown", setBlue);
  link.addEventListener("touchstart", setBlue, { passive: true });
  link.addEventListener("focus", setBlue);

  link.addEventListener("pointerleave", resetColor);
  link.addEventListener("blur", resetColor);
});

document.addEventListener("DOMContentLoaded", () => {
  const drawer =
    document.getElementById("bmw-side-drawer") ||
    document.querySelector(".bmw-side-drawer");
  if (!drawer) return;

  const items = drawer.querySelectorAll("a, button");

  const setBlue = (el, active) => {
    if (active) {
      el.classList.add("is-hovered");
      el.style.setProperty("color", "#3b82f6", "important");
      el.style.setProperty(
        "text-shadow",
        "0 0 10px rgba(59, 130, 246, 0.95), 0 0 22px rgba(37, 99, 235, 0.85), 0 4px 14px rgba(0, 0, 0, 0.95)",
        "important",
      );
    } else {
      el.classList.remove("is-hovered");
      el.style.removeProperty("color");
      el.style.removeProperty("text-shadow");
    }
  };

  items.forEach((el) => {
    el.addEventListener("mouseenter", () => setBlue(el, true));
    el.addEventListener("mouseover", () => setBlue(el, true));
    el.addEventListener("mouseleave", () => setBlue(el, false));
    el.addEventListener("mouseout", () => setBlue(el, false));
  });
});
