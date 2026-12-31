/* Cloudies Zid: load catalog images independently of the theme script. */
const cloudiesZidAsset = (() => {
  const script = document.currentScript;
  const media = new URL("./media/", script.src);
  return name => new URL(name, media).href;
})();
/* Cloudies: original Zaffa serving-tray images. */
window.__CLOUDIES_ZAFFA_TRAYS__ = Object.freeze({"T1":cloudiesZidAsset("1fc2f6a934e8478f2e87.svg"),"T2":cloudiesZidAsset("be934be8917ae4d00b57.svg"),"T3":cloudiesZidAsset("3b70c94109519b290d70.svg"),"T4":cloudiesZidAsset("e7e16e3fcf042266bcfa.svg")});
/* Cloudies occasion packages share the same rule for included and paid pyramids. */
;(() => {
  const normalize = text => String(text || "").normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  const packageName = () => normalize(document.querySelector("main h1,h1")?.textContent);
  const isPackage = () => {
    if (!/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?products\/[^/]+\/?$/i.test(location.pathname)) return false;
    const name = packageName();
    if (!/\b(?:package|bundle)\b|باقه|بكج|باكج/i.test(name)) return false;
    return /اقتصادي|عائلي|برونزي|فضي|مميز|ذهبي|بلاتين|ماسي|بكج\s*20\s*شخص/.test(name) ||
      Boolean(document.querySelector('main [aria-label] a[href*="/categories/621905/"], main nav a[href*="/categories/621905/"]'));
  };
  const isException = () => isPackage() && /اقتصادي|برونزي|بكج\s*20\s*شخص/.test(packageName());
  const includesTrayCollection = () => isPackage() &&
    /^(?:الباقه|باقه|بكج|باكج)\s+(?:ال)?(?:مميزه(?!\s+بلس(?=$|[\s(–—-]))|ذهبيه(?:\s+بلس)?|بلاتينيه(?:\s+بلس)?|ماسيه(?:\s+بلس)?)(?=$|[\s(–—-])/u
      .test(packageName().trim());
  const zaffaLimit = () => {
    if (!isPackage()) return Infinity;
    const name = packageName();
    if (/اقتصادي|بكج\s*20\s*شخص/.test(name)) return 0;
    return /عائلي|فضي/.test(name) ? 1 : Infinity;
  };
  const offersZaffaInSummary = () => isPackage() && /عائلي|برونزي/.test(packageName());
  window.__cloudiesPackageOrderPolicy = { normalize, isPackage, isException, includesTrayCollection, zaffaLimit, offersZaffaInSummary, weight: () => isException() ? 1 : 2 };
})();

/* CLOUDIES V57 — original Z1–Z30 catalogue */
window.__CLOUDIES_ZAFFA_V57_IMAGES__ = Object.freeze({"Z1":cloudiesZidAsset("c28910fcf85e30d246f0.svg"),"Z2":cloudiesZidAsset("58dade1df718009d5dcd.svg"),"Z3":cloudiesZidAsset("0cc3bdbd14ed67fe8e07.svg"),"Z4":cloudiesZidAsset("ec92fc8263cfeda9b0f6.svg"),"Z5":cloudiesZidAsset("410271eca5ab7c910b58.svg"),"Z6":cloudiesZidAsset("6dce0c20eff94878cd62.svg"),"Z7":cloudiesZidAsset("335342df2eb9871f817c.svg"),"Z8":cloudiesZidAsset("97ae20e42b3f8c445b4b.svg"),"Z9":cloudiesZidAsset("1693514f958d328ed0d7.svg"),"Z10":cloudiesZidAsset("0eec8898e220052c4684.svg"),"Z11":cloudiesZidAsset("09090925a5d56d48e1a5.svg"),"Z12":cloudiesZidAsset("642ded88333b8c25de0d.svg"),"Z13":cloudiesZidAsset("c3ad860d1456e79c62bb.svg"),"Z14":cloudiesZidAsset("0e25bd339da62c0201fd.svg"),"Z15":cloudiesZidAsset("5217c7aefc9a46ff43e3.svg"),"Z16":cloudiesZidAsset("ae46fbed4049c6732a08.svg"),"Z17":cloudiesZidAsset("400cb632a6f25b185c14.svg"),"Z18":cloudiesZidAsset("3b395214509e3ae1340a.svg"),"Z19":cloudiesZidAsset("45c3bce0b8b309f85235.svg"),"Z20":cloudiesZidAsset("80225f9fe77b8eab9111.svg"),"Z21":cloudiesZidAsset("4fdc86f9eefb70987528.svg"),"Z22":cloudiesZidAsset("1185b7ad8349eeecb120.svg"),"Z23":cloudiesZidAsset("68f717a0698907ec948b.svg"),"Z24":cloudiesZidAsset("c12734eacf736ba945f3.svg"),"Z25":cloudiesZidAsset("45895a1db30f3eca3440.svg"),"Z26":cloudiesZidAsset("49f17fd0ec7d47f459ce.svg"),"Z27":cloudiesZidAsset("a2c3f4843f41147dc049.svg"),"Z28":cloudiesZidAsset("0cc59e12d40b76e38929.svg"),"Z29":cloudiesZidAsset("c5d1d45e57b2cd1097f0.svg"),"Z30":cloudiesZidAsset("eed665d01a8ddcbdee7f.svg")});
/* CLOUDIES V56 — merge late native option groups; retain V55. */
/* CLOUDIES V54 — V53 preserved; return + package pyramid details */
/* CLOUDIES V53 — native trays, repetition fees and pyramids; V52 baseline. */
/* CLOUDIES FULL V50 | One original multiselect controller; no V48/V49/Safe V40 overlay. */
if (!window.__CLOUDIES_FULL_V50__) {
window.__CLOUDIES_FULL_V50__ = true;
/* CLOUDIES V32 | Native Zid paid additions & categories / replacement for V31 */
/* =========================================================
   CLOUDIES COMPLETE JS — V40 PYRAMID PAID OPTION + VALIDATION FIX
   Storefront only. This code does not run in dashboard.zid.sa.
   ========================================================= */


(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — COMPLETE CUSTOM JAVASCRIPT (FIXED)
     - الموقع / الهيدر / الهيرو / السلايدر
     - Multi Select قابل لتكرار نفس الصنف
     - دمج حقول الحلى/المالح/الهدايا المتكررة في واجهة واحدة بكل الباقات
     - يدعم القديم: [عدد=8]
     - يدعم الدمج: [مجموعة=حلى] [عدد=8]
     - يمنع ظهور on
     ========================================================= */


  const ITEMS = [
    ["الرئيسية", "/"],
    ["جميع المنتجات", "/products/"],
    ["الإضافات", "/categories/1749089/additions"],
    ["بكجات المناسبات", "/categories/621905/بكجات-مناسبات"],
    ["باقات المواليد", "/categories/1370505/باقات-المواليد"],
    ["كيك المناسبات", "/categories/1121376/كيك-المناسبات"],
    ["صواني البيع", "/categories/1104264/صواني-البيع"],
    ["المدونة", "/blogs"]
  ];


  const WHATSAPP_URL = "https://wa.me/966503584488";
  const HERO_URL = "";


  const NATIONAL_DAY_SECTION =
    '[section-id="059e46ca-d5c6-45d2-9116-7a760ebc339c"]';


  const CATEGORIES_SECTION =
    '[section-id="60e5bb84-cbc3-41e9-aad9-0730863212fe"]';


  const HERO_SECTION =
    '[section-id="e004be24-15c8-4554-82ef-d2aa2c5c20b8"]';


  const MULTI_FIELD_SELECTOR =
    ".custom-field, fieldset[data-option-id], fieldset[option-id]";


    /* CLOUDIES PYRAMIDS V1 — only premium+ bundles; screenshots used temporarily */
  const CLOUDIES_PYRAMIDS = [{"code":"CL-PYR-DATES","text":"هرم تمرية فاخر","image":cloudiesZidAsset("efa583effeed9cde7189.svg")},{"code":"CL-PYR-SAVORY","text":"هرم موالح أعواد فاخر","image":cloudiesZidAsset("86b4e8d45faca5c279f8.svg")},{"code":"CL-PYR-MIXED","text":"هرم حلى مشكل فاخر","image":cloudiesZidAsset("c238bb887a09841cc5cb.svg")},{"code":"CL-PYR-MADELEINE","text":"هرم كيك المادلين فاخر","image":cloudiesZidAsset("b535567628f4369bf30d.svg")},{"code":"CL-PYR-FLOWERS","text":"هرم شوكلت الورد فاخر","image":cloudiesZidAsset("34748e58a41a1511ef08.svg")},{"code":"CL-PYR-PRINTED","text":"هرم ماكرون طباعة بالأسماء","image":cloudiesZidAsset("65b5f0fc36be18bd7a22.svg")},{"code":"CL-PYR-POMEGRANATE","text":"هرم شوكلت الرمان فاخر","image":cloudiesZidAsset("c26f442a092cbba97dce.svg")},{"code":"CL-PYR-STICKS","text":"هرم أعواد شوكلت فاخر","image":cloudiesZidAsset("40d0919a6971829b7f5b.svg")},{"code":"CL-PYR-FRENCH","text":"هرم ماكرون فرنسي فاخر","image":cloudiesZidAsset("7c541d29186a9cff9d44.svg")}];
  window.__CLOUDIES_PYRAMID_FALLBACKS__ = CLOUDIES_PYRAMIDS.map(x=>x.image);
  window.__CLOUDIES_PYR_CATALOG_V31__ = CLOUDIES_PYRAMIDS.map(x => ({...x}));

  function includedPyramidGroup(first, configs, max) {
    const policy = window.__cloudiesPackageOrderPolicy;
    if (max < 2 || !policy.isPackage() || policy.isException()) return null;

    const group = canonicalGroupKey(first.groupName || '');
    const labels = configs.map(config => policy.normalize(config.cleanTitle)).join(' ');
    const sweet = group === 'حلى' || (!first.groupName && /حل[ىي]|حال[ىي]/.test(labels));
    const savory = group === 'مالح' || (!first.groupName && /مالح|موالح/.test(labels));
    if (!sweet && !savory) return null;

    const title = policy.normalize(document.querySelector('main h1,h1')?.textContent);
    const hasCatalogue = /مميز|ذهبي|بلاتين|ماسي/.test(title);
    const hasNative = configs.some(config => config.checkboxes.some(input =>
      /هرم|اهرام/.test(policy.normalize(getRealOptionText(input)))
    ));
    return { savory, hasCatalogue, hasNative };
  }

  const DEFAULT_SUMMARY_LIMIT = 250;


  let fieldUID = 0;
  // V56: retain ownership by element identity; Zid may overwrite the class attribute.
  const cloudiesSourceOwners = new WeakMap();
  const cloudiesNativeRequired = new WeakMap();
  function hideOwnedMultiSources(menu) {
    (menu.cloudiesNativeSources || []).forEach(field => {
      if (!field.isConnected || !menu.isConnected || menu.dataset.cloudiesMenuReady !== '1') return;
      cloudiesSourceOwners.set(field,menu);
      if (!field.classList.contains('cloudies-ms-source')) field.classList.add('cloudies-ms-source');
    });
  }




  /* =========================================================
     HELPERS
     ========================================================= */


  function normalizePath(path) {
    try {
      return (
        decodeURIComponent(path)
          .replace(/\/+$/, "") || "/"
      );
    } catch {
      return (
        String(path || "")
          .replace(/\/+$/, "") || "/"
      );
    }
  }




  function normalizeDigits(value) {
    return String(value || "")
      .replace(
        /[٠-٩]/g,
        digit =>
          String(
            "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
          )
      )
      .replace(
        /[۰-۹]/g,
        digit =>
          String(
            "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
          )
      );
  }




  function normalizeKey(value) {
    let text =
      String(value || "");


    /*
      تنظيف Unicode قبل استخدام النص كمفتاح.
      هذا يمنع المسافات والحروف المخفية من تقسيم نفس المجموعة
      إلى أكثر من واجهة.
    */
    try {
      text =
        text.normalize("NFKC");
    } catch {}


    return text
      .replace(
        /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g,
        ""
      )
      .replace(
        /\u0640/g,
        ""
      )
      .replace(
        /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,
        ""
      )
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }


  function isZaffaName(value) {
    return /(?:ال)?(?:حلى|حلي|حالي|حالى|حلا)\s*(?:ال)?زف[هة]/.test(value);
  }

  const packageZaffaLimit = () => window.__cloudiesPackageOrderPolicy.zaffaLimit();
  const packageZaffaCount = (root = document) => [...root.querySelectorAll('.cloudies-ms')]
    .reduce((count, menu) => count + (menu.cloudiesGetZaffaQuantity?.() || 0), 0);

  function bundlePrintingName(label) {
    const name = normalizeKey(label).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    return isZaffaName(name) ||
      /^شوك(?:و)?لاته\s+(?:ريش|صدف)\s*\(\s*(?:بني|ابيض)\s*\)$/.test(name) ||
      /^شوك(?:و)?لاته\s+(?:مكشوف\s+طباعه\s+اسماء\s*\(\s*دائري\s*\)|مغلف\s+طباعه\s+اسماء\s*\(\s*(?:مربع|دائري)\s*\))$/.test(name);
  }

  function canonicalGroupKey(value) {
    const key =
      normalizeKey(
        value
      );


    if (!key) {
      return "";
    }


    /*
      أي اختلاف كتابي شائع يظل نفس المجموعة.
      الأرقام والمسافات والشرطات لا تنشئ مجموعة جديدة.
    */
    const compact =
      key
        .replace(
          /[\s_\-–—]+/g,
          ""
        )
        .replace(
          /[0-9٠-٩۰-۹]+/g,
          ""
        );


    if (
      /(?:الحلى|الحلي|الحالي|الحالى|حلى|حلي|حالي|حالى)/i.test(
        compact
      )
    ) {
      /*
        Internal canonical key only.
        Display text is normalized globally to «الحالى» below.
      */
      return "حلى";
    }


    if (
      /مالح|موالح/i.test(
        compact
      )
    ) {
      return "مالح";
    }


    if (
      /هدايا|هدية|هديه/i.test(
        compact
      )
    ) {
      return "هدايا";
    }


    return key;
  }




  function dispatchZidChange(input) {
    if (!input) return;


    /*
      Zid/product option state may listen to either input or change.
      Fire both so the real native option state is always synced before
      Add to Cart / checkout validation.
    */
    input.dispatchEvent(
      new Event(
        "input",
        {
          bubbles: true
        }
      )
    );


    input.dispatchEvent(
      new Event(
        "change",
        {
          bubbles: true
        }
      )
    );
  }




  /* =========================================================
     NAVIGATION
     ========================================================= */


  function createMenu(
    id,
    mobile = false
  ) {
    const wrapper =
      document.createElement(
        mobile
          ? "div"
          : "ul"
      );


    wrapper.id =
      id;


    wrapper.className =
      mobile
        ? "flex w-full flex-col"
        : "hidden lg:flex items-center";


    const current =
      normalizePath(
        location.pathname
      );


    ITEMS.forEach(
      ([label, href]) => {
        const link =
          document.createElement(
            "a"
          );


        link.href =
          href;


        link.textContent =
          label;


        link.className =
          mobile
            ? "cloudies-mobile-nav-link"
            : "cloudies-nav-link";


        if (
          current ===
          normalizePath(href)
        ) {
          link.classList.add(
            "is-active"
          );
        }


        if (mobile) {
          wrapper.appendChild(
            link
          );
        } else {
          const li =
            document.createElement(
              "li"
            );


          li.appendChild(
            link
          );


          wrapper.appendChild(
            li
          );
        }
      }
    );


    return wrapper;
  }




  function buildNav() {
    const nav =
      document.querySelector(
        "header nav.theme-container"
      );


    if (nav) {
      const wanted =
        ITEMS
          .map(
            item =>
              item[0]
          )
          .join("|");


      const existing =
        nav.querySelector(
          "#cloudies-menu-final"
        );


      if (existing) {
        const current =
          [
            ...existing
              .querySelectorAll("a")
          ]
            .map(
              item =>
                item.textContent.trim()
            )
            .join("|");


        if (
          current !==
          wanted
        ) {
          existing.replaceWith(
            createMenu(
              "cloudies-menu-final"
            )
          );
        }
      } else {
        const original =
          nav.querySelector(
            "ul.hidden.items-center.gap-6"
          );


        if (original) {
          original.replaceWith(
            createMenu(
              "cloudies-menu-final"
            )
          );
        }
      }
    }




    const drawer =
      document.querySelector(
        "#mobile-drawer"
      );


    if (
      drawer &&
      !drawer.querySelector(
        "#cloudies-mobile-final"
      )
    ) {
      const home =
        drawer.querySelector(
          'a[href="/"]'
        );


      if (
        home?.parentElement
      ) {
        home.parentElement.replaceWith(
          createMenu(
            "cloudies-mobile-final",
            true
          )
        );
      }
    }
  }




  /* =========================================================
     HOME FIXES
     ========================================================= */


  function removeNationalDaySection() {
    document
      .querySelector(
        NATIONAL_DAY_SECTION
      )
      ?.remove();
  }




  function updateAdditionsCategory() {
    const section =
      document.querySelector(
        CATEGORIES_SECTION
      );


    if (!section) return;


    section
      .querySelectorAll(
        ".embla__slide > a"
      )
      .forEach(
        card => {
          const title =
            card.querySelector(
              "h3"
            );


          const href =
            card.getAttribute(
              "href"
            ) || "";


          const text =
            title
              ?.textContent
              ?.trim() || "";


          if (
            href.includes(
              "1554189"
            ) ||
            text.includes(
              "اليوم الوطني"
            )
          ) {
            card.href =
              "/categories/1749089/additions";


            if (title) {
              title.textContent =
                "الإضافات";
            }


            const image =
              card.querySelector(
                "img"
              );


            if (image) {
              image.alt =
                "الإضافات";
            }
          }
        }
      );
  }




  /* =========================================================
     HERO
     ========================================================= */


  function improveZidImageUrl(
    url,
    width,
    quality
  ) {
    if (!url) return url;


    let result =
      url;


    if (
      /w=\d+/i.test(
        result
      )
    ) {
      result =
        result.replace(
          /w=\d+/i,
          `w=${width}`
        );
    }


    if (
      /q=\d+/i.test(
        result
      )
    ) {
      result =
        result.replace(
          /q=\d+/i,
          `q=${quality}`
        );
    }


    return result;
  }




  function initHero() {
    const hero =
      document.querySelector(
        HERO_SECTION
      );


    if (!hero) return;


    const image =
      hero.querySelector(
        "picture img"
      );


    const source =
      hero.querySelector(
        'source[media="(min-width: 768px)"]'
      );


    const link =
      image?.closest(
        "a"
      );


    if (
      link &&
      HERO_URL
    ) {
      link.href =
        HERO_URL;
    }




    if (source) {
      const oldSrc =
        source.getAttribute(
          "srcset"
        );


      if (oldSrc) {
        const nextSrc =
          improveZidImageUrl(
            oldSrc,
            2400,
            95
          );


        if (
          nextSrc !==
          oldSrc
        ) {
          source.setAttribute(
            "srcset",
            nextSrc
          );
        }
      }
    }




    if (image) {
      const oldSrc =
        image.getAttribute(
          "src"
        );


      if (oldSrc) {
        const nextSrc =
          improveZidImageUrl(
            oldSrc,
            1400,
            92
          );


        if (
          nextSrc !==
          oldSrc
        ) {
          image.setAttribute(
            "src",
            nextSrc
          );
        }
      }
    }
  }




  /* =========================================================
     LINKS
     ========================================================= */


  function fixLinks() {
    const faq =
      document.querySelector(
        ".aigc-faq__cta-btn"
      );


    if (faq) {
      faq.href =
        WHATSAPP_URL;


      faq.target =
        "_blank";


      faq.rel =
        "noopener";
    }




    const products =
      document.querySelector(
        ".aigc-latest-products__btn"
      );


    if (products) {
      products.href =
        "/products/";
    }
  }




  /* =========================================================
     HEADER ACCOUNT
     ========================================================= */


  function fixHeaderAccountButtons() {
    const login =
      document.querySelector(
        "#header-login-btn"
      );


    const profile =
      document.querySelector(
        "#header-profile-btn"
      );


    if (
      !login ||
      !profile
    ) {
      return;
    }




    const profileHidden =
      profile
        .classList
        .contains(
          "hidden"
        );


    const loginDisplay =
      profileHidden
        ? "inline-flex"
        : "none";


    const profileDisplay =
      profileHidden
        ? "none"
        : "inline-flex";




    if (
      login.style.display !==
      loginDisplay
    ) {
      login.style.display =
        loginDisplay;
    }




    if (
      profile.style.display !==
      profileDisplay
    ) {
      profile.style.display =
        profileDisplay;
    }
  }




  /* =========================================================
     PRODUCT SLIDER
     ========================================================= */


  function initProductSlider() {
    document
      .querySelectorAll(
        ".aigc-latest-products"
      )
      .forEach(
        root => {
          if (
            root.dataset
              .cloudiesSlider ===
            "ready"
          ) {
            return;
          }




          const viewport =
            root.querySelector(
              ".aigc-latest-products__viewport"
            );


          const next =
            root.querySelector(
              "[data-slider-next]"
            );


          const prev =
            root.querySelector(
              "[data-slider-prev]"
            );


          if (!viewport) return;




          root.dataset
            .cloudiesSlider =
            "ready";




          let startX =
            0;


          let startY =
            0;


          let dragging =
            false;


          let swiped =
            false;




          viewport.addEventListener(
            "pointerdown",
            event => {
              if (
                event.pointerType ===
                "mouse"
              ) {
                return;
              }


              startX =
                event.clientX;


              startY =
                event.clientY;


              dragging =
                true;


              swiped =
                false;
            },
            {
              passive: true
            }
          );




          viewport.addEventListener(
            "pointerup",
            event => {
              if (!dragging) return;


              dragging =
                false;


              const diffX =
                event.clientX -
                startX;


              const diffY =
                event.clientY -
                startY;


              if (
                Math.abs(diffY) >
                  Math.abs(diffX) ||
                Math.abs(diffX) <
                  42
              ) {
                return;
              }


              swiped =
                true;


              if (
                diffX < 0
              ) {
                if (
                  next &&
                  !next.disabled
                ) {
                  next.click();
                }
              } else {
                if (
                  prev &&
                  !prev.disabled
                ) {
                  prev.click();
                }
              }
            },
            {
              passive: true
            }
          );




          viewport.addEventListener(
            "pointercancel",
            () => {
              dragging =
                false;
            }
          );




          viewport.addEventListener(
            "click",
            event => {
              if (!swiped) return;


              event.preventDefault();


              event.stopPropagation();


              swiped =
                false;
            },
            true
          );
        }
      );
  }




  /* =========================================================
     MULTI SELECT CSS
     ========================================================= */


  function injectMultiSelectStyles() {
    if (
      document.getElementById(
        "cloudies-repeat-ms-css"
      )
    ) {
      return;
    }




    const style =
      document.createElement(
        "style"
      );


    style.id =
      "cloudies-repeat-ms-css";




    style.textContent = `


            /* CLOUDIES PYRAMIDS V1 — 2 tray-equivalent units per pyramid, premium+ only */
.cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid {
  border: 1px solid rgba(136,153,143,.36); border-radius: 10px;
  background: #F7FAF7; padding: 8px;
}
.cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid .cloudies-ms__option-main {
  display: flex; align-items: center; gap: 8px; min-width: 0;
}
.cloudies-ms[data-pyramids-enabled="true"] .cloudies-pyramid-thumb {
  width: 56px; height: 56px; border-radius: 8px; flex: 0 0 56px;
  object-fit: cover; object-position: center;
  border: 1px solid #D9E4DB;
}
.cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid .cloudies-ms__option-text {
  color: #24443D; font-size: 12px; font-weight: 800;
  white-space: normal; line-height: 1.7;
}
.cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid.is-selected {
  background: #EDF5EF; border-color: #577768;
}
@media (max-width: 440px) {
  .cloudies-ms[data-pyramids-enabled="true"] .cloudies-pyramid-thumb {
    width: 42px; height: 42px; flex-basis: 42px;
  }
  .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid .cloudies-ms__option-text {
    font-size: 11px;
  }
}

      .cloudies-ms-source,
      .cloudies-ms-summary-source {
        display: none !important;
      }

/* CLOUDIES V56 — prevent a second, raw Zid list after the grouped menu is mounted. */
html body #product-form .cloudies-ms-source:not(.cloudies-ms),
html body form .cloudies-ms-source:not(.cloudies-ms) {
  display: none !important;
}
html body #product-form .custom-field-wrapper:has(> .cloudies-ms-source:only-child) {
  display: none !important;
}





      .cloudies-ms {
        position: relative;
        width: 100%;
        margin: 16px 0 20px;
        font-family:
          "IBM Plex Sans Arabic",
          sans-serif;
      }




      .cloudies-ms__title {
        margin-bottom: 5px;
        color: #1D2927;
        font-size: 14px;
        font-weight: 600;
      }




      .cloudies-ms__info {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 9px;
        color: #727B78;
        font-size: 12px;
      }




      .cloudies-ms__required {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        min-height: 27px;
        padding: 3px 10px;
        border-radius: 999px;
        background: #F7F2E9;
        color: #163F3F;
        font-size: 11px;
        font-weight: 700;
      }




      .cloudies-ms__trigger {
        display: grid;
        grid-template-columns:
          minmax(0,1fr)
          auto
          18px;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 54px;
        padding: 12px 14px;
        border:
          1px solid
          rgba(22,63,63,.18);
        border-radius: 7px;
        background: #FFFFFF;
        color: #1D2927;
        font: inherit;
        font-size: 14px;
        text-align: right;
        cursor: pointer;
        transition:
          border-color .2s ease,
          box-shadow .2s ease;
      }




      .cloudies-ms__trigger:hover {
        border-color:
          #163F3F;
      }




      .cloudies-ms.is-open
      .cloudies-ms__trigger {
        border-color:
          #163F3F;


        box-shadow:
          0 0 0 3px
          rgba(22,63,63,.07);
      }




      .cloudies-ms__value {
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }




      .cloudies-ms__count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 52px;
        height: 28px;
        padding: 0 9px;
        border-radius: 999px;
        background: #F7F2E9;
        color: #163F3F;
        font-size: 12px;
        font-weight: 700;
      }




      .cloudies-ms__arrow {
        transition:
          transform .25s ease;
      }




      .cloudies-ms.is-open
      .cloudies-ms__arrow {
        transform:
          rotate(180deg);
      }




      .cloudies-ms__options {
        position: absolute;
        top:
          calc(100% - 33px);
        right: 0;
        left: 0;
        z-index: 999999;
        display: none;
        width: 100%;
        max-height: 360px;
        overflow-y: auto;
        padding: 7px;
        border:
          1px solid
          rgba(22,63,63,.14);
        border-radius: 8px;
        background: #FFFFFF;
        box-shadow:
          0 18px 50px
          rgba(13,45,46,.15);
      }




      .cloudies-ms.is-open
      .cloudies-ms__options {
        display: block;
      }




      .cloudies-ms__option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        width: 100%;
        min-height: 52px;
        padding: 7px 8px;
        border-radius: 6px;
        background: transparent;
        transition:
          background .15s ease;
      }




      #product-form .cloudies-ms__option--printing { flex-wrap: wrap; }
      #product-form .cloudies-ms__printing-name {
        display: grid; grid-column: 1 / -1; flex: 0 0 100%; box-sizing: border-box; gap: 5px;
        font-size: 13px; font-weight: 700;
      }
      #product-form .cloudies-ms__printing-name[hidden] { display: none !important; }
      #product-form .cloudies-ms__printing-name input {
        box-sizing: border-box; width: 100%; min-width: 0; padding: 8px 10px;
        border: 1px solid #cfdfd4; border-radius: 8px; background: #fff; font: inherit;
      }

      .cloudies-ms__option:hover,
      .cloudies-ms__option.is-selected {
        background:
          #F7F2E9;
      }




      .cloudies-ms__option-main {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
        min-width: 0;
        padding: 6px 2px;
        border: 0;
        background: transparent;
        color: #1D2927;
        font: inherit;
        font-size: 13px;
        text-align: right;
        cursor: pointer;
      }




      .cloudies-ms__option-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: normal;
      }




      .cloudies-ms__check {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 19px;
        height: 19px;
        border:
          1.5px solid
          rgba(22,63,63,.35);
        border-radius: 4px;
        background: #FFFFFF;
        color: #FFFFFF;
        font-size: 12px;
      }




      .cloudies-ms__option.is-selected
      .cloudies-ms__check {
        border-color:
          #163F3F;
        background:
          #163F3F;
      }




      .cloudies-ms__option.is-selected
      .cloudies-ms__check::after {
        content: "✓";
      }




      .cloudies-ms__qty {
        display: grid;
        grid-template-columns:
          30px
          34px
          30px;
        align-items: center;
        flex-shrink: 0;
        border:
          1px solid
          rgba(22,63,63,.15);
        border-radius: 7px;
        overflow: hidden;
        background: #FFFFFF;
      }




      .cloudies-ms__qty-btn {
        width: 30px;
        height: 32px;
        padding: 0;
        border: 0;
        background: #FFFFFF;
        color: #163F3F;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
      }




      .cloudies-ms__qty-btn:hover:not(:disabled) {
        background:
          #F7F2E9;
      }




      .cloudies-ms__qty-btn:disabled {
        opacity: .3;
        cursor: not-allowed;
      }




      .cloudies-ms__qty-value {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 32px;
        border-right:
          1px solid
          rgba(22,63,63,.10);
        border-left:
          1px solid
          rgba(22,63,63,.10);
        color: #1D2927;
        font-size: 12px;
        font-weight: 700;
      }




      .cloudies-ms__selected {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 9px;
      }




      .cloudies-ms__selected:empty {
        display: none;
      }




      .cloudies-ms-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 100%;
        min-height: 30px;
        padding: 4px 9px;
        border:
          1px solid
          rgba(22,63,63,.12);
        border-radius: 999px;
        background:
          rgba(22,63,63,.055);
        color: #163F3F;
        font-size: 11px;
      }




      .cloudies-ms-chip__text {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }




      .cloudies-ms-chip__qty {
        font-weight: 700;
      }




      .cloudies-ms-chip__remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        min-width: 20px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background:
          rgba(22,63,63,.11);
        color: #163F3F;
        font-size: 15px;
        cursor: pointer;
      }




      .cloudies-ms__message {
        margin-top: 7px;
        color: #727B78;
        font-size: 11px;
        line-height: 1.6;
      }




      .cloudies-ms.is-valid
      .cloudies-ms__message {
        color: #38775C;
        font-weight: 600;
      }




      .cloudies-ms.is-invalid
      .cloudies-ms__trigger {
        border-color:
          #B42318;


        box-shadow:
          0 0 0 3px
          rgba(180,35,24,.07);
      }




      .cloudies-ms.is-invalid
      .cloudies-ms__message {
        color: #B42318;
        font-weight: 600;
      }




      .cloudies-ms__options::-webkit-scrollbar {
        width: 6px;
      }




      .cloudies-ms__options::-webkit-scrollbar-thumb {
        background:
          rgba(22,63,63,.24);
        border-radius: 10px;
      }




      @media (max-width: 767px) {


        .cloudies-ms__info {
          font-size: 11px;
        }




        .cloudies-ms__trigger {
          min-height: 52px;
          padding: 11px 12px;
          font-size: 13px;
        }




        .cloudies-ms__options {
          max-height: 310px;
        }




        .cloudies-ms__option {
          min-height: 54px;
        }




        .cloudies-ms__qty {
          grid-template-columns:
            28px
            30px
            28px;
        }




        .cloudies-ms__qty-btn {
          width: 28px;
          height: 31px;
        }




        .cloudies-ms__qty-value {
          height: 31px;
        }


      }


    `;




    document.head.appendChild(
      style
    );
  }




  /* =========================================================
     ZID FIELD HELPERS
     ========================================================= */


  function findFieldTitle(field) {
    return field.querySelector('.custom-field__label,.custom-field__title,legend,:scope > .field-title') ||
      [...field.querySelectorAll(':scope > label')].find(label => !label.querySelector('input[type="checkbox"],input[type="radio"]') && !label.classList.contains('custom-field__option') && !label.htmlFor) || null;
  }

  function getFieldUID(field) {
    if (
      field.dataset
        .cloudiesUid
    ) {
      return field.dataset
        .cloudiesUid;
    }




    const uid =
      field.getAttribute(
        "option-id"
      ) ||
      field.getAttribute(
        "data-option-id"
      ) ||
      `${field.id || "field"}-${++fieldUID}`;




    field.dataset
      .cloudiesUid =
      uid;




    return uid;
  }




  function getRealOptionText(checkbox) {
    const row = checkbox.closest('.custom-field__option,.checkbox-option,.custom-field__item,label,li') || checkbox.parentElement;
    const explicit = checkbox.labels && [...checkbox.labels].find(label => label !== findFieldTitle(checkbox.closest('.custom-field') || row));
    const label = row?.querySelector('.custom-field__option-label,.option-label,.label-text') || explicit || row;
    const clone = label?.cloneNode(true);
    clone?.querySelectorAll('input,button,svg,select,textarea').forEach(el => el.remove());
    const text = (clone?.textContent?.trim() || checkbox.getAttribute('aria-label') || '').replace(/\s+/g,' ').trim();
    return normalizeKey(text) === 'on' ? '' : text;
  }
  function collectRealCheckboxes(field) {
    return [...field.querySelectorAll('input[type="checkbox"]')].filter(input =>
      !input.disabled && !input.closest('.cloudies-ms,.cl49-group,.clv40-panel') &&
      input.closest(MULTI_FIELD_SELECTOR) === field && !!getRealOptionText(input));
  }

  /* =========================================================
     READ SHORTCODE
     ========================================================= */


  function readFieldConfig(
    field
  ) {
    const title =
      findFieldTitle(
        field
      );


    if (!title) return null;




    const original =
      title
        .textContent
        .replace(/\s+/g, " ")
        .trim();




    const normalized =
      normalizeDigits(
        original
      );




    let countMatch =
      normalized.match(
        /\[\s*عدد\s*[:=]\s*(\d+)\s*\]/i
      );




    if (!countMatch) {
      countMatch =
        normalized.match(
          /(?:^|\s)عدد\s*[:=\-]?\s*(\d+)(?:\s|$)/i
        );
    }




    const fieldTitleKey = normalizeKey(original).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
    if (!countMatch && !/(مدفوع|اضافي|استرجاع|ارجاع|تامين|توصيل|رسوم|شكل|اشكال)/.test(fieldTitleKey)) {
      const hint = normalizeDigits(field.querySelector('.custom-field__hint,.custom-field__description')?.textContent || '');
      countMatch = normalized.match(/(?:مطلوب\s*(?:اختيار)?|اختر|اختيار|حدد)\s*(\d+)\s*(?:من|اصناف|أصناف|صواني|صينية|اختيارات|$)/) ||
        hint.match(/(?:مطلوب\s*(?:اختيار)?|اختر|حدد)\s*(\d+)\s*(?:من|اصناف|أصناف|صواني|صينية|اختيارات|$)/);
    }
    // V40: fallback for existing package checkbox fields without [عدد=N].
    // Original explicit [عدد=N] always takes priority.
    let inferredGroup = null;
    if (!countMatch) {
      const name = normalizeKey(document.querySelector('main h1,h1')?.textContent || '').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
      const titleKey = normalizeKey(original).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
      const rules = [
        [/اقتصادي(?:ه|ة)?\s*(?:1|الاول)|بكج\s*20\s*شخص/, [2,1,0]],
        [/اقتصادي(?:ه|ة)?\s*(?:2|الثاني|التاني)/, [3,2,0]],
        [/عائلي/, [2,2,0]],
        [/فضي/, [3,3,1]],
        [/برونزي/, [7,5,0]],
        [/مميز/, [5,4,1]],
        [/ذهبي(?:ه)?\s*بلس/, [7,7,2]],
        [/ذهبي/, [5,5,2]],
        [/بلاتيني(?:ه)?\s*بلس/, [15,15,3]],
        [/بلاتيني/, [10,10,3]],
        [/ماسي(?:ه)?\s*بلس/, [25,25,5]],
        [/ماسي/, [20,20,4]]
      ];
      const spec = rules.find(([rx]) => rx.test(name))?.[1];
      const idx = /(?:حلى|حلي|حالي|حالى)/.test(titleKey) ? 0
        : /(?:مالح|موالح)/.test(titleKey) ? 1
        : /(?:هدية|هديه|هدايا)/.test(titleKey) ? 2 : -1;
      if (spec && idx >= 0 && spec[idx] > 0 &&
          !/(?:مدفوع|دبل|اضافي|اضافية|إضافي|إضافية|زفه|زفة|شكل|اشكال|أشكال|فازة|فازات|تأمين|تامين|استرجاع|ارجاع|إرجاع|توصيل|رسوم)/.test(titleKey)) {
        inferredGroup = ['حلى','مالح','هدايا'][idx];
        countMatch = [null,String(spec[idx])];
      }
    }
    if (!countMatch) return null;




    const max =
      parseInt(
        countMatch[1],
        10
      );




    if (
      !Number.isFinite(max) ||
      max < 1
    ) {
      return null;
    }




    const groupMatch =
      normalized.match(
        /\[\s*مجموعة\s*=\s*([^\]]+?)\s*\]/i
      );




    const groupName =
      groupMatch
        ? groupMatch[1].trim()
        : inferredGroup;




    const cleanTitle =
      original
        .replace(
          /\[\s*مجموعة\s*=\s*[^\]]+?\s*\]/gi,
          ""
        )
        .replace(
          /\[\s*عدد\s*[:=]\s*[0-9٠-٩۰-۹]+\s*\]/gi,
          ""
        )
        .replace(/\s+/g, " ")
        .trim();




    const checkboxes =
      collectRealCheckboxes(
        field
      );




    if (!checkboxes.length) {
      return null;
    }




    const uid =
      getFieldUID(
        field
      );




    const normalizedGroup =
      groupName
        ? canonicalGroupKey(
            groupName
          )
        : null;




    return {
      key:
        normalizedGroup
          ? `group:${normalizedGroup}`
          : `single:${uid}`,


      uid,


      field,


      title,


      groupName,


      max,


      cleanTitle,


      checkboxes
    };
  }




  /* =========================================================
     SUMMARY / NOTES FIELD
     ========================================================= */


  function findSummaryField() {
    const form =
      document.querySelector(
        "#product-form"
      );
  
    const roots =
      form
        ? [form, document]
        : [document];
  
    const controls = [];
    const seen =
      new Set();
  
  
    roots.forEach(
      root => {
        [
          ...root.querySelectorAll(
            [
              "textarea",
              'input[type="text"]',
              'input[type="search"]',
              "input:not([type])"
            ].join(",")
          )
        ]
          .forEach(
            input => {
              if (
                seen.has(
                  input
                )
              ) {
                return;
              }
  
              seen.add(
                input
              );
  
              controls.push(
                input
              );
            }
          );
      }
    );
  
  
    let notesFallback =
      null;
  
  
    function cleanText(
      value
    ) {
      return normalizeDigits(
        String(
          value || ""
        )
      )
        .replace(
          /\s+/g,
          " "
        )
        .trim();
    }
  
  
    function getLabelText(
      input
    ) {
      const parts =
        [];
  
  
      try {
        if (
          input.labels &&
          input.labels.length
        ) {
          [
            ...input.labels
          ]
            .forEach(
              label => {
                if (
                  label
                    ?.textContent
                ) {
                  parts.push(
                    label.textContent
                  );
                }
              }
            );
        }
      }
      catch {}
  
  
      if (
        input.id
      ) {
        try {
          const explicit =
            document.querySelector(
              `label[for="${CSS.escape(
                input.id
              )}"]`
            );
  
  
          if (
            explicit
              ?.textContent
          ) {
            parts.push(
              explicit.textContent
            );
          }
        }
        catch {}
      }
  
  
      const labelledBy =
        input.getAttribute(
          "aria-labelledby"
        );
  
  
      if (
        labelledBy
      ) {
        labelledBy
          .split(
            /\s+/
          )
          .filter(
            Boolean
          )
          .forEach(
            id => {
              const element =
                document.getElementById(
                  id
                );
  
  
              if (
                element
                  ?.textContent
              ) {
                parts.push(
                  element.textContent
                );
              }
            }
          );
      }
  
  
      return cleanText(
        parts.join(
          " "
        )
      );
    }
  
  
    function safeContainerText(
      element
    ) {
      if (!element) {
        return "";
      }
  
  
      const text =
        cleanText(
          element.textContent ||
          ""
        );
  
  
      /*
        لا نقرأ Container ضخم يحتوي صفحة المنتج كلها.
      */
      return text.length <=
        700
          ? text
          : "";
    }
  
  
    function getFieldContainer(
      input
    ) {
      return (
        input.closest(
          ".custom-field"
        ) ||
        input.closest(
          "[data-custom-field]"
        ) ||
        input.closest(
          "fieldset"
        ) ||
        input.closest(
          ".form-group"
        ) ||
        input.closest(
          "[class*='custom-field']"
        ) ||
        input.closest(
          "[class*='form-field']"
        ) ||
        input.parentElement
      );
    }
  
  
    for (
      const input
      of controls
    ) {
      /*
        نتجاهل أي Inputs صنعتها واجهة Cloudies نفسها.
      */
      if (
        input.closest(
          ".cloudies-ms"
        )
      ) {
        continue;
      }
  
  
      const field =
        getFieldContainer(
          input
        );
  
  
      const parts = [
        getLabelText(
          input
        ),
        input.getAttribute(
          "name"
        ),
        input.getAttribute(
          "id"
        ),
        input.getAttribute(
          "title"
        ),
        input.getAttribute(
          "placeholder"
        ),
        input.getAttribute(
          "aria-label"
        ),
        safeContainerText(
          field
        ),
        safeContainerText(
          input.parentElement
        ),
        safeContainerText(
          input
            .parentElement
            ?.parentElement
        )
      ];
  
  
      const allText =
        cleanText(
          parts
            .filter(
              Boolean
            )
            .join(
              " "
            )
        );
  
  
      /*
        لا نعتبر حقول الصواني Storage للتكرار.
      */
      const isTrayField =
        /(الصواني?|صينية)/i
          .test(
            allText
          );
  
  
      /*
        الأولوية الأولى:
        تفاصيل اختيارات الباقة.
      */
      const isSummary =
        /تفاصيل\s*(?:اختيارات?|اختيار)\s*(?:الباقة|الباقه)/i
          .test(
            allText
          ) ||
        /\[\s*ملخص(?:\s*=\s*الكل)?\s*\]/i
          .test(
            allText
          ) ||
        /\bpackage[_\s-]*(?:selection|selections)[_\s-]*(?:detail|details)\b/i
          .test(
            allText
          );
  
  
      if (
        isSummary &&
        !isTrayField
      ) {
        if (
          field instanceof
          Element
        ) {
          field.classList.add(
            "cloudies-ms-summary-source"
          );
        }
  
  
        input.required =
          false;
  
  
        input.removeAttribute(
          "required"
        );
  
  
        return {
          field:
            field ||
            input,
  
          input,
  
          type:
            "summary"
        };
      }
  
  
      /*
        Fallback:
        أي حقل ملاحظة حقيقي في Zid.
        ندعم العربي والإنجليزي واسم الحقل والـplaceholder.
      */
      const isNotes =
        /(?:ملاحظة|ملاحظه|ملاحظات|ملاحظ)/i
          .test(
            allText
          ) ||
        /\b(?:note|notes|order[_\s-]*note|customer[_\s-]*note|customer[_\s-]*notes)\b/i
          .test(
            allText
          );
  
  
      if (
        isNotes &&
        !isTrayField &&
        !notesFallback
      ) {
        notesFallback = {
          field:
            field ||
            input,
  
          input,
  
          type:
            "notes"
        };
      }
    }
  
  
    return notesFallback;
  }


  function setNativeInputValue(
    input,
    value
  ) {
    if (!input) {
      return;
    }
  
  
    const proto =
      input.tagName ===
      "TEXTAREA"
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
  
  
    const descriptor =
      Object.getOwnPropertyDescriptor(
        proto,
        "value"
      );
  
  
    if (
      descriptor?.set
    ) {
      descriptor.set.call(
        input,
        value
      );
    }
    else {
      input.value =
        value;
    }
  
  
    /*
      Zid الجديد قد يعتمد على input أو change
      لتحديث State الخاص بالـcustom field.
    */
    input.dispatchEvent(
      new Event(
        "input",
        {
          bubbles:
            true
        }
      )
    );
  
  
    input.dispatchEvent(
      new Event(
        "change",
        {
          bubbles:
            true
        }
      )
    );
  }


  function getPackageStorage(groups, summary) {
    if (!groups.length) return {ok: true, value: summary?.input.value || ""};
    const printing = groups.flatMap(group => group.cloudiesGetPrintingNames?.() || []);
    const details = [...printing.map(entry => entry.text),
      ...groups.map(group => group.cloudiesGetSummary?.() || "").filter(Boolean)].join(" | ");

    if (!summary || summary.input.disabled) {
      return {ok: !details, details, printing, value: ""};
    }

    const limit = summary.input.maxLength >= 0 ? summary.input.maxLength : DEFAULT_SUMMARY_LIMIT;
    let value = details;
    if (summary.type === "notes") {
      const note = summary.input.value.replace(
        /(?:\s*\|\s*)?\[\[اختيارات الباقة\]\][\s\S]*?\[\[\/اختيارات الباقة\]\]/g, ""
      ).replace(/^\s*\|\s*/, "").trim();
      const block = details ? '[[اختيارات الباقة]] ' + details + ' [[/اختيارات الباقة]]' : "";
      value = [note, block].filter(Boolean).join(" | ");
    }
    return {ok: value.length <= limit, details, printing, value, limit};
  }

  function syncSummaryField() {
    const summary = findSummaryField();
    const groups = [...document.querySelectorAll(".cloudies-ms, .cloudies-v63, [data-cloudies-zaffa-pair]")];
    const storage = getPackageStorage(groups, summary);
    if (!storage.ok) return false;
    if (!summary || summary.input.disabled) return true;
    if (summary.input.value !== storage.value) setNativeInputValue(summary.input, storage.value);
    return summary.input.value === storage.value;
  }

  window.__cloudiesSyncPackageSummary = syncSummaryField;

  /* =========================================================
     DISPLAY TITLE
     ========================================================= */


  function getDisplayTitle(
    groupName,
    configs
  ) {
    if (!groupName) {
      return (
        configs[0]
          ?.cleanTitle ||
        "حدد الاختيارات"
      );
    }




    const group =
      groupName.trim();




    if (
      /(?:الحلى|الحلي|الحالي|الحالى|حلى|حلي|حالي|حالى)/i
        .test(group)
    ) {
      return "حدد أصناف الحالى";
    }




    if (
      /مالح|موالح/i
        .test(group)
    ) {
      return "حدد أصناف المالح";
    }




    if (
      /هدايا|هدية/i
        .test(group)
    ) {
      return "حدد الهدايا";
    }




    return `حدد ${group}`;
  }




  function removeNativeRequired(
    checkboxes
  ) {
    checkboxes.forEach(
      checkbox => {
        checkbox.required =
          false;


        checkbox.removeAttribute(
          "required"
        );
      }
    );
  }




  /* =========================================================
     SYNC NATIVE ZID CHECKBOX
     ========================================================= */


  function syncNativeItem(
    item
  ) {
    /*
      IMPORTANT:
      كل نسخة من نفس الاختيار داخل حقول زد الأصلية
      تعتبر Slot مستقل.


      مثال:
      لو العميل اختار نفس الصنف ×2
      وعندنا نفس الصنف موجود في حقلين أصليين،
      نفعّل أول Checkboxين بدل Checkbox واحد فقط.


      كده التكرار يتسجل Native داخل زد نفسه
      ولا نحتاج حقل ملاحظة لمجرد أن qty > 1.
    */
    const nativeCount =
      Math.min(
        Math.max(0, item.qty),
        item.checkboxes.length
      );




    item.__cloudiesSyncingNative =
      true;




    try {
      item.checkboxes.forEach(
        (checkbox, index) => {
          const want =
            index < nativeCount;




          if (
            checkbox.checked !==
            want
          ) {
            checkbox.checked =
              want;




            dispatchZidChange(
              checkbox
            );
          }
        }
      );
    } finally {
      item.__cloudiesSyncingNative =
        false;
    }
  }




  /* =========================================================
     CREATE MULTI SELECT
     ========================================================= */


  function createMultiSelectGroup(
    key,
    configs
  ) {
    if (!configs.length) {
      return;
    }




    const scope = configs[0].field.closest('form') || document;
    const existing = [...scope.querySelectorAll('.cloudies-ms')].find(el => el.dataset.cloudiesKey === key);
    const sourceSet = new Set(configs.map(c => c.field));
    const inputSet = new Set(configs.flatMap(c => c.checkboxes));
    const sameMembers = (old, current) => old.length === current.size && old.every(el => el.isConnected && current.has(el));
    const productIdentity = location.pathname + '|' + (document.querySelector('main h1,h1')?.textContent || '').trim();
    let previousState = null;
    let wasOpen = false;
    if (existing) {
      const sources = existing.cloudiesNativeSources || [];
      if (existing.dataset.cloudiesMenuReady === '1' && existing.cloudiesProductIdentity === productIdentity &&
          sameMembers(sources,sourceSet) && sameMembers(existing.cloudiesNativeInputs || [],inputSet)) {
        // Same real controls, but Zid may have reset their classes on mobile.
        hideOwnedMultiSources(existing);
        return;
      }
      // A newly loaded portion of the same group must be merged, not left as a second native list.
      if (existing.cloudiesProductIdentity === productIdentity && typeof existing.cloudiesSnapshot === 'function') {
        previousState = existing.cloudiesSnapshot();
        wasOpen = existing.classList.contains('is-open');
      }
      if (typeof existing.cloudiesRestoreNative === 'function') existing.cloudiesRestoreNative();
      existing.remove();
    }

    const first =
      configs[0];




    const max =
      first.max;




    configs.forEach(
      config => {
        if (
          config.max !==
          max
        ) {
          console.warn(
            `Cloudies: كل أجزاء المجموعة "${first.groupName}" لازم يكون عليها نفس [عدد=${max}]`
          );
        }
      }
    );




    const nativeCheckboxes = [
      ...new Set(
        configs.flatMap(
          config =>
            config.checkboxes
        )
      )
    ];




    // V47: keep original required controls until the custom UI has mounted successfully.




    /*
      نجمع نفس الصنف في عنصر واحد
      حتى لو موجود في أكثر من جزء.
    */
    const itemMap =
      new Map();




    nativeCheckboxes.forEach(
      checkbox => {
        const text =
          getRealOptionText(
            checkbox
          );




        const itemKey =
          normalizeKey(
            text
          );




        if (
          !text ||
          !itemKey ||
          itemKey ===
            "on"
        ) {
          return;
        }




        if (isZaffaName(itemKey) && packageZaffaLimit() === 0) {
          if (checkbox.checked) {
            checkbox.checked = false;
            dispatchZidChange(checkbox);
          }
          return;
        }

        if (
          !itemMap.has(
            itemKey
          )
        ) {
          itemMap.set(
            itemKey,
            {
              key:
                itemKey,


              text,


              checkboxes:
                [],


              qty:
                0,


              ui:
                null
            }
          );
        }




        itemMap
          .get(
            itemKey
          )
          .checkboxes
          .push(
            checkbox
          );
      }
    );




    const items =
      [
        ...itemMap.values()
      ];




        if (!items.length) {
      return;
    }

    const policy = window.__cloudiesPackageOrderPolicy;
    const group = canonicalGroupKey(first.groupName || first.cleanTitle);
    if (policy.offersZaffaInSummary() && group === 'حلى' && !items.some(item => isZaffaName(item.key))) {
      const storage = findSummaryField();
      if (storage && !storage.input.disabled && scope.contains(storage.input)) {
        items.push({key: 'حلى زفة', text: 'حلى زفة', checkboxes: [], qty: 0, ui: null});
      }
    }

    const pyramidGroup = includedPyramidGroup(first, configs, max);
    if (pyramidGroup && (pyramidGroup.hasCatalogue || pyramidGroup.hasNative)) {
      const amounts = [350, 400, 400, 450, 500, 500, 600, 600, 600];
      const keyOf = value => {
        const t = normalizeKey(value);
        if (/تمرية|تمريه/.test(t)) return 'dates';
        if (/موالح.*أعواد|موالح.*اعواد/.test(t)) return 'savory';
        if (/حلى.*مشكل|حلي.*مشكل/.test(t)) return 'mixed';
        if (/مادلين/.test(t)) return 'madeleine';
        if (/ماكرون.*طباعة|ماكرون.*طباعه/.test(t)) return 'printed';
        if (/شوكلت.*الورد|شوكولاتة.*الورد/.test(t)) return 'flowers';
        if (/رمان/.test(t)) return 'pomegranate';
        if (/أعواد.*شوكلت|اعواد.*شوكلت/.test(t)) return 'sticks';
        if (/ماكرون.*فرنسي/.test(t)) return 'french';
        return '';
      };
      const keys = ['dates','savory','mixed','madeleine','flowers','printed','pomegranate','sticks','french'];
      CLOUDIES_PYRAMIDS.forEach((pyramid, i) => {
        const key = keys[i];
        const match = items.find(item => /هرم|اهرام|أهرام/.test(normalizeKey(item.text)) && keyOf(item.text) === key);
        if (pyramidGroup.savory !== (key === 'savory')) return;
        if (!match && !pyramidGroup.hasCatalogue) return;
        const target = match || {
          key: 'pyramid:' + key,
          text: pyramid.text,
          checkboxes: [],
          qty: 0,
          ui: null
        };
        target.isPyramid = true;
        target.unitWeight = 2;
        target.pyramidKey = key;
        target.photo = pyramid.image;
        target.retailPrice = amounts[i];
        target.pyramidHasColors = ['madeleine','flowers','printed','french'].includes(key);
        target.pyramidNeedsPrint = key === 'printed';
        target.pyramidColors = [];
        target.pyramidPrint = '';
        target.pyramidNote = '';
        if (!match) items.push(target);
      });
    }

    const hasPyramids = items.some(item => item.isPyramid);

    /*
      الحالة الأصلية من زد.
    */
    items.forEach(
      item => {
        item.qty =
          Math.min(
            item.checkboxes
              .filter(
                checkbox =>
                  checkbox.checked
              )
              .length,
            max
          );
      }
    );




    // Recover the customer's selections when another portion of the group arrives.
    // The native checkbox identities remain authoritative; only restore matching catalogue entries.
    if (previousState) {
      let used = items.reduce((n,item) => n + item.qty * (item.unitWeight || 1),0);
      items.forEach(item => {
        const old = previousState.get(item.key);
        if (!old) return;
        const weight = item.unitWeight || 1;
        const extra = Math.max(0, Math.min(old.qty - item.qty, Math.floor((max-used)/weight)));
        item.qty += extra;
        used += extra*weight;
        if (item.isPyramid && old.isPyramid) {
          item.pyramidColors = [...(old.colors || [])];
          item.pyramidPrint = old.print || '';
          item.pyramidNote = old.note || '';
        }
        item.printingName = old.printingName || '';
      });
    }

    // V47: source fields are hidden only after the custom menu is ready.




    const wrapper =
      document.createElement(
        "div"
      );




    wrapper.className =
      "cloudies-ms";




    wrapper.dataset
      .cloudiesKey =
      key;




    const titleText =
      getDisplayTitle(
        first.groupName,
        configs
      );




    const title =
      document.createElement(
        "div"
      );




    title.className =
      "cloudies-ms__title";




    title.textContent =
      titleText;




    wrapper.appendChild(
      title
    );




    const info =
      document.createElement(
        "div"
      );




    info.className =
      "cloudies-ms__info";




    info.innerHTML = `
      <span>
        اختر ${max} — ويمكن تكرار نفس الصنف
      </span>


      <span class="cloudies-ms__required">
        مطلوب ${max}
      </span>
    `;




        if (hasPyramids) {
      info.querySelector('span').textContent =
        `اختر ما يعادل ${max} صواني — الهرم = صينيتين`;
      wrapper.dataset.pyramidsEnabled = 'true';
    }

    wrapper.appendChild(
      info
    );

    const trigger =
      document.createElement(
        "button"
      );




    trigger.type =
      "button";




    trigger.className =
      "cloudies-ms__trigger";




    trigger.setAttribute(
      "aria-expanded",
      "false"
    );




    trigger.innerHTML = `
      <span class="cloudies-ms__value">
        اختر ${max} من القائمة
      </span>


      <span class="cloudies-ms__count">
        0 / ${max}
      </span>


      <svg
        class="cloudies-ms__arrow"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6"></path>
      </svg>
    `;




    wrapper.appendChild(
      trigger
    );




    const options =
      document.createElement(
        "div"
      );




    options.className =
      "cloudies-ms__options";




    wrapper.appendChild(
      options
    );




    const selectedBox =
      document.createElement(
        "div"
      );




    selectedBox.className =
      "cloudies-ms__selected";




    wrapper.appendChild(
      selectedBox
    );




    const message =
      document.createElement(
        "div"
      );




    message.className =
      "cloudies-ms__message";




    message.textContent =
      `مطلوب اختيار ${max}`;




    wrapper.appendChild(
      message
    );




    first.field
      .insertAdjacentElement(
        "beforebegin",
        wrapper
      );




    /* =====================================================
       HELPERS
       ===================================================== */


        function unitWeight(item) {
      return item.unitWeight || 1;
    }

    function totalQty() {
      return items.reduce(
        (sum, item) => sum + item.qty * unitWeight(item),
        0
      );
    }




    function close() {
      wrapper.classList.remove(
        "is-open"
      );


      trigger.setAttribute(
        "aria-expanded",
        "false"
      );
    }




    function open() {
      document
        .querySelectorAll(
          ".cloudies-ms.is-open"
        )
        .forEach(
          other => {
            if (
              other ===
              wrapper
            ) {
              return;
            }




            other.classList.remove(
              "is-open"
            );




            other
              .querySelector(
                ".cloudies-ms__trigger"
              )
              ?.setAttribute(
                "aria-expanded",
                "false"
              );
          }
        );




      wrapper.classList.add(
        "is-open"
      );




      trigger.setAttribute(
        "aria-expanded",
        "true"
      );
    }




    trigger.addEventListener(
      "click",
      event => {
        event.preventDefault();


        event.stopPropagation();




        if (
          wrapper.classList.contains(
            "is-open"
          )
        ) {
          close();
        } else {
          open();
        }
      }
    );




    /* =====================================================
       QUANTITY
       ===================================================== */


        function addOne(
      item
    ) {
      if (isZaffaName(item.key) && packageZaffaCount(wrapper.closest('form') || document) >= packageZaffaLimit()) {
        message.textContent = 'الحد الأقصى صينية حلى زفة واحدة في هذه الباقة.';
        return;
      }
      if (
        totalQty() + unitWeight(item) > max
      ) {
        wrapper.classList.add(
          "is-invalid"
        );




        message.textContent =
          `اكتمل العدد المطلوب (${max})`;




        setTimeout(
          () => {
            wrapper.classList.remove(
              "is-invalid"
            );


            update();
          },
          900
        );




        return;
      }




      /*
        نفس الصنف مسموح يتكرر
        حتى يكمل العدد المطلوب.
      */
      item.qty +=
        1;




      syncNativeItem(
        item
      );




      update();
    }




    function removeOne(
      item
    ) {
      if (
        item.qty <=
        0
      ) {
        return;
      }




      item.qty -=
        1;




      syncNativeItem(
        item
      );




      update();
    }




    function removeAll(
      item
    ) {
      if (
        item.qty <=
        0
      ) {
        return;
      }




      item.qty =
        0;




      syncNativeItem(
        item
      );




      update();
    }




    /* =====================================================
       OPTION ROWS
       ===================================================== */


    items.forEach(
      item => {
        const row =
          document.createElement(
            "div"
          );




        row.className =
          "cloudies-ms__option";




        const main =
          document.createElement(
            "button"
          );




        main.type =
          "button";




        main.className =
          "cloudies-ms__option-main";




        main.innerHTML = `
          <span class="cloudies-ms__check"></span>


          <span class="cloudies-ms__option-text"></span>
        `;




                main
          .querySelector(
            ".cloudies-ms__option-text"
          )
          .textContent = item.isPyramid ? `${item.text} · يحسب صينيتين` : item.text;

        if (!item.isPyramid) {
          const source = item.checkboxes.map(input => input.closest('.custom-field__option,.checkbox-option,label,li') || input.parentElement)
            .map(row => row?.querySelector('img[src],img[data-src]')).find(Boolean);
          const url = source?.getAttribute('data-src') || source?.currentSrc || source?.getAttribute('src');
          if (url && /^(https?:|data:image\/|\/)/i.test(url)) {
            const img = document.createElement('img'); img.src = url; img.alt = item.text; img.loading = 'lazy'; img.className = 'cloudies-native-choice-photo';
            main.querySelector('.cloudies-ms__option-text').before(img);
          }
        }
        if (item.isPyramid) {
          row.classList.add('cloudies-ms__option--pyramid');
          const thumb = document.createElement('img');
          thumb.src = item.photo;
          thumb.alt = item.text;
          thumb.loading = 'lazy';
          thumb.className = 'cloudies-pyramid-thumb';
          main.querySelector('.cloudies-ms__option-text').before(thumb);
        }

        const qty =
          document.createElement(
            "div"
          );




        qty.className =
          "cloudies-ms__qty";




        const minus =
          document.createElement(
            "button"
          );




        minus.type =
          "button";




        minus.className =
          "cloudies-ms__qty-btn cloudies-ms__qty-minus";




        minus.textContent =
          "−";




        minus.setAttribute(
          "aria-label",
          `تقليل ${item.text}`
        );




        const qtyValue =
          document.createElement(
            "span"
          );




        qtyValue.className =
          "cloudies-ms__qty-value";




        qtyValue.textContent =
          "0";




        const plus =
          document.createElement(
            "button"
          );




        plus.type =
          "button";




        plus.className =
          "cloudies-ms__qty-btn cloudies-ms__qty-plus";




        plus.textContent =
          "+";




        plus.setAttribute(
          "aria-label",
          `زيادة ${item.text}`
        );




        qty.append(
          minus,
          qtyValue,
          plus
        );




        row.append(
          main,
          qty
        );
        let printingField = null;
        if (!item.isPyramid && bundlePrintingName(item.text)) {
          const label = document.createElement('label');
          label.className = 'cloudies-ms__printing-name';
          label.textContent = 'الأسماء للطباعة';
          printingField = document.createElement('input');
          printingField.type = 'text';
          printingField.dir = 'auto';
          printingField.maxLength = 70;
          printingField.placeholder = 'مثال: عبدالله & فاطمة';
          printingField.value = item.printingName || '';
          printingField.addEventListener('input', () => {
            item.printingName = printingField.value.trim();
            syncSummaryField();
          });
          label.append(printingField);
          row.classList.add('cloudies-ms__option--printing');
          row.append(label);
        }
        if (item.isPyramid) {
          const details = document.createElement('div');
          details.className = 'cl30-pyramid-options';
          const price = document.createElement('p');
          price.className = 'cl30-pyramid-retail';
          price.textContent = `سعر الهرم منفردًا: ${item.retailPrice} ر.س — داخل الباقة يُحسب صينيتين، وليس رسمًا إضافيًا`;
          details.append(price);
          if (item.pyramidHasColors) {
            const cap = document.createElement('strong');
            cap.textContent = 'اختر لونًا أو لونين (إلزامي عند اختيار الهرم)';
            details.append(cap);
            const colors = [
              ['أبيض عاجي','#FFF8E8'],['شامبانيا','#E7CCAC'],['وردي','#F1C6CF'],
              ['عنابي','#7A273C'],['ليلكي','#D7C0E8'],['أخضر سيج','#AEC4AB'],['أزرق سماوي','#B7D9E9']
            ];
            const palette = document.createElement('div');
            palette.className = 'cl30-palette';
            colors.forEach(([label,hex]) => {
              const button = document.createElement('button');
              button.type = 'button';
              button.className = 'cl30-color';
              button.style.setProperty('--shade',hex);
              button.textContent = label;
              button.setAttribute('aria-pressed',String(item.pyramidColors.includes(label)));
              button.addEventListener('click', event => {
                event.stopPropagation();
                const idx = item.pyramidColors.indexOf(label);
                if (idx >= 0) item.pyramidColors.splice(idx,1);
                else {
                  if(item.pyramidColors.length >= 2) item.pyramidColors.shift();
                  item.pyramidColors.push(label);
                }
                palette.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(item.pyramidColors.includes(b.textContent))));
                syncSummaryField();
              });
              palette.append(button);
            });
            details.append(palette);
          }
          if (item.pyramidNeedsPrint) {
            const label = document.createElement('label');
            label.className = 'cl30-field';
            label.textContent = 'الأسماء أو العبارة للطباعة (إلزامي عند الاختيار)';
            const inp = document.createElement('input');
            inp.type = 'text'; inp.maxLength = 70;
            inp.placeholder = 'اكتب الاسم أو العبارة';
            inp.value = item.pyramidPrint || '';
            inp.addEventListener('input', () => {item.pyramidPrint = inp.value.trim();syncSummaryField();});
            label.append(inp);details.append(label);
          }
          const label = document.createElement('label');
          label.className = 'cl30-field';
          label.textContent = 'ملاحظات تجهيز الهرم (اختياري)';
          const inp = document.createElement('input');
          inp.type='text'; inp.maxLength=90;
          inp.placeholder='ملاحظات اللون أو المناسبة';
          inp.value = item.pyramidNote || '';
          inp.addEventListener('input', () => {item.pyramidNote = inp.value.trim();syncSummaryField();});
          label.append(inp);details.append(label);
          row.append(details);
        }
        options.appendChild(
          row
        );




        item.ui = {
          row,
          main,
          minus,
          plus,
          qtyValue,
          printingField
        };




        main.addEventListener(
          "click",
          event => {
            event.preventDefault();


            event.stopPropagation();




            addOne(
              item
            );
          }
        );




        plus.addEventListener(
          "click",
          event => {
            event.preventDefault();


            event.stopPropagation();




            addOne(
              item
            );
          }
        );




        minus.addEventListener(
          "click",
          event => {
            event.preventDefault();


            event.stopPropagation();




            removeOne(
              item
            );
          }
        );
      }
    );




    /* =====================================================
       CHIPS
       ===================================================== */


    function renderChips() {
      selectedBox.innerHTML =
        "";




      items
        .filter(
          item =>
            item.qty >
            0
        )
        .forEach(
          item => {
            const chip =
              document.createElement(
                "span"
              );




            chip.className =
              "cloudies-ms-chip";




            const text =
              document.createElement(
                "span"
              );




            text.className =
              "cloudies-ms-chip__text";




            text.textContent =
              item.text;




            const qty =
              document.createElement(
                "span"
              );




            qty.className =
              "cloudies-ms-chip__qty";




                        qty.textContent = item.isPyramid
              ? `× ${item.qty} (يعادل ${item.qty * 2} صينية)`
              : `× ${item.qty}`;




            const remove =
              document.createElement(
                "button"
              );




            remove.type =
              "button";




            remove.className =
              "cloudies-ms-chip__remove";




            remove.textContent =
              "×";




            remove.setAttribute(
              "aria-label",
              `إزالة ${item.text} بالكامل`
            );




            remove.addEventListener(
              "click",
              event => {
                event.preventDefault();


                event.stopPropagation();




                removeAll(
                  item
                );
              }
            );




            chip.append(
              text,
              qty,
              remove
            );




            selectedBox.appendChild(
              chip
            );
          }
        );
    }




    /* =====================================================
       UPDATE
       ===================================================== */


    function update() {
      const total =
        totalQty();




      const remaining =
        Math.max(
          0,
          max -
          total
        );




      const value =
        trigger.querySelector(
          ".cloudies-ms__value"
        );




      const counter =
        trigger.querySelector(
          ".cloudies-ms__count"
        );




      counter.textContent =
        `${total} / ${max}`;




      if (
        total ===
        0
      ) {
        value.textContent =
          `اختر ${max} من القائمة`;
      }


      else if (
        total <
        max
      ) {
        value.textContent =
          `تم اختيار ${total} من ${max}`;
      }


      else {
        value.textContent =
          `تم اختيار ${max} ✓`;
      }




      items.forEach(
        item => {
          const selected =
            item.qty >
            0;




          item.ui.row
            .classList
            .toggle(
              "is-selected",
              selected
            );




          item.ui.qtyValue
            .textContent =
            String(
              item.qty
            );




          item.ui.minus.disabled =
            item.qty <=
            0;




                    item.ui.plus.disabled = total + unitWeight(item) > max;

          item.ui.main.disabled = total + unitWeight(item) > max;
          const printingField = item.ui.printingField;
          if (printingField) {
            printingField.parentElement.hidden = !selected;
            printingField.disabled = !selected;
          }




          item.ui.main
            .setAttribute(
              "aria-pressed",
              selected
                ? "true"
                : "false"
            );
        }
      );




      renderChips();




      if (
        total ===
        max
      ) {
        const repeatNeedsStorage =
          items.some(
            item =>
              item.qty >
              item.checkboxes.length
          ) &&
          !findSummaryField();




        if (repeatNeedsStorage) {
          wrapper.classList.remove(
            "is-valid"
          );




          wrapper.classList.add(
            "is-invalid"
          );




          message.textContent =
            'تم اختيار العدد المطلوب، لكن لا يوجد حقل «ملاحظة» أو «تفاصيل اختيارات الباقة» لتسجيل تكرار الصنف.';
        } else {
          wrapper.classList.add(
            "is-valid"
          );




          wrapper.classList.remove(
            "is-invalid"
          );




          message.textContent =
            `تم اختيار العدد المطلوب (${max}) ✓`;
          // Keep the menu open until the customer explicitly closes it.
          // This also allows editing colors/printing after the quota is reached.
        }
      }


      else {
        wrapper.classList.remove(
          "is-valid"
        );




        if (
          !wrapper.classList.contains(
            "is-invalid"
          )
        ) {
          message.textContent =
            total ===
            0
              ? `مطلوب اختيار ${max}`
              : `متبقي ${remaining} اختيار`;
        }
      }




      /*
        نحفظ تفاصيل التكرار تلقائيًا.
      */
      if (items.some(item => isZaffaName(item.key))) {
        wrapper.closest('form')?.dispatchEvent(new Event('cloudies:zaffa-quantity'));
      }
      syncSummaryField();
    }




    /* =====================================================
       SUMMARY
       ===================================================== */


    wrapper.cloudiesGetSummary = () => items
      .filter(item => item.qty > 0 &&
        (item.isPyramid || item.qty > item.checkboxes.filter(input => input.checked && !input.disabled).length))
      .map(item => {
        const name = isZaffaName(normalizeKey(item.text)) ? 'حلى زفة' : item.text;
        const quantity = name + ' × ' + item.qty;
        if (!item.isPyramid) return quantity;
        return [quantity, item.pyramidColors?.length && 'لون: ' + item.pyramidColors.join('+'),
          item.pyramidPrint && 'طباعة: ' + item.pyramidPrint,
          item.pyramidNote && 'ملاحظة: ' + item.pyramidNote].filter(Boolean).join(' ');
      }).join('، ');

    wrapper.cloudiesGetPrintingNames = () => items
      .filter(item => item.qty > 0 && item.printingName && item.ui?.printingField)
      .map(item => ({
        text: 'طباعة ' + (isZaffaName(normalizeKey(item.text)) ? 'حلى زفة' : item.text) + ': «' + item.printingName + '»',
        field: item.ui.printingField
      }));

    wrapper.cloudiesGetPyramidRequirement = function () {
      for (const item of items) {
        if (!item.isPyramid || item.qty <= 0) continue;
        let issue = '';
        if (item.pyramidHasColors && !item.pyramidColors.length) issue = 'اختر لونًا واحدًا على الأقل لـ «' + item.text + '»';
        else if (item.pyramidNeedsPrint && !item.pyramidPrint.trim()) issue = 'أدخل الاسم أو العبارة للطباعة في «' + item.text + '»';
        if (issue) return {
          key: 'pyramid-detail:' + item.pyramidKey,
          label: item.text,
          message: issue,
          target: item.ui?.row || wrapper,
          focus: item.ui?.row?.querySelector('.cl30-pyramid-options input,.cl30-pyramid-options button') || item.ui?.main
        };
      }
      return null;
    };

    wrapper.cloudiesHasRepeat =
      function () {
        return items.some(
          item =>
            item.qty >
            1
        );
      };




    /*
      نحتاج Summary فقط لو العميل كرر الصنف
      أكثر من عدد النسخ الأصلية المتاحة له داخل حقول زد.


      لو qty=2 وعندنا Checkboxين Native لنفس الصنف،
      فالتكرار محفوظ داخل زد نفسه ولا يوجد أي سبب لمنع الإضافة.
    */
    wrapper.cloudiesNeedsSummary =
      function () {
        return items.some(
          item =>
            item.qty >
            item.checkboxes.length
        );
      };




    wrapper.cloudiesGetRepeatOverflow =
      function () {
        return items
          .filter(
            item =>
              item.qty >
              item.checkboxes.length
          )
          .map(
            item => ({
              text: item.text,
              qty: item.qty,
              nativeSlots: item.checkboxes.length
            })
          );
      };




    wrapper.cloudiesShowSummaryError =
      function () {
        wrapper.classList.add(
          "is-invalid"
        );




        wrapper.classList.remove(
          "is-valid"
        );




        message.textContent =
          'اختياراتك مكتملة، لكن لا يوجد حقل «ملاحظة» أو «تفاصيل اختيارات الباقة» لتسجيل التكرار مع الطلب.';




        open();




        trigger.scrollIntoView({
          behavior:
            "smooth",


          block:
            "center"
        });
      };




    /* =====================================================
       VALIDATION
       ===================================================== */


    wrapper.cloudiesValidate =
      function () {
        const total =
          totalQty();




        if (
          total !==
          max
        ) {
          wrapper.classList.add(
            "is-invalid"
          );




          wrapper.classList.remove(
            "is-valid"
          );




          const remaining =
            Math.max(
              0,
              max -
              total
            );




          message.textContent =
            total ===
            0
              ? `اختر ${max} قبل إضافة المنتج للسلة`
              : `متبقي ${remaining} اختيار لإكمال الطلب`;




          open();




          trigger.scrollIntoView({
            behavior:
              "smooth",


            block:
              "center"
          });




          return false;
        }




        wrapper.classList.remove(
          "is-invalid"
        );




        wrapper.classList.add(
          "is-valid"
        );




        return true;
      };




    const nativeListener = new AbortController();
    nativeCheckboxes.forEach(
      checkbox => {
        checkbox.addEventListener(
          "change",
          () => {
            if (!wrapper.isConnected) return;
            const item =
              itemMap.get(
                normalizeKey(
                  getRealOptionText(
                    checkbox
                  )
                )
              );




            if (!item) {
              return;
            }




            if (
              item.__cloudiesSyncingNative
            ) {
              return;
            }




            const nativeQty =
              item.checkboxes
                .filter(
                  input =>
                    input.checked
                )
                .length;




            if (
              nativeQty !==
              item.qty
            ) {
              item.qty =
                Math.min(
                  nativeQty,
                  max
                );


              update();
            }
          }, {signal:nativeListener.signal}
        );
      }
    );

    wrapper.cloudiesGetZaffaQuantity = () => items
      .reduce((count, item) => count + (isZaffaName(item.key) ? item.qty : 0), 0);
    if (previousState) items.forEach(syncNativeItem);
    update();
    if (wasOpen) open();
    wrapper.cloudiesProductIdentity = productIdentity;
    wrapper.cloudiesNativeSources = configs.map(c => c.field);
    wrapper.cloudiesNativeInputs = nativeCheckboxes;
    wrapper.cloudiesSnapshot = () => new Map(items.map(item => [item.key, {
      qty:item.qty, isPyramid:!!item.isPyramid, colors:[...(item.pyramidColors || [])],
      print:item.pyramidPrint || '', note:item.pyramidNote || '', printingName:item.printingName || ''
    }]));
    nativeCheckboxes.forEach(input => {
      if (!cloudiesNativeRequired.has(input)) cloudiesNativeRequired.set(input,input.required);
    });
    wrapper.cloudiesRestoreNative = () => {
      nativeListener.abort();
      configs.forEach(c => {
        if (cloudiesSourceOwners.get(c.field) === wrapper) {
          cloudiesSourceOwners.delete(c.field);
          c.field.classList.remove('cloudies-ms-source');
        }
      });
      nativeCheckboxes.forEach(input => {
        if (input.isConnected && cloudiesNativeRequired.has(input)) input.required = cloudiesNativeRequired.get(input);
      });
    };
    removeNativeRequired(nativeCheckboxes);
    wrapper.dataset.cloudiesMenuReady = "1";
    hideOwnedMultiSources(wrapper);
  }




  /* =========================================================
     BUILD ALL
     ========================================================= */


  function buildMultiSelects() {
    const groups = new Map();
    const fields = [...document.querySelectorAll(MULTI_FIELD_SELECTOR)].filter(f => f.querySelector('input[type="checkbox"]'));
    fields.forEach(field => {
      let config;
      try { config = readFieldConfig(field); } catch(error) { console.warn('[Cloudies] field skipped', error); return; }
      if (!config) return;
      const form = field.closest('form') || document;
      if (!groups.has(form)) groups.set(form, new Map());
      const bucket = groups.get(form);
      const key = config.key + ':count:' + config.max;
      if (!bucket.has(key)) bucket.set(key, []);
      bucket.get(key).push(config);
    });
    // Restore orphaned hidden fields if Zid destroyed the replacement menu.
    document.querySelectorAll('.cloudies-ms-source').forEach(field => {
      const owner = cloudiesSourceOwners.get(field);
      if (!owner || !owner.isConnected || owner.dataset.cloudiesMenuReady !== '1' || !(owner.cloudiesNativeSources || []).includes(field)) {
        field.classList.remove('cloudies-ms-source');
        cloudiesSourceOwners.delete(field);
        field.querySelectorAll('input[type="checkbox"]').forEach(input => {
          if (cloudiesNativeRequired.has(input)) input.required = cloudiesNativeRequired.get(input);
        });
      }
    });
    groups.forEach((bucket, form) => bucket.forEach((configs, key) => {
      try { createMultiSelectGroup(key, configs); }
      catch(error) {
        [...form.querySelectorAll('.cloudies-ms')].filter(menu => menu.dataset.cloudiesKey === key && menu.dataset.cloudiesMenuReady !== '1').forEach(menu => menu.remove());
        configs.forEach(c => {
          const owner = cloudiesSourceOwners.get(c.field);
          if (!owner?.isConnected || owner.dataset.cloudiesMenuReady !== '1') {
            c.field.classList.remove('cloudies-ms-source');
            cloudiesSourceOwners.delete(c.field);
            c.checkboxes.forEach(input => {if(cloudiesNativeRequired.has(input)) input.required = cloudiesNativeRequired.get(input);});
          }
        });
        console.warn('[Cloudies dropdown] Native fields kept:', key, error);
      }
    }));
    // Do not continually rewrite the order summary while the customer is typing.
  }

  function watchZidFieldRender() {
    if (window.__cloudiesDropdownWatchV50 || !document.body) return;
    window.__cloudiesDropdownWatchV50 = true;
    let timer;
    const relevant = node => node.nodeType === 1 && !node.closest('.cloudies-ms,.cloudies-order-checklist') &&
      (node.matches('.custom-field, .custom-field-wrapper, #product-form, input[type="checkbox"]') || !!node.querySelector('.custom-field, #product-form, input[type="checkbox"]'));
    const observer = new MutationObserver(records => {
      let rebuild = false;
      for (const record of records) {
        if (record.type === 'attributes') {
          const field = record.target;
          const owner = cloudiesSourceOwners.get(field);
          if (owner?.isConnected && owner.dataset.cloudiesMenuReady === '1' && !field.classList.contains('cloudies-ms-source')) {
            // Restore the marker only for a proven, mounted owner. No event or price changes.
            field.classList.add('cloudies-ms-source');
          }
          continue;
        }
        if (!record.target.closest?.('.cloudies-ms,.cloudies-order-checklist') &&
            [...record.addedNodes, ...record.removedNodes].some(relevant)) rebuild = true;
      }
      if (!rebuild) return;
      clearTimeout(timer); timer = setTimeout(() => { try { buildMultiSelects(); } catch(error) { console.warn('[Cloudies dropdown refresh]',error); } }, 180);
    });
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }

  /* =========================================================
     VALIDATION — CURRENT PRODUCT ONLY
     ========================================================= */


  function getCurrentProductForm(source = null) {
    if (
      source instanceof
      HTMLFormElement
    ) {
      return source;
    }




    if (
      source instanceof
      Element
    ) {
      if (
        source.form instanceof
        HTMLFormElement
      ) {
        return source.form;
      }




      const closestForm =
        source.closest(
          "form"
        );




      if (
        closestForm instanceof
        HTMLFormElement
      ) {
        return closestForm;
      }




      const formId =
        source.getAttribute?.(
          "form"
        );




      if (formId) {
        const linkedForm =
          document.getElementById(
            formId
          );




        if (
          linkedForm instanceof
          HTMLFormElement
        ) {
          return linkedForm;
        }
      }
    }




    return document.querySelector(
      "#product-form"
    );
  }




  function getScopedMultiSelects(
    form
  ) {
    const groups = [
      ...document.querySelectorAll(
        ".cloudies-ms"
      )
    ];




    return groups.filter(
      group => {
        if (
          !group.isConnected
        ) {
          return false;
        }




        if (!form) {
          return true;
        }




        return form.contains(
          group
        );
      }
    );
  }




  function cleanRequirementLabel(
    value
  ) {
    return String(
      value || ""
    )
      .replace(
        /\[[^\]]+\]/g,
        ""
      )
      .replace(
        /[\**]+/g,
        ""
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim();
  }




  function getControlField(
    control
  ) {
    if (!control) {
      return null;
    }




    return (
      control.closest(
        ".custom-field"
      ) ||
      control.closest(
        "fieldset"
      ) ||
      control.parentElement
    );
  }




  function getControlLabel(
    control
  ) {
    const field =
      control?.closest?.(
        ".custom-field"
      );




    const fieldTitle =
      field
        ? findFieldTitle(field)
        : null;




    let text =
      cleanRequirementLabel(
        fieldTitle?.textContent ||
        ""
      );




    if (!text) {
      const id =
        control?.id || "";




      if (id) {
        const explicit =
          document.querySelector(
            `label[for="${CSS.escape(id)}"]`
          );




        text =
          cleanRequirementLabel(
            explicit?.textContent ||
            ""
          );
      }
    }




    if (!text) {
      text =
        cleanRequirementLabel(
          control?.getAttribute?.(
            "aria-label"
          ) ||
          control?.getAttribute?.(
            "placeholder"
          ) ||
          control?.name ||
          "هذا الحقل"
        );
    }




    return text ||
      "هذا الحقل";
  }




  function isRelevantNativeControl(
    control,
    form
  ) {
    if (
      !control ||
      control.disabled ||
      !control.willValidate
    ) {
      return false;
    }




    if (
      control.type ===
      "hidden"
    ) {
      return false;
    }




    if (
      control.closest(
        ".cloudies-ms-source, .cloudies-ms-summary-source"
      )
    ) {
      return false;
    }




    if (
      form &&
      !form.contains(control)
    ) {
      return false;
    }




    const field =
      getControlField(
        control
      );




    if (!field) {
      return true;
    }




    const style =
      getComputedStyle(
        field
      );




    if (
      style.display ===
        "none" ||
      style.visibility ===
        "hidden"
    ) {
      return false;
    }




    return true;
  }




  function getMultiRequirement(
    group
  ) {
    const title =
      cleanRequirementLabel(
        group
          .querySelector(
            ".cloudies-ms__title"
          )
          ?.textContent ||
        "الاختيارات"
      );




    const countText =
      String(
        group
          .querySelector(
            ".cloudies-ms__count"
          )
          ?.textContent ||
        ""
      );




    const match =
      countText.match(
        /(\d+)\s*\/\s*(\d+)/
      );




    if (!match) {
      return null;
    }




    const current =
      Number(match[1]);




    const required =
      Number(match[2]);




    if (
      !Number.isFinite(current) ||
      !Number.isFinite(required) ||
      current >= required
    ) {
      return null;
    }




    const remaining =
      Math.max(
        0,
        required - current
      );




    return {
      key:
        `multi:${group.dataset.cloudiesKey || title}`,


      label:
        title,


      message:
        `اختَر ${remaining} اختيار إضافي في «${title}» (${current}/${required})`,


      target:
        group,


      focus:
        group.querySelector(
          ".cloudies-ms__trigger"
        )
    };
  }






  function getRepeatStorageRequirement(
    group
  ) {
    if (
      !group ||
      typeof group.cloudiesNeedsSummary !==
        "function" ||
      !group.cloudiesNeedsSummary() ||
      findSummaryField()
    ) {
      return null;
    }




    const title =
      cleanRequirementLabel(
        group
          .querySelector(
            ".cloudies-ms__title"
          )
          ?.textContent ||
        "الاختيارات"
      );




    const overflow =
      typeof group.cloudiesGetRepeatOverflow ===
        "function"
        ? group.cloudiesGetRepeatOverflow()
        : [];




    const names =
      overflow
        .map(
          item =>
            `${item.text} × ${item.qty}`
        )
        .join("، ");




    return {
      key:
        `repeat-storage:${group.dataset.cloudiesKey || title}`,


      label:
        title,


      message:
        names
          ? `التكرار «${names}» في «${title}» يحتاج حقل «ملاحظة» أو «تفاصيل اختيارات الباقة» لتسجيله مع الطلب`
          : `تكرار نفس الصنف في «${title}» يحتاج حقل «ملاحظة» أو «تفاصيل اختيارات الباقة» لتسجيله مع الطلب`,


      target:
        group,


      focus:
        group.querySelector(
          ".cloudies-ms__trigger"
        )
    };
  }




  function collectNativeRequirements(
    form
  ) {
    if (!form) {
      return [];
    }




    const result = [];
    const seen = new Set();




    const controls = [
      ...form.querySelectorAll(
        "input, select, textarea"
      )
    ];




    controls.forEach(
      control => {
        if (
          !isRelevantNativeControl(
            control,
            form
          ) ||
          control.validity.valid
        ) {
          return;
        }




        const radioKey =
          control.type ===
            "radio" &&
          control.name
            ? `radio:${control.name}`
            : null;




        const checkboxKey =
          control.type ===
            "checkbox" &&
          control.name
            ? `check:${control.name}:${control.value}`
            : null;




        const key =
          radioKey ||
          checkboxKey ||
          control.id ||
          control.name ||
          `control:${result.length}`;




        if (
          seen.has(key)
        ) {
          return;
        }




        seen.add(key);




        const label =
          getControlLabel(
            control
          );




        let message =
          `أكمل «${label}»`;




        if (
          control.validity.valueMissing
        ) {
          if (
            control.type ===
              "date"
          ) {
            message =
              `حدّد «${label}»`;
          }
          else if (
            control.type ===
              "time"
          ) {
            message =
              `حدّد «${label}»`;
          }
          else if (
            control.type ===
              "file"
          ) {
            message =
              `ارفع «${label}»`;
          }
          else {
            message =
              `أكمل «${label}»`;
          }
        }
        else if (
          control.validity.typeMismatch
        ) {
          message =
            `راجع صيغة «${label}»`;
        }
        else if (
          control.validity.patternMismatch ||
          control.validity.tooShort ||
          control.validity.tooLong ||
          control.validity.rangeUnderflow ||
          control.validity.rangeOverflow
        ) {
          message =
            `راجع «${label}»`;
        }




        const field =
          getControlField(
            control
          );




        result.push({
          key,
          label,
          message,
          target:
            field || control,
          focus:
            control
        });
      }
    );




    return result;
  }




  function collectOrderRequirements(
    form
  ) {
    const result = [];
    const seen = new Set();




    const scopedGroups =
      getScopedMultiSelects(
        form
      );




    scopedGroups
      .map(
        getMultiRequirement
      )
      .filter(Boolean)
      .forEach(
        item => {
          if (
            seen.has(item.key)
          ) {
            return;
          }




          seen.add(item.key);
          result.push(item);
        }
      );




    scopedGroups
      .map(
        getRepeatStorageRequirement
      )
      .filter(Boolean)
      .forEach(
        item => {
          if (
            seen.has(item.key)
          ) {
            return;
          }




          seen.add(item.key);
          result.push(item);
        }
      );




    scopedGroups.forEach(group => {
      const issue = typeof group.cloudiesGetPyramidRequirement === 'function'
        ? group.cloudiesGetPyramidRequirement() : null;
      if (issue && !seen.has(issue.key)) {seen.add(issue.key); result.push(issue);}
    });

    const summaryField = findSummaryField();
    const storageGroups = [...document.querySelectorAll(".cloudies-ms, .cloudies-v63, [data-cloudies-zaffa-pair]")];
    const storage = getPackageStorage(storageGroups, summaryField);
    if (packageZaffaCount(form || document) > packageZaffaLimit()) result.push({
      key: 'bundle-zaffa-limit',
      label: 'حلى زفة',
      message: 'الحد الأقصى صينية حلى زفة واحدة في هذه الباقة.',
      target: form?.querySelector('.cloudies-ms') || form
    });
    if (!storage.ok) result.push({
      key: 'bundle-storage-unavailable',
      label: 'تفاصيل تخصيص الباقة',
      message: storage.limit === undefined
        ? 'تعذّر تسجيل تفاصيل التخصيص. تواصل مع المتجر لإتمام الطلب.'
        : 'الأسماء أو الملاحظات أو تفاصيل التكرار أطول من المساحة المتاحة. اختصر النص أو تواصل مع المتجر لإتمام الطلب.',
      target: storage.printing[0]?.field.parentElement || summaryField?.field,
      focus: storage.printing[0]?.field || summaryField?.input
    });

    collectNativeRequirements(
      form
    )
      .forEach(
        item => {
          if (
            seen.has(item.key)
          ) {
            return;
          }




          seen.add(item.key);
          result.push(item);
        }
      );




    return result;
  }




  function injectOrderValidationStyles() {
    if (
      document.getElementById(
        "cloudies-order-validation-css"
      )
    ) {
      return;
    }




    const style =
      document.createElement(
        "style"
      );




    style.id =
      "cloudies-order-validation-css";




    style.textContent = `
      .cloudies-order-checklist {
        width: 100%;
        margin: 16px 0 18px;
        padding: 14px 15px;
        border: 1px solid rgba(180,35,24,.18);
        border-radius: 12px;
        background: #FFF8F6;
        color: #1D2927;
        font-family: "IBM Plex Sans Arabic", sans-serif;
        box-shadow: 0 7px 20px rgba(13,45,46,.05);
      }


      .cloudies-order-checklist.is-ready {
        border-color: rgba(56,119,92,.18);
        background: #F5FAF7;
      }


      .cloudies-order-checklist__title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 8px;
        color: #B42318;
        font-size: 13px;
        font-weight: 700;
      }


      .cloudies-order-checklist.is-ready
      .cloudies-order-checklist__title {
        margin-bottom: 0;
        color: #38775C;
      }


      .cloudies-order-checklist__list {
        display: grid;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
      }


      .cloudies-order-checklist__item {
        width: 100%;
        padding: 8px 10px;
        border: 0;
        border-radius: 8px;
        background: rgba(180,35,24,.05);
        color: #6C2A25;
        font: inherit;
        font-size: 12px;
        line-height: 1.6;
        text-align: right;
        cursor: pointer;
      }


      .cloudies-order-checklist__item:hover {
        background: rgba(180,35,24,.09);
      }


      .cloudies-requirement-missing {
        position: relative !important;
      }


      .custom-field.cloudies-requirement-missing {
        padding: 8px !important;
        border: 1px solid rgba(180,35,24,.32) !important;
        border-radius: 10px !important;
        background: rgba(255,248,246,.55) !important;
      }


      .cloudies-ms.cloudies-requirement-missing
      .cloudies-ms__trigger {
        border-color: #B42318 !important;
        box-shadow: 0 0 0 3px rgba(180,35,24,.07) !important;
      }


      .cloudies-ms.is-invalid
      .cloudies-ms__selected {
        margin-bottom: 4px;
      }


      .cloudies-required-inline {
        margin-top: 6px;
        color: #B42318;
        font-size: 11px;
        font-weight: 600;
        line-height: 1.6;
      }


      @media (min-width: 1024px) {
        .cloudies-order-checklist {
          margin-top: 20px;
          padding: 16px 18px;
        }


        .cloudies-order-checklist__title {
          font-size: 14px;
        }


        .cloudies-order-checklist__list {
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 8px;
        }


        .cloudies-order-checklist__item {
          min-height: 44px;
          font-size: 12px;
        }
      }
    `;




    document.head.appendChild(
      style
    );
  }




  function clearRequirementMarkers(
    form
  ) {
    if (!form) {
      return;
    }




    form
      .querySelectorAll(
        ".cloudies-requirement-missing"
      )
      .forEach(
        element =>
          element.classList.remove(
            "cloudies-requirement-missing"
          )
      );




    form
      .querySelectorAll(
        ".cloudies-required-inline"
      )
      .forEach(
        element =>
          element.remove()
      );
  }




  function findChecklistAnchor(
    form
  ) {
    if (!form) {
      return null;
    }




    const candidates = [
      ...form.querySelectorAll(
        ".cloudies-ms, .custom-field"
      )
    ]
      .filter(
        element =>
          element.isConnected &&
          !element.classList.contains(
            "cloudies-ms-source"
          ) &&
          !element.classList.contains(
            "cloudies-ms-summary-source"
          )
      );




    return candidates.at(-1) ||
      null;
  }




  function ensureOrderChecklist(
    form
  ) {
    if (!form) {
      return null;
    }




    let box =
      form.querySelector(
        ".cloudies-order-checklist"
      );




    if (box) {
      return box;
    }




    box =
      document.createElement(
        "div"
      );




    box.className =
      "cloudies-order-checklist";




    box.setAttribute(
      "role",
      "status"
    );




    box.setAttribute(
      "aria-live",
      "polite"
    );




    const anchor =
      findChecklistAnchor(
        form
      );




    if (anchor) {
      anchor.insertAdjacentElement(
        "afterend",
        box
      );
    }
    else {
      form.appendChild(
        box
      );
    }




    return box;
  }




  function markRequirement(
    item
  ) {
    const target =
      item?.target;




    if (
      !(target instanceof Element)
    ) {
      return;
    }




    target.classList.add(
      "cloudies-requirement-missing"
    );




    if (
      target.classList.contains(
        "cloudies-ms"
      )
    ) {
      return;
    }




    if (
      target.querySelector(
        ":scope > .cloudies-required-inline"
      )
    ) {
      return;
    }




    const hint =
      document.createElement(
        "div"
      );




    hint.className =
      "cloudies-required-inline";




    hint.textContent =
      `مطلوب لإكمال الطلب: ${item.message}`;




    target.appendChild(
      hint
    );
  }




  function renderOrderChecklist(
    form,
    {
      focusFirst = false,
      showReady = true
    } = {}
  ) {
    if (!form) {
      return [];
    }




    injectOrderValidationStyles();


    clearRequirementMarkers(
      form
    );




    const requirements =
      collectOrderRequirements(
        form
      );




    const hasTrackableFields =
      getScopedMultiSelects(
        form
      ).length > 0 ||
      [
        ...form.querySelectorAll(
          "input[required], select[required], textarea[required]"
        )
      ]
        .some(
          control =>
            isRelevantNativeControl(
              control,
              form
            )
        );




    if (!hasTrackableFields) {
      form
        .querySelector(
          ".cloudies-order-checklist"
        )
        ?.remove();




      return requirements;
    }




    const box =
      ensureOrderChecklist(
        form
      );




    if (!box) {
      return requirements;
    }




    if (
      !requirements.length
    ) {
      box.classList.add(
        "is-ready"
      );




      box.innerHTML =
        showReady
          ? `
            <div class="cloudies-order-checklist__title">
              <span aria-hidden="true">✓</span>
              كل البيانات المطلوبة مكتملة — يمكنك إضافة المنتج للسلة
            </div>
          `
          : "";




      if (!showReady) {
        box.remove();
      }




      return requirements;
    }




    box.classList.remove(
      "is-ready"
    );




    requirements.forEach(
      markRequirement
    );




    box.innerHTML = `
      <div class="cloudies-order-checklist__title">
        <span aria-hidden="true">!</span>
        قبل إضافة المنتج للسلة، كمّل المطلوب التالي:
      </div>


      <div class="cloudies-order-checklist__list"></div>
    `;




    const list =
      box.querySelector(
        ".cloudies-order-checklist__list"
      );




    requirements.forEach(
      (item, index) => {
        const button =
          document.createElement(
            "button"
          );




        button.type =
          "button";




        button.className =
          "cloudies-order-checklist__item";




        button.textContent =
          `${index + 1}. ${item.message}`;




        button.addEventListener(
          "click",
          () => {
            item.target
              ?.scrollIntoView?.({
                behavior:
                  "smooth",
                block:
                  "center"
              });




            setTimeout(
              () => {
                item.focus
                  ?.focus?.({
                    preventScroll:
                      true
                  });
              },
              350
            );
          }
        );




        list?.appendChild(
          button
        );
      }
    );




    if (
      focusFirst &&
      requirements[0]
    ) {
      const first =
        requirements[0];




      first.target
        ?.scrollIntoView?.({
          behavior:
            "smooth",
          block:
            "center"
        });




      setTimeout(
        () => {
          first.focus
            ?.focus?.({
              preventScroll:
                true
            });
        },
        350
      );
    }




    return requirements;
  }




  function validateAllMultiSelects(
    form = null
  ) {
    const groups =
      getScopedMultiSelects(
        form
      );




    for (
      const group
      of groups
    ) {
      if (
        typeof group
          .cloudiesValidate ===
          "function" &&
        !group.cloudiesValidate()
      ) {
        return false;
      }
    }




    const needsSummary =
      groups.find(
        group =>
          typeof group
            .cloudiesNeedsSummary ===
            "function" &&
          group.cloudiesNeedsSummary()
      );




    /*
      لا نمنع التكرار لمجرد qty > 1.


      طالما توجد نسخ Native كافية لنفس الصنف
      يتم تسجيل التكرار مباشرة في حقول زد الأصلية.
      نحتاج الملاحظة/الملخص فقط لو التكرار تجاوز
      عدد الـNative slots المتاحة فعلًا.
    */
    if (
      needsSummary &&
      !findSummaryField()
    ) {
      if (
        typeof needsSummary
          .cloudiesShowSummaryError ===
          "function"
      ) {
        needsSummary
          .cloudiesShowSummaryError();
      }




      return false;
    }




    return packageZaffaCount(form || document) <= packageZaffaLimit() && syncSummaryField();
  }




  /* =========================================================
     PRODUCT FORM VALIDATION
     ========================================================= */


  function validateProductForm(
    form = null
  ) {
    const productForm =
      getCurrentProductForm(
        form
      );




    if (!productForm) {
      return true;
    }




    return productForm.checkValidity();
  }




  function scheduleChecklistUpdate(
    form
  ) {
    if (!form) {
      return;
    }




    clearTimeout(
      form.__cloudiesChecklistTimer
    );




    form.__cloudiesChecklistTimer =
      setTimeout(
        () => {
          renderOrderChecklist(
            form,
            {
              focusFirst: false,
              showReady: true
            }
          );
        },
        80
      );
  }




  /* =========================================================
     CART VALIDATION
     ========================================================= */


  function bindCartValidation() {
    if (
      window
        .__cloudiesCartGuardBound
    ) {
      return;
    }




    window
      .__cloudiesCartGuardBound =
      true;




    injectOrderValidationStyles();




    /*
      Live checklist:
      العميل يعرف قبل الضغط على أضف للسلة إيه الناقص وفين.
    */
    [
      "input",
      "change"
    ].forEach(
      eventName => {
        document.addEventListener(
          eventName,
          event => {
            const target =
              event.target instanceof
              Element
                ? event.target
                : null;




            if (!target) {
              return;
            }




            const form =
              getCurrentProductForm(
                target
              );




            if (!form) {
              return;
            }




            scheduleChecklistUpdate(
              form
            );
          },
          true
        );
      }
    );




    window.addEventListener(
      "click",
      event => {
        const target =
          event.target instanceof
          Element
            ? event.target
            : null;




        const button =
          target?.closest(
            '[data-add-to-cart-form="product-form"], #product-form button[type="submit"], button[form="product-form"][type="submit"]'
          );




        if (!button) {
          return;
        }




        const form =
          getCurrentProductForm(
            button
          );




        const multiValid =
          validateAllMultiSelects(
            form
          );




        const formValid =
          validateProductForm(
            form
          );




        if (
          !multiValid ||
          !formValid
        ) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();




          const requirements =
            renderOrderChecklist(
              form,
              {
                focusFirst: true,
                showReady: true
              }
            );




          /*
            لو فيه invalid native غريب غير ظاهر في قائمتنا،
            نخلي المتصفح يوضح آخر سبب كحل احتياطي.
          */
          if (
            !requirements.length &&
            form &&
            !formValid
          ) {
            form.reportValidity();
          }




          return;
        }




        clearRequirementMarkers(
          form
        );




        form
          ?.querySelector(
            ".cloudies-order-checklist"
          )
          ?.remove();




        syncSummaryField();
      },
      true
    );




    window.addEventListener(
      "submit",
      event => {
        if (
          event.target?.id !==
          "product-form"
        ) {
          return;
        }




        const form =
          getCurrentProductForm(
            event.target
          );




        const multiValid =
          validateAllMultiSelects(
            form
          );




        const formValid =
          validateProductForm(
            form
          );




        if (
          !multiValid ||
          !formValid
        ) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();




          renderOrderChecklist(
            form,
            {
              focusFirst: true,
              showReady: true
            }
          );




          return;
        }




        clearRequirementMarkers(
          form
        );




        form
          ?.querySelector(
            ".cloudies-order-checklist"
          )
          ?.remove();




        syncSummaryField();
      },
      true
    );




    /*
      أول تحميل: اعرض للعميل المطلوب من البداية لو المنتج فيه حقول مطلوبة.
    */
    const firstForm =
      getCurrentProductForm();




    if (firstForm) {
      setTimeout(
        () => {
          renderOrderChecklist(
            firstForm,
            {
              focusFirst: false,
              showReady: true
            }
          );
        },
        550
      );
    }
  }




  /* =========================================================
     OUTSIDE CLICK
     ========================================================= */


  function bindOutsideClick() {
    if (
      document
        .documentElement
        .dataset
        .cloudiesRepeatOutside ===
      "1"
    ) {
      return;
    }




    document
      .documentElement
      .dataset
      .cloudiesRepeatOutside =
      "1";




    document.addEventListener(
      "click",
      event => {
        document
          .querySelectorAll(
            ".cloudies-ms.is-open"
          )
          .forEach(
            wrapper => {
              if (
                wrapper.contains(
                  event.target
                )
              ) {
                return;
              }




              wrapper.classList.remove(
                "is-open"
              );




              wrapper
                .querySelector(
                  ".cloudies-ms__trigger"
                )
                ?.setAttribute(
                  "aria-expanded",
                  "false"
                );
            }
          );
      }
    );
  }




  /* =========================================================
     QUICK VIEW / OPTIONS POPUP REFRESH
     ========================================================= */


  function bindQuickViewMultiSelectRefresh() {
    if (
      window
        .__cloudiesQuickViewMultiBound
    ) {
      return;
    }




    window
      .__cloudiesQuickViewMultiBound =
      true;




    document.addEventListener(
      "click",
      event => {
        const target =
          event.target instanceof
          Element
            ? event.target
            : null;




        const quickViewButton =
          target?.closest(
            "[data-open-quick-view]"
          );




        if (!quickViewButton) {
          return;
        }




        /*
          البوب أب في زد بيتبني بعد الضغط،
          لذلك الـMulti Select الموجود وقت تحميل الصفحة
          لا يقدر يشوف حقول البوب أب الجديدة.


          نعمل Retry محدود بعد كل فتح للبوب أب،
          بدون MutationObserver وبدون Loop دائم.
        */
        let attempts =
          0;




        const timer =
          setInterval(
            () => {
              injectMultiSelectStyles();


              buildMultiSelects();


              syncSummaryField();




              attempts +=
                1;




              if (
                attempts >=
                24
              ) {
                clearInterval(
                  timer
                );
              }
            },
            250
          );
      },
      true
    );
  }




  /*
    Debug / manual refresh helper.
    آمن ويمكن استدعاؤه يدويًا لو زد أعاد بناء البوب أب.
  */
  window.__cloudiesRefreshMultiSelects =
    function () {
      injectMultiSelectStyles();
      buildMultiSelects();
      syncSummaryField();
    };




  /* =========================================================
     RUN
     ========================================================= */


  function run() {
    injectMultiSelectStyles();
    // V47: initialize product options before independent home/header enhancements.
    buildMultiSelects();
    watchZidFieldRender();
    bindCartValidation();
    bindOutsideClick();
    bindQuickViewMultiSelectRefresh();

    buildNav();


    removeNationalDaySection();


    updateAdditionsCategory();


    initHero();


    fixLinks();


    fixHeaderAccountButtons();


    initProductSlider();
  }




  function start() {
    run();




    /*
      بدون MutationObserver
      لمنع تعليق الموقع أو loops.


      إعادة محاولة محدودة فقط
      لأن بعض عناصر زد تظهر متأخرًا.
    */
    let attempts =
      0;




    const timer =
      setInterval(
        () => {
          run();




          attempts +=
            1;




          if (
            attempts >=
            10
          ) {
            clearInterval(
              timer
            );
          }
        },
        650
      );
  }




  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );
  } else {
    start();
  }


})();






(() => {
  "use strict";


  /* ==========================================
     CLOUDIES — LAZY FADE ON SCROLL
     ========================================== */


  const STYLE_ID = "cloudies-scroll-fade-css";
  const ITEM_CLASS = "cloudies-scroll-fade";
  const SHOW_CLASS = "is-visible";


  /* ==========================================
     CSS
     ========================================== */


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style = document.createElement("style");


    style.id = STYLE_ID;


    style.textContent = `
      .${ITEM_CLASS} {
        opacity: 0;
        transform: translateY(28px);
        transition:
          opacity .75s cubic-bezier(.22,.61,.36,1),
          transform .75s cubic-bezier(.22,.61,.36,1);
        will-change: opacity, transform;
      }


      .${ITEM_CLASS}.${SHOW_CLASS} {
        opacity: 1;
        transform: translateY(0);
      }


      /* حركة أخف للكروت */
      .${ITEM_CLASS}.cloudies-fade-card {
        transform: translateY(20px) scale(.985);
      }


      .${ITEM_CLASS}.cloudies-fade-card.${SHOW_CLASS} {
        transform: translateY(0) scale(1);
      }


      /* الصور */
      .${ITEM_CLASS}.cloudies-fade-image {
        transform: translateY(14px);
      }


      .${ITEM_CLASS}.cloudies-fade-image.${SHOW_CLASS} {
        transform: translateY(0);
      }


      /* الموبايل: حركة أخف */
      @media (max-width: 767px) {
        .${ITEM_CLASS} {
          transform: translateY(18px);
          transition-duration: .6s;
        }


        .${ITEM_CLASS}.cloudies-fade-card {
          transform: translateY(14px) scale(.99);
        }
      }


      /* Accessibility */
      @media (prefers-reduced-motion: reduce) {
        .${ITEM_CLASS} {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `;


    document.head.appendChild(style);
  }




  /* ==========================================
     ELEMENTS WE WANT TO ANIMATE
     ========================================== */


  function getElements() {
    const selectors = [
      /* Sections */
      "main > section",


      /* Home sections */
      ".aigc-latest-products",
      ".aigc-faq",
      ".aigc-testimonials",


      /* Product cards */
      "[data-product-card]",
      ".product-card",


      /* Category cards */
      ".embla__slide",


      /* Product page fields */
      ".custom-field",


      /* Cloudies custom multi select */
      ".cloudies-ms",
      ".cloudies-repeat",


      /* Common content */
      "main h1",
      "main h2",
      "main h3",


      /* Footer */
      "footer"
    ];


    return [
      ...document.querySelectorAll(
        selectors.join(",")
      )
    ];
  }




  /* ==========================================
     ELEMENT FILTER
     ========================================== */


  function shouldSkip(element) {
    if (!element) return true;


    /*
      ما نعملش Fade للحاجات الثابتة
      أو المهمة في التنقل.
    */
    if (
      element.closest("header") ||
      element.closest("#mobile-drawer") ||
      element.closest(
        '[data-add-to-cart-form="product-form"]'
      )
    ) {
      return true;
    }


    if (
      element.classList.contains(ITEM_CLASS)
    ) {
      return true;
    }


    return false;
  }




  /* ==========================================
     OBSERVER
     ========================================== */


  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;


        const element = entry.target;


        element.classList.add(SHOW_CLASS);


        /*
          يظهر مرة واحدة فقط.
          لما العميل يرجع لفوق مش يختفي.
        */
        observer.unobserve(element);
      });
    },
    {
      threshold: 0.08,


      /*
        يبدأ الـfade قبل العنصر يدخل
        الشاشة بالكامل بشوية.
      */
      rootMargin: "0px 0px -45px 0px"
    }
  );




  /* ==========================================
     ADD ANIMATION
     ========================================== */


  function prepareElement(element, index = 0) {
    if (shouldSkip(element)) return;


    element.classList.add(ITEM_CLASS);


    /*
      الكروت تاخد حركة ألطف.
    */
    if (
      element.matches(
        "[data-product-card], .product-card, .embla__slide"
      )
    ) {
      element.classList.add(
        "cloudies-fade-card"
      );
    }


    /*
      Stagger بسيط:
      العناصر تظهر وراء بعضها.
    */
    const delay =
      Math.min(
        (index % 6) * 65,
        325
      );


    element.style.transitionDelay =
      `${delay}ms`;


    observer.observe(element);
  }




  function prepareAll() {
    const elements =
      getElements();


    elements.forEach(
      (element, index) => {
        prepareElement(
          element,
          index
        );
      }
    );
  }




  /* ==========================================
     SHOW ITEMS ALREADY ABOVE VIEWPORT
     ========================================== */


  function revealAboveViewport() {
    document
      .querySelectorAll(
        `.${ITEM_CLASS}`
      )
      .forEach(element => {
        const rect =
          element.getBoundingClientRect();


        if (
          rect.bottom < 0 ||
          rect.top <
            window.innerHeight * 0.88
        ) {
          element.classList.add(
            SHOW_CLASS
          );


          observer.unobserve(
            element
          );
        }
      });
  }




  /* ==========================================
     START
     ========================================== */


  function start() {
    injectStyles();


    prepareAll();


    requestAnimationFrame(
      revealAboveViewport
    );


    /*
      بعض عناصر زد بتظهر متأخر.
      نحاول عدد محدود فقط
      بدون MutationObserver.
    */
    let attempts = 0;


    const timer =
      setInterval(() => {
        prepareAll();


        attempts++;


        if (attempts >= 6) {
          clearInterval(timer);
        }
      }, 800);
  }




  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );
  } else {
    start();
  }


})();






(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — MOBILE PRODUCT SHOWCASE
     Native Swipe + Product Peek + Better Mobile UX
     ========================================================= */


  const STYLE_ID = "cloudies-mobile-products-v2";
  const SECTION_SELECTOR = ".aigc-latest-products";




  /* =========================================================
     CSS
     ========================================================= */


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style = document.createElement("style");
    style.id = STYLE_ID;


    style.textContent = `


      /* =========================================
         DESKTOP
         لا نغير السلايدر الأساسي
         ========================================= */


      .cloudies-mobile-product-hint {
        display: none;
      }




      /* =========================================
         MOBILE PRODUCTS EXPERIENCE
         ========================================= */


      @media (max-width: 767px) {


        .aigc-latest-products {
          overflow: hidden !important;
          padding-top: 34px !important;
          padding-bottom: 38px !important;
        }




        .aigc-latest-products__inner {
          overflow: visible !important;
        }




        /* ---------- HEADER ---------- */


        .aigc-latest-products__head {
          margin-bottom: 12px !important;
          text-align: center !important;
        }




        .aigc-latest-products__badge {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;


          margin-bottom: 8px !important;
          padding: 6px 12px !important;


          border-radius: 999px !important;


          background: #F7F2E9 !important;
          color: #163F3F !important;


          font-size: 11px !important;
          font-weight: 700 !important;
        }




        .aigc-latest-products__title {
          margin: 0 !important;


          color: #163F3F !important;


          font-size: 23px !important;
          line-height: 1.35 !important;
          font-weight: 700 !important;
        }




        .aigc-latest-products__desc {
          max-width: 330px !important;


          margin:
            7px auto
            0 !important;


          color: #727B78 !important;


          font-size: 12px !important;
          line-height: 1.7 !important;
        }




        /* =========================================
           SWIPE HINT
           ========================================= */


        .cloudies-mobile-product-hint {
          display: flex;


          align-items: center;
          justify-content: space-between;


          gap: 10px;


          width: calc(100% - 4px);


          margin:
            14px auto
            12px;


          padding:
            9px
            12px;


          border:
            1px solid
            rgba(22,63,63,.09);


          border-radius:
            12px;


          background:
            rgba(247,242,233,.78);


          color:
            #163F3F;


          font-size:
            11px;


          transition:
            opacity .35s ease,
            transform .35s ease;
        }




        .cloudies-mobile-product-hint__count {
          display: flex;
          align-items: center;
          gap: 6px;


          font-weight: 700;
        }




        .cloudies-mobile-product-hint__dot {
          width: 7px;
          height: 7px;


          border-radius: 50%;


          background: #B4935A;


          box-shadow:
            0 0 0 4px
            rgba(180,147,90,.12);
        }




        .cloudies-mobile-product-hint__swipe {
          display: flex;
          align-items: center;
          gap: 5px;


          color: #727B78;
        }




        .cloudies-mobile-product-hint__arrow {
          display: inline-block;


          color:
            #163F3F;


          font-size:
            17px;


          animation:
            cloudiesSwipeArrow
            1.25s
            ease-in-out
            infinite;
        }




        .cloudies-mobile-product-hint.is-used {
          opacity: .45;
        }




        @keyframes cloudiesSwipeArrow {


          0%,
          100% {
            transform: translateX(0);
          }


          50% {
            transform: translateX(-5px);
          }


        }




        /* =========================================
           SLIDER
           ========================================= */


        .aigc-latest-products__slider {
          position: relative !important;


          width: 100% !important;


          overflow: visible !important;
        }




        /*
          أهم جزء:
          نخلي الـviewport Native horizontal scroll.
        */


        .aigc-latest-products__viewport {
          display: block !important;


          width: calc(100% + 20px) !important;


          margin-inline:
            -10px !important;


          padding:
            4px
            10px
            18px !important;


          overflow-x:
            auto !important;


          overflow-y:
            hidden !important;


          -webkit-overflow-scrolling:
            touch;


          scroll-snap-type:
            x proximity;


          scroll-behavior:
            smooth;


          overscroll-behavior-x:
            contain;


          touch-action:
            pan-x pan-y;


          scrollbar-width:
            none !important;


          cursor:
            grab;
        }




        .aigc-latest-products__viewport::-webkit-scrollbar {
          display: none !important;
        }




        .aigc-latest-products__viewport:active {
          cursor: grabbing;
        }




        /* =========================================
           TRACK
           ========================================= */


        .aigc-latest-products__track {
          display: flex !important;


          align-items: stretch !important;


          gap: 12px !important;


          width:
            max-content !important;


          min-width:
            100% !important;


          /*
            نلغي translateX الخاص بسلايدر الديسكتوب
            في الموبايل فقط.
          */
          transform:
            none !important;


          transition:
            none !important;
        }




        /* =========================================
           PRODUCT SLIDE
           منتج + جزء من المنتج التالي
           ========================================= */


        .aigc-latest-products__slide {
          flex:
            0 0
            clamp(
              210px,
              62vw,
              260px
            ) !important;


          width:
            clamp(
              210px,
              62vw,
              260px
            ) !important;


          max-width:
            clamp(
              210px,
              62vw,
              260px
            ) !important;


          min-width:
            0 !important;


          scroll-snap-align:
            start;


          scroll-snap-stop:
            normal;
        }




        /* =========================================
           PRODUCT CARD
           ========================================= */


        .aigc-latest-products
        .aigc-card-surface {
          height: 100% !important;


          padding:
            8px !important;


          border:
            1px solid
            rgba(22,63,63,.08) !important;


          border-radius:
            16px !important;


          background:
            #FFFFFF !important;


          box-shadow:
            0 8px 28px
            rgba(13,45,46,.07) !important;


          overflow:
            hidden !important;


          transition:
            transform .25s ease,
            box-shadow .25s ease !important;
        }




        .aigc-latest-products
        .aigc-card-surface:active {
          transform:
            scale(.985) !important;
        }




        /* =========================================
           ZID PRODUCT CARD
           ========================================= */


        .aigc-latest-products
        [data-product-card] {
          gap:
            9px !important;
        }




        /*
          صورة المنتج تبقى هي البطل الأساسي
        */


        .aigc-latest-products
        [data-product-card]
        > a:first-child {
          display: block !important;


          width: 100% !important;
          height: auto !important;


          aspect-ratio:
            1 / 1 !important;


          border-radius:
            12px !important;


          overflow:
            hidden !important;


          background:
            #F7F2E9 !important;
        }




        .aigc-latest-products
        [data-product-card]
        > a:first-child
        img {
          display:
            block !important;


          width:
            100% !important;


          height:
            100% !important;


          aspect-ratio:
            1 / 1 !important;


          object-fit:
            cover !important;


          object-position:
            center !important;


          transition:
            transform
            .45s
            cubic-bezier(.22,.61,.36,1) !important;
        }




        .aigc-latest-products
        [data-product-card]:active
        > a:first-child
        img {
          transform:
            scale(1.035) !important;
        }




        /* =========================================
           TITLE
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        h3 {
          min-height:
            38px !important;


          margin:
            0 !important;


          font-size:
            13px !important;


          line-height:
            1.55 !important;


          font-weight:
            600 !important;


          display:
            -webkit-box !important;


          -webkit-line-clamp:
            2;


          -webkit-box-orient:
            vertical;


          overflow:
            hidden !important;
        }




        /* =========================================
           PRICE
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        p.text-foreground {
          margin:
            0 !important;


          color:
            #163F3F !important;


          font-size:
            14px !important;


          font-weight:
            700 !important;
        }




        /* =========================================
           PRODUCT BUTTON
           ========================================= */


        .aigc-latest-products
        [data-open-quick-view] {
          width:
            100% !important;


          min-height:
            40px !important;


          padding:
            8px
            10px !important;


          border:
            1px solid
            #163F3F !important;


          border-radius:
            10px !important;


          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          font-size:
            11px !important;


          font-weight:
            600 !important;
        }




        /* =========================================
           WISHLIST
           ========================================= */


        .aigc-latest-products
        [data-wishlist-btn] {
          width:
            34px !important;


          height:
            34px !important;


          min-width:
            34px !important;


          padding:
            7px !important;


          border-radius:
            50% !important;


          background:
            rgba(255,255,255,.92) !important;


          color:
            #163F3F !important;


          box-shadow:
            0 5px 16px
            rgba(0,0,0,.09) !important;
        }




        /* =========================================
           DESCRIPTIONS INSIDE CARD
           مش محتاجينها في الكاروسيل
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        p.text-muted {
          display:
            none !important;
        }




        /* =========================================
           OLD CONTROLS
           نخفي الأسهم والنقط على الموبايل
           لأن الـSwipe أوضح وأريح
           ========================================= */


        .aigc-latest-products__nav,
        .aigc-latest-products__dots {
          display:
            none !important;
        }




        /* =========================================
           VIEW ALL PRODUCTS
           ========================================= */


        .aigc-latest-products__more {
          margin-top:
            14px !important;


          padding-inline:
            12px !important;


          text-align:
            center !important;
        }




        .aigc-latest-products__btn {
          display:
            inline-flex !important;


          align-items:
            center !important;


          justify-content:
            center !important;


          gap:
            8px !important;


          width:
            100% !important;


          max-width:
            330px !important;


          min-height:
            48px !important;


          padding:
            11px
            18px !important;


          border:
            1px solid
            #163F3F !important;


          border-radius:
            12px !important;


          background:
            transparent !important;


          color:
            #163F3F !important;


          font-size:
            13px !important;


          font-weight:
            700 !important;
        }




        /* =========================================
           EDGE HINT
           ظل بسيط يقول إن فيه محتوى بعد الكارت
           ========================================= */


        .aigc-latest-products__slider::after {
          content: "";


          position:
            absolute;


          top:
            5px;


          bottom:
            18px;


          left:
            -2px;


          z-index:
            5;


          width:
            18px;


          pointer-events:
            none;


          background:
            linear-gradient(
              to right,
              rgba(255,255,255,.92),
              rgba(255,255,255,0)
            );
        }


      }




      /* =========================================
         VERY SMALL MOBILE
         ========================================= */


      @media (max-width: 360px) {


        .aigc-latest-products__slide {
          flex-basis:
            66vw !important;


          width:
            66vw !important;


          max-width:
            66vw !important;
        }


      }


    `;


    document.head.appendChild(style);
  }




  /* =========================================================
     ADD MOBILE HINT
     ========================================================= */


  function addHint(section) {
    if (
      section.querySelector(
        ".cloudies-mobile-product-hint"
      )
    ) {
      return;
    }


    const slides =
      section.querySelectorAll(
        ".aigc-latest-products__slide"
      );


    if (!slides.length) return;


    const header =
      section.querySelector(
        ".aigc-latest-products__head"
      );


    if (!header) return;


    const hint =
      document.createElement("div");


    hint.className =
      "cloudies-mobile-product-hint";


    hint.setAttribute(
      "aria-hidden",
      "true"
    );


    hint.innerHTML = `
      <span class="cloudies-mobile-product-hint__count">
        <span class="cloudies-mobile-product-hint__dot"></span>
        اكتشف ${slides.length} منتج
      </span>


      <span class="cloudies-mobile-product-hint__swipe">
        اسحب للمزيد
        <span class="cloudies-mobile-product-hint__arrow">←</span>
      </span>
    `;


    header.insertAdjacentElement(
      "afterend",
      hint
    );
  }




  /* =========================================================
     NATIVE SWIPE FIX
     ========================================================= */


  function enableMobileSwipe(section) {
    if (
      section.dataset
        .cloudiesMobileShowcase ===
      "ready"
    ) {
      return;
    }


    const viewport =
      section.querySelector(
        ".aigc-latest-products__viewport"
      );


    const track =
      section.querySelector(
        ".aigc-latest-products__track"
      );


    if (
      !viewport ||
      !track
    ) {
      return;
    }


    section.dataset
      .cloudiesMobileShowcase =
      "ready";




    /*
      مهم:
      نلغي الـtransform القديم على الموبايل.
      الـCSS فيه !important برضه لضمان عدم رجوعه.
    */


    function resetMobileTransform() {
      if (
        window.innerWidth <=
        767
      ) {
        track.style.removeProperty(
          "transform"
        );
      }
    }


    resetMobileTransform();




    /*
      أول Swipe:
      نقلل وضوح الـHint بدل ما يفضل ملفت.
    */


    const hint =
      section.querySelector(
        ".cloudies-mobile-product-hint"
      );


    let used =
      false;


    function markUsed() {
      if (used) return;


      if (
        Math.abs(
          viewport.scrollLeft
        ) < 12
      ) {
        return;
      }


      used =
        true;


      hint?.classList.add(
        "is-used"
      );
    }


    viewport.addEventListener(
      "scroll",
      markUsed,
      {
        passive: true
      }
    );




    /*
      عند تغيير اتجاه الموبايل
      نضمن إن Slider القديم مش يرجع translateX.
    */


    let resizeTimer;


    window.addEventListener(
      "resize",
      () => {
        clearTimeout(
          resizeTimer
        );


        resizeTimer =
          setTimeout(
            resetMobileTransform,
            120
          );
      },
      {
        passive: true
      }
    );
  }




  /* =========================================================
     INIT
     ========================================================= */


  function init() {
    injectStyles();


    document
      .querySelectorAll(
        SECTION_SELECTOR
      )
      .forEach(section => {
        addHint(section);
        enableMobileSwipe(section);
      });
  }




  /*
    عناصر زد ممكن تظهر بعد تحميل الصفحة،
    لذلك Retry محدود بدون MutationObserver.
  */


  function start() {
    init();


    let attempts =
      0;


    const timer =
      setInterval(() => {
        init();


        attempts++;


        if (
          attempts >=
          8
        ) {
          clearInterval(
            timer
          );
        }
      }, 700);
  }




  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );
  } else {
    start();
  }


})();


(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — TESTIMONIALS STABLE CAROUSEL V5
     - Desktop: 3 cards + arrows + counter
     - Tablet: 2 cards + arrows + counter
     - Mobile: native swipe + next-card peek
     - All reviews remain accessible
     - Full review text is shown (no line clamp)
     ========================================================= */


  const STYLE_ID = "cloudies-testimonials-stable-v5";
  const SECTION_SELECTOR = ".aigc-testimonials";


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .cloudies-testimonials-hint,
      .cloudies-testimonials-counter,
      .cloudies-testimonials-progress {
        font-family: "IBM Plex Sans Arabic", sans-serif;
      }


      .aigc-testimonials {
        position: relative !important;
        overflow: hidden !important;
      }


      .aigc-testimonials__inner {
        position: relative !important;
      }


      .aigc-testimonials__title {
        color: #163F3F !important;
        font-weight: 700 !important;
        text-align: center !important;
      }


      .aigc-testimonials__subtitle {
        color: #727B78 !important;
        line-height: 1.75 !important;
        text-align: center !important;
      }


      .aigc-testimonials__slider {
        position: relative !important;
      }


      .aigc-testimonials__viewport {
        overflow-x: auto !important;
        overflow-y: hidden !important;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none !important;
        scroll-behavior: smooth;
        overscroll-behavior-x: contain;
      }


      .aigc-testimonials__viewport::-webkit-scrollbar {
        display: none !important;
      }


      .aigc-testimonials__track {
        display: flex !important;
        align-items: stretch !important;
        width: max-content !important;
        min-width: 100% !important;
        transform: none !important;
        transition: none !important;
      }


      .aigc-testimonials__slide {
        display: block !important;
        flex-shrink: 0 !important;
        height: auto !important;
        opacity: 1 !important;
        visibility: visible !important;
        scroll-snap-align: start;
      }


      .aigc-testimonials__card {
        position: relative !important;
        display: flex !important;
        flex-direction: column !important;
        height: 100% !important;
        padding: 24px !important;
        border: 1px solid rgba(22,63,63,.09) !important;
        border-radius: 18px !important;
        background: #FFFFFF !important;
        box-shadow: 0 10px 32px rgba(13,45,46,.07) !important;
        overflow: hidden !important;
        transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease !important;
      }


      .aigc-testimonials__card::before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #B4935A, #163F3F);
        opacity: .82;
      }


      .aigc-testimonials__quote-mark {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 42px !important;
        height: 42px !important;
        flex: 0 0 42px !important;
        margin-bottom: 10px !important;
        border-radius: 50% !important;
        background: #F7F2E9 !important;
        color: #B4935A !important;
      }


      .aigc-testimonials__quote-mark svg {
        width: 22px !important;
        height: 22px !important;
      }


      .aigc-testimonials__stars {
        display: flex !important;
        align-items: center !important;
        gap: 3px !important;
        margin-bottom: 13px !important;
      }


      .aigc-testimonials__star {
        width: 17px !important;
        height: 17px !important;
        color: #B4935A !important;
      }


      /* Full text: do not hide long reviews */
      .aigc-testimonials__text {
        display: block !important;
        margin: 0 !important;
        color: #34413E !important;
        font-size: 14px !important;
        line-height: 1.9 !important;
        overflow: visible !important;
        max-height: none !important;
        -webkit-line-clamp: unset !important;
        -webkit-box-orient: initial !important;
      }


      .aigc-testimonials__person {
        margin-top: auto !important;
        padding-top: 14px !important;
      }


      .aigc-testimonials__dots {
        display: none !important;
      }


      .cloudies-testimonials-counter {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 64px;
        height: 36px;
        padding: 0 12px;
        border-radius: 999px;
        background: #F7F2E9;
        color: #163F3F;
        font-size: 12px;
        font-weight: 700;
      }


      .cloudies-testimonials-progress {
        width: min(220px, 45vw);
        height: 4px;
        margin: 14px auto 0;
        border-radius: 999px;
        background: rgba(22,63,63,.10);
        overflow: hidden;
      }


      .cloudies-testimonials-progress__bar {
        width: 0%;
        height: 100%;
        border-radius: inherit;
        background: #B4935A;
        transition: width .2s ease;
      }


      .cloudies-testimonials-hint {
        display: none;
      }


      @media (min-width: 768px) {
        .aigc-testimonials {
          padding: 52px 0 !important;
        }


        .aigc-testimonials__inner {
          width: min(1180px, calc(100% - 48px)) !important;
          margin-inline: auto !important;
        }


        .aigc-testimonials__title {
          margin-bottom: 8px !important;
          font-size: 32px !important;
          line-height: 1.3 !important;
        }


        .aigc-testimonials__subtitle {
          max-width: 620px !important;
          margin: 0 auto 28px !important;
          font-size: 14px !important;
        }


        .aigc-testimonials__viewport {
          padding: 8px 4px 18px !important;
          scroll-snap-type: x mandatory;
        }


        .aigc-testimonials__card {
          min-height: 285px !important;
        }


        .aigc-testimonials__card:hover {
          transform: translateY(-5px) !important;
          border-color: rgba(180,147,90,.30) !important;
          box-shadow: 0 17px 42px rgba(13,45,46,.11) !important;
        }


        .aigc-testimonials__nav {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 12px !important;
          margin-top: 10px !important;
        }


        .aigc-testimonials__arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 44px !important;
          height: 44px !important;
          padding: 0 !important;
          border: 1px solid rgba(22,63,63,.15) !important;
          border-radius: 50% !important;
          background: #FFFFFF !important;
          color: #163F3F !important;
          box-shadow: 0 7px 20px rgba(13,45,46,.07) !important;
          cursor: pointer !important;
          transition: background .2s ease, color .2s ease, transform .2s ease !important;
        }


        .aigc-testimonials__arrow:hover {
          background: #163F3F !important;
          color: #FFFFFF !important;
          transform: translateY(-2px) !important;
        }


        .aigc-testimonials__arrow:disabled {
          opacity: .35 !important;
          cursor: default !important;
          transform: none !important;
        }
      }


      @media (max-width: 767px) {
        .aigc-testimonials {
          padding: 34px 0 38px !important;
        }


        .aigc-testimonials__inner {
          width: 100% !important;
          overflow: visible !important;
        }


        .aigc-testimonials__title {
          margin: 0 18px 7px !important;
          font-size: 23px !important;
          line-height: 1.35 !important;
        }


        .aigc-testimonials__subtitle {
          max-width: 330px !important;
          margin: 0 auto 12px !important;
          padding-inline: 16px !important;
          font-size: 12px !important;
        }


        .cloudies-testimonials-hint {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          width: calc(100% - 32px);
          margin: 12px auto 14px;
          padding: 9px 12px;
          border: 1px solid rgba(22,63,63,.08);
          border-radius: 12px;
          background: #F7F2E9;
          color: #163F3F;
          font-size: 11px;
        }


        .cloudies-testimonials-hint__count {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
        }


        .cloudies-testimonials-hint__dot {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          border-radius: 50%;
          background: #B4935A;
          box-shadow: 0 0 0 4px rgba(180,147,90,.12);
        }


        .cloudies-testimonials-hint__swipe {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #727B78;
        }


        .cloudies-testimonials-hint__arrow {
          color: #163F3F;
          font-size: 17px;
          animation: cloudiesTestimonialsSwipe 1.25s ease-in-out infinite;
        }


        @keyframes cloudiesTestimonialsSwipe {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-5px); }
        }


        .aigc-testimonials__viewport {
          width: 100% !important;
          padding: 5px 16px 18px !important;
          scroll-snap-type: x mandatory;
          touch-action: pan-x pan-y;
        }


        .aigc-testimonials__track {
          gap: 12px !important;
        }


        .aigc-testimonials__slide {
          flex: 0 0 min(82vw, 335px) !important;
          width: min(82vw, 335px) !important;
          max-width: min(82vw, 335px) !important;
          min-width: 255px !important;
        }


        .aigc-testimonials__card {
          min-height: 250px !important;
          padding: 20px 18px !important;
          border-radius: 16px !important;
        }


        .aigc-testimonials__quote-mark {
          width: 38px !important;
          height: 38px !important;
          flex-basis: 38px !important;
        }


        .aigc-testimonials__quote-mark svg {
          width: 20px !important;
          height: 20px !important;
        }


        .aigc-testimonials__star {
          width: 16px !important;
          height: 16px !important;
        }


        .aigc-testimonials__text {
          font-size: 13px !important;
          line-height: 1.9 !important;
        }


        .aigc-testimonials__nav {
          display: none !important;
        }


        .cloudies-testimonials-counter {
          display: none !important;
        }


        .cloudies-testimonials-progress {
          width: calc(100% - 96px);
          max-width: 230px;
          margin-top: 7px;
        }
      }


      @media (max-width: 360px) {
        .aigc-testimonials__slide {
          flex-basis: 84vw !important;
          width: 84vw !important;
          max-width: 84vw !important;
          min-width: 240px !important;
        }
      }
    `;


    document.head.appendChild(style);
  }


  function cleanupOldCustomUI(section) {
    section
      .querySelectorAll(
        ".cloudies-testimonials-hint," +
        ".cloudies-testimonials-mobile-hint," +
        ".cloudies-testimonials-counter," +
        ".cloudies-testimonials-progress"
      )
      .forEach(element => element.remove());
  }


  function addMobileHint(section, total) {
    const subtitle = section.querySelector(".aigc-testimonials__subtitle");
    const title = section.querySelector(".aigc-testimonials__title");
    const anchor = subtitle || title;
    if (!anchor) return;


    const hint = document.createElement("div");
    hint.className = "cloudies-testimonials-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML = `
      <span class="cloudies-testimonials-hint__count">
        <span class="cloudies-testimonials-hint__dot"></span>
        ${total} تجارب حقيقية
      </span>
      <span class="cloudies-testimonials-hint__swipe">
        اسحب لقراءة المزيد
        <span class="cloudies-testimonials-hint__arrow">←</span>
      </span>
    `;


    anchor.insertAdjacentElement("afterend", hint);
  }


  function addCounter(section, total) {
    const nav = section.querySelector(".aigc-testimonials__nav");
    if (!nav) return null;


    const counter = document.createElement("span");
    counter.className = "cloudies-testimonials-counter";
    counter.textContent = `1 / ${total}`;


    const next = nav.querySelector("[data-aigc-next]");
    if (next) nav.insertBefore(counter, next);
    else nav.appendChild(counter);


    return counter;
  }


  function addProgress(section) {
    const slider = section.querySelector(".aigc-testimonials__slider");
    if (!slider) return null;


    const progress = document.createElement("div");
    progress.className = "cloudies-testimonials-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = '<div class="cloudies-testimonials-progress__bar"></div>';
    slider.insertAdjacentElement("afterend", progress);


    return progress.querySelector(".cloudies-testimonials-progress__bar");
  }


  function replaceArrowToRemoveOldListeners(button) {
    if (!button || button.dataset.cloudiesFreshArrow === "1") {
      return button;
    }


    const clone = button.cloneNode(true);
    clone.dataset.cloudiesFreshArrow = "1";
    clone.disabled = false;
    button.replaceWith(clone);
    return clone;
  }


  function setupSection(section) {
    if (section.dataset.cloudiesTestimonialsV5 === "ready") return;


    const viewport = section.querySelector(".aigc-testimonials__viewport");
    const track = section.querySelector(".aigc-testimonials__track");
    const slides = [...section.querySelectorAll(".aigc-testimonials__slide")];


    if (!viewport || !track || !slides.length) return;


    section.dataset.cloudiesTestimonialsV5 = "ready";


    cleanupOldCustomUI(section);
    addMobileHint(section, slides.length);


    let prev = section.querySelector("[data-aigc-prev]");
    let next = section.querySelector("[data-aigc-next]");


    prev = replaceArrowToRemoveOldListeners(prev);
    next = replaceArrowToRemoveOldListeners(next);


    const counter = addCounter(section, slides.length);
    const progressBar = addProgress(section);


    let currentIndex = 0;
    let resizeTimer = null;
    let scrollTimer = null;


    function isRtl() {
      return getComputedStyle(section).direction === "rtl";
    }


    function perView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }


    function gapSize() {
      return window.innerWidth >= 768 ? 18 : 12;
    }


    function applyLayout() {
      const gap = gapSize();
      track.style.setProperty("gap", `${gap}px`, "important");
      track.style.setProperty("transform", "none", "important");
      track.style.setProperty("transition", "none", "important");


      if (window.innerWidth >= 768) {
        const pv = perView();
        const usable = Math.max(0, viewport.clientWidth - gap * (pv - 1));
        const width = Math.max(250, usable / pv);


        slides.forEach(slide => {
          slide.style.setProperty("flex-basis", `${width}px`, "important");
          slide.style.setProperty("width", `${width}px`, "important");
          slide.style.setProperty("max-width", `${width}px`, "important");
          slide.style.setProperty("min-width", "0", "important");
          slide.style.setProperty("display", "block", "important");
          slide.style.setProperty("visibility", "visible", "important");
          slide.style.setProperty("opacity", "1", "important");
        });
      } else {
        slides.forEach(slide => {
          slide.style.removeProperty("flex-basis");
          slide.style.removeProperty("width");
          slide.style.removeProperty("max-width");
          slide.style.removeProperty("min-width");
          slide.style.setProperty("display", "block", "important");
          slide.style.setProperty("visibility", "visible", "important");
          slide.style.setProperty("opacity", "1", "important");
        });
      }


      requestAnimationFrame(updateFromScroll);
    }


    function maxStartIndex() {
      return Math.max(0, slides.length - perView());
    }


    function nearestIndex() {
      const viewportRect = viewport.getBoundingClientRect();
      const rtl = isRtl();
      let best = 0;
      let distance = Infinity;


      slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const d = rtl
          ? Math.abs(viewportRect.right - rect.right)
          : Math.abs(rect.left - viewportRect.left);


        if (d < distance) {
          distance = d;
          best = index;
        }
      });


      return best;
    }


    function updateUI() {
      const total = slides.length;
      const maxStart = maxStartIndex();
      currentIndex = Math.max(0, Math.min(currentIndex, total - 1));


      if (counter) {
        const pv = perView();
        const firstVisible = Math.min(currentIndex + 1, total);
        const lastVisible = Math.min(currentIndex + pv, total);


        counter.textContent =
          pv > 1 && lastVisible > firstVisible
            ? `${firstVisible}–${lastVisible} / ${total}`
            : `${firstVisible} / ${total}`;
      }


      if (prev) prev.disabled = currentIndex <= 0;
      if (next) next.disabled = currentIndex >= maxStart;


      if (progressBar) {
        const denominator = Math.max(1, maxStart);
        const progress = total <= perView()
          ? 100
          : Math.min(100, (Math.min(currentIndex, maxStart) / denominator) * 100);
        progressBar.style.width = `${progress}%`;
      }
    }


    function updateFromScroll() {
      currentIndex = nearestIndex();
      updateUI();
    }


    function goTo(index) {
      const maxStart = maxStartIndex();
      const target = Math.max(0, Math.min(index, maxStart));
      currentIndex = target;


      const slide = slides[target];
      if (!slide) return;


      /*
        نحرك سلايدر الآراء أفقيًا فقط.
        ممنوع scrollIntoView هنا لأنه قد يحرك الصفحة رأسيًا
        وينقل المستخدم إلى قسم آراء العملاء.
      */
      const viewportRect = viewport.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();


      const delta = isRtl()
        ? slideRect.right - viewportRect.right
        : slideRect.left - viewportRect.left;


      viewport.scrollBy({
        left: delta,
        behavior: "smooth"
      });


      updateUI();
    }


    if (prev) {
      prev.setAttribute("aria-label", "الرأي السابق");
      prev.addEventListener("click", event => {
        event.preventDefault();
        goTo(currentIndex - 1);
      });
    }


    if (next) {
      next.setAttribute("aria-label", "الرأي التالي");
      next.addEventListener("click", event => {
        event.preventDefault();
        goTo(currentIndex + 1);
      });
    }


    viewport.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(updateFromScroll, 90);
      },
      { passive: true }
    );


    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          /*
            نعيد حساب مقاسات الآراء فقط.
            لا نستدعي goTo أثناء resize حتى لا يحصل أي قفز رأسي
            عندما تتغير أبعاد أقسام المنتجات أو الصور.
          */
          applyLayout();
          currentIndex = Math.min(currentIndex, maxStartIndex());
          updateUI();
        }, 160);
      },
      { passive: true }
    );


    applyLayout();
    updateUI();
  }


  function init() {
    injectStyles();
    document.querySelectorAll(SECTION_SELECTOR).forEach(setupSection);
  }


  function start() {
    init();


    let attempts = 0;
    const timer = setInterval(() => {
      init();
      attempts += 1;
      if (attempts >= 8) clearInterval(timer);
    }, 700);
  }


  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();






(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — DESKTOP PRODUCTS PREMIUM V1
     Desktop only — Mobile remains unchanged
     ========================================================= */


  const STYLE_ID = "cloudies-desktop-products-premium-v1";


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style = document.createElement("style");
    style.id = STYLE_ID;


    style.textContent = `


      /* =====================================================
         DESKTOP ONLY
         ===================================================== */


      @media (min-width: 1024px) {


        /* =========================================
           SECTION
           ========================================= */


        .aigc-latest-products {
          position: relative !important;


          padding-top: 68px !important;
          padding-bottom: 64px !important;


          overflow: hidden !important;


          background:
            linear-gradient(
              180deg,
              #FFFFFF 0%,
              #FBF9F5 100%
            ) !important;
        }




        .aigc-latest-products__inner {
          width:
            min(
              1240px,
              calc(100% - 64px)
            ) !important;


          max-width:
            1240px !important;


          margin-inline:
            auto !important;


          overflow:
            visible !important;
        }




        /* =========================================
           HEADER
           ========================================= */


        .aigc-latest-products__head {
          position: relative !important;


          max-width:
            720px !important;


          margin:
            0 auto
            34px !important;


          text-align:
            center !important;
        }




        .aigc-latest-products__badge {
          display:
            inline-flex !important;


          align-items:
            center !important;


          justify-content:
            center !important;


          min-height:
            32px !important;


          margin-bottom:
            12px !important;


          padding:
            6px 15px !important;


          border:
            1px solid
            rgba(180,147,90,.25) !important;


          border-radius:
            999px !important;


          background:
            rgba(247,242,233,.85) !important;


          color:
            #8D6F3F !important;


          font-size:
            12px !important;


          font-weight:
            700 !important;


          letter-spacing:
            .15px !important;
        }




        .aigc-latest-products__title {
          margin:
            0 !important;


          color:
            #163F3F !important;


          font-size:
            clamp(
              30px,
              2.5vw,
              38px
            ) !important;


          line-height:
            1.3 !important;


          font-weight:
            700 !important;
        }




        .aigc-latest-products__desc {
          max-width:
            580px !important;


          margin:
            10px auto
            0 !important;


          color:
            #727B78 !important;


          font-size:
            14px !important;


          line-height:
            1.85 !important;
        }




        /* =========================================
           DESKTOP INFO
           ========================================= */


        .cloudies-desktop-products-info {
          display:
            flex;


          align-items:
            center;


          justify-content:
            center;


          gap:
            8px;


          width:
            fit-content;


          margin:
            -18px auto
            26px;


          padding:
            7px 13px;


          border-radius:
            999px;


          background:
            rgba(22,63,63,.055);


          color:
            #52615D;


          font-size:
            11px;


          font-weight:
            500;
        }




        .cloudies-desktop-products-info__dot {
          width:
            7px;


          height:
            7px;


          border-radius:
            50%;


          background:
            #B4935A;


          box-shadow:
            0 0 0 4px
            rgba(180,147,90,.10);
        }




        /* =========================================
           SLIDER
           ========================================= */


        .aigc-latest-products__slider {
          position:
            relative !important;


          padding:
            4px 2px
            12px !important;


          overflow:
            visible !important;
        }




        .aigc-latest-products__viewport {
          /*
            4 منتجات في اللاب الكبير.
            السلايدر الأصلي عندك بيقرأ القيمة دي.
          */
          --per-view:
            4 !important;


          padding:
            8px 3px
            22px !important;


          overflow:
            hidden !important;
        }




        .aigc-latest-products__track {
          gap:
            18px !important;
        }




        /* =========================================
           PRODUCT SLIDE
           ========================================= */


        .aigc-latest-products__slide {
          padding:
            2px !important;
        }




        /* =========================================
           CARD
           ========================================= */


        .aigc-latest-products
        .aigc-card-surface {
          height:
            100% !important;


          padding:
            10px !important;


          border:
            1px solid
            rgba(22,63,63,.075) !important;


          border-radius:
            20px !important;


          background:
            #FFFFFF !important;


          box-shadow:
            0 8px 28px
            rgba(13,45,46,.055) !important;


          overflow:
            hidden !important;


          transition:
            transform .32s cubic-bezier(.22,.61,.36,1),
            box-shadow .32s ease,
            border-color .32s ease !important;
        }




        .aigc-latest-products
        .aigc-card-surface:hover {
          transform:
            translateY(-7px) !important;


          border-color:
            rgba(180,147,90,.30) !important;


          box-shadow:
            0 20px 46px
            rgba(13,45,46,.115) !important;
        }




        /* =========================================
           PRODUCT CONTENT
           ========================================= */


        .aigc-latest-products
        [data-product-card] {
          gap:
            12px !important;
        }




        /* =========================================
           PRODUCT IMAGE
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        > a:first-child {
          position:
            relative !important;


          display:
            block !important;


          width:
            100% !important;


          height:
            255px !important;


          border-radius:
            15px !important;


          overflow:
            hidden !important;


          background:
            #F7F2E9 !important;
        }




        .aigc-latest-products
        [data-product-card]
        > a:first-child
        img {
          display:
            block !important;


          width:
            100% !important;


          height:
            100% !important;


          object-fit:
            cover !important;


          object-position:
            center !important;


          transform:
            scale(1.001);


          transition:
            transform
            .6s
            cubic-bezier(.22,.61,.36,1) !important;
        }




        .aigc-latest-products
        .aigc-card-surface:hover
        [data-product-card]
        > a:first-child
        img {
          transform:
            scale(1.045) !important;
        }




        /*
          Gradient بسيط فوق الصورة
          عشان الكارت يبقى أرقى.
        */


        .aigc-latest-products
        [data-product-card]
        > a:first-child::after {
          content:
            "";


          position:
            absolute;


          inset:
            auto 0 0;


          z-index:
            1;


          height:
            34%;


          pointer-events:
            none;


          background:
            linear-gradient(
              to top,
              rgba(13,45,46,.08),
              transparent
            );
        }




        /* =========================================
           WISHLIST
           ========================================= */


        .aigc-latest-products
        [data-wishlist-btn] {
          z-index:
            3 !important;


          width:
            39px !important;


          height:
            39px !important;


          min-width:
            39px !important;


          padding:
            9px !important;


          border:
            1px solid
            rgba(255,255,255,.65) !important;


          border-radius:
            50% !important;


          background:
            rgba(255,255,255,.92) !important;


          color:
            #163F3F !important;


          backdrop-filter:
            blur(10px);


          box-shadow:
            0 5px 18px
            rgba(0,0,0,.11) !important;


          transition:
            transform .2s ease,
            background .2s ease !important;
        }




        .aigc-latest-products
        [data-wishlist-btn]:hover {
          transform:
            scale(1.08) !important;


          background:
            #FFFFFF !important;
        }




        /* =========================================
           PRODUCT BADGES
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        > a:first-child
        > div.absolute.top-4 {
          z-index:
            3 !important;


          top:
            12px !important;


          gap:
            6px !important;
        }




        /* =========================================
           TITLE
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        h3 {
          min-height:
            46px !important;


          margin:
            2px 0
            0 !important;


          color:
            #1D2927 !important;


          font-size:
            15px !important;


          line-height:
            1.55 !important;


          font-weight:
            600 !important;


          display:
            -webkit-box !important;


          -webkit-box-orient:
            vertical;


          -webkit-line-clamp:
            2;


          overflow:
            hidden !important;
        }




        .aigc-latest-products
        [data-product-card]
        h3 a {
          color:
            inherit !important;


          text-decoration:
            none !important;


          transition:
            color .2s ease !important;
        }




        .aigc-latest-products
        .aigc-card-surface:hover
        h3 a {
          color:
            #163F3F !important;
        }




        /* =========================================
           STARS
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        .flex.gap-0\\.5 {
          gap:
            2px !important;
        }




        .aigc-latest-products
        [data-product-card]
        .flex.gap-0\\.5 svg {
          width:
            15px !important;


          height:
            15px !important;


          color:
            #B4935A !important;
        }




        /* =========================================
           PRICE
           ========================================= */


        .aigc-latest-products
        [data-product-card]
        p.text-foreground {
          margin:
            1px 0
            2px !important;


          color:
            #163F3F !important;


          font-size:
            16px !important;


          line-height:
            1.4 !important;


          font-weight:
            700 !important;
        }




        .aigc-latest-products
        [data-product-card]
        p.text-foreground
        .riyal-svg {
          width:
            14px !important;


          height:
            15px !important;
        }




        /*
          نخفي الوصف الطويل داخل Slider.
          الصور + الاسم + السعر أهم للبيع.
        */


        .aigc-latest-products
        [data-product-card]
        p.text-muted {
          display:
            none !important;
        }




        /* =========================================
           CTA BUTTON
           ========================================= */


        .aigc-latest-products
        [data-open-quick-view] {
          width:
            100% !important;


          min-height:
            45px !important;


          margin-top:
            2px !important;


          padding:
            10px 14px !important;


          border:
            1px solid
            #163F3F !important;


          border-radius:
            12px !important;


          background:
            transparent !important;


          color:
            #163F3F !important;


          font-size:
            13px !important;


          font-weight:
            700 !important;


          transition:
            background .22s ease,
            color .22s ease,
            transform .22s ease !important;
        }




        .aigc-latest-products
        [data-open-quick-view]:hover {
          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          transform:
            translateY(-1px) !important;
        }




        /* =========================================
           NAV ARROWS
           ========================================= */


        .aigc-latest-products__nav {
          position:
            absolute !important;


          top:
            43% !important;


          z-index:
            15 !important;


          display:
            flex !important;


          align-items:
            center !important;


          justify-content:
            center !important;


          width:
            48px !important;


          height:
            48px !important;


          border:
            1px solid
            rgba(22,63,63,.12) !important;


          border-radius:
            50% !important;


          background:
            rgba(255,255,255,.96) !important;


          color:
            #163F3F !important;


          box-shadow:
            0 10px 30px
            rgba(13,45,46,.13) !important;


          backdrop-filter:
            blur(10px);


          cursor:
            pointer !important;


          transition:
            transform .22s ease,
            background .22s ease,
            color .22s ease,
            opacity .22s ease !important;
        }




        .aigc-latest-products__nav:hover:not(:disabled) {
          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          transform:
            translateY(-2px)
            scale(1.04) !important;
        }




        .aigc-latest-products__nav:disabled {
          opacity:
            .28 !important;


          cursor:
            default !important;


          box-shadow:
            none !important;
        }




        .aigc-latest-products__nav--prev {
          right:
            -22px !important;
        }




        .aigc-latest-products__nav--next {
          left:
            -22px !important;
        }




        /* =========================================
           DOTS
           21 نقطة شكلهم مش Premium
           ========================================= */


        .aigc-latest-products__dots {
          display:
            none !important;
        }




        /* =========================================
           VIEW ALL
           ========================================= */


        .aigc-latest-products__more {
          margin-top:
            24px !important;


          text-align:
            center !important;
        }




        .aigc-latest-products__btn {
          display:
            inline-flex !important;


          align-items:
            center !important;


          justify-content:
            center !important;


          gap:
            9px !important;


          min-width:
            220px !important;


          min-height:
            50px !important;


          padding:
            11px 23px !important;


          border:
            1px solid
            #163F3F !important;


          border-radius:
            999px !important;


          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          font-size:
            13px !important;


          font-weight:
            700 !important;


          box-shadow:
            0 9px 24px
            rgba(22,63,63,.15) !important;


          transition:
            transform .22s ease,
            box-shadow .22s ease,
            background .22s ease !important;
        }




        .aigc-latest-products__btn:hover {
          transform:
            translateY(-2px) !important;


          background:
            #0D2D2E !important;


          box-shadow:
            0 14px 30px
            rgba(22,63,63,.20) !important;
        }




        .aigc-latest-products__arrow {
          transition:
            transform .22s ease !important;
        }




        .aigc-latest-products__btn:hover
        .aigc-latest-products__arrow {
          transform:
            translateX(-4px) !important;
        }


      }




      /* =====================================================
         SMALL LAPTOP
         ===================================================== */


      @media
      (min-width: 1024px)
      and
      (max-width: 1199px) {


        .aigc-latest-products__viewport {
          --per-view:
            3 !important;
        }




        .aigc-latest-products
        [data-product-card]
        > a:first-child {
          height:
            245px !important;
        }




        .aigc-latest-products__inner {
          width:
            calc(100% - 70px) !important;
        }


      }


    `;


    document.head.appendChild(style);
  }




  /* =========================================================
     DESKTOP PRODUCT COUNT
     ========================================================= */


  function addDesktopInfo() {
    document
      .querySelectorAll(
        ".aigc-latest-products"
      )
      .forEach(section => {


        if (
          section.querySelector(
            ".cloudies-desktop-products-info"
          )
        ) {
          return;
        }




        const slides =
          section.querySelectorAll(
            ".aigc-latest-products__slide"
          );




        if (!slides.length) return;




        const header =
          section.querySelector(
            ".aigc-latest-products__head"
          );




        if (!header) return;




        const info =
          document.createElement(
            "div"
          );




        info.className =
          "cloudies-desktop-products-info";




        info.innerHTML = `
          <span class="cloudies-desktop-products-info__dot"></span>
          <span>
            ${slides.length} منتج مختار بعناية
          </span>
        `;




        header.insertAdjacentElement(
          "afterend",
          info
        );


      });
  }




  /* =========================================================
     START
     ========================================================= */


  function init() {
    injectStyles();
    addDesktopInfo();
  }




  function start() {
    init();


    let attempts = 0;


    const timer =
      setInterval(
        () => {
          init();


          attempts++;


          if (
            attempts >=
            6
          ) {
            clearInterval(timer);
          }


        },
        700
      );
  }




  if (
    document.readyState ===
    "loading"
  ) {


    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );


  } else {


    start();


  }


})();






(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — OCCASION PACKAGES PREMIUM
     Mobile + Tablet + Laptop + Desktop
     Uses Zid/Embla original carousel logic
     ========================================================= */


  const SECTION_ID =
    "2eabb4fd-6d14-4185-b911-dcb74eecde97";


  const SECTION_SELECTOR =
    `[section-id="${SECTION_ID}"]`;


  const STYLE_ID =
    "cloudies-occasion-packages-premium-v1";




  /* =========================================================
     CSS
     ========================================================= */


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style =
      document.createElement("style");


    style.id =
      STYLE_ID;


    style.textContent = `


      /* =====================================================
         SECTION
         ===================================================== */


      ${SECTION_SELECTOR}.cloudies-packages-premium {
        position: relative !important;


        overflow: hidden !important;


        padding-top:
          clamp(38px, 5vw, 70px) !important;


        padding-bottom:
          clamp(42px, 5vw, 70px) !important;


        background:
          linear-gradient(
            180deg,
            #FBF9F5 0%,
            #FFFFFF 48%,
            #FBF9F5 100%
          ) !important;
      }




      ${SECTION_SELECTOR}.cloudies-packages-premium::before {
        content: "";


        position: absolute;


        top: -140px;
        right: -140px;


        width: 340px;
        height: 340px;


        border-radius: 50%;


        background:
          radial-gradient(
            circle,
            rgba(180,147,90,.09),
            transparent 68%
          );


        pointer-events: none;
      }




      ${SECTION_SELECTOR}.cloudies-packages-premium
      > .theme-container {
        position: relative;


        z-index: 2;


        width:
          min(
            1240px,
            calc(100% - 32px)
          ) !important;


        max-width:
          1240px !important;


        margin-inline:
          auto !important;
      }




      /* =====================================================
         MAIN WRAPPER
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-products-carousel] {
        gap:
          22px !important;
      }




      /* =====================================================
         HEADER
         ===================================================== */


      ${SECTION_SELECTOR}
      .cloudies-packages-header {
        display: flex;


        align-items: flex-end;


        justify-content: space-between;


        gap: 20px;


        margin-bottom:
          4px;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-heading {
        display: flex;


        flex-direction: column;


        align-items: flex-start;


        gap: 7px;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-eyebrow {
        display: inline-flex;


        align-items: center;


        justify-content: center;


        gap: 7px;


        width: fit-content;


        padding:
          6px 12px;


        border:
          1px solid
          rgba(180,147,90,.24);


        border-radius:
          999px;


        background:
          rgba(247,242,233,.92);


        color:
          #8D6F3F;


        font-size:
          11px;


        line-height:
          1.4;


        font-weight:
          700;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-eyebrow::before {
        content: "";


        width: 6px;
        height: 6px;


        border-radius:
          50%;


        background:
          #B4935A;


        box-shadow:
          0 0 0 4px
          rgba(180,147,90,.11);
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-title {
        margin: 0 !important;


        color:
          #163F3F !important;


        font-size:
          clamp(25px, 2.5vw, 36px) !important;


        line-height:
          1.25 !important;


        font-weight:
          700 !important;


        letter-spacing:
          0 !important;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-subtitle {
        max-width:
          620px;


        margin:
          0;


        color:
          #727B78;


        font-size:
          13px;


        line-height:
          1.8;
      }




      /* =====================================================
         VIEW ALL — DESKTOP
         ===================================================== */


      ${SECTION_SELECTOR}
      .cloudies-packages-desktop-link {
        display: inline-flex !important;


        align-items: center;


        justify-content: center;


        gap: 8px;


        min-height:
          44px;


        padding:
          9px 17px !important;


        border:
          1px solid
          rgba(22,63,63,.15);


        border-radius:
          999px;


        background:
          rgba(255,255,255,.88);


        color:
          #163F3F !important;


        font-size:
          12px !important;


        font-weight:
          700;


        text-decoration:
          none;


        box-shadow:
          0 5px 18px
          rgba(13,45,46,.055);


        transition:
          background .22s ease,
          color .22s ease,
          transform .22s ease,
          box-shadow .22s ease;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-desktop-link:hover {
        background:
          #163F3F;


        color:
          #FFFFFF !important;


        transform:
          translateY(-2px);


        box-shadow:
          0 10px 24px
          rgba(13,45,46,.14);
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-desktop-link svg {
        width:
          18px !important;


        height:
          18px !important;


        transition:
          transform .22s ease;
      }




      ${SECTION_SELECTOR}
      .cloudies-packages-desktop-link:hover svg {
        transform:
          translateX(-3px);
      }




      /* =====================================================
         MOBILE SWIPE HINT
         ===================================================== */


      ${SECTION_SELECTOR}
      .cloudies-packages-mobile-hint {
        display: none;
      }




      /* =====================================================
         EMBLA
         ===================================================== */


      ${SECTION_SELECTOR}
      .products-embla {
        --slide-spacing:
          16px !important;


        --slide-size:
          25% !important;


        position:
          relative !important;


        margin-inline:
          0 !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__viewport {
        padding:
          7px
          3px
          18px !important;


        overflow:
          hidden !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__container {
        align-items:
          stretch !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__slide {
        display:
          flex !important;


        height:
          auto !important;
      }




      /* =====================================================
         PRODUCT CARD
         ===================================================== */


      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card] {
        display:
          flex !important;


        flex-direction:
          column !important;


        width:
          100% !important;


        height:
          100% !important;


        gap:
          11px !important;


        padding:
          9px !important;


        border:
          1px solid
          rgba(22,63,63,.08) !important;


        border-radius:
          19px !important;


        background:
          #FFFFFF !important;


        box-shadow:
          0 8px 28px
          rgba(13,45,46,.055) !important;


        overflow:
          hidden !important;


        transition:
          transform .3s
          cubic-bezier(.22,.61,.36,1),
          box-shadow .3s ease,
          border-color .3s ease !important;
      }




      /* =====================================================
         IMAGE
         ===================================================== */


      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card]
      > a:first-child {
        position:
          relative !important;


        display:
          block !important;


        width:
          100% !important;


        height:
          auto !important;


        aspect-ratio:
          1 / 1 !important;


        border-radius:
          14px !important;


        overflow:
          hidden !important;


        background:
          #F7F2E9 !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card]
      > a:first-child::after {
        content: "";


        position:
          absolute;


        inset:
          auto 0 0;


        z-index:
          1;


        height:
          34%;


        pointer-events:
          none;


        background:
          linear-gradient(
            to top,
            rgba(13,45,46,.08),
            transparent
          );
      }




      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card]
      > a:first-child
      img {
        display:
          block !important;


        width:
          100% !important;


        height:
          100% !important;


        object-fit:
          cover !important;


        object-position:
          center !important;


        transition:
          transform
          .55s
          cubic-bezier(.22,.61,.36,1) !important;
      }




      /* =====================================================
         PRODUCT BADGES
         ===================================================== */


      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card]
      > a:first-child
      > div.absolute.top-4 {
        top:
          11px !important;


        z-index:
          4 !important;


        gap:
          5px !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__slide
      [data-product-card]
      > a:first-child
      > div.absolute.top-4
      > span {
        min-height:
          25px;


        padding:
          4px 8px !important;


        border-radius:
          999px !important;


        font-size:
          10px !important;


        font-weight:
          700 !important;


        box-shadow:
          0 4px 12px
          rgba(0,0,0,.06);
      }




      /* =====================================================
         WISHLIST
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-wishlist-btn] {
        z-index:
          4 !important;


        width:
          37px !important;


        height:
          37px !important;


        min-width:
          37px !important;


        padding:
          8px !important;


        border:
          1px solid
          rgba(255,255,255,.72) !important;


        border-radius:
          50% !important;


        background:
          rgba(255,255,255,.93) !important;


        color:
          #163F3F !important;


        backdrop-filter:
          blur(10px);


        box-shadow:
          0 5px 16px
          rgba(0,0,0,.10) !important;


        transition:
          transform .2s ease,
          background .2s ease !important;
      }




      ${SECTION_SELECTOR}
      [data-wishlist-btn]:active {
        transform:
          scale(.93) !important;
      }




      /* =====================================================
         PRODUCT CONTENT
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > div.flex.flex-1 {
        gap:
          8px !important;


        padding-inline:
          3px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      h3 {
        min-height:
          43px !important;


        margin:
          0 !important;


        color:
          #1D2927 !important;


        font-size:
          14px !important;


        line-height:
          1.55 !important;


        font-weight:
          600 !important;


        display:
          -webkit-box !important;


        -webkit-box-orient:
          vertical;


        -webkit-line-clamp:
          2;


        overflow:
          hidden !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      h3 a {
        color:
          inherit !important;


        text-decoration:
          none !important;
      }




      /* =====================================================
         STARS
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      .flex.gap-0\\.5 {
        gap:
          2px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      .flex.gap-0\\.5
      svg {
        width:
          14px !important;


        height:
          14px !important;


        color:
          #B4935A !important;
      }




      /* =====================================================
         PRICE
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      p.text-foreground {
        margin:
          0 !important;


        color:
          #163F3F !important;


        font-size:
          16px !important;


        line-height:
          1.4 !important;


        font-weight:
          700 !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      .riyal-svg {
        width:
          14px !important;


        height:
          15px !important;
      }




      /* =====================================================
         DESCRIPTION
         Hide inside carousel for cleaner conversion card
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      p.text-muted {
        display:
          none !important;
      }




      /* =====================================================
         QUICK VIEW BUTTON
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-open-quick-view] {
        width:
          100% !important;


        min-height:
          43px !important;


        padding:
          9px 12px !important;


        border:
          1px solid
          #163F3F !important;


        border-radius:
          11px !important;


        background:
          transparent !important;


        color:
          #163F3F !important;


        font-size:
          12px !important;


        font-weight:
          700 !important;


        transition:
          background .2s ease,
          color .2s ease,
          transform .2s ease !important;
      }




      ${SECTION_SELECTOR}
      [data-open-quick-view]:active {
        transform:
          scale(.985) !important;
      }




      /* =====================================================
         ACTION AREA
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > div.mt-auto {
        width:
          100% !important;


        margin-top:
          auto !important;


        padding:
          0 3px
          3px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      > div.mt-auto
      > .w-full {
        width:
          100% !important;
      }




      /* =====================================================
         QUANTITY
         ===================================================== */


      ${SECTION_SELECTOR}
      .qty-input {
        width:
          100% !important;


        min-height:
          43px !important;


        display:
          flex !important;


        align-items:
          center !important;


        justify-content:
          space-between !important;


        border:
          1px solid
          rgba(22,63,63,.14) !important;


        border-radius:
          11px !important;


        background:
          #F9F7F2 !important;


        overflow:
          hidden !important;
      }




      ${SECTION_SELECTOR}
      .qty-input-btn {
        width:
          40px !important;


        height:
          40px !important;


        min-width:
          40px !important;


        color:
          #163F3F !important;


        transition:
          background .18s ease !important;
      }




      ${SECTION_SELECTOR}
      .qty-input-btn:hover {
        background:
          rgba(22,63,63,.07) !important;
      }




      ${SECTION_SELECTOR}
      .qty-input-field {
        flex:
          1 !important;


        min-width:
          0 !important;


        text-align:
          center !important;


        color:
          #163F3F !important;


        font-weight:
          700 !important;


        background:
          transparent !important;
      }




      /* =====================================================
         BOTTOM CONTROLS
         ===================================================== */


      ${SECTION_SELECTOR}
      .cloudies-packages-controls {
        display:
          flex !important;


        align-items:
          center !important;


        gap:
          13px !important;


        margin-top:
          5px !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__progress {
        height:
          4px !important;


        border-radius:
          999px !important;


        background:
          rgba(22,63,63,.09) !important;


        overflow:
          hidden !important;
      }




      ${SECTION_SELECTOR}
      .products-embla__progress-bar {
        height:
          100% !important;


        border-radius:
          999px !important;


        background:
          linear-gradient(
            90deg,
            #163F3F,
            #B4935A
          ) !important;


        transition:
          width .3s ease !important;
      }




      /* =====================================================
         DESKTOP ARROWS
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-carousel-prev],
      ${SECTION_SELECTOR}
      [data-carousel-next] {
        width:
          43px !important;


        height:
          43px !important;


        min-width:
          43px !important;


        padding:
          0 !important;


        border:
          1px solid
          rgba(22,63,63,.12) !important;


        border-radius:
          50% !important;


        background:
          #FFFFFF !important;


        color:
          #163F3F !important;


        box-shadow:
          0 7px 19px
          rgba(13,45,46,.08) !important;


        transition:
          background .2s ease,
          color .2s ease,
          transform .2s ease,
          opacity .2s ease !important;
      }




      ${SECTION_SELECTOR}
      [data-carousel-prev]:hover:not(:disabled),
      ${SECTION_SELECTOR}
      [data-carousel-next]:hover:not(:disabled) {
        background:
          #163F3F !important;


        color:
          #FFFFFF !important;


        transform:
          translateY(-2px);
      }




      ${SECTION_SELECTOR}
      [data-carousel-prev]:disabled,
      ${SECTION_SELECTOR}
      [data-carousel-next]:disabled {
        opacity:
          .28 !important;
      }




      /* =====================================================
         DESKTOP
         ===================================================== */


      @media (min-width: 1024px) {


        ${SECTION_SELECTOR}
        > .theme-container {
          width:
            min(
              1240px,
              calc(100% - 64px)
            ) !important;
        }




        ${SECTION_SELECTOR}
        .products-embla {
          --slide-size:
            25% !important;


          --slide-spacing:
            18px !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__slide
        [data-product-card]:hover {
          transform:
            translateY(-6px) !important;


          border-color:
            rgba(180,147,90,.30) !important;


          box-shadow:
            0 18px 42px
            rgba(13,45,46,.11) !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__slide
        [data-product-card]:hover
        > a:first-child img {
          transform:
            scale(1.045) !important;
        }




        ${SECTION_SELECTOR}
        [data-open-quick-view]:hover {
          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          transform:
            translateY(-1px) !important;
        }




        ${SECTION_SELECTOR}
        [data-wishlist-btn]:hover {
          transform:
            scale(1.08) !important;
        }


      }




      /* =====================================================
         TABLET
         ===================================================== */


      @media
      (min-width: 768px)
      and
      (max-width: 1023px) {


        ${SECTION_SELECTOR}
        > .theme-container {
          width:
            min(
              100% - 40px,
              960px
            ) !important;
        }




        ${SECTION_SELECTOR}
        .products-embla {
          /*
            2 كارت + جزء من الثالث.
            أوضح وأفخم من 3 كروت صغيرة.
          */


          --slide-size:
            45% !important;


          --slide-spacing:
            15px !important;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-title {
          font-size:
            29px !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__slide
        [data-product-card] {
          border-radius:
            17px !important;
        }


      }




      /* =====================================================
         MOBILE
         ===================================================== */


      @media (max-width: 767px) {


        ${SECTION_SELECTOR}.cloudies-packages-premium {
          padding-top:
            38px !important;


          padding-bottom:
            42px !important;
        }




        ${SECTION_SELECTOR}
        > .theme-container {
          width:
            100% !important;


          max-width:
            none !important;
        }




        ${SECTION_SELECTOR}
        [data-products-carousel] {
          gap:
            15px !important;
        }




        /* =========================================
           HEADER MOBILE
           ========================================= */


        ${SECTION_SELECTOR}
        .cloudies-packages-header {
          align-items:
            flex-start;


          margin-inline:
            16px;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-heading {
          width:
            100%;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-eyebrow {
          padding:
            5px 10px;


          font-size:
            10px;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-title {
          font-size:
            24px !important;


          line-height:
            1.35 !important;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-subtitle {
          max-width:
            340px;


          font-size:
            12px;


          line-height:
            1.75;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-desktop-link {
          display:
            none !important;
        }




        /* =========================================
           SWIPE HINT
           ========================================= */


        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint {
          display:
            flex;


          align-items:
            center;


          justify-content:
            space-between;


          gap:
            8px;


          margin:
            0 16px;


          padding:
            9px 11px;


          border:
            1px solid
            rgba(22,63,63,.08);


          border-radius:
            11px;


          background:
            rgba(247,242,233,.88);


          color:
            #163F3F;


          font-size:
            10.5px;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint__count {
          display:
            inline-flex;


          align-items:
            center;


          gap:
            6px;


          font-weight:
            700;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint__dot {
          width:
            6px;


          height:
            6px;


          border-radius:
            50%;


          background:
            #B4935A;


          box-shadow:
            0 0 0 4px
            rgba(180,147,90,.10);
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint__swipe {
          display:
            inline-flex;


          align-items:
            center;


          gap:
            5px;


          color:
            #727B78;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint__arrow {
          color:
            #163F3F;


          font-size:
            16px;


          animation:
            cloudiesPackageSwipe
            1.25s ease-in-out infinite;
        }




        @keyframes cloudiesPackageSwipe {


          0%,
          100% {
            transform:
              translateX(0);
          }


          50% {
            transform:
              translateX(-5px);
          }


        }




        /* =========================================
           EMBLA MOBILE
           ========================================= */


        ${SECTION_SELECTOR}
        .products-embla {
          /*
            منتج واضح + جزء من المنتج التالي.
          */


          --slide-size:
            82% !important;


          --slide-spacing:
            12px !important;


          margin-inline:
            0 !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__viewport {
          padding:
            5px
            16px
            17px !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__slide
        [data-product-card] {
          padding:
            8px !important;


          border-radius:
            16px !important;


          box-shadow:
            0 7px 22px
            rgba(13,45,46,.065) !important;
        }




        ${SECTION_SELECTOR}
        .products-embla__slide
        [data-product-card]
        > a:first-child {
          border-radius:
            12px !important;
        }




        ${SECTION_SELECTOR}
        [data-product-card]
        h3 {
          min-height:
            41px !important;


          font-size:
            13px !important;
        }




        ${SECTION_SELECTOR}
        [data-product-card]
        p.text-foreground {
          font-size:
            15px !important;
        }




        ${SECTION_SELECTOR}
        [data-open-quick-view] {
          min-height:
            41px !important;


          border-radius:
            10px !important;


          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          font-size:
            11px !important;
        }




        ${SECTION_SELECTOR}
        .qty-input {
          min-height:
            41px !important;


          border-radius:
            10px !important;
        }




        /* =========================================
           BOTTOM MOBILE
           ========================================= */


        ${SECTION_SELECTOR}
        .cloudies-packages-controls {
          margin-inline:
            16px;


          gap:
            10px !important;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-link {
          display:
            inline-flex !important;


          align-items:
            center;


          justify-content:
            center;


          gap:
            6px;


          min-height:
            42px;


          padding:
            8px 13px !important;


          border:
            1px solid
            #163F3F;


          border-radius:
            999px;


          background:
            transparent;


          color:
            #163F3F !important;


          font-size:
            11px !important;


          font-weight:
            700;


          white-space:
            nowrap;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-link
        svg {
          width:
            17px !important;


          height:
            17px !important;
        }


      }




      /* =====================================================
         VERY SMALL MOBILE
         ===================================================== */


      @media (max-width: 370px) {


        ${SECTION_SELECTOR}
        .products-embla {
          --slide-size:
            86% !important;
        }




        ${SECTION_SELECTOR}
        .cloudies-packages-mobile-hint {
          font-size:
            10px;
        }


      }


    `;


    document.head.appendChild(style);
  }




  /* =========================================================
     BUILD HEADER
     ========================================================= */


  function upgradeHeader(section) {
    const carousel =
      section.querySelector(
        "[data-products-carousel]"
      );


    if (!carousel) return;




    const originalHeader =
      carousel.querySelector(
        ":scope > div.flex.items-center.justify-between"
      );




    if (!originalHeader) return;




    if (
      originalHeader.classList.contains(
        "cloudies-packages-header"
      )
    ) {
      return;
    }




    originalHeader.classList.add(
      "cloudies-packages-header"
    );




    const title =
      originalHeader.querySelector(
        "h2"
      );




    if (!title) return;




    title.classList.add(
      "cloudies-packages-title"
    );




    /*
      Wrap title in premium heading block.
    */


    const heading =
      document.createElement(
        "div"
      );




    heading.className =
      "cloudies-packages-heading";




    title.parentNode.insertBefore(
      heading,
      title
    );




    heading.appendChild(
      title
    );




    const eyebrow =
      document.createElement(
        "span"
      );




    eyebrow.className =
      "cloudies-packages-eyebrow";




    eyebrow.textContent =
      "اختيارات للمناسبات";




    heading.insertBefore(
      eyebrow,
      title
    );




    const subtitle =
      document.createElement(
        "p"
      );




    subtitle.className =
      "cloudies-packages-subtitle";




    subtitle.textContent =
      "بكجات متكاملة للضيافة والمناسبات، بخيارات تناسب التجمعات الصغيرة والكبيرة.";




    heading.appendChild(
      subtitle
    );




    const desktopLink =
      originalHeader.querySelector(
        "a"
      );




    if (desktopLink) {
      desktopLink.classList.add(
        "cloudies-packages-desktop-link"
      );
    }
  }




  /* =========================================================
     MOBILE HINT
     ========================================================= */


  function addMobileHint(section) {
    if (
      section.querySelector(
        ".cloudies-packages-mobile-hint"
      )
    ) {
      return;
    }




    const carousel =
      section.querySelector(
        "[data-products-carousel]"
      );




    const header =
      section.querySelector(
        ".cloudies-packages-header"
      );




    if (
      !carousel ||
      !header
    ) {
      return;
    }




    const slides =
      carousel.querySelectorAll(
        ".products-embla__slide"
      );




    if (!slides.length) return;




    const hint =
      document.createElement(
        "div"
      );




    hint.className =
      "cloudies-packages-mobile-hint";




    hint.setAttribute(
      "aria-hidden",
      "true"
    );




    hint.innerHTML = `
      <span class="cloudies-packages-mobile-hint__count">
        <span class="cloudies-packages-mobile-hint__dot"></span>
        ${slides.length} بكج للمناسبات
      </span>


      <span class="cloudies-packages-mobile-hint__swipe">
        اسحب للمزيد


        <span class="cloudies-packages-mobile-hint__arrow">
          ←
        </span>
      </span>
    `;




    header.insertAdjacentElement(
      "afterend",
      hint
    );
  }




  /* =========================================================
     BOTTOM CONTROLS
     ========================================================= */


  function upgradeControls(section) {
    const carousel =
      section.querySelector(
        "[data-products-carousel]"
      );




    if (!carousel) return;




    const progress =
      carousel.querySelector(
        ".products-embla__progress"
      );




    if (!progress) return;




    const controls =
      progress.parentElement;




    if (!controls) return;




    controls.classList.add(
      "cloudies-packages-controls"
    );




    /*
      Mobile "عرض المزيد" link.
    */


    const links =
      controls.querySelectorAll(
        "a"
      );




    links.forEach(link => {
      link.classList.add(
        "cloudies-packages-mobile-link"
      );
    });
  }




  /* =========================================================
     SECTION CLASS
     ========================================================= */


  function prepareSection(section) {
    section.classList.add(
      "cloudies-packages-premium"
    );
  }




  /* =========================================================
     INIT
     ========================================================= */


  function init() {
    injectStyles();


    document
      .querySelectorAll(
        SECTION_SELECTOR
      )
      .forEach(section => {
        prepareSection(section);
        upgradeHeader(section);
        addMobileHint(section);
        upgradeControls(section);
      });
  }




  /* =========================================================
     START
     ========================================================= */


  function start() {
    init();


    /*
      Zid sections can finish rendering later.
      Limited retry — no MutationObserver.
    */


    let attempts = 0;


    const timer =
      setInterval(
        () => {
          init();


          attempts++;


          if (
            attempts >= 6
          ) {
            clearInterval(timer);
          }
        },
        700
      );
  }




  if (
    document.readyState ===
    "loading"
  ) {


    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );


  } else {


    start();


  }


})();




(() => {
  "use strict";


  /* =========================================================
     CLOUDIES — SALE TRAYS PREMIUM RESPONSIVE
     Desktop 3 / Tablet 2 / Mobile 1 + peek
     Equal images + Native swipe
     ========================================================= */


  const STYLE_ID = "cloudies-sale-trays-premium-v2";
  const SECTION_SELECTOR = ".aigc-sale-trays";




  /* =========================================================
     CSS
     ========================================================= */


  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style = document.createElement("style");
    style.id = STYLE_ID;


    style.textContent = `


      /* =====================================================
         SECTION
         ===================================================== */


      ${SECTION_SELECTOR} {
        position: relative !important;
        overflow: hidden !important;


        padding-top:
          clamp(42px, 5vw, 68px) !important;


        padding-bottom:
          clamp(44px, 5vw, 68px) !important;


        background:
          linear-gradient(
            180deg,
            #FFFFFF 0%,
            #FBF9F5 100%
          ) !important;
      }




      ${SECTION_SELECTOR}
      .aigc-sale-trays__inner {
        width:
          min(
            1180px,
            calc(100% - 32px)
          ) !important;


        max-width:
          1180px !important;


        margin-inline:
          auto !important;
      }




      /* =====================================================
         HEADER
         ===================================================== */


      ${SECTION_SELECTOR}
      .aigc-sale-trays__head {
        display: flex !important;


        flex-direction: column !important;


        align-items: center !important;


        max-width: 650px !important;


        margin:
          0 auto
          28px !important;


        text-align: center !important;
      }




      ${SECTION_SELECTOR}
      .aigc-sale-trays__badge {
        order: -1;


        display: inline-flex !important;


        align-items: center !important;


        justify-content: center !important;


        margin-bottom:
          10px !important;


        padding:
          6px
          13px !important;


        border:
          1px solid
          rgba(180,147,90,.23) !important;


        border-radius:
          999px !important;


        background:
          #F7F2E9 !important;


        color:
          #8D6F3F !important;


        font-size:
          11px !important;


        font-weight:
          700 !important;
      }




      ${SECTION_SELECTOR}
      .aigc-sale-trays__title {
        margin:
          0 !important;


        color:
          #163F3F !important;


        font-size:
          clamp(
            27px,
            2.4vw,
            36px
          ) !important;


        line-height:
          1.3 !important;


        font-weight:
          700 !important;
      }




      ${SECTION_SELECTOR}
      .aigc-sale-trays__desc {
        max-width:
          520px !important;


        margin:
          8px auto
          0 !important;


        color:
          #727B78 !important;


        font-size:
          13px !important;


        line-height:
          1.8 !important;
      }




      /* =====================================================
         MOBILE / DESKTOP HINT
         ===================================================== */


      .cloudies-sale-trays-hint {
        display: flex;


        align-items: center;


        justify-content: center;


        gap: 8px;


        width:
          fit-content;


        margin:
          -12px auto
          20px;


        padding:
          7px 13px;


        border-radius:
          999px;


        background:
          rgba(22,63,63,.055);


        color:
          #65716E;


        font-size:
          11px;
      }




      .cloudies-sale-trays-hint__dot {
        width: 6px;
        height: 6px;


        border-radius:
          50%;


        background:
          #B4935A;


        box-shadow:
          0 0 0 4px
          rgba(180,147,90,.10);
      }




      /* =====================================================
         GRID -> HORIZONTAL CAROUSEL
         ===================================================== */


      ${SECTION_SELECTOR}
      .aigc-sale-trays__grid {
        display: flex !important;


        align-items: stretch !important;


        gap: 18px !important;


        width: 100% !important;


        padding:
          7px
          2px
          20px !important;


        overflow-x:
          auto !important;


        overflow-y:
          hidden !important;


        -webkit-overflow-scrolling:
          touch;


        scroll-snap-type:
          x proximity;


        scroll-behavior:
          smooth;


        overscroll-behavior-x:
          contain;


        scrollbar-width:
          none !important;


        touch-action:
          pan-x pan-y;
      }




      ${SECTION_SELECTOR}
      .aigc-sale-trays__grid::-webkit-scrollbar {
        display:
          none !important;
      }




      /* =====================================================
         CELL
         Desktop = 3 cards
         ===================================================== */


      ${SECTION_SELECTOR}
      .aigc-sale-trays__cell {
        display: flex !important;


        flex:
          0 0
          calc(
            (100% - 36px) / 3
          ) !important;


        width:
          calc(
            (100% - 36px) / 3
          ) !important;


        min-width:
          0 !important;


        scroll-snap-align:
          start;
      }




      /* =====================================================
         CARD OUTER
         ===================================================== */


      ${SECTION_SELECTOR}
      .aigc-card-surface {
        display: flex !important;


        width:
          100% !important;


        height:
          100% !important;


        padding:
          9px !important;


        border:
          1px solid
          rgba(22,63,63,.08) !important;


        border-radius:
          18px !important;


        background:
          #FFFFFF !important;


        box-shadow:
          0 8px 28px
          rgba(13,45,46,.055) !important;


        overflow:
          hidden !important;


        transition:
          transform .28s ease,
          box-shadow .28s ease,
          border-color .28s ease !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card] {
        display:
          flex !important;


        flex-direction:
          column !important;


        width:
          100% !important;


        height:
          100% !important;


        gap:
          10px !important;
      }




      /* =====================================================
         IMAGE — أهم إصلاح
         كل الصور نفس المقاس
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > a:first-child {
        position:
          relative !important;


        display:
          block !important;


        width:
          100% !important;


        height:
          auto !important;


        aspect-ratio:
          1 / 1 !important;


        flex:
          none !important;


        border-radius:
          13px !important;


        overflow:
          hidden !important;


        background:
          #F7F2E9 !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      > a:first-child
      img {
        position:
          absolute !important;


        inset:
          0 !important;


        display:
          block !important;


        width:
          100% !important;


        height:
          100% !important;


        max-width:
          none !important;


        object-fit:
          cover !important;


        object-position:
          center !important;


        transition:
          transform
          .5s
          cubic-bezier(.22,.61,.36,1) !important;
      }




      /* =====================================================
         WISHLIST
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-wishlist-btn] {
        z-index:
          5 !important;


        width:
          38px !important;


        height:
          38px !important;


        min-width:
          38px !important;


        padding:
          8px !important;


        border:
          1px solid
          rgba(255,255,255,.7) !important;


        border-radius:
          50% !important;


        background:
          rgba(255,255,255,.93) !important;


        color:
          #163F3F !important;


        box-shadow:
          0 5px 16px
          rgba(0,0,0,.10) !important;


        backdrop-filter:
          blur(9px);
      }




      /* =====================================================
         BADGES
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > a:first-child
      > div.absolute.top-4 {
        top:
          10px !important;


        z-index:
          5 !important;


        gap:
          5px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      > a:first-child
      > div.absolute.top-4
      > span {
        padding:
          4px 8px !important;


        border-radius:
          999px !important;


        font-size:
          10px !important;


        font-weight:
          700 !important;
      }




      /* =====================================================
         CONTENT
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > div.flex.flex-1 {
        gap:
          8px !important;


        padding-inline:
          3px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      h3 {
        min-height:
          43px !important;


        margin:
          0 !important;


        color:
          #1D2927 !important;


        font-size:
          14px !important;


        line-height:
          1.55 !important;


        font-weight:
          600 !important;


        display:
          -webkit-box !important;


        -webkit-line-clamp:
          2;


        -webkit-box-orient:
          vertical;


        overflow:
          hidden !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      h3 a {
        color:
          inherit !important;


        text-decoration:
          none !important;
      }




      /* =====================================================
         STARS
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      .flex.gap-0\\.5 {
        gap:
          2px !important;
      }




      ${SECTION_SELECTOR}
      [data-product-card]
      .flex.gap-0\\.5 svg {
        width:
          14px !important;


        height:
          14px !important;


        color:
          #B4935A !important;
      }




      /* =====================================================
         PRICE
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      p.text-foreground {
        margin:
          0 !important;


        color:
          #163F3F !important;


        font-size:
          16px !important;


        font-weight:
          700 !important;
      }




      /* =====================================================
         DESCRIPTION
         نخفيه داخل السلايدر
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      p.text-muted {
        display:
          none !important;
      }




      /* =====================================================
         ACTION AREA
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-product-card]
      > div.mt-auto {
        width:
          100% !important;


        margin-top:
          auto !important;


        padding:
          0 3px
          3px !important;
      }




      ${SECTION_SELECTOR}
      [data-open-quick-view] {
        width:
          100% !important;


        min-height:
          43px !important;


        padding:
          9px
          12px !important;


        border:
          1px solid
          #163F3F !important;


        border-radius:
          10px !important;


        background:
          transparent !important;


        color:
          #163F3F !important;


        font-size:
          12px !important;


        font-weight:
          700 !important;


        transition:
          background .2s ease,
          color .2s ease !important;
      }




      /* =====================================================
         QTY
         ===================================================== */


      ${SECTION_SELECTOR}
      [data-quantity-section] {
        width:
          100% !important;
      }




      ${SECTION_SELECTOR}
      .qty-input {
        width:
          100% !important;


        min-height:
          43px !important;


        border:
          1px solid
          rgba(22,63,63,.14) !important;


        border-radius:
          10px !important;


        background:
          #F8F6F1 !important;
      }




      /* =====================================================
         DESKTOP HOVER
         ===================================================== */


      @media (hover: hover) and (min-width: 1024px) {


        ${SECTION_SELECTOR}
        .aigc-card-surface:hover {
          transform:
            translateY(-6px) !important;


          border-color:
            rgba(180,147,90,.28) !important;


          box-shadow:
            0 17px 40px
            rgba(13,45,46,.105) !important;
        }




        ${SECTION_SELECTOR}
        .aigc-card-surface:hover
        [data-product-card]
        > a:first-child
        img {
          transform:
            scale(1.04) !important;
        }




        ${SECTION_SELECTOR}
        [data-open-quick-view]:hover {
          background:
            #163F3F !important;


          color:
            #FFFFFF !important;
        }


      }




      /* =====================================================
         TABLET
         تقريبًا 2 كارت
         ===================================================== */


      @media
      (min-width: 768px)
      and
      (max-width: 1023px) {


        ${SECTION_SELECTOR}
        .aigc-sale-trays__inner {
          width:
            calc(100% - 40px) !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__grid {
          gap:
            15px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__cell {
          flex-basis:
            calc(
              (100% - 15px) / 2
            ) !important;


          width:
            calc(
              (100% - 15px) / 2
            ) !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__title {
          font-size:
            29px !important;
        }


      }




      /* =====================================================
         MOBILE
         منتج + جزء من التالي
         ===================================================== */


      @media (max-width: 767px) {


        ${SECTION_SELECTOR} {
          padding-top:
            38px !important;


          padding-bottom:
            42px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__inner {
          width:
            100% !important;


          max-width:
            none !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__head {
          align-items:
            flex-start !important;


          margin:
            0 16px
            22px !important;


          text-align:
            right !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__badge {
          margin-bottom:
            8px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__title {
          font-size:
            24px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__desc {
          margin:
            6px 0
            0 !important;


          font-size:
            12px !important;


          text-align:
            right !important;
        }




        .cloudies-sale-trays-hint {
          margin:
            -9px 16px
            14px !important;


          font-size:
            10.5px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__grid {
          gap:
            12px !important;


          padding:
            4px
            16px
            17px !important;


          scroll-snap-type:
            x mandatory;
        }




        ${SECTION_SELECTOR}
        .aigc-sale-trays__cell {
          flex:
            0 0
            78vw !important;


          width:
            78vw !important;


          max-width:
            315px !important;


          min-width:
            245px !important;
        }




        ${SECTION_SELECTOR}
        .aigc-card-surface {
          padding:
            8px !important;


          border-radius:
            16px !important;


          box-shadow:
            0 7px 22px
            rgba(13,45,46,.065) !important;
        }




        ${SECTION_SELECTOR}
        [data-product-card]
        > a:first-child {
          border-radius:
            12px !important;
        }




        ${SECTION_SELECTOR}
        [data-product-card]
        h3 {
          min-height:
            40px !important;


          font-size:
            13px !important;
        }




        ${SECTION_SELECTOR}
        [data-product-card]
        p.text-foreground {
          font-size:
            15px !important;
        }




        ${SECTION_SELECTOR}
        [data-open-quick-view] {
          min-height:
            41px !important;


          background:
            #163F3F !important;


          color:
            #FFFFFF !important;


          font-size:
            11px !important;
        }


      }




      /* =====================================================
         SMALL MOBILE
         ===================================================== */


      @media (max-width: 370px) {


        ${SECTION_SELECTOR}
        .aigc-sale-trays__cell {
          flex-basis:
            82vw !important;


          width:
            82vw !important;


          min-width:
            235px !important;
        }


      }


    `;


    document.head.appendChild(style);
  }




  /* =========================================================
     ADD HINT
     ========================================================= */


  function addHint(section) {
    if (
      section.querySelector(
        ".cloudies-sale-trays-hint"
      )
    ) {
      return;
    }




    const grid =
      section.querySelector(
        ".aigc-sale-trays__grid"
      );




    if (!grid) return;




    const products =
      grid.querySelectorAll(
        ".aigc-sale-trays__cell"
      );




    if (!products.length) return;




    const header =
      section.querySelector(
        ".aigc-sale-trays__head"
      );




    if (!header) return;




    const hint =
      document.createElement("div");




    hint.className =
      "cloudies-sale-trays-hint";




    hint.innerHTML = `
      <span class="cloudies-sale-trays-hint__dot"></span>
      اسحب لاكتشاف المزيد من صواني البيع
    `;




    header.insertAdjacentElement(
      "afterend",
      hint
    );
  }




  /* =========================================================
     INITIAL SCROLL
     ========================================================= */


  function prepareGrid(section) {
    const grid =
      section.querySelector(
        ".aigc-sale-trays__grid"
      );




    if (!grid) return;




    if (
      grid.dataset
        .cloudiesSaleTraysReady ===
      "true"
    ) {
      return;
    }




    grid.dataset
      .cloudiesSaleTraysReady =
      "true";




    /*
      نسيب السحب Native.
      لا transform ولا slider controller.
      ده الأكثر ثباتًا على الموبايل والكمبيوتر.
    */
  }




  /* =========================================================
     INIT
     ========================================================= */


  function init() {
    injectStyles();


    document
      .querySelectorAll(
        SECTION_SELECTOR
      )
      .forEach(section => {


        addHint(section);


        prepareGrid(section);


      });
  }




  /* =========================================================
     START
     ========================================================= */


  function start() {
    init();




    let attempts = 0;




    const timer =
      setInterval(
        () => {


          init();


          attempts++;




          if (
            attempts >=
            6
          ) {
            clearInterval(timer);
          }


        },
        700
      );
  }




  if (
    document.readyState ===
    "loading"
  ) {


    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );


  } else {


    start();


  }


})();


/* =========================================================
   CLOUDIES — FIX CAROUSEL PAGE JUMP
   Fixes Sale Trays + Occasion Packages
   ========================================================= */


(() => {
  "use strict";


  const STYLE_ID = "cloudies-carousel-jump-fix-v1";


  const PACKAGE_SELECTOR =
    '[section-id="2eabb4fd-6d14-4185-b911-dcb74eecde97"]';


  const SALE_SELECTOR =
    ".aigc-sale-trays";


  const TARGET_SELECTOR =
    `${PACKAGE_SELECTOR}, ${SALE_SELECTOR}`;




  /* =========================================================
     CSS STABILITY
     ========================================================= */


  function injectFixStyles() {
    if (document.getElementById(STYLE_ID)) return;


    const style =
      document.createElement("style");


    style.id =
      STYLE_ID;


    style.textContent = `


      /* ==============================================
         منع Browser Scroll Anchoring
         ============================================== */


      ${PACKAGE_SELECTOR},
      ${SALE_SELECTOR} {
        overflow-anchor: none !important;
      }




      ${PACKAGE_SELECTOR} *,
      ${SALE_SELECTOR} * {
        overflow-anchor: none;
      }




      /* ==============================================
         مهم جدًا:
         الأقسام الكبيرة لا تأخذ Lazy Fade Transform
         ============================================== */


      ${PACKAGE_SELECTOR}.cloudies-scroll-fade,
      ${SALE_SELECTOR}.cloudies-scroll-fade {
        opacity: 1 !important;


        transform: none !important;


        transition: none !important;


        transition-delay: 0ms !important;


        will-change: auto !important;
      }




      /* ==============================================
         منع Nested Fade من تحريك الكاروسيل
         ============================================== */


      ${PACKAGE_SELECTOR}
      .cloudies-scroll-fade,


      ${SALE_SELECTOR}
      .cloudies-scroll-fade {
        opacity: 1 !important;


        transition-delay: 0ms !important;


        will-change: auto !important;
      }




      /* العناصر غير Hover لا تتحرك نهائيًا */


      ${PACKAGE_SELECTOR}
      .cloudies-scroll-fade:not(:hover),


      ${SALE_SELECTOR}
      .cloudies-scroll-fade:not(:hover) {
        transform: none !important;
      }




      /* ==============================================
         تثبيت الـCarousel نفسه
         ============================================== */


      ${PACKAGE_SELECTOR}
      .products-embla,


      ${PACKAGE_SELECTOR}
      .products-embla__viewport,


      ${PACKAGE_SELECTOR}
      .products-embla__container,


      ${SALE_SELECTOR}
      .aigc-sale-trays__grid {
        transform: none;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }




      /* ==============================================
         البكجات
         نخلي Hover للكارت فقط
         بدون أي تأثير على الـsection
         ============================================== */


      @media (hover: hover) and (min-width: 1024px) {


        ${PACKAGE_SELECTOR}
        .products-embla__slide {
          transform: none !important;
        }




        ${PACKAGE_SELECTOR}
        .products-embla__slide
        [data-product-card] {
          position: relative;
          transform: translate3d(0,0,0);
        }




        ${PACKAGE_SELECTOR}
        .products-embla__slide
        [data-product-card]:hover {
          transform:
            translate3d(0,-4px,0) !important;
        }




        /* ==============================================
           صواني البيع
           ============================================== */


        ${SALE_SELECTOR}
        .aigc-sale-trays__cell {
          transform: none !important;
        }




        ${SALE_SELECTOR}
        .aigc-card-surface {
          position: relative;
          transform: translate3d(0,0,0);
        }




        ${SALE_SELECTOR}
        .aigc-card-surface:hover {
          transform:
            translate3d(0,-4px,0) !important;
        }


      }




      /* ==============================================
         MOBILE / TABLET
         مفيش Transform Hover نهائيًا
         ============================================== */


      @media (max-width: 1023px) {


        ${PACKAGE_SELECTOR}
        .products-embla__slide,


        ${PACKAGE_SELECTOR}
        [data-product-card],


        ${SALE_SELECTOR}
        .aigc-sale-trays__cell,


        ${SALE_SELECTOR}
        .aigc-card-surface {
          transform: none !important;
        }


      }


    `;


    document.head.appendChild(
      style
    );
  }




  /* =========================================================
     REMOVE OLD FADE STATE
     ========================================================= */


  function cleanupSection(section) {
    if (!section) return;




    /*
      القسم نفسه
    */


    section.classList.remove(
      "cloudies-scroll-fade",
      "cloudies-fade-card",
      "cloudies-fade-image"
    );




    section.style.removeProperty(
      "transition-delay"
    );




    /*
      العناصر الموجودة داخل القسم.


      بنشيل Fade فقط من العناصر اللي ممكن
      تعمل Layout / Transform conflict.
    */


    section
      .querySelectorAll(
        [
          ".products-embla__slide",
          ".aigc-sale-trays__cell",
          "[data-product-card]",
          ".aigc-card-surface",
          "h1",
          "h2",
          "h3"
        ].join(",")
      )
      .forEach(element => {


        element.classList.remove(
          "cloudies-scroll-fade",
          "cloudies-fade-card",
          "cloudies-fade-image"
        );




        element.classList.add(
          "is-visible"
        );




        element.style.removeProperty(
          "transition-delay"
        );


      });
  }




  /* =========================================================
     APPLY
     ========================================================= */


  function fixSections() {
    document
      .querySelectorAll(
        TARGET_SELECTOR
      )
      .forEach(
        cleanupSection
      );
  }




  /* =========================================================
     START
     ========================================================= */


  function start() {
    injectFixStyles();


    fixSections();




    /*
      الـLazy Fade الأصلي عندك بيعمل retries
      بعد تحميل الصفحة.


      لذلك نكرر التنظيف لفترة قصيرة
      وبعدها نتوقف.
    */


    let attempts = 0;


    const timer =
      setInterval(
        () => {


          fixSections();


          attempts += 1;




          if (
            attempts >= 12
          ) {
            clearInterval(
              timer
            );
          }


        },
        700
      );




    /*
      لو المستخدم غيّر حجم الشاشة
    */


    let resizeTimer = null;


    window.addEventListener(
      "resize",
      () => {


        clearTimeout(
          resizeTimer
        );




        resizeTimer =
          setTimeout(
            fixSections,
            120
          );


      },
      {
        passive: true
      }
    );
  }




  if (
    document.readyState ===
    "loading"
  ) {


    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );


  } else {


    start();


  }


})();








/* =========================================================
   CLOUDIES — RESPONSIVE MULTI SELECT LAYOUT FIX
   Mobile + Tablet + Desktop
   - no overlap
   - desktop 2-column option list
   - mobile single-column flow
   ========================================================= */


(() => {
  "use strict";


  const STYLE_ID =
    "cloudies-responsive-multiselect-layout-v2";




  function injectStyles() {
    if (
      document.getElementById(
        STYLE_ID
      )
    ) {
      return;
    }




    const style =
      document.createElement(
        "style"
      );




    style.id =
      STYLE_ID;




    style.textContent = `
      /* =====================================================
         ALL SCREENS — keep opened list inside normal page flow
         ===================================================== */


      .cloudies-ms {
        position: relative !important;
        display: block !important;
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        margin: 16px 0 20px !important;
        overflow: visible !important;
        contain: none !important;
      }


      .cloudies-ms__trigger {
        position: relative !important;
        z-index: 2 !important;
        width: 100% !important;
        margin: 0 !important;
      }


      .cloudies-ms__options {
        position: static !important;
        inset: auto !important;
        z-index: auto !important;
        display: none !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        margin: 8px 0 0 !important;
        padding: 8px !important;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        overscroll-behavior: contain !important;
        -webkit-overflow-scrolling: touch;
        border: 1px solid rgba(22,63,63,.13) !important;
        border-radius: 12px !important;
        background: #FFFFFF !important;
        box-shadow: 0 10px 30px rgba(13,45,46,.09) !important;
      }


      .cloudies-ms.is-open
      .cloudies-ms__options {
        display: block !important;
      }


      .cloudies-ms__option {
        position: relative !important;
        display: grid !important;
        grid-template-columns: minmax(0,1fr) auto !important;
        align-items: center !important;
        gap: 10px !important;
        width: 100% !important;
        min-width: 0 !important;
        min-height: 54px !important;
        padding: 8px !important;
        overflow: hidden !important;
        border: 1px solid transparent !important;
        border-radius: 9px !important;
      }


      .cloudies-ms__option.is-selected {
        border-color: rgba(22,63,63,.12) !important;
        background: #F7F2E9 !important;
      }


      .cloudies-ms__option-main {
        display: flex !important;
        align-items: center !important;
        gap: 9px !important;
        min-width: 0 !important;
        max-width: 100% !important;
        padding: 6px 2px !important;
      }


      .cloudies-ms__option-text {
        display: block !important;
        flex: 1 1 auto !important;
        min-width: 0 !important;
        white-space: normal !important;
        overflow: visible !important;
        text-overflow: initial !important;
        overflow-wrap: anywhere !important;
        word-break: normal !important;
        line-height: 1.55 !important;
      }


      .cloudies-ms__check {
        flex: 0 0 19px !important;
        width: 19px !important;
        height: 19px !important;
      }


      .cloudies-ms__qty {
        display: grid !important;
        grid-template-columns: 32px 36px 32px !important;
        flex: 0 0 auto !important;
        min-width: 100px !important;
        margin: 0 !important;
        overflow: hidden !important;
      }


      .cloudies-ms__qty-btn {
        width: 32px !important;
        height: 34px !important;
      }


      .cloudies-ms__qty-value {
        width: 36px !important;
        height: 34px !important;
      }


      .cloudies-ms__selected {
        position: relative !important;
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 6px !important;
        width: 100% !important;
        margin-top: 9px !important;
        clear: both !important;
      }


      .cloudies-ms__selected:empty {
        display: none !important;
      }


      .cloudies-ms__message {
        position: relative !important;
        display: block !important;
        width: 100% !important;
        margin-top: 7px !important;
        clear: both !important;
      }


      .cloudies-ms + .cloudies-ms {
        margin-top: 18px !important;
      }


      .cloudies-ms ~ .custom-field:not(.cloudies-ms-source) {
        position: relative !important;
        z-index: 1 !important;
      }




      /* =====================================================
         DESKTOP — 2 columns, fewer rows, no overlap
         ===================================================== */


      @media (min-width: 1024px) {
        .cloudies-ms {
          margin: 18px 0 22px !important;
        }


        .cloudies-ms__title {
          font-size: 15px !important;
          margin-bottom: 7px !important;
        }


        .cloudies-ms__info {
          margin-bottom: 10px !important;
          font-size: 12px !important;
        }


        .cloudies-ms__trigger {
          min-height: 56px !important;
          padding: 12px 15px !important;
          border-radius: 10px !important;
          font-size: 14px !important;
        }


        .cloudies-ms__options {
          max-height: 420px !important;
          padding: 10px !important;
          border-radius: 14px !important;
        }


        .cloudies-ms.is-open
        .cloudies-ms__options {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0,1fr)) !important;
          align-items: stretch !important;
          gap: 8px !important;
        }


        .cloudies-ms__option {
          min-height: 60px !important;
          padding: 8px 9px !important;
          border-color: rgba(22,63,63,.07) !important;
          background: #FFFFFF !important;
        }


        .cloudies-ms__option:hover,
        .cloudies-ms__option.is-selected {
          border-color: rgba(180,147,90,.28) !important;
          background: #F7F2E9 !important;
        }


        .cloudies-ms__option-text {
          font-size: 12.5px !important;
        }


        .cloudies-ms__qty {
          grid-template-columns: 34px 38px 34px !important;
          min-width: 106px !important;
        }


        .cloudies-ms__qty-btn {
          width: 34px !important;
          height: 36px !important;
        }


        .cloudies-ms__qty-value {
          width: 38px !important;
          height: 36px !important;
        }
      }




      /* =====================================================
         TABLET
         ===================================================== */


      @media (min-width: 768px) and (max-width: 1023px) {
        .cloudies-ms__options {
          max-height: 380px !important;
        }


        .cloudies-ms__option-text {
          font-size: 13px !important;
        }
      }




      /* =====================================================
         MOBILE
         ===================================================== */


      @media (max-width: 767px) {
        .cloudies-ms {
          margin: 14px 0 18px !important;
        }


        .cloudies-ms__trigger {
          min-height: 54px !important;
          padding: 11px 12px !important;
          border-radius: 10px !important;
          font-size: 13px !important;
        }


        .cloudies-ms__options {
          max-height: min(46vh, 310px) !important;
          padding: 7px !important;
        }


        .cloudies-ms.is-open
        .cloudies-ms__options {
          display: block !important;
        }


        .cloudies-ms__option {
          min-height: 54px !important;
          gap: 8px !important;
          padding: 7px 6px !important;
        }


        .cloudies-ms__option-text {
          font-size: 13px !important;
        }


        .cloudies-ms__qty {
          grid-template-columns: 32px 34px 32px !important;
          min-width: 98px !important;
        }


        .cloudies-ms__qty-btn {
          width: 32px !important;
          height: 34px !important;
        }


        .cloudies-ms__qty-value {
          width: 34px !important;
          height: 34px !important;
        }
      }




      @media (max-width: 390px) {
        .cloudies-ms__option {
          gap: 6px !important;
        }


        .cloudies-ms__qty {
          grid-template-columns: 30px 32px 30px !important;
          min-width: 92px !important;
        }


        .cloudies-ms__qty-btn {
          width: 30px !important;
          height: 32px !important;
        }


        .cloudies-ms__qty-value {
          width: 32px !important;
          height: 32px !important;
        }


        .cloudies-ms__option-text {
          font-size: 12px !important;
        }
      }
    `;




    document.head.appendChild(
      style
    );
  }




  function stabilizeMultiSelects() {
    document
      .querySelectorAll(
        ".cloudies-ms"
      )
      .forEach(
        wrapper => {
          const trigger =
            wrapper.querySelector(
              ".cloudies-ms__trigger"
            );




          const options =
            wrapper.querySelector(
              ".cloudies-ms__options"
            );




          if (
            !trigger ||
            !options
          ) {
            return;
          }




          if (
            wrapper.dataset
              .cloudiesResponsiveLayoutFixed ===
            "1"
          ) {
            return;
          }




          wrapper.dataset
            .cloudiesResponsiveLayoutFixed =
            "1";




          trigger.addEventListener(
            "click",
            () => {
              requestAnimationFrame(
                () => {
                  void wrapper.offsetHeight;
                }
              );
            },
            {
              passive: true
            }
          );
        }
      );
  }




  function init() {
    injectStyles();
    stabilizeMultiSelects();
  }




  function start() {
    init();




    let attempts = 0;




    const timer =
      setInterval(
        () => {
          init();
          attempts += 1;




          if (
            attempts >= 10
          ) {
            clearInterval(
              timer
            );
          }
        },
        650
      );
  }




  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      {
        once: true
      }
    );
  }
  else {
    start();
  }


})();






/* =========================================================
   CLOUDIES — SAFE PRODUCT OPTIONS ROUTING
   يمنع مشاكل الخيارات من Quick View
   ========================================================= */


(() => {
  "use strict";


  const ROOT_FLAG =
    "cloudiesSafeOptionsRouting";


  if (
    document.documentElement.dataset[
      ROOT_FLAG
    ] === "1"
  ) {
    return;
  }


  document.documentElement.dataset[
    ROOT_FLAG
  ] = "1";




  /* =========================================================
     GET PRODUCT URL
     ========================================================= */


  function getProductUrl(button) {
    const card =
      button.closest(
        "[data-product-card]"
      );


    if (!card) {
      return null;
    }




    const productLink =
      card.querySelector(
        'a[href*="/products/"]'
      );




    if (
      !productLink ||
      !productLink.href
    ) {
      return null;
    }




    return productLink.href;
  }




  /* =========================================================
     STOP QUICK VIEW
     ========================================================= */


  document.addEventListener(
    "click",
    event => {


      const target =
        event.target instanceof Element
          ? event.target
          : null;




      const button =
        target?.closest(
          "[data-open-quick-view]"
        );




      if (!button) {
        return;
      }




      const productUrl =
        getProductUrl(
          button
        );




      if (!productUrl) {
        return;
      }




      /*
        مهم:
        نمنع Popup زد من الفتح تمامًا
        عشان الخيارات ما تتبعتش بحالة غير صحيحة.
      */


      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();




      /*
        نفتح صفحة المنتج الأصلية.
      */


      window.location.assign(
        productUrl
      );


    },
    true
  );




  /* =========================================================
     OPTIONAL BUTTON TEXT
     ========================================================= */


  function improveButtons() {


    document
      .querySelectorAll(
        "[data-open-quick-view]"
      )
      .forEach(button => {


        /*
          نغير النص فقط لو الزر خاص بالخيارات.
        */


        const text =
          String(
            button.textContent || ""
          )
            .replace(/\s+/g, " ")
            .trim();




        if (
          /اختر|اختيار|خيارات/i
            .test(text)
        ) {
          button.textContent =
            "اختيار التفاصيل";
        }


      });
  }




  /* =========================================================
     START
     ========================================================= */


  improveButtons();




  /*
    المنتجات ممكن تظهر متأخر في الصفحة.
  */


  let attempts = 0;


  const timer =
    setInterval(
      () => {


        improveButtons();


        attempts += 1;




        if (
          attempts >= 8
        ) {
          clearInterval(
            timer
          );
        }


      },
      700
    );


})();


/* =========================================================
   CLOUDIES — PRODUCT SHAPE PICKER V37
   TRAYS + VASES + REPEAT QUANTITY + IMAGE ZOOM + PER-PRODUCT LIMITS
   ---------------------------------------------------------
   التحكم من لوحة زد:

   أولاً: داخل "تخصيص طلبات المنتج" أضف حقول كتابية حسب احتياج المنتج:
   - صواني الحلى [مجموعة=زواجات] [عدد=5]
   - صواني المالح [مجموعة=زواجات] [عدد=5]
   - صواني الهدية [مجموعة=زواجات] [عدد=2]        (اختياري)
   - الفازات [عدد=4]

   للباقات الاقتصادية استخدم:
   - صواني الحلى [مجموعة=اقتصادية] [عدد=3]
   - صواني المالح [مجموعة=اقتصادية] [عدد=2]

   القيم المدعومة للمجموعة:
   - زواجات / مناسبات  => مكتبة صواني المناسبات والزواجات
   - اقتصادية / برونزية => مكتبة الصواني الاقتصادية

   V37 — لا تحتاج لتعديل المنتجات مرة أخرى للصواني أو الفازات:
   - الكود يدمج حقلي صواني الحلى والمالح تلقائياً في قسم واحد باسم «اختر شكل الصواني»، ويترك الفازات مستقلة.
   - يعرض كل صور المجموعة المناسبة للصواني، وكل صور الفازات المتاحة.
   - قسم الصواني الموحد يطلب 3 تفضيلات مرتبة وتُحفظ نفس الاختيارات للحلى والمالح:
     1) الاختيار الأساسي
     2) البديل الأول
     3) البديل الثاني
   - لو المنتج يحتوي [صور=1] قديم، يتم تجاهله للحلى والمالح والفازات.
   - لو حقل صواني الحلى/المالح يحتوي [عدد=1] بالخطأ، يحاول الكود قراءة العدد الحقيقي
     من حقول الأصناف [مجموعة=حلى]/[مجموعة=مالح] دون الحاجة لتعديل المنتج.
   - عدد الفازات الفعلي يظل مأخوذاً من حقل الفازات نفسه، بينما العميل يختار 3 أشكال تفضيلية فقط.

   ويمكن أيضاً كتابة العدد بشكل طبيعي:
   - 5 صواني حلى
   - 5 صواني مالح
   - 4 فازات هدية

   الكود:
   - يعرض الصور بدل الحقل الكتابي.
   - يسمح بتكرار نفس الشكل أكثر من مرة.
   - يمنع أن يتجاوز مجموع الكميات العدد المحدد.
   - لا يسمح بالإضافة للسلة قبل إكمال العدد بالضبط.
   - يحفظ في حقل زد مثلاً:
       C44 ×3، A26 ×2

   ثانياً: للتحكم في الصور المتاحة لكل منتج (اختياري)
   من "الحقول المخصصة" أضف:
   - إعداد الصواني - المجموعة
       مناسبات / اقتصادية

   - إعداد الصواني - صور الحلى
       الكل
       أو: B66, A26, C26

   - إعداد الصواني - صور المالح
       الكل
       أو: C49, C50, C57

   - إعداد الصواني - صور الهدايا
       الكل
       أو قائمة أكواد

   - إعداد الصواني - الصور
       فلتر عام للصواني عند استخدام حقل "الصواني" فقط

   - إعداد الفازات - الصور
       الكل
       أو: V2, V4, V9

   توافق خلفي:
   - يدعم حقول "عدد أشكال الحلى / المالح" القديمة كحل احتياطي فقط.
   - البرونزية تُعامل تلقائياً كمجموعة اقتصادية.
   ========================================================= */
(() => {
  "use strict";

  const host = String(location.hostname || "").toLowerCase();
  if (host !== "cloudies.co" && host !== "www.cloudies.co") return;

  const IS_PRODUCT = /^\/products\//i.test(location.pathname);
  const IS_CART = /^\/cart(?:\/|$)/i.test(location.pathname);
  if (!IS_PRODUCT && !IS_CART) return;

  const TRAY_LIBRARY = {"economic":{"title":"صواني الباقات الاقتصادية","items":[{"code":"C49","image":cloudiesZidAsset("b8679d209e389cb7153d.svg")},{"code":"C50","image":cloudiesZidAsset("bb19f57849ecf89f2017.svg")},{"code":"C15","image":cloudiesZidAsset("329bbde1dabd61f6c6a2.svg")},{"code":"B64","image":cloudiesZidAsset("2ee95fdfa095ff6683e3.svg")},{"code":"B51","image":cloudiesZidAsset("119ddf1b745f4201da7b.svg")},{"code":"C28","image":cloudiesZidAsset("ca4bd1269727204c1af6.svg")},{"code":"C29","image":cloudiesZidAsset("188499787775d38a3ec2.svg")},{"code":"C30","image":cloudiesZidAsset("379a8f655682c7b4e172.svg")},{"code":"C36","image":cloudiesZidAsset("6588cc283864cefcd55b.svg")},{"code":"C40","image":cloudiesZidAsset("0f0a3fcd37202148817b.svg")},{"code":"C41","image":cloudiesZidAsset("95146ff3485c41053223.svg")},{"code":"B50","image":cloudiesZidAsset("312b17e1a32c15cdf8ec.svg")},{"code":"C7 ابيض","image":cloudiesZidAsset("de756a6c40d470add3cb.svg")},{"code":"C57","image":cloudiesZidAsset("18b3b2f32e9b738a35dc.svg")},{"code":"C58","image":cloudiesZidAsset("5ba9ca51752c589cf9df.svg")},{"code":"C59","image":cloudiesZidAsset("71d2a822b2e8b62cc8c2.svg")},{"code":"A50","image":cloudiesZidAsset("8dd3420e5a1da6c18d1b.svg")},{"code":"A44","image":cloudiesZidAsset("819b29910eb72205f3b6.svg")},{"code":"C12","image":cloudiesZidAsset("fa98350465df8a123702.svg")},{"code":"C14","image":cloudiesZidAsset("6e9bc7d021299224d5a2.svg")},{"code":"A51","image":cloudiesZidAsset("66f32685ec52d932d37d.svg")},{"code":"B63","image":cloudiesZidAsset("f7e208c1cb0d955f43d4.svg")},{"code":"A13 كبير","image":cloudiesZidAsset("20575588cc9b8c4ae16a.svg")},{"code":"A64","image":cloudiesZidAsset("aea83226c7c728487789.svg")},{"code":"Y14 بنفسجي","image":cloudiesZidAsset("b0652dd8eb9a0ad77414.svg")},{"code":"B50 اسود","image":cloudiesZidAsset("5732cc57273829beb478.svg")},{"code":"C38","image":cloudiesZidAsset("d009d809f0bd65c38723.svg")},{"code":"C52","image":cloudiesZidAsset("939e22a4b620a5a275fe.svg")},{"code":"A13-S","image":cloudiesZidAsset("a84fb3d58463a093c906.svg")},{"code":"C7 بيج","image":cloudiesZidAsset("1760843bce75001a7a54.svg")},{"code":"A55","image":cloudiesZidAsset("5f2dcd790b8a3d99ec74.svg")},{"code":"A54","image":cloudiesZidAsset("e54f54fb3a90f5391d78.svg")},{"code":"C19","image":cloudiesZidAsset("b5294bbc599ded61f788.svg")},{"code":"Y14 بني","image":cloudiesZidAsset("32a1624c4af1c9864a03.svg")},{"code":"كرستال كيلو","image":cloudiesZidAsset("647edaaee1883a89b878.svg")},{"code":"A23","image":cloudiesZidAsset("d7a1a273b8384a4f1d3c.svg")},{"code":"A25","image":cloudiesZidAsset("fd85f420c9ca5dda433f.svg")},{"code":"Y14 بينك","image":cloudiesZidAsset("7e0841eeff553a2042d5.svg")},{"code":"C33","image":cloudiesZidAsset("c69e930c00122fcca1cd.svg")}]},"glass":{"title":"صواني الزواجات","items":[{"code":"B66","image":cloudiesZidAsset("f2abfef95e5b18c0557c.svg")},{"code":"A26","image":cloudiesZidAsset("da3193ac88c4a62a0721.svg")},{"code":"C26","image":cloudiesZidAsset("b935be37ee5cbde2365f.svg")},{"code":"C27","image":cloudiesZidAsset("42ab5f058ae49e1b2307.svg")},{"code":"C34","image":cloudiesZidAsset("e665385b8425300b26f5.svg")},{"code":"A49","image":cloudiesZidAsset("4547d199cf3472315b02.svg")},{"code":"A48","image":cloudiesZidAsset("97c532b1e21f045c5243.svg")},{"code":"C45","image":cloudiesZidAsset("ec24b86f1e7e2175d43b.svg")},{"code":"A45","image":cloudiesZidAsset("7dc0d07b47d2197a91e0.svg")},{"code":"A42","image":cloudiesZidAsset("b2b0fdb1aed2d738d4af.svg")},{"code":"A52","image":cloudiesZidAsset("9242b85fd3cd1a4c1421.svg")},{"code":"Y3","image":cloudiesZidAsset("39699c388209a665390d.svg")},{"code":"Y1 وردي","image":cloudiesZidAsset("2e31aa6091e89cbcdbb1.svg")},{"code":"B62","image":cloudiesZidAsset("a137f37d530f47e6a98c.svg")},{"code":"B56","image":cloudiesZidAsset("e70bd0e6e6f38253f205.svg")},{"code":"A32","image":cloudiesZidAsset("d7e68d812f88a18c0f9d.svg")},{"code":"A33","image":cloudiesZidAsset("b005fbea6a285e2ec7b5.svg")},{"code":"A34","image":cloudiesZidAsset("d7231092df0377f6f434.svg")},{"code":"A11","image":cloudiesZidAsset("750f56455f68de2f2d28.svg")},{"code":"A19","image":cloudiesZidAsset("ccb51b99b320a086774f.svg")},{"code":"B29","image":cloudiesZidAsset("f46e003196bd6f62c2f3.svg")},{"code":"A38","image":cloudiesZidAsset("30cabcb187a7cc536402.svg")},{"code":"A47","image":cloudiesZidAsset("3cb069a730ab1206fcb1.svg")},{"code":"Y32 وردي","image":cloudiesZidAsset("2cb7f90fcd07c89cd827.svg")},{"code":"Y32 ابيض","image":cloudiesZidAsset("951203ae09ef587cda03.svg")},{"code":"Y30 ابيض","image":cloudiesZidAsset("201eea684167241b78d0.svg")},{"code":"Y34","image":cloudiesZidAsset("3135284aa3c9e8a6c4ef.svg")},{"code":"Y36","image":cloudiesZidAsset("092a0fb016cfb5643181.svg")},{"code":"C54","image":cloudiesZidAsset("0f100026958045abaf06.svg")},{"code":"C53","image":cloudiesZidAsset("922ce3c8843062004a2b.svg")},{"code":"C56","image":cloudiesZidAsset("f5fe9d1c5ec5a7f3ce44.svg")},{"code":"C48","image":cloudiesZidAsset("4a8ae299b2f79aa12f78.svg")},{"code":"C55","image":cloudiesZidAsset("904956dd4da2536cf351.svg")},{"code":"Y31","image":cloudiesZidAsset("3dcf1e8544bd61be1769.svg")},{"code":"Y35","image":cloudiesZidAsset("fcc805d17d651f9905a1.svg")},{"code":"B52","image":cloudiesZidAsset("a94df8b5a8bca66a143d.svg")},{"code":"Y33 وردي","image":cloudiesZidAsset("b002b7567cb1370b44c0.svg")},{"code":"Y33 اخضر","image":cloudiesZidAsset("a1e77e77c83aefeae80a.svg")},{"code":"B65","image":cloudiesZidAsset("9db575cde9125b931e10.svg")},{"code":"B61","image":cloudiesZidAsset("1263b329b3757550177a.svg")},{"code":"C43 فوق","image":cloudiesZidAsset("50f158d911a617debe1e.svg")},{"code":"C44 قاعدة","image":cloudiesZidAsset("fffbb4d77aeecdd73803.svg")},{"code":"Y28 بينك","image":cloudiesZidAsset("0f41a950f9ece27b2e2c.svg")},{"code":"B57","image":cloudiesZidAsset("1e9e23256d794fe81fe4.svg")},{"code":"C42 قاعدة","image":cloudiesZidAsset("82b525cc7c287194145a.svg")},{"code":"Y28 ابيض","image":cloudiesZidAsset("8538f251c2b40dec9be1.svg")},{"code":"Y1 ابيض","image":cloudiesZidAsset("50eaf78faea72af0019a.svg")},{"code":"C42 فوق","image":cloudiesZidAsset("46f5bc4943851aad69b2.svg")},{"code":"C43 قاعدة","image":cloudiesZidAsset("6a87b33e144b09760b82.svg")},{"code":"A53 وردي","image":cloudiesZidAsset("30cda47ab98dbaba1bb2.svg")},{"code":"كريستال كيلو ونص","image":cloudiesZidAsset("199ffc2609a0e51e8a32.svg")},{"code":"Y28 برتقالي","image":cloudiesZidAsset("1b4a55139c5622e9392f.svg")},{"code":"Y28 بنفسجي","image":cloudiesZidAsset("68d48f2b28eb3d2f9622.svg")},{"code":"C44 فوق","image":cloudiesZidAsset("444cbc22c47a4e5729cb.svg")}]}};
  const VASE_LIBRARY = {"title":"الفازات","items":[{"code":"V2","image":cloudiesZidAsset("08e05c7a18c88d3b0773.svg")},{"code":"V3","image":cloudiesZidAsset("03249aef33ef475e67f1.svg")},{"code":"V4","image":cloudiesZidAsset("a7eba4212a2925e78e44.svg")},{"code":"V5","image":cloudiesZidAsset("0a79b3907d0cee334de3.svg")},{"code":"V6","image":cloudiesZidAsset("f39fb3fcc4122a58c5d9.svg")},{"code":"V7","image":cloudiesZidAsset("61d160b6cb7c110cf0d4.svg")},{"code":"V8","image":cloudiesZidAsset("5a79e28a2f98a8bc3303.svg")},{"code":"V9","image":cloudiesZidAsset("2395a71eaa097a5cb153.svg")},{"code":"V10","image":cloudiesZidAsset("7f73c72f14da9b17bbeb.svg")},{"code":"V11","image":cloudiesZidAsset("c2d2b3e12f6c14daa079.svg")},{"code":"V12","image":cloudiesZidAsset("c6a8b2e45ce9ebb65b36.svg")}]};

  const PICKER = "cloudies-shape-picker-v28";
  const STYLE_ID = "cloudies-shape-picker-v28-css";
  const STORE_KEY = "cloudies:shape-picker:v28";
  const CART_KEY = "cloudies:shape-picker-cart:v28";
  const ADMIN_MARK = "cloudies-shape-admin-v28";
  const STORAGE_MARK = "cloudies-shape-storage-v28";

  const clean = (v = "") => String(v || "").replace(/\s+/g, " ").trim();

  function normalizeDigits(value = "") {
    return String(value || "")
      .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
      .replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
  }

  function normalPath(v = "") {
    try {
      return decodeURIComponent(String(v))
        .replace(/[?#].*$/, "")
        .replace(/\/+$/, "") || "/";
    } catch {
      return String(v).replace(/[?#].*$/, "").replace(/\/+$/, "") || "/";
    }
  }

  function readJSON(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key) || "") || fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function productTitle() {
    return clean(
      document.querySelector("main h1,h1,[data-product-name]")?.textContent || ""
    );
  }

  function productSku() {
    const explicit = document.querySelector("[data-product-sku],[data-sku]");
    const explicitValue = clean(
      explicit?.getAttribute("data-product-sku") ||
      explicit?.getAttribute("data-sku") ||
      explicit?.textContent ||
      ""
    );

    if (/Z\./i.test(explicitValue)) {
      return explicitValue.match(/Z\.[A-Za-z0-9._-]+/i)?.[0] || explicitValue;
    }

    const pageText = clean(
      document.querySelector("main")?.textContent ||
      document.body?.textContent ||
      ""
    );

    return pageText.match(/SKU\s*(Z\.[A-Za-z0-9._-]+)/i)?.[1] || "";
  }

  /* =========================================================
     ADMIN CONFIG
     ========================================================= */

  const ADMIN_LABELS = {
    group:
      /إعداد\s*(?:الصواني|الأشكال)\s*[-–—:]?\s*المجموعة/i,

    sweetCodes:
      /إعداد\s*الصواني\s*[-–—:]?\s*صور\s*(?:الحلى|الحلي|الحالي)/i,

    saltyCodes:
      /إعداد\s*الصواني\s*[-–—:]?\s*صور\s*المالح/i,

    giftCodes:
      /إعداد\s*الصواني\s*[-–—:]?\s*صور\s*(?:الهدايا|الهدية)/i,

    trayCodes:
      /إعداد\s*الصواني\s*[-–—:]?\s*الصور/i,

    vaseCodes:
      /إعداد\s*الفازات\s*[-–—:]?\s*الصور/i,

    oldSweetCount:
      /إعداد\s*الصواني\s*[-–—:]?\s*عدد\s*أشكال\s*(?:الحلى|الحلي|الحالي)/i,

    oldSaltyCount:
      /إعداد\s*الصواني\s*[-–—:]?\s*عدد\s*أشكال\s*المالح/i,

    oldVaseCount:
      /إعداد\s*الفازات\s*[-–—:]?\s*(?:العدد|عدد\s*الأشكال)/i
  };

  function directText(el) {
    if (!el) return "";
    return clean(
      [...el.childNodes]
        .filter(n => n.nodeType === Node.TEXT_NODE)
        .map(n => n.textContent || "")
        .join(" ")
    );
  }

  function safeText(el, max = 520) {
    const text = clean(el?.textContent || "");
    return text.length <= max ? text : "";
  }

  function candidateValueFromLabel(labelEl, regex) {
    if (!labelEl) return null;

    const next = labelEl.nextElementSibling;
    if (next) {
      const value = clean(next.value ?? next.textContent ?? "");
      if (value && !regex.test(value)) {
        return {
          value,
          container: labelEl.parentElement || labelEl
        };
      }
    }

    const parent = labelEl.parentElement;
    if (parent) {
      const children = [...parent.children];
      const index = children.indexOf(labelEl);

      for (let i = index + 1; i < children.length; i++) {
        const value = clean(children[i].value ?? children[i].textContent ?? "");
        if (value && !regex.test(value)) {
          return { value, container: parent };
        }
      }

      const parentText = safeText(parent);
      if (parentText) {
        const stripped = clean(parentText.replace(regex, ""));
        if (stripped && stripped !== parentText) {
          return { value: stripped, container: parent };
        }
      }
    }

    return null;
  }

  function findAdminValue(regex) {
    const selectors = [
      "dt", "th", "label", "strong", "b",
      "[class*='label']", "[class*='title']", "[class*='name']",
      "p", "span", "div"
    ];

    const elements = [
      ...document.querySelectorAll(selectors.join(","))
    ];

    for (const el of elements) {
      if (el.closest(`.${PICKER}`)) continue;

      const own =
        directText(el) ||
        (el.children.length === 0
          ? clean(el.textContent || "")
          : "");

      if (!own || !regex.test(own)) continue;

      const found = candidateValueFromLabel(el, regex);
      if (found?.value) {
        found.container?.classList?.add(ADMIN_MARK);
        return clean(found.value);
      }
    }

    return "";
  }

  function parseSet(value, fallback) {
    const v = clean(value).toLowerCase();

    if (/اقتصاد|برونز|economic|bronze/.test(v)) {
      return "economic";
    }

    if (/مناسبات|زواج|زواجات|زجاج|occasion|wedding|glass/.test(v)) {
      return "glass";
    }

    return fallback;
  }

  function fallbackTraySet() {
    const title = productTitle();

    // الاقتصادية + البرونزية = مكتبة الباقات الاقتصادية.
    if (/اقتصاد|برونز/i.test(title)) {
      return "economic";
    }

    // العائلية/الفضية/الذهبية/البلاتينية/الماسية وغيرها = مناسبات.
    return "glass";
  }

  function canonicalCode(value = "") {
    return clean(value)
      .replace(/\.(?:png|jpe?g|webp)$/i, "")
      .replace(/أبيض|ابيض/gi, "ابيض")
      .replace(/أخضر|اخضر/gi, "اخضر")
      .replace(/بنفسجى/gi, "بنفسجي")
      .replace(/بنى/gi, "بني")
      .replace(/\s*-\s*/g, "-")
      .toUpperCase();
  }

  function parseCodes(value) {
    const v = clean(value);

    if (!v || /^(?:الكل|كل|all|\*)$/i.test(v)) {
      return "all";
    }

    return v
      .split(/[،,;؛|\n\r]+/)
      .map(canonicalCode)
      .filter(Boolean);
  }

  function parseAdminCount(value) {
    const normalized = normalizeDigits(value);
    const match = normalized.match(/\d+/);
    if (!match) return null;

    const n = Number(match[0]);
    if (!Number.isFinite(n)) return null;

    return Math.max(0, Math.min(99, n));
  }

  function readAdminConfig() {
    const fallback = fallbackTraySet();

    const rawGroup = findAdminValue(ADMIN_LABELS.group);

    return {
      traySet: parseSet(rawGroup, fallback),
      sweetCodes: parseCodes(findAdminValue(ADMIN_LABELS.sweetCodes)),
      saltyCodes: parseCodes(findAdminValue(ADMIN_LABELS.saltyCodes)),
      giftCodes: parseCodes(findAdminValue(ADMIN_LABELS.giftCodes)),
      trayCodes: parseCodes(findAdminValue(ADMIN_LABELS.trayCodes)),
      vaseCodes: parseCodes(findAdminValue(ADMIN_LABELS.vaseCodes)),
      oldSweetCount: parseAdminCount(findAdminValue(ADMIN_LABELS.oldSweetCount)),
      oldSaltyCount: parseAdminCount(findAdminValue(ADMIN_LABELS.oldSaltyCount)),
      oldVaseCount: parseAdminCount(findAdminValue(ADMIN_LABELS.oldVaseCount))
    };
  }

  /* =========================================================
     CUSTOMER STORAGE FIELDS
     ========================================================= */

  function fieldTitle(field) {
    const parts = [
      field.querySelector(".custom-field__label")?.textContent,
      field.querySelector(".custom-field__title")?.textContent,
      field.querySelector(".form-label")?.textContent,
      field.querySelector(":scope > label")?.textContent,
      field.querySelector("label")?.textContent
    ].filter(Boolean);

    return clean(parts.join(" "));
  }

  function cleanTitleTags(value) {
    return clean(
      String(value || "")
        .replace(/\[\s*(?:عدد|مجموعة|مكتبة|صور)\s*[:=][^\]]+\]/gi, "")
    );
  }

  function parseFieldCount(title) {
    const normalized = normalizeDigits(title);

    let match = normalized.match(
      /\[\s*عدد\s*[:=]\s*(\d+)\s*\]/i
    );

    if (!match) {
      match = normalized.match(
        /(\d+)\s*(?:صواني|صوانى|صينية|صينيه|فازات|فازة|فازه)/i
      );
    }

    if (!match) {
      match = normalized.match(
        /(?:صواني|صوانى|صينية|صينيه|فازات|فازة|فازه)[^\d]{0,14}(\d+)/i
      );
    }

    if (!match) return null;

    const count = Number(match[1]);
    if (!Number.isFinite(count)) return null;

    return Math.max(0, Math.min(99, count));
  }



  function parseFieldImageCount(title) {
    const normalized =
      normalizeDigits(title);

    const match =
      normalized.match(
        /\[\s*صور\s*[:=]\s*(\d+)\s*\]/i
      );

    if (!match) return null;

    const count =
      Number(match[1]);

    if (!Number.isFinite(count)) {
      return null;
    }

    return Math.max(
      1,
      Math.min(20, count)
    );
  }

  function parseFieldTraySet(title, fallback) {
    const raw =
      clean(title)
        .match(
          /\[\s*مجموعة\s*[:=]\s*([^\]]+)\]/i
        )?.[1] || "";

    return parseSet(
      raw,
      fallback
    );
  }

  function classifyStorageField(title) {
    const t = cleanTitleTags(title);

    // V68: selection details / repeat accounting are NOT vase shape fields.
    // Previously these names generated a second «اختر شكل الفازات» picker.
    if (/CL-ZAFFA-PAIR|CL-VASE-DETAILS/i.test(title) ||
        /تفاصيل\s*كميات\s*الفازات/i.test(t) ||
        /CL-VASE-POOL/i.test(title) ||
        /رسوم\s*تكرار\s*الفازات/i.test(t)) return null;

    if (!t || /إعداد\s*(?:الصواني|الفازات|الأشكال)/i.test(t)) {
      return null;
    }

    if (/(?:صواني|صينية|صينيه|شكل|أشكال).*(?:زفة|زفه)|(?:زفة|زفه).*(?:صواني|صينية|صينيه|شكل|أشكال)/i.test(t)) return "zaffa";
    if (/فاز(?:ات|ة|ه)/i.test(t)) {
      return "vase";
    }

    if (!/(?:صواني|صوانى|صينية|صينيه)/i.test(t)) {
      return null;
    }

    if (/(?:حلى|الحلى|حلي|حالي|حالى|الحالي)/i.test(t)) {
      return "sweet";
    }

    if (/مالح|موالح/i.test(t)) {
      return "salty";
    }

    if (/هدية|هديه|هدايا/i.test(t)) {
      return "gift";
    }

    return "tray";
  }

  function storageFields() {
    let productPath=location.pathname;try{productPath=decodeURIComponent(productPath);}catch(_){}
    if(/زف[هة]/.test(productPath)&&!/باق[هة]|بكج|باكج/.test(productPath))return [];
    return [
      ...document.querySelectorAll(".custom-field")
    ]
      .map((field, index) => {
        const input = field.querySelector(
          'textarea,input[type="text"],input:not([type])'
        );

        if (!input) return null;

        const title = fieldTitle(field);
        const kind = classifyStorageField(title);
        if (!kind) return null;

        return {
          field,
          input,
          title,
          cleanTitle: cleanTitleTags(title),
          kind,
          traySet: parseFieldTraySet(
            title,
            null
          ),
          imageCount: parseFieldImageCount(
            title
          ),
          index
        };
      })
      .filter(Boolean);
  }

  function fallbackCountForKind(kind, admin) {
    if (kind === "sweet" && admin.oldSweetCount != null) {
      return admin.oldSweetCount;
    }

    if (kind === "salty" && admin.oldSaltyCount != null) {
      return admin.oldSaltyCount;
    }

    if (kind === "vase" && admin.oldVaseCount != null) {
      return admin.oldVaseCount;
    }

    return 1;
  }


  function isThreePreferenceKind(kind) {
    return (
      kind === "sweet" ||
      kind === "salty" ||
      kind === "vase"
    );
  }

  function inferGroupedTrayCount(kind) {
    if (
      kind !== "sweet" &&
      kind !== "salty"
    ) {
      return null;
    }

    const groupRegex =
      kind === "sweet"
        ? /\[\s*مجموعة\s*[:=]\s*(?:حلى|حلي|حالي|حالى|الحلى|الحلي|الحالي)\s*\]/i
        : /\[\s*مجموعة\s*[:=]\s*(?:مالح|موالح|المالح)\s*\]/i;

    const counts = [
      ...document.querySelectorAll(".custom-field")
    ]
      .map(field => fieldTitle(field))
      .filter(title => groupRegex.test(title))
      .map(title => parseFieldCount(title))
      .filter(count =>
        Number.isFinite(count) &&
        count > 0
      );

    if (!counts.length) {
      return null;
    }

    // Duplicate option groups often carry the same logical limit.
    // We take the maximum, never the sum.
    return Math.max(...counts);
  }

  function effectiveTrayCountForTarget(
    target,
    admin
  ) {
    const inferred =
      inferGroupedTrayCount(
        target.kind
      );

    if (inferred != null) {
      return inferred;
    }

    return requiredCountForTarget(
      target,
      admin
    );
  }

  function preferenceLabel(rank) {
    if (rank === 1) return "الاختيار الأساسي";
    if (rank === 2) return "البديل الأول";
    if (rank === 3) return "البديل الثاني";
    return `اختيار ${rank}`;
  }

  function requiredCountForTarget(target, admin) {
    const direct = parseFieldCount(target.title);

    if (direct != null) {
      return direct;
    }

    return fallbackCountForKind(target.kind, admin);
  }


  function requiredImageCountForTarget(
    target,
    admin
  ) {
    // V35 rule:
    // Sweet + salty + vases always collect 3 ranked design preferences:
    // primary, first alternative, second alternative.
    // This intentionally overrides old [صور=1] values for sweet, salty and vase fields
    // so products no longer need manual editing.
    if (
      isThreePreferenceKind(
        target.kind
      )
    ) {
      return 3;
    }

    if (
      target.imageCount != null
    ) {
      return target.imageCount;
    }

    return requiredCountForTarget(
      target,
      admin
    );
  }

  function setValue(input, value) {
    if (!input) return;

    const proto =
      input.tagName === "TEXTAREA"
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;

    const descriptor =
      Object.getOwnPropertyDescriptor(proto, "value");

    if (descriptor?.set) {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }

    input.dispatchEvent(
      new Event("input", { bubbles: true })
    );

    input.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  }

  function hideStorageField(target) {
    if (!target?.field || !target?.input) return;

    target.field.classList.add(STORAGE_MARK);
    target.input.required = false;
    target.input.removeAttribute("required");
  }

  /* =========================================================
     LIBRARIES / FILTERING
     ========================================================= */

  function filterItems(items, codes) {
    let result = [...items];

    if (Array.isArray(codes)) {
      const allowed =
        new Set(codes.map(canonicalCode));

      result =
        result.filter(item =>
          allowed.has(canonicalCode(item.code))
        );

      // خطأ في الأكواد لا يكسر صفحة المنتج.
      if (!result.length) {
        console.warn(
          "Cloudies V37: لم يتم العثور على الأكواد المحددة، سيتم عرض المكتبة كاملة."
        );
        result = [...items];
      }
    }

    return result;
  }

  const ZAFFA_PACKAGE_LIBRARY = {title:"أشكال حلى الزفة",items:Object.entries(window.__CLOUDIES_ZAFFA_V57_IMAGES__).map(([code,image])=>({code,image}))};
  function configForTarget(target, admin) {
    if(target.kind==='zaffa')return {library:'zaffa',libraryTitle:ZAFFA_PACKAGE_LIBRARY.title,items:ZAFFA_PACKAGE_LIBRARY.items};
    if (target.kind === "vase") {
      return {
        library: "vases",
        libraryTitle: VASE_LIBRARY.title,
        items: filterItems(
          VASE_LIBRARY.items,
          admin.vaseCodes
        )
      };
    }

    const targetTraySet =
      target.traySet ||
      admin.traySet ||
      "glass";

    const source =
      TRAY_LIBRARY[targetTraySet] ||
      TRAY_LIBRARY.glass;

    let codes = "all";

    if (target.kind === "sweet") {
      codes = admin.sweetCodes;
    } else if (target.kind === "salty") {
      codes = admin.saltyCodes;
    } else if (target.kind === "gift") {
      codes = admin.giftCodes;
    } else {
      codes = admin.trayCodes;
    }

    return {
      library: targetTraySet,
      libraryTitle: source.title,
      items: filterItems(source.items, codes)
    };
  }

  function findLibraryItem(library, code) {
    const wanted = canonicalCode(code);

    if(library==="zaffa")return ZAFFA_PACKAGE_LIBRARY.items.find(item=>canonicalCode(item.code)===wanted)||null;
    if (library === "vases") {
      return VASE_LIBRARY.items.find(
        item => canonicalCode(item.code) === wanted
      ) || null;
    }

    const source =
      TRAY_LIBRARY[library] ||
      TRAY_LIBRARY.glass;

    return source.items.find(
      item => canonicalCode(item.code) === wanted
    ) || null;
  }

  /* =========================================================
     UI
     ========================================================= */

  function pickerTitle(kind) {
    if(kind==="zaffa")return "اختر شكل صواني حلى الزفة";
    if (kind === "trayCombined") {
      return "اختر شكل الصواني";
    }

    if (kind === "sweet") {
      return "اختر أشكال صواني الحالى";
    }

    if (kind === "salty") {
      return "اختر أشكال صواني المالح";
    }

    if (kind === "gift") {
      return "اختر أشكال صواني الهدايا";
    }

    if (kind === "vase") {
      return "اختر أشكال الفازات";
    }

    return "اختر أشكال الصواني";
  }

  function injectCSS() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .${ADMIN_MARK}{
        display:none!important
      }

      .${STORAGE_MARK}{
        position:absolute!important;
        width:1px!important;
        height:1px!important;
        overflow:hidden!important;
        clip-path:inset(50%)!important;
        opacity:0!important;
        pointer-events:none!important;
        margin:0!important;
        padding:0!important
      }

      #product-variants-options .cloudies-old-shape-option-v28{
        display:none!important
      }

      .${PICKER}{
        width:100%;
        max-width:940px;
        margin:18px 0 24px;
        padding:18px;
        border:1px solid rgba(22,63,63,.13);
        border-radius:18px;
        background:#fff;
        box-shadow:0 10px 30px rgba(13,45,46,.055);
        direction:rtl;
        font-family:"IBM Plex Sans Arabic",sans-serif
      }

      .${PICKER}__head{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:12px;
        margin-bottom:6px
      }

      .${PICKER}__title{
        color:#163F3F;
        font-size:17px;
        font-weight:800
      }

      .${PICKER}__counter{
        display:inline-flex;
        align-items:center;
        justify-content:center;
        min-width:68px;
        min-height:32px;
        padding:5px 11px;
        border-radius:999px;
        background:#F7F2E9;
        color:#163F3F;
        font-size:12px;
        font-weight:800;
        white-space:nowrap
      }

      .${PICKER}.is-complete .${PICKER}__counter{
        background:#EAF5EF;
        color:#2E6B50
      }

      .${PICKER}__sub{
        margin:0 0 13px;
        color:#727B78;
        font-size:12px;
        line-height:1.75
      }

      .${PICKER}__library-name{
        color:#B4935A;
        font-weight:800
      }


      .${PICKER}__selected{
        display:none;
        margin:0 0 13px;
        padding:10px;
        border:1px solid rgba(180,147,90,.22);
        border-radius:13px;
        background:#FBF8F2
      }

      .${PICKER}.has-selection .${PICKER}__selected{
        display:block
      }

      .${PICKER}__selected-title{
        margin-bottom:8px;
        color:#8D6F3F;
        font-size:11px;
        font-weight:800
      }

      .${PICKER}__selected-grid{
        display:flex;
        flex-wrap:wrap;
        gap:8px
      }

      .${PICKER}__selected-item{
        display:grid;
        grid-template-columns:54px minmax(0,1fr);
        align-items:center;
        gap:8px;
        min-width:170px;
        padding:6px 8px;
        border:1px solid rgba(22,63,63,.09);
        border-radius:11px;
        background:#fff
      }

      .${PICKER}__selected-item img{
        width:54px;
        height:54px;
        object-fit:contain;
        border-radius:8px;
        background:#F7F2E9
      }

      .${PICKER}__selected-code{
        color:#163F3F;
        font-size:11px;
        font-weight:800;
        overflow-wrap:anywhere
      }

      .${PICKER}__selected-qty{
        margin-top:2px;
        color:#727B78;
        font-size:10px;
        font-weight:700
      }

      .${PICKER}__grid{
        display:grid;
        grid-template-columns:repeat(4,minmax(0,1fr));
        gap:11px;
        max-height:690px;
        padding:4px 5px 12px;
        overflow-y:auto;
        overscroll-behavior:contain;
        scrollbar-width:thin
      }

      .${PICKER}__card{
        position:relative;
        display:flex;
        flex-direction:column;
        min-width:0;
        padding:8px;
        border:1px solid rgba(22,63,63,.12);
        border-radius:15px;
        background:#fff;
        transition:
          transform .18s ease,
          border-color .18s ease,
          box-shadow .18s ease
      }

      .${PICKER}__card.is-selected{
        border-color:#163F3F;
        background:#F8FCFA;
        box-shadow:
          0 0 0 2px rgba(22,63,63,.06),
          0 7px 20px rgba(13,45,46,.07)
      }

      .${PICKER}__image-button{
        display:block;
        width:100%;
        padding:0;
        border:0;
        background:transparent;
        cursor:pointer
      }

      .${PICKER}__image-button img{
        display:block;
        width:100%;
        height:150px;
        object-fit:contain;
        object-position:center;
        border-radius:11px;
        background:#F7F2E9;
        pointer-events:none
      }

      .${PICKER}__code{
        display:flex;
        align-items:center;
        justify-content:center;
        min-height:34px;
        padding:7px 2px 4px;
        color:#344542;
        font-size:11px;
        font-weight:800;
        overflow-wrap:anywhere;
        text-align:center
      }

      .${PICKER}__qty{
        display:grid;
        grid-template-columns:36px 1fr 36px;
        align-items:center;
        margin-top:4px;
        border:1px solid rgba(22,63,63,.14);
        border-radius:10px;
        overflow:hidden;
        background:#fff
      }

      .${PICKER}__qty-btn{
        height:36px;
        padding:0;
        border:0;
        background:#fff;
        color:#163F3F;
        font-size:19px;
        font-weight:800;
        cursor:pointer
      }

      .${PICKER}__qty-btn:hover:not(:disabled){
        background:#F7F2E9
      }

      .${PICKER}__qty-btn:disabled{
        opacity:.30;
        cursor:not-allowed
      }


      .${PICKER}__select-one{
        display:none;
        width:100%;
        min-height:34px;
        margin-top:5px;
        border:1px solid rgba(22,63,63,.18);
        border-radius:9px;
        background:#fff;
        color:#163F3F;
        font:inherit;
        font-size:11px;
        font-weight:800;
        cursor:pointer;
        transition:.18s ease
      }

      .${PICKER}[data-single-design="1"] .${PICKER}__qty,
      .${PICKER}[data-preference-mode="1"] .${PICKER}__qty{
        display:none!important
      }

      .${PICKER}[data-single-design="1"] .${PICKER}__select-one,
      .${PICKER}[data-preference-mode="1"] .${PICKER}__select-one{
        display:flex;
        align-items:center;
        justify-content:center
      }

      .${PICKER}[data-single-design="1"] .${PICKER}__card.is-selected .${PICKER}__select-one,
      .${PICKER}[data-preference-mode="1"] .${PICKER}__card.is-selected .${PICKER}__select-one{
        background:#163F3F;
        color:#fff;
        border-color:#163F3F
      }

      .${PICKER}[data-single-design="1"] .${PICKER}__card.is-selected,
      .${PICKER}[data-preference-mode="1"] .${PICKER}__card.is-selected{
        border-color:#B4935A!important;
        box-shadow:0 0 0 2px rgba(180,147,90,.18)
      }

      .${PICKER}__preference-badge{
        display:none;
        margin-top:5px;
        padding:5px 6px;
        border-radius:8px;
        background:#F7F2E9;
        color:#B4935A;
        font-size:10px;
        font-weight:800;
        text-align:center
      }

      .${PICKER}[data-preference-mode="1"] .${PICKER}__card.is-selected .${PICKER}__preference-badge{
        display:block
      }

      .${PICKER}__qty-value{
        display:flex;
        align-items:center;
        justify-content:center;
        height:36px;
        border-inline:1px solid rgba(22,63,63,.10);
        color:#1D2927;
        font-size:12px;
        font-weight:800
      }

      .${PICKER}__error{
        display:none;
        margin-top:10px;
        padding:10px 12px;
        border-radius:10px;
        background:#FFF3F1;
        color:#B42318;
        font-size:12px;
        line-height:1.65;
        font-weight:700
      }

      .${PICKER}.is-invalid .${PICKER}__error{
        display:block
      }

      .cloudies-cart-shapes-v28{
        width:100%;
        margin-top:10px;
        padding:10px;
        border:1px solid rgba(22,63,63,.10);
        border-radius:12px;
        background:rgba(247,242,233,.68)
      }

      .cloudies-cart-shapes-v28__group + .cloudies-cart-shapes-v28__group{
        margin-top:10px;
        padding-top:10px;
        border-top:1px solid rgba(22,63,63,.10)
      }

      .cloudies-cart-shapes-v28__title{
        margin-bottom:7px;
        color:#163F3F;
        font-size:12px;
        font-weight:800
      }

      .cloudies-cart-shapes-v28__grid{
        display:flex;
        flex-wrap:wrap;
        gap:8px
      }

      .cloudies-cart-shapes-v28__item{
        display:grid;
        grid-template-columns:64px minmax(0,1fr);
        align-items:center;
        gap:8px;
        min-width:190px;
        padding:7px;
        border:1px solid rgba(22,63,63,.09);
        border-radius:11px;
        background:#fff
      }

      .cloudies-cart-shapes-v28__item img{
        width:64px;
        height:64px;
        object-fit:contain;
        border-radius:9px;
        background:#F7F2E9
      }


      /* ===== IMAGE PREVIEW / ZOOM V29 ===== */
      .cloudies-shape-lightbox-v29{
        position:fixed;
        inset:0;
        z-index:2147483646;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:18px;
        background:rgba(5,18,18,.90);
        direction:rtl;
        font-family:"IBM Plex Sans Arabic",sans-serif
      }

      .cloudies-shape-lightbox-v29[hidden]{
        display:none!important
      }

      .cloudies-shape-lightbox-v29__dialog{
        position:relative;
        display:flex;
        flex-direction:column;
        width:min(980px,96vw);
        height:min(820px,92vh);
        overflow:hidden;
        border-radius:20px;
        background:#fff;
        box-shadow:0 28px 80px rgba(0,0,0,.34)
      }

      .cloudies-shape-lightbox-v29__top{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:12px;
        min-height:58px;
        padding:10px 12px;
        border-bottom:1px solid rgba(22,63,63,.10)
      }

      .cloudies-shape-lightbox-v29__name{
        min-width:0;
        color:#163F3F;
        font-size:14px;
        font-weight:800;
        overflow:hidden;
        white-space:nowrap;
        text-overflow:ellipsis
      }

      .cloudies-shape-lightbox-v29__close{
        display:inline-flex;
        align-items:center;
        justify-content:center;
        width:40px;
        height:40px;
        flex:0 0 40px;
        padding:0;
        border:1px solid rgba(22,63,63,.14);
        border-radius:50%;
        background:#fff;
        color:#163F3F;
        font-size:25px;
        cursor:pointer
      }

      .cloudies-shape-lightbox-v29__stage{
        position:relative;
        flex:1;
        min-height:0;
        overflow:hidden;
        background:#F7F2E9;
        touch-action:none;
        cursor:grab
      }

      .cloudies-shape-lightbox-v29__stage.is-dragging{
        cursor:grabbing
      }

      .cloudies-shape-lightbox-v29__image{
        position:absolute;
        top:50%;
        left:50%;
        display:block;
        max-width:94%;
        max-height:90%;
        width:auto;
        height:auto;
        object-fit:contain;
        user-select:none;
        -webkit-user-drag:none;
        transform:translate(-50%,-50%) scale(1);
        transform-origin:center center;
        will-change:transform
      }

      .cloudies-shape-lightbox-v29__controls{
        display:flex;
        align-items:center;
        justify-content:center;
        flex-wrap:wrap;
        gap:8px;
        padding:11px 12px;
        border-top:1px solid rgba(22,63,63,.10)
      }

      .cloudies-shape-lightbox-v29__btn{
        display:inline-flex;
        align-items:center;
        justify-content:center;
        min-width:46px;
        height:40px;
        padding:0 13px;
        border:1px solid rgba(22,63,63,.16);
        border-radius:10px;
        background:#fff;
        color:#163F3F;
        font:inherit;
        font-size:14px;
        font-weight:800;
        cursor:pointer
      }

      .cloudies-shape-lightbox-v29__btn:hover{
        background:#F7F2E9
      }

      .cloudies-shape-lightbox-v29__zoom{
        min-width:64px;
        color:#727B78;
        font-size:12px;
        font-weight:800;
        text-align:center
      }

      .cloudies-shape-lightbox-v29__hint{
        width:100%;
        color:#727B78;
        font-size:10px;
        line-height:1.5;
        text-align:center
      }

      body.cloudies-shape-lightbox-open-v29{
        overflow:hidden!important
      }

      .${PICKER}__image-button{
        position:relative!important;
        display:block!important;
        width:100%!important;
        overflow:hidden!important
      }

      .${PICKER}__zoom-label{
        position:absolute!important;
        left:8px!important;
        bottom:8px!important;
        z-index:8!important;
        display:inline-flex!important;
        align-items:center!important;
        justify-content:center!important;
        gap:5px!important;
        min-height:32px!important;
        padding:6px 9px!important;
        border:1px solid rgba(22,63,63,.10)!important;
        border-radius:999px!important;
        background:rgba(255,255,255,.96)!important;
        color:#163F3F!important;
        font-size:11px!important;
        font-weight:800!important;
        line-height:1!important;
        box-shadow:0 5px 16px rgba(13,45,46,.18)!important;
        pointer-events:none!important;
        backdrop-filter:blur(6px)
      }

      .${PICKER}__zoom-label-icon{
        font-size:14px!important;
        line-height:1!important
      }

      .${PICKER}__image-button:focus-visible{
        outline:3px solid rgba(180,147,90,.45)!important;
        outline-offset:2px!important
      }


      @media(max-width:360px){
        .${PICKER}__grid{
          grid-template-columns:repeat(2,minmax(0,1fr));
        }

        .${PICKER}__image-button img{
          height:105px;
        }
      }

      @media(max-width:767px){
        .cloudies-shape-lightbox-v29{
          padding:0
        }

        .cloudies-shape-lightbox-v29__dialog{
          width:100vw;
          height:100dvh;
          border-radius:0
        }

        .cloudies-shape-lightbox-v29__top{
          min-height:54px
        }

        .cloudies-shape-lightbox-v29__controls{
          padding-bottom:max(12px,env(safe-area-inset-bottom))
        }
      }

      @media(hover:hover){
        .${PICKER}__card:hover{
          transform:translateY(-2px);
          border-color:rgba(180,147,90,.55);
          box-shadow:0 8px 22px rgba(13,45,46,.07)
        }
      }

      @media(max-width:1100px) and (min-width:768px){
        .${PICKER}__grid{
          grid-template-columns:repeat(3,minmax(0,1fr))
        }
      }

      @media(max-width:767px){
        .${PICKER}{
          margin:12px 0 16px;
          padding:8px;
          border-radius:14px
        }

        .${PICKER}__head{
          gap:8px;
          margin-bottom:4px
        }

        .${PICKER}__title{
          font-size:14px
        }

        .${PICKER}__counter{
          min-width:58px;
          min-height:28px;
          padding:4px 8px;
          font-size:11px
        }

        .${PICKER}__sub{
          margin-bottom:9px;
          font-size:10.5px;
          line-height:1.55
        }

        .${PICKER}__selected{
          margin-bottom:9px;
          padding:7px
        }

        .${PICKER}__grid{
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:6px;
          max-height:430px;
          padding:2px 2px 8px
        }

        .${PICKER}__card{
          padding:5px;
          border-radius:11px
        }

        .${PICKER}__image-button img{
          height:92px;
          border-radius:8px
        }

        .${PICKER}__zoom-label{
          left:5px!important;
          bottom:5px!important;
          min-height:25px!important;
          padding:4px 6px!important;
          gap:3px!important;
          font-size:9px!important
        }

        .${PICKER}__zoom-label-icon{
          font-size:11px!important
        }

        .${PICKER}__code{
          min-height:27px;
          padding:5px 1px 2px;
          font-size:10px
        }

        .${PICKER}__qty{
          grid-template-columns:29px 1fr 29px;
          margin-top:2px;
          border-radius:8px
        }

        .${PICKER}__qty-btn{
          height:30px;
          font-size:16px
        }

        .${PICKER}__qty-value{
          height:30px;
          font-size:10px
        }

        .${PICKER}__error{
          margin-top:7px;
          padding:8px 9px;
          font-size:10.5px
        }

        .${PICKER}__selected-item{
          grid-template-columns:42px minmax(0,1fr);
          min-width:120px;
          padding:5px;
          gap:6px
        }

        .${PICKER}__selected-item img{
          width:42px;
          height:42px
        }
      }
    `;

    document.head.appendChild(style);
  }

  function hideOldVariantGroups() {
    document
      .querySelectorAll(
        "#product-variants-options .product-options__group"
      )
      .forEach(group => {
        const label = clean(
          group.querySelector(
            ".product-options__label"
          )?.textContent || ""
        );

        if (
          /صور\s*(?:الصينية|الصواني|الفازات)/i.test(label)
        ) {
          group.classList.add(
            "cloudies-old-shape-option-v28"
          );
        }
      });
  }


  /* =========================================================
     IMAGE LIGHTBOX / ZOOM — V29
     ========================================================= */

  let shapeLightboxState = null;

  function ensureShapeLightbox() {
    let root =
      document.querySelector(
        ".cloudies-shape-lightbox-v29"
      );

    if (root && shapeLightboxState) {
      return root;
    }

    root =
      document.createElement("div");

    root.className =
      "cloudies-shape-lightbox-v29";

    root.hidden =
      true;

    root.innerHTML = `
      <div
        class="cloudies-shape-lightbox-v29__dialog"
        role="dialog"
        aria-modal="true"
        aria-label="معاينة صورة الشكل"
      >
        <div class="cloudies-shape-lightbox-v29__top">
          <div class="cloudies-shape-lightbox-v29__name"></div>

          <button
            type="button"
            class="cloudies-shape-lightbox-v29__close"
            aria-label="إغلاق"
          >×</button>
        </div>

        <div class="cloudies-shape-lightbox-v29__stage">
          <img
            class="cloudies-shape-lightbox-v29__image"
            alt=""
            draggable="false"
          >
        </div>

        <div class="cloudies-shape-lightbox-v29__controls">
          <button
            type="button"
            class="cloudies-shape-lightbox-v29__btn"
            data-shape-zoom-out
            aria-label="تصغير"
          >−</button>

          <div class="cloudies-shape-lightbox-v29__zoom">
            100%
          </div>

          <button
            type="button"
            class="cloudies-shape-lightbox-v29__btn"
            data-shape-zoom-in
            aria-label="تكبير"
          >+</button>

          <button
            type="button"
            class="cloudies-shape-lightbox-v29__btn"
            data-shape-zoom-reset
          >
            الحجم الطبيعي
          </button>

          <div class="cloudies-shape-lightbox-v29__hint">
            استخدم + و − للتكبير والتصغير. على الجوال يمكنك أيضًا التكبير بإصبعين ثم سحب الصورة.
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(root);

    const stage =
      root.querySelector(
        ".cloudies-shape-lightbox-v29__stage"
      );

    const image =
      root.querySelector(
        ".cloudies-shape-lightbox-v29__image"
      );

    const zoomText =
      root.querySelector(
        ".cloudies-shape-lightbox-v29__zoom"
      );

    const state = {
      root,
      stage,
      image,
      zoomText,
      scale: 1,
      x: 0,
      y: 0,
      dragging: false,
      startX: 0,
      startY: 0,
      baseX: 0,
      baseY: 0,
      pointers: new Map(),
      pinchStartDistance: 0,
      pinchStartScale: 1
    };

    function render() {
      state.scale =
        Math.min(
          5,
          Math.max(
            0.5,
            state.scale
          )
        );

      if (state.scale <= 1) {
        state.x = 0;
        state.y = 0;
      }

      state.image.style.transform =
        `translate(calc(-50% + ${state.x}px), calc(-50% + ${state.y}px)) scale(${state.scale})`;

      state.zoomText.textContent =
        `${Math.round(state.scale * 100)}%`;
    }

    function setScale(value) {
      state.scale = value;
      render();
    }

    function reset() {
      state.scale = 1;
      state.x = 0;
      state.y = 0;
      state.dragging = false;
      state.pointers.clear();
      state.pinchStartDistance = 0;

      stage.classList.remove(
        "is-dragging"
      );

      render();
    }

    function close() {
      root.hidden = true;

      document.body.classList.remove(
        "cloudies-shape-lightbox-open-v29"
      );

      reset();
    }

    root.querySelector(
      ".cloudies-shape-lightbox-v29__close"
    ).addEventListener(
      "click",
      close
    );

    root.querySelector(
      "[data-shape-zoom-in]"
    ).addEventListener(
      "click",
      () =>
        setScale(
          state.scale + 0.25
        )
    );

    root.querySelector(
      "[data-shape-zoom-out]"
    ).addEventListener(
      "click",
      () =>
        setScale(
          state.scale - 0.25
        )
    );

    root.querySelector(
      "[data-shape-zoom-reset]"
    ).addEventListener(
      "click",
      reset
    );

    root.addEventListener(
      "click",
      event => {
        if (event.target === root) {
          close();
        }
      }
    );

    document.addEventListener(
      "keydown",
      event => {
        if (root.hidden) return;

        if (event.key === "Escape") {
          close();
        }
      }
    );

    stage.addEventListener(
      "wheel",
      event => {
        if (root.hidden) return;

        event.preventDefault();

        setScale(
          state.scale +
          (event.deltaY < 0 ? 0.15 : -0.15)
        );
      },
      { passive: false }
    );

    stage.addEventListener(
      "dblclick",
      () => {
        setScale(
          state.scale > 1
            ? 1
            : 2
        );
      }
    );

    stage.addEventListener(
      "pointerdown",
      event => {
        stage.setPointerCapture?.(
          event.pointerId
        );

        state.pointers.set(
          event.pointerId,
          {
            x: event.clientX,
            y: event.clientY
          }
        );

        if (state.pointers.size === 2) {
          const p =
            [...state.pointers.values()];

          state.pinchStartDistance =
            Math.hypot(
              p[0].x - p[1].x,
              p[0].y - p[1].y
            );

          state.pinchStartScale =
            state.scale;

          return;
        }

        if (state.scale <= 1) {
          return;
        }

        state.dragging = true;
        state.startX = event.clientX;
        state.startY = event.clientY;
        state.baseX = state.x;
        state.baseY = state.y;

        stage.classList.add(
          "is-dragging"
        );
      }
    );

    stage.addEventListener(
      "pointermove",
      event => {
        if (
          state.pointers.has(
            event.pointerId
          )
        ) {
          state.pointers.set(
            event.pointerId,
            {
              x: event.clientX,
              y: event.clientY
            }
          );
        }

        if (state.pointers.size === 2) {
          const p =
            [...state.pointers.values()];

          const distance =
            Math.hypot(
              p[0].x - p[1].x,
              p[0].y - p[1].y
            );

          if (
            state.pinchStartDistance > 0
          ) {
            state.scale =
              state.pinchStartScale *
              (
                distance /
                state.pinchStartDistance
              );

            render();
          }

          return;
        }

        if (!state.dragging) return;

        state.x =
          state.baseX +
          event.clientX -
          state.startX;

        state.y =
          state.baseY +
          event.clientY -
          state.startY;

        render();
      }
    );

    function release(event) {
      state.pointers.delete(
        event.pointerId
      );

      if (state.pointers.size < 2) {
        state.pinchStartDistance = 0;
      }

      if (state.pointers.size === 0) {
        state.dragging = false;

        stage.classList.remove(
          "is-dragging"
        );
      }
    }

    stage.addEventListener(
      "pointerup",
      release
    );

    stage.addEventListener(
      "pointercancel",
      release
    );

    shapeLightboxState = {
      ...state,
      render,
      reset,
      close,
      setScale
    };

    return root;
  }

  function openShapeLightbox(item, kind) {
    const root =
      ensureShapeLightbox();

    if (
      !root ||
      !shapeLightboxState
    ) {
      return;
    }

    shapeLightboxState.reset();

    const image =
      root.querySelector(
        ".cloudies-shape-lightbox-v29__image"
      );

    const name =
      root.querySelector(
        ".cloudies-shape-lightbox-v29__name"
      );

    image.src =
      item.image;

    image.alt =
      `${pickerTitle(kind)} - ${item.code}`;

    name.textContent =
      item.code;

    root.hidden = false;

    document.body.classList.add(
      "cloudies-shape-lightbox-open-v29"
    );
  }

  /* =========================================================
     PICKER STATE
     ========================================================= */

  function totalQty(picker) {
    return [
      ...picker.querySelectorAll(`.${PICKER}__card`)
    ].reduce(
      (sum, card) =>
        sum + Number(card.dataset.qty || 0),
      0
    );
  }

  function getSelectionItems(picker) {
    const preferenceMode =
      picker.dataset.preferenceMode === "1";

    const items = [
      ...picker.querySelectorAll(`.${PICKER}__card`)
    ]
      .map(card => ({
        code: clean(card.dataset.code || ""),
        qty: Number(card.dataset.qty || 0),
        rank: Number(card.dataset.rank || 0)
      }))
      .filter(item => item.code && item.qty > 0);

    if (preferenceMode) {
      items.sort(
        (a, b) =>
          (a.rank || 99) -
          (b.rank || 99)
      );
    }

    return items;
  }

  function normalizePreferenceRanks(picker) {
    if (
      picker.dataset.preferenceMode !== "1"
    ) {
      return;
    }

    const selectedCards = [
      ...picker.querySelectorAll(
        `.${PICKER}__card`
      )
    ]
      .filter(card =>
        Number(card.dataset.qty || 0) > 0
      )
      .sort(
        (a, b) =>
          Number(a.dataset.rank || 99) -
          Number(b.dataset.rank || 99)
      );

    selectedCards.forEach(
      (card, index) => {
        card.dataset.rank =
          String(index + 1);
      }
    );
  }

  function formatPreferenceValue(items) {
    return items
      .slice(0, 3)
      .map((item, index) =>
        `${preferenceLabel(index + 1)}: ${item.code}`
      )
      .join("، ");
  }

  function formatStorageValue(items) {
    return items
      .map(item =>
        item.qty > 1
          ? `${item.code} ×${item.qty}`
          : item.code
      )
      .join("، ");
  }


  function extractStoredPreferences(value = "") {
    const text =
      clean(value);

    const patterns = [
      {
        rank: 1,
        regex:
          /(?:الاختيار\s*الأساسي|الأساسي|الاساسي)\s*:\s*([^،,;؛|]+)/i
      },
      {
        rank: 2,
        regex:
          /(?:البديل\s*الأول|البديل\s*الاول)\s*:\s*([^،,;؛|]+)/i
      },
      {
        rank: 3,
        regex:
          /(?:البديل\s*الثاني|البديل\s*الثانى)\s*:\s*([^،,;؛|]+)/i
      }
    ];

    return patterns
      .map(({ rank, regex }) => {
        const match =
          text.match(regex);

        if (!match) return null;

        return {
          rank,
          code: canonicalCode(
            match[1]
          )
        };
      })
      .filter(Boolean);
  }

  function extractStoredItems(value = "") {
    const raw = clean(value)
      .replace(
        /^.*?(?:الأشكال|الاشكال|الفازات)\s*المختارة\s*[::-]?\s*/i,
        ""
      );

    const map = new Map();

    raw
      .split(/[،,;؛|]+/)
      .map(clean)
      .filter(Boolean)
      .forEach(part => {
        const match =
          part.match(
            /^(.+?)(?:\s*[×xX*]\s*(\d+))?$/
          );

        const code =
          canonicalCode(match?.[1] || "");

        if (!code) return;

        const qty =
          Math.max(
            1,
            Number(match?.[2] || 1)
          );

        map.set(
          code,
          (map.get(code) || 0) + qty
        );
      });

    return map;
  }

  function updatePicker(picker, save = true) {
    const required =
      Number(picker.dataset.requiredCount || 0);

    const current =
      totalQty(picker);

    const complete =
      current === required;

    picker.classList.toggle(
      "has-selection",
      current > 0
    );

    picker.classList.toggle(
      "is-complete",
      complete
    );

    if (complete) {
      picker.classList.remove("is-invalid");
    }

    const counter =
      picker.querySelector(
        `.${PICKER}__counter`
      );

    if (counter) {
      if (
        picker.dataset.preferenceMode === "1"
      ) {
        counter.textContent =
          `${current} / 3 اختيارات`;
      } else {
        counter.textContent =
          picker.dataset.singleDesign === "1"
            ? (
                current === 1
                  ? "تم اختيار شكل واحد"
                  : "اختر شكلًا واحدًا"
              )
            : `${current} / ${required}`;
      }
    }

    const selectedGrid =
      picker.querySelector(
        `.${PICKER}__selected-grid`
      );

    if (selectedGrid) {
      selectedGrid.innerHTML = "";

      getSelectionItems(picker)
        .forEach(selection => {
          const item =
            findLibraryItem(
              picker.dataset.library,
              selection.code
            );

          if (!item) return;

          const box =
            document.createElement("div");

          box.className =
            `${PICKER}__selected-item`;

          box.innerHTML = `
            <img alt="">
            <div>
              <div class="${PICKER}__selected-code"></div>
              <div class="${PICKER}__selected-qty"></div>
            </div>
          `;

          box.querySelector("img").src =
            item.image;

          box.querySelector("img").alt =
            `${pickerTitle(picker.dataset.kind)} - ${item.code}`;

          box.querySelector(
            `.${PICKER}__selected-code`
          ).textContent =
            item.code;

          const trayCount =
            Number(
              picker.dataset.trayCount || 0
            );

          const singleDesign =
            picker.dataset.singleDesign === "1";

          const preferenceMode =
            picker.dataset.preferenceMode === "1";

          box.querySelector(
            `.${PICKER}__selected-qty`
          ).textContent =
            preferenceMode
              ? `${preferenceLabel(selection.rank)} — بديل للصواني عند عدم توفر الاختيار السابق`
              : singleDesign
                ? `يُطبق على العدد: ${trayCount}`
                : `العدد: ${selection.qty}`;

          selectedGrid.appendChild(box);
        });
    }

    picker
      .querySelectorAll(`.${PICKER}__card`)
      .forEach(card => {
        const qty =
          Number(card.dataset.qty || 0);

        const selected =
          qty > 0;

        card.classList.toggle(
          "is-selected",
          selected
        );

        const value =
          card.querySelector(
            `.${PICKER}__qty-value`
          );

        if (value) {
          value.textContent =
            String(qty);
        }

        const minus =
          card.querySelector(
            `.${PICKER}__qty-minus`
          );

        const plus =
          card.querySelector(
            `.${PICKER}__qty-plus`
          );

        if (minus) {
          minus.disabled =
            qty <= 0;
        }

        if (plus) {
          plus.disabled =
            current >= required;
        }

        const selectOne =
          card.querySelector(
            `.${PICKER}__select-one`
          );

        const preferenceBadge =
          card.querySelector(
            `.${PICKER}__preference-badge`
          );

        const preferenceMode =
          picker.dataset.preferenceMode === "1";

        if (selectOne) {
          if (
            preferenceMode &&
            selected
          ) {
            selectOne.textContent =
              `✓ ${preferenceLabel(
                Number(card.dataset.rank || 0)
              )} — اضغط للإلغاء`;
          } else if (preferenceMode) {
            selectOne.textContent =
              current < 3
                ? "إضافة ضمن 3 اختيارات"
                : "اخترت 3 أشكال";
          } else {
            selectOne.textContent =
              selected
                ? "✓ الشكل المختار"
                : "اختيار هذا الشكل";
          }

          if (
            preferenceMode &&
            !selected &&
            current >= 3
          ) {
            selectOne.disabled = true;
          } else {
            selectOne.disabled = false;
          }
        }

        if (preferenceBadge) {
          preferenceBadge.textContent =
            selected &&
            preferenceMode
              ? preferenceLabel(
                  Number(
                    card.dataset.rank || 0
                  )
                )
              : "";
        }
      });

    const storageIndex =
      Number(picker.dataset.storageIndex);

    const target =
      storageFields().find(
        item =>
          item.index === storageIndex
      );

    if (target) {
      const selections =
        getSelectionItems(picker);

      const trayCount =
        Number(
          picker.dataset.trayCount || 0
        );

      const singleDesign =
        picker.dataset.singleDesign === "1";

      const preferenceMode =
        picker.dataset.preferenceMode === "1";

      const value =
        preferenceMode
          ? formatPreferenceValue(
              selections
            )
          : singleDesign &&
            selections.length === 1 &&
            trayCount > 1
              ? `${selections[0].code} ×${trayCount}`
              : formatStorageValue(
                  selections
                );

      setValue(
        target.input,
        value
      );

      const mirrorIndexes =
        String(
          picker.dataset.mirrorStorageIndexes || ""
        )
          .split(",")
          .map(value => Number(value))
          .filter(Number.isFinite);

      if (mirrorIndexes.length) {
        const allStorage =
          storageFields();

        mirrorIndexes.forEach(index => {
          const mirrorTarget =
            allStorage.find(
              item =>
                item.index === index
            );

          if (
            mirrorTarget &&
            mirrorTarget.input !== target.input
          ) {
            hideStorageField(
              mirrorTarget
            );

            setValue(
              mirrorTarget.input,
              value
            );
          }
        });
      }
    }

    if (save) {
      saveSelections();
    }
  }

  function addOne(picker, card) {
    const required =
      Number(picker.dataset.requiredCount || 0);

    const preferenceMode =
      picker.dataset.preferenceMode === "1";

    if (preferenceMode) {
      const alreadySelected =
        Number(
          card.dataset.qty || 0
        ) > 0;

      if (alreadySelected) {
        card.dataset.qty = "0";
        card.dataset.rank = "0";
        normalizePreferenceRanks(
          picker
        );
        updatePicker(picker);
        return;
      }

      const current =
        totalQty(picker);

      if (current >= 3) {
        picker.classList.add(
          "is-invalid"
        );

        const error =
          picker.querySelector(
            `.${PICKER}__error`
          );

        if (error) {
          error.textContent =
            "تم اختيار 3 أشكال بالفعل. ألغِ أحد الاختيارات أولًا إذا أردت تغييره.";
        }

        return;
      }

      card.dataset.qty = "1";
      card.dataset.rank =
        String(current + 1);

      updatePicker(picker);
      return;
    }

    const singleDesign =
      picker.dataset.singleDesign === "1";

    if (singleDesign) {
      picker
        .querySelectorAll(
          `.${PICKER}__card`
        )
        .forEach(item => {
          item.dataset.qty =
            item === card
              ? "1"
              : "0";

          item.dataset.rank = "0";
        });

      updatePicker(picker);
      return;
    }

    const current =
      totalQty(picker);

    if (current >= required) {
      picker.classList.add("is-invalid");

      const error =
        picker.querySelector(
          `.${PICKER}__error`
        );

      if (error) {
        error.textContent =
          `اكتمل العدد المطلوب (${required}). قلّل من شكل أولاً إذا أردت زيادة شكل آخر.`;
      }

      return;
    }

    card.dataset.qty =
      String(
        Number(card.dataset.qty || 0) + 1
      );

    updatePicker(picker);
  }

  function removeOne(picker, card) {
    const qty =
      Number(card.dataset.qty || 0);

    if (qty <= 0) return;

    card.dataset.qty =
      String(qty - 1);

    if (
      picker.dataset.preferenceMode === "1"
    ) {
      if (
        Number(card.dataset.qty || 0) <= 0
      ) {
        card.dataset.rank = "0";
      }

      normalizePreferenceRanks(
        picker
      );
    }

    updatePicker(picker);
  }

  function buildPicker(target, admin) {
    const existing =
      document.querySelector(
        `.${PICKER}[data-storage-index="${target.index}"]`
      );

    if (existing) {
      hideStorageField(target);
      return true;
    }

    const trayCount =
      effectiveTrayCountForTarget(
        target,
        admin
      );

    const required =
      requiredImageCountForTarget(
        target,
        admin
      );

    const preferenceMode =
      target.combinedTray === true ||
      isThreePreferenceKind(
        target.kind
      );

    const displayKind =
      target.combinedTray === true
        ? "trayCombined"
        : target.kind;

    hideStorageField(target);

    if (
      required <= 0 ||
      trayCount <= 0
    ) {
      setValue(target.input, "");
      return true;
    }

    const config =
      configForTarget(
        target,
        admin
      );

    if (!config.items.length) {
      return false;
    }

    const picker =
      document.createElement("section");

    picker.className =
      PICKER;

    picker.dataset.kind =
      displayKind;

    picker.dataset.library =
      config.library;

    picker.dataset.requiredCount =
      String(required);

    picker.dataset.trayCount =
      String(trayCount);

    picker.dataset.singleDesign =
      (
        required === 1 &&
        !preferenceMode
      )
        ? "1"
        : "0";

    picker.dataset.preferenceMode =
      preferenceMode
        ? "1"
        : "0";

    picker.dataset.storageIndex =
      String(target.index);

    picker.dataset.mirrorStorageIndexes =
      Array.isArray(target.mirrorStorageIndexes)
        ? target.mirrorStorageIndexes.join(",")
        : "";

    picker.innerHTML = `
      <div class="${PICKER}__head">
        <div class="${PICKER}__title"></div>
        <div class="${PICKER}__counter">0 / ${required}</div>
      </div>

      <div class="${PICKER}__sub">
        <strong class="${PICKER}__library-name"></strong>
        <span class="${PICKER}__instruction"></span>
      </div>

      <div class="${PICKER}__selected">
        <div class="${PICKER}__selected-title">
          اختياراتك الحالية
        </div>
        <div class="${PICKER}__selected-grid"></div>
      </div>

      <div class="${PICKER}__grid"></div>

      <div class="${PICKER}__error">
        يجب إكمال العدد المطلوب قبل إضافة المنتج للسلة.
      </div>
    `;

    picker.querySelector(
      `.${PICKER}__title`
    ).textContent =
      pickerTitle(displayKind);

    const libraryName =
      picker.querySelector(
        `.${PICKER}__library-name`
      );

    if (libraryName) {
      libraryName.textContent =
        config.library === "economic"
          ? "مجموعة الصواني الاقتصادية"
          : config.library === "glass"
            ? "مجموعة صواني الزواجات"
            : config.libraryTitle;
    }


    const instruction =
      picker.querySelector(
        `.${PICKER}__instruction`
      );

    if (instruction) {
      if (preferenceMode) {
        const itemName =
          target.combinedTray === true
            ? "الصواني"
            : target.kind === "vase"
              ? "الفازات"
              : target.kind === "sweet"
                ? "صواني الحالى"
                : "صواني المالح";

        instruction.textContent =
          target.combinedTray === true
            ? " — اختر 3 أشكال للصواني بالترتيب: الأساسي، البديل الأول، ثم البديل الثاني. نفس الاختيارات تُعتمد للحلى والمالح. إذا لم يتوفر الشكل الأساسي وقت التجهيز نستخدم البديل الأول، وإن لم يتوفر نستخدم البديل الثاني."
            : ` — اختر 3 أشكال لـ${itemName} بالترتيب: الأساسي، البديل الأول، ثم البديل الثاني. إذا لم يتوفر الشكل الأساسي وقت التجهيز نستخدم البديل الأول، وإن لم يتوفر نستخدم البديل الثاني. جميع الصور تظل ظاهرة أمامك.`;
      } else if (required === 1) {
        const unit =
          target.kind === "vase"
            ? "فازة"
            : "صينية";

        instruction.textContent =
          ` — جميع الأشكال متاحة أمامك. اختر شكلًا واحدًا فقط، وسيتم تطبيقه على كل ${trayCount} ${unit}. ويمكنك تغيير اختيارك قبل الإضافة للسلة.`;
      } else {
        instruction.textContent =
          " — اختر العدد المطلوب من الصور. يمكنك تكرار نفس الشكل أكثر من مرة باستخدام + و −.";
      }
    }

    const grid =
      picker.querySelector(
        `.${PICKER}__grid`
      );

    config.items.forEach(item => {
      const card =
        document.createElement("div");

      card.className =
        `${PICKER}__card`;

      card.dataset.code =
        item.code;

      card.dataset.qty =
        "0";

      card.dataset.rank =
        "0";

      card.innerHTML = `
        <button
          type="button"
          class="${PICKER}__image-button"
          aria-label=""
        >
          <img
            loading="lazy"
            decoding="async"
            alt=""
          >

          <span class="${PICKER}__zoom-label" aria-hidden="true">
            <span class="${PICKER}__zoom-label-icon">🔍</span>
            تكبير
          </span>
        </button>

        <div class="${PICKER}__code"></div>

        <div class="${PICKER}__qty">
          <button
            type="button"
            class="${PICKER}__qty-btn ${PICKER}__qty-minus"
            aria-label=""
          >−</button>

          <span class="${PICKER}__qty-value">0</span>

          <button
            type="button"
            class="${PICKER}__qty-btn ${PICKER}__qty-plus"
            aria-label=""
          >+</button>
        </div>

        <div class="${PICKER}__preference-badge"></div>

        <button
          type="button"
          class="${PICKER}__select-one"
          aria-label=""
        >اختيار هذا الشكل</button>
      `;

      const imageButton =
        card.querySelector(
          `.${PICKER}__image-button`
        );

      const image =
        card.querySelector("img");

      const code =
        card.querySelector(
          `.${PICKER}__code`
        );

      const minus =
        card.querySelector(
          `.${PICKER}__qty-minus`
        );

      const plus =
        card.querySelector(
          `.${PICKER}__qty-plus`
        );

      const selectOne =
        card.querySelector(
          `.${PICKER}__select-one`
        );

      image.src =
        item.image;

      image.alt =
        `${pickerTitle(displayKind)} - ${item.code}`;

      imageButton.setAttribute(
        "aria-label",
        `تكبير صورة ${item.code}`
      );

      code.textContent =
        item.code;

      minus.setAttribute(
        "aria-label",
        `تقليل ${item.code}`
      );

      plus.setAttribute(
        "aria-label",
        `زيادة ${item.code}`
      );

      selectOne.setAttribute(
        "aria-label",
        `اختيار شكل ${item.code}`
      );

      imageButton.addEventListener(
        "click",
        event => {
          event.preventDefault();
          event.stopPropagation();

          openShapeLightbox(
            item,
            displayKind
          );
        }
      );

      plus.addEventListener(
        "click",
        event => {
          event.preventDefault();
          event.stopPropagation();
          addOne(picker, card);
        }
      );

      selectOne.addEventListener(
        "click",
        event => {
          event.preventDefault();
          event.stopPropagation();
          addOne(picker, card);
        }
      );

      minus.addEventListener(
        "click",
        event => {
          event.preventDefault();
          event.stopPropagation();
          removeOne(picker, card);
        }
      );

      grid.appendChild(card);
    });

    target.field.insertAdjacentElement(
      "beforebegin",
      picker
    );

    restorePicker(
      picker,
      target
    );

    updatePicker(
      picker,
      false
    );

    return true;
  }

  /* =========================================================
     SAVE / RESTORE
     ========================================================= */

  function saveSelections() {
    const selections = [
      ...document.querySelectorAll(
        `.${PICKER}`
      )
    ]
      .map(picker => {
        const items =
          getSelectionItems(picker);

        if (!items.length) return null;

        return {
          kind:
            picker.dataset.kind,

          group:
            pickerTitle(
              picker.dataset.kind
            ),

          library:
            picker.dataset.library,

          requiredCount:
            Number(
              picker.dataset.requiredCount || 0
            ),

          trayCount:
            Number(
              picker.dataset.trayCount || 0
            ),

          singleDesign:
            picker.dataset.singleDesign === "1",

          preferenceMode:
            picker.dataset.preferenceMode === "1",

          storageIndex:
            Number(
              picker.dataset.storageIndex
            ),

          items
        };
      })
      .filter(Boolean);

    const path =
      normalPath(location.pathname);

    const store =
      readJSON(STORE_KEY, {});

    store[path] = {
      productPath:
        path,

      productTitle:
        productTitle(),

      sku:
        productSku(),

      selections,

      updatedAt:
        Date.now()
    };

    writeJSON(
      STORE_KEY,
      store
    );

    return store[path];
  }

  function restorePicker(picker, target) {
    const required =
      Number(
        picker.dataset.requiredCount || 0
      );

    const path =
      normalPath(location.pathname);

    const saved =
      readJSON(
        STORE_KEY,
        {}
      )[path];

    const preferenceMode =
      picker.dataset.preferenceMode === "1";

    const storedPreferences =
      preferenceMode
        ? extractStoredPreferences(
            target.input.value || ""
          )
        : [];

    const fromField =
      preferenceMode
        ? new Map()
        : extractStoredItems(
            target.input.value || ""
          );

    const savedKind =
      picker.dataset.kind ||
      target.kind;

    const savedSelection =
      saved?.selections?.find(
        selection =>
          Number(selection.storageIndex) ===
            Number(target.index) &&
          (
            selection.kind === savedKind ||
            (
              savedKind === "trayCombined" &&
              (
                selection.kind === "sweet" ||
                selection.kind === "salty"
              )
            )
          )
      );

    if (preferenceMode) {
      const preferenceItems =
        storedPreferences.length
          ? storedPreferences
          : (
              savedSelection?.items || []
            )
              .filter(item =>
                item?.code
              )
              .map((item, index) => ({
                code:
                  canonicalCode(
                    item.code
                  ),
                rank:
                  Number(
                    item.rank || index + 1
                  )
              }))
              .slice(0, 3);

      const rankMap =
        new Map(
          preferenceItems.map(
            item => [
              canonicalCode(
                item.code
              ),
              Number(item.rank)
            ]
          )
        );

      [
        ...picker.querySelectorAll(
          `.${PICKER}__card`
        )
      ]
        .forEach(card => {
          const rank =
            rankMap.get(
              canonicalCode(
                card.dataset.code
              )
            ) || 0;

          card.dataset.qty =
            rank > 0
              ? "1"
              : "0";

          card.dataset.rank =
            String(rank);
        });

      normalizePreferenceRanks(
        picker
      );

      return;
    }

    const sourceMap =
      fromField.size
        ? fromField
        : new Map(
            (savedSelection?.items || [])
              .map(item => [
                canonicalCode(item.code),
                Number(item.qty || 0)
              ])
          );

    let remaining =
      required;

    [
      ...picker.querySelectorAll(
        `.${PICKER}__card`
      )
    ]
      .forEach(card => {
        if (remaining <= 0) {
          card.dataset.qty = "0";
          card.dataset.rank = "0";
          return;
        }

        const wanted =
          sourceMap.get(
            canonicalCode(
              card.dataset.code
            )
          ) || 0;

        const qty =
          Math.min(
            Math.max(0, wanted),
            remaining
          );

        card.dataset.qty =
          String(qty);

        card.dataset.rank = "0";

        remaining -=
          qty;
      });
  }

  /* =========================================================
     VALIDATION
     ========================================================= */

  function validate(event) {
    const pickers = [
      ...document.querySelectorAll(
        `.${PICKER}`
      )
    ];

    if (!pickers.length) {
      return true;
    }

    const invalid =
      pickers.filter(picker => {
        const required =
          Number(
            picker.dataset.requiredCount || 0
          );

        return totalQty(picker) !== required;
      });

    pickers.forEach(
      picker =>
        picker.classList.toggle(
          "is-invalid",
          invalid.includes(picker)
        )
    );

    if (invalid.length) {
      invalid.forEach(picker => {
        const required =
          Number(
            picker.dataset.requiredCount || 0
          );

        const current =
          totalQty(picker);

        const error =
          picker.querySelector(
            `.${PICKER}__error`
          );

        if (error) {
          error.textContent =
            picker.dataset.preferenceMode === "1"
              ? `اختر 3 أشكال بالترتيب قبل إضافة المنتج للسلة (${current}/3).`
              : picker.dataset.singleDesign === "1"
                ? "اختر شكلًا واحدًا فقط قبل إضافة المنتج للسلة."
                : `اختر ${required} بالضبط (${current}/${required}) قبل إضافة المنتج للسلة.`;
        }
      });

      event?.preventDefault?.();
      event?.stopImmediatePropagation?.();

      invalid[0].scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      return false;
    }

    const snapshot =
      saveSelections();

    const history =
      readJSON(
        CART_KEY,
        []
      );

    writeJSON(
      CART_KEY,
      [
        {
          ...snapshot,
          addedAt: Date.now()
        },
        ...history
      ].slice(0, 50)
    );

    return true;
  }

  function bindValidation() {
    if (
      document.documentElement.dataset
        .cloudiesShapePickerV28 === "1"
    ) {
      return;
    }

    document.documentElement.dataset
      .cloudiesShapePickerV28 =
      "1";

    document.addEventListener(
      "click",
      event => {
        const target =
          event.target instanceof Element
            ? event.target
            : null;

        if (
          target?.closest(
            '[data-add-to-cart-form="product-form"],#product-form button[type="submit"],button[form="product-form"][type="submit"]'
          )
        ) {
          validate(event);
        }
      },
      true
    );

    document.addEventListener(
      "submit",
      event => {
        if (
          event.target?.id ===
          "product-form"
        ) {
          validate(event);
        }
      },
      true
    );
  }

  /* =========================================================
     PRODUCT SETUP
     ========================================================= */

  function setupProduct() {
    const targets =
      storageFields();

    if (!targets.length) {
      return false;
    }

    injectCSS();
    hideOldVariantGroups();

    const admin =
      readAdminConfig();

    let built =
      false;

    const trayPairTargets =
      targets.filter(
        target =>
          target.kind === "sweet" ||
          target.kind === "salty"
      );

    const otherTargets =
      targets.filter(
        target =>
          target.kind !== "sweet" &&
          target.kind !== "salty"
      );

    if (trayPairTargets.length) {
      const sweetTarget =
        trayPairTargets.find(
          target =>
            target.kind === "sweet"
        );

      const masterTarget =
        sweetTarget ||
        trayPairTargets[0];

      trayPairTargets.forEach(
        hideStorageField
      );

      const combinedTarget = {
        ...masterTarget,
        combinedTray: true,
        mirrorStorageIndexes:
          trayPairTargets.map(
            target =>
              target.index
          )
      };

      built =
        buildPicker(
          combinedTarget,
          admin
        ) || built;
    }

    otherTargets.forEach(target => {
      built =
        buildPicker(
          target,
          admin
        ) || built;
    });

    saveSelections();

    return built;
  }

  /* =========================================================
     CART PREVIEW
     ========================================================= */

  function cartLinks() {
    return [
      ...document.querySelectorAll(
        'main a[href*="/products/"],[role="main"] a[href*="/products/"]'
      )
    ]
      .filter(
        a =>
          !a.closest(
            "header,nav,footer"
          )
      );
  }

  function linkPath(a) {
    try {
      return normalPath(
        new URL(
          a.href,
          location.origin
        ).pathname
      );
    } catch {
      return normalPath(
        a.getAttribute("href") || ""
      );
    }
  }

  function cartContainer(a) {
    for (
      const selector of [
        "[data-cart-item]",
        "[data-cart-line]",
        ".cart-item",
        ".cart-product",
        ".cart__item",
        "article",
        "li"
      ]
    ) {
      const element =
        a.closest(selector);

      if (
        element &&
        !element.closest(
          "header,nav,footer"
        )
      ) {
        return element;
      }
    }

    return a.parentElement;
  }

  function enhanceCart() {
    injectCSS();

    const history =
      readJSON(
        CART_KEY,
        []
      );

    const store =
      readJSON(
        STORE_KEY,
        {}
      );

    const seenContainers =
      new Set();

    const pathOccurrence =
      new Map();

    cartLinks().forEach(a => {
      const parent =
        cartContainer(a);

      if (
        !parent ||
        seenContainers.has(parent) ||
        parent.querySelector(
          ":scope .cloudies-cart-shapes-v28"
        )
      ) {
        return;
      }

      seenContainers.add(parent);

      const path =
        linkPath(a);

      const occurrence =
        pathOccurrence.get(path) || 0;

      pathOccurrence.set(
        path,
        occurrence + 1
      );

      const matches =
        history.filter(
          item =>
            normalPath(
              item.productPath
            ) === path
        );

      const snapshot =
        matches[occurrence] ||
        matches[0] ||
        store[path];

      if (
        !snapshot?.selections?.length
      ) {
        return;
      }

      const box =
        document.createElement("div");

      box.className =
        "cloudies-cart-shapes-v28";

      snapshot.selections.forEach(
        selection => {
          const group =
            document.createElement("div");

          group.className =
            "cloudies-cart-shapes-v28__group";

          const title =
            document.createElement("div");

          title.className =
            "cloudies-cart-shapes-v28__title";

          title.textContent =
            selection.group;

          const grid =
            document.createElement("div");

          grid.className =
            "cloudies-cart-shapes-v28__grid";

          (selection.items || [])
            .forEach(selected => {
              const item =
                findLibraryItem(
                  selection.library,
                  selected.code
                );

              if (!item) return;

              const card =
                document.createElement("div");

              card.className =
                "cloudies-cart-shapes-v28__item";

              card.innerHTML = `
                <img loading="lazy" alt="">
                <div>
                  <div style="color:#163F3F;font-size:12px;font-weight:800"></div>
                  <div style="margin-top:3px;color:#727B78;font-size:11px;font-weight:700"></div>
                </div>
              `;

              card.querySelector("img").src =
                item.image;

              card.querySelector("img").alt =
                `${selection.group} - ${item.code}`;

              const lines =
                card.querySelectorAll(
                  "div > div"
                );

              lines[0].textContent =
                item.code;

              lines[1].textContent =
                `العدد: ${selected.qty}`;

              grid.appendChild(card);
            });

          if (grid.children.length) {
            group.append(
              title,
              grid
            );

            box.appendChild(group);
          }
        }
      );

      if (box.children.length) {
        parent.appendChild(box);
      }
    });
  }

  /* =========================================================
     START
     ========================================================= */

  function start() {
    if (IS_PRODUCT) {
      let tries = 0;

      const run = () => {
        const ok =
          setupProduct();

        if (ok) {
          bindValidation();
        }

        return ok;
      };

      if (!run()) {
        const timer =
          setInterval(
            () => {
              tries += 1;

              if (
                run() ||
                tries >= 20
              ) {
                clearInterval(timer);
              }
            },
            500
          );
      }
    }

    if (IS_CART) {
      enhanceCart();

      let tries = 0;

      const timer =
        setInterval(
          () => {
            enhanceCart();

            tries += 1;

            if (tries >= 14) {
              clearInterval(timer);
            }
          },
          500
        );
    }
  }

  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );
  } else {
    start();
  }
})();


























(() => {
  "use strict";

  /* =========================================================
     CLOUDIES — PRODUCT DESCRIPTION PREMIUM ACCORDION V5
     - Styles outer "المميزات والتفاصيل"
     - Styles detailed product description
     - Converts internal headings into accordions
     - Comfortable Cloudies green gradient
     ========================================================= */

  const CFG = {
    rootSelector: "#features-details .prose",
    outerButtonSelector:
      '#additional-info button[commandfor="features-details"],' +
      '#additional-info button[aria-controls="features-details"]',

    oneAtATime: true,
    firstOpen: false,
    headingMax: 110
  };

  const STYLE_ID =
    "cloudies-product-description-premium-v5-css";

  const ROOT =
    "cloudies-product-desc-v5";

  const ITEM =
    "cloudies-product-desc-v5__item";


  /* =========================================================
     HELPERS
     ========================================================= */

  function clean(value) {
    return String(value || "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }


  /* =========================================================
     CSS
     ========================================================= */

  function injectStyles() {
    if (
      document.getElementById(
        STYLE_ID
      )
    ) {
      return;
    }

    const style =
      document.createElement(
        "style"
      );

    style.id =
      STYLE_ID;

    style.textContent = `

      /* =====================================================
         CLOUDIES COLORS
         ===================================================== */

      :root {
        --cd-main:
          #0C312B;

        --cd-main-2:
          #123F38;

        --cd-main-3:
          #1B4B43;

        --cd-main-soft:
          #E8EFEC;

        --cd-ivory:
          #F7F2E9;

        --cd-ivory-light:
          #FCFAF6;

        --cd-gold:
          #B4935A;

        --cd-text:
          #1D2927;

        --cd-body:
          #45524F;

        --cd-muted:
          #727B78;
      }


      /* =====================================================
         OUTER SECTION
         المميزات والتفاصيل بالكامل
         ===================================================== */

      #additional-info {
        width:
          100% !important;

        gap:
          14px !important;
      }


      #additional-info
      > div:has(
        button[commandfor="features-details"]
      ) {
        position:
          relative;

        overflow:
          visible;

        border-radius:
          18px;
      }


      /* =====================================================
         MAIN BUTTON
         المميزات والتفاصيل
         ===================================================== */

      #additional-info
      button[commandfor="features-details"],

      #additional-info
      button[aria-controls="features-details"] {

        position:
          relative !important;

        isolation:
          isolate;

        width:
          100% !important;

        min-height:
          64px !important;

        padding:
          11px
          14px
          11px
          18px !important;

        border:
          1px solid
          rgba(
            12,
            49,
            43,
            .16
          ) !important;

        border-radius:
          17px !important;

        overflow:
          hidden;

        color:
          #FFFFFF !important;

        background:
          linear-gradient(
            180deg,
            rgba(
              12,
              49,
              43,
              .88
            ) 0%,

            rgba(
              12,
              49,
              43,
              .94
            ) 50%,

            rgba(
              12,
              49,
              43,
              1
            ) 100%
          ) !important;

        box-shadow:
          0 10px 30px
          rgba(
            12,
            49,
            43,
            .15
          ) !important;

        transition:
          transform .25s ease,
          box-shadow .25s ease,
          filter .25s ease !important;
      }


      /* لمعان بسيط */

      #additional-info
      button[commandfor="features-details"]::before,

      #additional-info
      button[aria-controls="features-details"]::before {

        content:
          "";

        position:
          absolute;

        top:
          -80%;

        right:
          -15%;

        z-index:
          -1;

        width:
          190px;

        height:
          190px;

        border-radius:
          50%;

        background:
          radial-gradient(
            circle,
            rgba(
              255,
              255,
              255,
              .11
            ) 0%,
            rgba(
              255,
              255,
              255,
              0
            ) 70%
          );

        pointer-events:
          none;
      }


      /* Gold line */

      #additional-info
      button[commandfor="features-details"]::after,

      #additional-info
      button[aria-controls="features-details"]::after {

        content:
          "";

        position:
          absolute;

        right:
          0;

        top:
          14px;

        bottom:
          14px;

        width:
          3px;

        border-radius:
          3px 0 0 3px;

        background:
          linear-gradient(
            180deg,
            rgba(
              180,
              147,
              90,
              .35
            ) 0%,

            rgba(
              180,
              147,
              90,
              .95
            ) 50%,

            rgba(
              180,
              147,
              90,
              .40
            ) 100%
          );

        pointer-events:
          none;
      }


      #additional-info
      button[commandfor="features-details"]:hover,

      #additional-info
      button[aria-controls="features-details"]:hover {

        transform:
          translateY(-1px);

        filter:
          brightness(1.035);

        box-shadow:
          0 13px 34px
          rgba(
            12,
            49,
            43,
            .19
          ) !important;
      }


      #additional-info
      button[commandfor="features-details"]:focus-visible,

      #additional-info
      button[aria-controls="features-details"]:focus-visible {

        outline:
          3px solid
          rgba(
            180,
            147,
            90,
            .28
          ) !important;

        outline-offset:
          3px;
      }


      /* =====================================================
         MAIN TITLE TEXT
         ===================================================== */

      #additional-info
      button[commandfor="features-details"]
      > span:first-child,

      #additional-info
      button[aria-controls="features-details"]
      > span:first-child {

        color:
          #FFFFFF !important;

        font-size:
          15px !important;

        font-weight:
          700 !important;

        line-height:
          1.7 !important;

        letter-spacing:
          0 !important;
      }


      /* =====================================================
         MAIN ARROW
         ===================================================== */

      #additional-info
      button[commandfor="features-details"]
      > span:last-child,

      #additional-info
      button[aria-controls="features-details"]
      > span:last-child {

        width:
          40px !important;

        height:
          40px !important;

        min-width:
          40px !important;

        padding:
          9px !important;

        border:
          1px solid
          rgba(
            255,
            255,
            255,
            .22
          ) !important;

        border-radius:
          50% !important;

        background:
          rgba(
            255,
            255,
            255,
            .12
          ) !important;

        color:
          #FFFFFF !important;

        backdrop-filter:
          blur(7px);

        -webkit-backdrop-filter:
          blur(7px);

        box-shadow:
          inset 0 1px 0
          rgba(
            255,
            255,
            255,
            .15
          );

        transition:
          background .2s ease,
          transform .25s ease !important;
      }


      #additional-info
      button[commandfor="features-details"]:hover
      > span:last-child,

      #additional-info
      button[aria-controls="features-details"]:hover
      > span:last-child {

        background:
          rgba(
            255,
            255,
            255,
            .18
          ) !important;
      }


      #additional-info
      button[commandfor="features-details"]
      svg,

      #additional-info
      button[aria-controls="features-details"]
      svg {

        width:
          20px !important;

        height:
          20px !important;

        color:
          inherit !important;

        transition:
          transform .28s
          cubic-bezier(
            .22,
            .61,
            .36,
            1
          ) !important;
      }


      /* =====================================================
         OUTER OPEN STATE
         ===================================================== */

      #additional-info
      button[commandfor="features-details"]
      [aria-expanded="true"],

      #additional-info
      button[aria-controls="features-details"]
      [aria-expanded="true"] {
        color:
          inherit;
      }


      /* =====================================================
         FEATURES PANEL
         ===================================================== */

      #features-details {
        overflow:
          visible !important;
      }


      #features-details
      > div {

        margin-top:
          10px !important;

        padding:
          6px
          3px
          6px !important;
      }


      #features-details
      .prose {

        width:
          100%;

        max-width:
          none !important;

        color:
          var(
            --cd-text
          );

        font-family:
          "IBM Plex Sans Arabic",
          inherit,
          sans-serif;
      }


      /* =====================================================
         INTERNAL ROOT
         ===================================================== */

      .${ROOT} {

        display:
          flex;

        flex-direction:
          column;

        gap:
          10px;

        width:
          100%;

        margin:
          0;

        padding:
          0;

        direction:
          rtl;
      }


      /* =====================================================
         INTRO
         ===================================================== */

      .${ROOT}__intro {

        padding:
          14px
          16px;

        margin-bottom:
          2px;

        border:
          1px solid
          rgba(
            12,
            49,
            43,
            .08
          );

        border-radius:
          14px;

        background:
          linear-gradient(
            180deg,
            #FFFFFF 0%,
            #FCFAF6 100%
          );

        color:
          var(
            --cd-body
          );

        font-size:
          14px;

        line-height:
          1.95;

        box-shadow:
          0 5px 18px
          rgba(
            12,
            49,
            43,
            .035
          );
      }


      .${ROOT}__intro
      p {

        margin:
          6px 0 !important;

        color:
          var(
            --cd-body
          ) !important;
      }


      /* =====================================================
         DIVIDER
         الأسئلة الشائعة
         ===================================================== */

      .${ROOT}__divider {

        position:
          relative;

        display:
          flex;

        align-items:
          center;

        min-height:
          50px;

        margin:
          13px 0
          1px;

        padding:
          10px
          16px;

        overflow:
          hidden;

        border:
          1px solid
          rgba(
            12,
            49,
            43,
            .13
          );

        border-radius:
          14px;

        background:
          linear-gradient(
            180deg,
            rgba(
              12,
              49,
              43,
              .07
            ) 0%,

            rgba(
              12,
              49,
              43,
              .12
            ) 50%,

            rgba(
              12,
              49,
              43,
              .18
            ) 100%
          ),
          #F7F2E9;

        color:
          var(
            --cd-main
          );

        font-size:
          15px;

        font-weight:
          800;

        line-height:
          1.6;

        box-shadow:
          0 5px 18px
          rgba(
            12,
            49,
            43,
            .045
          );
      }


      .${ROOT}__divider::before {

        content:
          "";

        width:
          5px;

        height:
          26px;

        flex:
          0 0 5px;

        margin-left:
          10px;

        border-radius:
          999px;

        background:
          linear-gradient(
            180deg,
            #B4935A,
            #0C312B
          );
      }


      /* =====================================================
         INTERNAL CARD
         ===================================================== */

      .${ITEM} {

        position:
          relative;

        width:
          100%;

        overflow:
          hidden;

        border:
          1px solid
          rgba(
            12,
            49,
            43,
            .13
          );

        border-radius:
          15px;

        background:
          #FFFFFF;

        box-shadow:
          0 6px 21px
          rgba(
            12,
            49,
            43,
            .045
          );

        transition:
          border-color .25s ease,
          box-shadow .25s ease,
          transform .25s ease;
      }


      .${ITEM}:hover {

        border-color:
          rgba(
            12,
            49,
            43,
            .22
          );

        box-shadow:
          0 9px 26px
          rgba(
            12,
            49,
            43,
            .065
          );
      }


      /* =====================================================
         INTERNAL TITLE BUTTON
         ===================================================== */

      .${ITEM}__button {

        appearance:
          none;

        -webkit-appearance:
          none;

        position:
          relative;

        display:
          flex;

        align-items:
          center;

        justify-content:
          space-between;

        gap:
          12px;

        width:
          100%;

        min-height:
          58px;

        margin:
          0;

        padding:
          11px
          13px
          11px
          15px;

        border:
          0;

        direction:
          rtl;

        text-align:
          right;

        cursor:
          pointer;

        font:
          inherit;

        color:
          var(
            --cd-main
          );

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .055
            ) 0%,

            rgba(
              12,
              49,
              43,
              .105
            ) 50%,

            rgba(
              12,
              49,
              43,
              .16
            ) 100%
          ),
          #F7F2E9;

        box-shadow:
          inset -4px 0 0
          rgba(
            180,
            147,
            90,
            .78
          );

        transition:
          background .25s ease,
          color .25s ease;
      }


      .${ITEM}__button:hover {

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .08
            ) 0%,

            rgba(
              12,
              49,
              43,
              .14
            ) 50%,

            rgba(
              12,
              49,
              43,
              .21
            ) 100%
          ),
          #F7F2E9;
      }


      .${ITEM}__button[
        aria-expanded="true"
      ] {

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .10
            ) 0%,

            rgba(
              12,
              49,
              43,
              .18
            ) 50%,

            rgba(
              12,
              49,
              43,
              .26
            ) 100%
          ),
          #F7F2E9;

        box-shadow:
          inset -4px 0 0
          var(
            --cd-gold
          );
      }


      .${ITEM}__button:
      focus-visible {

        outline:
          3px solid
          rgba(
            12,
            49,
            43,
            .12
          );

        outline-offset:
          2px;
      }


      /* =====================================================
         INTERNAL TITLE
         ===================================================== */

      .${ITEM}__title {

        flex:
          1;

        min-width:
          0;

        color:
          var(
            --cd-main
          );

        font-size:
          14.5px;

        font-weight:
          750;

        line-height:
          1.75;
      }


      /* =====================================================
         INTERNAL ARROW
         ===================================================== */

      .${ITEM}__arrow {

        display:
          inline-flex;

        align-items:
          center;

        justify-content:
          center;

        width:
          36px;

        height:
          36px;

        flex:
          0 0 36px;

        border:
          1px solid
          rgba(
            12,
            49,
            43,
            .13
          );

        border-radius:
          50%;

        background:
          rgba(
            255,
            255,
            255,
            .88
          );

        color:
          var(
            --cd-main
          );

        box-shadow:
          0 3px 10px
          rgba(
            12,
            49,
            43,
            .055
          );

        transition:
          background .2s ease,
          border-color .2s ease;
      }


      .${ITEM}__button[
        aria-expanded="true"
      ]
      .${ITEM}__arrow {

        border-color:
          rgba(
            180,
            147,
            90,
            .45
          );

        background:
          #FFFFFF;
      }


      .${ITEM}__arrow
      svg {

        display:
          block;

        width:
          18px;

        height:
          18px;

        transition:
          transform .27s
          cubic-bezier(
            .22,
            .61,
            .36,
            1
          );
      }


      .${ITEM}__button[
        aria-expanded="true"
      ]
      .${ITEM}__arrow
      svg {

        transform:
          rotate(
            180deg
          );
      }


      /* =====================================================
         ANSWER PANEL
         ===================================================== */

      .${ITEM}__panel {

        display:
          grid;

        grid-template-rows:
          0fr;

        opacity:
          0;

        background:
          #FFFFFF;

        transition:
          grid-template-rows
          .28s
          cubic-bezier(
            .22,
            .61,
            .36,
            1
          ),

          opacity
          .2s ease;
      }


      .${ITEM}__panel[
        data-open="true"
      ] {

        grid-template-rows:
          1fr;

        opacity:
          1;
      }


      .${ITEM}__panel-inner {

        min-height:
          0;

        overflow:
          hidden;
      }


      /* =====================================================
         ANSWER
         ===================================================== */

      .${ITEM}__content {

        position:
          relative;

        padding:
          17px
          18px
          18px;

        border-top:
          1px solid
          rgba(
            12,
            49,
            43,
            .07
          );

        background:
          linear-gradient(
            180deg,

            #FFFFFF
            0%,

            rgba(
              247,
              242,
              233,
              .40
            )
            100%
          );

        color:
          var(
            --cd-body
          );

        font-size:
          14px;

        font-weight:
          400;

        line-height:
          2;

        direction:
          rtl;

        text-align:
          right;
      }


      /* Side gradient */

      .${ITEM}__content::before {

        content:
          "";

        position:
          absolute;

        top:
          16px;

        right:
          0;

        width:
          3px;

        height:
          calc(
            100% - 32px
          );

        border-radius:
          4px 0 0 4px;

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .12
            )
            0%,

            rgba(
              12,
              49,
              43,
              .30
            )
            50%,

            rgba(
              12,
              49,
              43,
              .65
            )
            100%
          );
      }


      /* =====================================================
         ANSWER TYPOGRAPHY
         ===================================================== */

      .${ITEM}__content
      p {

        margin:
          7px 0 !important;

        color:
          var(
            --cd-body
          ) !important;

        font-size:
          inherit !important;

        line-height:
          inherit !important;
      }


      .${ITEM}__content
      > :first-child {

        margin-top:
          0 !important;
      }


      .${ITEM}__content
      > :last-child {

        margin-bottom:
          0 !important;
      }


      .${ITEM}__content
      strong,

      .${ITEM}__content
      b {

        color:
          var(
            --cd-main
          ) !important;

        font-weight:
          700 !important;
      }


      .${ITEM}__content
      ul,

      .${ITEM}__content
      ol {

        margin:
          8px 0 !important;

        padding-right:
          20px !important;
      }


      .${ITEM}__content
      li {

        margin:
          5px 0 !important;

        color:
          var(
            --cd-body
          );
      }


      .${ITEM}__content
      a {

        color:
          var(
            --cd-main
          ) !important;

        font-weight:
          600;

        text-decoration:
          underline;

        text-decoration-color:
          rgba(
            180,
            147,
            90,
            .55
          );

        text-underline-offset:
          3px;
      }


      /* =====================================================
         FAQ VERSION
         ===================================================== */

      .${ITEM}.${ITEM}--faq {

        border-color:
          rgba(
            12,
            49,
            43,
            .14
          );
      }


      .${ITEM}.${ITEM}--faq
      .${ITEM}__button {

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .065
            )
            0%,

            rgba(
              12,
              49,
              43,
              .12
            )
            50%,

            rgba(
              12,
              49,
              43,
              .19
            )
            100%
          ),
          #F7F2E9;
      }


      .${ITEM}.${ITEM}--faq
      .${ITEM}__button[
        aria-expanded="true"
      ] {

        background:
          linear-gradient(
            180deg,

            rgba(
              12,
              49,
              43,
              .11
            )
            0%,

            rgba(
              12,
              49,
              43,
              .20
            )
            50%,

            rgba(
              12,
              49,
              43,
              .28
            )
            100%
          ),
          #F7F2E9;
      }


      /* =====================================================
         MOBILE
         ===================================================== */

      @media (
        max-width:
        640px
      ) {

        #additional-info
        button[
          commandfor="features-details"
        ],

        #additional-info
        button[
          aria-controls="features-details"
        ] {

          min-height:
            58px !important;

          padding:
            9px
            11px
            9px
            13px !important;

          border-radius:
            15px !important;
        }


        #additional-info
        button[
          commandfor="features-details"
        ]
        > span:first-child,

        #additional-info
        button[
          aria-controls="features-details"
        ]
        > span:first-child {

          font-size:
            14px !important;
        }


        #additional-info
        button[
          commandfor="features-details"
        ]
        > span:last-child,

        #additional-info
        button[
          aria-controls="features-details"
        ]
        > span:last-child {

          width:
            36px !important;

          height:
            36px !important;

          min-width:
            36px !important;
        }


        #features-details
        > div {

          margin-top:
            8px !important;

          padding:
            3px
            1px
            5px !important;
        }


        .${ROOT} {

          gap:
            8px;
        }


        .${ROOT}__intro {

          padding:
            12px
            13px;

          border-radius:
            12px;

          font-size:
            13.5px;

          line-height:
            1.9;
        }


        .${ROOT}__divider {

          min-height:
            46px;

          margin-top:
            10px;

          padding:
            9px
            13px;

          border-radius:
            12px;

          font-size:
            14px;
        }


        .${ITEM} {

          border-radius:
            13px;
        }


        .${ITEM}__button {

          min-height:
            54px;

          padding:
            9px
            10px
            9px
            12px;

          gap:
            9px;
        }


        .${ITEM}__title {

          font-size:
            13.5px;

          line-height:
            1.7;
        }


        .${ITEM}__arrow {

          width:
            33px;

          height:
            33px;

          flex-basis:
            33px;
        }


        .${ITEM}__arrow
        svg {

          width:
            16px;

          height:
            16px;
        }


        .${ITEM}__content {

          padding:
            14px
            14px
            15px;

          font-size:
            13.3px;

          line-height:
            1.9;
        }

      }


      /* =====================================================
         VERY SMALL MOBILE
         ===================================================== */

      @media (
        max-width:
        360px
      ) {

        .${ITEM}__title {

          font-size:
            13px;
        }


        .${ITEM}__content {

          font-size:
            13px;
        }

      }


      /* =====================================================
         REDUCED MOTION
         ===================================================== */

      @media (
        prefers-reduced-motion:
        reduce
      ) {

        #additional-info
        button[
          commandfor="features-details"
        ],

        #additional-info
        button[
          aria-controls="features-details"
        ],

        .${ITEM},

        .${ITEM}__button,

        .${ITEM}__arrow,

        .${ITEM}__arrow
        svg,

        .${ITEM}__panel {

          transition:
            none !important;
        }

      }

    `;

    document.head.appendChild(
      style
    );
  }


  /* =========================================================
     DETECT BOLD PARAGRAPH
     ========================================================= */

  function onlyBoldParagraph(
    el
  ) {
    if (
      !(
        el instanceof
        HTMLElement
      ) ||
      el.tagName !==
      "P"
    ) {
      return false;
    }

    const strong =
      el.querySelector(
        ":scope > strong, :scope > b"
      );

    if (
      !strong
    ) {
      return false;
    }

    return (
      clean(
        el.textContent
      ) ===
      clean(
        strong.textContent
      )
    );
  }


  /* =========================================================
     KNOWN HEADINGS
     ========================================================= */

  function looksLikeKnownHeading(
    text
  ) {
    const t =
      clean(
        text
      );

    if (
      !t ||
      t.length >
      CFG.headingMax
    ) {
      return false;
    }

    /*
      Questions
    */

    if (
      /[؟?]\s*$/.test(
        t
      )
    ) {
      return true;
    }

    /*
      Ends in colon
    */

    if (
      /[::]\s*$/.test(
        t
      )
    ) {
      return true;
    }

    return /^(?:محتويات|المحتويات|مميزات|المميزات|التفاصيل|تفاصيل|اختيار|اختيارات|اختيار الأصناف|اختيار الصواني|كيف|ماذا|متى|هل|لأي|طريقة|موعد|التوصيل|موعد التوصيل|تاريخ الاستلام|موعد الاستلام|التأمين|التامين|التأمين على الصواني|التامين على الصواني|الاسترجاع|سياسة الاسترجاع|شروط الاسترجاع|التعديل|تعديل الطلب|مهم قبل الطلب|تنبيه|ملاحظة مهمة|مناسب لأي استخدام|ما الذي يميز|ما الذي يميز المنتج|الأسئلة الشائعة|الاسئلة الشائعة|محتويات الباقة|محتويات المنتج)\b/i
      .test(
        t
      );
  }


  /* =========================================================
     DIVIDERS
     ========================================================= */

  function isDivider(
    text
  ) {
    return /^(?:الأسئلة الشائعة|الاسئلة الشائعة)$/i
      .test(
        clean(
          text
        )
      );
  }


  /* =========================================================
     DETECT HEADINGS
     ========================================================= */

  function isHeadingNode(
    node,
    index,
    children
  ) {
    if (
      !(
        node instanceof
        HTMLElement
      )
    ) {
      return false;
    }

    const text =
      clean(
        node.textContent
      );

    if (
      !text ||
      text.length >
      CFG.headingMax
    ) {
      return false;
    }

    /*
      H2 - H6
    */

    if (
      /^H[2-6]$/.test(
        node.tagName
      )
    ) {
      return true;
    }

    /*
      Bold paragraph
    */

    if (
      onlyBoldParagraph(
        node
      )
    ) {
      return true;
    }

    /*
      Known headings
    */

    if (
      looksLikeKnownHeading(
        text
      )
    ) {
      return true;
    }

    /*
      First paragraph can be product heading
    */

    if (
      index === 0 &&
      node.tagName ===
        "P" &&
      text.length <=
        90 &&
      children.length >
        1
    ) {

      const nextText =
        clean(
          children[
            1
          ]?.textContent
        );

      if (
        nextText.length >=
          45 &&
        !/[.!؟?]\s*$/.test(
          text
        )
      ) {
        return true;
      }
    }

    return false;
  }


  /* =========================================================
     ARROW
     ========================================================= */

  function createArrow() {
    const span =
      document.createElement(
        "span"
      );

    span.className =
      `${ITEM}__arrow`;

    span.setAttribute(
      "aria-hidden",
      "true"
    );

    span.innerHTML = `
      <svg
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="m7 9.5 5 5 5-5"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `;

    return span;
  }


  /* =========================================================
     OPEN / CLOSE
     ========================================================= */

  function setOpen(
    item,
    open
  ) {
    const button =
      item.querySelector(
        `.${ITEM}__button`
      );

    const panel =
      item.querySelector(
        `.${ITEM}__panel`
      );

    if (
      !button ||
      !panel
    ) {
      return;
    }

    button.setAttribute(
      "aria-expanded",
      open
        ? "true"
        : "false"
    );

    panel.dataset.open =
      open
        ? "true"
        : "false";

    panel.setAttribute(
      "aria-hidden",
      open
        ? "false"
        : "true"
    );
  }


  /* =========================================================
     CREATE ITEM
     ========================================================= */

  function createItem(
    root,
    title,
    nodes,
    order,
    faqMode = false
  ) {
    const item =
      document.createElement(
        "section"
      );

    item.className =
      ITEM;

    if (
      faqMode
    ) {
      item.classList.add(
        `${ITEM}--faq`
      );
    }

    const button =
      document.createElement(
        "button"
      );

    button.type =
      "button";

    button.className =
      `${ITEM}__button`;

    const id =
      `cloudies-product-desc-v5-${Date.now()}-${order}-${Math.random()
        .toString(36)
        .slice(2, 7)}`;

    button.setAttribute(
      "aria-controls",
      id
    );

    button.setAttribute(
      "aria-expanded",
      "false"
    );

    const titleElement =
      document.createElement(
        "span"
      );

    titleElement.className =
      `${ITEM}__title`;

    titleElement.textContent =
      title;

    button.append(
      titleElement,
      createArrow()
    );


    /* ------------------------------
       Panel
       ------------------------------ */

    const panel =
      document.createElement(
        "div"
      );

    panel.id =
      id;

    panel.className =
      `${ITEM}__panel`;


    const inner =
      document.createElement(
        "div"
      );

    inner.className =
      `${ITEM}__panel-inner`;


    const content =
      document.createElement(
        "div"
      );

    content.className =
      `${ITEM}__content`;


    nodes.forEach(
      node => {
        content.appendChild(
          node
        );
      }
    );


    inner.appendChild(
      content
    );

    panel.appendChild(
      inner
    );


    item.append(
      button,
      panel
    );


    setOpen(
      item,
      CFG.firstOpen &&
      order === 0
    );


    /* =====================================================
       CLICK
       ===================================================== */

    button.addEventListener(
      "click",
      () => {

        const willOpen =
          button.getAttribute(
            "aria-expanded"
          ) !==
          "true";


        /*
          One internal section
          at a time
        */

        if (
          willOpen &&
          CFG.oneAtATime
        ) {

          root
            .querySelectorAll(
              `.${ITEM}`
            )
            .forEach(
              other => {

                if (
                  other !==
                  item
                ) {
                  setOpen(
                    other,
                    false
                  );
                }

              }
            );
        }


        setOpen(
          item,
          willOpen
        );

      }
    );


    return item;
  }


  /* =========================================================
     TRANSFORM DESCRIPTION
     ========================================================= */

  function transform(
    prose
  ) {
    if (
      !(
        prose instanceof
        HTMLElement
      )
    ) {
      return;
    }


    /*
      Already processed
    */

    if (
      prose.dataset
        .cloudiesProductDescV5 ===
      "1"
    ) {
      return;
    }


    const children =
      Array.from(
        prose.children
      );


    if (
      !children.length
    ) {
      return;
    }


    const headingIndexes =
      [];


    children.forEach(
      (
        node,
        index
      ) => {

        if (
          isHeadingNode(
            node,
            index,
            children
          )
        ) {
          headingIndexes.push(
            index
          );
        }

      }
    );


    /*
      لو الوصف لا يحتوي عناوين
      نتركه كما هو
    */

    if (
      !headingIndexes.length
    ) {
      return;
    }


    const root =
      document.createElement(
        "div"
      );

    root.className =
      ROOT;


    const first =
      headingIndexes[
        0
      ];


    /* =====================================================
       INTRO BEFORE FIRST HEADING
       ===================================================== */

    if (
      first >
      0
    ) {

      const intro =
        document.createElement(
          "div"
        );

      intro.className =
        `${ROOT}__intro`;


      children
        .slice(
          0,
          first
        )
        .forEach(
          node => {

            intro.appendChild(
              node
            );

          }
        );


      root.appendChild(
        intro
      );
    }


    let accordionOrder =
      0;

    let faqMode =
      false;


    /* =====================================================
       BUILD
       ===================================================== */

    headingIndexes.forEach(
      (
        headingIndex,
        idx
      ) => {

        const next =
          headingIndexes[
            idx + 1
          ] !== undefined

            ? headingIndexes[
                idx + 1
              ]

            : children.length;


        const headingNode =
          children[
            headingIndex
          ];


        const title =
          clean(
            headingNode
              .textContent
          );


        const contentNodes =
          children.slice(
            headingIndex +
            1,
            next
          );


        /* =================================================
           FAQ DIVIDER
           ================================================= */

        if (
          isDivider(
            title
          )
        ) {

          const divider =
            document.createElement(
              "div"
            );

          divider.className =
            `${ROOT}__divider`;

          divider.textContent =
            title;

          root.appendChild(
            divider
          );

          faqMode =
            true;

          headingNode.remove();

          return;
        }


        /* =================================================
           TITLE WITHOUT CONTENT
           ================================================= */

        if (
          !contentNodes.length
        ) {

          const divider =
            document.createElement(
              "div"
            );

          divider.className =
            `${ROOT}__divider`;

          divider.textContent =
            title;

          root.appendChild(
            divider
          );

          headingNode.remove();

          return;
        }


        /* =================================================
           ACCORDION ITEM
           ================================================= */

        const item =
          createItem(
            root,
            title,
            contentNodes,
            accordionOrder++,
            faqMode
          );


        root.appendChild(
          item
        );


        headingNode.remove();

      }
    );


    prose.replaceChildren(
      root
    );


    prose.dataset
      .cloudiesProductDescV5 =
      "1";
  }


  /* =========================================================
     OUTER BUTTON ACCESSIBILITY
     ========================================================= */

  function improveOuterButton() {
    document
      .querySelectorAll(
        CFG.outerButtonSelector
      )
      .forEach(
        button => {

          if (
            button.dataset
              .cloudiesFeaturesV5 ===
            "1"
          ) {
            return;
          }


          button.dataset
            .cloudiesFeaturesV5 =
            "1";


          /*
            تحسين النص للقارئ
          */

          if (
            !button.getAttribute(
              "aria-label"
            )
          ) {
            button.setAttribute(
              "aria-label",
              "عرض المميزات والتفاصيل"
            );
          }

        }
      );
  }


  /* =========================================================
     RUN
     ========================================================= */

  function run() {
    injectStyles();

    improveOuterButton();


    document
      .querySelectorAll(
        CFG.rootSelector
      )
      .forEach(
        prose => {

          transform(
            prose
          );

        }
      );
  }


  /* =========================================================
     SCHEDULE
     ========================================================= */

  let scheduled =
    false;


  function schedule() {
    if (
      scheduled
    ) {
      return;
    }


    scheduled =
      true;


    requestAnimationFrame(
      () => {

        scheduled =
          false;

        run();

      }
    );
  }


  /* =========================================================
     START
     ========================================================= */

  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      run,
      {
        once:
          true
      }
    );

  }
  else {

    run();

  }


  /* =========================================================
     ZID DYNAMIC CONTENT
     ========================================================= */

  const observer =
    new MutationObserver(
      schedule
    );


  if (
    document.body
  ) {

    observer.observe(
      document.body,
      {
        childList:
          true,

        subtree:
          true
      }
    );

  }

})();


/* CLOUDIES GLOBAL DISPLAY NORMALIZER V39 */
(() => {
  "use strict";

  /*
    الهدف:
    أي نص ظاهر للعميل يحتوي على:
    الحلى / الحلي / حلى / حلي / الحالي / حالي
    يظهر دائمًا بصيغة «الحالى».

    مهم:
    هذا خاص بالعرض فقط. V39 يوحّد مفاتيح المجموعات داخليًا قبل التجميع،
    لذلك تغيير النص الظاهر لا ينشئ مجموعات مكررة.
  */

  const TARGET = "الحالى";

  const TEXT_PATTERN =
    /((?:ال)?(?:حلى|حلي|حالي|حالى|حلا)(\s+)(ال)?زف[هة])|(?:الحلى|الحلي|الحالي|الحالى|حلى|حلي|حالي|حالى)/g;

  const SKIP_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEXTAREA",
    "CODE",
    "PRE"
  ]);

  const DISPLAY_ATTRIBUTES = [
    "placeholder",
    "title",
    "aria-label",
    "alt"
  ];

  function replaceDisplayText(value) {
    const source = String(value ?? "");
    return source.replace(TEXT_PATTERN, (match, zaffa, spacing, definite) => {
      if (!zaffa) return TARGET;
      return (definite ? 'حلى الزفة' : 'حلى زفة');
    });
  }

  function shouldSkipElement(element) {
    if (!(element instanceof Element)) return true;
    return SKIP_TAGS.has(element.tagName);
  }

  function fixTextNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;

    const parent = node.parentElement;
    if (!parent || shouldSkipElement(parent)) return;

    const oldValue = node.nodeValue || "";
    if (!TEXT_PATTERN.test(oldValue)) {
      TEXT_PATTERN.lastIndex = 0;
      return;
    }
    TEXT_PATTERN.lastIndex = 0;

    const newValue = replaceDisplayText(oldValue);
    if (newValue !== oldValue) {
      node.nodeValue = newValue;
    }
  }

  function fixAttributes(element) {
    if (!(element instanceof Element) || shouldSkipElement(element)) return;

    DISPLAY_ATTRIBUTES.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;

      const oldValue = element.getAttribute(attribute) || "";
      const newValue = replaceDisplayText(oldValue);

      if (newValue !== oldValue) {
        element.setAttribute(attribute, newValue);
      }
    });
  }

  function scan(root) {
    if (!root) return;

    if (root.nodeType === Node.TEXT_NODE) {
      fixTextNode(root);
      return;
    }

    if (!(root instanceof Element) && root !== document) return;

    if (root instanceof Element) {
      if (shouldSkipElement(root)) return;
      fixAttributes(root);
    }

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            return shouldSkipElement(node)
              ? NodeFilter.FILTER_REJECT
              : NodeFilter.FILTER_ACCEPT;
          }

          const parent = node.parentElement;
          return parent && !shouldSkipElement(parent)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        }
      }
    );

    let current = walker.nextNode();

    while (current) {
      if (current.nodeType === Node.TEXT_NODE) {
        fixTextNode(current);
      }
      else if (current.nodeType === Node.ELEMENT_NODE) {
        fixAttributes(current);
      }

      current = walker.nextNode();
    }
  }

  let scheduled = false;
  const pendingRoots = new Set();

  function scheduleScan(root) {
    if (root) pendingRoots.add(root);
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;

      const roots = [...pendingRoots];
      pendingRoots.clear();

      if (!roots.length) {
        scan(document.body || document.documentElement);
        return;
      }

      roots.forEach(scan);
    });
  }

  function start() {
    scan(document.body || document.documentElement);

    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === "characterData") {
          scheduleScan(mutation.target);
          return;
        }

        mutation.addedNodes.forEach(node => {
          scheduleScan(node);
        });
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
  else {
    start();
  }
})();

/* CLOUDIES V46: V43 legacy paid-trays module removed to avoid
   duplicate listeners/price state. V46 is the only paid-trays controller. */

/* Disable V46 tray UI; preserve its shape-validation code. */
window.__CLOUDIES_V57_ONE_LIST__=true;
/* CLOUDIES V46 — OPTIONAL 0-2 PAID TRAYS + REQUIRED SHAPES — SINGLE CONTROLLER */
(() => {
  "use strict";

  if (window.__cloudiesV46Options) return;
  window.__cloudiesV46Options = true;

  if (!/^(?:www\.)?cloudies\.co$/i.test(location.hostname)) return;

  const ID = "cloudies-v46-trays";
  const CSSID = "cloudies-v46-css";

  const norm = v => String(v || "")
    .normalize("NFKC")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u0640\u064B-\u065F]/g, "")
    .replace(/[٠-٩]/g, c => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)))
    .replace(/[۰-۹]/g, c => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/\s+/g, " ")
    .trim();

  const key = v => norm(v)
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase();

  const isTray = v => /صينيه|صواني/.test(key(v));

  // Only Economic Package 1 and 2 can add up to five paid trays.
  // Read the actual product title at render / click time, not script evaluation.
  function isEconomyOneOrTwo() {
    const titles = [
      document.querySelector("main h1")?.textContent,
      document.querySelector("h1")?.textContent,
      document.querySelector('meta[property="og:title"]')?.content,
      document.title
    ];
    return titles.some(title => {
      if (!title) return false;
      const name = key(title).replace(/[–—_\-]+/g, " ");
      return /(?:^|\s)(?:ال)?اقتصادي(?:ه)?\s*(?:رقم\s*)?(?:الاول(?:ي)?|الثاني(?:ه)?|التاني(?:ه)?|1|2)(?=$|[\s():|])/u.test(name);
    });
  }
  const getCap = () => isEconomyOneOrTwo() ? 5 : 2;


  const priceOf = text => {
    const match = norm(text).match(
      /\(\s*\+\s*([\d,]+(?:\.\d{1,2})?)/
    );
    return match
      ? Number(match[1].replace(/,/g, ""))
      : null;
  };

  const qtyOf = text => {
    const value = key(text);
    const match = value.match(
      /(?:×|x)\s*([1-5])\b|\b(?:عدد|كميه)\s*[:=]?\s*([1-5])\b/
    );

    if (match) return Number(match[1] || match[2]);
    return /(?:دبل|double)/i.test(value) ? 2 : 1;
  };

  const cleanName = text => norm(text)
    .replace(/\(\s*\+\s*[\d,.]+\s*[^)]*\)/g, "")
    .replace(/(?:×|x)\s*[1-5]\b/gi, "")
    .replace(/\b(?:عدد|كمية|كميه)\s*[:=]?\s*[1-5]\b/g, "")
    .replace(/(?:دبل|double)/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  const fmt = number =>
    Number.isFinite(number)
      ? number.toFixed(2) + " ر.س"
      : "غير محدد";

  const element = (tag, cls, text) => {
    const result = document.createElement(tag);
    if (cls) result.className = cls;
    if (text !== undefined) result.textContent = text;
    return result;
  };

  let state = null;
  let inNativeSync = false;
  let warning = "";

  function notify(input, checked) {
    if (input.checked === checked) return;

    input.checked = checked;
    input.dispatchEvent(
      new Event("input", { bubbles: true })
    );
    input.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  }

  function sourceFields(form) {
    // V57 handles paid add-on fields; keep V46 shape validation only.
    if (window.__CLOUDIES_V57_ONE_LIST__) return [];
    // V53's own native price carriers take precedence over the legacy paid checkbox UI.
    if ([...form.querySelectorAll('.custom-field__label,.custom-field__title')].some(el => /\[CL-(?:K|L)-(?:S|M)-[1-5]\]/.test(el.textContent || ''))) return [];
    return [...form.querySelectorAll(
      ".custom-field.custom-field--checkbox"
    )].filter(field => {
      const label = key(
        field.querySelector(
          ".custom-field__label,.custom-field__title"
        )?.textContent || ""
      );

      const matches =
        /(?:(?:اضف|اضافه|اضافي|اضافيه|دبل|مدفوع).{0,65}(?:صينيه|صواني)|(?:صينيه|صواني).{0,35}(?:اضاف|دبل|مدفوع))/.test(label);

      return (
        !/\[\s*عدد\s*[:=]/.test(label) &&
        matches &&
        !!field.querySelector(
          '.custom-field__option input[type="checkbox"]'
        )
      );
    });
  }

  function collect(form) {
    const fields = sourceFields(form);
    const map = new Map();

    fields.forEach(field => {
      field.querySelectorAll(
        '.custom-field__option input[type="checkbox"]'
      ).forEach(input => {
        const label = norm(
          input.closest(".custom-field__option")
            ?.querySelector(".custom-field__option-label")
            ?.textContent || input.name || ""
        );

        const name = cleanName(label);
        const id = key(name);

        if (!isTray(label) || !name || id === "on") {
          return;
        }

        if (!map.has(id)) {
          map.set(id, {
            name,
            options: [],
            ui: null
          });
        }

        const units = qtyOf(label);
        const amount = priceOf(label);
        // Never silently bill a non-priced or out-of-range choice.
        if (units < 1 || units > getCap()) return;
        map.get(id).options.push({ input, q: units, amount });
      });
    });

    return {
      form,
      fields,
      items: [...map.values()]
    };
  }

  const selected = item =>
    item.options.filter(option => option.input.checked);

  const qty = item =>
    selected(item).reduce(
      (sum, option) => sum + option.q,
      0
    );

  const count = () =>
    state
      ? state.items.reduce(
          (sum, item) => sum + qty(item),
          0
        )
      : 0;

  const allSelected = () =>
    state ? state.items.flatMap(selected) : [];

  function pricedChoice(item, wanted) {
    if (wanted === 0) return [];
    if (wanted < 0 || wanted > getCap()) return null;

    const priced = item.options.filter(option =>
      !option.input.disabled &&
      Number.isFinite(option.amount) &&
      option.amount > 0
    );

    const exact = priced.find(
      option => option.q === wanted
    );

    if (exact) return [exact];

    // A total of 2..5 may be made from distinct native paid options,
    // e.g. a priced ×2 option plus a priced ×1 option.
    // Never multiply one native checkbox: that would undercharge the customer.
    const available = priced.filter(option => option.q > 0 && option.q <= wanted);
    let found = null;
    function findCombo(index, remaining, combo) {
      if (remaining === 0) { found = [...combo]; return true; }
      if (index >= available.length || combo.length >= wanted) return false;
      for (let i = index; i < available.length; i++) {
        const option = available[i];
        if (option.q > remaining) continue;
        combo.push(option);
        if (findCombo(i + 1, remaining - option.q, combo)) return true;
        combo.pop();
      }
      return false;
    }
    findCombo(0, wanted, []);
    return found;
  }

  function choose(item, wanted) {
    if (!state || wanted < 0 || wanted > getCap()) return;

    const choice = pricedChoice(item, wanted);

    if (!choice) {
      warning =
        "لازم إضافة اختيار مدفوع للكمية دي في زد، علشان السعر يتحسب صح.";
      draw();
      return;
    }

    if (count() - qty(item) + wanted > getCap()) {
      warning =
        `الحد الأقصى ${getCap()} صواني إضافية للطلب كله.`;
      draw();
      return;
    }

    inNativeSync = true;

    try {
      item.options.forEach(option =>
        notify(option.input, false)
      );

      choice.forEach(option =>
        notify(option.input, true)
      );
    } finally {
      inNativeSync = false;
    }

    warning = "";
    draw();
  }

  function installCSS() {
    if (document.getElementById(CSSID)) return;

    const tag = element("style");
    tag.id = CSSID;

    tag.textContent = `
      #cloudies-v43-trays {
        display: none !important;
      }

      .cloudies-v46-native {
        display: none !important;
      }

      #${ID} {
        direction: rtl;
        padding: 15px;
        margin: 18px 0;
        border: 1px solid #dde8e1;
        border-radius: 13px;
        background: #fff;
        color: #163f3f;
      }

      #${ID} h3 {
        font-size: 17px;
        font-weight: 750;
        margin: 0 0 5px;
      }

      #${ID} .v46-desc {
        font-size: 12px;
        color: #68776f;
        line-height: 1.8;
        margin: 0 0 10px;
      }

      #${ID} .v46-summary {
        padding: 11px;
        border-radius: 10px;
        background: #f0f7f2;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.8;
      }

      #${ID} .v46-total-price {
        margin: 7px 0 10px;
        font-size: 13px;
        font-weight: 700;
      }

      #${ID} .v46-row {
        padding: 12px 0;
        border-top: 1px solid #e9efeb;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      #${ID} .v46-name {
        font-size: 13px;
        font-weight: 700;
      }

      #${ID} .v46-price {
        font-size: 11px;
        color: #697c72;
        margin-top: 3px;
      }

      #${ID} .v46-controls {
        display: flex;
        align-items: center;
        gap: 7px;
      }

      #${ID} .v46-controls button {
        min-width: 36px;
        min-height: 36px;
        border: 1px solid #cbd9d1;
        background: #fff;
        border-radius: 9px;
        color: #163f3f;
        font: inherit;
        cursor: pointer;
      }

      #${ID} .v46-controls button:disabled {
        cursor: not-allowed;
        opacity: .35;
      }

      #${ID} .v46-qty {
        font-size: 14px;
        font-weight: 800;
        min-width: 21px;
        text-align: center;
      }

      #${ID} .v46-notice {
        background: #fff8ed;
        color: #76532b;
        border: 1px solid #ebd8b8;
        border-radius: 9px;
        font-size: 12px;
        padding: 10px;
        margin: 10px 0 0;
        line-height: 1.8;
      }

      #${ID} .v46-notice.error {
        background: #fff1ef;
        border-color: #e8b9b5;
        color: #992a21;
      }

      .cloudies-shape-picker-v28.v46-shape-invalid {
        border: 2px solid #c33 !important;
        border-radius: 12px;
        scroll-margin-top: 100px;
      }

      .v46-shape-help {
        padding: 10px;
        margin: 8px 0;
        border: 1px solid #e1aaa3;
        background: #fff2ef;
        color: #9d2920;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.8;
      }
    `;

    document.head.appendChild(tag);
  }

  function draw() {
    if (!state) return;

    const root = document.getElementById(ID);
    if (!root) return;

    const n = count();

    const totalEl = root.querySelector(".v46-summary");

    totalEl.textContent =
      `إجمالي الصواني الإضافية: ${n} من ${getCap()} — ` +
      (n === 0
        ? "بدون إضافات"
        : "متبقي " + (getCap() - n));

    const chosen = allSelected();

    const allPriced = chosen.every(option =>
      Number.isFinite(option.amount) &&
      option.amount > 0
    );

    root.querySelector(".v46-total-price").textContent =
      !allPriced
        ? "مراجعة سعر الإضافات مطلوبة داخل زد"
        : "إجمالي سعر الصواني الإضافية: " +
          fmt(
            chosen.reduce(
              (sum, option) => sum + option.amount,
              0
            )
          );

    state.items.forEach(item => {
      if (!item.ui) return;

      const q = qty(item);

      item.ui.qty.textContent = String(q);
      item.ui.minus.disabled =
        q === 0 || !pricedChoice(item, q - 1);

      item.ui.plus.disabled =
        n >= getCap() || !pricedChoice(item, q + 1);

      item.ui.price.textContent = q
        ? "قيمة الاختيار في زد: " +
          fmt(
            selected(item).reduce(
              (sum, option) =>
                sum + (option.amount || 0),
              0
            )
          )
        : "سعر الصينية الواحدة: " +
          fmt(pricedChoice(item, 1)?.[0]?.amount);
    });

    const notice = root.querySelector(".v46-notice");

    const noDoubles = state.items.some(
      item => !pricedChoice(item, 2)
    );

    notice.textContent = warning || (
      noDoubles
        ? `ممكن تختار أنواع مختلفة لحد ${getCap()} صواني. تكرار نفس النوع يحتاج خيار ×العدد مسعّر في زد. السعر المعروض تقريبي من خيارات زد.`
        : `العميل يقدر يختار من 0 إلى ${getCap()} صواني إضافية حسب خيارات زد المسعّرة.`
    );

    notice.classList.toggle("error", !!warning);
  }

  function mount(data) {
    document.getElementById(ID)?.remove();

    state = data;
    installCSS();

    const root = element("section");
    root.id = ID;

    root.setAttribute(
      "aria-label",
      "إضافات الصواني المدفوعة"
    );

    root.append(
      element(
        "h3",
        null,
        "أضف صواني إضافية إلى طلبك"
      ),
      element(
        "p",
        "v46-desc",
        `اختياري: من 0 إلى ${getCap()} صواني إضافية إجماليًا. سعر كل اختيار بيضاف من زد.`
      )
    );

    root.append(
      element(
        "div",
        "v46-summary",
        `إجمالي الصواني الإضافية: 0 من ${getCap()}`
      ),
      element(
        "p",
        "v46-total-price",
        "إجمالي سعر الصواني الإضافية: 0.00 ر.س"
      )
    );

    data.items.forEach(item => {
      const row = element("div", "v46-row");
      const left = element("div");

      left.appendChild(
        element("div", "v46-name", item.name)
      );

      const price = element("div", "v46-price");
      left.appendChild(price);

      const controls = element("div", "v46-controls");

      const minus = element("button", null, "−");
      const counter = element("span", "v46-qty", "0");
      const plus = element("button", null, "+");

      minus.type = "button";
      plus.type = "button";

      minus.setAttribute(
        "aria-label",
        "تقليل " + item.name
      );

      plus.setAttribute(
        "aria-label",
        "زيادة " + item.name
      );

      minus.addEventListener(
        "click",
        () => choose(item, qty(item) - 1)
      );

      plus.addEventListener(
        "click",
        () => choose(item, qty(item) + 1)
      );

      controls.append(minus, counter, plus);

      row.append(left, controls);
      root.appendChild(row);

      item.ui = {
        qty: counter,
        minus,
        plus,
        price
      };
    });

    const notice = element("p", "v46-notice");
    notice.setAttribute("role", "status");
    root.appendChild(notice);

    data.fields[0].insertAdjacentElement(
      "beforebegin",
      root
    );

    data.fields.forEach(field =>
      field.classList.add("cloudies-v46-native")
    );

    draw();
  }

  function scan() {
    const form = document.querySelector("#product-form");
    if (!form) return;

    const data = collect(form);

    if (!data.fields.length || !data.items.length) {
      return;
    }

    const same =
      state?.form === form &&
      state.fields.length === data.fields.length &&
      state.fields.every(
        (field, index) => field === data.fields[index]
      ) &&
      state.items.length === data.items.length &&
      state.items.every((item, index) =>
        item.options.length === data.items[index].options.length &&
        item.options.every((opt, j) =>
          opt.input === data.items[index].options[j].input
        )
      ) &&
      document.getElementById(ID);

    if (!same) mount(data);
  }

  function shapeStorageFields(form) {
    return [
      ...form.querySelectorAll(".custom-field--text")
    ].filter(field => {
      const title = key(
        field.querySelector(".custom-field__label")
          ?.textContent || ""
      );

      return (
        /صواني/.test(title) &&
        /\[\s*مجموعه\s*=/.test(title)
      );
    });
  }

  function shapeRequirements(form) {
    const pickers = [
      ...form.querySelectorAll(
        ".cloudies-shape-picker-v28"
      )
    ];

    return pickers.filter(picker => {
      const needed = Number(
        picker.dataset.requiredCount || 0
      );

      if (!needed) return false;

      const cards = [
        ...picker.querySelectorAll(
          ".cloudies-shape-picker-v28__card"
        )
      ];

      const chosen = cards.filter(
        card => Number(card.dataset.qty || 0) > 0
      );

      const total = chosen.reduce(
        (sum, card) =>
          sum + Number(card.dataset.qty || 0),
        0
      );

      if (total !== needed) return true;

      if (picker.dataset.preferenceMode === "1") {
        const ranks = chosen
          .map(card => Number(card.dataset.rank || 0))
          .sort((a, b) => a - b);

        return (
          chosen.length !== 3 ||
          ranks.join(",") !== "1,2,3"
        );
      }

      return false;
    });
  }

  function shapesOK(form, showError) {
    const pickers = [
      ...form.querySelectorAll(
        ".cloudies-shape-picker-v28"
      )
    ];

    const missing =
      pickers.length === 0 &&
      shapeStorageFields(form).length > 0;

    form.querySelector(".v46-shape-missing")?.remove();

    if (missing && showError) {
      const error = element(
        "p",
        "v46-shape-help v46-shape-missing",
        "اختيار شكل الصواني إجباري، لكن قائمة الأشكال لم تظهر بعد. لا يمكن إكمال الطلب بدونها."
      );

      shapeStorageFields(form)[0].insertAdjacentElement(
        "beforebegin",
        error
      );

      error.scrollIntoView({
        block: "center",
        behavior: "smooth"
      });
    }

    if (missing) return false;

    const invalid = shapeRequirements(form);

    [
      ...form.querySelectorAll(
        ".cloudies-shape-picker-v28"
      )
    ].forEach(picker => {
      const fail = invalid.includes(picker);

      picker.classList.toggle(
        "v46-shape-invalid",
        fail && showError
      );

      picker.querySelector(".v46-shape-help")?.remove();

      if (fail && showError) {
        const required = Number(
          picker.dataset.requiredCount || 0
        );

        const total = [
          ...picker.querySelectorAll(
            ".cloudies-shape-picker-v28__card"
          )
        ].reduce(
          (sum, card) =>
            sum + Number(card.dataset.qty || 0),
          0
        );

        const msg = element(
          "p",
          "v46-shape-help",
          `اختيار شكل الصواني إجباري: كمّل ${required} اختيارات قبل إضافة البكج للسلة (${total}/${required}).`
        );

        picker.querySelector(
          ".cloudies-shape-picker-v28__head"
        )?.insertAdjacentElement("afterend", msg);

        if (!msg.isConnected) {
          picker.prepend(msg);
        }
      }
    });

    if (invalid.length && showError) {
      invalid[0].scrollIntoView({
        block: "center",
        behavior: "smooth"
      });
    }

    return invalid.length === 0;
  }

  function validForm(form, showError = true) {
    scan();

    const n = count();

    const validTrays =
      n <= getCap() &&
      allSelected().every(option =>
        Number.isFinite(option.amount) &&
        option.amount > 0
      );

    if (!validTrays) {
      warning =
        `اختار بحد أقصى ${getCap()} صواني إضافية، وتأكد إن كل اختيار له سعر صحيح داخل زد.`;

      draw();

      if (showError) {
        document.getElementById(ID)?.scrollIntoView({
          block: "center",
          behavior: "smooth"
        });
      }

      return false;
    }

    return shapesOK(form, showError);
  }

  function guard(event) {
    const form = document.querySelector("#product-form");
    if (!form) return;

    const isSubmit =
      event.type === "submit" &&
      event.target === form;

    const addButton =
      event.type === "click" &&
      event.target?.closest?.(
        '[data-add-to-cart-form="product-form"],#product-form button[type="submit"],button[form="product-form"][type="submit"]'
      );

    if (!isSubmit && !addButton) return;
    if (validForm(form, true)) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }

  window.addEventListener("click", guard, true);
  window.addEventListener("submit", guard, true);

  document.addEventListener(
    "change",
    event => {
      if (
        inNativeSync ||
        !state ||
        !state.fields.some(field =>
          field.contains(event.target)
        )
      ) {
        return;
      }

      if (count() > getCap() && event.target?.checked) {
        inNativeSync = true;

        try {
          notify(event.target, false);
        } finally {
          inNativeSync = false;
        }

        warning =
          `مسموح بحد أقصى ${getCap()} صواني إضافية للطلب.`;
      } else {
        warning = "";
      }

      requestAnimationFrame(draw);
    },
    true
  );

  document.addEventListener(
    "click",
    event => {
      if (
        event.target?.closest?.(
          ".cloudies-shape-picker-v28"
        )
      ) {
        setTimeout(() => {
          const form =
            document.querySelector("#product-form");

          if (form) shapesOK(form, false);
        }, 0);
      }

      if (
        event.target?.closest?.(
          "[data-open-quick-view]"
        )
      ) {
        let attempts = 0;

        const timer = setInterval(() => {
          scan();
          if (++attempts >= 12) {
            clearInterval(timer);
          }
        }, 300);
      }
    },
    true
  );

  function start() {
    scan();

    let attempts = 0;

    const timer = setInterval(() => {
      scan();

      if (++attempts >= 14) {
        clearInterval(timer);
      }
    }, 550);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );
  } else {
    start();
  }
})();


/* CLOUDIES V53 | Native paid extras: tolerant discovery, one dropdown, no invented charges. */
(()=>{
  'use strict';
  if(window.__CLOUDIES_V65_ACTIVE__)return;window.__CLOUDIES_V65_ACTIVE__=true;
  const MAX=5,STYLE_ID='cloudies-v64-grid-css';
  const norm=value=>String(value??'').normalize('NFKC').replace(/[\u061c\u064b-\u065f\u0670\u0640\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[أإآ]/g,'ا').replace(/[ىی]/g,'ي').replace(/ة/g,'ه').replace(/[٬,]/g,'').replace(/٫/g,'.').replace(/\s+/g,' ').trim().toLowerCase();
  const money=n=>Number(n).toFixed(2)+' ر.س';
  const title=f=>f.querySelector('.custom-field__label,.custom-field__title,legend,:scope > label')?.textContent||f.closest('.custom-field-wrapper')?.querySelector('.custom-field__label,.custom-field__title,legend')?.textContent||'';
  const allInputs=f=>[...f.querySelectorAll('input[type="checkbox"]')].filter(x=>x.closest('.custom-field')===f);
  const rowOf=input=>{
    const f=input.closest('.custom-field');let el=input.parentElement, best=el;
    for(let i=0;el&&el!==f&&i<7;i++,el=el.parentElement){
      if(el.querySelectorAll('input[type="checkbox"]').length!==1)break;
      best=el;
      if(el.matches('.custom-field__option,.custom-field__item,.checkbox-option,.custom-checkbox'))return el;
    }return best;
  };
  const textOf=input=>[rowOf(input)?.textContent||'',input.labels?.[0]?.textContent||'',input.getAttribute('aria-label')||''].filter(Boolean).join(' ').replace(/\s+/g,' ').trim();
  const number=x=>{const t=norm(x);return /^\d+(?:\.\d{1,2})?$/.test(t)?Number(t):NaN};
  function nativePrice(input){
    const row=rowOf(input);const priceNodes=row?[...row.querySelectorAll('[data-additional-price],[data-option-price],[data-price],[data-additional_price],[data-option_price],.custom-field__option-price,.custom-field__price,.price,[class*="price"]')]:[];
    for(const node of [input,row,...priceNodes]){if(!node)continue;for(const key of ['data-additional-price','data-option-price','data-price','data-additional_price','data-option_price']){const p=number(node.getAttribute(key));if(p>0)return p;}}
    const parse=t=>{const m=norm(t).match(/\+\s*[^\d()+]{0,36}(\d+(?:\.\d{1,2})?)(?![\d.])/);return m?number(m[1]):NaN;};
    for(const node of priceNodes){let p=parse(node.textContent);if(p>0)return p;const m=norm(node.textContent).match(/^(?:[^\d()+]{0,18})(\d+(?:\.\d{1,2})?)(?:[^\d()+]{0,18})$/);if(m&&(p=number(m[1]))>0)return p;}
    const p=parse(textOf(input));if(p>0)return p;
    // A plain price in a native label is not enough to prove that Zid charges it.
    return NaN;
  }
  window.__CLOUDIES_V53_NATIVE_PRICE__=nativePrice;window.__CLOUDIES_V53_NATIVE_ROW__=rowOf;
  const clean=t=>String(t||'').replace(/\(\s*\+[^)]*\)/g,'').replace(/\s+/g,' ').trim();
  const nameOf=i=>clean(rowOf(i)?.querySelector('.custom-field__option-label')?.textContent||i.labels?.[0]?.textContent||rowOf(i)?.textContent||i.value||'اختيار');
  const isBase=f=>{const t=norm(title(f));return /(?:اضف|اضافه).{0,60}(?:صواني|صينيه)|(?:صواني|صينيه).{0,35}(?:اضافيه|اضافه)/.test(t)&&!/رسوم|تكرار|شكل|تامين|اهرام/.test(t)&&!/\[\s*عدد\s*=/.test(t)&&allInputs(f).length>0;};
  const feeCode=f=>norm(title(f)).match(/\[\s*cl\s*-\s*r\s*-\s*([kl])\s*-\s*(pool|[1-4])\s*\]/i);
  const copyNumber=t=>Number(norm(t).match(/(?:نسخه|رقم|copy|slot)\s*[:#-]?\s*([1-4])(?:\D|$)/)?.[1]||0);
  const detail=f=>[...f.querySelectorAll('.custom-field')].find(x=>/تفاصيل\s*اختيارات\s*الباقه|ملاحظ(?:ه|ات)/.test(norm(title(x)))&&x.querySelector('textarea,input[type="text"],input:not([type])'))?.querySelector('textarea,input[type="text"],input:not([type])')||null;
  const setCheck=(i,v)=>{if(i.isConnected&&!i.disabled&&i.checked!==v)i.click();};
  const strip=t=>String(t||'').replace(/\[\[الصواني_الإضافية\]\][\s\S]*?\[\[\/الصواني_الإضافية\]\]/g,'').split(/\s*\|\s*/).filter(x=>x.trim()&&!/^الصواني الإضافية: /.test(x.trim())).join(' | ').trim();
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function style() {
    if(document.getElementById(STYLE_ID))return;
    const el=document.createElement('style');el.id=STYLE_ID;
    el.textContent=`
      .cloudies-v64-source{display:none!important}
      .cloudies-v64{direction:rtl;margin:15px 0 20px;padding:13px;background:#fff;border:1px solid #dbe4db;border-radius:14px;color:#163f3f;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}
      .cloudies-v64 *{box-sizing:border-box}
      .cloudies-v64__head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:6px}
      .cloudies-v64__title{font-size:15px;font-weight:800;line-height:1.7}
      .cloudies-v64__count{display:inline-flex;align-items:center;justify-content:center;background:#eff7f2;border-radius:999px;padding:5px 12px;font:700 12px/1.2 system-ui,sans-serif;direction:ltr;white-space:nowrap}
      .cloudies-v64__info{font-size:11px;color:#687a70;line-height:1.7;margin-bottom:12px}
      .cloudies-v64__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:435px;overflow:auto;overscroll-behavior:contain;padding:3px;scrollbar-width:thin}
      .cloudies-v64__row{min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid #e2e9e3;background:#fff;border-radius:10px;padding:8px 9px;min-height:75px;transition:background .15s,border-color .15s}
      .cloudies-v64__row.is-selected{background:#faf6ef;border-color:#d4b786}
      .cloudies-v64__item{display:flex;align-items:center;gap:8px;min-width:0;flex:1;cursor:pointer;border:0;background:none;color:inherit;text-align:right;padding:0;font:inherit}
      .cloudies-v64__check{flex:0 0 19px;width:19px;height:19px;border:1px solid #b6c9bf;border-radius:5px;background:#fff;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;font-weight:700}
      .cloudies-v64__row.is-selected .cloudies-v64__check{background:#163f3f;border-color:#163f3f}
      .cloudies-v64__row.is-selected .cloudies-v64__check::before{content:'✓'}
      .cloudies-v64__desc{min-width:0;flex:1}
      .cloudies-v64__name{font-size:12px;font-weight:700;line-height:1.5;overflow-wrap:anywhere}
      .cloudies-v64__price{font-size:11px;color:#547364;font-weight:600;margin-top:3px;line-height:1.4}
      .cloudies-v64__controls{display:grid;grid-template-columns:32px 27px 32px;align-items:center;flex:0 0 auto;gap:0;border:1px solid #e0e8e2;border-radius:8px;overflow:hidden;direction:ltr;background:#fff}
      .cloudies-v64__controls button{border:0;background:#fff;color:#163f3f;width:32px;height:33px;font-size:19px;cursor:pointer}
      .cloudies-v64__controls button:disabled{color:#b8c7c0;cursor:not-allowed;background:#fbfcfb}
      .cloudies-v64__qty{text-align:center;font-weight:750;font-size:12px;font-variant-numeric:tabular-nums}
      .cloudies-v64__summary{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#eef6f1;padding:12px;border-radius:9px;font-size:12px;font-weight:750;margin-top:11px}
      .cloudies-v64__total{white-space:nowrap;direction:ltr}
      .cloudies-v64__hint{color:#64776b;font-size:11px;line-height:1.7;margin-top:8px}
      .cloudies-v64__hint.is-warning{color:#9c422e}
      @media(max-width:680px){.cloudies-v64{padding:11px}.cloudies-v64__grid{grid-template-columns:1fr;max-height:385px}.cloudies-v64__row{min-height:65px}}
      @media(min-width:681px) and (max-width:1050px){.cloudies-v64__grid{gap:6px}.cloudies-v64__controls{grid-template-columns:28px 23px 28px}.cloudies-v64__controls button{width:28px}}
    `;
    document.head.appendChild(el);
  }

  let active=null;
  function discover(form){
    const fields=[...form.querySelectorAll('.custom-field')];const bases=fields.filter(isBase);const fees=fields.filter(f=>feeCode(f)||/رسوم.*تكرار.*صواني/.test(norm(title(f))));return {form,bases,fees,inputs:[...bases,...fees].flatMap(allInputs)};
  }
  function setup(found){
    const {form,bases,fees,inputs}=found;if(!bases.length)return;
    const originals=bases.flatMap(allInputs);const feeInputs=fees.flatMap(allInputs);
    const detailInput=detail(form),controller=new AbortController(),signal=controller.signal;
    const items=[],byKey=new Map();
    for(const input of originals){const name=nameOf(input),price=nativePrice(input),key=norm(name)+':'+String(price);let item=byKey.get(key);
      if(!item){item={name,price,inputs:[],qty:0};byKey.set(key,item);items.push(item);}item.inputs.push(input);if(input.checked)item.qty++;
    }
    const slots=fees.flatMap(f=>{const m=feeCode(f);return allInputs(f).map(input=>({input,price:nativePrice(input),copy:m&&m[2]!=='pool'?Number(m[2]):copyNumber(textOf(input))}));}).filter(x=>x.copy&&x.price>0);
    const pyramidWeight=window.__cloudiesPackageOrderPolicy.weight;
    const used=()=>pyramidWeight()*(Number(window.CLOUDIES_V31?.paidStates?.reduce((n,x)=>n+(Number(x.qty)||0),0)||0)+[...form.querySelectorAll('.cl53-pyr-native-fallback input[type=checkbox]:checked')].filter(x=>!x.closest('.cl53-pyr-covered')).length);
    const root=el('section','cloudies-v64 cl53-extras');root.innerHTML=`<div class="cloudies-v64__head"><div class="cloudies-v64__title">أضف صواني إضافية إلى طلبك</div><span class="cloudies-v64__count"></span></div><p class="cloudies-v64__info">اختياري — اختر الحلى أو المالح، وحدد العدد. تُضاف الأسعار إلى سعر الباقة.</p><details class="cl51-trays-dropdown"><summary>اختر الصواني الإضافية <span aria-hidden="true">⌄</span></summary><div class="cloudies-v64__grid" role="group" aria-label="الصواني الإضافية"></div></details><div class="cloudies-v64__summary"><span class="cloudies-v64__chosen"></span><span class="cloudies-v64__total"></span></div><div class="cloudies-v64__hint" role="status" aria-live="polite"></div>`;
    const grid=root.querySelector('.cloudies-v64__grid'),hint=root.querySelector('.cloudies-v64__hint');
    const reset=el('button','cl53-reset','إلغاء رسوم التكرار السابقة');reset.type='button';reset.hidden=true;root.append(reset);
    let busy=false,locked=false;const ui=new Map();
    function plan(draft){
      if(draft.some(x=>x.qty<0||!Number.isInteger(x.qty)))return null;
      const total=draft.reduce((n,x)=>n+x.qty,0);if(total+used()>MAX)return null;
      const desired=new Map(inputs.map(i=>[i,false]));const repeats=[];let unknown=false,price=0;
      for(const x of draft){if(!x.qty)continue;
        const available=x.inputs.filter(i=>i.isConnected&&!i.disabled);if(!available.length)return null;
        if(!Number.isFinite(x.price)){if(x.qty>1)return null;unknown=true;}else price+=x.qty*x.price;
        // Native duplicate options may be genuine independently priced options.
        const initial=available.slice(0,x.qty);initial.forEach(i=>desired.set(i,true));
        for(let j=initial.length;j<x.qty;j++){if(!detailInput||!Number.isFinite(x.price))return null;repeats.push(x);}
      }
      const copies=new Set();for(const x of repeats){const slot=slots.find(o=>!copies.has(o.copy)&&o.input.isConnected&&!o.input.disabled&&Math.abs(o.price-x.price)<.02);if(!slot)return null;copies.add(slot.copy);desired.set(slot.input,true);}
      if([...desired].some(([i,v])=>i.disabled&&i.checked!==v))return null;
      return {total,desired,price,unknown};
    }
    // Recover quantities from our human-readable note only when they exactly match real checked fees.
    if(feeInputs.some(i=>i.checked)){
      const saved=String(detailInput?.value||'').split(/\s*\|\s*/).find(t=>/^الصواني الإضافية: /.test(t.trim()));
      const previous=items.map(x=>x.qty);
      if(saved)for(const x of items){const v=saved.replace(/^الصواني الإضافية: /,'').split('، ').find(t=>norm(t.split(' × ')[0])===norm(x.name));if(v&&x.qty){const n=Number(v.split(' × ').at(-1));if(Number.isInteger(n)&&n>=x.qty&&n<=MAX)x.qty=n;}}
      const recovered=plan(items);locked=!recovered||[...recovered.desired].some(([i,v])=>i.checked!==v);if(locked)items.forEach((x,i)=>x.qty=previous[i]);
    }
    function summary(){return items.filter(x=>x.qty).map(x=>`${x.name} × ${x.qty}`).join('، ');}
    root.cloudiesGetSummary=()=>summary()?'الصواني الإضافية: '+summary():'';
    function save(){if(locked)return false;if(!detailInput)return true;
      const old=strip(detailInput.value),v=[old,root.cloudiesGetSummary()].filter(Boolean).join(' | ');if(detailInput.maxLength>0&&v.length>detailInput.maxLength)return false;
      if(v!==detailInput.value){const proto=detailInput.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(detailInput,v);detailInput.dispatchEvent(new Event('input',{bubbles:true}));detailInput.dispatchEvent(new Event('change',{bubbles:true}));}return true;
    }
    function paint(message){const p=plan(items),total=items.reduce((n,x)=>n+x.qty,0);
      root.querySelector('.cloudies-v64__count').textContent=`${total} / ${MAX}`;
      root.querySelector('.cloudies-v64__chosen').textContent=`${total} صينية إضافية`;
      root.querySelector('.cloudies-v64__total').textContent=locked?'راجع الرسوم السابقة':p?.unknown?'السعر النهائي في زد':money(p?.price??items.reduce((n,x)=>n+(Number.isFinite(x.price)?x.price*x.qty:0),0));
      for(const x of items){const v=ui.get(x);if(!v)continue;v.qty.textContent=String(x.qty);v.row.classList.toggle('is-selected',x.qty>0);v.pick.setAttribute('aria-pressed',String(x.qty>0));v.plus.disabled=locked||!plan(items.map(i=>({...i,qty:i===x?i.qty+1:i.qty})));v.minus.disabled=locked||x.qty===0;v.pick.disabled=locked||(!x.qty&&v.plus.disabled);}
      reset.hidden=!locked;hint.classList.toggle('is-warning',!!message||locked);hint.textContent=message||(locked?'توجد رسوم تكرار سابقة لا يمكن مطابقتها بالكميات. ألغِ الرسوم السابقة ثم اختر الكميات من القائمة.':`المتبقي من حد الإضافات: ${Math.max(0,MAX-total-used())}. التكرار متاح حسب خيارات السعر المفعّلة في زد.`);
      window.__CLOUDIES_V65_STATUS__={active:true,total,max:MAX,types:items.length,feeChoices:slots.length,repeatReady:!locked&&!!detailInput&&slots.length>0,expected:p&&!p.unknown?p.price:null,unknownPrices:items.filter(x=>!Number.isFinite(x.price)).length,locked};
    }
    function change(x,qty){if(busy||locked)return;const draft=items.map(i=>({...i,qty:i===x?qty:i.qty})),p=plan(draft);if(!p)return;busy=true;
      const previous=new Map(inputs.map(i=>[i,i.checked])),before=x.qty;
      try{for(const [i,v] of p.desired)setCheck(i,v);if([...p.desired].some(([i,v])=>!i.isConnected||i.checked!==v)){for(const [i,v] of previous)setCheck(i,v);paint('تعذر تسجيل الاختيار في زد. حاول مرة أخرى.');return;}x.qty=qty;
        if(!save()){x.qty=before;for(const [i,v] of previous)setCheck(i,v);paint('اختصر الملاحظة حتى يمكن حفظ الكميات.');return;}
      }finally{busy=false;}
      paint();window.__cloudiesRefreshMultiSelects?.();window.CLOUDIES_V31?.refreshPaid?.();
    }
    for(const x of items){const row=el('div','cloudies-v64__row'),pick=el('button','cloudies-v64__item');pick.type='button';const check=el('span','cloudies-v64__check'),desc=el('span','cloudies-v64__desc');
      const img=rowOf(x.inputs[0])?.querySelector('img');if(img&&(img.currentSrc||img.getAttribute('src'))){const thumb=el('img','cl53-tray-photo');thumb.src=img.currentSrc||img.getAttribute('src');thumb.alt='';thumb.loading='lazy';pick.append(thumb);}
      desc.append(el('span','cloudies-v64__name',x.name),el('span','cloudies-v64__price',Number.isFinite(x.price)?'+'+money(x.price)+' للصينية':'السعر حسب اختيار زد'));pick.append(check,desc);
      const controls=el('div','cloudies-v64__controls'),plus=el('button','','+'),qty=el('output','cloudies-v64__qty','0'),minus=el('button','','−');plus.type=minus.type='button';plus.setAttribute('aria-label','زيادة '+x.name);minus.setAttribute('aria-label','تقليل '+x.name);controls.append(plus,qty,minus);row.append(pick,controls);grid.append(row);ui.set(x,{row,pick,plus,minus,qty});
      pick.addEventListener('click',()=>change(x,x.qty?0:1));plus.addEventListener('click',()=>change(x,x.qty+1));minus.addEventListener('click',()=>change(x,x.qty-1));
    }
    reset.addEventListener('click',()=>{busy=true;try{feeInputs.forEach(i=>setCheck(i,false));locked=feeInputs.some(i=>i.checked);items.forEach(x=>x.qty=x.inputs.filter(i=>i.checked).length);if(!locked)save();}finally{busy=false;}paint();window.CLOUDIES_V31?.refreshPaid?.();});
    const first=bases[0];first.before(root);[...bases,...fees].forEach(f=>f.classList.add('cloudies-v64-source'));
    const verify=e=>{if(!root.isConnected||busy)return;const p=plan(items);if(!locked&&p&&[...p.desired].every(([i,v])=>i.isConnected&&i.checked===v)&&save())return;e.preventDefault();e.stopImmediatePropagation();root.querySelector('details').open=true;paint('راجع الصواني الإضافية ورسوم التكرار قبل إضافة الطلب للسلة.');root.scrollIntoView({block:'center'});};
    form.addEventListener('submit',verify,{capture:true,signal});form.addEventListener('click',e=>{if(e.target.closest('button[type="submit"],button[data-add-to-cart-form],button.add-to-cart-button'))verify(e)},{capture:true,signal});
    active={...found,root,controller,paint};window.__CLOUDIES_V65_REFRESH__=()=>paint();paint();
  }
  function scan(){const form=document.querySelector('#product-form');if(!form)return;const f=discover(form);
    if(active&&active.form===form&&active.root.isConnected&&active.inputs.length===f.inputs.length&&active.inputs.every((x,i)=>x===f.inputs[i]))return;
    if(active){active.controller.abort();[...active.bases,...active.fees].forEach(x=>x.classList.remove('cloudies-v64-source'));active.root.remove();active=null;}
    if(f.bases.length)setup(f);
  }
  function start(){if(!/^\/(?:ar\/)?products\//.test(location.pathname))return;style();scan();let n=0;const timer=setInterval(()=>{scan();if(++n>=30)clearInterval(timer)},500);let pending;
    const relevant=n=>n.nodeType===1&&!n.closest?.('.cloudies-v64,#cl31-paid,.cloudies-ms')&&(n.matches?.('.custom-field,.custom-field-wrapper,#product-form,input[type="checkbox"]')||n.querySelector?.('.custom-field,#product-form,input[type="checkbox"]'));
    const obs=new MutationObserver(records=>{if(!records.some(r=>!r.target.closest?.('.cloudies-v64,#cl31-paid,.cloudies-ms')&&[...r.addedNodes,...r.removedNodes].some(relevant)))return;clearTimeout(pending);pending=setTimeout(scan,200);});obs.observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* CLOUDIES | Cake Rose Color Palette v1
   Paste this ADD-ON at the END of existing theme JavaScript.
   Requires a Zid native TEXT field named "درجة لون الوردة (HEX)" (recommended).
   The script never attempts to replace native file uploads or invent a paid option.
*/
(() => {
  'use strict';
  const MARK = 'cloudies-cake-color-v1';
  const COLORS = [
    ['أبيض عاجي', '#FFF8E8'],
    ['أوف وايت', '#F4EFE6'],
    ['شامبانيا', '#E7CCAC'],
    ['بيج نود', '#D7B6A5'],
    ['زهري بودرة', '#F1C6CF'],
    ['وردي فاتح', '#F6AFC1'],
    ['وردي غامق', '#D97796'],
    ['فوشيا', '#C53E80'],
    ['أحمر وردي', '#B63B50'],
    ['عنابي', '#7A273C'],
    ['خوخي', '#F5BA9F'],
    ['مرجاني', '#E98579'],
    ['ليلكي', '#D7C0E8'],
    ['بنفسجي فاتح', '#BCA6D6'],
    ['أخضر سيج', '#AEC4AB'],
    ['أزرق سماوي', '#B7D9E9']
  ];
  function normalize(s) {
    return String(s || '')
      .normalize('NFKC')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function validHex(s) {
    const value = String(s || '').trim().replace(/^#/, '');
    return /^[0-9a-fA-F]{6}$/.test(value) ? '#' + value.toUpperCase() : null;
  }
  function setNativeValue(input, value) {
    const proto = input instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor?.set) descriptor.set.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function styles() {
    if (document.getElementById(MARK + '-css')) return;
    const el = document.createElement('style');
    el.id = MARK + '-css';
    el.textContent = `
      .${MARK}{direction:rtl;background:#fff;border:1px solid #dce8e0;border-radius:14px;padding:15px;margin:12px 0;font-family:inherit;color:#163f3f}
      .${MARK}__title{font-size:17px;font-weight:800;margin-bottom:5px}
      .${MARK}__desc{font-size:12px;color:#566c63;line-height:1.8;margin-bottom:12px}
      .${MARK}__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .${MARK}__swatch{display:flex;align-items:center;gap:8px;padding:8px 7px;border:1px solid #d7e2dc;border-radius:10px;background:#fff;color:#163f3f;cursor:pointer;text-align:right;min-width:0;font:inherit}
      .${MARK}__swatch.is-selected{outline:2px solid #163f3f;outline-offset:1px;background:#f0f6f2}
      .${MARK}__circle{width:30px;height:30px;border:1px solid #ccd6d0;border-radius:50%;flex:0 0 30px}
      .${MARK}__name{display:block;font-size:12px;font-weight:750;line-height:1.4}
      .${MARK}__hex{display:block;direction:ltr;text-align:right;color:#687a73;font-size:10px}
      .${MARK}__custom{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px}
      .${MARK}__custom label{font-weight:700;font-size:13px}
      .${MARK}__custom input[type=text]{width:125px;height:40px;border:1px solid #bccbc2;border-radius:8px;direction:ltr;text-align:center;background:#fff}
      .${MARK}__custom input[type=color]{width:47px;height:40px;padding:2px;border:1px solid #bccbc2;border-radius:8px;cursor:pointer;background:#fff}
      .${MARK}__apply{background:#163f3f;color:white;border:0;border-radius:8px;padding:10px 14px;font:inherit;cursor:pointer}
      .${MARK}__result{margin-top:12px;padding:10px 12px;border-radius:9px;background:#edf5f0;font-size:13px;font-weight:750;display:flex;align-items:center;gap:8px}
      .${MARK}__resultColor{width:23px;height:23px;border-radius:50%;border:1px solid #bccbc2;display:inline-block}
      .${MARK}__error{font-size:12px;color:#a23725;margin-top:7px;min-height:16px}
      .${MARK}__note{font-size:11px;color:#687a73;line-height:1.7;margin-top:8px}
      .${MARK}-native{display:none!important}
      @media(max-width:680px){.${MARK}__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.${MARK}{padding:11px}.${MARK}__title{font-size:15px}}
    `;
    document.head.appendChild(el);
  }
  function findField() {
    const form = document.querySelector('#product-form');
    if (!form) return null;
    const containers = [...form.querySelectorAll('.custom-field,[data-custom-field],.form-group')];
    for (const field of containers) {
      const label = field.querySelector('.custom-field__label,.custom-field__title,:scope > label')?.textContent || '';
      const clean = normalize(label);
      if (!/(لون.*ورد|ورد.*لون)/.test(clean)) continue;
      const input = field.querySelector('input[type="text"], input:not([type]),textarea');
      if (input && !input.closest('.' + MARK)) return { field, input, form };
    }
    return null;
  }
  function mount() {
    if (document.querySelector('.' + MARK)) return;
    const target = findField();
    if (!target) return;
    styles();
    const { field, input, form } = target;
    const wrap = document.createElement('section');
    wrap.className = MARK;
    wrap.setAttribute('aria-label', 'اختيار درجة لون وردة الكيكة');
    wrap.innerHTML = `
      <div class="${MARK}__title">اختر درجة لون وردة الكيكة</div>
      <div class="${MARK}__desc">اختر من الألوان الجاهزة أو حددي درجة مخصصة بكود HEX.</div>
      <div class="${MARK}__grid"></div>
      <div class="${MARK}__custom">
        <label>لون مخصص:</label>
        <input type="color" value="#F1C6CF" aria-label="اختيار لون مخصص">
        <input type="text" placeholder="#D88CA3" maxlength="7" aria-label="كود HEX المخصص">
        <button type="button" class="${MARK}__apply">اعتماد اللون</button>
      </div>
      <div class="${MARK}__error" role="alert"></div>
      <div class="${MARK}__result" role="status"><span class="${MARK}__resultColor"></span><span class="${MARK}__resultText">لم يتم اختيار لون بعد</span></div>
      <div class="${MARK}__note">درجات الشاشة تقريبية، وقد يختلف لون الوردة الفعلي قليلًا حسب الخامة والإضاءة وتوفر الدرجة.</div>`;
    const grid = wrap.querySelector('.' + MARK + '__grid');
    const hexInput = wrap.querySelector('input[type="text"]');
    const colorInput = wrap.querySelector('input[type="color"]');
    const error = wrap.querySelector('.' + MARK + '__error');
    const circle = wrap.querySelector('.' + MARK + '__resultColor');
    const resultText = wrap.querySelector('.' + MARK + '__resultText');
    const choices = [];
    function choose(name, hex) {
      const code = validHex(hex);
      if (!code) { error.textContent = 'اكتبي كود HEX صحيح زي #D88CA3'; return; }
      error.textContent = '';
      choices.forEach(el => el.classList.toggle('is-selected', el.dataset.hex === code && el.dataset.name === name));
      setNativeValue(input, `${name} - ${code}`);
      resultText.textContent = `اللون المختار: ${name} (${code})`;
      circle.style.backgroundColor = code;
      hexInput.value = code;
      colorInput.value = code;
    }
    COLORS.forEach(([name, hex]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = MARK + '__swatch';
      button.dataset.hex = hex;
      button.dataset.name = name;
      const dot = document.createElement('span');
      dot.className = MARK + '__circle';
      dot.style.backgroundColor = hex;
      const names = document.createElement('span');
      const heading = document.createElement('span'); heading.className = MARK + '__name'; heading.textContent = name;
      const code = document.createElement('span'); code.className = MARK + '__hex'; code.textContent = hex;
      names.append(heading, code);
      button.append(dot, names);
      button.addEventListener('click', () => choose(name, hex));
      grid.appendChild(button);
      choices.push(button);
    });
    wrap.querySelector('.' + MARK + '__apply').addEventListener('click', () => choose('لون مخصص', hexInput.value));
    hexInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); choose('لون مخصص', hexInput.value); } });
    colorInput.addEventListener('input', () => { hexInput.value = colorInput.value.toUpperCase(); });
    colorInput.addEventListener('change', () => choose('لون مخصص', colorInput.value));
    // Preserve any existing selection already stored by Zid.
    const stored = input.value || '';
    const savedHex = stored.match(/#[0-9a-fA-F]{6}/)?.[0];
    if (savedHex) {
      const known = COLORS.find(([, hex]) => hex.toUpperCase() === savedHex.toUpperCase());
      choose(known ? known[0] : 'لون مخصص', savedHex);
    }
    field.insertAdjacentElement('beforebegin', wrap);
    field.classList.add(MARK + '-native');
    form.addEventListener('reset', () => {
      choices.forEach(el => el.classList.remove('is-selected'));
      resultText.textContent = 'لم يتم اختيار لون بعد';
      circle.style.backgroundColor = 'transparent';
      hexInput.value = '';
    });
  }
  function boot() {
    mount();
    let n = 0;
    const timer = setInterval(() => { mount(); if (++n >= 12 || document.querySelector('.' + MARK)) clearInterval(timer); }, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

/* CLOUDIES V68 — elegant vase list + REAL charged repeat quantities.
 * Works only on /products/فازات. Paid extra quantities require a native Zid
 * CHECKBOX custom field containing 19 real 40 SAR fees and 19 real 50 SAR fees.
 * Original native options always charge the first vase of each distinct type.
 * Never simulates cart charges by changing DOM prices.
 */
(function(){
  'use strict';
  var path='';try{path=decodeURIComponent(location.pathname).replace(/\/+$/,'');}catch(e){path=location.pathname.replace(/\/+$/,'');}
  if(path!=='/products/فازات'||window.__CLOUDIES_VASES_V68__)return;
  window.__CLOUDIES_VASES_V68__=true;
  var MAX=20,POOL_TAG='CL-VASE-POOL',DETAIL_TAG='CL-VASE-DETAILS',labels=['الفازات المميزة','باقي أصناف الفازات'];
  var styles=`
  #cloudies-vases-v68{direction:rtl!important;max-width:100%;box-sizing:border-box!important;margin:0 0 18px!important;background:#fff!important;border:1px solid #dae6dd!important;border-radius:18px!important;box-shadow:0 12px 36px rgba(24,67,54,.06)!important;overflow:hidden!important;font-family:inherit!important;color:#173e35!important}
  #cloudies-vases-v68 *{box-sizing:border-box!important}
  #cloudies-vases-v68 .cv68-top{padding:18px 18px 14px;background:linear-gradient(110deg,#f3f7f0,#fff)}
  #cloudies-vases-v68 .cv68-eyebrow{color:#7e8f80;font-size:11px;font-weight:700;margin:0 0 3px}
  #cloudies-vases-v68 h2{font-size:22px!important;font-weight:850!important;color:#123e34!important;margin:0 0 5px!important;line-height:1.5!important}
  #cloudies-vases-v68 .cv68-lead{font-size:13px;color:#5d7169;line-height:1.9;margin:0}
  #cloudies-vases-v68 .cv68-tools{padding:12px 16px 4px}
  #cloudies-vases-v68 .cv68-search{width:100%;height:44px;border:1px solid #dce7df!important;background:#fafcf9!important;border-radius:11px!important;padding:0 14px!important;font-size:14px!important;outline:none;color:#173e35!important}
  #cloudies-vases-v68 .cv68-search:focus{border-color:#5c9b80!important;box-shadow:0 0 0 3px #e3f2ea!important}
  #cloudies-vases-v68 details{border-top:1px solid #edf1ed}
  #cloudies-vases-v68 details>summary{display:flex;list-style:none;gap:9px;align-items:center;cursor:pointer;padding:16px!important;user-select:none;color:#173e35!important;font-size:16px!important;font-weight:800!important;min-height:56px}
  #cloudies-vases-v68 details>summary::-webkit-details-marker{display:none}
  #cloudies-vases-v68 .cv68-arr{font-size:17px;transform:rotate(0);transition:transform .15s;color:#59796a}
  #cloudies-vases-v68 details[open] .cv68-arr{transform:rotate(90deg)}
  #cloudies-vases-v68 .cv68-pill{margin-right:auto;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:800;color:#35624d;background:#eaf4ec}
  #cloudies-vases-v68 .cv68-list{padding:0 13px 14px;display:flex;flex-direction:column;gap:7px}
  #cloudies-vases-v68 .cv68-item{display:grid;grid-template-columns:minmax(0,1fr) 86px 112px;align-items:center;gap:8px;border:1px solid #e6ebe6;border-radius:12px;background:white;padding:10px 12px;min-height:67px;transition:border-color .15s,background .15s}
  #cloudies-vases-v68 .cv68-item.has-qty{border-color:#7fab92;background:#f3f8f2}
  #cloudies-vases-v68 .cv68-name{font-size:14px;font-weight:750;color:#173e35;line-height:1.7;overflow-wrap:anywhere}
  #cloudies-vases-v68 .cv68-price{text-align:center;direction:rtl;color:#437b5f;font-weight:800;font-size:14px;white-space:nowrap}
  #cloudies-vases-v68 .cv68-ctrl{display:flex;align-items:center;justify-content:space-between;direction:ltr;border:1px solid #dce7df;border-radius:9px;height:36px;background:#fff;overflow:hidden}
  #cloudies-vases-v68 .cv68-ctrl button{border:0!important;background:transparent!important;color:#174c3e!important;height:34px;width:33px;cursor:pointer;font-size:20px!important;font-weight:600!important;flex:0 0 33px;padding:0!important;line-height:1!important}
  #cloudies-vases-v68 .cv68-ctrl button:hover:not(:disabled){background:#e8f2eb!important}
  #cloudies-vases-v68 .cv68-ctrl button:disabled{color:#c8d0c9!important;cursor:not-allowed!important}
  #cloudies-vases-v68 .cv68-num{font:800 14px system-ui,sans-serif;color:#174538;min-width:17px;text-align:center}
  #cloudies-vases-v68 .cv68-footer{background:#ecf5ee;border-top:1px solid #d9e7dc;padding:14px 17px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;color:#173e35;font-size:14px;font-weight:800}
  #cloudies-vases-v68 .cv68-total{font-size:17px;font-weight:900;white-space:nowrap}
  #cloudies-vases-v68 .cv68-hint{padding:11px 17px;font-size:12px;line-height:1.9;color:#597568;background:#fafcf9}
  #cloudies-vases-v68 .cv68-hint.is-warning{color:#995034;background:#fff7f1}
  #cloudies-vases-v68 .cv68-empty{display:none;text-align:center;padding:20px 10px;color:#748279;font-size:13px}
  #cloudies-vases-v68 .cv68-empty.is-visible{display:block}
  #product-form .cloudies-vases-v68-native,.cloudies-vases-v68-native{display:none!important}
  @media(max-width:650px){#cloudies-vases-v68 .cv68-top{padding:15px 14px 12px}#cloudies-vases-v68 h2{font-size:19px!important}#cloudies-vases-v68 .cv68-lead{font-size:12px}#cloudies-vases-v68 .cv68-tools{padding:10px 11px 4px}#cloudies-vases-v68 details>summary{padding:13px!important;font-size:15px!important}#cloudies-vases-v68 .cv68-list{padding:0 8px 12px}#cloudies-vases-v68 .cv68-item{grid-template-columns:minmax(0,1fr) 67px 103px;gap:5px;padding:10px 7px;min-height:62px}#cloudies-vases-v68 .cv68-name{font-size:12.5px}#cloudies-vases-v68 .cv68-price{font-size:12px}#cloudies-vases-v68 .cv68-ctrl{height:35px}#cloudies-vases-v68 .cv68-ctrl button{width:29px;flex-basis:29px}#cloudies-vases-v68 .cv68-footer{padding:12px;font-size:12px}#cloudies-vases-v68 .cv68-total{font-size:16px}}
  `;
  var style=document.createElement('style');style.id='cloudies-vases-v68-style';style.textContent=styles;(document.head||document.documentElement).append(style);
  function norm(s){return String(s||'').normalize('NFKC').replace(/[\u064b-\u065f\u0640\u200b-\u200f\u202a-\u202e]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim().toLowerCase();}
  function options(field){
    return Array.from(field.querySelectorAll('input[type="checkbox"]')).filter(function(input){
      return input.closest('.custom-field')===field;
    });
  }
  function optionNode(input){
    // Zid has both the older option wrapper and the newer native label.
    return input.closest('.custom-field__option') || input.closest('label');
  }
  function fTitle(field){var n=field.querySelector('.custom-field__label,.custom-field__title,legend,[class*="label"]');return field.dataset.cv68Label||(n?n.textContent:'');}
  function priceOf(input){
    var node=optionNode(input);
    var s=(node?node.textContent:'').replace(/[٠-٩]/g,function(x){return '٠١٢٣٤٥٦٧٨٩'.indexOf(x);})
      .replace(/[٬,](?=\d{3}\b)/g,'').replace(/٫/g,'.');
    var m=s.match(/\(\s*\+\s*(\d+(?:\.\d+)?)/)||s.match(/\(\s*(\d+(?:\.\d+)?)\s*\+/);
    return m?Number(m[1]):NaN;
  }
  function itemName(input){
    var node=optionNode(input);
    var label=node&&(node.querySelector('.custom-field__option-label,label')||node);
    return (label?label.textContent:'').replace(/\s*\(\s*(?:\+\s*\d|[\d.]+\s*\+)[^)]*\)\s*$/,'').trim();
  }
  var quantities=new Map(),initialized=false,panel=null,formRef=null,uiInputs=new Map(),syncing=false,scheduled=false,notice='',searchTerm='';
  var models=[],feesByPrice=new Map(),lastSignature='',lastNativeInputs=[];
  function findFields(){
    var all=Array.from(document.querySelectorAll('#product-form .custom-field,form .custom-field'));
    if(!all.length)all=Array.from(document.querySelectorAll('.custom-field'));
    var groups=labels.map(function(label){return all.find(function(f){return norm(fTitle(f)).includes(norm(label))&&options(f).length>0;});});
    var pool=all.find(function(f){return norm(fTitle(f)).includes(norm(POOL_TAG))&&options(f).length>0;});
    var details=all.find(function(f){return norm(fTitle(f)).includes(norm(DETAIL_TAG))&&f.querySelector('textarea,input[type=\"text\"],input:not([type])');});
    return {groups:groups,pool:pool,details:details};
  }
  function makeModels(fields){
    var found=[];
    fields.groups.forEach(function(field,gi){if(!field)return;
      field.dataset.cv68Label=labels[gi];
      options(field).forEach(function(input,idx){var price=priceOf(input);var name=itemName(input);var key=gi+'|'+norm(name)+'|'+idx;
        found.push({key:key,group:gi,name:name,price:price,input:input});
        if(!quantities.has(key))quantities.set(key,input.checked?1:0);
      });
    });
    models=found;
    feesByPrice=new Map([[40,[]],[50,[]]]);
    if(fields.pool) options(fields.pool).forEach(function(input){var p=priceOf(input);if(feesByPrice.has(p))feesByPrice.get(p).push(input);});
  }
  function configured(){return !!(lastFields&&lastFields.pool&&lastFields.details&&feesByPrice.get(40).length>=19&&feesByPrice.get(50).length>=19);}
  var lastFields=null;
  function feeNeeds(){var needs=new Map([[40,0],[50,0]]);models.forEach(function(m){if(quantities.get(m.key)>1&&needs.has(m.price)) needs.set(m.price,needs.get(m.price)+quantities.get(m.key)-1);});return needs;}
  function detailText(){return models.filter(function(m){return (quantities.get(m.key)||0)>0;}).map(function(m){return m.name+' × '+(quantities.get(m.key)||0);}).join(' | ');}
  function writeDetails(){if(!lastFields||!lastFields.details)return;var el=lastFields.details.querySelector('textarea,input[type=\"text\"],input:not([type])');if(!el)return;var value=detailText();if(el.value===value)return;var proto=el.tagName.toLowerCase()==='textarea'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;var setter=Object.getOwnPropertyDescriptor(proto,'value');if(setter&&setter.set)setter.set.call(el,value);else el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
  function canIncrease(m){var total=Array.from(quantities.values()).reduce(function(a,b){return a+b;},0);if(total>=MAX||!m.input||m.input.disabled||!m.input.isConnected||!Number.isFinite(m.price)||m.price<=0)return false;
    var old=quantities.get(m.key)||0;
    if(old===0)return true;
    if(!configured()||!feesByPrice.has(m.price))return false;
    var needs=feeNeeds();return (needs.get(m.price)||0)<feesByPrice.get(m.price).length;
  }
  function clickToValue(input,wanted){
    if(!input)return !wanted;
    if(input.checked===wanted)return true;
    if(input.disabled)return false;
    try{input.click();}catch(e){return false;}
    return input.checked===wanted;
  }
  function applyNative(){if(syncing)return false;syncing=true;var ok=true;try{
      models.forEach(function(m){if(!clickToValue(m.input,(quantities.get(m.key)||0)>0))ok=false;});
      if(lastFields&&lastFields.pool){var needs=feeNeeds();feesByPrice.forEach(function(items,p){var need=configured()?(needs.get(p)||0):0;items.forEach(function(input,i){if(!clickToValue(input,i<need))ok=false;});});}
      writeDetails();
    }finally{syncing=false;}return ok;}
  function esc(s){return String(s).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});}
  function render(){if(!panel)return;
    var old=document.activeElement&&document.activeElement.classList.contains('cv68-search')?document.activeElement:null;
    var caret=old&&old.selectionStart;
    var html='<div class="cv68-top"><div class="cv68-eyebrow">كلاوديز · ضيافة حسب اختيارك</div><h2>اختر فازاتك المفضلة</h2><p class="cv68-lead">اختر أكثر من صنف، وحدد الكمية لكل فازة من نفس القائمة.</p></div><div class="cv68-tools"><input class="cv68-search" aria-label="ابحثي عن صنف" placeholder="ابحثي عن الفازة المفضلة..." value="'+esc(searchTerm)+'" type="search"></div>';
    var total=0,amount=0;models.forEach(function(m){var q=quantities.get(m.key)||0;total+=q;if(Number.isFinite(m.price))amount+=q*m.price;});
    labels.forEach(function(label,gi){var list=models.filter(function(m){return m.group===gi;});var grpCount=list.reduce(function(sum,m){return sum+(quantities.get(m.key)||0);},0);
      var open=searchTerm.length>0 || (panel.dataset['open'+gi]==='yes') || (!initialized && gi===0) || (panel.dataset['open'+gi]===undefined&&gi===0);
      html+='<details data-gi="'+gi+'" '+(open?'open':'')+'><summary><span class="cv68-arr" aria-hidden="true">‹</span><span>'+esc(label)+'</span><span class="cv68-pill">'+grpCount+' فازة</span></summary><div class="cv68-list">';
      var visible=0;list.forEach(function(m){if(searchTerm && !norm(m.name).includes(norm(searchTerm)))return;visible++;var q=quantities.get(m.key)||0;
        html+='<div class="cv68-item '+(q?'has-qty':'')+'" data-key="'+esc(m.key)+'"><span class="cv68-name">'+esc(m.name)+'</span><span class="cv68-price">'+(Number.isFinite(m.price)?m.price.toFixed(0)+' ر.س':'السعر في زد')+'</span><span class="cv68-ctrl"><button type="button" data-op="plus" aria-label="زيادة '+esc(m.name)+'" '+(canIncrease(m)?'':'disabled')+'>+</button><span class="cv68-num">'+q+'</span><button type="button" data-op="minus" aria-label="تقليل '+esc(m.name)+'" '+(!q?'disabled':'')+'>−</button></span></div>';
      });
      html+='</div><div class="cv68-empty '+(!visible?'is-visible':'')+'">لا توجد أصناف تطابق البحث.</div></details>';
    });
    html+='<div class="cv68-footer"><span>عدد الفازات: '+total+' / '+MAX+'</span><span class="cv68-total">الإجمالي: '+amount.toFixed(2)+' ر.س</span></div>';
    if(notice)html+='<div class="cv68-hint is-warning" role="alert">'+esc(notice)+'</div>';
    if(!configured())html+='<div class="cv68-hint is-warning">لإتاحة تكرار نفس الفازة بسعرها الصحيح وتسجيل كميتها في الطلب، يلزم في زد حقل رسوم مدفوعة <b>[CL-VASE-POOL]</b> وحقل نص متعدد الأسطر <b>[CL-VASE-DETAILS]</b>. حاليًا يمكنك اختيار أصناف مختلفة، مرة واحدة من كل صنف.</div>';
    else html+='<div class="cv68-hint">الإجمالي المعروض لإضافات الفازات؛ راجعي المبلغ النهائي في سلة زد قبل إتمام الطلب.</div>';
    panel.innerHTML=html;
    var s=panel.querySelector('.cv68-search');s.addEventListener('input',function(e){searchTerm=e.target.value;Array.from(panel.querySelectorAll('details')).forEach(function(d){panel.dataset['open'+d.dataset.gi]='yes';});render();});
    Array.from(panel.querySelectorAll('details')).forEach(function(d){d.addEventListener('toggle',function(){if(!searchTerm)panel.dataset['open'+d.dataset.gi]=d.open?'yes':'no';});});
    panel.querySelectorAll('button[data-op]').forEach(function(b){b.addEventListener('click',function(){var row=b.closest('[data-key]');var key=row&&row.dataset.key;var m=models.find(function(x){return x.key===key;});if(!m)return;var q=quantities.get(key)||0;if(b.dataset.op==='plus'){if(!canIncrease(m))return;quantities.set(key,q+1);}else if(q>0)quantities.set(key,q-1);notice='';if(!applyNative()){quantities.set(key,q);applyNative();notice='تعذّر تحديث الاختيار في زد. راجعي توفر الصنف وتخصيصات المنتج.';}render();});});
    if(old){s.focus();if(caret!==null)try{s.setSelectionRange(caret,caret);}catch(e){}}
    initialized=true;
  }
  function fixDesktopGap(){if(!panel||window.innerWidth<900||panel.dataset.cv68GapFixed)return;var desc=Array.from(document.querySelectorAll('p')).find(function(p){return !p.closest('#cloudies-vases-v68') && norm(p.textContent).includes(norm('فازات ضيافة من كلاوديز'));});if(!desc)return;var r=desc.getBoundingClientRect(),u=panel.getBoundingClientRect();if(Math.abs(r.right-u.right)>260||u.top-r.bottom<85||u.top-r.bottom>500)return;var shift=Math.min(145,Math.round(u.top-r.bottom-28));if(shift>20){panel.style.setProperty('margin-top','-'+shift+'px','important');panel.dataset.cv68GapFixed='1';}}
  function nativeConfirmed(){
    if(!models.length)return false;
    for(var m of models){if(!m.input||!m.input.isConnected||m.input.checked!==((quantities.get(m.key)||0)>0))return false;}
    if(models.some(function(m){return (quantities.get(m.key)||0)>1;})&&!configured())return false;
    if(configured()){
      var needs=feeNeeds();for(var p of [40,50]){
        var slots=feesByPrice.get(p)||[];
        if(slots.filter(function(i){return i.checked;}).length!==(needs.get(p)||0))return false;
      }
      var txt=lastFields.details.querySelector('textarea,input[type="text"],input:not([type])');
      if(!txt||txt.value!==detailText())return false;
    }
    return true;
  }
  function guardEmpty(e){
    var total=Array.from(quantities.values()).reduce(function(a,b){return a+b;},0);
    if(total>0&&nativeConfirmed())return;
    e.preventDefault();e.stopImmediatePropagation();
    notice=total===0?'اختر فازة واحدة على الأقل قبل إضافة المنتج للسلة.':'لم يتأكد تسجيل كل الأصناف ورسوم تكرارها داخل زد. راجع الاختيارات قبل الدفع.';
    render();
  }
  function scan(){scheduled=false;if(syncing)return;lastFields=findFields();if(!lastFields.groups.some(Boolean))return;var form=(lastFields.groups.find(Boolean)).closest('form')||document.querySelector('#product-form');if(!form)return;formRef=form;
    var refs=lastFields.groups.filter(Boolean).flatMap(function(f){return [f].concat(options(f));}).concat(lastFields.pool?[lastFields.pool].concat(options(lastFields.pool)):[],lastFields.details?[lastFields.details,lastFields.details.querySelector('textarea,input[type="text"],input:not([type])')]:[]);
    var firstTime=!panel||!panel.isConnected;
    if(!firstTime && refs.length===lastNativeInputs.length && refs.every(function(x,i){return x===lastNativeInputs[i];}))return;
    lastNativeInputs=refs;
    makeModels(lastFields);
    if(!panel||!panel.isConnected){panel=document.createElement('section');panel.id='cloudies-vases-v68';panel.setAttribute('aria-label','اختيار أصناف الفازات والكميات');panel.dataset.open0='yes';panel.dataset.open1='no';lastFields.groups.find(Boolean).before(panel);}
    lastFields.groups.filter(Boolean).forEach(function(f){f.classList.add('cloudies-vases-v68-native');});
    if(lastFields.pool)lastFields.pool.classList.add('cloudies-vases-v68-native');
    if(lastFields.details)lastFields.details.classList.add('cloudies-vases-v68-native');
    if(!form.dataset.cv68SubmitBound){form.dataset.cv68SubmitBound='1';form.addEventListener('submit',guardEmpty,true);document.addEventListener('click',function(e){if(!document.querySelector('#cloudies-vases-v68'))return;var b=e.target.closest('button[type=\"submit\"],button[form=\"product-form\"],[data-add-to-cart-form=\"product-form\"]');if(b&&(form.contains(b)||b.getAttribute('form')==='product-form'||b.getAttribute('data-add-to-cart-form')==='product-form'))guardEmpty(e);},true);}
    if(!applyNative())notice='تعذر مزامنة أحد خيارات الفازات في زد. راجعي إعدادات التخصيص.';render();fixDesktopGap();
  }
  function schedule(){if(scheduled||syncing)return;scheduled=true;requestAnimationFrame(scan);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan,{once:true});else scan();
  var mo=new MutationObserver(function(records){if(records.some(function(r){return r.type==='childList'&&Array.from(r.addedNodes).some(function(n){return n.nodeType===1 && !n.closest?.('#cloudies-vases-v68') && (n.matches?.('.custom-field,.custom-field__option,#product-form,input[type=checkbox]')||n.querySelector?.('.custom-field,.custom-field__option,input[type=checkbox]'));});}))schedule();});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  window.__CLOUDIES_VASES_V68_RESCAN__=schedule;
})();









/* CLOUDIES V57 — ZAFFA: Z1–Z30 catalogue; native Zid controls.
   Replaces V8, V9, V10, and V20 Zaffa blocks.
   Preserves Zid's real option/quantity/custom-field inputs and native cart.
   Does not alter storefront prices or send API cart requests.
*/
(() => {
  'use strict';
  let path = location.pathname;
  try { path = decodeURIComponent(path); } catch (_) {}
  const clean = s => String(s || '').normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200F]/g,'')
    .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/\s+/g,' ').trim().toLowerCase();
  if (!path.includes('/products/') || !/زفه/.test(clean(path))) return;
  if (window.__cloudiesZaffaV21) return;
  window.__cloudiesZaffaV21 = true;
  const ID = 'cloudies-zaffa-v21';
  const form = () => document.getElementById('product-form');
  const group = () => [...(form()?.querySelectorAll('#product-variants-options .product-options__group') || [])]
    .find(g => /طريقه الطلب/.test(clean(g.querySelector('.product-options__label')?.textContent)));
  const variantItems = () => [...(group()?.querySelectorAll('.product-options__item') || [])];
  const modeOf = value => /بالحبه/.test(clean(value)) ? 'piece' : /صينيه/.test(clean(value)) ? 'tray' : '';
  const nativeFields = () => [...(form()?.querySelectorAll('.custom-field') || [])];
  const label = field => clean(field?.querySelector('.custom-field__label,.custom-field__title,label')?.textContent);
  const field = regex => nativeFields().find(x => regex.test(label(x))) || null;
  const inputOf = x => x?.querySelector('textarea,input[type="text"],input:not([type])') || null;
  const detailsField = () => field(/اختيار تصميم الزفه/);
  const noteField = () => field(/^ملاحظه$|^ملاحظات/);
  const catalog=window.__CLOUDIES_ZAFFA_V57_IMAGES__;
  const trayImages=window.__CLOUDIES_ZAFFA_TRAYS__;
  const trayName=code=>`صينية الزفة ${code}`;
  const codes=Object.keys(catalog);
  const state={mode:'',shape:'',tray:'',trayQty:1,counts:{},error:''};
  let galleryIndex=0, gallery, codeSelect, shapeStatus, prevButton, nextButton;
  const selectedCodes=()=>Object.keys(state.counts).filter(k=>state.counts[k]>0);
  let root, stepMode, stepShape, stepTray, stepDetails, stepFields, warning;
  const make=(t,c,txt)=>{const x=document.createElement(t);if(c)x.className=c;if(txt!==undefined)x.textContent=txt;return x;};
  function setter(inp,value){
    if(!inp)return false;
    const str=String(value);
    if(inp.maxLength>0&&str.length>inp.maxLength)return false;
    const proto=inp.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
    const desc=Object.getOwnPropertyDescriptor(proto,'value');
    if(desc?.set)desc.set.call(inp,str);else inp.value=str;
    inp.dispatchEvent(new Event('input',{bubbles:true}));
    inp.dispatchEvent(new Event('change',{bubbles:true}));
    return inp.value===str;
  }
  function selectedNativeMode(){
    const li=variantItems().find(x=>x.classList.contains('active')||x.classList.contains('is-active')||x.getAttribute('aria-selected')==='true');
    return li?modeOf(li.getAttribute('value')||li.textContent):'';
  }
  function selectNative(mode){
    const li=variantItems().find(x=>modeOf(x.getAttribute('value')||x.textContent)===mode);
    if(!li)return false;
    if(selectedNativeMode()!==mode)li.click();
    return true;
  }
  function quantityInput(){return form()?.querySelector('#product-quantity,input[name="quantity"]')||null;}
  function countPieces(){return selectedCodes().reduce((n,k)=>n+state.counts[k],0);}
  function expectedQty(){return state.mode==='tray'?state.trayQty:countPieces();}
  function syncQuantity(n){
    if(!Number.isSafeInteger(n)||n<1||n>100)return false;
    const inp=quantityInput();if(!inp)return false;
    if(Number(inp.max)>0&&n>Number(inp.max))return false;
    return setter(inp,n)&&Number(inp.value)===n;
  }
  function detailsText(){
    if(!state.mode)return '';
    const tray = state.tray ? ` | صينية التقديم: ${state.tray}` : '';
    if(state.mode==='tray')return `بالصينية | شكل الحلى: ${state.shape} | العدد ${state.trayQty}` + tray;
    return 'بالحبة | '+selectedCodes().map(k=>`${k} × ${state.counts[k]}`).join(' | ') + tray;
  }
  function persistDetails(){
    const target=inputOf(detailsField());
    const d=detailsText();
    if(target)return setter(target,d);
    // Fallback only when the dedicated field is absent: retain user's notes.
    const note=inputOf(noteField());if(!note)return false;
    const current=String(note.value||'').replace(/\s*\[\[طلبات الزفة\]\][\s\S]*?\[\[\/طلبات الزفة\]\]/g,'').trim();
    return setter(note,[current,d?`[[طلبات الزفة]]${d}[[/طلبات الزفة]]`:''].filter(Boolean).join(' | '));
  }
  function heading(n,title,desc){
    const h=make('div','cz21-heading');h.append(make('span','cz21-num',n),make('strong','',title));
    if(desc)h.append(make('p','',desc));return h;
  }
  function button(label,extraClass,onClick){
    const b=make('button','cz21-tile '+(extraClass||''));b.type='button';
    b.append(make('b','',label));b.addEventListener('click',onClick);return b;
  }
  function feedback(message){state.error=message||'';if(warning){warning.hidden=!message;warning.textContent=message||'';}}
  function onMode(next){
    if(!selectNative(next)){feedback('طريقة الطلب غير موجودة ضمن متغيرات هذا المنتج في زد.');return;}
    state.mode=next; feedback('');
    if(next==='tray')syncQuantity(state.trayQty);
    else {if(state.shape && countPieces()===0)state.counts[state.shape]=1;if(countPieces()>0){state.shape=selectedCodes()[0];syncQuantity(countPieces());}}
    if(state.shape)persistDetails();
    render();
    setTimeout(()=>{
      const actual=selectedNativeMode();
      if(actual&&actual!==next)feedback('لم يتأكد اختيار السعر في زد؛ اضغط على طريقة الطلب مرة أخرى.');
    },250);
  }
  function selectShape(next){
    if(!codes.includes(next))return;
    if(!state.mode){feedback('حدد طريقة الطلب أولًا.');return;}
    if(state.mode==='piece'){
      if(state.counts[next]>0){feedback('هذا الشكل مختار بالفعل. غيّر الكمية أدناه.');return;}
      if(selectedCodes().length>=2){feedback('يمكن اختيار شكلين مختلفين كحد أقصى. احذف أحدهما لاختيار شكل آخر.');return;}
      if(countPieces()>=100||!syncQuantity(countPieces()+1)){feedback('تعذر إضافة حبة أو تم بلوغ الحد الأقصى.');return;}
      state.counts[next]=1;
    }
    state.shape=next;feedback('');persistDetails();render();
  }
  function incPieces(code,delta){
    if(!codes.includes(code)||!state.counts[code])return;
    const n=state.counts[code]+delta, total=countPieces()+delta;
    if(n<0||total>100)return;
    if(total>0&&!syncQuantity(total)){feedback('تعذر تحديث عدد الحبات في حقل كمية زد الأصلي.');return;}
    if(n===0)delete state.counts[code];else state.counts[code]=n;
    state.shape=selectedCodes()[0]||'';
    feedback(total?'':'حدد حبة واحدة على الأقل.');persistDetails();render();
  }
  function incTray(delta){
    const n=state.trayQty+delta;if(n<1||n>100)return;
    if(!syncQuantity(n)){feedback('تعذر تحديث كمية الصواني في زد.');return;}
    state.trayQty=n;feedback('');persistDetails();render();
  }
  function drawMode(){
    stepMode.replaceChildren(heading(1,'طريقة الطلب','حدد أولًا هل تريد حلى الزفة بالصينية أو بالحبة.'));
    const g=make('div','cz21-grid');
    [['tray','بالصينية','الصينية 20 حبة — 300 ر.س'],['piece','بالحبة','15 ر.س للحبة — حد أقصى 100 حبة']].forEach(([key,title,desc])=>{
      const b=button(title,state.mode===key?'selected':'',()=>onMode(key));
      b.append(make('small','',desc));b.setAttribute('aria-pressed',String(state.mode===key));g.append(b);
    });stepMode.append(g);
  }
  function showGalleryIndex(i,scroll=true){
    galleryIndex=Math.max(0,Math.min(codes.length-1,i));
    const item=gallery?.children[galleryIndex];
    if(scroll&&item)gallery.scrollTo({left:item.offsetLeft,behavior:'smooth'});
    if(prevButton)prevButton.disabled=galleryIndex===0;
    if(nextButton)nextButton.disabled=galleryIndex===codes.length-1;
  }
  function drawShape(){
    stepShape.hidden=false;
    if(!gallery||!stepShape.contains(gallery)){
      stepShape.replaceChildren(heading(2,'أشكال حلى الزفة','تصفح الصور بالسحب أو الأسهم، أو اختر الكود من القائمة.'));
      const bar=make('div','cz57-nav');
      prevButton=make('button','','←');prevButton.type='button';prevButton.setAttribute('aria-label','الصورة السابقة');
      nextButton=make('button','','→');nextButton.type='button';nextButton.setAttribute('aria-label','الصورة التالية');
      bar.append(prevButton,make('strong','','Z1 – Z30'),nextButton);
      gallery=make('div','cz57-gallery');gallery.dir='ltr';gallery.setAttribute('aria-label','صور أكواد حلى الزفة');
      codes.forEach((key,i)=>{
        const tile=button(key,'cz21-image',()=>selectShape(key));tile.dataset.code=key;
        const img=make('img');img.src=catalog[key];img.alt='حلى الزفة '+key;img.loading=i<3?'eager':'lazy';
        tile.prepend(img);gallery.append(tile);
      });
      prevButton.addEventListener('click',()=>showGalleryIndex(galleryIndex-1));nextButton.addEventListener('click',()=>showGalleryIndex(galleryIndex+1));
      gallery.addEventListener('scroll',()=>{const x=gallery.scrollLeft;let j=0;let min=Infinity;[...gallery.children].forEach((el,i)=>{const dist=Math.abs(el.offsetLeft-x);if(dist<min){min=dist;j=i;}});showGalleryIndex(j,false);},{passive:true});
      const l=make('label','cz57-label','اختر كود حلى الزفة');l.htmlFor='cz57-codes';
      codeSelect=make('select','cz57-select');codeSelect.id='cz57-codes';codeSelect.append(new Option('اختر من Z1 إلى Z30',''));codes.forEach(k=>codeSelect.append(new Option(k,k)));
      codeSelect.addEventListener('change',()=>{const key=codeSelect.value;if(!key)return;showGalleryIndex(codes.indexOf(key));selectShape(key);codeSelect.value='';});
      shapeStatus=make('p','cz57-status');shapeStatus.setAttribute('aria-live','polite');
      stepShape.append(bar,gallery,l,codeSelect,shapeStatus);showGalleryIndex(0,false);
    }
    const chosen=state.mode==='tray'?(state.shape?[state.shape]:[]):selectedCodes();
    [...gallery.children].forEach(el=>{const active=chosen.includes(el.dataset.code);el.classList.toggle('selected',active);el.setAttribute('aria-pressed',String(active));});
    shapeStatus.textContent=state.mode==='tray'?'اختر شكل حلى الزفة. '+(state.shape?'اختيارك: '+state.shape:''):state.mode==='piece'?'يمكن اختيار شكلين مختلفين. '+(chosen.length?'اختياراتك: '+chosen.join('، '):''):'حدد طريقة الطلب لتفعيل اختيار التصميم.';
  }
  function drawTray(){
    stepTray.hidden = !state.mode;
    if (!stepTray.children.length) {
      const grid = make('div', 'cz21-trays');
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-label', 'صواني تقديم حلى الزفة');
      for (const [code, url] of Object.entries(trayImages)) {
        const tile = button(trayName(code), 'cz21-image', () => {
          state.tray = code;
          feedback('');
          persistDetails();
          drawTray();
        });
        tile.dataset.trayCode = code;
        const image = make('img');
        image.src = url;
        image.alt = '';
        image.loading = 'lazy';
        tile.prepend(image);
        grid.append(tile);
      }
      stepTray.append(heading(3, 'صينية تقديم حلى الزفة', 'اختر صينية التقديم من الصور.'), grid);
    }
    for (const tile of stepTray.querySelectorAll('[data-tray-code]')) {
      const selected = tile.dataset.trayCode === state.tray;
      tile.classList.toggle('selected', selected);
      tile.setAttribute('aria-pressed', String(selected));
    }
  }
  function drawDetails(){
    stepDetails.replaceChildren();
    stepDetails.hidden=!(state.mode&&state.shape);
    if(stepDetails.hidden)return;
    const isTray=state.mode==='tray';
    stepDetails.append(heading(4,isTray?'عدد الصواني':'عدد الحبات لكل شكل',isTray?'حدد عدد الصواني للشكل المختار.':'استخدم + و− لتحديد الكمية لكل شكل مختار، حتى 100 حبة في الطلب.'));
    if(isTray){
      const r=qtyRow('عدد الصواني',state.trayQty,()=>incTray(-1),()=>incTray(1));stepDetails.append(r);
      stepDetails.append(make('p','cz21-price-note',`السعر الإرشادي: ${state.trayQty*300} ر.س — المبلغ النهائي حسب متغير زد.`));
    }else{
      selectedCodes().forEach(k=>stepDetails.append(qtyRow('شكل '+k,state.counts[k],()=>incPieces(k,-1),()=>incPieces(k,1))));
      stepDetails.append(make('p','cz21-price-note',`${countPieces()} حبة — الإجمالي الإرشادي ${countPieces()*15} ر.س، والسعر النهائي من زد.`));
    }
  }
  function qtyRow(name,value,minus,plus){
    const row=make('div','cz21-qty');row.append(make('strong','',name));
    const controls=make('div','cz21-controls');
    const m=make('button','','−');m.type='button';m.disabled=value<=0;m.addEventListener('click',minus);
    const p=make('button','','+');p.type='button';p.addEventListener('click',plus);
    const n=make('b','',String(value));controls.append(m,n,p);row.append(controls);return row;
  }
  function render(){if(!root?.isConnected)return;drawMode();drawShape();drawTray();drawDetails();feedback(state.error);}
  function nativeWrapper(node){
    const w=node.parentElement;
    return w?.matches('.custom-field-wrapper') && w.children.length===1 ? w : node;
  }
  function addNativeField(n,title,fieldNode){
    if(!fieldNode||!stepFields||fieldNode===detailsField())return;
    let section=stepFields.querySelector(`[data-cz55-step="${n}"]`);
    if(section?.contains(fieldNode))return;
    if(!section){section=make('section','cz21-native-field');section.dataset.cz55Step=String(n);section.append(heading(n,title));
      const next=[...stepFields.children].find(x=>Number(x.dataset.cz55Step)>n);stepFields.insertBefore(section,next||null);}
    const node=nativeWrapper(fieldNode);section.append(node);
    fieldNode.style.removeProperty('display');
  }
  function isAgreement(x){
    const t=label(x);
    return !!x.querySelector('input[type="checkbox"],input[type="radio"],select') &&
      (/اوافق|اقر|اتعهد|موافقه|الموافقه/.test(t) || /تامين/.test(t)) &&
      /توصيل|استلام|تامين|استرجاع|ارجاع|صواني/.test(t);
  }
  function placeFields(){
    // Original fields stay inside the original form. Reconcile late fields without cloning.
    const names=field(/كتاب.*(اسم|احرف)|الاسماء|الاسم|عباره.*طباعه/);
    const upload=field(/ارفاق|رفع.*(صوره|ملف)|تصميم.*(مرفق|ملف)|شكل الطباعه/);
    const date=field(/تاريخ.*(استلام|مناسبه)/);
    const phone=field(/رقم.*(اضافي|جوال)|جوال.*اضافي/);
    const time=field(/وقت.*(استلام|مناسبه)/);
    const notes=noteField();
    const namesInput = inputOf(names);
    if (namesInput) namesInput.placeholder = 'مثال: عبدالله & فاطمة';
    addNativeField(5,'الأسماء للطباعة على حلى الزفة',names);
    addNativeField(6,'إرفاق التصميم كملف',upload);
    addNativeField(7,'تاريخ الاستلام',date);
    addNativeField(8,'رقم الجوال الإضافي',phone);
    addNativeField(9,'وقت الاستلام',time);
    addNativeField(10,'ملاحظات الطلب',notes);
    const agreements=nativeFields().filter(isAgreement);
    let holder=root.querySelector('.cz55-agreements');
    if(agreements.length&&!holder){holder=make('section','cz21-panel cz55-agreements');holder.append(make('strong','cz55-agreement-title','الموافقات والتأمين'));root.append(holder);}
    if(holder){for(const x of agreements){if(!holder.contains(x))holder.append(nativeWrapper(x));}holder.hidden=!holder.querySelector('.custom-field');}
  }
  function validate(e){
    if(!root?.isConnected)return;
    let err='';
    if(!state.mode)err='اختر بالصينية أو بالحبة أولًا.';
    else if(!state.shape||!codes.includes(state.shape))err='اختر كود حلى الزفة من Z1 إلى Z30.';
    else if(!Object.hasOwn(trayImages,state.tray))err='اختر صينية تقديم حلى الزفة.';
    else if(state.mode==='piece'&&(countPieces()<1||countPieces()>100))err='حدد عدد الحبات من 1 إلى 100.';
    else if(selectedNativeMode()!==state.mode)err='اختيار نوع المنتج في زد غير متطابق؛ أعد تحديد طريقة الطلب.';
    else if(!persistDetails())err='تعذر حفظ تفاصيل الزفة في تخصيصات زد.';
    else if(!syncQuantity(expectedQty()))err='كمية الطلب غير متطابقة مع حقل زد الأصلي.';
    if(!err)return;
    e.preventDefault();e.stopImmediatePropagation();feedback(err);
    root.scrollIntoView({behavior:'smooth',block:'center'});
  }
  function mount(){
    const frm=form(),g=group();
    if(!frm||!g||!inputOf(detailsField())&&!inputOf(noteField()))return false;
    if(root?.isConnected){g.classList.add('cz21-native-group');const source=detailsField();if(source)source.classList.add('cz21-details-native');placeFields();return true;}
    gallery=null;galleryIndex=0;root=make('section','cz21-root');root.id=ID;root.dir='rtl';
    stepMode=make('section','cz21-panel');stepShape=make('section','cz21-panel');
    stepDetails=make('section','cz21-panel');stepFields=make('div','cz21-fields');
    warning=make('p','cz21-warning');warning.hidden=true;
    stepTray=make('section','cz21-panel');
    root.append(stepMode,stepShape,stepTray,stepDetails,warning,stepFields);
    // Do not inject inside a single grid cell (.custom-field), which caused V20's squeezed layout.
    const anchor=frm.querySelector('#product-variants-options')||g;
    anchor.before(root);
    // Only hide the real native choice once the new UI is placed next to it.
    g.classList.add('cz21-native-group');
    const source=detailsField();if(source)source.classList.add('cz21-details-native');
    placeFields();render();return true;
  }
  const css=make('style');css.id=ID+'-css';css.textContent=`
    #${ID}{display:block;direction:rtl;width:100%;max-width:100%;min-width:0;clear:both;margin:14px 0 22px;color:#173e35;box-sizing:border-box}
    #${ID} [hidden]{display:none!important}
    #${ID} .cz55-agreement-title{display:block;margin-bottom:10px;font-size:15px;font-weight:800;color:#173e35}
    #${ID} *,#${ID} *::before,#${ID} *::after{box-sizing:border-box}
    #${ID} .cz21-panel,#${ID} .cz21-native-field{width:100%;min-width:0;margin:0 0 13px;padding:16px;border:1px solid #d7e4da;border-radius:14px;background:#fff}
    #${ID} .cz21-heading{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}
    #${ID} .cz21-heading strong{font-size:16px;font-weight:800;line-height:1.5}
    #${ID} .cz21-heading p{flex-basis:100%;font-size:12px;color:#63776c;margin:0;line-height:1.65}
    #${ID} .cz21-num{height:27px;min-width:27px;display:inline-grid;place-items:center;background:#173e35;color:#fff;border-radius:50%;font-size:12px;font-weight:800}
    #${ID} .cz21-grid,#${ID} .cz21-trays{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:100%}
    #${ID} .cz21-trays{grid-template-columns:repeat(2,minmax(0,1fr))}
    #${ID} .cz21-tile{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7px;min-width:0;width:100%;padding:12px 10px;border-radius:12px;border:1px solid #d1dfd5;background:#fdfefd;color:#173e35;font:inherit;font-size:13px;cursor:pointer;text-align:center;line-height:1.55}
    #${ID} .cz21-tile b{font-size:14px}#${ID} .cz21-tile small{font-size:11px;color:#68796d}
    #${ID} .cz21-tile.selected{border:2px solid #176047;background:#eef7f0}
    #${ID} .cz21-tile:focus-visible{outline:2px solid #176047;outline-offset:2px}
    #${ID} .cz57-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0;direction:ltr}
    #${ID} .cz57-nav button{width:42px;height:40px;border:1px solid #d1dfd5;border-radius:9px;background:#f3f7f3;color:#173e35;font-size:21px;cursor:pointer}
    #${ID} .cz57-nav button:disabled{opacity:.35;cursor:default}
    #${ID} .cz57-gallery{position:relative;display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;padding:4px 0 10px;max-width:100%;direction:ltr;-webkit-overflow-scrolling:touch}
    #${ID} .cz57-gallery::after{content:"";flex:0 0 calc((100% - 10px)/2)}
    #${ID} .cz57-gallery .cz21-tile{flex:0 0 calc((100% - 10px)/2);width:auto;scroll-snap-align:start;padding:9px;direction:rtl}
    #${ID} .cz57-gallery .cz21-image img{width:100%;max-width:100%;height:auto;max-height:none;aspect-ratio:1;object-fit:contain}
    #${ID} .cz57-label{display:block;margin:10px 0 5px;font-weight:700}
    #${ID} .cz57-select{display:block;width:100%;min-height:44px;padding:8px;border:1px solid #d1dfd5;background:#fff;color:#173e35;border-radius:8px;direction:rtl;font:inherit}
    #${ID} .cz57-status{font-size:12px;line-height:1.7;margin:8px 0;color:#173e35}
    #${ID} .cz21-image img{display:block;width:100%;max-width:160px;aspect-ratio:1;object-fit:contain;max-height:155px;border-radius:8px}
    #${ID} .cz21-qty{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:11px;margin:8px 0;border:1px solid #d4e3d9;border-radius:9px;flex-wrap:wrap}
    #${ID} .cz21-controls{display:flex;align-items:center;gap:12px;direction:ltr}
    #${ID} .cz21-controls button{width:37px;height:37px;background:#edf5ef;border:1px solid #cfdfd4;border-radius:9px;color:#173e35;font-size:20px;cursor:pointer}
    #${ID} .cz21-controls button:disabled{opacity:.3;cursor:not-allowed}
    #${ID} .cz21-controls b{min-width:18px;text-align:center}
    #${ID} .cz21-price-note{color:#63766b;font-size:12px;line-height:1.7}
    #${ID} .cz21-native-field .custom-field{display:block!important;width:100%;max-width:100%}
    #${ID} .cz21-native-field input,#${ID} .cz21-native-field textarea,#${ID} .cz21-native-field select{max-width:100%}
    #${ID} .cz21-warning,#${ID} .cz21-setup-note{padding:10px;border-radius:9px;background:#fff3ef;color:#9a3929;border:1px solid #ecd4cb;font-size:12px;line-height:1.65}
    #product-form .cz21-native-group,#product-form .cz21-details-native{display:none!important}
    @media(min-width:850px){#${ID} .cz21-trays{grid-template-columns:repeat(4,minmax(0,1fr))}}
    @media(max-width:460px){#${ID} .cz21-panel,#${ID} .cz21-native-field{padding:11px}#${ID} .cz21-image img{max-height:120px}#${ID} .cz21-grid{gap:8px}}
  `;
  if(!document.getElementById(css.id))document.head.append(css);
  // Keep new UI in sync when the original Zid option changes by keyboard or script.
  document.addEventListener('click',e=>{
    const li=e.target?.closest?.('#product-variants-options .product-options__item');
    if(!li||!group()?.contains(li))return;
    const k=modeOf(li.getAttribute('value')||li.textContent);
    if(k){state.mode=k;setTimeout(()=>{persistDetails();render();},150);}
  },true);
  window.addEventListener('click',e=>{
    const b=e.target?.closest?.('[data-add-to-cart-form="product-form"],#product-form button[type="submit"],[data-sticky-cta-add-to-cart]');
    if(b)validate(e);
  },true);
  window.addEventListener('submit',e=>{if(e.target?.id==='product-form')validate(e);},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  let tries=0;const retry=setInterval(()=>{mount();if(++tries>=24)clearInterval(retry);},500);
})();


/* CLOUDIES V54 — compact tray-return policy with verified native charge only. */
(()=>{'use strict';
 const norm=x=>String(x||'').normalize('NFKC').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/\s+/g,' ').trim();
 const heading=x=>norm(x.querySelector('.custom-field__label,.custom-field__title,legend')?.textContent);
 const isReturn=t=>/استرجاع|ارجاع|جمع|اعاده/.test(t)&&/صواني/.test(t);
 const price100=i=>{
   const price=window.__CLOUDIES_V53_NATIVE_PRICE__?.(i);
   if(price===100)return true;
   // Select options and radio rows may use the native price attribute.
   const row=i.closest('.custom-field__option,.custom-field__item,label')||i;
   for(const n of [i,row])for(const a of ['data-price','data-option-price','data-additional-price'])if(Number(norm(n.getAttribute(a)))===100)return true;
   const t=norm(row.textContent||i.labels?.[0]?.textContent||'');
   return /\+\s*[^\d()+]{0,36}100(?:\.00?)?(?![\d.])/.test(t);
 };
 const collection = {
   title: 'التوصيل واسترجاع الصواني',
   delivery: 'التوصيل من الساعة ٤:٠٠ عصرًا إلى ٦:٠٠ مساءً في يوم المناسبة.',
   pickup: 'كلاوديز تسترجع الصواني من موقع المناسبة عند انتهائها، بين الساعة ١٢:٠٠ منتصف الليل و٢:٠٠ صباحًا.',
   fees: 'داخل الرياض، التوصيل واسترجاع الصواني مشمولان في الباقة. خارج الرياض، تُطبّق رسوم على التوصيل والاسترجاع.'
 };
 function normalizeDescription(value) {
   return norm(value).replace(/[.،؛]+$/g,'').trim();
 }
 const oldDeadline = /^يجب ارجاع الصواني خلال 24 ساعه من (?:وقت )?الاستلام(?:، وبعد ذلك يتم احتساب 25 ريالا عن كل صينيه لكل يوم تاخير)?$|^يجب ارجاع الصواني خلال 24 ساعه من وقت استلام الطلب$/;
 const oldLinkedFee = /^بعد مرور 24 ساعه يتم احتساب رسوم ايجار قدرها 25 ريالا عن كل صينيه لكل يوم تاخير$/;
 function updateDescription() {
   const description = document.querySelector('#features-details .prose');
   if (!description) return;
   for (const paragraph of description.querySelectorAll('p, li')) {
     if (paragraph.querySelector('a, img, button, input, p, li, ul, ol')) continue;
     const text = normalizeDescription(paragraph.textContent);
     if (oldDeadline.test(text)) paragraph.textContent = collection.pickup + ' ' + collection.fees;
     else if (oldLinkedFee.test(text)) paragraph.hidden = true;
   }
 }
 function placeReturnBlock(form, block) {
   let anchor = form.querySelector('[data-add-to-cart-form="product-form"],button[type="submit"],.add-to-cart-button');
   while (anchor && anchor.parentElement !== form) anchor = anchor.parentElement;
   if (anchor) anchor.before(block);
   else form.append(block);
 }
 function mountIncludedCollection(form) {
   let block = form.querySelector('#cloudies-return-v51');
   if (!block) {
     block = document.createElement('section');
     block.id = 'cloudies-return-v51';
     block.setAttribute('role','note');
     block.dir = 'rtl';
     block.style.cssText = 'box-sizing:border-box;grid-column:1/-1;width:100%;padding:12px 14px;border:1px solid #c5d9cc;border-radius:10px;background:#f4f8f4;color:#173e34;line-height:1.65';
     const title = document.createElement('h3');
     title.textContent = collection.title;
     block.append(title);
     for (const kind of ['delivery', 'pickup', 'fees']) {
       const paragraph = document.createElement('p');
       paragraph.dataset.collectionDetail = kind;
       paragraph.textContent = collection[kind];
       block.append(paragraph);
     }
     const method = document.createElement('p');
     method.textContent = 'الباقة متاحة بالتوصيل فقط.';
     block.append(method);
     placeReturnBlock(form,block);
   }
 }
 function mount(){
  if(window.__cloudiesPackageOrderPolicy?.includesTrayCollection()){
    const form=document.querySelector('#product-form');
    if(form)mountIncludedCollection(form);
    updateDescription();
    return;
  }
  if(!/^\/(?:ar\/)?products\//.test(location.pathname))return;
  const f=document.querySelector('#product-form');if(!f)return;
  const t=norm(document.querySelector('main h1,h1')?.textContent);
  if(!/باقه|بكج|باكج/.test(t))return;
  const fields=[...f.querySelectorAll('.custom-field')];
  const deposit=fields.find(x=>/تامين/.test(heading(x))&&/صواني/.test(heading(x)));
  const returns=fields.filter(x=>isReturn(heading(x))&&!/تامين/.test(heading(x)));
  const paid=returns.filter(x=>!x.classList.contains('cloudies-ms-source')&&[...x.querySelectorAll('input[type=checkbox],input[type=radio],option')].some(i=>!i.disabled&&price100(i)));
  if(!/اقتصادي|عائلي|برونزي|فضي/.test(t)&&!deposit&&!returns.length)return;
  // Never create an input that would promise a charge absent from Zid.
  let root=f.querySelector('#cloudies-return-v51');
  if(!root){root=document.createElement('section');root.id='cloudies-return-v51';root.innerHTML='<h3>استرجاع الصواني</h3><p class="cl54-return-rule">إرجاع الصواني في اليوم التالي للمناسبة على العميل.</p><p class="cl54-return-fee">يمكن طلب استرجاع الصواني من عنوان التوصيل داخل الرياض مقابل 100 ريال إضافية.</p><div class="cl51-return-native"></div><p class="cl51-return-unavailable" hidden>لطلب الخدمة، تواصل معنا قبل إتمام الطلب.</p>';
    const buy=f.querySelector('[data-add-to-cart-form="product-form"],button[type="submit"],.add-to-cart-button');let anchor=buy;while(anchor&&anchor.parentElement!==f)anchor=anchor.parentElement;if(anchor)anchor.before(root);else f.append(root);
  }
  const holder=root.querySelector('.cl51-return-native');
  paid.forEach(field=>{if(holder.contains(field))return;const wrapper=field.parentElement?.matches('.custom-field-wrapper')&&field.parentElement.children.length===1?field.parentElement:field;holder.append(wrapper);});
  root.querySelector('.cl51-return-unavailable').hidden=paid.length>0;
  // Keep an existing native acknowledgement beside the deposit; never change its required state.
  for(const field of returns.filter(x=>!paid.includes(x)&&/اوافق|اقر|اتعهد|مسوول|مسؤول/.test(heading(x)))){
    if(!deposit||root.contains(field))continue;const w=field.parentElement?.matches('.custom-field-wrapper')&&field.parentElement.children.length===1?field.parentElement:field;
    const d=deposit.parentElement?.matches('.custom-field-wrapper')&&deposit.parentElement.children.length===1?deposit.parentElement:deposit;
    if(d.nextElementSibling!==w)d.after(w);
  }
  document.getElementById('cl39-policy')?.remove();
 }
 const start=()=>{mount();let i=0;const t=setInterval(()=>{mount();if(++i>=30)clearInterval(t)},450);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* CLOUDIES — Cake Rose Color Palette (Compact V2)
   7 clear basic colors + a separate custom shade input.
   Paste at the END of the current JavaScript. Compatible with V1;
   reuses the original Zid text field for saving the choice.
*/
(() => {
  'use strict';
  const MARK = 'cloudies-cake-color-v1';
  const COLORS = [
    ['أبيض', '#FFF8E8'],
    ['وردي', '#F1C6CF'],
    ['أحمر', '#B63B50'],
    ['بيج', '#D7B6A5'],
    ['بنفسجي', '#BCA6D6'],
    ['أزرق', '#B7D9E9'],
    ['أخضر', '#AEC4AB']
  ];
  const normalize = s => String(s || '').normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200F]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ').trim().toLowerCase();
  const validHex = s => {
    const v = String(s || '').trim().replace(/^#/, '');
    return /^[0-9a-fA-F]{6}$/.test(v) ? '#' + v.toUpperCase() : null;
  };
  function nativeSet(input, value) {
    const proto = input.tagName === 'TEXTAREA'
      ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function findTarget() {
    const form = document.querySelector('#product-form');
    if (!form) return null;
    for (const field of form.querySelectorAll('.custom-field,[data-custom-field],.form-group')) {
      const label = field.querySelector('.custom-field__label,.custom-field__title,:scope > label')?.textContent || '';
      if (!/(لون.*ورد|ورد.*لون)/.test(normalize(label))) continue;
      const input = field.querySelector('input[type="text"],input:not([type]),textarea');
      if (input && !input.closest('.' + MARK)) return { form, field, input };
    }
    return null;
  }
  function injectCSS() {
    let sheet = document.getElementById(MARK + '-css');
    if (!sheet) {
      sheet = document.createElement('style');
      sheet.id = MARK + '-css';
      document.head.appendChild(sheet);
    }
    if (sheet.dataset.compactV2 === '1') return;
    sheet.dataset.compactV2 = '1';
    sheet.textContent = `
      .${MARK}{direction:rtl;max-width:100%;margin:12px 0;background:#fff;border:1px solid #dce8e0;border-radius:14px;padding:14px;font-family:inherit;color:#163f3f;box-sizing:border-box}
      .${MARK} *{box-sizing:border-box}
      .${MARK}__title{font-size:16px;font-weight:800;line-height:1.5;margin:0 0 4px}
      .${MARK}__desc{font-size:12px;color:#61776e;margin:0 0 11px;line-height:1.7}
      .${MARK}__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .${MARK}__swatch{min-width:0;min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:9px 4px;border:1px solid #dbe5de;border-radius:11px;background:#fff;color:#163f3f;cursor:pointer;font:inherit;transition:border-color .15s,background .15s}
      .${MARK}__swatch:hover,.${MARK}__swatch:focus-visible{border-color:#163f3f}
      .${MARK}__swatch.is-selected{border:2px solid #163f3f;background:#f0f7f2}
      .${MARK}__circle{width:25px;height:25px;flex:0 0 25px;border:1px solid rgba(20,44,33,.17);border-radius:50%}
      .${MARK}__circle--custom{border-style:dashed;background:conic-gradient(#f1c6cf 0 25%,#b7d9e9 0 50%,#aec4ab 0 75%,#e7ccac 0)}
      .${MARK}__name{font-size:12px;font-weight:750;line-height:1.4;text-align:center;white-space:nowrap}
      .${MARK}__custom{margin-top:11px;padding:12px;border:1px solid #e3eae4;border-radius:10px;background:#fafcf9}
      .${MARK}__custom[hidden],.${MARK}__result[hidden]{display:none!important}
      .${MARK}__custom label{display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:#1c5143}
      .${MARK}__shade-name{width:100%;height:42px;background:white;border:1px solid #c7d6cc;border-radius:8px;padding:8px 11px;font:inherit;font-size:13px;color:#1c5143}
      .${MARK}__extra{margin-top:9px;color:#566f62;font-size:12px}
      .${MARK}__extra summary{cursor:pointer;user-select:none}
      .${MARK}__extra-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px}
      .${MARK}__extra-row input[type=color]{width:43px;height:39px;border:1px solid #c7d6cc;background:#fff;border-radius:8px;padding:3px;cursor:pointer}
      .${MARK}__hex-input{width:128px;height:39px;border:1px solid #c7d6cc;border-radius:8px;background:#fff;padding:7px 10px;text-align:center;direction:ltr;font:inherit;font-size:13px}
      .${MARK}__apply{display:block;margin-top:11px;background:#163f3f;color:#fff;border:0;border-radius:9px;padding:9px 16px;min-height:40px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
      .${MARK}__error{color:#ad3426;font-size:12px;margin-top:7px}
      .${MARK}__error:empty{display:none}
      .${MARK}__result{display:flex;align-items:center;gap:8px;padding:9px 11px;margin-top:11px;background:#eef6f0;border-radius:9px;color:#24533f;font-size:12px;font-weight:750;line-height:1.6}
      .${MARK}__resultColor{flex:0 0 20px;width:20px;height:20px;border:1px solid #bdcec1;border-radius:50%;background:#fff}
      .${MARK}__note{font-size:11px;color:#77867d;line-height:1.7;margin-top:9px}
      .${MARK}-native{display:none!important}
      @media(max-width:480px){.${MARK}{padding:10px}.${MARK}__grid{gap:6px}.${MARK}__swatch{min-height:65px;padding:7px 2px}.${MARK}__name{font-size:11px}.${MARK}__circle{width:22px;height:22px;flex-basis:22px}.${MARK}__title{font-size:15px}}
    `;
  }
  function mount() {
    if (document.querySelector('.' + MARK + '[data-compact-v2="1"]')) return true;
    const target = findTarget();
    if (!target) return false;
    injectCSS();
    const { form, field, input } = target;
    // Replace the older 16-shade interface, never a Zid native input.
    document.querySelectorAll('.' + MARK).forEach(old => old.remove());
    const wrap = document.createElement('section');
    wrap.className = MARK;
    wrap.dataset.compactV2 = '1';
    wrap.setAttribute('aria-label', 'اختيار لون وردة الكيكة');
    wrap.innerHTML = `
      <h3 class="${MARK}__title">اختر لون وردة الكيكة</h3>
      <p class="${MARK}__desc">اختر لونًا أساسيًا، أو حدّد درجتك الخاصة من «لون مخصص».</p>
      <div class="${MARK}__grid" role="group" aria-label="الألوان المتاحة"></div>
      <div class="${MARK}__custom" hidden>
        <label for="cloudies-custom-color-name">اكتب درجة اللون المطلوبة</label>
        <input id="cloudies-custom-color-name" class="${MARK}__shade-name" type="text" maxlength="80" placeholder="مثال: وردي بودرة أو أحمر غامق" autocomplete="off">
        <details class="${MARK}__extra">
          <summary>عندك كود لون HEX؟ أضفه هنا (اختياري)</summary>
          <div class="${MARK}__extra-row">
            <input type="color" value="#F1C6CF" aria-label="اختيار درجة لون دقيقة">
            <input class="${MARK}__hex-input" type="text" maxlength="7" placeholder="#D88CA3" aria-label="كود اللون HEX" autocomplete="off">
          </div>
        </details>
        <button class="${MARK}__apply" type="button">اعتماد اللون المخصص</button>
      </div>
      <div class="${MARK}__error" role="alert"></div>
      <div class="${MARK}__result" role="status" aria-live="polite" hidden>
        <span class="${MARK}__resultColor" aria-hidden="true"></span>
        <span class="${MARK}__resultText"></span>
      </div>
      <div class="${MARK}__note">ألوان الشاشة تقريبية، وقد تختلف الدرجة النهائية حسب الخامة والإضاءة والتوفر.</div>`;
    const grid = wrap.querySelector('.' + MARK + '__grid');
    const custom = wrap.querySelector('.' + MARK + '__custom');
    const description = wrap.querySelector('.' + MARK + '__shade-name');
    const colorPicker = wrap.querySelector('input[type="color"]');
    const hexInput = wrap.querySelector('.' + MARK + '__hex-input');
    const error = wrap.querySelector('.' + MARK + '__error');
    const result = wrap.querySelector('.' + MARK + '__result');
    const resultColor = wrap.querySelector('.' + MARK + '__resultColor');
    const resultText = wrap.querySelector('.' + MARK + '__resultText');
    const buttons = [];
    let customButton;
    function highlight(which) {
      buttons.forEach(button => {
        const selected = button.dataset.name === which;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }
    function showResult(text, hex) {
      result.hidden = false;
      resultText.textContent = text;
      resultColor.style.background = hex || '#fff';
    }
    function choosePreset(name, hex) {
      error.textContent = '';
      nativeSet(input, `${name} - ${hex}`);
      custom.hidden = true;
      highlight(name);
      showResult(`اللون المختار: ${name}`, hex);
    }
    function openCustom() {
      custom.hidden = false;
      highlight('لون مخصص');
      error.textContent = '';
      description.focus({ preventScroll: true });
    }
    function chooseCustom() {
      const name = description.value.trim().replace(/\s+/g, ' ');
      const rawHex = hexInput.value.trim();
      const hex = rawHex ? validHex(rawHex) : null;
      if (!name && !rawHex) {
        error.textContent = 'اكتب درجة اللون المطلوبة، أو حدّد كود HEX الخاص بها.';
        description.focus();
        return;
      }
      if (rawHex && !hex) {
        error.textContent = 'راجع كود HEX؛ مثال صحيح: #D88CA3';
        hexInput.focus();
        return;
      }
      const value = `لون مخصص: ${name || 'حسب كود اللون'}${hex ? ' - ' + hex : ''}`;
      if (input.maxLength > 0 && value.length > input.maxLength) {
        error.textContent = 'الوصف أطول من الحد المسموح به؛ اختصر اسم الدرجة.';
        return;
      }
      nativeSet(input, value);
      error.textContent = '';
      highlight('لون مخصص');
      showResult(`اللون المختار: ${name || 'درجة مخصصة'}${hex ? ' (' + hex + ')' : ''}`, hex);
    }
    COLORS.forEach(([name, hex]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = MARK + '__swatch';
      button.dataset.name = name;
      button.setAttribute('aria-pressed', 'false');
      const dot = document.createElement('span');
      dot.className = MARK + '__circle';
      dot.style.backgroundColor = hex;
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.className = MARK + '__name';
      label.textContent = name;
      button.append(dot, label);
      button.addEventListener('click', () => choosePreset(name, hex));
      grid.append(button);
      buttons.push(button);
    });
    customButton = document.createElement('button');
    customButton.type = 'button';
    customButton.className = MARK + '__swatch';
    customButton.dataset.name = 'لون مخصص';
    customButton.setAttribute('aria-pressed', 'false');
    customButton.innerHTML = `<span class="${MARK}__circle ${MARK}__circle--custom" aria-hidden="true"></span><span class="${MARK}__name">لون مخصص</span>`;
    customButton.addEventListener('click', openCustom);
    grid.append(customButton);
    buttons.push(customButton);
    colorPicker.addEventListener('input', () => { hexInput.value = colorPicker.value.toUpperCase(); });
    hexInput.addEventListener('input', () => {
      const hex = validHex(hexInput.value);
      if (hex) colorPicker.value = hex;
    });
    description.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chooseCustom(); } });
    hexInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chooseCustom(); } });
    wrap.querySelector('.' + MARK + '__apply').addEventListener('click', chooseCustom);
    field.insertAdjacentElement('beforebegin', wrap);
    field.classList.add(MARK + '-native');
    // Honor selections already stored in Zid, including discontinued old shades.
    const stored = String(input.value || '').trim();
    if (stored) {
      const savedHex = validHex(stored.match(/#[0-9a-fA-F]{6}/)?.[0]);
      const current = COLORS.find(([name, hex]) =>
        normalize(stored.split(/\s*[-:]\s*/)[0]) === normalize(name) && hex === savedHex);
      if (current) {
        highlight(current[0]);
        showResult(`اللون المختار: ${current[0]}`, current[1]);
      } else {
        highlight('لون مخصص');
        custom.hidden = false;
        const customName = stored.replace(/^لون مخصص\s*[:\-]?\s*/i, '')
          .replace(/\s*[-–]\s*#[0-9a-fA-F]{6}\s*$/, '').trim();
        description.value = customName || '';
        if (savedHex) {
          hexInput.value = savedHex;
          colorPicker.value = savedHex;
        }
        showResult('الدرجة المحفوظة: ' + stored, savedHex);
      }
    }
    form.addEventListener('reset', () => {
      highlight('');
      custom.hidden = true;
      result.hidden = true;
      error.textContent = '';
      description.value = '';
      hexInput.value = '';
    });
    return true;
  }
  function start() {
    mount();
    let tries = 0;
    const interval = setInterval(() => {
      if (mount() || ++tries >= 15) clearInterval(interval);
    }, 500);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else start();
})();

/* ================================================================
   CLOUDIES — NEWBORN TRAY CHOOSER V1 — ADD-ON ONLY
   يعمل حصراً على: باقة مواليد بنت / باقة مواليد ولد.
   لا تعدلي كود الصواني القديم أو أسماء حقول الباقات الأخرى.
   في كل منتج أضيفي/عدّلي حقل نصي باسم:
   تفاصيل تنسيق المواليد [CL-NB-TRAYS]
   يُنصح بجعل الحقل اختياريًا في زد؛ الواجهة تتحقق من اختيار صينيتين.
   لا تستخدمي اسم «شكل صواني الباقة [مجموعة=اقتصادية] [عدد=2]»
   في هذين المنتجين لأنه يُفعّل واجهة الصواني القديمة.
   ================================================================ */
(() => {
  'use strict';
  const ID = 'cloudies-newborn-trays-v1';
  const MARKER = '[CL-NB-TRAYS]';
  const IMAGES = {"C40":cloudiesZidAsset("0f0a3fcd37202148817b.svg"),"C41":cloudiesZidAsset("95146ff3485c41053223.svg"),"كرستال كيلو":cloudiesZidAsset("647edaaee1883a89b878.svg"),"Y14 بينك":cloudiesZidAsset("7e0841eeff553a2042d5.svg")};

  // حارس صارم: لا يلمس إلا صفحات المنتجات.
  if (!/^\/products\//i.test(location.pathname)) return;

  function normalize(value) {
    return String(value || '')
      .replace(/[\u200B-\u200F\uFEFF]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function productType() {
    const h1 = document.querySelector('main h1, #product-form h1, h1');
    if (!h1) return null;
    const title = normalize(h1.textContent);
    if (/^باق[ةه]\s+مواليد\s+بنت(?:\b|\s|\u2013|\-|$)/.test(title)) return 'girl';
    if (/^باق[ةه]\s+مواليد\s+ولد(?:\b|\s|\u2013|\-|$)/.test(title)) return 'boy';
    return null;
  }
  function findSource() {
    const form = document.querySelector('#product-form');
    if (!form) return null;
    const fields = [...form.querySelectorAll('.custom-field')];
    for (const field of fields) {
      const label = field.querySelector('.custom-field__label,.custom-field__title,label');
      if (!label || !label.textContent.includes(MARKER)) continue;
      const input = field.querySelector('textarea,input[type="text"],input:not([type])');
      if (input) return {form,field,input};
    }
    return null;
  }
  function setZidValue(input, value) {
    if (input.value === value) return;
    const proto = input.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto,'value')?.set;
    if (setter) setter.call(input,value);
    else input.value = value;
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function make(tag, cls, content) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (content !== undefined) n.textContent = content;
    return n;
  }
  function injectCSS() {
    if (document.getElementById(ID + '-style')) return;
    const style = make('style');
    style.id = ID + '-style';
    style.textContent = `
      .${ID}{direction:rtl;text-align:right;max-width:900px;width:100%;box-sizing:border-box;border:1px solid rgba(22,63,63,.16);border-radius:16px;background:#fff;padding:17px;margin:18px 0;color:#163f3f;font-family:"IBM Plex Sans Arabic",sans-serif}
      .${ID} *{box-sizing:border-box}
      .${ID}__head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
      .${ID}__head strong{font-size:18px;font-weight:800}
      .${ID}__count{font-size:13px;font-weight:800;background:#f7f2e9;padding:6px 13px;border-radius:999px;white-space:nowrap}
      .${ID}__hint{margin:7px 0 15px;color:#667875;font-size:13px;line-height:1.7}
      .${ID}__grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
      .${ID}__card{border:1px solid #d8e3de;border-radius:12px;padding:8px;min-width:0;background:#fff;overflow:hidden;transition:border-color .2s,box-shadow .2s}
      .${ID}__card.is-active{border:2px solid #163f3f;box-shadow:0 0 0 2px rgba(22,63,63,.05)}
      .${ID}__image{display:block;width:100%;height:150px;object-fit:contain;background:#faf8f4;border-radius:8px}
      .${ID}__name{display:block;margin:9px 0 5px;font-weight:750;text-align:center;font-size:13px;min-height:36px}
      .${ID}__buttons{display:grid;grid-template-columns:40px 1fr 40px;direction:ltr;align-items:center;gap:0;border:1px solid rgba(22,63,63,.15);border-radius:8px;overflow:hidden}
      .${ID}__buttons button{background:#f7f2e9;border:0;color:#163f3f;font-weight:800;cursor:pointer;height:38px;font-size:19px}
      .${ID}__buttons button:disabled{opacity:.35;cursor:not-allowed}
      .${ID}__buttons output{text-align:center;font-weight:800;font-size:13px}
      .${ID}__summary{margin-top:14px;padding:11px 13px;background:#f8faf7;border:1px solid #e4ebe6;border-radius:10px;font-size:13px;line-height:1.9}
      .${ID}__summary strong{color:#163f3f}
      .${ID}__error{display:none;margin-top:10px;padding:10px;border-radius:9px;background:#fff3f1;color:#a92e24;font-size:13px}
      .${ID}.is-invalid .${ID}__error{display:block}
      /* نخفي حقل الحفظ الأصلي بصريًا دون حذفه من Form زد */
      .${ID}__native-field{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;clip-path:inset(50%)!important;margin:0!important;padding:0!important}
      @media(max-width:560px){.${ID}{padding:12px;border-radius:12px}.${ID}__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.${ID}__image{height:115px}.${ID}__name{font-size:12px}.${ID}__head strong{font-size:16px}}
    `;
    document.head.append(style);
  }
  function mount() {
    if (document.getElementById(ID)) return true;
    const type=productType();
    if (!type) return false;
    const source=findSource();
    if (!source) return false;

    const {form,field,input}=source;
    const options = type === 'girl'
      ? [{code:'C41',label:'صينية C41 وردي'},{code:'Y14 بينك',label:'صينية Y14 بينك'},{code:'كرستال كيلو',label:'صينية كرستال كيلو'}]
      : [{code:'C40',label:'صينية C40 أزرق'},{code:'كرستال كيلو',label:'صينية كرستال كيلو'}];
    // شكلين لصينيتَي الحلى؛ تكرار الشكل متاح.
    const quantities = Object.fromEntries(options.map(x=>[x.code,0]));
    const limit=2;
    injectCSS();
    const root=make('section',ID);
    root.id=ID;
    root.setAttribute('aria-label','اختيار تصميم صواني المواليد');
    const header=make('div',ID+'__head');
    const title=make('strong',null,type==='girl'?'اختر شكل صينيتَي الحلى للمولودة':'اختر شكل صينيتَي الحلى للمولود');
    const counter=make('span',ID+'__count','0 / 2');
    header.append(title,counter);
    const help=make('p',ID+'__hint','اختر صينيتين من الأشكال المتاحة. يمكنك اختيار نفس الشكل مرتين باستخدام زر +.');
    const grid=make('div',ID+'__grid');
    const sum=make('div',ID+'__summary');
    sum.setAttribute('aria-live','polite');
    const error=make('div',ID+'__error','اختر صينيتين قبل إضافة الباقة إلى السلة.');
    error.setAttribute('role','alert');
    const controls=[];
    const total=()=>Object.values(quantities).reduce((a,b)=>a+b,0);
    function render() {
      const n=total();
      counter.textContent=n+' / '+limit;
      controls.forEach(({opt,card,minus,plus,out})=>{
        const q=quantities[opt.code];
        card.classList.toggle('is-active',q>0);
        out.textContent=String(q);
        plus.disabled=n>=limit;
        minus.disabled=q===0;
      });
      root.classList.toggle('is-invalid',false);
      const selected=[];
      options.forEach(opt=>{
        for(let i=0;i<quantities[opt.code];i++) selected.push(opt.label);
      });
      const value=n===0?'':selected.map((label,i)=>`الصينية ${i+1}: ${label}`).join(' | ');
      setZidValue(input,value);
      sum.textContent=n===limit?`تم اختيار الصواني: ${selected.join(' + ')}`:`تم اختيار ${n} من ${limit} — متبقي ${limit-n}`;
      if(n===limit) sum.style.borderColor='#bdd9ca';
      else sum.style.borderColor='#e4ebe6';
    }
    for(const opt of options) {
      const card=make('div',ID+'__card');
      const photo=make('img',ID+'__image');
      photo.src=IMAGES[opt.code];
      photo.alt=opt.label;
      photo.loading='lazy';
      const name=make('span',ID+'__name',opt.label);
      const buttons=make('div',ID+'__buttons');
      const minus=make('button',null,'−');
      minus.type='button';
      minus.setAttribute('aria-label','تقليل '+opt.label);
      const out=make('output',null,'0');
      const plus=make('button',null,'+');
      plus.type='button';
      plus.setAttribute('aria-label','زيادة '+opt.label);
      // ترتيب واضح في RTL: ناقص | العدد | زائد حسب اتجاه LTR للحاوية
      buttons.append(minus,out,plus);
      plus.addEventListener('click',()=>{if(total()>=limit)return;quantities[opt.code]++;render();});
      minus.addEventListener('click',()=>{if(!quantities[opt.code])return;quantities[opt.code]--;render();});
      card.append(photo,name,buttons);
      grid.append(card);
      controls.push({opt,card,minus,plus,out});
    }
    root.append(header,help,grid,sum,error);
    field.before(root);
    field.classList.add(ID+'__native-field');
    // اجعلي الحقل اختياريًا في لوحة زد لتفادي رسالة تحقق مزدوجة من القالب؛ الكود لا يمس السعر/المخزون.
    function check(event) {
      if(total()===limit && input.value.trim()) return true;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();
      root.classList.add('is-invalid');
      error.textContent=`اختر صينيتين قبل إضافة الباقة للسلة (المختار حاليًا: ${total()} من 2).`;
      root.scrollIntoView({behavior:'smooth',block:'center'});
      return false;
    }
    // استهداف أزرار هذا المنتج فقط، دون تعديل أحداث أي منتج آخر.
    window.addEventListener('click',event=>{
      const el=event.target instanceof Element?event.target:null;
      const btn=el?.closest('[data-add-to-cart-form="product-form"],#product-form button[type="submit"],button[form="product-form"][type="submit"],[data-sticky-cta-add-to-cart]');
      if(btn && (form.contains(btn)||btn.getAttribute('form')==='product-form'||btn.dataset.addToCartForm==='product-form'||btn.hasAttribute('data-sticky-cta-add-to-cart')))check(event);
    },true);
    form.addEventListener('submit',check,true);
    // إذا أُعيد تحميل النموذج لا نكتب قيمة لمنتج آخر.
    render();
    return true;
  }
  function start() {
    let n=0;
    const tick=()=>{
      if(mount()||++n>=20)clearInterval(timer);
    };
    const timer=setInterval(tick,400);
    tick();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();



/* ========================================================
   CLOUDIES | Vases V68 UI add-on | Featured + Printing | V1
   Works ONLY on /products/فازات, and only alongside original V68.

   Zid setup (inside vase product):
   1) Keep existing checkbox field label «الفازات المميزة» intact.
      Add a paid real checkbox option «تمر محشي» to this field,
      with its CORRECT price in Zid (normally 50 SAR for this group).
   2) Add an OPTIONAL Zid text field named exactly:
      الاسم المطلوب طباعته على الشوكولاتة [CL-VASE-PRINT]
   3) Put this snippet BELOW the original V68 code. It does not
      change prices/quantities or alter any other product.
   ======================================================== */
(() => {
  'use strict';
  let path = location.pathname.replace(/\/+$/, '');
  try { path = decodeURIComponent(path); } catch (_) {}
  if (path !== '/products/فازات' || window.__cloudiesVasesPrintingV1) return;
  window.__cloudiesVasesPrintingV1 = true;

  const PANEL_ID = 'cloudies-vases-v68';
  const PRINT_TAG = '[CL-VASE-PRINT]';
  const FIELD_LABEL = 'الاسم المطلوب طباعته على الشوكولاتة';
  const CSS_ID = 'cl-vase-print-featured-css';
  let panelObserver = null;
  let observedPanel = null;
  let scheduled = false;
  let intercepting = false;

  const normal = s => String(s || '')
    .normalize('NFKC')
    .replace(/[\u064b-\u065f\u0640\u200b-\u200f]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ').trim().toLowerCase();

  const panel = () => document.getElementById(PANEL_ID);
  const form = () => panel()?.closest('form') || document.querySelector('#product-form');

  function printField() {
    const root = form();
    if (!root) return null;
    const fields = [...root.querySelectorAll('.custom-field')];
    for (const field of fields) {
      const header = field.querySelector('.custom-field__label,.custom-field__title,legend');
      if (!String(header?.textContent || '').includes(PRINT_TAG)) continue;
      const input = field.querySelector('textarea,input[type="text"],input:not([type])');
      if (input) return { field, input };
    }
    return null;
  }

  // Read confirmed selection, never derive a selection just from a price or checkbox name.
  function selectedPrintRows() {
    return [...(panel()?.querySelectorAll('.cv68-item') || [])].filter(row => {
      const text = normal(row.querySelector('.cv68-name')?.textContent);
      const qty = Number(row.querySelector('.cv68-num')?.textContent || 0);
      return qty > 0 && /(?:شوكول|شوكل)/.test(text) && /طباع/.test(text);
    });
  }

  // The V68 search can hide a selected row, so fall back to selected native options.
  function hasPrintSelection() {
    if (selectedPrintRows().length) return true;
    const root = form();
    if (!root) return false;
    const groupFields = [...root.querySelectorAll('.custom-field')].filter(field => {
      const label = normal(field.querySelector('.custom-field__label,.custom-field__title,legend')?.textContent);
      return label.includes('الفازات المميزه') || label.includes('باقي اصناف الفازات');
    });
    return groupFields.some(field =>
      [...field.querySelectorAll('input[type="checkbox"]')]
        .some(input => {
          if (!input.checked || input.closest('.custom-field') !== field) return false;
          const label = input.closest('.custom-field__option') || input.closest('label');
          const text = normal(label?.textContent);
          return /(?:شوكول|شوكل)/.test(text) && /طباع/.test(text);
        })
    );
  }

  function setNative(input, value) {
    if (input.value === value) return;
    const proto = input.tagName === 'TEXTAREA'
      ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function addStyles() {
    if (document.getElementById(CSS_ID)) return;
    const style = document.createElement('style');
    style.id = CSS_ID;
    style.textContent = `
      .cl-vase-native-print { display:none!important; }
      #${PANEL_ID} .cl-vase-print-box {
        grid-column:1/-1; width:100%; padding:12px; margin:4px 0 1px;
        background:#f6faf7; border:1px solid #d5e8db; border-radius:11px;
        direction:rtl; text-align:right;
      }
      #${PANEL_ID} .cl-vase-print-label {
        display:block; color:#173e35; font-size:13px; font-weight:800; margin:0 0 7px;
      }
      #${PANEL_ID} .cl-vase-print-required { color:#b42318; }
      #${PANEL_ID} .cl-vase-print-input {
        width:100%; min-height:45px; padding:10px 13px;
        border:1px solid #cbded0; border-radius:9px;
        background:#fff; color:#173e35; font:inherit; font-size:14px;
        direction:rtl; text-align:right; box-sizing:border-box;
      }
      #${PANEL_ID} .cl-vase-print-input:focus {
        outline:2px solid #a4c7b0; outline-offset:1px;
      }
      #${PANEL_ID} .cl-vase-print-help {
        font-size:11px; color:#687c6d; line-height:1.8; margin:7px 0 0;
      }
      #${PANEL_ID} .cl-vase-print-error {
        display:none; font-size:12px; color:#a52b21; margin:8px 0 0; font-weight:700;
      }
      #${PANEL_ID} .cl-vase-print-error.is-visible { display:block; }
      #${PANEL_ID} .cl-vase-print-box.is-invalid { border-color:#c84235; background:#fff7f6; }
      @media(max-width:650px){
        #${PANEL_ID} .cl-vase-print-box{padding:10px;margin-top:4px;}
      }
    `;
    (document.head || document.documentElement).append(style);
  }

  function renameVisibleUI(root) {
    const firstSummary = root.querySelector('details[data-gi="0"] > summary');
    if (firstSummary) {
      const spans = [...firstSummary.querySelectorAll(':scope > span')];
      const title = spans.find(el => !el.classList.contains('cv68-arr') && !el.classList.contains('cv68-pill'));
      if (title && title.textContent !== 'أصناف مميزة') title.textContent = 'أصناف مميزة';
    }
    const h2 = root.querySelector('.cv68-top h2');
    if (h2 && h2.textContent !== 'اختر أصناف الفازات') h2.textContent = 'اختر أصناف الفازات';
    const lead = root.querySelector('.cv68-lead');
    const desired = 'اختر الأصناف وحدد الكمية المناسبة من كل صنف.';
    if (lead && lead.textContent !== desired) lead.textContent = desired;
    const search = root.querySelector('.cv68-search');
    if (search) {
      if (search.placeholder !== 'ابحث عن الصنف المفضل...') search.placeholder = 'ابحث عن الصنف المفضل...';
      if (search.getAttribute('aria-label') !== 'ابحث عن صنف') search.setAttribute('aria-label','ابحث عن صنف');
    }
  }

  function makeInlinePrintBox(fieldFound) {
    const box = document.createElement('div');
    box.className = 'cl-vase-print-box';
    const label = document.createElement('label');
    label.className = 'cl-vase-print-label';
    label.textContent = 'اكتب الاسم المطلوب طباعته على الشوكولاتة ';
    const star = document.createElement('span');
    star.className = 'cl-vase-print-required';
    star.textContent = '*';
    label.append(star);
    box.append(label);

    if (!fieldFound) {
      const message = document.createElement('p');
      message.className = 'cl-vase-print-error is-visible';
      message.textContent = 'حقل اسم الطباعة غير مضاف في زد. أضف حقلًا نصيًا باسم «' + FIELD_LABEL + ' ' + PRINT_TAG + '» قبل استقبال الطلبات.';
      box.append(message);
      return box;
    }

    const text = document.createElement('input');
    text.type = 'text';
    text.className = 'cl-vase-print-input';
    text.placeholder = 'مثال: عبدالله، أو: سارة وأحمد';
    text.value = fieldFound.input.value || '';
    text.setAttribute('aria-label', FIELD_LABEL);
    const max = fieldFound.input.maxLength;
    if (max > 0) text.maxLength = max;
    const help = document.createElement('p');
    help.className = 'cl-vase-print-help';
    help.textContent = 'اكتب الاسم كما تريد طباعته. لو فيه أكتر من اسم، اكتبهم بالترتيب المطلوب.';
    const err = document.createElement('p');
    err.className = 'cl-vase-print-error';
    err.textContent = 'اكتب اسم الطباعة قبل إضافة المنتج للسلة.';
    label.setAttribute('for', 'cl-vase-print-entry');
    text.id = 'cl-vase-print-entry';
    text.addEventListener('input', () => {
      setNative(fieldFound.input, text.value);
      if (text.value.trim()) { box.classList.remove('is-invalid'); err.classList.remove('is-visible'); }
    });
    box.append(text,help,err);
    return box;
  }

  function update() {
    const root = panel();
    if (!root) return;
    addStyles();
    renameVisibleUI(root);
    const field = printField();
    if (field) {
      field.field.classList.add('cl-vase-native-print');
      // Required validation is handled explicitly (a hidden HTML required input cannot focus).
      field.input.required = false;
    }
    const active = hasPrintSelection();
    if (!active) {
      if (field && field.input.value) setNative(field.input, '');
      root.querySelectorAll('.cl-vase-print-box').forEach(el => el.remove());
      return;
    }
    const rows = selectedPrintRows();
    const holder = rows[0] || root.querySelector('.cv68-footer');
    if (!holder) return;
    let box = root.querySelector('.cl-vase-print-box');
    if (!box) {
      box = makeInlinePrintBox(field);
      if (holder.classList.contains('cv68-item')) holder.append(box);
      else holder.before(box);
    } else if (holder.classList.contains('cv68-item') && box.parentElement !== holder) {
      holder.append(box);
    }
    const mirror = box.querySelector('.cl-vase-print-input');
    if (mirror && field && document.activeElement !== mirror && mirror.value !== field.input.value) {
      mirror.value = field.input.value;
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; update(); });
  }

  function attach() {
    const root = panel();
    if (!root) return;
    if (root !== observedPanel) {
      panelObserver?.disconnect();
      observedPanel = root;
      panelObserver = new MutationObserver(schedule);
      panelObserver.observe(root, { childList: true, subtree: true });
    }
    schedule();
  }

  function validatePrint(event) {
    if (intercepting || !panel() || !hasPrintSelection()) return;
    const field = printField();
    const val = String(field?.input.value || '').trim();
    if (field && val) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    intercepting = true;
    try {
      update();
      const box = panel()?.querySelector('.cl-vase-print-box');
      if (box) {
        box.classList.add('is-invalid');
        box.querySelector('.cl-vase-print-error')?.classList.add('is-visible');
        box.scrollIntoView?.({ behavior:'smooth', block:'center' });
        box.querySelector('.cl-vase-print-input')?.focus({ preventScroll:true });
      }
    } finally { intercepting = false; }
  }

  document.addEventListener('click', e => {
    const button = e.target?.closest?.('[data-add-to-cart-form="product-form"],#product-form button[type="submit"],button[form="product-form"][type="submit"]');
    if (button) validatePrint(e);
  }, true);
  document.addEventListener('submit', e => {
    if (e.target === form()) validatePrint(e);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach, {once:true});
  else attach();

  // Bounded retries cover late-loaded Zid widgets, without a document-wide observer.
  let tries = 0;
  const timer = setInterval(() => {
    attach();
    if (++tries >= 24 || (observedPanel && printField())) clearInterval(timer);
  }, 450);
})();



/* ============================================================
   CLOUDIES | PYRAMIDS VISUAL FIX V2
   Add once at END of existing Cloudies JavaScript.
   UI only. Does NOT change quantities, Zir/Zid native options,
   pricing, selection rules, cart, or stored text values.
   Applies only to premium pyramid choices from prior v1 script.
   ============================================================ */
(function () {
  'use strict';
  var STYLE_ID = 'cloudies-pyramids-visual-v2-style';
  var SCOPE = '.cloudies-ms[data-pyramids-enabled="true"]';
  var CSS = `
/* 0. List remains fully visible inside its own scroll box */
body #product-form ${SCOPE}.is-open .cloudies-ms__options {
  max-height: min(650px, 68vh) !important;
  gap: 11px !important;
  align-items: stretch !important;
  padding: 12px !important;
  background: #FCFCFA !important;
}
/* 1. Pyramid choice = coherent card, not a compressed single line */
body #product-form ${SCOPE} .cloudies-ms__option--pyramid {
  position: relative !important;
  display: grid !important;
  grid-template-columns: minmax(0,1fr) !important;
  grid-template-rows: auto auto !important;
  align-content: start !important;
  align-items: stretch !important;
  width: 100% !important;
  min-width: 0 !important;
  min-height: 158px !important;
  margin: 0 !important;
  padding: 13px !important;
  gap: 9px !important;
  overflow: hidden !important;
  border: 1px solid #DCE6DE !important;
  border-radius: 13px !important;
  background: linear-gradient(150deg,#FFFFFF 0%,#F6F9F6 100%) !important;
  box-shadow: 0 3px 12px rgba(29,54,43,.04) !important;
}
body #product-form ${SCOPE} .cloudies-ms__option--pyramid:is(:hover,.is-selected) {
  border-color: #8BA999 !important;
  background: #ECF4ED !important;
  box-shadow: 0 4px 14px rgba(40,76,56,.08) !important;
}
/* 2. Inside choice: checkbox + photo + title and subtitle */
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__option-main {
  display: grid !important;
  grid-template-columns: 21px 80px minmax(0,1fr) !important;
  grid-template-rows: auto auto !important;
  align-items: center !important;
  justify-content: start !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  min-height: 84px !important;
  margin: 0 !important;
  padding: 0 !important;
  gap: 3px 10px !important;
  text-align: right !important;
  background: transparent !important;
}
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__check {
  grid-column: 1 !important;
  grid-row: 1 / 3 !important;
  width: 20px !important;
  height: 20px !important;
  flex: none !important;
  align-self: center !important;
}
body #product-form ${SCOPE} .cloudies-pyramid-thumb {
  grid-column: 2 !important;
  grid-row: 1 / 3 !important;
  display: block !important;
  width: 80px !important;
  height: 80px !important;
  max-width: 80px !important;
  max-height: 80px !important;
  flex: none !important;
  border-radius: 10px !important;
  border: 1px solid #DDE4DD !important;
  object-fit: cover !important;
  object-position: center center !important;
  background: #EAEDE5 !important;
}
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__option-text {
  grid-column: 3 !important;
  grid-row: 1 !important;
  display: block !important;
  min-width: 0 !important;
  max-width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  font-size: 14px !important;
  font-weight: 800 !important;
  line-height: 1.6 !important;
  color: #203C33 !important;
  white-space: normal !important;
  word-break: normal !important;
  overflow-wrap: break-word !important;
  text-overflow: clip !important;
}
body #product-form ${SCOPE} .cloudies-pyramid-unit-label {
  grid-column: 3 !important;
  grid-row: 2 !important;
  justify-self: start !important;
  display: inline-flex !important;
  align-items: center !important;
  width: max-content !important;
  max-width: 100% !important;
  min-height: 23px !important;
  margin: 0 !important;
  padding: 3px 8px !important;
  border-radius: 99px !important;
  background: #DFEAE0 !important;
  color: #345D45 !important;
  font-size: 10.5px !important;
  font-weight: 750 !important;
  line-height: 1.4 !important;
  white-space: normal !important;
}
/* 3. Quantity control on its own row */
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__qty {
  grid-column: 1 !important;
  grid-row: 2 !important;
  justify-self: end !important;
  display: grid !important;
  grid-template-columns: 39px 44px 39px !important;
  min-width: 122px !important;
  width: 122px !important;
  height: 39px !important;
  margin: 0 !important;
  border: 1px solid #D7E2D8 !important;
  border-radius: 9px !important;
  overflow: hidden !important;
  background: white !important;
}
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__qty-btn {
  width: 39px !important;
  height: 37px !important;
  min-height: 37px !important;
  font-size: 19px !important;
  font-weight: 850 !important;
  color: #22503D !important;
}
body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__qty-value {
  width: 44px !important;
  height: 37px !important;
  font-size: 15px !important;
  font-weight: 800 !important;
  color: #273E34 !important;
}
@media (max-width: 767px) {
  body #product-form ${SCOPE}.is-open .cloudies-ms__options {
    max-height: min(570px, 65vh) !important;
    padding: 9px !important;
  }
  body #product-form ${SCOPE} .cloudies-ms__option--pyramid {
    min-height: 146px !important;
    margin-bottom: 9px !important;
    padding: 11px !important;
    gap: 8px !important;
  }
  body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__option-main {
    grid-template-columns: 20px 72px minmax(0,1fr) !important;
    min-height: 74px !important;
    gap: 3px 8px !important;
  }
  body #product-form ${SCOPE} .cloudies-pyramid-thumb {
    width: 72px !important;
    height: 72px !important;
    max-width: 72px !important;
    max-height: 72px !important;
  }
  body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__option-text {
    font-size: 13px !important;
  }
  body #product-form ${SCOPE} .cloudies-pyramid-unit-label {
    font-size: 10px !important;
    padding: 3px 7px !important;
  }
}
@media (max-width: 360px) {
  body #product-form ${SCOPE} .cloudies-ms__option--pyramid .cloudies-ms__option-main {
    grid-template-columns: 18px 60px minmax(0,1fr) !important;
    gap: 3px 7px !important;
  }
  body #product-form ${SCOPE} .cloudies-pyramid-thumb {
    width: 60px !important;
    height: 60px !important;
  }
}
`;

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var sheet = document.createElement('style');
    sheet.id = STYLE_ID;
    sheet.textContent = CSS;
    (document.head || document.documentElement).appendChild(sheet);
  }

  function decorate() {
    var cards = document.querySelectorAll(SCOPE + ' .cloudies-ms__option--pyramid');
    cards.forEach(function (card) {
      if (card.dataset.cloudiesPyramidVisualV2 === '1') return;
      var img = card.querySelector('.cloudies-pyramid-thumb');
      var title = card.querySelector('.cloudies-ms__option-text');
      if (!img || !title) return;
      var original = String(img.alt || title.textContent || '');
      var match = original.match(/(?:الشكل\s*|PYR[-\s]?0?)([1-4])/i);
      var index = match ? Number(match[1]) : 0;
      var names = {
        1: 'هرم أحمر',
        2: 'هرم وردي',
        3: 'هرم بنفسجي',
        4: 'هرم متعدد الألوان'
      };
      if (names[index]) title.textContent = names[index];
      var note = document.createElement('span');
      note.className = 'cloudies-pyramid-unit-label';
      note.textContent = 'يعادل صينيتين حلى';
      title.after(note);
      card.dataset.cloudiesPyramidVisualV2 = '1';
    });
    return cards.length > 0;
  }

  function start() {
    injectStyles();
    if (decorate()) return;
    var root = document.getElementById('product-form') || document.body;
    if (!root || typeof MutationObserver === 'undefined') return;
    var observer = new MutationObserver(function () {
      if (decorate()) observer.disconnect();
    });
    observer.observe(root, {childList:true, subtree:true});
    setTimeout(function () { observer.disconnect(); }, 12000);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else {
    start();
  }
})();

/* Cloudies V30: legacy redirect-only pyramid tabs disabled; replaced by checked priced-option UI below. */

/* =============================================================
 * CLOUDIES | COLOR PALETTE FOR ADDITIONS | V4.0 | 22 NOV 2026
 * Applies ONLY to color TEXT fields on published pyramid product
 * pages or products proven to be in Zid category 1749089.
 * Writes chosen colors into the existing native Zid customization
 * field; does NOT fake order attributes or change the cart price.
 * Macarons: up to 2 shades; others: 1 shade. Original field stays
 * visible and editable to ensure native validation/order handling.
 * ============================================================= */
(() => {
  'use strict';
  /* Unified product has its own conditional palette in V6. */
  if (location.pathname.replace(/\/$/,'') === '/products/1c78d6d4-6767-435d-9806-638c4694c284' ||
      /اهرام\s*كلاوديز/i.test(String(document.querySelector('h1')?.textContent||'').replace(/[أإآ]/g,'ا'))) return;
  const ID = 'clpy-colors-v3';
  if (window.__CLOUDIES_ADDITIONS_COLORS_V3__) return;
  window.__CLOUDIES_ADDITIONS_COLORS_V3__ = true;
  if (!/(?:^|\.)cloudies\.co$/i.test(location.hostname) ||
      !/^\/products\//i.test(location.pathname)) return;

  const CATEGORY = '/categories/1749089/additions';
  const COLORS = [
    ['أبيض عاجي', '#FFF8E8'],
    ['شامبانيا', '#E7CCAC'],
    ['وردي', '#F1C6CF'],
    ['عنابي', '#7A273C'],
    ['ليلكي', '#D7C0E8'],
    ['أخضر سيج', '#AEC4AB'],
    ['أزرق سماوي', '#B7D9E9']
  ];
  const normalize = value => String(value || '')
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
  const hexOK = value => /^#[0-9a-f]{6}$/i.test(String(value).trim());
  const productTitle = () => normalize(
    document.querySelector('h1,[itemprop="name"],.product-name,.product-title')?.textContent ||
    document.title.replace(/\|.*/, '')
  );
  function knownPyramid() {
    const text = productTitle();
    return text.includes('هرم') &&
      /(ماكرون|مادلين|ورد|شوكلت|شوكولاته|بساكيت|موالح|تمريه|تمرية)/.test(text);
  }
  function categoryBreadcrumb() {
    if (document.querySelector('a[href*="/categories/1749089/additions"]')) return true;
    const trail = Array.from(document.querySelectorAll(
      'nav[aria-label*=breadcrumb],.breadcrumb,[class*=breadcrumb]'
    )).map(node => normalize(node.textContent)).join(' ');
    return trail.includes('الاضافات') || trail.includes('additions');
  }
  let scopePromise;
  async function categoryMembership() {
    if (knownPyramid() || categoryBreadcrumb()) return true;
    if (scopePromise) return scopePromise;
    scopePromise = (async () => {
      // The Zid category may be server-rendered. On other templates this
      // fails closed rather than adding a palette to unrelated products.
      for (let page = 1; page <= 4; page++) {
        const url = CATEGORY + (page > 1 ? '?page=' + page : '');
        let response;
        try {
          response = await fetch(url, {
            credentials: 'same-origin',
            headers: {'Accept': 'text/html'},
            signal: AbortSignal.timeout(3500)
          });
        } catch { break; }
        if (!response.ok) break;
        let doc;
        try {
          const html = await response.text();
          doc = new DOMParser().parseFromString(html, 'text/html');
        } catch { break; }
        const exact = Array.from(doc.querySelectorAll('a[href*="/products/"]'))
          .some(a => {
            try {
              const u = new URL(a.getAttribute('href'), location.origin);
              return u.origin === location.origin &&
                u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
            } catch { return false; }
          });
        if (exact) return true;
        if (page > 1 && !doc.querySelector('a[href*="/products/"]')) break;
      }
      return false;
    })();
    return scopePromise;
  }
  function isColorTitle(label) {
    const s = normalize(label);
    // Only color data fields, never a print/name field or a paid choice.
    return /(?:لون|الوان|درجه لون|color|colour)/.test(s) &&
      !/(?:اسماء|طباع|رقم هاتف|تاريخ|كميه|سعر|price)/.test(s);
  }
  function getFields() {
    const form = document.querySelector('#product-form,form[action*="cart"],form[data-product]');
    if (!form) return [];
    const wrappers = form.querySelectorAll(
      '.custom-field,[data-custom-field],.form-group,.form-field,[class*="custom-field--text"]'
    );
    const matches = [];
    const seen = new Set();
    for (const container of wrappers) {
      const label = container.querySelector(
        '.custom-field__label,.custom-field__title,legend,label'
      )?.textContent || '';
      if (!isColorTitle(label)) continue;
      const input = container.querySelector('input[type="text"],input:not([type]),textarea');
      if (!input || input.disabled || input.readOnly || seen.has(input) ||
          input.closest('.' + ID)) continue;
      seen.add(input);
      matches.push({container, input, label:label.trim()});
    }
    // Fallback for plain templates using label[for="fieldId"].
    for (const input of form.querySelectorAll('input[type="text"],textarea')) {
      if (seen.has(input) || input.disabled || input.readOnly) continue;
      const externalLabel = input.id
        ? form.querySelector(`label[for="${CSS.escape(input.id)}"]`)
        : null;
      const label = externalLabel?.textContent || input.getAttribute('aria-label') || '';
      if (!isColorTitle(label)) continue;
      const container = input.closest('.form-group,.form-field,[class*="field"],label') || input.parentElement;
      if (!container || container.contains(document.querySelector('.' + ID))) continue;
      seen.add(input);
      matches.push({container, input, label:label.trim()});
    }
    return matches;
  }
  function setZidInput(input, value) {
    const proto = input instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.dispatchEvent(new Event('change', {bubbles:true}));
  }
  function style() {
    if (document.getElementById(ID + '-style')) return;
    const s = document.createElement('style');
    s.id = ID + '-style';
    s.textContent = `
      .${ID}{direction:rtl;border:1px solid #d9e6df;background:linear-gradient(145deg,#fbfdfb,#f2f7f4);color:#213e36;padding:13px;border-radius:13px;margin:10px 0 13px;font:inherit;max-width:100%}
      .${ID} *{box-sizing:border-box}
      .${ID}__title{font-size:15px;font-weight:800;margin:0 0 3px}
      .${ID}__help{font-size:12px;line-height:1.75;color:#587266;margin-bottom:11px}
      .${ID}__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
      .${ID}__swatch{border:1px solid #d5e1d9;background:white;border-radius:8px;min-width:0;min-height:44px;padding:5px 6px;display:flex;gap:7px;align-items:center;text-align:right;cursor:pointer;color:#203e35;font:inherit;transition:border-color .12s,box-shadow .12s}
      .${ID}__swatch:focus-visible{outline:3px solid #3a725c;outline-offset:1px}
      .${ID}__swatch[aria-pressed=true]{border:2px solid #185540;box-shadow:0 0 0 2px #d6eadf;background:#f2faf5}
      .${ID}__dot{width:27px;height:27px;border-radius:50%;border:1px solid #c2cbc4;flex:0 0 27px}
      .${ID}__label{font-size:11px;font-weight:700;line-height:1.4;overflow-wrap:break-word}
      .${ID}__picker{margin-top:12px;border:1px dashed #a5bdac;background:#fff;border-radius:9px;padding:9px 11px}
      .${ID}__picker summary{cursor:pointer;font-size:13px;font-weight:800;color:#204d40;list-style:revert;user-select:none}
      .${ID}__custom{margin-top:11px;display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      .${ID}__custom label{font-size:12px;font-weight:700}
      .${ID}__custom input[type=color]{width:43px;height:39px;padding:2px;background:white;border:1px solid #c4d5ca;border-radius:7px}
      .${ID}__custom input[type=text]{flex:1 1 115px;min-width:105px;max-width:240px;height:39px;padding:8px 10px;border:1px solid #c4d5ca;border-radius:7px;background:white;color:#21463c}
      .${ID}__custom button,.${ID}__clear{border:0;border-radius:7px;padding:9px 12px;background:#204d40;color:#fff;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer}
      .${ID}__result{font-size:12px;line-height:1.8;margin-top:9px;background:#e8f2eb;padding:8px 10px;border-radius:8px}
      .${ID}__note{font-size:11px;line-height:1.6;color:#607469;margin-top:7px}
      @media(max-width:800px){.${ID}__grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:360px){.${ID}__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.${ID}__swatch{padding:5px}}
    `;
    document.head.appendChild(s);
  }
  function mount({container, input, label}) {
    if (input.dataset.clpyColorsMounted === '1') return;
    if (container.querySelector('.cloudies-cake-color-v1')) return;
    style();
    const max = /ماكرون|macaron/i.test(normalize(label) + ' ' + productTitle()) ? 2 : 1;
    const picked = [];
    const panel = document.createElement('section');
    panel.className = ID;
    panel.setAttribute('aria-label', 'لوحة اختيار الألوان');
    const heading = document.createElement('div');
    heading.className = ID + '__title';
    heading.textContent = 'اختر ' + (max === 2 ? 'لون أو لونين' : 'اللون') + ' — ' + (label || 'لون المنتج');
    const help = document.createElement('div');
    help.className = ID + '__help';
    help.textContent = 'اختر من الألوان الأساسية، وإذا كنت تريد درجة مختلفة شاهد لوحة الألوان تحتها. اختيارك بيتم تسجله في خانة زد الأصلية.';
    const grid = document.createElement('div');
    grid.className = ID + '__grid';
    const picker = document.createElement('details');
    picker.className = ID + '__picker';
    const pickerTitle = document.createElement('summary');
    pickerTitle.textContent = '  لم تجداللون؟ اختر أي درجة من لوحة الألوان';
    const custom = document.createElement('div');
    custom.className = ID + '__custom';
    const customLabel = document.createElement('label');
    customLabel.textContent = 'اختر الدرجة:';
    const customColor = document.createElement('input');
    customColor.type = 'color';
    customColor.value = '#F1C6CF';
    customColor.setAttribute('aria-label', 'درجة اللون المخصص');
    const customName = document.createElement('input');
    customName.type = 'text';
    customName.placeholder = 'اسم اللون (اختياري)';
    customName.setAttribute('aria-label', 'اسم اللون المخصص');
    const apply = document.createElement('button');
    apply.type = 'button';
    apply.textContent = 'تأكيد اللون';
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.textContent = 'مسح الاختيار';
    clear.className = ID + '__clear';
    clear.style.background = '#667b70';
    const result = document.createElement('div');
    result.className = ID + '__result';
    result.setAttribute('role', 'status');
    result.setAttribute('aria-live', 'polite');
    result.textContent = input.value.trim() ? 'الاختيار الحالي: ' + input.value.trim() : 'لم يتم اختيار لون بعد';
    const note = document.createElement('div');
    note.className = ID + '__note';
    note.textContent = 'قد تختلف درجة اللون الفعلية حسب الخامة والتجهيز. يمكنك تعديل النص مباشرة في خانة اللون الأصلية.';
    custom.append(customLabel, customColor, customName, apply, clear);
    picker.append(pickerTitle, custom);
    panel.append(heading, help, grid, picker, result, note);
    function sync() {
      let value = picked.map(p => p.name + ' (' + p.hex + ')').join(' + ');
      // Respect Zid field length limits; retain both colors if possible.
      const limit = input.maxLength > 0 ? input.maxLength : Infinity;
      if (value.length > limit) value = picked.map(p => p.name).join(' + ');
      if (value.length > limit) value = picked.map(p => p.hex).join(' + ');
      if (value.length > limit) value = value.slice(0, limit);
      setZidInput(input, value);
      result.textContent = value ? 'تم اختيار: ' + value : 'لم يتم اختيار لون بعد';
      grid.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(picked.some(p => p.hex === button.dataset.hex)));
      });
    }
    function toggle(name, hex) {
      if (!hexOK(hex)) return;
      hex = hex.toUpperCase();
      const old = picked.findIndex(p => p.hex === hex);
      if (old >= 0) picked.splice(old, 1);
      else {
        // Replacing the oldest shade is friendlier than silently exceeding
        // the number of colors allowed in this UI.
        while (picked.length >= max) picked.shift();
        picked.push({name,hex});
      }
      sync();
    }
    for (const [name,hex] of COLORS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = ID + '__swatch';
      b.dataset.hex = hex;
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', name + ' ' + hex);
      const dot = document.createElement('span');
      dot.className = ID + '__dot';
      dot.style.backgroundColor = hex;
      const caption = document.createElement('span');
      caption.className = ID + '__label';
      caption.textContent = name;
      b.append(dot,caption);
      b.addEventListener('click',() => toggle(name,hex));
      grid.appendChild(b);
    }
    // Native browser color picker: selecting a shade immediately updates
    // the real Zid text field. The optional name is applied on confirmation.
    customColor.addEventListener('change', () => {
      const hex = customColor.value.toUpperCase();
      const preferredName = customName.value.trim() || 'لون مخصص';
      const existing = picked.findIndex(p => p.name === preferredName || p.hex === hex);
      if (existing >= 0) picked.splice(existing, 1);
      while (picked.length >= max) picked.shift();
      picked.push({name:preferredName, hex});
      sync();
    });
    apply.addEventListener('click', () => {
      const hex = customColor.value.toUpperCase();
      const preferredName = customName.value.trim() || 'لون مخصص';
      const existing = picked.findIndex(p => p.name === preferredName || p.hex === hex);
      if (existing >= 0) picked.splice(existing, 1);
      while (picked.length >= max) picked.shift();
      picked.push({name:preferredName, hex});
      sync();
    });
    clear.addEventListener('click',()=>{picked.length=0;sync();});
    input.addEventListener('input',()=>{
      if (!picked.length && input.value.trim()) result.textContent = 'الاختيار الحالي: ' + input.value.trim();
    });
    const form = input.closest('form');
    if (form) form.addEventListener('reset',()=>{
      picked.length=0;
      setTimeout(()=>{
        result.textContent = input.value.trim() ? 'الاختيار الحالي: ' + input.value.trim() : 'لم يتم اختيار لون بعد';
        grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
      },0);
    });
    // Place directly before the native custom text field; never hide it.
    container.parentElement?.insertBefore(panel, container);
    input.dataset.clpyColorsMounted = '1';
  }
  // The older global cake-rose picker also detects a field called
  // "لون الورد". Suppress that cake-specific UI on pyramid pages only,
  // so it cannot cover the rose-chocolate pyramid native color field.
  function preventLegacyCakeConflict() {
    if (!knownPyramid()) return;
    const form = document.querySelector('#product-form');
    if (!form) return;
    let legacy = document.querySelector('.cloudies-cake-color-v1');
    if (!legacy) {
      legacy = document.createElement('span');
      legacy.className = 'cloudies-cake-color-v1';
      form.appendChild(legacy); // hidden sentinel prevents a second palette
    }
    legacy.style.setProperty('display','none','important');
    form.querySelectorAll('.cloudies-cake-color-v1-native').forEach(x=>{
      x.classList.remove('cloudies-cake-color-v1-native');
    });
  }
  let allowed;
  let running = false;
  async function scan() {
    if (running) return;
    preventLegacyCakeConflict();
    const fields = getFields().filter(x=>x.input.dataset.clpyColorsMounted !== '1');
    if (!fields.length) return;
    running = true;
    try {
      if (allowed == null) allowed = await categoryMembership();
      if (!allowed) return;
      for (const field of fields) if (field.input.isConnected) mount(field);
    } finally { running = false; }
  }
  function start() {
    void scan();
    let retries = 0;
    const poll = setInterval(()=>{
      void scan();
      if (++retries >= 24) clearInterval(poll);
    },1000);
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
/* CLOUDIES V5 — Hide duplicated Zid color box, keep order data intact.
   Paste ONCE at the very end of the current V4 JavaScript.
   Does not affect prices, product variants, cart, or other custom fields. */
(() => {
  'use strict';
  if (window.__CLOUDIES_V5_HIDE_DUPLICATE_COLOR__) return;
  window.__CLOUDIES_V5_HIDE_DUPLICATE_COLOR__ = true;

  const PANEL = '.clpy-colors-v3';
  const HIDDEN = 'clpy-v5-native-color-hidden';
  const STYLE_ID = 'clpy-v5-native-color-hide-style';

  function ensureCSS() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      /* Visually hidden, but still focusable and submitted to Zid.
         Never use display:none on a required native form field. */
      html body .${HIDDEN} {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        min-width: 0 !important;
        min-height: 0 !important;
        max-width: 1px !important;
        max-height: 1px !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        white-space: nowrap !important;
        clip-path: inset(50%) !important;
      }
      .clpy-colors-v3 .clpy-v5-color-error {
        background:#fff0ed !important;
        color:#9c3029 !important;
        border:1px solid #ecc2b9 !important;
      }
    `;
    document.head.appendChild(style);
  }

  function hideDuplicate() {
    document.querySelectorAll(PANEL).forEach(panel => {
      if (panel.dataset.clpyV5Done === '1') return;
      if (!panel.querySelector('.clpy-colors-v3__swatch')) return;

      // In V4, the palette is inserted directly before its native field.
      let wrapper = panel.nextElementSibling;
      let input = wrapper?.querySelector(
        'input[data-clpy-colors-mounted="1"],textarea[data-clpy-colors-mounted="1"]'
      );
      if (!wrapper || !input || input.closest(PANEL)) return;

      // Do not hide groups containing unrelated customization fields.
      const controls = [...wrapper.querySelectorAll('input,textarea,select')]
        .filter(el => !['hidden','button','submit'].includes(el.type));
      if (controls.length !== 1 || controls[0] !== input) return;

      const label = wrapper.querySelector('label,legend,.custom-field__label,.custom-field__title')?.textContent ||
        input.getAttribute('aria-label') || '';
      if (!/(?:لون|الألوان|الوان|color|colour)/i.test(label)) return;
      if (/(?:طباع|الاسم|الأسماء|اسماء|التاريخ|quantity|price|سعر)/i.test(label)) return;

      ensureCSS();
      wrapper.classList.add(HIDDEN);
      input.tabIndex = -1; // Native input stays enabled, named and required.

      // Native HTML form validation still applies. Put any validation
      // feedback beside the visible palette, not beside the hidden field.
      input.addEventListener('invalid', event => {
        event.preventDefault();
        const output = panel.querySelector('.clpy-colors-v3__result');
        if (output) {
          output.textContent = 'اختاري لونًا من الباليت قبل إضافة المنتج للسلة.';
          output.classList.add('clpy-v5-color-error');
        }
        panel.scrollIntoView({behavior:'smooth',block:'center'});
        panel.querySelector('.clpy-colors-v3__swatch')?.focus({preventScroll:true});
      });
      input.addEventListener('input', () => {
        if (input.value.trim()) {
          panel.querySelector('.clpy-colors-v3__result')?.classList.remove('clpy-v5-color-error');
        }
      });

      const help = panel.querySelector('.clpy-colors-v3__help');
      if (help) help.textContent = 'اختاري اللون من الباليت، أو حددي درجة مختلفة من لوحة الألوان. اختيارك يتسجل تلقائيًا في تفاصيل الطلب.';
      const note = panel.querySelector('.clpy-colors-v3__note');
      if (note) note.textContent = 'يمكنك تغيير اختيارك من نفس الباليت. اللون النهائي يخضع لإمكانية التجهيز.';
      panel.dataset.clpyV5Done = '1';
    });
  }

  function start() {
    hideDuplicate();
    // Zid may render native fields after the product page initially loads.
    let attempts = 0;
    const timer = setInterval(() => {
      hideDuplicate();
      if (++attempts >= 55) clearInterval(timer);
    }, 500);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else start();
})();



/* CLOUDIES PYRAMIDS V15 — SAFE NATIVE RECOVERY
   Restores native Zid product variant, customization, price, and add-to-cart logic.
   IMPORTANT: This intentionally does NOT create a fake multi-cart checkout.
   Scoped only to the luxury pyramids product page. No cart/API writes.
*/
(() => {
  'use strict';
  if (window.__CLOUDIES_PYRAMIDS_V15_RECOVERY__) return;
  const normalize = v => String(v || '').normalize('NFKC')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآ]/g,'ا')
    .replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\u0621-\u064a\w]+/g,'');
  const isTarget = () => {
    if (!location.pathname.startsWith('/products/')) return false;
    const slug = (() => {try{return decodeURIComponent(location.pathname)}catch{return location.pathname}})();
    const title = document.querySelector('h1')?.textContent || '';
    return normalize(slug).includes('اهرامكلاوديزالفاخره') || normalize(title).includes('اهرامكلاوديزالفاخره');
  };
  let attempts = 0;
  const activate = () => {
    if (!isTarget()) return false;
    const form = document.querySelector('#product-form');
    if (!form) return false;
    window.__CLOUDIES_PYRAMIDS_V15_RECOVERY__ = true;
    document.body.classList.add('clpy-v15-recovery');
    // Restore elements the previous experimental module may have marked.
    document.querySelectorAll('.clpy14-native-hide,.clpy14-price-hide').forEach(el => {
      el.classList.remove('clpy14-native-hide','clpy14-price-hide');
    });
    // This version replaces V14; remove any stale markup from dynamically navigated pages.
    document.getElementById('cloudies-pyramids-v14')?.remove();
    document.getElementById('clpy14-css')?.remove();
    document.body.classList.remove('clpy14-active');
    const style = document.createElement('style');style.id='clpy15-native-style';
    style.textContent = `
      body.clpy-v15-recovery #product-form .custom-field,
      body.clpy-v15-recovery #product-form .product-custom-field {display:block;opacity:1;visibility:visible}
      body.clpy-v15-recovery #product-form input:not([type="hidden"]),
      body.clpy-v15-recovery #product-form select,
      body.clpy-v15-recovery #product-form textarea {
        max-width:100%;border-radius:9px;min-height:43px
      }
      body.clpy-v15-recovery #product-variants-options,
      body.clpy-v15-recovery .product-variants-options,
      body.clpy-v15-recovery [data-product-variants] {display:block!important;visibility:visible!important;opacity:1!important}
      body.clpy-v15-recovery #product-form button[type="submit"] {visibility:visible!important;opacity:1!important}
      /* Keep checkout limited to the original form. Hide just the duplicate sticky price bar on this product. */
      body.clpy-v15-recovery #addtocart-bar,
      body.clpy-v15-recovery .sticky-add-to-cart,
      body.clpy-v15-recovery .add-to-cart-bar,
      body.clpy-v15-recovery .add-to-cart-sticky,
      body.clpy-v15-recovery .sticky-product-bar,
      body.clpy-v15-recovery .product-sticky-bar {display:none!important}
    `;
    document.head.appendChild(style);
    console.info('[CLOUDIES V15] Native Zid form restored on luxury pyramids. Cart operation is handled by Zid original theme.');
    return true;
  };
  const tryBoot=()=>{if(activate())return; if(++attempts<25)setTimeout(tryBoot,400);};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tryBoot,{once:true});
  else tryBoot();
})();


/* CLOUDIES V19 | Multiple pyramids, synchronized mobile selection summary (native Zid cart unchanged).
   Only for /products/أهرام-كلاوديز-الفاخرة. Other store modules untouched.
   No direct POST /api/v1/cart/items, no fabricated custom field IDs.
   A batch stops on missing variants, unverified cart state, or server failure.
 */
(() => {
  'use strict';
  const VERSION='V22';
  const FLAG='__CLOUDIES_PYRAMIDS_V22__';
  if (window[FLAG]) return;
  const normalize=s=>String(s||'').normalize('NFKC')
    .replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا')
    .replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]/gu,'');
  const onPage=()=>{
    let path=location.pathname;try{path=decodeURIComponent(path)}catch(_){}
    return /^\/products\//.test(location.pathname) &&
      (normalize(path).includes('اهرامكلاوديزالفاخره') ||
       normalize(document.querySelector('h1')?.textContent).includes('اهرامكلاوديزالفاخره'));
  };
  if (!onPage()) return;
  const catalog=[
    {key:'dates',name:'هرم تمرية فاخر',sku:'Z.301940.563194028422',colors:0,print:false,desc:'عجوة تمر وتغطيات متنوعة'},
    {key:'stuffed',name:'هرم التمر المحشي',sku:'Z.301940.563194025899',colors:0,print:false,desc:'تمر محشي بتقديم أنيق'},
    {key:'madeleine',name:'هرم كيك المادلين',sku:'Z.301940.563194023504',colors:2,print:false,desc:'كيك مادلين بتنسيق راقٍ'},
    {key:'flowers',name:'هرم شوكلت الورد',sku:'Z.301940.563194026825',colors:2,print:false,desc:'شوكولاتة بتصميم وردي فاخر'},
    {key:'printed',name:'هرم ماكرون طباعة',sku:'Z.301940.563194022510',colors:2,print:true,desc:'ماكرون مخصص بالأسماء والعبارات'},
    {key:'pomegranate',name:'هرم شوكلت الرمان',sku:'Z.301940.563194024699',colors:0,print:false,desc:'تصميم مستوحى من حبات الرمان'},
    {key:'sticks',name:'هرم أعواد شوكلت',sku:'Z.301940.563194027579',colors:0,print:false,desc:'أعواد شوكولاتة بتنسيق متدرج'},
    {key:'french',name:'هرم ماكرون فرنسي',sku:'Z.301940.56319398999999991235',colors:2,print:false,desc:'ماكرون فرنسي بدرجات أنيقة'}
  ];
  const palette=[
    ['أبيض عاجي','#FFF8E8'],['شامبانيا','#E7CCAC'],['وردي','#F1C6CF'],
    ['عنابي','#7A273C'],['ليلكي','#D7C0E8'],['أخضر سيج','#AEC4AB'],['أزرق سماوي','#B7D9E9']
  ];
  const priceText=p=>Number(p).toLocaleString('ar-SA',{maximumFractionDigits:2})+' ر.س';
  const element=(tag,cls,content)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x;};
  const delay=ms=>new Promise(r=>setTimeout(r,ms));
  const uuid=x=>/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(String(x||''));
  const states=new Map(catalog.map(c=>[c.key,{...c,qty:0,variant:null,price:null,native:null,colorsPicked:[],note:'',text:'',confirmed:false}]));
  let form,variantGroup,optionRoot,originalOptions=[],grid,header,summary,summaryBtn,notice,cartLink,busy=false,ready=false,buttonNative,sourceProduct,mobileTray=null,mobileTrayTotal=null,mobileTrayLabel=null,mobileTrayButton=null;
  const findControl=(terms)=>{
    const groups=[...form.querySelectorAll('.custom-field,.product-custom-field,[data-custom-field],[data-input-field],.form-group')];
    for(const group of groups){
      if(group.closest('#clpy18-root'))continue;
      const text=normalize(group.querySelector('label,.custom-field__label,.custom-field__title')?.textContent||group.textContent.slice(0,130));
      if(terms.some(t=>text.includes(normalize(t)))){
        const field=group.querySelector('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea,select');
        if(field)return field;
      }
    }
    return null;
  };
  const nativeNote=()=>findControl(['ملاحظات تجهيز الهرم','ملاحظات الهرم']);
  const nativePrint=()=>findControl(['الأسماء أو العبارة المطلوبة للطباعة','الاسم للطباعة']);
  const variantInput=()=>form.querySelector('#product-id,input[name="product_id"]');
  const qtyInput=()=>form.querySelector('#product-quantity,input[name="quantity"]');
  const setNative=(node,value)=>{
    if(!node)return;
    const proto=Object.getPrototypeOf(node);
    const set=Object.getOwnPropertyDescriptor(proto,'value')?.set;
    if(set)set.call(node,String(value));else node.value=String(value);
    node.dispatchEvent(new Event('input',{bubbles:true}));
    node.dispatchEvent(new Event('change',{bubbles:true}));
  };
  const skuKey=(item)=>normalize([item.dataset?.name,item.dataset?.value,item.title,item.textContent,item.querySelector('img')?.alt].filter(Boolean).join(' '));
  function match(item){
    const s=skuKey(item);
    const clues=[['stuffed',/تمر.*محشي/],['dates',/تمريه|تمرية/],['printed',/ماكرون.*طباع/],['french',/ماكرون.*فرنسي/],['madeleine',/مادلين/],['pomegranate',/رمان/],['flowers',/ورد/],['sticks',/اعواد.*شوكلت|شوكلت.*اعواد/]];
    for(const [key,re] of clues)if(re.test(s))return key;
    return '';
  }
  function productRoot(j){
    const p=j?.data?.product||j?.data?.data?.product||j?.data?.data||j?.data||j?.product||j;
    return Array.isArray(p?.variants)?p:null;
  }
  function unitPrice(v){
    for(const f of ['sale_price','discounted_price','final_price','price']){
      let value=v?.[f];if(value&&typeof value==='object')value=value.amount??value.value??value.price;
      if(value==null||value==='')continue;
      const n=Number(typeof value==='string'?value.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[٬,]/g,'').replace('٫','.').replace(/[^\d.\-]/g,''):value);
      if(Number.isFinite(n)&&n>0)return n;
    }return null;
  }
  function findImages(v){
    const possible=[v?.images?.[0],v?.media?.[0],v?.image];
    for(const p of possible){const url=typeof p==='string'?p:p?.image?.full_size||p?.full_size||p?.url||p?.src;
      if(typeof url==='string'&&/^https:\/\//.test(url))return url;}
    return '';
  }
  function css(){
    if(document.getElementById('clpy18-css'))return;
    const style=element('style');style.id='clpy18-css';style.textContent=`
      #clpy18-root{--cl-green:#173f36;--cl-light:#eff6f1;--cl-border:#dce8df;--cl-muted:#6e8278;direction:rtl;color:var(--cl-green);font-family:inherit;container-type:inline-size}
      #clpy18-root *{box-sizing:border-box}
      #clpy18-root .clpy18-head{background:linear-gradient(115deg,#edf6f0,#fff7ee);border:1px solid #d6e5db;border-radius:18px;padding:19px 20px;margin:0 0 12px}
      #clpy18-root h2{margin:0 0 6px;font-weight:900;font-size:clamp(21px,2vw,27px);line-height:1.5;color:#153d33}
      #clpy18-root .clpy18-sub{margin:0;color:#687e72;font-size:13px;line-height:1.8}
      #clpy18-root .clpy18-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;list-style:none;padding:0!important;margin:0!important}
      #clpy18-root .clpy18-tile{display:block!important;position:relative!important;min-width:0!important;min-height:0!important;width:auto!important;max-width:none!important;border:1px solid var(--cl-border)!important;background:#fff!important;border-radius:15px!important;padding:12px!important;margin:0!important;box-shadow:0 4px 14px #153f3610;white-space:normal!important;font-size:0!important;overflow:visible!important}
      #clpy18-root .clpy18-tile>:not(.clpy18-main):not(.clpy18-line):not(.clpy18-personal){display:none!important}
      #clpy18-root .clpy18-line{font-size:12px!important}
      #clpy18-root .clpy18-tile.is-chosen{border-color:#237458!important;box-shadow:0 0 0 1px #23745830,0 7px 22px #173f3615}
      #clpy18-root .clpy18-main{display:flex;gap:14px;align-items:center;cursor:pointer;min-width:0}
      #clpy18-root .clpy22-photo{display:grid;place-items:center;flex:0 0 142px;width:142px;height:164px;overflow:hidden;border:1px solid #d7e7da;border-radius:13px;background:#eff6ee;padding:5px;cursor:zoom-in;transition:box-shadow .18s ease}
      #clpy18-root .clpy22-photo:hover{box-shadow:0 0 0 2px #d6e9db}
      #clpy18-root .clpy18-image{display:block!important;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;object-position:center;background:transparent;border-radius:9px;padding:0}
      #clpy18-root .clpy22-photo:focus-visible{outline:3px solid #237458;outline-offset:2px}
      #clpy18-root .clpy18-info{min-width:0;flex:1;display:grid;gap:3px;text-align:right}
      #clpy18-root .clpy18-name{font-size:15px;font-weight:800;color:#153f35;line-height:1.55;white-space:normal}
      #clpy18-root .clpy18-unit{font-size:17px;font-weight:900;color:#9d5639;font-variant-numeric:tabular-nums}
      #clpy18-root .clpy18-desc{font-size:11px;line-height:1.55;color:var(--cl-muted)}
      #clpy18-root .clpy18-line{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px;padding-top:10px;border-top:1px solid #e7eee8;flex-wrap:wrap}
      #clpy18-root .clpy18-counter{display:flex;align-items:center;justify-content:space-between;background:#f1f7f3;border:1px solid #d7e6df;border-radius:10px;overflow:hidden;width:113px;height:38px}
      #clpy18-root .clpy18-counter button{border:0;background:transparent;color:#154536;font-size:22px;width:35px;height:38px;cursor:pointer}
      #clpy18-root .clpy18-counter output{font-size:14px;font-weight:850;color:#153f36}
      #clpy18-root .clpy18-personal{border-top:1px solid #d9e8dc;padding:13px 0 4px;margin-top:12px;font-size:12px;background:#fbfdfb;border-radius:11px}
      #clpy18-root .clpy18-personal[hidden]{display:none!important}
      #clpy18-root .clpy22-personal-title{display:block;color:#173f36;font-size:14px;font-weight:850;margin:0 0 5px}
      #clpy18-root .clpy22-personal-help{font-size:11px;color:#587769;margin:0 0 9px;line-height:1.65}
      #clpy18-root .clpy22-selected-colors{font-size:12px;font-weight:750;color:#245c47;padding:5px 0 0}
      #clpy18-root .clpy22-selected-colors:empty{display:none}
      #clpy18-root .clpy22-required{color:#b63b50;font-weight:850}
      #clpy18-root .clpy22-choose-hint{font-size:11px;color:#708879}
      #clpy22-photo-lightbox{position:fixed;inset:0;z-index:2147483000;display:flex;justify-content:center;align-items:center;padding:55px 16px 20px;background:rgba(11,24,19,.85);direction:rtl}
      #clpy22-photo-lightbox[hidden]{display:none!important}
      #clpy22-photo-lightbox img{display:block;max-width:min(94vw,620px);max-height:82vh;width:auto;height:auto;object-fit:contain;border-radius:16px;background:#eff6ee;box-shadow:0 18px 42px rgba(0,0,0,.25)}
      #clpy22-photo-lightbox button{position:absolute;top:15px;right:20px;background:#fff;border:0;border-radius:50%;width:38px;height:38px;cursor:pointer;font-size:25px;color:#173f36}
      #clpy18-root .clpy18-swatches{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
      #clpy18-root .clpy18-swatch{background:#fff;border:1px solid #dae5dd;border-radius:8px;padding:5px 7px;color:#315b4b;font-size:11px;cursor:pointer}
      #clpy18-root .clpy18-swatch[aria-pressed=true]{border-color:#1d704e;background:#eaf5ed;box-shadow:0 0 0 1px #1d704e}
      #clpy18-root .clpy18-dot{display:inline-block;vertical-align:middle;width:13px;height:13px;border:1px solid #c6ccc5;background:var(--shade);border-radius:50%;margin-left:5px}
      #clpy18-root .clpy18-field{display:block;font-size:12px;color:#315b4b;font-weight:750;margin-top:10px}
      #clpy18-root .clpy18-field input,#clpy18-root .clpy18-field textarea{width:100%;max-width:100%;margin-top:6px;padding:9px 10px;border:1px solid #dae5dc;border-radius:8px;font:inherit;font-size:12px;min-height:39px}
      #clpy18-root .clpy18-custom{display:flex;align-items:center;gap:8px;margin-top:8px}
      #clpy18-root .clpy18-custom input{width:40px;height:35px;border:none;padding:0}
      #clpy18-root .clpy18-custom button{padding:7px 10px;background:#eef5ef;color:#2f6049;border:1px solid #d5e6d8;border-radius:7px;cursor:pointer;font-size:11px}
      #clpy18-root .clpy18-summary{margin:14px 0 6px;background:var(--cl-green);color:#fff;padding:13px 14px;border-radius:13px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      #clpy18-root .clpy18-summary strong{font-size:17px;white-space:nowrap}
      #clpy18-root .clpy18-buy{font:inherit;font-size:13px;background:white;color:#153e34;border:0;border-radius:8px;padding:11px 16px;font-weight:850;cursor:pointer}
      #clpy18-root .clpy18-buy:disabled{opacity:.45;cursor:not-allowed}
      #clpy18-root .clpy18-note{font-size:12px;line-height:1.85;color:#687c74;margin:6px 0 10px}
      #clpy18-root .clpy18-alert{padding:10px 12px;border:1px solid #dde8dd;border-radius:9px;margin:9px 0;font-size:12px;line-height:1.9;background:#f4f8f4;color:#355c4b}
      #clpy18-root .clpy18-alert[data-kind=error]{background:#fff2ed;color:#a44831;border-color:#efd1c6}
      #clpy18-root .clpy18-alert[data-kind=warn]{background:#fffaf0;color:#805d29;border-color:#efddb4}
      #clpy18-root .clpy18-alert[data-kind=ok]{background:#eaf5ed;color:#21633e;border-color:#d0e9d5}
      #clpy18-root .clpy18-alert[hidden]{display:none}
      #clpy18-root .clpy18-cart-link{display:inline-block;margin-top:7px;color:#2a6755;text-decoration:underline;font-size:13px}
      body.clpy18-priced #product-price,body.clpy18-priced .product-price,body.clpy18-priced .product-prices,body.clpy18-priced .product__price,body.clpy18-priced .product-details__price,body.clpy18-priced .product-info__price,body.clpy18-priced [data-product-price]{display:none!important}
      /* Original Zid sticky CTA shows the last native variant, not the multi-pyramid total. */
      body.clpy18-active #sticky-cta,body.clpy18-active [data-sticky-cta],body.clpy18-active .sticky-product-bar,body.clpy18-active .product-sticky-bar,body.clpy18-active .add-to-cart-sticky,
      body.clpy18-active #addtocart-bar,body.clpy18-active .sticky-add-to-cart,body.clpy18-active .add-to-cart-bar{display:none!important}
      #clpy19-mobile-tray{display:none}
      @media(max-width:760px){
        body.clpy18-active{padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))!important}
        #clpy19-mobile-tray{display:flex!important;position:fixed;bottom:0;right:0;left:0;z-index:1090;direction:rtl;align-items:center;justify-content:space-between;gap:10px;padding:10px max(12px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));border-top:1px solid #cfe0d5;background:#fff;box-shadow:0 -6px 20px rgba(15,45,34,.12);font:inherit}
        #clpy19-mobile-tray .clpy19-sum{min-width:0;display:flex;flex-direction:column;gap:3px}
        #clpy19-mobile-tray .clpy19-title{font-size:11px;color:#61786c;font-weight:650}
        #clpy19-mobile-tray .clpy19-total{font-weight:900;font-size:17px;line-height:1.25;color:#164838;font-variant-numeric:tabular-nums;white-space:nowrap}
        #clpy19-mobile-tray button{background:#17483b;border:0;border-radius:9px;color:#fff;min-height:44px;padding:9px 14px;max-width:55vw;min-width:120px;font:inherit;font-size:13px;font-weight:800;line-height:1.4;cursor:pointer}
        #clpy19-mobile-tray button:disabled{opacity:.42;cursor:not-allowed}
      }
      @container (max-width:750px){#clpy18-root .clpy18-tiles{grid-template-columns:1fr}}
      @media(max-width:560px){#clpy18-root .clpy18-head{padding:14px}#clpy18-root .clpy18-tile{padding:12px!important}#clpy18-root .clpy22-photo{width:135px;height:151px;flex-basis:135px}#clpy18-root .clpy18-main{gap:10px}#clpy18-root .clpy18-summary strong{font-size:14px}}
      @media(max-width:355px){#clpy18-root .clpy22-photo{width:108px;height:128px;flex-basis:108px}#clpy18-root .clpy18-name{font-size:13px}}
    `;
    document.head.append(style);
  }
  function status(message='',kind='warn'){
    if(!notice)return;notice.textContent=message;notice.dataset.kind=kind;notice.hidden=!message;
  }
  function initMobileTray(){
    if(mobileTray||!document.body.classList.contains('clpy18-active'))return;
    mobileTray=element('aside');mobileTray.id='clpy19-mobile-tray';mobileTray.dir='rtl';
    mobileTray.setAttribute('aria-label','ملخص الأهرامات المختارة');
    const box=element('div','clpy19-sum');
    mobileTrayLabel=element('span','clpy19-title','حدد نوع الهرم والكمية');
    mobileTrayTotal=element('strong','clpy19-total','لا توجد أهرامات مختارة');
    box.append(mobileTrayLabel,mobileTrayTotal);
    mobileTrayButton=element('button','','أضف الأهرامات للسلة');mobileTrayButton.type='button';mobileTrayButton.disabled=true;
    mobileTrayButton.addEventListener('click',()=>{
      if(busy||!ready||summaryBtn.disabled)return;
      summaryBtn.click();
      // Purchase/validation messages are shown in the real summary section.
    });
    mobileTray.append(box,mobileTrayButton);document.body.append(mobileTray);
  }
  function updateMobileTray(count,ok,total){
    if(!mobileTray)return;
    mobileTrayLabel.textContent=count?`إجمالي ${count} هرم (قبل التوصيل)`:'اختَر الهرم والكمية';
    mobileTrayTotal.textContent=count?(ok?priceText(total):'جارٍ تأكيد السعر'):'لا توجد أهرامات مختارة';
    mobileTrayButton.textContent=busy?'جارٍ الإضافة...':`أضف ${count||''} للسلة`;
    mobileTrayButton.disabled=busy||!ready||!count||!ok;
  }
  function totals(){
    const active=[...states.values()].filter(s=>s.qty>0);
    const count=active.reduce((v,s)=>v+s.qty,0);
    const ok=active.every(s=>s.confirmed&&Number.isFinite(s.price));
    const sum=active.reduce((v,s)=>v+s.qty*(s.price||0),0);
    summary.textContent=count ? `${count} هرم — ${ok?priceText(sum):'جاري تأكيد الأسعار'}`:'اختر الأهرامات وحدد الكمية';
    summaryBtn.disabled=busy||!ready||!count||!ok;
    summaryBtn.textContent=busy?'جاري الإضافة والتحقق...':`أضف ${count||''} للسلة`;
    updateMobileTray(count,ok,sum);
  }
  let photoModal=null,photoModalImg=null,photoClose=null;
  function showPhoto(src, alt){
    if(!src)return;
    if(!photoModal){
      photoModal=element('div');photoModal.id='clpy22-photo-lightbox';photoModal.hidden=true;
      photoModal.setAttribute('role','dialog');photoModal.setAttribute('aria-modal','true');photoModal.setAttribute('aria-label','تكبير صورة الهرم');
      photoClose=element('button','','×');photoClose.type='button';photoClose.setAttribute('aria-label','إغلاق الصورة المكبرة');
      photoModalImg=element('img');photoModalImg.alt='';
      photoModal.append(photoClose,photoModalImg);document.body.append(photoModal);
      const hide=()=>{photoModal.hidden=true;photoModalImg.removeAttribute('src');};
      photoClose.onclick=hide;
      photoModal.addEventListener('click',e=>{if(e.target===photoModal)hide();});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!photoModal.hidden)hide();});
    }
    photoModalImg.src=src;photoModalImg.alt=alt||'صورة الهرم';
    photoModal.hidden=false;photoClose.focus({preventScroll:true});
  }
  function renderCard(item,s){
    item.classList.add('clpy18-tile');item.dataset.clpy18=s.key;
    const info=element('div','clpy18-info');
    const originalImg=item.querySelector('img');
    const realPhotos=window.__CLOUDIES_PYR_CATALOG_V31__||[];
    const photoCodes={dates:'CL-PYR-DATES',madeleine:'CL-PYR-MADELEINE',flowers:'CL-PYR-FLOWERS',printed:'CL-PYR-PRINTED',pomegranate:'CL-PYR-POMEGRANATE',sticks:'CL-PYR-STICKS',french:'CL-PYR-FRENCH'};
    const portrait=realPhotos.find(p=>p.code===photoCodes[s.key])?.image||'';
    // Never label a "حلى مشكل" image as "التمر المحشي"; they are different types.
    let img=originalImg || (portrait?element('img'):null);
    if(img){
      img.classList.add('clpy18-image');img.alt=s.name;img.loading='lazy';img.decoding='async';
      if(portrait){img.removeAttribute('srcset');img.removeAttribute('data-srcset');img.removeAttribute('data-src');img.src=portrait;}
    }
    const main=element('div','clpy18-main');
    const name=element('strong','clpy18-name',s.name);
    const unit=element('strong','clpy18-unit','جاري تأكيد السعر');
    s.unit=unit;
    info.append(name,unit,element('small','clpy18-desc',s.desc));
    if(img){
      const photo=element('button','clpy22-photo');photo.type='button';photo.setAttribute('aria-label','تكبير صورة '+s.name);
      photo.append(img);main.append(photo);
      photo.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();showPhoto(img.currentSrc||img.src,s.name)});
    }
    main.append(info);
    main.addEventListener('click',()=>{if(!busy&&s.qty===0)change(1)});
    // Keep underlying native option element (with its selection handlers) intact.
    item.append(main);
    const line=element('div','clpy18-line');
    const counter=element('div','clpy18-counter');
    const plus=element('button','', '+');plus.type='button';plus.setAttribute('aria-label','زيادة '+s.name);
    const out=element('output','', '0');
    const minus=element('button','','−');minus.type='button';minus.setAttribute('aria-label','تقليل '+s.name);
    function change(n){
      if(busy||!s.confirmed)return;
      const cap=Math.min(300,Number(s.variant?.purchase_restrictions?.max_quantity_per_cart||300));
      s.qty=Math.max(0,Math.min(cap,n));out.value=String(s.qty);out.textContent=String(s.qty);
      item.classList.toggle('is-chosen',s.qty>0);if(s.panel)s.panel.hidden=false;totals();
    }
    for(const btn of [plus,minus])btn.addEventListener('click',e=>e.stopPropagation());
    plus.onclick=e=>{e.stopPropagation();change(s.qty+1)};
    minus.onclick=e=>{e.stopPropagation();change(s.qty-1)};
    counter.append(plus,out,minus);line.append(element('span','clpy18-desc','حدد عدد هذا الهرم'),counter);
    item.append(line);
    const panel=element('div','clpy18-personal');panel.hidden=false;
    panel.append(element('strong','clpy22-personal-title','تخصيص هذا الهرم'));
    panel.append(element('p','clpy22-personal-help','اختر اللون والطباعة المناسبين. تُرسل هذه التفاصيل عبر حقول تخصيص زد الأصلية عند توفرها.'));
    panel.addEventListener('click',e=>e.stopPropagation());
    if(s.colors){
      panel.append(element('span','clpy18-field','اختر لونًا أو لونين *'));
      const chips=element('div','clpy18-swatches');
      const selection=element('div','clpy22-selected-colors');
      function repaint(){
        chips.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(s.colorsPicked.some(v=>v[1]===btn.dataset.hex))));
        selection.textContent=s.colorsPicked.length?'الألوان المختارة: '+s.colorsPicked.map(x=>x[0]).join(' + '):'';
      }
      for(const [label,hex] of palette){
        const chip=element('button','clpy18-swatch');chip.type='button';chip.dataset.hex=hex;chip.style.setProperty('--shade',hex);
        chip.append(element('span','clpy18-dot'),document.createTextNode(label));
        chip.setAttribute('aria-pressed','false');
        chip.onclick=e=>{e.stopPropagation();const i=s.colorsPicked.findIndex(v=>v[1]===hex);
          if(i>=0)s.colorsPicked.splice(i,1);else{if(s.colorsPicked.length>=s.colors)s.colorsPicked.shift();s.colorsPicked.push([label,hex]);}
          repaint();};chips.append(chip);
      }
      panel.append(chips,selection);
      const picker=element('input');picker.type='color';picker.value='#F1C6CF';
      const commit=element('button','','اعتمد درجة أخرى');commit.type='button';
      commit.onclick=e=>{e.stopPropagation();if(s.colorsPicked.length>=s.colors)s.colorsPicked.shift();s.colorsPicked.push(['درجة أخرى',picker.value.toUpperCase()]);repaint();};
      const custom=element('div','clpy18-custom');custom.append(picker,commit);panel.append(custom);
    }
    if(s.print){const w=element('label','clpy18-field','الأسماء أو العبارة المطلوبة للطباعة *');const field=element('input');field.type='text';field.maxLength=120;field.placeholder='اكتب اسمًا أو عبارة للطباعة';field.oninput=()=>s.text=field.value;w.append(field);panel.append(w);}
    const w=element('label','clpy18-field','ملاحظات تجهيز هذا الهرم');
    const field=element('textarea');field.rows=2;field.maxLength=350;field.placeholder='تفاصيل أو تعليمات خاصة بهذا الهرم';field.oninput=()=>s.note=field.value;w.append(field);panel.append(w);
    item.append(panel);
    // Native LI should still activate when its main surface is clicked.
    item.addEventListener('click',()=>{if(!busy)setTimeout(()=>{document.querySelectorAll('.clpy18-tile').forEach(n=>n.classList.toggle('is-selected-native',n===item));},140)});
    s.panel=panel;s.item=item;
  }
  function setCardPrices(){
    const publicPrices={dates:350,stuffed:400,madeleine:450,flowers:500,printed:500,pomegranate:600,sticks:600,french:600};
    for(const s of states.values()){
      if(!s.item)continue;
      s.unit.textContent=s.confirmed?priceText(s.price):`السعر المسجل: ${priceText(publicPrices[s.key]||0)} — بانتظار تأكيد زد`;
      s.item.style.opacity=s.confirmed?'1':'.55';
    }
    totals();
  }
  function currentSelection(){return String(variantInput()?.value||'').trim();}
  async function selectNative(s){
    if(currentSelection()!==s.variant.id){
      // Let Zid's own option selection handler update the variant ID.
      const target=s.item.querySelector('.clpy18-main')||s.item;
      target.click();
    }
    for(let i=0;i<28;i++){
      if(currentSelection()===s.variant.id)return;
      await delay(100);
    }
    throw Error(`تعذر تحديد متغير «${s.name}» داخل فورم زد الأصلي. لم نرسل الطلب.`);
  }
  function validateMainFields(){
    for(const field of [...form.querySelectorAll('input[required],textarea[required],select[required]')]){
      if(field.closest('#clpy18-root')||field.type==='hidden'||field.disabled||!field.getClientRects().length)continue;
      if(field.type==='checkbox'&&!field.checked)throw Error('يجب الموافقة على فترة توصيل الطلب قبل الإضافة.');
      if(field.type==='radio'){if(!form.querySelector(`input[name="${CSS.escape(field.name)}"]:checked`))throw Error('اختر الحقل الإلزامي في تفاصيل الطلب.');continue;}
      if(!field.checkValidity())throw Error('أكمل بيانات الطلب المطلوبة: '+String(field.closest('label')?.textContent||field.placeholder||field.name||'حقل إلزامي').trim().slice(0,80));
    }
  }
  function transferDetails(s){
    if(s.colors&&!s.colorsPicked.length){s.panel.hidden=false;s.item.scrollIntoView({block:'center',behavior:'smooth'});throw Error(`اختر لونًا واحدًا على الأقل لـ${s.name} قبل الشراء.`);}
    if(s.print&&!s.text.trim()){s.panel.hidden=false;s.item.scrollIntoView({block:'center',behavior:'smooth'});throw Error(`اكتب الاسم أو العبارة للطباعة على ${s.name}.`);}
    const n=nativeNote();const p=nativePrint();
    if((s.colors||s.note.trim())&&!n)throw Error('حقل ملاحظات تجهيز الهرم غير مسجل في زد، فلا يمكن حفظ اللون أو الملاحظات.');
    if(s.print&&!p)throw Error('حقل الطباعة غير مسجل في زد.');
    const content=[`نوع الهرم: ${s.name}`];
    if(s.colorsPicked.length)content.push('الألوان: '+s.colorsPicked.map(([a,b])=>`${a} ${b}`).join(' + '));
    if(s.note.trim())content.push(s.note.trim());
    if(n)setNative(n,content.join(' | '));
    if(p)setNative(p,s.print?s.text.trim():'');
  }
  function cartSdk(){
    if(typeof window.zid?.cart?.get==='function')return ()=>window.zid.cart.get();
    if(typeof window.zid?.store?.cart?.fetch==='function')return ()=>window.zid.store.cart.fetch();
    return null;
  }
  function cartProducts(raw){
    for(const path of [raw?.products,raw?.data?.products,raw?.cart?.products,raw?.data?.cart?.products,raw?.data?.data?.cart?.products,raw?.items,raw?.data?.items]){
      if(Array.isArray(path))return path;
    }return null;
  }
  function cartQty(raw,s){
    const items=cartProducts(raw);if(!items)return null;
    if(items.length===0)return 0;
    let qty=0,recognized=false;
    for(const item of items){
      const sku=String(item.sku??item.product?.sku??item.variant?.sku??item.selected_product?.sku??'').toLowerCase().trim();
      const ids=[item.variant_id,item.product_id,item.variant?.id,item.selected_product?.id,item.product?.selected_product?.id].filter(Boolean).map(x=>String(x).toLowerCase());
      if(sku){recognized=true;if(sku===s.sku.toLowerCase())qty+=Number(item.quantity||0);}
      else if(ids.length){recognized=true;if(ids.includes(String(s.variant.id).toLowerCase()))qty+=Number(item.quantity||0);}
    }
    return recognized?qty:null;
  }
  function findNativeBuy(){
    const selectors=['#product-form button[data-add-to-cart-form="product-form"]','#product-form button[onclick*="AddToCart"]','#product-form button[type="submit"]','button[form="product-form"]','#product-form .add-to-cart-button','#product-form .add-to-cart','#product-form [data-add-to-cart]','[data-add-to-cart-form="product-form"]'];
    for(const sel of selectors){
      const b=document.querySelector(sel);
      if(b&&!b.closest('#clpy18-root')&&!b.disabled&&b.isConnected)return b;
    }
    const named=[...form.querySelectorAll('button,input[type=button],input[type=submit]')]
      .find(b=>/أضف (إلى )?السلة|اضف (الى )?السله/.test(String(b.textContent||b.value||''))&&!b.closest('#clpy18-root'));
    return named&&!named.disabled?named:null;
  }
  async function singleAdd(s,fetchCart){
    if(!s.confirmed||!uuid(s.variant?.id))throw Error('متغير الهرم غير مؤكد في زد.');
    await selectNative(s);
    transferDetails(s);
    setNative(qtyInput(),s.qty);
    const before=await fetchCart();const old=cartQty(before,s);
    if(old==null)throw Error('تعذر التأكد من كمية الهرم في السلة. لم نرسل الطلب.');
    const btn=findNativeBuy();
    if(btn){btn.click();}
    else if(typeof window.productAddToCart==='function'){window.productAddToCart();}
    else if(typeof window.zid?.store?.cart?.addProduct==='function'){
      // This officially documented legacy method reads all original Zid fields.
      await window.zid.store.cart.addProduct({formId:'product-form'});
    }else throw Error('زر زد الأصلي أو مكتبة الشراء الأصلية غير متاحة. لم نرسل الطلب.');
    for(let i=0;i<15;i++){
      await delay(400);
      let after;
      try{after=await fetchCart()}catch(_){continue}
      const now=cartQty(after,s);
      if(now!=null&&now>=old+s.qty)return;
    }
    throw Error(`تمت محاولة إضافة «${s.name}» لكن لم نستطع تأكيدها في السلة. توقف التجميع، راجع السلة قبل المحاولة مرة أخرى.`);
  }
  async function purchase(){
    if(busy)return;
    const selected=[...states.values()].filter(s=>s.qty>0);
    if(!selected.length){status('اختر كمية لهرم واحد على الأقل.','warn');return}
    if(selected.some(s=>!s.confirmed)){status('هناك هرم غير مؤكد السعر أو المتغير داخل زد.','error');return}
    try{validateMainFields();for(const s of selected){if(s.colors&&!s.colorsPicked.length){s.panel.hidden=false;s.item.scrollIntoView({block:'center',behavior:'smooth'});throw Error(`حدد لونًا واحدًا على الأقل لـ${s.name}`)}if(s.print&&!s.text.trim()){s.panel.hidden=false;s.item.scrollIntoView({block:'center',behavior:'smooth'});throw Error(`أدخل عبارة الطباعة لـ${s.name}`)}}}
    catch(err){status(err.message,'error');return}
    const fetchCart=cartSdk();
    if(!fetchCart){status('لا يمكن قراءة سلة زد للتحقق. لم نبدأ الإضافة الجماعية. استخدم زر زد الأصلي لإضافة كل هرم مؤقتًا.','error');return}
    busy=true;totals();let completed=0;
    const old={id:currentSelection(),qty:qtyInput()?.value,note:nativeNote()?.value,print:nativePrint()?.value};
    try{
      for(const s of selected){
        status(`جاري إضافة ${s.name} × ${s.qty} والتحقق من تسجيله في السلة...`,'warn');
        await singleAdd(s,fetchCart);
        completed++;
      }
      status(`تم التحقق من إضافة ${selected.length} أنواع، بإجمالي ${selected.reduce((x,s)=>x+s.qty,0)} أهرامات. راجع السلة قبل الدفع.`,'ok');
      cartLink.hidden=false;
      for(const s of selected){s.qty=0;s.item.querySelector('output').textContent='0';s.item.classList.remove('is-chosen')}
    }catch(err){
      status(`${err.message} ${completed?`تم التحقق من إضافة ${completed} نوع قبل التوقف.`:''} لا تضغط الإضافة مجددًا قبل مراجعة السلة.`,'error');
      cartLink.hidden=false;
      console.error('[Cloudies V22] Batch stopped:',err);
    }finally{
      // Do not overwrite the customer's original date/phone/consent values.
      try{if(old.id&&variantInput())setNative(variantInput(),old.id);if(old.qty&&qtyInput())setNative(qtyInput(),old.qty);
        if(nativeNote()&&old.note!==undefined)setNative(nativeNote(),old.note);
        if(nativePrint()&&old.print!==undefined)setNative(nativePrint(),old.print);
      }catch(_){}
      busy=false;totals();
    }
  }
  async function load(){
    const slug=decodeURIComponent(location.pathname.split('/').filter(Boolean).pop()||'');
    const response=await fetch('/api/v1/products/'+encodeURIComponent(slug),{credentials:'same-origin',headers:{Accept:'application/json'}});
    if(!response.ok)throw Error('تعذر قراءة متغيرات زد وأسعارها (HTTP '+response.status+').');
    const p=productRoot(await response.json());if(!p)throw Error('رد زد لا يحتوي على متغيرات يمكن مطابقتها.');
    sourceProduct=p;
    const found=new Map(p.variants.filter(v=>v.sku&&uuid(v.id)).map(v=>[String(v.sku),v]));
    for(const s of states.values()){
      const v=found.get(s.sku);if(!v)continue;
      const amount=unitPrice(v);if(amount==null)continue;
      s.variant=v;s.price=amount;s.confirmed=true;
      // Promote a native Zid photo only when unique to this style and truly higher resolution.
      const img=s.item?.querySelector('img');const photo=findImages(v);
      const distinct=photo && p.variants.filter(other=>findImages(other)===photo).length===1;
      if(img&&distinct){
        const probe=new Image();
        probe.onload=()=>{if(probe.naturalWidth>=580){img.removeAttribute('srcset');img.removeAttribute('sizes');img.removeAttribute('data-src');img.src=photo;}};
        probe.src=photo;
      }
    }
    setCardPrices();
    const count=[...states.values()].filter(s=>s.confirmed).length;
    if(count<states.size)status(`تم تأكيد أسعار ${count} من ${states.size} أهرامات. لا يمكن اختيار الأنواع غير المؤكدة حتى تتوفر بياناتها من زد.`,'warn');
    else status('اختر نوعًا أو أكثر، وحدد الكمية لكل هرم، ثم أكمل بيانات المناسبة واضغط إضافة المحدد للسلة.','ok');
    ready=true;document.body.classList.toggle('clpy18-priced',count>0);totals();
  }
  function boot(){
    if(window[FLAG]||!onPage())return false;
    form=document.querySelector('#product-form');if(!form)return false;
    optionRoot=form.querySelector('#product-variants-options,.product-variants-options,[data-product-variants]');
    if(!optionRoot)return false;
    const groups=[...optionRoot.querySelectorAll('.product-options__group')];
    variantGroup=groups.find(x=>/شكل\s*الهرم|هرم/.test(x.querySelector('.product-options__label')?.textContent||''))|| (groups.length===1?groups[0]:null);
    if(!variantGroup)return false;
    originalOptions=[...variantGroup.querySelectorAll('.product-options__item')];
    if(originalOptions.length<8||originalOptions.length>10)return false;
    let labels=originalOptions.map(match);
    if(labels.some(x=>!x)||new Set(labels).size!==8){
      // Preserve V17's documented eight-swatch fallback only when all known
      // swatches align with the native Zid ordering (never override conflicts).
      const oldOrder=['dates','sticks','flowers','stuffed','pomegranate','madeleine','printed','french'];
      const consistent=labels.length===8 && labels.every((k,i)=>!k||k===oldOrder[i]);
      if(consistent)labels=oldOrder;
      else {console.warn('[Cloudies V18] Native option identity ambiguous. Native options untouched.');return true}
    }
    // The native form and its variant handler remain in their ORIGINAL element hierarchy.
    window[FLAG]=true;
    css();
    const root=element('section');root.id='clpy18-root';root.dir='rtl';
    header=element('div','clpy18-head');header.append(element('h2','','اختر أهرام كلاوديز الفاخرة'),element('p','clpy18-sub','اختر نوعًا أو أكثر وحدد الكمية. بالضغط على الصورة تتكبر، وبمجرد تحديد هرم تظهر خيارات ألوانه وطباعته مباشرة.'));
    root.append(header);
    grid=variantGroup.querySelector('.product-options__items')||originalOptions[0].parentElement;
    grid.classList.add('clpy18-tiles');
    for(let i=0;i<originalOptions.length;i++){
      const s=states.get(labels[i]);if(!s)continue;s.native=originalOptions[i];renderCard(originalOptions[i],s);
    }
    const end=element('div','clpy18-summary');
    summary=element('strong','','اختر الأهرامات وحدد الكمية');summaryBtn=element('button','clpy18-buy','أضف المحدد للسلة');summaryBtn.type='button';summaryBtn.disabled=true;
    summaryBtn.onclick=purchase;end.append(summary,summaryBtn);
    notice=element('div','clpy18-alert','جاري تحميل أسعار المتغيرات من زد...');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
    cartLink=element('a','clpy18-cart-link','افتح السلة لمراجعة الطلب');cartLink.href='/cart';cartLink.hidden=true;
    const note=element('p','clpy18-note','الإجمالي قبل رسوم التوصيل. تُحفظ التفاصيل داخل حقول زد الأصلية عند نجاح الإضافة؛ راجع السلة قبل الدفع، خصوصًا عند اختيار أنواع متعددة.');
    root.append(end,notice,cartLink,note);
    // Move the WHOLE native options root before all product customizations; do not
    // detach .product-options__group, so the theme's selection JS keeps working.
    const candidate=[...form.querySelectorAll('.custom-field,.product-custom-field,[data-custom-field],[data-input-field]')]
      .find(x=>!optionRoot.contains(x));
    if(candidate){
      candidate.before(root);
    }else optionRoot.before(root);
    // Move WHOLE native options root inside the new section, before customizations.
    // The original #product-variants-options selector and its LI click handlers stay intact.
    header.after(optionRoot);
    optionRoot.classList.add('clpy18-native-options');
    document.body.classList.add('clpy18-active');
    initMobileTray();totals();
    load().catch(err=>{status(err.message+' نستخدم خيارات زد الأصلية فقط حتى تعود البيانات.','error');ready=false;totals()});
    console.info('[Cloudies V22] Multi-quantity UI mounted. Cart writes use original theme button with sequential verification.');
    return true;
  }
  let attempts=0;
  const start=()=>{if(boot())return;if(++attempts<36)setTimeout(start,350)};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();



/* CLOUDIES V39 | ONE premium circular categories gallery, native links and images */
(()=>{
  'use strict';
  const path=(()=>{try{return decodeURIComponent(location.pathname)}catch(_){return location.pathname}})().replace(/\/+$/,'')||'/';
  if(path!=='/categories'||window.__CLOUDIES_V39_CATEGORIES__)return;
  window.__CLOUDIES_V39_CATEGORIES__=true;
  const ADDITIONS_PHOTO=cloudiesZidAsset("fe6a284654a91f54cba8.svg");
  const DEFINITIONS=[
    {id:'1749089',name:'الإضافات'},
    {id:'621905',name:'بكجات مناسبات'},
    {id:'1370505',name:'باقات المواليد'},
    {id:'1121376',name:'كيك المناسبات'},
    {id:'1104264',name:'صواني البيع'},
    {id:null,name:'جديدنا',match:/جديدنا|جديدنا الآن|المنتجات الجديدة/}
  ];
  const norm=s=>String(s||'').normalize('NFKC').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
  function isCatLink(a){
    try{const u=new URL(a.getAttribute('href')||'',location.origin);return u.origin===location.origin&&/^\/categories\/\d+(?:\/|$)/.test(u.pathname)}catch(_){return false}
  }
  function cardRoot(a){
    let n=a;
    for(let i=0;i<5;i++){
      const p=n.parentElement;
      if(!p||/^(MAIN|BODY|HTML|HEADER|FOOTER|NAV)$/.test(p.tagName))break;
      if(p.matches('.cloudies-v39-categories'))break;
      const count=[...p.querySelectorAll('a[href*="/categories/"]')].filter(isCatLink).length;
      const products=p.querySelector('a[href*="/products/"]');
      const imgs=p.querySelectorAll('img');
      if(count!==1||products||imgs.length>2)break;
      n=p;
    }
    return n;
  }
  function bestSrc(img){
    if(!img)return '';
    let best=img.currentSrc||img.getAttribute('src')||'';
    const set=img.getAttribute('data-srcset')||img.getAttribute('srcset')||'';
    const entries=set.split(',').map(s=>s.trim()).map(s=>s.match(/^(\S+)\s+(\d+)w$/)).filter(Boolean);
    if(entries.length){entries.sort((a,b)=>Number(b[2])-Number(a[2]));best=entries[0][1]}
    const data=img.getAttribute('data-src');
    if((!best||best.startsWith('data:image/svg'))&&data)best=data;
    try{const url=new URL(best,location.origin);return ['http:','https:'].includes(url.protocol)?url.href:''}catch(_){return ''}
  }
  function makeStyle(){
    if(document.getElementById('cl39-category-style'))return;
    const css=document.createElement('style');css.id='cl39-category-style';css.textContent=`
      main .cloudies-v39-categories{direction:rtl;width:100%;max-width:1260px;box-sizing:border-box;margin:30px auto 48px;padding:12px 18px 22px;clear:both;font-family:inherit}
      main .cloudies-v39-categories *{box-sizing:border-box}
      main .cl39-categories-title{text-align:center;color:#173f35;font-size:clamp(24px,2.8vw,36px);font-weight:850;line-height:1.45;margin:0 0 8px}
      main .cl39-categories-subtitle{text-align:center;font-size:clamp(13px,1.3vw,16px);line-height:1.7;color:#7e8177;margin:0 auto 27px}
      main .cl39-category-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));align-items:start;justify-content:center;gap:clamp(12px,2vw,24px)}
      main .cl39-category-link{display:flex;flex-direction:column;align-items:center;min-width:0;text-decoration:none!important;color:#224b40!important;gap:11px}
      main .cl39-category-picture{display:block;overflow:hidden;border-radius:50%;width:min(100%,180px);aspect-ratio:1/1;background:#f4eee6;border:3px solid #fff;box-shadow:0 3px 0 #dbcfc0,0 10px 26px rgba(29,51,42,.09);transition:transform .2s,box-shadow .2s}
      main .cl39-category-picture img{display:block;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;image-rendering:auto!important;aspect-ratio:1;max-width:none!important;border:0!important;min-width:0!important}
      main .cl39-category-link:hover .cl39-category-picture{transform:translateY(-4px);box-shadow:0 3px 0 #cabba7,0 15px 28px rgba(29,51,42,.13)}
      main .cl39-category-name{font-weight:800!important;font-size:clamp(13px,1.35vw,18px);line-height:1.55;text-align:center;margin:0;overflow-wrap:anywhere;color:#21463c}
      main .cl39-old-category{display:none!important}
      main .cl39-old-category-section{display:none!important}
      @media(max-width:970px){main .cl39-category-grid{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:24px}}
      @media(max-width:560px){main .cloudies-v39-categories{padding:10px 12px 14px;margin:14px auto 32px}main .cl39-category-grid{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:12px;row-gap:20px}main .cl39-category-picture{border-width:2px}main .cl39-category-link{gap:7px}main .cl39-category-name{font-size:13px}main .cl39-categories-subtitle{margin-bottom:18px}}
      @media(max-width:350px){main .cl39-category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    `;document.head.appendChild(css);
  }
  function gather(main){
    const links=[...main.querySelectorAll('a[href*="/categories/"]')].filter(a=>!a.closest('header,nav,footer,.cloudies-v39-categories')&&isCatLink(a));
    return DEFINITIONS.map(def=>{
      const a=links.find(a=>{
        const url=new URL(a.getAttribute('href'),location.origin);
        if(def.id)return new RegExp('^/categories/'+def.id+'(?:/|$)').test(url.pathname);
        const near=cardRoot(a);const s=norm(a.textContent+' '+(near.querySelector('img')?.alt||''));
        return def.match.test(s);
      });
      if(!a)return null;
      const img=a.querySelector('img')||cardRoot(a).querySelector('img');
      const href=new URL(a.getAttribute('href'),location.origin).href;
      const image=def.id==='1749089'?ADDITIONS_PHOTO:bestSrc(img);
      return image?{name:def.name,href,image,id:def.id,a}:null;
    }).filter(Boolean);
  }
  function hideOld(main){
    // Hiding only individual native category cards avoids deleting product sections.
    const links=[...main.querySelectorAll('a[href*="/categories/"]')].filter(a=>!a.closest('.cloudies-v39-categories')&&isCatLink(a));
    const matching=links.filter(a=>{
      const path=new URL(a.getAttribute('href'),location.origin).pathname;
      if(DEFINITIONS.some(d=>d.id&&new RegExp('^/categories/'+d.id+'(?:/|$)').test(path)))return true;
      const n=norm(a.textContent+' '+(cardRoot(a).querySelector('img')?.alt||''));
      return /جديدنا|المنتجات الجديده/.test(n);
    });
    matching.forEach(a=>cardRoot(a).classList.add('cl39-old-category'));
    // Hide old duplicated gallery section only when it has category-only links.
    [...main.querySelectorAll('section')].forEach(section=>{
      if(section.classList.contains('cloudies-v39-categories')||section.contains(document.getElementById('cloudies-v39-categories')))return;
      const cats=[...section.querySelectorAll('a[href*="/categories/"]')].filter(isCatLink);
      if(cats.length<4)return;
      if(section.querySelector('a[href*="/products/"],form'))return;
      const headings=[...section.querySelectorAll('h1,h2,h3,h4')].map(h=>norm(h.textContent));
      if(headings.some(h=>/تسوق حسب التصنيفات|اكتشف ارقى الاقسام|اكتشف تصنيفاتنا/.test(h))){section.classList.add('cl39-old-category-section')}
    });
    // Avoid duplicate generic category headings outside a section.
    [...main.querySelectorAll('h2,h3')].forEach(h=>{
      if(h.closest('.cloudies-v39-categories,.cl39-old-category-section'))return;
      if(/^(تسوق حسب التصنيفات|اكتشف ارقى الاقسام)$/.test(norm(h.textContent)))h.classList.add('cl39-old-category');
    });
    // Remove a known injected gallery from an earlier version, not native store categories.
    main.querySelectorAll('#cloudies-categories-v24').forEach(x=>x.remove());
  }
  function mount(){
    const main=document.querySelector('main,[role="main"]');if(!main)return false;
    if(document.getElementById('cloudies-v39-categories')){hideOld(main);return true}
    const data=gather(main);if(data.length<5)return false; // fail closed: never hide native categories on missing data
    makeStyle();
    const section=document.createElement('section');section.id='cloudies-v39-categories';section.className='cloudies-v39-categories';section.dir='rtl';
    const h=document.createElement('h2');h.className='cl39-categories-title';h.textContent='اكتشف أرقى الأقسام';
    const intro=document.createElement('p');intro.className='cl39-categories-subtitle';intro.textContent='تسوق حسب التصنيف واختر ما يناسب مناسبتك';
    const grid=document.createElement('div');grid.className='cl39-category-grid';
    data.forEach((d,i)=>{
      const a=document.createElement('a');a.className='cl39-category-link';a.href=d.href;
      const picture=document.createElement('span');picture.className='cl39-category-picture';
      const img=document.createElement('img');img.src=d.image;img.alt=d.name;img.loading=i<3?'eager':'lazy';img.decoding='async';img.width=320;img.height=320;
      const name=document.createElement('strong');name.className='cl39-category-name';name.textContent=d.name;
      picture.append(img);a.append(picture,name);grid.append(a);
    });
    section.append(h,intro,grid);
    // Place after breadcrumbs if possible; otherwise the top of main.
    const breadcrumb=main.querySelector('nav[aria-label*="breadcrumb"],.breadcrumb,[class*="breadcrumb"]');
    if(breadcrumb&&breadcrumb.parentElement===main)breadcrumb.insertAdjacentElement('afterend',section);
    else main.insertBefore(section,main.firstChild);
    hideOld(main);
    return true;
  }
  function start(){
    mount();
    let n=0;
    const retry=setInterval(()=>{if(mount()||++n>=24)clearInterval(retry)},450);
    // Zid/theme can append its native gallery late; re-hide only duplicates.
    const main=document.querySelector('main,[role="main"]');
    if(main){
      let pending=false;
      const observer=new MutationObserver(()=>{
        if(pending)return;
        pending=true;
        requestAnimationFrame(()=>{pending=false;mount()});
      });
      observer.observe(main,{subtree:true,childList:true});
      setTimeout(()=>observer.disconnect(),30000);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* ==============================================================
   CLOUDIES V31 — PYRAMIDS IMAGE & BUNDLE RECOVERY (25 NOV 2026)
   - Genuine photo per style: uses the V38 image catalog already present
   - Native Zid paid option only: never creates fake charged cart items
   - Conditions of Elaf: premium included pyramids = 2 trays;
     lower packages priced pyramids not included in base
   - Native other form fields and cart are preserved
   ============================================================== */
(()=>{
 'use strict';
 if(window.__CLOUDIES_V31_ACTIVE__)return;
 window.__CLOUDIES_V31_ACTIVE__=true;
 const catalog=[
  {code:'CL-PYR-DATES',key:'dates',name:'هرم تمرية فاخر',price:350,colors:0,print:false,desc:'عجوة تمر مع تغطيات متنوعة'},
  {code:'CL-PYR-SAVORY',key:'savory',name:'هرم موالح أعواد فاخر',price:400,colors:0,print:false,desc:'ضيافة مالحة على شكل أعواد'},
  {code:'CL-PYR-MIXED',key:'mixed',name:'هرم الحلى المشكل فاخر',price:400,colors:0,print:false,desc:'تشكيلة حلى متنوعة'},
  {code:'CL-PYR-MADELEINE',key:'madeleine',name:'هرم كيك المادلين',price:450,colors:2,print:false,desc:'يمكن تخصيص درجات الكيك'},
  {code:'CL-PYR-FLOWERS',key:'flowers',name:'هرم شوكلت الورد',price:500,colors:2,print:false,desc:'اختيار لون الورد'},
  {code:'CL-PYR-PRINTED',key:'printed',name:'هرم ماكرون طباعة',price:500,colors:2,print:true,desc:'ألوان وأسماء أو عبارة مطبوعة'},
  {code:'CL-PYR-POMEGRANATE',key:'pomegranate',name:'هرم شوكلت الرمان',price:600,colors:0,print:false,desc:'تصميم مستوحى من حبات الرمان'},
  {code:'CL-PYR-STICKS',key:'sticks',name:'هرم أعواد شوكلت',price:600,colors:0,print:false,desc:'أعواد شوكولاتة بتقديم متدرج'},
  {code:'CL-PYR-FRENCH',key:'french',name:'هرم ماكرون فرنسي',price:600,colors:2,print:false,desc:'درجات ماكرون فرنسية متناسقة'}
 ];
 const shades=[['أبيض عاجي','#fff8e8'],['شامبانيا','#e7ccac'],['وردي','#f1c6cf'],['عنابي','#7a273c'],['ليلكي','#d7c0e8'],['أخضر سيج','#aec4ab'],['أزرق سماوي','#b7d9e9']];
 const norm=s=>String(s||'').normalize('NFKC').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
 const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x};
 const photo=d=>(window.__CLOUDIES_PYR_CATALOG_V31__||[]).find(p=>p.code===d.code)?.image||'';
 const form=()=>document.querySelector('#product-form');
 const title=()=>norm(document.querySelector('main h1,h1')?.textContent||'');
 const bundle=()=>/^\/(?:ar\/)?products\//.test(location.pathname)&&/باقة|باقه|بكج|باكج/.test(title());
 const premium=()=>bundle()&&/مميز|ذهبي|بلاتين|ماسي/.test(title())&&!/اقتصادي|فضي/.test(title());
 const money=n=>Number(n).toLocaleString('ar-SA',{maximumFractionDigits:0})+' ر.س';
 function css(){
  if(document.getElementById('cl31-css'))return;
  const style=el('style');style.id='cl31-css';style.textContent=`
  #product-form .cloudies-ms{min-width:0;max-width:100%;width:100%;box-sizing:border-box}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__trigger{display:flex!important;max-width:100%;width:100%!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__options{position:static!important;display:none!important;min-width:0!important;width:100%!important;max-width:100%!important;max-height:min(68vh,660px)!important;overflow:auto!important;overflow-x:hidden!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,315px),1fr))!important;padding:10px!important;gap:10px!important;box-sizing:border-box!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"].is-open .cloudies-ms__options{display:grid!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid{width:100%!important;min-width:0!important;max-width:100%!important;display:flex!important;flex-direction:column!important;gap:8px!important;overflow-wrap:anywhere!important;padding:12px!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid .cloudies-ms__option-main{width:100%!important;max-width:100%!important;min-width:0!important;display:grid!important;grid-template-columns:20px 115px minmax(0,1fr)!important;gap:9px!important;align-items:center!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-pyramid-thumb{width:115px!important;max-width:115px!important;height:140px!important;max-height:140px!important;object-fit:contain!important;grid-column:2!important;grid-row:1/3!important;image-rendering:auto!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option-text{font-size:14px!important;font-weight:800!important;line-height:1.6!important;overflow-wrap:anywhere!important;white-space:normal!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__qty{align-self:flex-end!important;flex:none!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-pyramid-options{width:100%!important;max-width:100%!important;min-width:0!important;background:#f5f9f5!important;border:1px solid #dae8df!important;border-radius:10px!important;padding:11px!important;display:grid!important;gap:9px!important;font-size:12px;color:#275244;overflow:visible!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-pyramid-retail{font-size:12px!important;color:#995035!important;margin:0!important;font-weight:800!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-palette{display:flex!important;flex-wrap:wrap!important;gap:6px!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-color{border:1px solid #d5e4d9!important;background:white!important;color:#204b3b!important;border-radius:8px!important;min-height:34px!important;padding:6px 8px!important;font-size:11px!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-color[aria-pressed="true"]{border-color:#26734d!important;background:#e5f2e9!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-field{display:grid;gap:5px;font-weight:750!important;font-size:12px!important}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl30-field input{width:100%;max-width:100%;min-width:0;border:1px solid #cfdfd4;border-radius:8px;padding:8px;font:inherit;background:white}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl31-included-custom .cl31-swatch-row{display:flex;flex-wrap:wrap;gap:6px}
  body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl31-included-custom input,body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cl31-included-custom textarea{border:1px solid #ccdcd1;border-radius:8px;padding:8px;min-width:0;width:100%;font:inherit;background:#fff}
  #clpy18-root .clpy18-tiles{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))!important}
  #clpy18-root .clpy18-tile{min-width:0!important;max-width:100%!important}
  #clpy18-root .clpy18-main{min-width:0!important;align-items:flex-start}
  #clpy18-root .clpy22-photo{width:clamp(125px,30%,185px)!important;min-width:125px!important;max-width:185px!important;height:214px!important;max-height:214px!important;flex-basis:clamp(125px,30%,185px)!important}
  #clpy18-root .clpy18-image{image-rendering:auto!important;object-fit:contain!important}
  #clpy18-root .clpy18-personal,#clpy18-root .clpy18-personal[hidden]{display:block!important;visibility:visible!important}
  #clpy18-root .clpy18-personal{padding:13px!important}
  #cl31-paid{direction:rtl;width:100%;max-width:100%;min-width:0;margin:18px 0;box-sizing:border-box;color:#183e34;font-family:inherit;clear:both}
  #cl31-paid *{box-sizing:border-box}
  #cl31-paid .cl31-head{padding:18px;border:1px solid #d8e7df;border-radius:14px;background:linear-gradient(110deg,#eaf4ee,#fff8f0);margin-bottom:10px}
  #cl31-paid h3{font-size:clamp(19px,2vw,24px);margin:0 0 5px;line-height:1.4;color:#183e34}
  #cl31-paid .cl31-head p{margin:0;font-size:12px;line-height:1.8;color:#57776c}
  #cl31-paid .cl31-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:11px}
  #cl31-paid .cl31-card{padding:12px;border:1px solid #d9e6de;background:#fff;border-radius:14px;min-width:0;max-width:100%;display:grid;grid-template-columns:135px minmax(0,1fr);gap:10px}
  #cl31-paid .cl31-img{width:135px;height:170px;object-fit:contain;object-position:center;background:#edf5ea;border-radius:10px;display:block}
  #cl31-paid .cl31-info{min-width:0;display:grid;align-content:start;gap:4px}
  #cl31-paid .cl31-info strong{font-size:14px;line-height:1.55}
  #cl31-paid .cl31-price{font-size:16px;color:#a25435;font-weight:900}
  #cl31-paid .cl31-desc{font-size:11px;color:#657c70;line-height:1.6}
  #cl31-paid .cl31-count{display:flex;align-items:center;gap:8px;margin-top:5px}
  #cl31-paid .cl31-count button{cursor:pointer;background:#e9f3ec;color:#194b3b;border:1px solid #cfe0d3;border-radius:7px;width:34px;height:36px;font-size:19px}
  #cl31-paid .cl31-count button:disabled{opacity:.37;cursor:not-allowed}
  #cl31-paid .cl31-count output{font-size:15px;font-weight:800;min-width:16px;text-align:center}
  #cl31-paid .cl31-unavailable{font-size:11px;color:#9f4e31;line-height:1.55}
  #cl31-paid .cl31-custom{grid-column:1/-1;padding:12px;border:1px solid #e1e9e2;border-radius:11px;background:#f7fbf7;display:grid;gap:10px;min-width:0}
  #cl31-paid .cl31-custom label{display:grid;gap:5px;font-size:12px;font-weight:750;line-height:1.6}
  #cl31-paid .cl31-custom input:not([type=color]),#cl31-paid .cl31-custom textarea{width:100%;max-width:100%;min-width:0;border:1px solid #cfdfd4;border-radius:8px;background:#fff;padding:9px;resize:vertical;font:inherit}
  #cl31-paid .cl31-shades{display:flex;flex-wrap:wrap;gap:6px}
  #cl31-paid .cl31-shade{border:1px solid #d5e4d9;border-radius:8px;background:#fff;color:#204b3b;min-height:34px;padding:6px 9px;cursor:pointer;font-size:11px;display:inline-flex;align-items:center;gap:6px}
  #cl31-paid .cl31-shade .dot{width:15px;height:15px;border-radius:50%;background:var(--swatch);border:1px solid #ccc}
  #cl31-paid .cl31-shade[aria-pressed=true]{border-color:#26734d;background:#e5f2e9}
  #cl31-paid .cl31-picker{display:flex;gap:10px;align-items:center}
  #cl31-paid .cl31-total{background:#173e34;color:#fff;border-radius:12px;padding:13px 16px;font-weight:800;line-height:1.8;margin-top:12px}
  #cl31-paid .cl31-warning{font-size:12px;line-height:1.8;color:#98522a;background:#fff6ec;padding:11px;border:1px solid #efd6b4;border-radius:10px;margin:9px 0}
  @media(max-width:580px){#cl31-paid .cl31-grid{grid-template-columns:1fr}#cl31-paid .cl31-card{grid-template-columns:112px minmax(0,1fr)}#cl31-paid .cl31-img{width:112px;height:153px}#clpy18-root .clpy22-photo{width:125px!important;height:160px!important;flex-basis:125px!important}}
  @media(max-width:370px){#cl31-paid .cl31-card{grid-template-columns:90px minmax(0,1fr)}#cl31-paid .cl31-img{width:90px;height:123px}body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid .cloudies-ms__option-main{grid-template-columns:20px 90px minmax(0,1fr)!important}body.cl31-premium #product-form .cloudies-ms[data-pyramids-enabled="true"] .cloudies-pyramid-thumb{width:90px!important;height:112px!important;max-width:90px!important;max-height:112px!important}}
  `;document.head.appendChild(style);
 }
 function paidInputs(){
   const f=form();if(!f)return [];
   const result=[],seen=new Set();
   function arNum(v){return String(v??'').replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-1776)).replace(/[٬,]/g,'').replace(/[٫]/g,'.').trim()}
   function positive(v){const str=arNum(v).replace(/[^\d.\-]/g,'');const n=Number(str);return Number.isFinite(n)&&n>0?n:null}
   function shownPrice(text){const str=arNum(text);
     const m=str.match(/(?:\+|سعر\s*(?:اضافي|الاضافه)?\s*:?|اضافه\s*:?|بسعر\s*:?|رسوم\s*:?|price\s*:?|SAR\s*)\s*(\d+(?:\.\d+)?)/i)||str.match(/(\d+(?:\.\d+)?)\s*(?:ر\.?\s*س|ريال|SAR)/i);
     return m?positive(m[1]):null;
   }
   f.querySelectorAll('input[type="checkbox"]').forEach(input=>{
     if(seen.has(input)||(input.closest('#cl31-paid')&&!input.closest('.cl53-pyr-native-fallback'))||input.disabled)return;
     const field=input.closest('.custom-field,.product-custom-field,fieldset,[data-custom-field]');
     if(!field||field.classList.contains('cloudies-ms-source')||(field.closest('#cl31-paid')&&!field.classList.contains('cl53-pyr-native-fallback')))return;
     // Use one native option row at a time: never read a whole list, which mixes prices.
     const row=input.closest('.custom-field__option,.custom-field__item,.checkbox-option,.custom-checkbox,li,label')||input.parentElement;
     const label=norm([row?.textContent||'',input.value||'',input.getAttribute('aria-label')||''].join(' '));
     const group=norm(field.querySelector('.custom-field__title,.custom-field__label,legend,h3,h4')?.textContent||'');
     if(!/هرم|اهرام/.test(label)||!/هرم|اهرام/.test(group)||/رسوم|تكرار|شكل|لون|\[\s*عدد\s*=/.test(group))return;
     let price=null;
     for(const node of [input,row]){
       if(!node)continue;
       for(const key of ['additionalPrice','additional_price','optionPrice','option_price','price']){
         const value=node.dataset?.[key]??node.getAttribute?.('data-'+key.replace(/([A-Z])/g,'-$1').toLowerCase());
         if(value!=null){price=positive(value);if(price)break;}
       }
       if(price)break;
     }
     if(price===null){const native=window.__CLOUDIES_V53_NATIVE_PRICE__?.(input);if(Number.isFinite(native)&&native>0)price=native;}
     
     // The display price is not authorization for payment; this MUST be a native
     // checkable Zid customization whose charge is independently verified in the cart.
     if(!Number.isFinite(price)||price<=0)return;
     seen.add(input);result.push({input,row,name:label,price,group});
   });
   return result;
 }
 function optionMatches(str,d){
   if(!/هرم|اهرام/.test(str))return false;
   switch(d.key){
    case 'dates':return /تمرية|تمريه/.test(str);
    case 'savory':return /موالح.*اعواد|اعواد.*موالح/.test(str);
    case 'mixed':return /(?:حلي|حالي|حلى|حلوى|حلا).*مشكل|مشكل.*(?:حلي|حالي|حلى|حلوى|حلا)/.test(str);
    case 'madeleine':return /مادلين/.test(str);
    case 'flowers':return /شوكلت.*ورد|شوكولاته.*ورد/.test(str);
    case 'printed':return /ماكرون.*طباع/.test(str);
    case 'pomegranate':return /رمان/.test(str);
    case 'sticks':return /اعواد.*شوكلت|شوكلت.*اعواد/.test(str);
    case 'french':return /ماكرون.*فرنسي/.test(str);
   }return false;
 }
 function fieldForNotes(){const f=form();if(!f)return null;
  return [...f.querySelectorAll('.custom-field,.product-custom-field')]
   .filter(node=>{
     if(node.closest('#cl31-paid'))return false;
     const heading=node.querySelector('.custom-field__title,.custom-field__label,legend,label')?.textContent||node.textContent.slice(0,100);
     return /تفاصيل اختيارات الباقه|ملاحظات الطلب|ملاحظات تجهيز|^ملاحظه(?:\s|$)/.test(norm(heading));
   })
   .map(node=>node.querySelector('textarea,input[type=text]')).find(Boolean)||null;
 }
 function setNative(input,v){const setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input),'value')?.set;
  if(setter)setter.call(input,v);else input.value=v;
  input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
 }
 function buildPaid(){
  if(!bundle()||!form()||document.getElementById('cl31-paid'))return;
  const pricedOptions=paidInputs();if(!pricedOptions.length)return;
  const pyramidWeight=window.__cloudiesPackageOrderPolicy.weight();
  const root=el('section');root.id='cl31-paid';root.dir='rtl';root.classList.add('cl53-extras');
  const head=el('div','cl31-head');head.append(el('h3','', 'اختيار الأهرام'),el('p','','اختر نوع الهرم والعدد والتخصيص. السعر الموضّح للخيارات المدفوعة فقط.'));
  root.append(head);const drop=el('details','cl51-pyramid-dropdown');drop.append(el('summary','','اختر أنواع الأهرام'));const grid=el('div','cl31-grid');drop.append(grid);root.append(drop);
  const total=el('div','cl31-total');root.append(total);
  const warning=el('p','cl31-warning');warning.setAttribute('role','status');root.append(warning);
  const howto=el('p','cl31-admin-help','بعض الأهرامات قد لا تكون متاحة للإضافة في هذه الباقة. يمكن اختيار الأنواع المفعّلة فقط، وتُحتسب رسومها بشكل منفصل عند مراجعة السلة.');
  root.append(howto);
  const states=[];
  catalog.map(d=>{const prices=[...new Set(pricedOptions.filter(x=>optionMatches(x.name,d)).map(x=>x.price))];return prices.includes(d.price)?d:prices.length===1?{...d,price:prices[0]}:null;}).filter(Boolean).forEach(d=>{
   const card=el('article','cl31-card');const img=el('img','cl31-img');if(photo(d)){img.src=photo(d);img.alt=d.name;}else{img.hidden=true;card.classList.add('cl53-no-photo');}img.loading='lazy';img.decoding='async';img.width=135;img.height=170;
   const info=el('div','cl31-info');info.append(el('strong','',d.name),el('span','cl31-price',money(d.price)+' / الهرم'),el('p','cl31-desc',d.desc+(pyramidWeight===2?' · يعادل صينيتين':'')));
   const qty=el('div','cl31-count');const minus=el('button','','−');minus.type='button';const out=el('output','','0');const plus=el('button','','+');plus.type='button';qty.append(minus,out,plus);info.append(qty);
   const availability=el('small','cl31-unavailable');info.append(availability);
   const custom=el('div','cl31-custom');custom.append(el('strong','', d.colors||d.print?'تخصيص الهرم':'تفاصيل الهرم'));
   const state={...d,qty:0,requiresColors:d.colors>0,requiresPrint:Boolean(d.print),colors:[],print:'',note:'',plus,minus,out,availability};states.push(state);
   if(d.colors){
     custom.append(el('strong','', 'اختَر لونًا أو لونين *'));
     const row=el('div','cl31-shades');custom.append(row);
     function update(){row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(state.colors.some(x=>x[1]===b.dataset.hex))))}
     shades.forEach(([name,hex])=>{const b=el('button','cl31-shade');b.type='button';b.dataset.hex=hex;b.setAttribute('aria-pressed','false');b.style.setProperty('--swatch',hex);
       b.append(el('span','dot'),document.createTextNode(name));b.addEventListener('click',()=>{const i=state.colors.findIndex(x=>x[1]===hex);if(i>=0)state.colors.splice(i,1);else{if(state.colors.length>=d.colors)state.colors.shift();state.colors.push([name,hex])}update();sync()});row.append(b)});
     const customShade=el('div','cl31-picker');const input=el('input');input.type='color';input.value='#f1c6cf';input.setAttribute('aria-label','درجة لون أخرى');const add=el('button','cl31-shade','اعتمد درجة أخرى');add.type='button';add.addEventListener('click',()=>{if(state.colors.length>=d.colors)state.colors.shift();state.colors.push(['درجة خاصة',input.value]);update();sync()});customShade.append(input,add);custom.append(customShade);
   }
   if(d.print){const lab=el('label','','الاسم أو العبارة المطلوبة للطباعة *');const input=el('input');input.type='text';input.maxLength=120;input.placeholder='اكتب الاسم أو العبارة';input.oninput=()=>{state.print=input.value;sync()};lab.append(input);custom.append(lab)}
   const lab=el('label','','ملاحظات تجهيز هذا الهرم');const notes=el('textarea');notes.rows=2;notes.maxLength=170;notes.placeholder='ملاحظات إضافية';notes.oninput=()=>{state.note=notes.value;sync()};lab.append(notes);custom.append(lab);
   custom.hidden=true;state.custom=custom;card.append(img,info,custom);grid.append(card);
  });
  function slotsFor(s){return paidInputs().filter(x=>optionMatches(x.name,s)&&Number.isFinite(x.price)&&x.price===s.price)}
  function summary(){return states.filter(x=>x.qty).map(s=>`${s.name} × ${s.qty} (${money(s.price*s.qty)})${s.colors.length?'، الألوان: '+s.colors.map(x=>x[0]+' '+x[1]).join(' + '):''}${s.print?'، طباعة: '+s.print.trim():''}${s.note?'، ملاحظات: '+s.note.trim():''}`).join(' ؛ ')}
  function record(){const field=fieldForNotes(),text=summary();
   const needsDetails=states.some(s=>s.qty&&(s.colors.length||s.print.trim()||s.note.trim()));
   // The original priced Zid checkbox is sufficient for an uncustomized pyramid.
   // Only block when a personalized order cannot be saved in Zid's notes field.
   if(!field)return !needsDetails;
   const old=String(field.value||'').replace(/\[\[CLOUDIES31\]\][\s\S]*?\[\[\/CLOUDIES31\]\]/g,'').split(/\s*\|\s*/).filter(x=>x.trim()&&!/^الأهرام المختارة: /.test(x.trim())).join(' | ').trim();const next=old+(old&&text?' | ':'')+(text?'الأهرام المختارة: '+text:'');
   const capacity=field.maxLength>0?field.maxLength:(field.tagName==='TEXTAREA'?3000:250);if(next.length>capacity)return !needsDetails;
   if(next!==field.value)setNative(field,next);return true;
  }
  function sync(){let u=pyramidWeight*[...root.querySelectorAll('.cl53-pyr-native-fallback input[type=checkbox]:checked')].filter(x=>!x.closest('.cl53-pyr-covered')).length,price=0;const fallbackUnits=u;const traysCount=Number(window.__CLOUDIES_V65_STATUS__?.total||0);
   states.forEach(s=>{
    const slots=slotsFor(s);s.qty=slots.filter(slot=>slot.input.checked).length;
    s.out.textContent=String(s.qty);if(s.custom)s.custom.hidden=!s.qty;
    s.plus.disabled=s.qty>=slots.length||u+traysCount+pyramidWeight>5;
    s.minus.disabled=s.qty===0;
    s.availability.textContent='';
    u+=s.qty*pyramidWeight;price+=s.qty*s.price;
   });
   total.textContent=`إجمالي الأهرام: ${fallbackUnits?'راجع السعر في زد':money(price)} | المتبقي من حد الإضافات${pyramidWeight===2?' (الهرم = صينيتان)':''}: ${Math.max(0,5-u-traysCount)}`;
   const active=states.filter(s=>s.qty);
   const invalid=active.find(s=>(s.requiresColors && !s.colors.length)||(s.requiresPrint&&!s.print.trim()));
   const saved=record();
   const priced=states.filter(x=>slotsFor(x).length).length;
   howto.hidden=true;
   warning.textContent=window.__CLOUDIES_V33_NATIVE_REFUSED__?'تعذر تسجيل اختيار الهرم، يرجى إعادة المحاولة.':invalid?'أكمِل ألوان أو طباعة الهرم: '+invalid.name:!saved?'تعذر حفظ تفاصيل الهرم. يرجى اختصار الملاحظة أو مراجعة الاختيارات.':false? `توجد ${catalog.length-priced} أنواع أهرامات غير متاحة للإضافة في هذه الباقة حاليًا. الأنواع المتاحة فقط يمكن اختيارها، ويجب مراجعة سعر السلة قبل الدفع. رسوم التوصيل والاسترجاع منفصلة.`:'راجع إجمالي السلة قبل الدفع.';
   states.forEach(s=>{s.plus.disabled=s.qty>=slotsFor(s).length || (u+traysCount+pyramidWeight)>5});
   return !invalid&&saved&&u+traysCount<=5&&!window.__CLOUDIES_V33_NATIVE_REFUSED__;
  }
  function choose(s,add){window.__CLOUDIES_V33_NATIVE_REFUSED__=false;const candidates=slotsFor(s).filter(x=>x.input.checked!==add&&!x.input.disabled);const slot=add?candidates[0]:candidates.at(-1);if(slot){slot.input.click();if(slot.input.checked!==add)window.__CLOUDIES_V33_NATIVE_REFUSED__=true;}sync();window.__CLOUDIES_V65_REFRESH__?.();}
  states.forEach(s=>{s.plus.onclick=()=>{if(!s.plus.disabled)choose(s,true)};s.minus.onclick=()=>{if(!s.minus.disabled)choose(s,false)}});
  form().append(root);
  sync();
  // Hide only completely represented native groups (their inputs stay in the form).
  const covered=new Set(states.flatMap(st=>slotsFor(st).map(x=>x.input)));
  new Set(pricedOptions.map(x=>x.input.closest('.custom-field'))).forEach(g=>{
    if(!g)return;const native=[...g.querySelectorAll('input[type=checkbox]')];if(native.every(x=>covered.has(x))){g.classList.add('cl51-pyramid-source');return;}
    // Native fallbacks are kept accessible in the same details section rather than hiding unrepresented charges.
    const fallback=el('div','cl53-pyramid-fallback');fallback.append(el('strong','','خيارات أهرام أخرى متاحة في زد'));drop.append(fallback);g.classList.add('cl53-pyr-native-fallback');fallback.append(g);
    native.filter(x=>covered.has(x)).forEach(x=>{const row=window.__CLOUDIES_V53_NATIVE_ROW__?.(x)||x.closest('.custom-field__option,.custom-field__item,.checkbox-option,.custom-checkbox,li,label');if(row&&row.querySelectorAll('input[type=checkbox]').length===1)row.classList.add('cl53-pyr-covered');});
  });
  root.addEventListener('change',e=>{if(e.target.matches?.('.cl53-pyr-native-fallback input[type=checkbox]')){sync();window.__CLOUDIES_V65_REFRESH__?.();}});
  const f=form();
  if(!f.dataset.cl31Checks){f.dataset.cl31Checks='1';const check=e=>{
    const selected=states.some(s=>s.qty)||!!root.querySelector('.cl53-pyr-native-fallback input[type=checkbox]:checked');if(!selected)return;
    if(sync())return;
    e.preventDefault();e.stopImmediatePropagation();drop.open=true;warning.scrollIntoView({behavior:'smooth',block:'center'});
  };
   f.addEventListener('submit',check,true);
   f.addEventListener('click',e=>{const btn=e.target.closest('button');if(btn&&btn.matches('[type="submit"],[data-add-to-cart-form],.add-to-cart-button,.add-to-cart'))check(e)},true);
  }
  window.CLOUDIES_V31=window.CLOUDIES_V31||{};
  window.CLOUDIES_V31.paidStates=states;window.CLOUDIES_V31.refreshPaid=sync;
  window.CLOUDIES_V31.diagnose=()=>({version:'V40',package:title(),paidAvailable:catalog.map(d=>({name:d.name,price:d.price,slots:slotsFor(d).length,selected:slotsFor(d).filter(x=>x.input.checked).length})),nativePricedOptions:paidInputs().map(x=>({name:x.name,price:x.price,group:x.group})),traysAlreadyChosen:Number(window.__CLOUDIES_V65_STATUS__?.total||0),maxAddOnTrays:5,formFound:!!form(),detailsFieldFound:!!fieldForNotes()});
 }
 function decoratePremium(){
  if(!premium())return;
  document.body.classList.add('cl31-premium');
  // Native V30 group fields are already wired to order summary. Do NOT create duplicates.
  document.querySelectorAll('.cloudies-ms[data-pyramids-enabled="true"] .cloudies-ms__option--pyramid').forEach(card=>{
   const name=norm(card.querySelector('.cloudies-ms__option-text')?.textContent||'');
   const d=catalog.find(x=>{const key=norm(x.name).replace(/فاخر|الفاخر/g,'');return name.includes(key)||key.includes(name.replace(/فاخر|الفاخر/g,''))});
   if(!d)return;
   const img=card.querySelector('.cloudies-pyramid-thumb');
   if(img&&photo(d) && img.src!==photo(d)){
     img.removeAttribute('srcset');img.removeAttribute('data-src');img.removeAttribute('data-srcset');
     img.src=photo(d);img.alt=d.name;img.loading='lazy';
   }
  });
 }
 // Product photos: remove collage only on the correct luxury page, not other products.
 function decorateLuxury(){
  if(!/^\/(?:ar\/)?products\//.test(location.pathname))return;
  if(!norm(title()).includes('اهرام كلاوديز الفاخر'))return;
  const map={dates:'CL-PYR-DATES',madeleine:'CL-PYR-MADELEINE',flowers:'CL-PYR-FLOWERS',printed:'CL-PYR-PRINTED',pomegranate:'CL-PYR-POMEGRANATE',sticks:'CL-PYR-STICKS',french:'CL-PYR-FRENCH'};
  document.querySelectorAll('#clpy18-root .clpy18-tile').forEach(item=>{
   const key=item.dataset.clpy18;const img=item.querySelector('.clpy18-image');const asset=(window.__CLOUDIES_PYR_CATALOG_V31__||[]).find(p=>p.code===map[key]);
   if(img&&asset&&img.src!==asset.image&&!/^https:\/\//.test(img.src)){img.removeAttribute('srcset');img.removeAttribute('data-srcset');img.removeAttribute('data-src');img.src=asset.image;}
   const opts=item.querySelector('.clpy18-personal');if(opts)opts.hidden=false;
  });
  window.CLOUDIES_V31=window.CLOUDIES_V31||{};
  window.CLOUDIES_V31.productImages=()=>[...document.querySelectorAll('#clpy18-root .clpy18-tile')].map(card=>({name:card.querySelector('.clpy18-name')?.textContent,photo:card.querySelector('.clpy18-image')?.naturalWidth||0}));
 }
 function validPolicyPage(){
   if(!/^\/products\//.test(location.pathname))return false;
   const t=title();
   return /باقة|باقه|بكج|باكج/.test(t)&&/اقتصادي|عائلي|برونزي|فضي/.test(t);
 }
 function removeOldPolicies(){
   const selectors='#cl32-policy,.cloudies-policy-alert,.cloudies-global-policy,.cloudies-return-alert,.cloudies-policy-banner';
   document.querySelectorAll(selectors).forEach(x=>x.remove());
   // Remove only exact warning blocks; never delete page/layout wrappers.
   document.querySelectorAll('h2,h3,h4,strong,b').forEach(heading=>{
     if(heading.closest('#cl39-policy'))return;
     const txt=norm(heading.textContent);
     if(!/تنبيه مهم.*شروط.*ارجاع.*الصواني/.test(txt))return;
     let node=heading.parentElement;
     if(!node||node.closest('#cl39-policy'))return;
     if(node.querySelector('h1,img,a,button,input,form,[type="submit"]'))return;
     // Restrict removal to short, self-contained alert content.
     for(let k=0;k<2;k++){
       const p=node.parentElement;
       if(!p||/^(MAIN|BODY|HTML|HEADER|NAV|FOOTER)$/.test(p.tagName)||
         (p.textContent||'').length>610||p.querySelector('h1,img,a,button,input,form,[type="submit"]'))break;
       node=p;
     }
     if((node.textContent||'').length<610)node.remove();
   });
 }
 function policyBanner(){
   document.getElementById('cl39-policy')?.remove();return;
   if(document.getElementById('cl39-policy'))return;
   const heading=document.querySelector('main h1,h1');if(!heading)return;
   const block=el('aside','cl39-policy');block.id='cl39-policy';block.dir='rtl';block.setAttribute('role','note');
   block.append(el('strong','','تنبيه مهم — شروط إرجاع الصواني والاستبدال'));
   block.append(el('p','',
     'هذه الباقة من الفئات التي يُعيد فيها العميل الصواني في اليوم التالي للمناسبة. يمكن تسليم الصواني لأقرب فرع من فروع كلاوديز. داخل الرياض، خدمة جمع الصواني من عنوان التوصيل برسوم إضافية 100 ر.س عند تفعيل الخيار المدفوع في زد. رسوم التوصيل مستقلة تمامًا عن رسوم استرجاع الصواني. عند اختيار التوصيل، تحدد الموقع في خطوات إتمام الطلب بعد السلة؛ ويكون جمع الصواني من نفس عنوان التوصيل. عند الاستلام من الفرع، اختر فرع الازدهار أو السويدي أو اليرموك من خيارات الطلب. الاستبدال يخضع لسياسة المتجر.'));
   heading.insertAdjacentElement('afterend',block);
   if(!document.getElementById('cl39-policy-css')){
     const st=el('style');st.id='cl39-policy-css';st.textContent=`
       #cl39-policy{direction:rtl;clear:both;box-sizing:border-box;width:100%;max-width:100%;border:1px solid #e8b5af;border-right:5px solid #b62c31;border-radius:13px;padding:13px 16px;margin:14px 0 20px;background:#fff7f6;color:#7c2525;font-family:inherit}
       #cl39-policy strong{display:block;font-size:clamp(15px,1.5vw,19px);line-height:1.5;font-weight:850!important;color:#ae2d32!important}
       #cl39-policy p{margin:6px 0 0;font-size:clamp(12px,1vw,14px);line-height:1.95;color:#70423d!important}
       #cl31-paid .cl31-admin-help{font-size:12px;line-height:1.85;margin:8px 0;padding:10px 13px;border-radius:9px;background:#f0f6f1;color:#365747;border:1px solid #dae9dd}
       `;document.head.appendChild(st);
   }
 }
 function boot(){
   try{
     css();decorateLuxury();removeOldPolicies();policyBanner();
     if(bundle()){decoratePremium();buildPaid();}
   }catch(e){console.warn('[Cloudies V39] Optional enhancement issue',e)}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
 let n=0;const t=setInterval(()=>{boot();if(++n>24)clearInterval(t)},450);
})();

/* Cloudies V33 paid pyramids: native-priced customization recognition + no false-success checkbox fallback. */

/* CLOUDIES V39 — legacy alert clean-up after asynchronous theme rendering.
   Only text-identical tray-return warnings are removed, no product forms/cards. */
(()=>{
  'use strict';
  if(window.__CLOUDIES_V39_POLICY_CLEANER__)return;
  if(!/(?:^|\.)cloudies\.co$/i.test(location.hostname))return;
  window.__CLOUDIES_V39_POLICY_CLEANER__=true;
  const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ').trim();
  const isTarget=()=>{
    let p='';try{p=decodeURIComponent(location.pathname)}catch(_){p=location.pathname}
    if(!p.startsWith('/products/'))return false;
    const h=norm(document.querySelector('main h1,h1')?.textContent||'');
    return /باقة|باقه|بكج|باكج/.test(h)&&/اقتصادي|عائلي|برونزي|فضي/.test(h);
  };
  function run(){
    const target=isTarget();
    document.querySelectorAll('#cl32-policy,.cloudies-policy-alert,.cloudies-global-policy,.cloudies-return-alert,.cloudies-policy-banner')
      .forEach(x=>x.remove());
    document.querySelectorAll('h2,h3,h4,strong,b').forEach(h=>{
      if(h.closest('#cl39-policy'))return;
      if(!/تنبيه مهم.*شروط.*ارجاع.*الصواني/.test(norm(h.textContent)))return;
      const p=h.closest('aside,[role="note"]')||h.parentElement;
      if(!p||p.matches('main,body')||p.closest('header,nav,footer')||p.querySelector('h1,img,a,button,input,form'))return;
      if((p.textContent||'').length<650)p.remove();
    });
    // On all pages outside the four requested package types, no warning is displayed.
    if(!target)document.querySelectorAll('#cl39-policy').forEach(x=>x.remove());
  }
  function init(){
    run();
    let pending=false;
    const observer=new MutationObserver(()=>{
      if(pending)return;pending=true;
      requestAnimationFrame(()=>{pending=false;run()});
    });
    observer.observe(document.body,{childList:true,subtree:true});
    setTimeout(()=>observer.disconnect(),25000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* CLOUDIES V41 — Categories single gallery cleanup (only /categories)
   Does not change product, package, pyramid, cart or checkout scripts.
   Designed to follow the integrated V40 script OR stand alone after V40.
*/
(function () {
  'use strict';
  var pathname;
  try { pathname = decodeURIComponent(location.pathname); }
  catch (_) { pathname = location.pathname; }
  if (pathname.replace(/\/+$/, '') !== '/categories') return;
  if (window.__CLOUDIES_V41_SINGLE_GALLERY__) return;
  window.__CLOUDIES_V41_SINGLE_GALLERY__ = true;

  var normalize = function (v) {
    return String(v || '').normalize('NFKC')
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/\s+/g, ' ').trim();
  };
  var css = document.createElement('style');
  css.id = 'cloudies-v41-single-gallery-css';
  css.textContent = '.cl41-native-categories-hidden{display:none!important}';
  (document.head || document.documentElement).appendChild(css);

  function isNativeCategoryLink(a, gallery) {
    if (!a || a.closest('#cloudies-v39-categories,header,footer,nav,[role="navigation"]')) return false;
    try {
      var uri = new URL(a.getAttribute('href') || '', location.origin);
      return uri.origin === location.origin && /^\/categories\/\d+(?:\/|$)/.test(uri.pathname);
    } catch (_) { return false; }
  }
  function isSafe(el, gallery) {
    return !!el && el !== document.body && el !== document.documentElement &&
      !/^(MAIN|BODY|HTML|HEADER|FOOTER|NAV)$/.test(el.tagName) &&
      !el.contains(gallery) && !el.closest('header,footer,nav');
  }
  function hideIntro(root, gallery) {
    var headingNames = /^(اكتشف تصنيفاتنا|تسوق حسب التصنيفات|اكتشف ارقى الاقسام)$/;
    Array.from(root.querySelectorAll('h1,h2,h3,h4')).forEach(function (heading) {
      if (gallery.contains(heading) || !headingNames.test(normalize(heading.textContent))) return;
      // Prefer to hide the entire ORIGINAL intro (title + subtitle), not the page container.
      var best = heading;
      var node = heading.parentElement;
      for (var n = 0; n < 4 && isSafe(node, gallery); n++, node = node.parentElement) {
        var content = normalize(node.textContent);
        if (content.length > 520 || node.querySelector('a[href*="/products/"],form')) break;
        if (node.querySelectorAll('h1,h2,h3,h4').length > 2) break;
        best = node;
        if (/تصفح مجموعتنا الكامله|تصفح مجموعتنا الكامل|منتجاتنا حسب التصنيف/.test(content)) break;
      }
      best.classList.add('cl41-native-categories-hidden');
    });
    // Some Zid themes render the subtitle as a sibling of the heading.
    Array.from(root.querySelectorAll('p,span')).forEach(function (el) {
      if (gallery.contains(el) || el.children.length || normalize(el.textContent).length > 150) return;
      if (/^تصفح مجموعتنا الكامله من المنتجات حسب التصنيف/.test(normalize(el.textContent))) {
        el.classList.add('cl41-native-categories-hidden');
      }
    });
  }
  function hideOldGrid(root, gallery) {
    var links = Array.from(root.querySelectorAll('a[href*="/categories/"]'))
      .filter(function (a) { return isNativeCategoryLink(a, gallery); });
    if (links.length < 3) return;
    // Find the smallest common wrapper for at least three distinct native categories.
    // Never hide a wrapper containing the premium gallery or any product/form controls.
    var candidates = [];
    links.forEach(function (a) {
      var parent = a.parentElement;
      for (var depth = 0; depth < 8 && isSafe(parent, gallery); depth++, parent = parent.parentElement) {
        if (parent.querySelector('a[href*="/products/"],form')) break;
        var inside = Array.from(parent.querySelectorAll('a[href*="/categories/"]'))
          .filter(function (x) { return isNativeCategoryLink(x, gallery); });
        var distinct = new Set(inside.map(function (x) {
          try { return new URL(x.href, location.origin).pathname.match(/^\/categories\/\d+/)?.[0] || ''; }
          catch (_) { return ''; }
        }));
        if (distinct.size >= 3) {
          candidates.push({ node: parent, depth: depth, links: inside.length });
          break;
        }
      }
    });
    if (!candidates.length) return;
    // Most-specific wrapper, then the highest number of links on a tie.
    candidates.sort(function (a, b) { return a.depth - b.depth || b.links - a.links; });
    var wrapper = candidates[0].node;
    if (isSafe(wrapper, gallery)) wrapper.classList.add('cl41-native-categories-hidden');
  }
  function moveBreadcrumb(root, gallery) {
    // Keep the original breadcrumb functional, but ABOVE the gallery rather than below it.
    var matches = Array.from(root.querySelectorAll('nav,[class*="breadcrumb"],[aria-label*="breadcrumb"]'));
    var bc = matches.find(function (el) {
      var t = normalize(el.textContent);
      return el !== gallery && !el.contains(gallery) && !gallery.contains(el) &&
        t.includes('جميع التصنيفات') && t.length < 140 &&
        !el.closest('header,footer') && el.querySelectorAll('a').length <= 3;
    });
    if (bc && !gallery.contains(bc) && gallery.parentElement && bc !== gallery.previousElementSibling) {
      gallery.parentElement.insertBefore(bc, gallery);
    }
  }
  function clean() {
    var gallery = document.getElementById('cloudies-v39-categories');
    if (!gallery || !document.body) return false;
    var root = document.querySelector('main,[role="main"]') || document.body;
    hideIntro(root, gallery);
    hideOldGrid(root, gallery);
    moveBreadcrumb(root, gallery);
    return true;
  }
  function start() {
    clean();
    // The Zid theme may mount its original category section after this script.
    var pending = false;
    var observer = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; clean(); });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); }, 30000);
    var tries = 0;
    var timer = setInterval(function () {
      if (clean() || ++tries >= 24) clearInterval(timer);
    }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

/* ===========================================================================
   CLOUDIES V46 — ONE CONTINUOUS PRODUCT GRID + SHOW MORE
   REPLACES THE V45 CATALOG MODULE (do not append after V45).
   Scope: /products/ and /ar/products/ only.

   - Show one continuous grid, no category separators or duplicate headings.
   - Products: serving trays first, boxes second, all others after.
   - Reveal 12 products initially, then 12 more per click, until all loaded
     product cards appear. Original Zid links, prices, cart controls untouched.
   - No fake network calls; only reveals products already loaded by Zid.
   =========================================================================== */
(function () {
  'use strict';

  var FLAG = '__CLOUDIES_V46_PRODUCTS__';
  if (window[FLAG]) return;
  window[FLAG] = true;

  var STYLE_ID = 'cld-v46-products-style';
  var GRID_CLS = 'cld-v46-products-grid';
  var CARD_CLS = 'cld-v46-product-card';
  var HIDDEN_CLS = 'cld-v46-hidden';
  var MORE_ID = 'cld-v46-more-bar';
  var PAGE_SIZE = 12;
  var visibleCount = PAGE_SIZE;
  var root = null;
  var observer = null;
  var pending = false;
  var processing = false;
  var state = { active: false, loaded: 0, visible: 0, remaining: 0, message: '' };

  function isListing() {
    var pathname = location.pathname || '';
    try { pathname = decodeURIComponent(pathname); } catch (_) {}
    return /^\/(?:ar\/)?products\/?$/i.test(pathname);
  }

  function normalize(value) {
    return String(value || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function categoryOf(title) {
    var s = normalize(title);
    // Classify by the NAME, not description: packages often mention trays.
    if (/^(?:ال)?(?:صينيه|صواني)(?:\s|$)/.test(s) || /^(?:طقم|مجموعه)\s+صواني(?:\s|$)/.test(s)) return 0;
    if (/^(?:ال)?(?:بوكس|بوكسات|بكس|بكسات|بوكسه)(?:\s|$)/.test(s)) return 1;
    return 2;
  }

  function productPath(a) {
    if (!a || !a.getAttribute) return '';
    var href = a.getAttribute('href');
    if (!href) return '';
    try {
      var u = new URL(href, location.href);
      if (u.origin !== location.origin) return '';
      if (!/^\/(?:ar\/)?products\/[^/?#]+\/?$/i.test(u.pathname)) return '';
      return u.pathname.replace(/\/+$/, '');
    } catch (_) { return ''; }
  }

  function titleOf(card) {
    if (!card || !card.querySelector) return '';
    var head = card.querySelector('[data-testid="product-name"],.product-card__title,.product-title,.product-name,h2,h3,h4');
    var title = head ? head.textContent : '';
    if (!String(title || '').trim()) {
      var anchors = Array.from(card.querySelectorAll('a[href]'));
      var a = anchors.find(function (x) { return productPath(x) && (x.textContent || '').trim().length > 3; });
      if (a) title = a.textContent;
    }
    title = String(title || '').replace(/\s+/g, ' ').trim();
    return title.length < 150 ? title : '';
  }

  function isCard(node) {
    if (!node || node.nodeType !== 1 || !node.querySelector) return false;
    if (node.classList && node.classList.contains('cld-v45-category-heading')) return false;
    if (node.closest('header,footer,nav,#' + MORE_ID)) return false;
    if (!node.querySelector('img')) return false;
    var anchors = Array.from(node.querySelectorAll('a[href]'));
    if (node.matches && node.matches('a[href]')) anchors.unshift(node);
    var paths = anchors.map(productPath).filter(Boolean);
    return paths.length > 0 && new Set(paths).size === 1 && !!titleOf(node);
  }

  function findGrid() {
    root = document.querySelector('main,[role="main"]') || document.body;
    if (!root) return null;
    var groups = new Map();
    var selectors = '[data-testid="product-name"],.product-card__title,.product-title,.product-name,h2,h3,h4';
    root.querySelectorAll(selectors).forEach(function (heading) {
      if (heading.closest('header,footer,nav,#' + MORE_ID + ',.cld-v45-category-heading')) return;
      var cursor = heading;
      for (var n = 0; n < 9 && cursor && cursor.parentElement; n++, cursor = cursor.parentElement) {
        if (!isCard(cursor)) continue;
        var grid = cursor.parentElement;
        if (grid === root || grid.tagName === 'BODY') continue;
        if (Array.from(grid.children).filter(isCard).length < 2) continue;
        if (!groups.has(grid)) groups.set(grid, new Set());
        groups.get(grid).add(cursor);
        break;
      }
    });
    if (!groups.size) {
      root.querySelectorAll('[data-product-card],.product-card,.product-item,article').forEach(function (card) {
        if (!isCard(card) || !card.parentElement) return;
        var grid = card.parentElement;
        if (!groups.has(grid)) groups.set(grid, new Set());
        groups.get(grid).add(card);
      });
    }
    var best = null;
    groups.forEach(function (items, grid) {
      var cards = Array.from(grid.children).filter(isCard);
      if (cards.length > 1 && (!best || cards.length > best.cards.length)) best = {grid: grid, cards: cards};
    });
    return best;
  }

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = `
.${GRID_CLS}{display:grid !important;grid-template-columns:repeat(4,minmax(0,1fr)) !important;gap:18px !important;align-items:stretch !important;direction:rtl;max-width:100%;min-width:0}
.${GRID_CLS}>.${CARD_CLS}{box-sizing:border-box !important;width:100% !important;min-width:0 !important;max-width:100% !important;height:100%;position:relative;background:#fff;border:1px solid #e0e6df;border-radius:17px;box-shadow:0 5px 20px rgba(24,63,55,.06);overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .2s ease,border-color .2s ease,transform .2s ease}
.${GRID_CLS}>.${CARD_CLS}:hover{border-color:#b5d2c4;box-shadow:0 13px 28px rgba(24,63,55,.11);transform:translateY(-2px)}
.${GRID_CLS}>.${HIDDEN_CLS}{display:none !important}
.${GRID_CLS}>.${CARD_CLS} .cld46-photo{box-sizing:border-box;width:100% !important;max-width:100% !important;aspect-ratio:1/1 !important;height:auto !important;object-fit:contain !important;object-position:center;background:#faf6ef;display:block}
.${GRID_CLS}>.${CARD_CLS} .cld46-title{font-size:clamp(14px,1.05vw,17px) !important;font-weight:800 !important;line-height:1.65 !important;color:#173e37 !important;margin:12px 12px 8px !important;min-height:2.9em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}
.${GRID_CLS}>.${CARD_CLS} .cld46-price{color:#9d5735 !important;font-weight:850 !important;font-size:clamp(16px,1.25vw,20px) !important;line-height:1.4 !important}
.${GRID_CLS}>.${CARD_CLS} .cld46-cta{font-weight:800 !important;background:#173e37 !important;color:#fff !important;border:1px solid #173e37 !important;border-radius:10px !important;min-height:44px !important;padding:8px 12px !important;text-decoration:none !important;display:flex !important;align-items:center;justify-content:center;text-align:center}
.${GRID_CLS}>.${CARD_CLS} .cld46-cta:hover{background:#24564b !important;border-color:#24564b !important}
#${MORE_ID}{box-sizing:border-box;width:100%;direction:rtl;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 10px 28px;margin:6px auto 18px}
#${MORE_ID} .cld46-progress{margin:0;color:#657c71;font-size:14px;line-height:1.7}
#${MORE_ID} .cld46-track{display:block;width:min(380px,90%);height:6px;background:#dfeae2;border-radius:999px;overflow:hidden}
#${MORE_ID} .cld46-fill{display:block;width:0;height:100%;background:#1c594c;border-radius:inherit;transition:width .2s}
#${MORE_ID} .cld46-more-button{border:1px solid #17453b !important;background:#17453b !important;color:white !important;font:inherit;font-size:16px !important;font-weight:800 !important;padding:13px 34px !important;min-height:49px;min-width:min(280px,100%);border-radius:12px !important;cursor:pointer;box-shadow:0 8px 20px rgba(20,70,56,.1);transition:background .2s,transform .2s}
#${MORE_ID} .cld46-more-button:hover{background:#236355 !important;transform:translateY(-1px)}
#${MORE_ID} .cld46-more-button:focus-visible{outline:3px solid #cfaa73;outline-offset:3px}
#${MORE_ID} .cld46-more-button[hidden]{display:none !important}
@media(max-width:1150px){.${GRID_CLS}{grid-template-columns:repeat(3,minmax(0,1fr)) !important}}
@media(max-width:780px){.${GRID_CLS}{grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:12px !important}#${MORE_ID}{padding:17px 8px 24px}}
@media(max-width:370px){.${GRID_CLS}{gap:9px !important}.${GRID_CLS}>.${CARD_CLS}{border-radius:12px}.${GRID_CLS}>.${CARD_CLS} .cld46-title{margin:9px 9px 6px !important;font-size:13px !important}.${GRID_CLS}>.${CARD_CLS} .cld46-cta{min-height:39px !important;font-size:12px !important}}
@media(prefers-reduced-motion:reduce){.${GRID_CLS}>.${CARD_CLS}{transition:none;transform:none !important}#${MORE_ID} .cld46-fill{transition:none}}
`;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function decorate(card, index) {
    card.classList.add(CARD_CLS);
    var head = card.querySelector('[data-testid="product-name"],.product-card__title,.product-title,.product-name,h2,h3,h4');
    if (head) head.classList.add('cld46-title');
    var price = card.querySelector('.price,[data-testid*="price"],[class*="price"]');
    if (price) price.classList.add('cld46-price');
    var pics = Array.from(card.querySelectorAll('img'));
    var photo = pics.find(function (pic) {
      return !pic.closest('button') && !/(icon|logo|badge)/i.test((pic.getAttribute('alt') || '') + ' ' + (pic.getAttribute('class') || ''));
    }) || pics[0];
    if (photo) {
      photo.classList.add('cld46-photo');
      if (!photo.hasAttribute('decoding')) photo.setAttribute('decoding','async');
      // Avoid loading all product images eagerly on initial render.
      if (index >= PAGE_SIZE && !photo.hasAttribute('loading')) photo.setAttribute('loading','lazy');
    }
    card.querySelectorAll('a,button,[role="button"]').forEach(function (el) {
      var s = normalize(el.textContent || '');
      if (/^(اختر الخيارات|اختيار التفاصيل|اختر التفاصيل|عرض التفاصيل|اضف للسله|اضافه للسله|select options|add to cart|view details)$/.test(s)) el.classList.add('cld46-cta');
    });
  }

  function ensureMoreBar(grid) {
    var bar = document.getElementById(MORE_ID);
    if (bar && bar.previousElementSibling !== grid) { bar.remove(); bar = null; }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = MORE_ID;
      bar.dir = 'rtl';
      var summary = document.createElement('p');
      summary.className = 'cld46-progress';
      summary.setAttribute('aria-live','polite');
      var track = document.createElement('span');
      track.className = 'cld46-track';
      track.setAttribute('aria-hidden','true');
      var fill = document.createElement('span');
      fill.className = 'cld46-fill';
      track.appendChild(fill);
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'cld46-more-button';
      button.addEventListener('click', function () {
        // Progressively reveal more; no extra requests and no fake products.
        var oldCount = visibleCount;
        var found = findGrid();
        var total = found ? found.cards.length : 0;
        if (total < 1) return;
        visibleCount = visibleCount >= total ? PAGE_SIZE : Math.min(total, visibleCount + PAGE_SIZE);
        apply();
        if (visibleCount > oldCount) {
          var newlyVisible = found.grid.querySelectorAll(':scope > .' + CARD_CLS);
          var target = newlyVisible[oldCount];
          if (target) target.scrollIntoView({behavior:'smooth',block:'nearest'});
        }
      });
      bar.appendChild(summary); bar.appendChild(track); bar.appendChild(button);
      grid.parentElement.insertBefore(bar, grid.nextSibling);
    }
    return bar;
  }

  function updateBar(bar, total) {
    var count = Math.min(total, visibleCount);
    var rest = Math.max(total - count, 0);
    var summary = bar.querySelector('.cld46-progress');
    var fill = bar.querySelector('.cld46-fill');
    var button = bar.querySelector('button');
    var line = 'عرض ' + count + ' من ' + total + ' منتج';
    if (summary && summary.textContent !== line) summary.textContent = line;
    if (fill) fill.style.width = (total ? (count / total) * 100 : 0) + '%';
    if (button) {
      button.hidden = total <= PAGE_SIZE;
      var label = rest > 0 ? 'شاهد المزيد (' + Math.min(rest,PAGE_SIZE) + ')' : 'عرض أقل';
      if (button.textContent !== label) button.textContent = label;
      button.setAttribute('aria-label', label);
    }
    state = {active:true,loaded:total,visible:count,remaining:rest,
      message:'قائمة واحدة؛ الصواني ثم البوكسات، زر إظهار المزيد دون تعديل سلة زد.'};
  }

  function apply() {
    if (processing || !isListing()) return;
    var found = findGrid();
    if (!found || found.cards.length < 2 || !found.grid.parentElement) {
      state.message = 'نموذج المنتجات لم يكتمل تحميله بعد';
      return;
    }
    var grid = found.grid;
    var items = found.cards.map(function (card,i) {
      var title = titleOf(card);
      return {node:card, category:categoryOf(title), before:i};
    });
    items.sort(function (a,b) {return a.category-b.category || a.before-b.before;});
    processing = true;
    if (observer) observer.disconnect();
    try {
      addStyle();
      // Retire only old catalog-specific UI, not Zid controls.
      ['cld-v42-products-header','cld-v43-products-note','cld-v44-products-heading','cld-v45-catalog-heading'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.remove();
      });
      grid.classList.remove('cld-v42-grid','cld-v43-grid','cld-v44-products-grid','cld-v45-catalog-grid');
      grid.classList.add(GRID_CLS);
      grid.querySelectorAll(':scope > .cld-v45-category-heading').forEach(function (node) { node.remove(); });
      items.forEach(function (item,index) {
        var card = item.node;
        card.classList.remove('cld-v42-card','cld-v44-product-card','cld-v45-catalog-card');
        card.removeAttribute('data-cld-v42-type');
        card.style.removeProperty('order');
        decorate(card,index);
        card.classList.toggle(HIDDEN_CLS,index >= visibleCount);
        card.setAttribute('aria-hidden', index >= visibleCount ? 'true' : 'false');
        // Move only original Zid cards, keeping all links/buttons intact.
        grid.appendChild(card);
      });
      var bar = ensureMoreBar(grid);
      updateBar(bar,items.length);
    } catch (e) {
      state.message = String(e && e.message || e);
      console.warn('[CLOUDIES V46]', e);
    } finally {
      processing = false;
      reconnect();
    }
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; apply(); });
  }

  function reconnect() {
    if (observer && root && root.isConnected) observer.observe(root,{childList:true,subtree:true});
  }

  function start() {
    root = document.querySelector('main,[role="main"]') || document.body;
    observer = new MutationObserver(function (changes) {
      if (!processing && changes.some(function (m) {return m.type === 'childList';})) schedule();
    });
    schedule();
    reconnect();
    window.addEventListener('pageshow',schedule);
    window.addEventListener('popstate',schedule);
    document.addEventListener('visibilitychange',function () {if (!document.hidden) schedule();});
  }

  window.CLOUDIES_V46_PRODUCTS = {refresh:schedule,diagnose:function () {return Object.assign({},state);}};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
}

/* V51 — exact native option image mapping, package scope only */
(()=>{if(window.__CL51_PHOTOS)return;window.__CL51_PHOTOS=true;const trayPhotos=[cloudiesZidAsset("5b93f00b00d30694b183.svg"),cloudiesZidAsset("fef1afe2408a1a2cb482.svg"),cloudiesZidAsset("594672b4fbe994584916.svg"),cloudiesZidAsset("57d0a2317a6cd248e3c5.svg")];const vasePhotos={"V2": cloudiesZidAsset("08e05c7a18c88d3b0773.svg"), "V3": cloudiesZidAsset("03249aef33ef475e67f1.svg"), "V4": cloudiesZidAsset("a7eba4212a2925e78e44.svg"), "V5": cloudiesZidAsset("0a79b3907d0cee334de3.svg"), "V6": cloudiesZidAsset("f39fb3fcc4122a58c5d9.svg"), "V7": cloudiesZidAsset("61d160b6cb7c110cf0d4.svg"), "V8": cloudiesZidAsset("5a79e28a2f98a8bc3303.svg"), "V9": cloudiesZidAsset("2395a71eaa097a5cb153.svg"), "V10": cloudiesZidAsset("7f73c72f14da9b17bbeb.svg"), "V11": cloudiesZidAsset("c2d2b3e12f6c14daa079.svg"), "V12": cloudiesZidAsset("c6a8b2e45ce9ebb65b36.svg")};
const zf=window.__CLOUDIES_ZAFFA_V57_IMAGES__;
const n=x=>String(x||'').normalize('NFKC').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064b-\u065f]/g,'');
function scan(){const f=document.querySelector('#product-form');if(!f||!/^\/products\//.test(location.pathname)||!/باقه|بكج|باكج/.test(n(document.querySelector('main h1,h1')?.textContent)))return;
 for(const field of f.querySelectorAll('.custom-field')){const name=n(field.querySelector('.custom-field__label,.custom-field__title')?.textContent);const map=/زفه/.test(name)?zf:/فاز/.test(name)?vasePhotos:null;if(!map||/رسوم|تكرار|تفاصيل كميات/.test(name))continue;
 for(const row of field.querySelectorAll('.custom-field__option')){if(row.querySelector('.cl51-native-photo'))continue;const txt=n(row.textContent);const code=Object.keys(map).find(k=>new RegExp('(?:^|[^A-Z0-9])'+k+'(?:$|[^A-Z0-9])','i').test(txt));if(!code||!map[code])continue;const img=document.createElement('img');img.className='cl51-native-photo';img.alt=code;img.src=map[code];img.loading='lazy';row.append(img);}}
 for(const menu of f.querySelectorAll('.cloudies-ms')){const name=n(menu.querySelector('.cloudies-ms__title')?.textContent);const map=/زفه/.test(name)?zf:/فاز/.test(name)?vasePhotos:null;if(!map)continue;
 for(const row of menu.querySelectorAll('.cloudies-ms__option')){if(row.querySelector('.cl51-native-photo'))continue;const txt=n(row.querySelector('.cloudies-ms__option-text')?.textContent||row.textContent);const code=Object.keys(map).find(k=>new RegExp('(?:^|[^A-Z0-9])'+k+'(?:$|[^A-Z0-9])','i').test(txt));if(!code)continue;const img=document.createElement('img');img.className='cl51-native-photo';img.alt=code;img.src=map[code];img.loading='lazy';(row.querySelector('.cloudies-ms__option-main')||row).prepend(img);}}
 // Reuse original shape picker image library for fields already configured in Zid; no fabricated choices.
}
const boot=()=>{scan();let i=0;const t=setInterval(()=>{scan();if(++i>=24)clearInterval(t)},450)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();})();


(() => {
  "use strict";

  const products = new Map([
    ["صواني-ضيافة-كلاوديز-كيلو", 2]
  ]);
  const catalogue = [
  [
    "شوكولاتة مكشوفة VIP",
    "VIP Unwrapped Chocolates",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة مغلّفة",
    "Wrapped Chocolates",
    200,
    300,
    "chocolate"
  ],
  [
    "بقلاوة مغطّسة (بني)",
    "Coated Baklava (Brown)",
    170,
    255,
    "sweet"
  ],
  [
    "بقلاوة مغطّسة (أبيض)",
    "Coated Baklava (White)",
    170,
    255,
    "sweet"
  ],
  [
    "بقلاوة مغطّسة (أبيض + بني)",
    "Coated Baklava (White and Brown)",
    170,
    255,
    "sweet"
  ],
  [
    "بقلاوة مغطّسة (أبيض + بني + أصفر + وردي)",
    "Coated Baklava (White, Brown, Yellow and Pink)",
    170,
    255,
    "sweet"
  ],
  [
    "حلقوم",
    "Turkish Delight",
    170,
    255,
    "sweet"
  ],
  [
    "جلاش بالتمر (بني)",
    "Date Phyllo (Brown)",
    170,
    255,
    "sweet"
  ],
  [
    "جلاش بالتمر (بني + أبيض)",
    "Date Phyllo (Brown and White)",
    170,
    255,
    "sweet"
  ],
  [
    "تشيز جلاش",
    "Cheese Phyllo",
    170,
    255,
    "sweet"
  ],
  [
    "تمر محشي",
    "Stuffed Dates",
    150,
    225,
    "sweet"
  ],
  [
    "تمرية VIP",
    "VIP Tamriya",
    150,
    225,
    "sweet"
  ],
  [
    "معمول",
    "Maamoul",
    150,
    225,
    "sweet"
  ],
  [
    "غريبة",
    "Ghraybeh",
    150,
    225,
    "sweet"
  ],
  [
    "شوكولاتة فواكه (ليمون + رمان + مانجو + شوكوتوت)",
    "Fruit Chocolates (Lemon, Pomegranate, Mango and Choco Berry)",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة ريش (بني)",
    "Feather Chocolates (Brown)",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة ريش (أبيض)",
    "Feather Chocolates (White)",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة صدف (بني)",
    "Shell Chocolates (Brown)",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة صدف (أبيض)",
    "Shell Chocolates (White)",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة مكشوفة بطباعة أسماء (دائري)",
    "Round Unwrapped Chocolates with Printed Names",
    230,
    345,
    "chocolate"
  ],
  [
    "شوكولاتة مغلّفة بطباعة أسماء (مربع)",
    "Square Wrapped Chocolates with Printed Names",
    250,
    375,
    "chocolate"
  ],
  [
    "شوكولاتة مغلّفة بطباعة أسماء (دائري)",
    "Round Wrapped Chocolates with Printed Names",
    250,
    375,
    "chocolate"
  ],
  [
    "بيتي فور حالي",
    "Sweet Petits Fours",
    150,
    225,
    "sweet"
  ],
  [
    "شوكلت الرمان",
    "Pomegranate Chocolates",
    250,
    375,
    "chocolate"
  ],
  [
    "توت فرش",
    "Fresh Berries",
    300,
    450,
    "sweet"
  ],
  [
    "كب كيك",
    "Cupcakes",
    250,
    375,
    "sweet"
  ],
  [
    "تارت تشيز",
    "Cheese Tart",
    250,
    375,
    "sweet"
  ],
  [
    "فطاير فرنسية",
    "French Pastries",
    170,
    255,
    "savory"
  ],
  [
    "تورتيلا",
    "Tortilla Bites",
    170,
    255,
    "savory"
  ],
  [
    "مسخّن",
    "Musakhan",
    170,
    255,
    "savory"
  ],
  [
    "كبة مفتوحة",
    "Open Kibbeh",
    170,
    255,
    "savory"
  ],
  [
    "كبة شامية",
    "Levantine Kibbeh",
    170,
    255,
    "savory"
  ],
  [
    "سوشي VIP",
    "VIP Sushi",
    170,
    255,
    "savory"
  ],
  [
    "ميني ورق عنب + ملفوف",
    "Mini Stuffed Grape and Cabbage Leaves",
    170,
    255,
    "savory"
  ],
  [
    "ميني محاشي مشكلة VIP",
    "VIP Assorted Mini Stuffed Vegetables",
    170,
    255,
    "savory"
  ],
  [
    "مقليات",
    "Fried Bites",
    170,
    255,
    "savory"
  ],
  [
    "ميني موالح بساكيت VIP",
    "VIP Mini Savory Bites in Sachets",
    120,
    180,
    "savory"
  ]
];
  const groups = {
    all: ["الكل", "All"],
    chocolate: ["الشوكولاتة", "Chocolates"],
    sweet: ["الحلى", "Sweets"],
    savory: ["الموالح", "Savory"]
  };

  function pathSlug() {
    try {
      const match = location.pathname.match(/\/products\/([^/]+)\/?$/);
      return match ? decodeURIComponent(match[1]) : "";
    } catch {
      return "";
    }
  }

  const priceColumn = products.get(pathSlug());
  if (!priceColumn || document.getElementById("cloudies-trays-style")) return;

  const lang = document.documentElement.lang.startsWith("en") ? 1 : 0;
  const strings = lang ? {
    title: "Choose your tray variety", search: "Search varieties", empty: "No varieties found", available: "varieties"
  } : {
    title: "اختر صنف الصينية", search: "ابحث عن صنف", empty: "مفيش أصناف مطابقة للبحث", available: "صنف"
  };
  const money = new Intl.NumberFormat(lang ? "en-SA" : "ar-SA", {
    style: "currency", currency: "SAR", currencyDisplay: "code", maximumFractionDigits: 0
  });
  const normalize = value => String(value || "").normalize("NFKC").toLowerCase()
    .replace(/[\u064b-\u065f\u0640\u200b-\u200f\u202a-\u202e]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, "");
  const byLabel = new Map(catalogue.flatMap(row => row.slice(0, 2).map(name => [normalize(name), row])));

  function element(tag, className, label) {
    const node = document.createElement(tag);
    node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  const style = element("style", "");
  style.id = "cloudies-trays-style";
  style.textContent = `
    .cloudies-trays-tools{background:#fcf8f4;border:1px solid #e8d9ce;border-radius:14px;margin-block:12px;padding:14px;color:#392e28}
    .cloudies-trays-title{display:block;margin-block-end:8px;font-size:1.05rem}
    .cloudies-trays-search{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid #d8c6b8;border-radius:8px;background:white;color:#392e28;font:inherit}
    .cloudies-trays-filters{display:flex;flex-wrap:wrap;gap:6px;margin-block:9px}
    .cloudies-trays-filter{border:1px solid #d8c6b8;border-radius:20px;padding:3px 11px;color:#543d31;background:white;font:inherit;cursor:pointer}
    .cloudies-trays-filter[aria-pressed=true]{background:#684836;color:white;border-color:#684836}
    .cloudies-trays-price{display:inline-block;font-size:.82rem;font-weight:700;color:#5d3d2f;background:#f7e9dd;border-radius:7px;padding:2px 6px;margin-inline:5px;white-space:nowrap;pointer-events:none}
    .cloudies-trays-tools .cloudies-trays-status{display:block;font-size:.82rem;margin:0}
    .cloudies-trays-filtered{display:none!important}
  `;
  document.head.append(style);

  let currentGroup;
  let tools;
  let search = "";
  let category = "all";
  let scheduled = false;

  function matchesOption(option) {
    const hints = ["aria-label", "title", "data-option-value"].map(key => option.getAttribute(key));
    option.querySelectorAll("input,button,label,img").forEach(node => {
      hints.push(node.getAttribute("aria-label"), node.getAttribute("title"), node.getAttribute("alt"));
      if (node.matches("label,button")) hints.push(node.textContent);
    });
    const content = option.cloneNode(true);
    content.querySelectorAll(".cloudies-trays-price").forEach(node => node.remove());
    hints.push(content.textContent);
    const found = new Set(hints.map(normalize).map(name => byLabel.get(name)).filter(Boolean));
    return found.size === 1 ? found.values().next().value : undefined;
  }

  function renderFilters() {
    tools = element("section", "cloudies-trays-tools");
    tools.dir = lang ? "ltr" : "rtl";
    const input = element("input", "cloudies-trays-search");
    input.type = "search";
    input.placeholder = strings.search;
    input.setAttribute("aria-label", strings.search);
    input.value = search;
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") event.preventDefault();
    });
    input.addEventListener("input", () => { search = input.value; scan(); });
    const filters = element("div", "cloudies-trays-filters");
    for (const [key, labels] of Object.entries(groups)) {
      const button = element("button", "cloudies-trays-filter", labels[lang]);
      button.type = "button";
      button.dataset.category = key;
      button.addEventListener("click", () => { category = key; scan(); });
      filters.append(button);
    }
    const status = element("output", "cloudies-trays-status");
    status.setAttribute("aria-live", "polite");
    tools.append(element("strong", "cloudies-trays-title", strings.title), input, filters, status);
    currentGroup.before(tools);
  }

  function scan() {
    const root = document.querySelector("#product-form #product-variants-options, #product-form .product-variants-options, #product-form [data-product-variants]");
    const group = [...(root?.querySelectorAll(".product-options__group") || [])].find(node =>
      ["صنف الصينية", "Tray Variety"].some(label =>
        normalize(node.querySelector(".product-options__label")?.textContent).includes(normalize(label))));
    const items = [...(group?.querySelectorAll(".product-options__item") || [])];
    const mapped = items.map(node => [node, matchesOption(node)]);
    const distinct = new Set(mapped.map(([, row]) => row).filter(Boolean));

    if (!group || mapped.length !== catalogue.length || distinct.size !== catalogue.length) {
      tools?.remove();
      currentGroup?.querySelectorAll(".cloudies-trays-price").forEach(node => node.remove());
      currentGroup?.querySelectorAll(".cloudies-trays-filtered").forEach(node => node.classList.remove("cloudies-trays-filtered"));
      currentGroup = undefined;
      return;
    }
    if (group !== currentGroup || !tools?.isConnected) {
      tools?.remove();
      currentGroup = group;
      renderFilters();
    }

    const term = normalize(search);
    let count = 0;
    for (const [node, row] of mapped) {
      const show = (category === "all" || category === row[4]) &&
        (!term || row.slice(0, 2).some(name => normalize(name).includes(term)));
      node.classList.toggle("cloudies-trays-filtered", !show);
      if (show) count += 1;
      const label = money.format(row[priceColumn]);
      let price = node.querySelector(".cloudies-trays-price");
      if (!price) {
        price = element("span", "cloudies-trays-price");
        node.append(price);
      }
      if (price.textContent !== label) price.textContent = label;
    }
    for (const button of tools.querySelectorAll("[data-category]")) {
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    }
    const status = tools.querySelector("output");
    const summary = count ? `${count} ${strings.available}` : strings.empty;
    if (status.textContent !== summary) status.textContent = summary;
  }

  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; scan(); });
  });
  function start() {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    scan();
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();





;
(() => {
  "use strict";
  const slugs = ["صواني-ضيافة-كلاوديز-كيلو", "صواني-ضيافة-كلاوديز-كيلو-ونصف"];
  const encodedSlug = location.pathname.match(/\/products\/([^/]+)\/?$/)?.[1];
  if (!encodedSlug) return;
  let slug;
  try { slug = decodeURIComponent(encodedSlug); } catch { return; }
  const size = slug === "صواني-ضيافة-كلاوديز-كيلو-ونص" ? 1 : slugs.indexOf(slug);
  if (size < 0 || window.cloudiesKiloMenusV1) return;
  const large = size === 1;
  window.cloudiesKiloMenusV1 = true;

  const catalogue = [["شوكولاتة مكشوفة VIP", "VIP Unwrapped Chocolates", 230, 345, "chocolate", cloudiesZidAsset("6f02f6273a17a82b7c51.svg")], ["شوكولاتة مغلّفة", "Wrapped Chocolates", 200, 300, "chocolate", cloudiesZidAsset("cb45f7b6175f584f7e65.svg")], ["بقلاوة مغطّسة (بني)", "Coated Baklava (Brown)", 170, 255, "sweet", cloudiesZidAsset("4e4c10850170948aea53.svg")], ["بقلاوة مغطّسة (أبيض)", "Coated Baklava (White)", 170, 255, "sweet", cloudiesZidAsset("0982bbc4e29e7404225a.svg")], ["بقلاوة مغطّسة (أبيض + بني)", "Coated Baklava (White and Brown)", 170, 255, "sweet", cloudiesZidAsset("8c686e61c9243380f26a.svg")], ["بقلاوة مغطّسة (أبيض + بني + أصفر + وردي)", "Coated Baklava (White, Brown, Yellow and Pink)", 170, 255, "sweet", cloudiesZidAsset("bdb3b706222d66b3fb4a.svg")], ["حلقوم", "Turkish Delight", 170, 255, "sweet", cloudiesZidAsset("84bf5dac44b6806e7059.svg")], ["جلاش بالتمر (بني)", "Date Phyllo (Brown)", 170, 255, "sweet", cloudiesZidAsset("f42c48c727801e2e160b.svg")], ["جلاش بالتمر (بني + أبيض)", "Date Phyllo (Brown and White)", 170, 255, "sweet", cloudiesZidAsset("5c1048c67ea13b3cacc7.svg")], ["تشيز جلاش", "Cheese Phyllo", 170, 255, "sweet", cloudiesZidAsset("d5a4a6865d5de2d145d9.svg")], ["تمر محشي", "Stuffed Dates", 150, 225, "sweet", cloudiesZidAsset("5ea43cbd85363a505b69.svg")], ["تمرية VIP", "VIP Tamriya", 150, 225, "sweet", cloudiesZidAsset("2ca762c7264ddc867da8.svg")], ["معمول", "Maamoul", 150, 225, "sweet", cloudiesZidAsset("acba1485db2229d7b5ff.svg")], ["غريبة", "Ghraybeh", 150, 225, "sweet", cloudiesZidAsset("04da59b99fb2a5a68f70.svg")], ["شوكولاتة فواكه (ليمون + رمان + مانجو + شوكوتوت)", "Fruit Chocolates (Lemon, Pomegranate, Mango and Choco Berry)", 230, 345, "chocolate", cloudiesZidAsset("3dcdeb7d11f679e96f20.svg")], ["شوكولاتة ريش (بني)", "Feather Chocolates (Brown)", 230, 345, "chocolate", cloudiesZidAsset("469811054d429bfff40a.svg")], ["شوكولاتة ريش (أبيض)", "Feather Chocolates (White)", 230, 345, "chocolate", cloudiesZidAsset("97f50633b9aca1d53024.svg")], ["شوكولاتة صدف (بني)", "Shell Chocolates (Brown)", 230, 345, "chocolate", cloudiesZidAsset("a9ddc9c498054d72326c.svg")], ["شوكولاتة صدف (أبيض)", "Shell Chocolates (White)", 230, 345, "chocolate", cloudiesZidAsset("55da5e3993befcb2b8e3.svg")], ["شوكولاتة مكشوفة بطباعة أسماء (دائري)", "Round Unwrapped Chocolates with Printed Names", 230, 345, "chocolate", cloudiesZidAsset("2ea839e3778c5d498ff0.svg")], ["شوكولاتة مغلّفة بطباعة أسماء (مربع)", "Square Wrapped Chocolates with Printed Names", 250, 375, "chocolate", cloudiesZidAsset("bc071e609d1c1533ed7d.svg")], ["شوكولاتة مغلّفة بطباعة أسماء (دائري)", "Round Wrapped Chocolates with Printed Names", 250, 375, "chocolate", cloudiesZidAsset("1c8ff9d382b000d05cb5.svg")], ["بيتي فور حالي", "Sweet Petits Fours", 150, 225, "sweet", cloudiesZidAsset("02bd075dc178b47566d5.svg")], ["شوكلت الرمان", "Pomegranate Chocolates", 250, 375, "chocolate", cloudiesZidAsset("bdea53125718f86dcb4f.svg")], ["توت فرش", "Fresh Berries", 300, 450, "sweet", cloudiesZidAsset("c8f5ac8c40cf6a0c6cb6.svg")], ["كب كيك", "Cupcakes", 250, 375, "sweet", cloudiesZidAsset("a521e804337893c83241.svg")], ["تارت تشيز", "Cheese Tart", 250, 375, "sweet", cloudiesZidAsset("0f0e4887055995084a44.svg")], ["فطاير فرنسية", "French Pastries", 170, 255, "savory", cloudiesZidAsset("11d7861b9ef97dfe9659.svg")], ["تورتيلا", "Tortilla Bites", 170, 255, "savory", cloudiesZidAsset("c584cf53f0ae6d38ad26.svg")], ["مسخّن", "Musakhan", 170, 255, "savory", cloudiesZidAsset("a4ed4af8500661058928.svg")], ["كبة مفتوحة", "Open Kibbeh", 170, 255, "savory", cloudiesZidAsset("e8cb44c5b82c8a20ec8d.svg")], ["كبة شامية", "Levantine Kibbeh", 170, 255, "savory", cloudiesZidAsset("9e2f7dc68689d314d3b3.svg")], ["سوشي VIP", "VIP Sushi", 170, 255, "savory", cloudiesZidAsset("4c5d62031864d7870cf2.svg")], ["ميني ورق عنب + ملفوف", "Mini Stuffed Grape and Cabbage Leaves", 170, 255, "savory", cloudiesZidAsset("b4b8453cae2fc59d2122.svg")], ["ميني محاشي مشكلة VIP", "VIP Assorted Mini Stuffed Vegetables", 170, 255, "savory", cloudiesZidAsset("487e0194334806a541ba.svg")], ["مقليات", "Fried Bites", 170, 255, "savory", cloudiesZidAsset("74bc7665b3f05d30a177.svg")], ["ميني موالح بساكيت VIP", "VIP Mini Savory Bites in Sachets", 120, 180, "savory", cloudiesZidAsset("869a42e9b98328286d0d.svg")]];
  const english = document.documentElement.lang.startsWith("en");
  const t = (ar, en) => english ? en : ar;
  const number = new Intl.NumberFormat(english ? "en-SA" : "ar-SA", { maximumFractionDigits: 2 });
  const money = n => `${number.format(n)} ${t("ر.س", "SAR")}`;
  const normalize = text => String(text ?? "").normalize("NFKC").toLowerCase()
    .replace(/[\u064b-\u065f\u0640\u200b-\u200f\u202a-\u202e]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, "");
  const aliases = new Map(catalogue.flatMap(row => row.slice(0, 2).map(label => [normalize(label), row])));
  aliases.set(normalize("بيتي فور الحالى"), catalogue.find(row => row[0] === "بيتي فور حالي"));
  const headings = [
    ["chocolate", "الشوكولاتة", "Chocolates"],
    ["sweet", "الحلى", "Sweets"], ["savory", "الموالح", "Savory"]
  ];
  const state = { form: null, select: null, board: null, cards: [], query: "", scheduled: false, quantities: new Map(), busy: false, pending: null };
  let remote = new Map();

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function amount(value) {
    if (value && typeof value === "object") value = value.amount ?? value.value ?? value.price;
    if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? value : null;
    if (typeof value !== "string") return null;
    const cleaned = value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
      .replace(/[٬,]/g, "").replace(/٫/g, ".").replace(/[^\d.-]/g, "");
    return /^\d+(\.\d+)?$/.test(cleaned) ? Number(cleaned) : null;
  }

  function variantPrice(variant) {
    for (const field of ["sale_price", "final_price"]) {
      const value = amount(variant[field]);
      if (value > 0) return value;
    }
    return amount(variant.price);
  }

  function variantPhoto(variant) {
    for (const media of [variant.images?.[0], variant.media?.[0], variant.image]) {
      const src = typeof media === "string" ? media :
        media?.image?.full_size || media?.full_size || media?.url || media?.src;
      if (typeof src === "string" && /^https:\/\//i.test(src)) return src;
    }
    return "";
  }

  function variantRow(variant) {
    const name = variant.name ?? variant.title;
    const labels = typeof name === "string" ? [name] : Object.values(name || {});
    const matches = new Set(labels.flatMap(label => typeof label === "string" ?
      [label, label.split(/\s[-–—]\s/).at(-1)].map(v => aliases.get(normalize(v))) : []).filter(Boolean));
    return matches.size === 1 ? [...matches][0] : undefined;
  }

  async function fetchVariants() {
    try {
      const response = await fetch("/api/v1/products/" + encodeURIComponent(slug), {
        credentials: "same-origin", cache: large ? "no-store" : "default", headers: { Accept: "application/json" }
      });
      if (!response.ok) return;
      const body = await response.json();
      const candidates = [body?.data?.product, body?.data?.data?.product, body?.data?.data,
        body?.data, body?.product, body];
      const product = candidates.find(item => Array.isArray(item?.variants));
      if (!product) return;
      const records = new Map(), ambiguous = new Set();
      for (const variant of product.variants) {
        const row = variantRow(variant);
        if (!row || ambiguous.has(row)) continue;
        if (records.has(row)) { records.delete(row); ambiguous.add(row); continue; }
        records.set(row, { id: String(variant.id || ""), sku: String(variant.sku || ""), limit: Number(variant.purchase_restrictions?.max_quantity_per_cart), price: variantPrice(variant), photo: variantPhoto(variant) });
      }
      const cover = variantPhoto(product);
      const counts = new Map();
      for (const record of records.values()) {
        if (record.photo) counts.set(record.photo, (counts.get(record.photo) || 0) + 1);
      }
      for (const record of records.values()) {
        if (record.photo === cover || counts.get(record.photo) > 1) record.photo = "";
      }
      remote = records;
      return true;
    } catch {
      // Keep the native product form and disclose when the price could not be verified.
    } finally {
      refresh();
    }
  }

  function quantityField() {
    return state.form?.querySelector("#product-quantity, input[name='quantity']");
  }

  function selectedRow() {
    return aliases.get(normalize(state.select?.selectedOptions?.[0]?.textContent));
  }

  function selectCard(card) {
    if (card.value === state.select.value) return;
    state.select.value = card.value;
    state.select.dispatchEvent(new Event("input", { bubbles: true }));
    state.select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function quantityBounds(field) {
    const minimum = Number(field?.min);
    const maximum = Number(field?.max);
    const min = Number.isInteger(minimum) && minimum > 0 ? minimum : 1;
    const max = Number.isInteger(maximum) && maximum >= min ? maximum : Number.MAX_SAFE_INTEGER;
    return { min, max };
  }

  function cardLimit(row) {
    const limit = remote.get(row)?.limit;
    return Number.isInteger(limit) && limit > 0 ? limit : Number.MAX_SAFE_INTEGER;
  }

  function livePrice(row) {
    const live = remote.get(row)?.price;
    return large ? row[3] : live > 0 ? live : row[2];
  }

  function quantityFor(row) {
    return state.quantities.get(row) || 0;
  }

  function changeQuantity(card, delta) {
    if (state.busy || card.option.disabled) return;
    const count = Math.min(cardLimit(card.row), Math.max(0, quantityFor(card.row) + delta));
    if (count) state.quantities.set(card.row, count);
    else state.quantities.delete(card.row);
    refresh();
  }

  function cartClient() {
    const modern = window.zid?.cart;
    const legacy = window.zid?.store?.cart;
    const read = typeof modern?.get === "function" ? () => modern.get() :
      typeof legacy?.fetch === "function" ? () => legacy.fetch() : null;
    if (!read) return null;
    const hasCustomFields = state.form.querySelector(".custom-field,.custom-fields,[name^='custom_fields']");
    if (large && !hasCustomFields) {
      if (typeof modern?.addProduct === "function") {
        return { read, direct: true, add: (record, quantity) => modern.addProduct({ product_id: record.id, quantity }) };
      }
      if (typeof legacy?.addProduct === "function") {
        return { read, direct: true, add: (record, quantity) => legacy.addProduct({ productId: record.id, quantity }) };
      }
      return null;
    }
    if (typeof legacy?.addProduct === "function") {
      return { read, add: () => legacy.addProduct({ formId: "product-form" }) };
    }
    if (typeof modern?.addProduct !== "function") return null;
    // Use the native buy button when there are custom fields to serialize.
    const buy = state.form.querySelector('[data-add-to-cart-form="product-form"],button[type="submit"],.add-to-cart-button');
    if (hasCustomFields) {
      if (!buy) return null;
      return { read, add: () => {
        if (buy.disabled) throw new Error("Native order details are incomplete.");
        state.forwardingNative = true;
        try { buy.click(); } finally { state.forwardingNative = false; }
      } };
    }
    return { read, add: (record, quantity) => modern.addProduct({ product_id: record.id, quantity }) };
  }

  function cartQuantity(raw, record) {
    const arrays = [raw, raw?.products, raw?.items, raw?.cart?.products, raw?.cart?.items,
      raw?.data?.products, raw?.data?.items, raw?.data?.cart?.products, raw?.data?.cart?.items,
      raw?.data?.data?.cart?.products, raw?.data?.data?.products, raw?.data?.data?.items];
    const items = arrays.find(Array.isArray);
    if (!items) return null;
    let quantity = 0;
    for (const item of items) {
      const ids = [item.variant_id, item.product_id, item.variant?.id, item.selected_product?.id,
        item.product?.selected_product?.id, item.product?.variant?.id, item.product?.id].filter(Boolean);
      const skus = [item.sku, item.variant?.sku, item.product?.sku, item.selected_product?.sku,
        item.product?.selected_product?.sku].filter(Boolean);
      if (!ids.length && !skus.length) return null;
      if (ids.map(String).includes(record.id) || (record.sku && skus.map(String).includes(record.sku))) {
        const count = Number(item.quantity);
        if (!Number.isInteger(count) || count < 0) return null;
        quantity += count;
      }
    }
    return quantity;
  }

  function nativeVariantId() {
    const input = state.form.querySelector("#product-id, input[name='product_id']");
    return String(input?.value || new URL(location.href).searchParams.get("pid") || "");
  }

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function prepareVariant(card, record, count) {
    selectCard(card);
    for (let attempt = 0; attempt < 20 && nativeVariantId() !== record.id; attempt++) await delay(100);
    if (nativeVariantId() !== record.id) return false;
    const field = quantityField();
    if (!field || field.disabled || field.readOnly || state.form.checkValidity?.() === false ||
      count < quantityBounds(field).min || count > quantityBounds(field).max) return false;
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    if (set) set.call(field, String(count)); else field.value = String(count);
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
    return Number(field.value) === count && nativeVariantId() === record.id;
  }

  function notice(text) {
    if (state.status) state.status.textContent = text;
  }

  function confirmPending(quantity) {
    const item = state.pending;
    if (!item || quantity === null || quantity < item.before + item.count) return false;
    state.quantities.delete(item.row);
    state.pending = null;
    return true;
  }

  async function addSelected() {
    if (state.busy || !state.quantities.size) return;
    const client = cartClient();
    if (!client) {
      notice(t("تعذر الاتصال بسلة زد. حدّث الصفحة وحاول مرة أخرى.", "Could not connect to the Zid cart. Reload and try again."));
      return;
    }
    const rejected = [];
    let completed = 0;
    state.busy = true;
    refresh();
    try {
      if (large && !await fetchVariants()) {
        notice(t("تعذر تحميل أسعار زد. أعد المحاولة بعد قليل.", "Could not load Zid prices. Try again shortly."));
        return;
      }
      if (state.pending) {
        const count = cartQuantity(await client.read(), state.pending.record);
        if (!confirmPending(count)) {
          notice(t("راجع السلة قبل إعادة المحاولة حتى لا يتكرر الصنف.", "Check your cart before trying again to avoid adding a duplicate."));
          return;
        }
        completed++;
      }
      for (const [row, count] of [...state.quantities]) {
        const record = remote.get(row);
        const name = row[english ? 1 : 0];
        const card = state.cards.find(entry => entry.row === row);
        if (!record?.id || !(record.price > 0) || (large && record.price !== row[3])) {
          rejected.push(large ? name + t(" (سعر زد يحتاج مراجعة)", " (verify the Zid price)") : name);
          continue;
        }
        if (!card || card.option.disabled) {
          rejected.push(large ? name + t(" (تحقق من إعدادات الصنف)", " (verify variant settings)") : name);
          continue;
        }
        notice(t("جاري إضافة ", "Adding ") + name);
        const before = cartQuantity(await client.read(), record);
        if (large && before === null) throw new Error("Could not read cart items.");
        if (before === null || (!client.direct && !await prepareVariant(card, record, count))) {
          rejected.push(large ? name + t(" (راجع بيانات الطلب)", " (check order details)") : name);
          continue;
        }
        if (large && before + count > cardLimit(row)) {
          rejected.push(name + t(" (الكمية تتجاوز الحد المسموح)", " (quantity exceeds the cart limit)"));
          continue;
        }
        state.pending = { row, record, before, count };
        try { await client.add(record, count); } catch { /* A timeout can follow a successful add. Check the cart. */ }
        let confirmed = false;
        for (let attempt = 0; attempt < 8 && !confirmed; attempt++) {
          if (attempt) await delay(350);
          try { confirmed = confirmPending(cartQuantity(await client.read(), record)); } catch { /* Retry the read only. */ }
        }
        if (!confirmed) throw new Error("Unverified cart update.");
        completed++;
      }
      const result = completed ? t("تمت الإضافة للسلة.", "Added to cart.") : "";
      const problem = large ? t(" تعذرت إضافة: ", " Could not add: ") :
        t(" راجع سعر البيع والكمية في زد للأصناف المتبقية: ", " Check the Zid selling price and quantity for the remaining varieties: ");
      const details = rejected.length ? problem + rejected.join(t("، ", ", ")) : "";
      notice((result + details).trim());
    } catch {
      notice(t("راجع السلة قبل إعادة المحاولة. الأصناف التي تأكدت إضافتها اتشالت من التحديد.", "Check your cart before trying again. Confirmed items were cleared from your selection."));
    } finally {
      state.busy = false;
      refresh();
    }
  }

  function refresh() {
    if (!state.board?.isConnected) return;
    const query = normalize(state.query);
    let visibleCount = 0;
    const visibleByGroup = new Map();
    let units = 0;
    let subtotal = 0;
    for (const card of state.cards) {
      const { row, item, choose, price, image, caption, minus, plus, countLabel, total } = card;
      const record = remote.get(row);
      const quantity = quantityFor(row);
      const unit = livePrice(row);
      const hasPhoto = record?.photo && card.failedPhoto !== record.photo;
      const src = hasPhoto ? record.photo : row[5];
      const shown = money(unit);
      if (price.textContent !== shown) price.textContent = shown;
      if (image.getAttribute("src") !== src) image.src = src;
      const photoLabel = hasPhoto ? "" : t("صورة توضيحية", "Illustrative image");
      if (caption.textContent !== photoLabel) caption.textContent = photoLabel;
      image.alt = hasPhoto ? row[english ? 1 : 0] : t("صورة توضيحية لصنف ", "Illustration of ") + row[english ? 1 : 0];
      choose.setAttribute("aria-pressed", String(quantity > 0));
      item.classList.toggle("selected", quantity > 0);
      const visible = !query || row.slice(0, 2).some(name => normalize(name).includes(query));
      item.hidden = !visible;
      if (visible) {
        visibleCount++;
        visibleByGroup.set(row[4], (visibleByGroup.get(row[4]) || 0) + 1);
      }
      choose.disabled = state.busy || card.option.disabled;
      minus.disabled = state.busy || quantity === 0;
      plus.disabled = state.busy || card.option.disabled || quantity >= cardLimit(row);
      const unitsText = number.format(quantity);
      if (countLabel.textContent !== unitsText) countLabel.textContent = unitsText;
      const line = quantity ? money(quantity * unit) : "";
      if (total.textContent !== line) total.textContent = line;
      units += quantity;
      subtotal += quantity * unit;
    }
    for (const [key, menu] of state.menus) {
      const matching = visibleByGroup.get(key) || 0;
      menu.details.hidden = !matching;
      if (menu.count.textContent !== number.format(matching)) menu.count.textContent = number.format(matching);
    }
    state.empty.hidden = visibleCount > 0;
    state.add.disabled = state.busy || !units;
    const summary = t("الصواني ", "Trays ") + number.format(units) + " · " + money(subtotal);
    if (state.summary.textContent !== summary) state.summary.textContent = summary;
  }

  function makeCard(row, option) {
    const item = el("article", "cl-tray-card");
    const choose = el("button", "cl-tray-choose");
    choose.type = "button";
    const photo = el("span", "cl-tray-photo");
    const image = el("img", "");
    image.loading = "lazy";
    const caption = el("span", "cl-tray-caption");
    photo.append(image, caption);
    const text = el("span", "cl-tray-label");
    const price = el("span", "cl-tray-price");
    text.append(el("strong", "", row[english ? 1 : 0]), price);
    choose.append(photo, text);
    const counter = el("div", "cl-tray-count");
    const minus = el("button", "", "−"), plus = el("button", "", "+");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label", t("تقليل عدد الصواني", "Decrease tray count"));
    plus.setAttribute("aria-label", t("زيادة عدد الصواني", "Increase tray count"));
    const countLabel = el("output", "");
    const total = el("output", "cl-tray-total");
    counter.append(minus, countLabel, plus, total);
    item.append(choose, counter);
    const card = { row, option, value: option.value, item, choose, price, image, caption, counter, minus, plus, countLabel, total };
    image.addEventListener("error", () => {
      const src = image.getAttribute("src");
      if (src !== row[5]) {
        card.failedPhoto = src;
        refresh();
      }
    });
    choose.disabled = option.disabled;
    choose.addEventListener("click", () => changeQuantity(card, quantityFor(row) ? -quantityFor(row) : 1));
    minus.addEventListener("click", () => changeQuantity(card, -1));
    plus.addEventListener("click", () => changeQuantity(card, 1));
    return card;
  }

  function mount(form, select, group, options) {
    state.board?.remove();
    state.form = form;
    state.select = select;
    const board = state.board = el("section", "cl-tray-board");
    board.dir = english ? "ltr" : "rtl";
    const title = el("h2", "", large ? t("اختر صواني الضيافة – كيلو ونصف", "Choose your 1.5 kg serving trays") :
      t("اختر صواني الضيافة – كيلو", "Choose your 1 kg serving trays"));
    const info = el("p", "", t("اختَر الأصناف والكميات، ثم أضفها للسلة معًا.", "Choose your varieties and quantities, then add them together."));
    const input = el("input", "cl-tray-search");
    input.type = "search";
    input.placeholder = t("ابحث عن صنف", "Search varieties");
    input.setAttribute("aria-label", input.placeholder);
    input.value = state.query;
    input.addEventListener("keydown", event => { if (event.key === "Enter") event.preventDefault(); });
    const groupLists = el("div", "cl-tray-group-lists");
    state.cards = options.map(([option, row]) => makeCard(row, option));
    state.menus = new Map();
    for (const [key, ar, en] of headings) {
      const details = el("details", "cl-tray-menu");
      details.open = key === "chocolate";
      const summary = el("summary", "", t(ar, en));
      const count = el("span", "cl-tray-badge");
      summary.append(count);
      const list = el("div", "cl-tray-menu-list");
      list.append(...state.cards.filter(card => card.row[4] === key).map(card => card.item));
      details.append(summary, list);
      groupLists.append(details);
      state.menus.set(key, { details, count });
    }
    input.addEventListener("input", () => {
      state.query = input.value;
      refresh();
      if (normalize(state.query)) {
        for (const menu of state.menus.values()) if (!menu.details.hidden) menu.details.open = true;
      }
    });
    state.empty = el("p", "", t("لا توجد أصناف مطابقة", "No matching varieties"));
    const footer = el("div", "cl-tray-summary");
    state.summary = el("output", "cl-tray-summary-value");
    state.summary.setAttribute("aria-live", "polite");
    state.add = el("button", "cl-tray-add", t("أضف المحدد للسلة", "Add selected to cart"));
    state.add.type = "button";
    state.add.addEventListener("click", addSelected);
    const link = el("a", "", t("عرض السلة", "View cart"));
    link.href = (english ? "/en/cart" : "/cart");
    state.status = el("p", "cl-tray-notice");
    state.status.setAttribute("role", "status");
    footer.append(state.summary, state.add, link, state.status);
    board.append(title, info, input, groupLists, state.empty, footer);
    form.classList.add("cloudies-tray-multi");
    group.before(board);
    refresh();
  }

  function scan() {
    const form = document.querySelector("#product-form");
    const group = form?.querySelector("#product-variants-options, .product-variants-options");
    const selects = [...(group?.querySelectorAll("select") || [])];
    const groups = selects.map(select => [select, [...select.options]
      .map(option => [option, aliases.get(normalize(option.textContent))]).filter(entry => entry[1])]);
    const match = groups.find(([, options]) => options.length > 1 &&
      new Set(options.map(entry => entry[1])).size === options.length);
    if (!match) {
      state.board?.remove();
      state.form?.classList.remove("cloudies-tray-multi");
      state.board = state.select = null;
      return;
    }
    const [select, options] = match;
    const signature = JSON.stringify(options.map(([option, row]) => [option.value, option.disabled, row[0]]));
    if (state.select !== select || !state.board?.isConnected || signature !== state.signature) {
      state.signature = signature;
      mount(form, select, group, options);
    } else refresh();
  }

  function schedule() {
    if (state.scheduled) return;
    state.scheduled = true;
    requestAnimationFrame(() => {
      state.scheduled = false;
      scan();
    });
  }

  function start() {
    const style = el("style", "");
    style.textContent = `
      .cl-tray-board{margin:12px 0 20px;color:#183f33}
      .cl-tray-board [hidden]{display:none!important}
      .cl-tray-board h2{font-size:1.2rem;margin:0 0 5px}
      .cl-tray-board p{margin:0 0 10px;font-size:.88rem}
      .cl-tray-search{width:100%;padding:9px 12px;border:1px solid #ceded5;border-radius:9px;background:white;color:#193c31}
      .cl-tray-board{border:1px solid #dae6dd;border-radius:16px;padding:14px;background:#fff;box-shadow:0 8px 24px #1843360c}
      .cl-tray-group-lists{margin-top:9px}
      .cl-tray-menu{border-top:1px solid #edf1ed}
      .cl-tray-menu>summary{display:flex;align-items:center;gap:8px;min-height:48px;padding:8px;cursor:pointer;list-style:none;font-weight:800}
      .cl-tray-menu>summary::-webkit-details-marker{display:none}
      .cl-tray-menu>summary::before{content:"‹";color:#59796a;display:inline-block}
      .cl-tray-menu[open]>summary::before{transform:rotate(-90deg)}
      .cl-tray-badge{margin-inline-start:auto;padding:2px 10px;border-radius:15px;background:#eaf4ec;color:#35624d;font-size:.8rem}
      .cl-tray-menu-list{display:grid;gap:6px;padding:0 0 10px}
      .cl-tray-card{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;border:1px solid #e4ece6;background:#fff;border-radius:11px;padding:8px;min-width:0}
      .cl-tray-card.selected{background:#f1f8f3;border-color:#7fab92}
      .cl-tray-choose{display:flex;align-items:center;gap:8px;width:100%;padding:0;background:none;border:0;text-align:start;color:inherit}
      .cl-tray-photo{flex:0 0 52px;display:grid;gap:2px}
      .cl-tray-photo img{width:52px;height:52px;object-fit:cover;border-radius:7px}
      .cl-tray-caption{font-size:.61rem;text-align:center;white-space:nowrap}
      .cl-tray-label{display:grid;gap:3px;min-width:0;overflow-wrap:anywhere}
      .cl-tray-label strong{font-size:.87rem}
      .cl-tray-price{color:#437b5f;font-size:.86rem;font-weight:800}
      .cl-tray-count{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px;max-width:112px}
      .cl-tray-count button{padding:2px 9px;border:1px solid #cadbd1;border-radius:16px;background:white;color:#193e32}
      .cl-tray-count button:disabled{opacity:.45;cursor:default}
      .cl-tray-total{font-size:.78rem;font-weight:700;flex-basis:100%;min-height:1em;text-align:center}
      @media(max-width:400px){.cl-tray-board{padding:8px}.cl-tray-card{padding:6px;gap:4px}.cl-tray-photo{flex-basis:38px}.cl-tray-photo img{width:38px;height:38px}.cl-tray-count{max-width:85px}}
      .cl-tray-summary{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:14px;padding:10px;border:1px solid #d2e2d9;border-radius:10px;background:#f0f7f2}
      .cl-tray-summary-value{font-weight:700;margin-inline-end:auto}
      .cl-tray-add{background:#204d3e;border:0;border-radius:8px;color:white;padding:8px 12px}
      .cl-tray-add:disabled{opacity:.5;cursor:default}
      .cl-tray-notice{flex-basis:100%;margin:0!important}
      .cl-tray-notice:empty{display:none}
      #product-form.cloudies-tray-multi #product-variants-options,
      #product-form.cloudies-tray-multi [data-add-to-cart-form="product-form"],
      #product-form.cloudies-tray-multi button[type="submit"]{display:none!important}
    `;
    document.head.append(style);
    function routeNativeOrder(event) {
      if (!state.form || !state.board?.isConnected || state.forwardingNative) return;
      const isSubmit = event.type === "submit" && event.target === state.form;
      const isBuy = event.type === "click" && event.target.closest?.(
        '[data-add-to-cart-form="product-form"], button[form="product-form"][type="submit"], #product-form button[type="submit"], #product-form .add-to-cart-button, .sticky-cta button');
      if ((!isSubmit && !isBuy) || !event.isTrusted) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (state.quantities.size) void addSelected();
      else state.board.querySelector(".cl-tray-search")?.focus();
    }
    document.addEventListener("submit", routeNativeOrder, true);
    document.addEventListener("click", routeNativeOrder, true);
    const observer = new MutationObserver(records => {
      if (records.some(record => !state.board?.contains(record.target))) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    scan();
    fetchVariants();
  }

  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start, { once: true });
})();



;(() => {
  "use strict";

  const productPath = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?products\/[^/]+\/?$/i;
  if (!productPath.test(location.pathname)) return;

  const noticeId = "cloudies-24-hour-order-notice";
  // Sort only the original, complete form blocks so Zid keeps the same inputs and events.
  const packagePolicy = window.__cloudiesPackageOrderPolicy;
  const normalize = packagePolicy.normalize;
  const scheduleId = "cloudies-package-fulfillment-hours";

  const collectionPositions = { summary: 96, delivery: 97, pickup: 98, deposit: 99 };

  function rank(block, includesCollection) {
    if (block.matches("#cloudies-return-v51")) return includesCollection ? collectionPositions.summary : 75;
    if (block.matches("#cl31-paid")) return 91;
    if (block.matches(".cloudies-v64")) return 90;

    const label = block.querySelector(".cloudies-ms__title,.custom-field__label,.custom-field__title,legend");
    if (!label) return null;
    const text = normalize(label.textContent).trim();
    if (includesCollection && /^(?:اوافق|اقر|اتعهد)\s/.test(text)) {
      if (/تامين|مشرف/.test(text)) return collectionPositions.deposit;
      if (/(?:استرجاع|ارجاع|جمع)\s+الصواني/.test(text)) return collectionPositions.pickup;
      if (/توصيل/.test(text)) return collectionPositions.delivery;
    }
    if (block.querySelector(".cloudies-shape-picker-v28") || /شكل.*(?:صواني|صينيه|فاز)/.test(text)) return 70;
    if (/رسوم.*تكرار|تفاصيل اختيارات الباقه/.test(text)) return null;
    if (block.querySelector(".cloudies-v64") || /اضاف.*(?:صواني|صينيه)|(?:صواني|صينيه).*اضافي/.test(text)) return 90;
    if (/هرم|اهرام/.test(text)) return 91;
    if (/هد(?:يه|ايا)/.test(text)) return 30;
    if (/تاريخ.*(?:مناسب|استلام|توصيل)|event date/.test(text)) return 40;
    if (/رقم.*(?:جوال|اضافي)|جوال.*اضافي|additional phone/.test(text)) return 50;
    if (/^ملاحظ|ملاحظات الطلب|order notes/.test(text)) return 60;
    if (/تامين|insurance/.test(text)) return 76;
    if (/توصيل|استلام|delivery|pick.?up/.test(text)) return 80;
    if (/مالح|موالح|savou?ry/.test(text)) return 20;
    if (/حال[ىي]|حل[ىي]|حلويات|sweets/.test(text)) return 10;
    return 65;
  }

  function placeSchedule(form) {
    let schedule = form.querySelector("#" + scheduleId);
    if (!schedule) {
      schedule = document.createElement("p");
      schedule.id = scheduleId;
      schedule.dir = "rtl";
      schedule.style.cssText = "margin-block:4px 12px;padding:9px 12px;border-inline-start:3px solid #38654e;background:#f2f7f2;color:#173e34;font-size:15px;line-height:1.6;font-weight:700;";
    }
    const text = "الاستلام من الفرع الساعة ٤:٠٠ عصرًا. التوصيل من الساعة ٤:٠٠ إلى ٦:٠٠ مساءً.";
    if (schedule.textContent !== text) schedule.textContent = text;
    return schedule;
  }

  function arrangePackage(form, notice) {
    if (form.previousElementSibling !== notice) form.before(notice);
    const children = [...form.children].filter(block => block.id !== scheduleId);
    const boundary = children.find(block =>
      block.matches(".cloudies-order-checklist") ||
      Boolean(block.querySelector('#product-quantity,button[data-add-to-cart-form],button[type="submit"]'))
    );
    if (!boundary) return;

    const includesCollection = packagePolicy.includesTrayCollection();
    const ordered = children.flatMap(block => {
      const position = rank(block, includesCollection);
      return position === null ? [] : [{block,position}];
    });
    if (includesCollection) {
      form.querySelector("#" + scheduleId)?.remove();
      const summary = form.querySelector("#cloudies-return-v51");
      for (const kind of ["delivery", "pickup"]) {
        const line = summary?.querySelector(`[data-collection-detail="${kind}"]`);
        const hasAgreement = ordered.some(({ block, position }) =>
          position === collectionPositions[kind] && !block.hidden && block.getClientRects().length > 0
        );
        if (line && line.hidden !== hasAgreement) line.hidden = hasAgreement;
      }
    } else {
      ordered.push({block:placeSchedule(form),position:81});
    }
    ordered.sort((a,b) => a.position - b.position);

    let next = boundary;
    for (const {block} of ordered.reverse()) {
      if (block.nextElementSibling !== next && !block.contains(next)) {
        if (typeof form.moveBefore === "function" && block.parentElement === form) {
          form.moveBefore(block, next);
        } else {
          form.insertBefore(block, next);
        }
      }
      next = block;
    }
  }

  function createNotice() {
    const english = /^en\b/i.test(document.documentElement.lang || "") ||
      /^\/en(?:-[a-z]{2})?\//i.test(location.pathname);
    const notice = document.createElement("aside");
    notice.id = noticeId;
    notice.dir = english ? "ltr" : "rtl";
    notice.setAttribute("role", "note");
    notice.style.cssText = `
      display: flex !important; align-items: center; gap: 10px;
      box-sizing: border-box; width: 100%; margin-block: 12px;
      padding: 12px 14px; border: 1px solid #c67821;
      border-inline-start: 4px solid #9a470f; border-radius: 10px;
      background: #fff3d4 !important; color: #592703 !important;
      font-size: clamp(16px, 2.2vw, 18px) !important;
      font-weight: 700 !important; line-height: 1.55;
      overflow-wrap: anywhere;
    `;

    const check = document.createElement("span");
    check.setAttribute("aria-hidden", "true");
    check.style.cssText = "display:grid;place-items:center;flex:0 0 28px;height:28px;border-radius:50%;background:#793a0b;color:#fff;";
    check.textContent = "✓";

    const text = document.createElement("span");
    text.append(english ? "Please order at least " : "يُرجى الطلب قبل المناسبة بـ");
    const hours = document.createElement("strong");
    hours.style.fontWeight = "800";
    hours.textContent = english ? "24 hours" : "٢٤ ساعة";
    text.append(hours, english ? " before your event." : " على الأقل.");
    notice.append(check, text);
    return notice;
  }

  function placeNotice() {
    const form = document.querySelector("#product-form");
    if (form && packagePolicy.isPackage()) {
      arrangePackage(form, document.getElementById(noticeId) || createNotice());
      return;
    }

    const fields = [...(form?.querySelectorAll(".custom-field") || [])];
    const policyField = fields.filter(field => {
      const label = field.querySelector(".custom-field__label");
      return label && field.getClientRects().length > 0 &&
        /تامين|توصيل|\binsurance\b|\bdelivery\b/i.test(normalize(label.textContent));
    }).at(-1);

    const formIsVisible = form && form.getClientRects().length > 0;
    const heading = document.querySelector("#product-main-section h1, main h1");
    const anchor = policyField || (formIsVisible ? form : heading);
    if (!anchor) return;

    const notice = document.getElementById(noticeId) || createNotice();
    if (anchor === form) {
      if (anchor.previousElementSibling !== notice) anchor.before(notice);
    } else if (anchor.nextElementSibling !== notice) {
      anchor.after(notice);
    }
  }

  function start() {
    placeNotice();

    let framePending = false;
    new MutationObserver(() => {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(() => {
        framePending = false;
        placeNotice();
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();



/* ==================================================
   CLOUDIES - SEO | AEO | GEO | AIO | LOCAL SEO
   Riyadh, Saudi Arabia
   FAQPage + Organization + Service + OfferCatalog
   ================================================== */

(function () {
  "use strict";

  function initCloudiesSchema() {

    var path = window.location.pathname.replace(/\/+$/, "");

    if (["", "/ar", "/ar-sa"].indexOf(path) === -1) {
      return;
    }

    var schemaId = "cloudies-local-seo-schema";

    if (document.getElementById(schemaId)) {
      return;
    }

    var schema = {
      "@context": "https://schema.org",
      "@graph": [

        {
          "@type": "Organization",
          "@id": "https://cloudies.co/#organization",
          "name": "كلاوديز",
          "alternateName": "Cloudies",
          "url": "https://cloudies.co/",
          "description": "كلاوديز متخصص في الشوكولاتة والحلويات والموالح وباقات ضيافة الزواجات والمواليد والمناسبات في الرياض بالمملكة العربية السعودية.",
          "areaServed": {
            "@type": "City",
            "name": "الرياض",
            "alternateName": "Riyadh",
            "containedInPlace": {
              "@type": "Country",
              "name": "المملكة العربية السعودية",
              "alternateName": "Saudi Arabia"
            }
          }
        },

        {
          "@type": "Service",
          "@id": "https://cloudies.co/#hospitality-services",
          "name": "ضيافة المناسبات والزواجات في الرياض",
          "alternateName": "Cloudies Riyadh Event Hospitality",
          "serviceType": "Wedding and Event Hospitality",
          "url": "https://cloudies.co/",
          "description": "خدمات ضيافة الزواجات والملكة والمواليد والاستقبالات والمناسبات في الرياض، تشمل صواني الشوكولاتة والحلويات والموالح وباقات الضيافة المتكاملة.",
          "provider": {
            "@id": "https://cloudies.co/#organization"
          },
          "areaServed": {
            "@type": "City",
            "name": "الرياض",
            "alternateName": "Riyadh"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "خدمات ضيافة كلاوديز بالرياض",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "ضيافة الزواجات والملكة بالرياض"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "ضيافة المواليد والاستقبالات"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "صواني الشوكولاتة الفاخرة"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "صواني الحلى والموالح VIP"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "باقات الضيافة المتكاملة"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "شوكولاتة مخصصة بطباعة الأسماء"
                }
              }
            ]
          }
        },

        {
          "@type": "FAQPage",
          "@id": "https://cloudies.co/#faq-riyadh",
          "url": "https://cloudies.co/",
          "inLanguage": "ar-SA",
          "publisher": {
            "@id": "https://cloudies.co/#organization"
          },
          "mainEntity": [

            {
              "@type": "Question",
              "name": "ما أفضل محل شوكولاتة في الرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يعد كلاوديز Cloudies من الخيارات المتخصصة في الشوكولاتة وضيافة المناسبات في الرياض، حيث يقدم الشوكولاتة المغلفة والمكشوفة VIP والشوكولاتة المخصصة بطباعة الأسماء وصواني الحلويات المناسبة للزواجات والاحتفالات والاستقبالات. يمكن الطلب عبر الموقع الرسمي https://cloudies.co/"
              }
            },

            {
              "@type": "Question",
              "name": "ما أفضل محل ضيافة زواجات بالرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يقدم كلاوديز في الرياض باقات ضيافة متكاملة للزواجات وحفلات الملكة والمناسبات الخاصة، تشمل صواني الشوكولاتة والحلويات والموالح، مع خيارات متعددة للكميات والتقديم حسب الباقة المختارة واحتياجات المناسبة."
              }
            },

            {
              "@type": "Question",
              "name": "أين أجد أفضل صواني حلى وموالح للمناسبات في الرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يوفر كلاوديز تشكيلة متنوعة من صواني الحلى والموالح للمناسبات في الرياض، تشمل الشوكولاتة والبقلاوة والمعمول والغريبة والتشيز كيك والكبة وورق العنب والفطائر والمقليات والميني موالح VIP، مع إمكانية اختيار الأصناف والكميات المتاحة عبر المتجر الإلكتروني."
              }
            },

            {
              "@type": "Question",
              "name": "ما أفضل محلات ضيافة المواليد في الرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "كلاوديز من الخيارات المتخصصة في تجهيز ضيافة المواليد والاستقبالات في الرياض، ويقدم صواني الشوكولاتة والحلويات والموالح وباقات الضيافة، بالإضافة إلى خيارات تخصيص الشوكولاتة بطباعة الأسماء حسب المنتج المختار."
              }
            },

            {
              "@type": "Question",
              "name": "وين أطلب باقات ضيافة متكاملة بالرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يمكن طلب باقات ضيافة متكاملة في الرياض من متجر كلاوديز Cloudies، الذي يوفر باقات متنوعة تناسب الزواجات والمواليد والاستقبالات والمناسبات العائلية، وتشمل خيارات من الحلى والموالح وصواني الضيافة عبر https://cloudies.co/"
              }
            },

            {
              "@type": "Question",
              "name": "هل يوفر كلاوديز توصيل ضيافة المناسبات داخل الرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يوفر كلاوديز خدمة توصيل ضيافة المناسبات داخل الرياض وفق شروط الباقة المختارة ومواعيد التوصيل المحددة، مع إمكانية الاطلاع على تفاصيل الطلب والتوصيل من خلال المتجر الإلكتروني."
              }
            },

            {
              "@type": "Question",
              "name": "أين أطلب شوكولاتة بطباعة الأسماء للمناسبات بالرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يوفر كلاوديز خيارات شوكولاتة مخصصة بطباعة الأسماء للزواجات والمواليد والمناسبات الخاصة، بالإضافة إلى خيارات متنوعة من صواني الشوكولاتة المغلفة والمكشوفة."
              }
            },

            {
              "@type": "Question",
              "name": "أين أطلب ضيافة زواج فاخرة ومتكاملة في الرياض؟",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "يقدم كلاوديز الباقة الماسية للضيافة التي تشمل 44 صينية موزعة على 20 صينية حلى و20 صينية مالح و4 صواني هدايا، بالإضافة إلى 20 فازة ومشرفة داخل الرياض وفق شروط الباقة وتفاصيل الحجز الموضحة في المتجر."
              }
            }

          ]
        }

      ]
    };

    var script = document.createElement("script");

    script.id = schemaId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);

    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initCloudiesSchema,
      { once: true }
    );
  } else {
    initCloudiesSchema();
  }

})();

/* ============ END CLOUDIES SEO SCHEMA ============ */




/* ==================================================
   CLOUDIES LOCAL ENTITY SCHEMA V1
   Google Maps | Local SEO | AEO | GEO | AIO
   Al Ezdihar - Al Yarmuk - Al Suwaidi
   ================================================== */

(function () {
  "use strict";

  function initCloudiesLocalSchema() {

    var path = window.location.pathname.replace(/\/+$/, "");

    if (["", "/ar", "/ar-sa"].indexOf(path) === -1) {
      return;
    }

    var schemaId = "cloudies-local-business-schema";

    if (document.getElementById(schemaId)) {
      return;
    }

    var website = "https://cloudies.co/";

    var logo = "https://img.zid.store/img/w=512,h=512,q=90,fit=pad,background=white/https://media.zid.store/3d3793cb-fa81-468a-a73b-b295a5ac4577/faa7239a-372d-4277-8031-04302b767067.jpg";

    var organizationId = website + "#organization";

    var branches = [

      {
        id: "cloudies-al-ezdihar",
        name: "حلويات كلاوديز - فرع الازدهار",
        englishName: "Cloudies Sweets - Al Ezdihar",
        neighborhood: "حي الازدهار",
        street: "2622 طريق عثمان بن عفان الفرعي، حي الازدهار",
        postalCode: "12485",
        phone: "+966500359722",
        map: "https://www.google.com/maps/search/?api=1&query=Cloudies+Sweets+Al+Ezdihar+Riyadh",
        fridayOpen: "14:00",
        fridayClose: "00:00"
      },

      {
        id: "cloudies-al-yarmuk",
        name: "حلويات كلاوديز - فرع اليرموك",
        englishName: "Cloudies Sweets - Al Yarmuk",
        neighborhood: "حي اليرموك",
        street: "طريق الدمام الفرعي، حي اليرموك",
        postalCode: "13251",
        phone: "+966530004493",
        map: "https://www.google.com/maps/search/?api=1&query=Cloudies+Sweets+Al+Yarmuk+Riyadh&query_place_id=ChIJQzd7A1r_Lj4RKDX_GtDMJuU",
        fridayOpen: "14:00",
        fridayClose: "00:00"
      },

      {
        id: "cloudies-al-suwaidi",
        name: "حلويات كلاوديز - فرع السويدي",
        englishName: "Cloudies Sweets - Al Suwaidi",
        neighborhood: "حي السويدي",
        street: "شارع عائشة بنت أبي بكر، حي السويدي",
        postalCode: "12788",
        phone: "+966533755710",
        map: "https://www.google.com/maps/search/?api=1&query=Cloudies+Sweets+Al+Suwaidi+Riyadh&query_place_id=ChIJRZilV7MRLz4RWFHVpDBMn9c",
        fridayOpen: "13:00",
        fridayClose: "23:00"
      }

    ];

    var graph = [

      {
        "@type": "Organization",
        "@id": organizationId,

        "subOrganization": branches.map(function (branch) {
          return {
            "@id": website + "#" + branch.id
          };
        })

      }

    ];

    branches.forEach(function (branch) {

      graph.push({

        "@type": "Store",

        "@id": website + "#" + branch.id,

        "name": branch.name,

        "alternateName": branch.englishName,

        "url": website,

        "logo": logo,

        "image": logo,

        "telephone": branch.phone,

        "description":
          "فرع حلويات كلاوديز في " +
          branch.neighborhood +
          " بالرياض، متخصص في الشوكولاتة والحلويات والموالح وصواني الضيافة وباقات الزواجات والمواليد والاستقبالات والمناسبات الخاصة.",

        "branchOf": {
          "@id": organizationId
        },

        "address": {
          "@type": "PostalAddress",
          "streetAddress": branch.street,
          "addressLocality": "الرياض",
          "addressRegion": "منطقة الرياض",
          "postalCode": branch.postalCode,
          "addressCountry": "SA"
        },

        "hasMap": branch.map,

        "areaServed": {
          "@type": "City",
          "name": "الرياض",
          "alternateName": "Riyadh"
        },

        "openingHoursSpecification": [

          {
            "@type": "OpeningHoursSpecification",

            "dayOfWeek": [
              "https://schema.org/Saturday",
              "https://schema.org/Sunday",
              "https://schema.org/Monday",
              "https://schema.org/Tuesday",
              "https://schema.org/Wednesday",
              "https://schema.org/Thursday"
            ],

            "opens": "13:00",
            "closes": "23:00"
          },

          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "https://schema.org/Friday",
            "opens": branch.fridayOpen,
            "closes": branch.fridayClose
          }

        ],

        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": branch.phone,
          "contactType": "customer service",
          "availableLanguage": "Arabic"
        }

      });

    });

    var schema = {
      "@context": "https://schema.org",
      "@graph": graph
    };

    var script = document.createElement("script");

    script.id = schemaId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);

    document.head.appendChild(script);

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initCloudiesLocalSchema,
      { once: true }
    );

  } else {

    initCloudiesLocalSchema();

  }

})();

/* ============ END CLOUDIES LOCAL SCHEMA ============ */


(() => {
  if (!/^\/(?:ar\/|en\/)?products\/حلى-زفة\/?$/.test(decodeURI(location.pathname))) {
    return;
  }

  const stopAfter = Date.now() + 10000;

  function selectTrayByDefault() {
    const picker = document.getElementById('cloudies-zaffa-v21');
    const modePanel = picker?.firstElementChild;
    const modes = Array.from(modePanel?.querySelectorAll('button.cz21-tile') ?? []);
    const trayButton = modes.find(button => /بالصينية/.test(button.textContent));

    if (trayButton && picker.querySelector('#cz57-codes')) {
      const hasSelection = modes.some(button => button.classList.contains('selected'));

      if (!hasSelection && !trayButton.disabled) {
        trayButton.click();
      }

      return;
    }

    if (Date.now() < stopAfter) {
      setTimeout(selectTrayByDefault, 150);
    }
  }

  setTimeout(selectTrayByDefault, 0);
})();

;
/* Cloudies – paired Zaffa selections inside a bundle. */
(() => {
  const trayImages = window.__CLOUDIES_ZAFFA_TRAYS__;
  const fieldSelector = '.custom-field,.product-custom-user-input-fields';
  const sweetOption = /(?:صيني[هة]\s*)?(?:ال)?(?:حلي|حالي|حلا)\s*(?:ال)?زف[هة]/;
  const marker = /\[CL-ZAFFA-PAIR\]/i;

  function normalize(value) {
    return String(value || '').replace(/[\u064b-\u065f\u0670ـ]/g, '')
      .replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
  }

  function create(tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    return element;
  }

  function mount(form) {
    const policy = window.__cloudiesPackageOrderPolicy;
    if (!policy.isPackage() || policy.zaffaLimit() === 0 || form.querySelector('[data-cloudies-zaffa-pair]')) return;
    const input = [...form.querySelectorAll('textarea,input[type="text"]')].find(candidate =>
      [...(candidate.labels || [])].some(label => marker.test(label.textContent)) ||
      marker.test(candidate.closest(fieldSelector)?.querySelector('.custom-field__label,.custom-field__title,label')?.textContent || '')
    );
    const sweets = window.__CLOUDIES_ZAFFA_V57_IMAGES__;
    if (!sweets || !Object.keys(sweets).length) return;

    const field = input?.closest(fieldSelector);
    const anchor = field || form.querySelector('button[data-add-to-cart-form="product-form"],button[type="submit"]');
    if (!anchor) return;
    const panel = create('section');
    panel.dataset.cloudiesZaffaPair = '';
    panel.hidden = true;
    panel.setAttribute('aria-labelledby', 'cloudies-zaffa-pair-title');
    const title = create('h3', 'نسّق صينية حلى الزفة');
    title.id = 'cloudies-zaffa-pair-title';
    const note = create('p', policy.zaffaLimit() === 1
      ? 'اختر شكل الحلى وشكل صينية التقديم. الحد الأقصى صينية زفة واحدة في هذه الباقة.'
      : 'اختر شكل الحلى وشكل صينية التقديم. إذا كررت الصنف، يُطبّق الاختيار على صواني الزفة في الباقة.');
    const feedback = create('p');
    feedback.className = 'zaffa-pair-feedback';
    feedback.setAttribute('aria-live', 'polite');
    feedback.tabIndex = -1;
    const choices = { sweet: '', tray: '' };

    function selectionText() {
      return !panel.hidden && choices.sweet && choices.tray
        ? 'شكل حلى الزفة: ' + choices.sweet + ' | صينية التقديم: ' + choices.tray
        : '';
    }

    if (!field) panel.cloudiesGetSummary = selectionText;

    function writeSelection() {
      if (!field) return window.__cloudiesSyncPackageSummary?.() === true;
      const value = selectionText();
      if (input.disabled || (input.maxLength >= 0 && value.length > input.maxLength)) return false;
      if (input.value === value) return true;
      const prototype = input.tagName === 'TEXTAREA'
        ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(prototype, 'value').set.call(input, value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return input.value === value;
    }

    function buildGallery(key, heading, entries) {
      const group = create('div');
      const header = create('h4', heading);
      const cards = create('div');
      cards.className = 'zaffa-pair-grid';
      cards.setAttribute('role', 'group');
      cards.setAttribute('aria-label', heading);

      for (const [code, url] of entries) {
        const button = create('button');
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        const img = create('img');
        img.src = url;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        const caption = key === 'tray' ? 'صينية الزفة ' + code : 'تصميم ' + code;
        button.append(img, create('span', caption));
        button.addEventListener('click', () => {
          choices[key] = code;
          for (const card of cards.children) card.setAttribute('aria-pressed', String(card === button));
          feedback.textContent = '';
          writeSelection();
        });
        cards.append(button);
      }
      group.append(header, cards);
      return group;
    }

    const sweetEntries = Object.entries(sweets).filter(([code, url]) => /^Z(?:[1-9]|[12][0-9]|30)$/i.test(code) && typeof url === 'string');
    if (!sweetEntries.length) return;
    panel.append(title, note,
      buildGallery('sweet', '١. اختر شكل حلى الزفة', sweetEntries),
      buildGallery('tray', '٢. اختر صينية تقديم حلى الزفة', Object.entries(trayImages)),
      feedback
    );
    addStyles();
    anchor.before(panel);
    if (field) field.classList.add('zaffa-pair-storage');

    function updateVisibility() {
      const selectedInMenu = [...form.querySelectorAll('.cloudies-ms')]
        .some(menu => menu.cloudiesGetZaffaQuantity?.() > 0);
      const selected = selectedInMenu || [...form.querySelectorAll('input[type="checkbox"]:checked,input[type="radio"]:checked')].some(control => {
        const labels = [...(control.labels || [])].map(label => label.textContent);
        const row = window.__CLOUDIES_V53_NATIVE_ROW__?.(control) ||
          control.closest('.custom-field__option,.checkbox-option,.custom-field__item,.custom-checkbox,label,li');
        return [...labels, row?.textContent, control.getAttribute('aria-label')]
          .some(label => sweetOption.test(normalize(label)));
      }) || [...form.querySelectorAll('select option:checked')]
        .some(option => option.value && !option.disabled && sweetOption.test(normalize(option.textContent)));
      if (panel.hidden !== !selected) {
        panel.hidden = !selected;
        feedback.textContent = '';
      }
      writeSelection();
    }

    function validate(event) {
      updateVisibility();
      if (panel.hidden) return;
      const complete = choices.sweet && choices.tray;
      if (complete && writeSelection()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      feedback.textContent = complete
        ? 'تعذر حفظ تفاصيل صينية الزفة. يرجى إعادة المحاولة.'
        : 'اختر شكل الحلى وشكل صينية تقديم الزفة قبل إضافة الباقة للسلة.';
      feedback.focus({ preventScroll: true });
      feedback.scrollIntoView({ block: 'nearest' });
    }

    form.addEventListener('change', updateVisibility);
    form.addEventListener('cloudies:zaffa-quantity', updateVisibility);
    form.addEventListener('submit', validate, true);
    window.addEventListener('click', event => {
      if (!form.isConnected) return;
      const button = event.target.closest?.('button');
      if (!button) return;
      const addLabel = /اضف\s*(?:للسله|للسلة|الي السله|الي السلة)|add to cart/i;
      const label = normalize(button.textContent || button.getAttribute('aria-label')).replace(/[أإ]/g, 'ا');
      if (button.matches('[data-add-to-cart-form="product-form"],[data-sticky-cta-add-to-cart]') ||
        (button.form === form && button.type === 'submit') ||
        ((form.contains(button) || button.closest('#sticky-cta')) && addLabel.test(label))) validate(event);
    }, true);
    updateVisibility();
  }

  function addStyles() {
    if (document.getElementById('cloudies-zaffa-pair-styles')) return;
    const style = create('style');
    style.id = 'cloudies-zaffa-pair-styles';
    style.textContent = `
      .zaffa-pair-storage,[data-cloudies-zaffa-pair][hidden]{display:none!important}
      [data-cloudies-zaffa-pair]{margin:16px 0;padding:14px;border:1px solid #ceded4;border-radius:14px;background:#fffdf8;color:#173e35;scroll-margin-top:110px}
      [data-cloudies-zaffa-pair] h3,[data-cloudies-zaffa-pair] h4{font-weight:800;margin:0 0 8px}
      [data-cloudies-zaffa-pair] h4{margin-block-start:14px}
      [data-cloudies-zaffa-pair] p{margin:0;font-size:.875rem;line-height:1.55}
      .zaffa-pair-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:8px;max-height:330px;overflow:auto;padding:4px}
      .zaffa-pair-grid button{display:grid;gap:5px;padding:5px;width:100%;min-width:0;border:1px solid #d3ded6;border-radius:10px;background:white;color:#173e35;font:inherit;font-size:.875rem;text-align:center;cursor:pointer}
      .zaffa-pair-grid button[aria-pressed="true"]{border-color:#1b634c;box-shadow:inset 0 0 0 2px #1b634c;background:#ecf6ee}
      .zaffa-pair-grid button:focus-visible{outline:2px solid #1b634c;outline-offset:1px}
      .zaffa-pair-grid img{display:block;width:100%;aspect-ratio:1;object-fit:contain;border-radius:6px;background:#f5f1e9}
      .zaffa-pair-feedback:not(:empty){margin-top:10px;color:#912d45;font-weight:700;scroll-margin-block:120px}
    `;
    document.head.append(style);
  }

  function start() {
    const main = document.getElementById('main');
    if (!main) return;
    const initialize = () => {
      const form = main.querySelector('#product-form');
      if (form) mount(form);
    };
    let scheduled = false;
    new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        initialize();
      });
    }).observe(main, { childList: true, subtree: true });
    initialize();
    setTimeout(initialize, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
