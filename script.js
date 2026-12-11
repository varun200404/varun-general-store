/* ==========================================================================
   V-MART Superstore — Interactive Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 299;
  const DELIVERY_FEE = 20;
  const STORAGE_KEY = 'vmart_superstore_cart_v1';

  const CATEGORIES = [
    { id: 'all', label: 'All V-MART Items', icon: '🏪' },
    { id: 'fruits', label: 'Fruits', icon: '🍎' },
    { id: 'grains', label: 'Grocery & Atta', icon: '🌾' },
    { id: 'dals', label: 'Dals & Pulses', icon: '🥣' },
    { id: 'oils', label: 'Ghee & Oils', icon: '🫙' },
    { id: 'spices', label: 'Masale & Spices', icon: '🌶️' },
    { id: 'dairy', label: 'Dairy & Fresh', icon: '🥛' },
    { id: 'drinks', label: 'Drinks & Juices', icon: '🥤' },
    { id: 'foods', label: 'Ready Foods', icon: '🍕' },
    { id: 'wafers', label: 'Wafers & Crunch', icon: '🥨' },
    { id: 'tea', label: 'Chai & Dry Fruits', icon: '☕' },
    { id: 'toys', label: 'Kids Toys', icon: '🧸' },
    { id: 'clothes', label: 'Clothes & Fashion', icon: '👕' },
    { id: 'home', label: 'Home Care', icon: '🧼' }
  ];

  let svgUid = 0;

  // Helper to generate shaded, studio-style SVG product illustrations
  function createProductSVG(type, primary, accent) {
    const uid = ++svgUid;
    const gBody = `gBody_${uid}`;
    const gAccent = `gAccent_${uid}`;
    const icons = {
      sack: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="30" y1="20" x2="120" y2="105" gradientUnits="userSpaceOnUse">
              <stop stop-color="${primary}" />
              <stop offset="1" stop-color="${accent}" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="106" rx="46" ry="7" fill="rgba(36,20,13,0.12)"/>
          <rect x="34" y="22" width="92" height="82" rx="18" fill="url(#${gBody})"/>
          <path d="M58 22c5-12 39-12 44 0" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
          <rect x="47" y="40" width="66" height="46" rx="11" fill="#FFFDF9"/>
          <circle cx="80" cy="59" r="12" fill="${accent}" opacity="0.22"/>
          <path d="M80 49v20M73 56l7-7 7 7" stroke="${primary}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      bowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="30" y1="45" x2="130" y2="105" gradientUnits="userSpaceOnUse">
              <stop stop-color="${primary}" />
              <stop offset="1" stop-color="#4A1D12" />
            </linearGradient>
            <radialGradient id="${gAccent}" cx="50%" cy="40%" r="55%">
              <stop stop-color="#FFFBEB" />
              <stop offset="1" stop-color="${accent}" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(36,20,13,0.14)"/>
          <ellipse cx="80" cy="48" rx="48" ry="16" fill="${accent}"/>
          <path d="M32 48c0 30 21 50 48 50s48-20 48-50H32Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="48" rx="38" ry="11" fill="url(#${gAccent})"/>
          <circle cx="62" cy="48" r="5" fill="#FFFDF9" opacity="0.85"/>
          <circle cx="80" cy="44" r="5.5" fill="#FFFDF9" opacity="0.9"/>
          <circle cx="96" cy="49" r="4.8" fill="${primary}" opacity="0.75"/>
          <circle cx="72" cy="52" r="4.2" fill="${primary}" opacity="0.65"/>
        </svg>`,
      bottle: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="54" y1="20" x2="108" y2="106" gradientUnits="userSpaceOnUse">
              <stop stop-color="${primary}" />
              <stop offset="1" stop-color="#0F766E" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="109" rx="30" ry="6" fill="rgba(36,20,13,0.12)"/>
          <rect x="65" y="10" width="30" height="13" rx="4" fill="#134E4A"/>
          <path d="M67 23h26l14 21v50a11 11 0 0 1-11 11H64a11 11 0 0 1-11-11V44l14-21Z" fill="url(#${gBody})"/>
          <path d="M62 46v48" stroke="rgba(255,255,255,0.3)" stroke-width="4" stroke-linecap="round"/>
          <rect x="60" y="48" width="40" height="34" rx="7" fill="#FFFDF9"/>
          <circle cx="80" cy="65" r="10" fill="#FDE047"/>
          <path d="M80 57c3.5 3.5 5 6.5 5 8.5a5 5 0 1 1-10 0c0-2 1.5-5 5-8.5Z" fill="#0D9488"/>
        </svg>`,
      jar: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="106" rx="36" ry="6" fill="rgba(36,20,13,0.12)"/>
          <rect x="50" y="16" width="60" height="13" rx="5" fill="${accent}"/>
          <rect x="44" y="29" width="72" height="72" rx="15" fill="${primary}"/>
          <rect x="54" y="45" width="52" height="38" rx="9" fill="#FFFDF9"/>
          <circle cx="80" cy="64" r="11" fill="${accent}" opacity="0.88"/>
        </svg>`,
      carton: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="48" y1="12" x2="112" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#38BDF8" />
              <stop offset="1" stop-color="${primary}" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="108" rx="34" ry="6" fill="rgba(36,20,13,0.13)"/>
          <path d="M52 28 80 12l28 16v74H52V28Z" fill="url(#${gBody})"/>
          <rect x="54" y="38" width="52" height="62" rx="8" fill="#FFFDF9"/>
          <path d="M80 50c6 7 10 12 10 17a10 10 0 1 1-20 0c0-5 4-10 10-17Z" fill="url(#${gBody})"/>
          <path d="M76 66a4 4 0 0 0 4 4" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      pack: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="38" y1="16" x2="122" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="${primary}" />
              <stop offset="1" stop-color="#0B3B24" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="108" rx="40" ry="6" fill="rgba(36,20,13,0.13)"/>
          <rect x="40" y="16" width="80" height="86" rx="14" fill="url(#${gBody})"/>
          <path d="M40 30h80" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
          <rect x="51" y="36" width="58" height="48" rx="9" fill="#FFFDF9"/>
          <path d="M66 64c5-10 18-14 27-9-3 9-12 16-23 16" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="68" cy="52" r="4.5" fill="${primary}"/>
        </svg>`,
      milkBottle: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="45" y1="18" x2="95" y2="105" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FFFFFF"/>
              <stop offset="1" stop-color="#E0F2FE"/>
            </linearGradient>
          </defs>
          <ellipse cx="82" cy="107" rx="48" ry="7" fill="rgba(43,9,18,0.12)"/>
          <rect x="54" y="12" width="26" height="10" rx="3" fill="#B45309"/>
          <path d="M56 22h22l8 16v58a10 10 0 0 1-10 10H58a10 10 0 0 1-10-10V38l8-16Z" fill="url(#${gBody})" stroke="#7DD3FC" stroke-width="2.5"/>
          <rect x="53" y="42" width="28" height="58" rx="6" fill="#FFFFFF"/>
          <path d="M57 46v44" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round"/>
          <path d="M98 62h28l-3 40a5 5 0 0 1-5 4h-12a5 5 0 0 1-5-4l-3-40Z" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
          <path d="M100 72h24l-2 29a3 3 0 0 1-3 3h-14a3 3 0 0 1-3-3l-2-29Z" fill="#F8FAFC"/>
        </svg>`,
      paneerPlate: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="90" rx="58" ry="18" fill="#CBD5E1"/>
          <ellipse cx="80" cy="86" rx="56" ry="16" fill="#FFFFFF"/>
          <ellipse cx="80" cy="85" rx="42" ry="10" fill="#F1F5F9"/>
          <rect x="44" y="54" width="32" height="28" rx="5" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>
          <rect x="78" y="58" width="34" height="26" rx="5" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
          <rect x="58" y="34" width="36" height="28" rx="5" fill="#FFFBEB" stroke="#E2E8F0" stroke-width="2"/>
          <path d="M94 42c8-8 18-6 20 2-8 6-16 5-20-2Z" fill="#16A34A"/>
          <path d="M104 42c6-9 14-10 16-3-5 6-12 7-16 3Z" fill="#22C55E"/>
        </svg>`,
      chaiKulhad: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="48" y1="45" x2="108" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#D97706"/>
              <stop offset="1" stop-color="#7C2D12"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="46" ry="7" fill="rgba(43,9,18,0.14)"/>
          <path d="M62 28c-4-7 4-11 0-18M80 26c-4-7 4-11 0-18M98 28c-4-7 4-11 0-18" stroke="rgba(128,0,32,0.35)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M48 44h64l-9 56a6 6 0 0 1-6 5H63a6 6 0 0 1-6-5l-9-56Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="44" rx="32" ry="9" fill="#92400E"/>
          <ellipse cx="80" cy="44" rx="27" ry="6.5" fill="#D97706"/>
          <ellipse cx="80" cy="43" rx="18" ry="4" fill="#FDE68A" opacity="0.5"/>
          <ellipse cx="118" cy="96" rx="9" ry="5" fill="#15803D"/>
          <ellipse cx="42" cy="96" rx="10" ry="5" fill="#166534"/>
        </svg>`,
      makhanaBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="34" y1="48" x2="126" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#800020"/>
              <stop offset="1" stop-color="#4A0012"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(43,9,18,0.14)"/>
          <circle cx="58" cy="44" r="10" fill="#FFF5E1" stroke="#F59E0B" stroke-width="1.5"/>
          <circle cx="76" cy="38" r="11" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
          <circle cx="96" cy="43" r="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
          <circle cx="68" cy="50" r="10" fill="#FDE68A"/>
          <circle cx="88" cy="50" r="10" fill="#FFF5E1"/>
          <path d="M32 50h96c0 28-21 50-48 50S32 78 32 50Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="50" rx="48" ry="9" fill="none" stroke="#F59E0B" stroke-width="3"/>
        </svg>`,
      homeCareDuo: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="40" y1="26" x2="86" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#34D399"/>
              <stop offset="1" stop-color="#059669"/>
            </linearGradient>
            <linearGradient id="${gAccent}" x1="84" y1="34" x2="128" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#38BDF8"/>
              <stop offset="1" stop-color="#0369A1"/>
            </linearGradient>
          </defs>
          <ellipse cx="82" cy="108" rx="50" ry="7" fill="rgba(43,9,18,0.14)"/>
          <path d="M53 15h17v8H53z" fill="#065F46"/>
          <path d="M61 15v-4h14" stroke="#065F46" stroke-width="3" stroke-linecap="round"/>
          <rect x="40" y="25" width="43" height="79" rx="13" fill="url(#${gBody})"/>
          <path d="M47 34v58" stroke="rgba(255,255,255,0.32)" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="48" y="45" width="27" height="36" rx="7" fill="#FFFDF9"/>
          <circle cx="61.5" cy="63" r="8.5" fill="#FACC15"/>
          <rect x="86" y="33" width="38" height="71" rx="10" fill="url(#${gAccent})"/>
          <rect x="97" y="24" width="16" height="9" rx="3" fill="#075985"/>
          <rect x="92" y="49" width="26" height="32" rx="6" fill="#FFFDF9"/>
          <circle cx="105" cy="65" r="7" fill="#38BDF8"/>
          <circle cx="127" cy="95" r="11" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
          <circle cx="127" cy="95" r="7.5" fill="#FEF08A"/>
          <circle cx="34" cy="40" r="4" fill="#FFFFFF" opacity="0.8"/>
          <circle cx="132" cy="48" r="3" fill="#FFFFFF" opacity="0.75"/>
        </svg>`,
      almondsBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="30" y1="48" x2="130" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#9A3412"/>
              <stop offset="1" stop-color="#431407"/>
            </linearGradient>
            <linearGradient id="${gAccent}" x1="50" y1="25" x2="105" y2="60" gradientUnits="userSpaceOnUse">
              <stop stop-color="#E7B17A"/>
              <stop offset="1" stop-color="#92400E"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="46" ry="7" fill="rgba(43,9,18,0.14)"/>
          <ellipse cx="62" cy="44" rx="11" ry="6.5" transform="rotate(-24 62 44)" fill="url(#${gAccent})" stroke="#78350F" stroke-width="1.2"/>
          <ellipse cx="80" cy="39" rx="12" ry="7" transform="rotate(8 80 39)" fill="url(#${gAccent})" stroke="#78350F" stroke-width="1.2"/>
          <ellipse cx="97" cy="45" rx="11" ry="6.5" transform="rotate(28 97 45)" fill="url(#${gAccent})" stroke="#78350F" stroke-width="1.2"/>
          <ellipse cx="70" cy="50" rx="11" ry="6.5" transform="rotate(14 70 50)" fill="#D97706" stroke="#78350F" stroke-width="1.2"/>
          <ellipse cx="90" cy="51" rx="11" ry="6.5" transform="rotate(-16 90 51)" fill="#B45309" stroke="#78350F" stroke-width="1.2"/>
          <path d="M31 51h98c0 29-22 50-49 50S31 80 31 51Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="51" rx="49" ry="9" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
          <path d="M46 66c8 16 24 23 38 24" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      soapStack: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="40" y1="30" x2="120" y2="95" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FDE68A"/>
              <stop offset="1" stop-color="#D97706"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="48" ry="7" fill="rgba(43,9,18,0.14)"/>
          <rect x="42" y="68" width="76" height="28" rx="12" fill="#B45309"/>
          <rect x="42" y="62" width="76" height="26" rx="12" fill="#F59E0B"/>
          <rect x="38" y="42" width="78" height="28" rx="12" fill="url(#${gBody})" stroke="#B45309" stroke-width="1.5"/>
          <rect x="52" y="48" width="50" height="14" rx="7" fill="#FEF3C7" opacity="0.65"/>
          <circle cx="124" cy="40" r="6" fill="#FFFFFF" opacity="0.85"/>
          <circle cx="132" cy="52" r="4" fill="#FFFFFF" opacity="0.75"/>
          <path d="M28 84c8-10 20-10 24-2-7 7-17 7-24 2Z" fill="#15803D"/>
        </svg>`,
      jaggeryBlocks: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="42" y1="30" x2="115" y2="95" gradientUnits="userSpaceOnUse">
              <stop stop-color="#F59E0B"/>
              <stop offset="1" stop-color="#78350F"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="106" rx="48" ry="7" fill="rgba(43,9,18,0.14)"/>
          <path d="M36 62h42l6 34H30l6-34Z" fill="#92400E"/>
          <ellipse cx="57" cy="62" rx="21" ry="7" fill="#D97706"/>
          <path d="M84 56h42l6 40H78l6-40Z" fill="url(#${gBody})"/>
          <ellipse cx="105" cy="56" rx="21" ry="7" fill="#FBBF24"/>
          <path d="M60 30h40l5 36H55l5-36Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="30" rx="20" ry="7" fill="#FDE68A"/>
        </svg>`,
      rajmaBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="32" y1="50" x2="128" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#800020"/>
              <stop offset="1" stop-color="#4A0012"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="45" ry="7" fill="rgba(43,9,18,0.14)"/>
          <ellipse cx="64" cy="45" rx="10" ry="6" transform="rotate(-20 64 45)" fill="#FDE68A" stroke="#800020" stroke-width="2"/>
          <ellipse cx="82" cy="40" rx="10" ry="6" transform="rotate(15 82 40)" fill="#D97706" stroke="#800020" stroke-width="2"/>
          <ellipse cx="98" cy="46" rx="10" ry="6" transform="rotate(-12 98 46)" fill="#F5E6D3" stroke="#991B1B" stroke-width="2"/>
          <ellipse cx="73" cy="51" rx="9" ry="5.5" fill="#B91C1C"/>
          <ellipse cx="90" cy="52" rx="9" ry="5.5" fill="#FDE68A" stroke="#800020" stroke-width="1.8"/>
          <path d="M32 51h96c0 28-21 50-48 50S32 79 32 51Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="51" rx="48" ry="8" fill="none" stroke="#FFF5E1" stroke-width="2.5"/>
        </svg>`,
      honeyJar: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="48" y1="30" x2="112" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBBF24"/>
              <stop offset="1" stop-color="#B45309"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="107" rx="38" ry="6.5" fill="rgba(43,9,18,0.14)"/>
          <path d="M106 16l18 16M102 22l12-12" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
          <rect x="52" y="18" width="54" height="14" rx="5" fill="#78350F"/>
          <rect x="44" y="32" width="70" height="71" rx="20" fill="url(#${gBody})" stroke="#FDE68A" stroke-width="2"/>
          <path d="M54 44v44" stroke="rgba(255,255,255,0.45)" stroke-width="4" stroke-linecap="round"/>
          <path d="M56 32c8 12 18 14 24 4s14 14 24 3" stroke="#FEF08A" stroke-width="5" stroke-linecap="round"/>
          <rect x="57" y="54" width="44" height="30" rx="8" fill="#FFFDF9"/>
          <polygon points="79,59 87,64 87,73 79,78 71,73 71,64" fill="#F59E0B"/>
        </svg>`,
      elaichiBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="32" y1="50" x2="128" y2="102" gradientUnits="userSpaceOnUse">
              <stop stop-color="#D97706"/>
              <stop offset="1" stop-color="#78350F"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(43,9,18,0.14)"/>
          <ellipse cx="62" cy="45" rx="10" ry="6" transform="rotate(-22 62 45)" fill="#84CC16" stroke="#365314" stroke-width="1.5"/>
          <ellipse cx="80" cy="40" rx="11" ry="6.5" transform="rotate(10 80 40)" fill="#A3E635" stroke="#3F6212" stroke-width="1.5"/>
          <ellipse cx="97" cy="46" rx="10" ry="6" transform="rotate(24 97 46)" fill="#65A30D" stroke="#365314" stroke-width="1.5"/>
          <ellipse cx="72" cy="51" rx="9.5" ry="5.5" fill="#BEF264" stroke="#4D7C0F" stroke-width="1.2"/>
          <ellipse cx="90" cy="51" rx="9.5" ry="5.5" fill="#84CC16" stroke="#365314" stroke-width="1.2"/>
          <path d="M33 52h94c0 27-21 48-47 48S33 79 33 52Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="52" rx="47" ry="8" fill="none" stroke="#FDE68A" stroke-width="2.5"/>
        </svg>`,
      pepperBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(43,9,18,0.14)"/>
          <circle cx="60" cy="45" r="7" fill="#1C1917"/>
          <circle cx="74" cy="39" r="7.5" fill="#292524"/>
          <circle cx="88" cy="41" r="7" fill="#0C0A09"/>
          <circle cx="100" cy="47" r="7" fill="#292524"/>
          <circle cx="68" cy="50" r="7" fill="#44403C"/>
          <circle cx="82" cy="49" r="7.5" fill="#1C1917"/>
          <circle cx="94" cy="51" r="6.5" fill="#0C0A09"/>
          <circle cx="72" cy="37" r="2" fill="#A8A29E"/>
          <circle cx="86" cy="39" r="2" fill="#A8A29E"/>
          <path d="M32 52h96c0 28-21 49-48 49S32 80 32 52Z" fill="#57534E"/>
          <ellipse cx="80" cy="52" rx="48" ry="8" fill="none" stroke="#E7E5E4" stroke-width="2.5"/>
        </svg>`,
      butterBlock: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="42" y1="34" x2="118" y2="82" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FEF08A"/>
              <stop offset="1" stop-color="#F59E0B"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="96" rx="58" ry="15" fill="#CBD5E1"/>
          <ellipse cx="80" cy="92" rx="56" ry="14" fill="#FFFFFF"/>
          <path d="M44 50l46-12 28 14v32l-46 12-28-14V50Z" fill="url(#${gBody})"/>
          <path d="M44 50l46-12 28 14-46 12-28-14Z" fill="#FEF9C3"/>
          <path d="M72 64l46-12v32l-46 12V64Z" fill="#FBBF24"/>
          <circle cx="48" cy="84" r="6" fill="#FDE047"/>
        </svg>`,
      cashewBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="32" y1="50" x2="128" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#B92635"/>
              <stop offset="1" stop-color="#67242C"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(43,9,18,0.14)"/>
          <path d="M56 48c-2-9 8-14 14-7 4 4 1 11-5 11" stroke="#FDE68A" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M76 44c2-9 13-11 16-3 2 6-3 11-8 10" stroke="#FEF3C7" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M96 49c3-8 13-9 15-1 1 5-4 9-9 8" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/>
          <path d="M32 52h96c0 28-21 49-48 49S32 80 32 52Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="52" rx="48" ry="8" fill="none" stroke="#FDE68A" stroke-width="2.5"/>
        </svg>`,
      coffeePack: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="36" y1="16" x2="102" y2="102" gradientUnits="userSpaceOnUse">
              <stop stop-color="#67242C"/>
              <stop offset="1" stop-color="#2B0912"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="107" rx="46" ry="6.5" fill="rgba(43,9,18,0.14)"/>
          <rect x="34" y="18" width="60" height="84" rx="11" fill="url(#${gBody})"/>
          <rect x="43" y="34" width="42" height="44" rx="7" fill="#FFFDF9"/>
          <circle cx="64" cy="56" r="11" fill="#78350F"/>
          <path d="M64 46c3 4 3 16 0 20" stroke="#FDE68A" stroke-width="2" stroke-linecap="round"/>
          <path d="M96 58h32l-4 38a6 6 0 0 1-6 5h-12a6 6 0 0 1-6-5l-4-38Z" fill="#D97706"/>
          <ellipse cx="112" cy="58" rx="16" ry="5" fill="#451A03"/>
          <path d="M94 94h36l-3 9H97l-3-9Z" fill="#F59E0B"/>
        </svg>`,
      toyBlocks: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="107" rx="48" ry="7" fill="rgba(43,9,18,0.14)"/>
          <rect x="34" y="60" width="44" height="40" rx="6" fill="#EF4444"/>
          <rect x="41" y="53" width="12" height="7" rx="2" fill="#DC2626"/>
          <rect x="59" y="53" width="12" height="7" rx="2" fill="#DC2626"/>
          <rect x="82" y="60" width="44" height="40" rx="6" fill="#2563EB"/>
          <rect x="89" y="53" width="12" height="7" rx="2" fill="#1D4ED8"/>
          <rect x="107" y="53" width="12" height="7" rx="2" fill="#1D4ED8"/>
          <rect x="56" y="22" width="48" height="38" rx="6" fill="#FACC15"/>
          <rect x="64" y="15" width="13" height="7" rx="2" fill="#EAB308"/>
          <rect x="83" y="15" width="13" height="7" rx="2" fill="#EAB308"/>
          <path d="M62 30v22M40 68v24M88 68v24" stroke="rgba(255,255,255,0.3)" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      toyCar: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="25" y1="35" x2="135" y2="88" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FF5D65"/>
              <stop offset="1" stop-color="#B92635"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="96" rx="56" ry="8" fill="rgba(43,9,18,0.16)"/>
          <path d="M26 70l10-16 24-20h42l20 20 14 8v20H26V70Z" fill="url(#${gBody})"/>
          <path d="M58 40h38l14 14H46l12-14Z" fill="#BAE6FD"/>
          <rect x="26" y="69" width="110" height="5" fill="#FDE047"/>
          <circle cx="50" cy="84" r="13" fill="#1C1917"/>
          <circle cx="50" cy="84" r="6" fill="#E2E8F0"/>
          <circle cx="112" cy="84" r="13" fill="#1C1917"/>
          <circle cx="112" cy="84" r="6" fill="#E2E8F0"/>
        </svg>`,
      chessBoard: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="105" rx="52" ry="7" fill="rgba(43,9,18,0.16)"/>
          <polygon points="32,76 80,54 128,76 80,98" fill="#FFFDF9" stroke="#78350F" stroke-width="4"/>
          <polygon points="56,65 80,54 104,65 80,76" fill="#67242C"/>
          <polygon points="32,76 56,65 80,76 56,87" fill="#78350F"/>
          <polygon points="80,76 104,65 128,76 104,87" fill="#78350F"/>
          <rect x="64" y="28" width="12" height="32" rx="5" fill="#2B0912"/>
          <circle cx="70" cy="24" r="7" fill="#2B0912"/>
          <rect x="86" y="34" width="11" height="28" rx="5" fill="#F5E6D3" stroke="#78350F" stroke-width="1.5"/>
          <circle cx="91.5" cy="30" r="6" fill="#FFFDF9" stroke="#78350F" stroke-width="1.5"/>
        </svg>`,
      denimJeans: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="42" y1="16" x2="118" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#3B82F6"/>
              <stop offset="1" stop-color="#1E3A8A"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="107" rx="40" ry="6.5" fill="rgba(43,9,18,0.14)"/>
          <path d="M46 18h68l6 84H88L80 54l-8 48H40l6-84Z" fill="url(#${gBody})"/>
          <rect x="46" y="18" width="68" height="10" rx="2" fill="#1E40AF"/>
          <circle cx="80" cy="23" r="3" fill="#F59E0B"/>
          <path d="M48 30c8 10 14 12 20 8M112 30c-8 10-14 12-20 8" stroke="#FBBF24" stroke-width="2" stroke-linecap="round"/>
          <path d="M42 96h28M90 96h28" stroke="#93C5FD" stroke-width="2.5" stroke-dasharray="4 3"/>
        </svg>`,
      khadiKurta: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="42" y1="16" x2="118" y2="104" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FFFDF9"/>
              <stop offset="1" stop-color="#E7D8C3"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="107" rx="38" ry="6.5" fill="rgba(43,9,18,0.12)"/>
          <path d="M56 18h48l24 24-14 14-12-10v56H58V46L46 56 32 42l24-24Z" fill="url(#${gBody})" stroke="#B92635" stroke-width="2"/>
          <path d="M68 18c4 9 20 9 24 0" fill="#800020"/>
          <rect x="76" y="25" width="8" height="32" rx="4" fill="#800020"/>
          <circle cx="80" cy="33" r="1.8" fill="#FDE68A"/>
          <circle cx="80" cy="42" r="1.8" fill="#FDE68A"/>
          <circle cx="80" cy="51" r="1.8" fill="#FDE68A"/>
        </svg>`,
      noodleBowl: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gBody}" x1="34" y1="50" x2="126" y2="102" gradientUnits="userSpaceOnUse">
              <stop stop-color="#F14046"/>
              <stop offset="1" stop-color="#800020"/>
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="105" rx="44" ry="7" fill="rgba(43,9,18,0.14)"/>
          <path d="M98 18l28 32M106 14l22 36" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
          <path d="M46 46c8-10 22-10 34 0s24-10 34 0" stroke="#FBBF24" stroke-width="8" stroke-linecap="round"/>
          <path d="M52 40c10-8 20-8 28 0s20-8 28 0" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>
          <circle cx="66" cy="43" r="3.5" fill="#16A34A"/>
          <circle cx="90" cy="44" r="3.5" fill="#EA580C"/>
          <path d="M32 50h96c0 28-21 50-48 50S32 78 32 50Z" fill="url(#${gBody})"/>
          <ellipse cx="80" cy="50" rx="48" ry="8" fill="none" stroke="#FDE68A" stroke-width="2.5"/>
        </svg>`,
      pastaPack: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="102" rx="52" ry="12" fill="#E2E8F0"/>
          <ellipse cx="80" cy="96" rx="54" ry="14" fill="#FFFFFF"/>
          <rect x="48" y="64" width="24" height="10" rx="4" transform="rotate(-18 48 64)" fill="#FBBF24" stroke="#B45309" stroke-width="1.2"/>
          <rect x="74" y="60" width="24" height="10" rx="4" transform="rotate(14 74 60)" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>
          <rect x="62" y="72" width="24" height="10" rx="4" transform="rotate(-6 62 72)" fill="#FDE047" stroke="#B45309" stroke-width="1.2"/>
          <rect x="86" y="74" width="24" height="10" rx="4" transform="rotate(22 86 74)" fill="#FBBF24" stroke="#B45309" stroke-width="1.2"/>
          <circle cx="78" cy="54" r="10" fill="#DC2626"/>
          <path d="M90 48c7-7 14-6 16 1-6 5-12 4-16-1Z" fill="#16A34A"/>
        </svg>`,
      butterBiscuits: `
        <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="80" cy="102" rx="50" ry="11" fill="rgba(43,9,18,0.14)"/>
          <ellipse cx="64" cy="82" rx="28" ry="11" fill="#B45309"/>
          <ellipse cx="64" cy="77" rx="28" ry="11" fill="#F59E0B"/>
          <ellipse cx="96" cy="72" rx="28" ry="11" fill="#D97706"/>
          <ellipse cx="96" cy="67" rx="28" ry="11" fill="#FBBF24"/>
          <ellipse cx="78" cy="54" rx="28" ry="11" fill="#D97706"/>
          <ellipse cx="78" cy="49" rx="28" ry="11" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
          <circle cx="68" cy="48" r="1.8" fill="#B45309"/>
          <circle cx="78" cy="45" r="1.8" fill="#B45309"/>
          <circle cx="88" cy="49" r="1.8" fill="#B45309"/>
        </svg>`
    };
    return icons[type] || icons.pack;
  }

  const PRODUCTS = [
    {
      id: 'atta-sharbati',
      name: 'MP Sharbati Chakki Atta',
      hindi: 'एमपी शरबती चक्की आटा',
      category: 'grains',
      tag: 'Fresh Milled',
      image: 'atta-sharbati.jpg',
      art: createProductSVG('sack', '#D97706', '#92400E'),
      variants: [
        { label: '5 kg', price: 245, mrp: 285 },
        { label: '10 kg', price: 475, mrp: 560 }
      ]
    },
    {
      id: 'basmati-rice',
      name: 'Aged Royal Basmati Rice',
      hindi: 'पुरानी बासमती चावल',
      category: 'grains',
      tag: 'Long Grain',
      image: 'basmati-rice.jpg',
      art: createProductSVG('sack', '#15803D', '#14532D'),
      variants: [
        { label: '1 kg', price: 128, mrp: 155 },
        { label: '5 kg', price: 615, mrp: 750 }
      ]
    },
    {
      id: 'thick-poha',
      name: 'Indori Thick Poha',
      hindi: 'इंदौरी मोटा पोहा',
      category: 'grains',
      tag: 'Breakfast Hit',
      image: 'thick-poha.jpg',
      art: createProductSVG('pack', '#F59E0B', '#B45309'),
      variants: [
        { label: '500 g', price: 38, mrp: 48 },
        { label: '1 kg', price: 72, mrp: 92 }
      ]
    },
    {
      id: 'toor-dal',
      name: 'Unpolished Desi Toor Dal',
      hindi: 'बिना पॉलिश अरहर / तूर दाल',
      category: 'dals',
      tag: 'Best Seller',
      image: 'toor-dal.jpg',
      art: createProductSVG('bowl', '#EA580C', '#F59E0B'),
      variants: [
        { label: '1 kg', price: 168, mrp: 198 },
        { label: '2 kg', price: 328, mrp: 396 }
      ]
    },
    {
      id: 'moong-dal',
      name: 'Yellow Moong Dal Dhuli',
      hindi: 'मूंग धुली दाल',
      category: 'dals',
      tag: 'Easy Digest',
      image: 'moong-dal.jpg',
      art: createProductSVG('bowl', '#CA8A04', '#FDE047'),
      variants: [
        { label: '500 g', price: 74, mrp: 88 },
        { label: '1 kg', price: 142, mrp: 170 }
      ]
    },
    {
      id: 'kabuli-chana',
      name: 'Bold Kabuli Chana',
      hindi: 'काबुली चना (छोले)',
      category: 'dals',
      tag: 'Farm Grade',
      image: 'kabuli-chana.jpg',
      art: createProductSVG('bowl', '#B45309', '#FDE68A'),
      variants: [
        { label: '500 g', price: 85, mrp: 105 },
        { label: '1 kg', price: 165, mrp: 205 }
      ]
    },
    {
      id: 'cow-ghee',
      name: 'Pure A2 Desi Cow Ghee',
      hindi: 'शुद्ध देसी गाय का घी',
      category: 'oils',
      tag: 'Bilona Style',
      image: 'cow-ghee.jpg',
      art: createProductSVG('jar', '#166534', '#F59E0B'),
      variants: [
        { label: '500 ml', price: 365, mrp: 425 },
        { label: '1 L', price: 710, mrp: 840 }
      ]
    },
    {
      id: 'mustard-oil',
      name: 'Kachi Ghani Mustard Oil',
      hindi: 'कच्ची घानी सरसों तेल',
      category: 'oils',
      tag: 'Cold Pressed',
      image: 'mustard-oil.jpg',
      art: createProductSVG('bottle', '#CA8A04', '#713F12'),
      variants: [
        { label: '1 L', price: 165, mrp: 195 },
        { label: '2 L', price: 320, mrp: 385 }
      ]
    },
    {
      id: 'groundnut-oil',
      name: 'Filtered Groundnut Oil',
      hindi: 'शुद्ध मूंगफली तेल',
      category: 'oils',
      tag: 'Heart Friendly',
      image: 'groundnut-oil.jpg',
      art: createProductSVG('bottle', '#EA580C', '#FDBA74'),
      variants: [
        { label: '1 L', price: 195, mrp: 230 },
        { label: '5 L', price: 945, mrp: 1120 }
      ]
    },
    {
      id: 'kashmiri-mirch',
      name: 'Kashmiri Lal Mirch Powder',
      hindi: 'कश्मीरी लाल मिर्च पाउडर',
      category: 'spices',
      tag: 'Rich Color',
      image: 'kashmiri-mirch.jpg',
      art: createProductSVG('jar', '#DC2626', '#FCA5A5'),
      variants: [
        { label: '100 g', price: 68, mrp: 85 },
        { label: '250 g', price: 158, mrp: 195 }
      ]
    },
    {
      id: 'haldi-powder',
      name: 'Salem Pure Haldi Powder',
      hindi: 'सेलम शुद्ध हल्दी पाउडर',
      category: 'spices',
      tag: 'High Curcumin',
      image: 'haldi-powder.jpg',
      art: createProductSVG('jar', '#D97706', '#FDE047'),
      variants: [
        { label: '200 g', price: 62, mrp: 78 },
        { label: '500 g', price: 145, mrp: 185 }
      ]
    },
    {
      id: 'jeera-masala',
      name: 'Roasted Jeera & Garam Masala',
      hindi: 'जीरा व घर का गरम मसाला',
      category: 'spices',
      tag: 'Aromatic',
      image: 'jeera-masala.jpg',
      art: createProductSVG('pack', '#7C2D12', '#F59E0B'),
      variants: [
        { label: '200 g', price: 118, mrp: 145 }
      ]
    },
    {
      id: 'fresh-milk',
      name: 'Morning Full Cream Milk',
      hindi: 'ताज़ा फुल क्रीम दूध',
      category: 'dairy',
      tag: '6:45 AM Fresh',
      image: 'fresh-milk.jpg',
      art: createProductSVG('milkBottle', '#0284C7', '#BAE6FD'),
      variants: [
        { label: '500 ml', price: 34, mrp: 35 },
        { label: '1 L', price: 66, mrp: 68 }
      ]
    },
    {
      id: 'fresh-paneer',
      name: 'Soft Malai Fresh Paneer',
      hindi: 'ताज़ा मलाई पनीर',
      category: 'dairy',
      tag: 'Daily Batch',
      image: 'fresh-paneer.jpg',
      art: createProductSVG('paneerPlate', '#0369A1', '#E0F2FE'),
      variants: [
        { label: '200 g', price: 88, mrp: 98 },
        { label: '400 g', price: 170, mrp: 195 }
      ]
    },
    {
      id: 'fresh-dahi',
      name: 'Matka Fresh Desi Dahi',
      hindi: 'ताज़ा मटका दही',
      category: 'dairy',
      tag: 'Creamy Set',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Curd_India.jpg?width=800',
      art: createProductSVG('bowl', '#0284C7', '#E0F2FE'),
      variants: [
        { label: '400 g', price: 42, mrp: 48 },
        { label: '1 kg', price: 96, mrp: 110 }
      ]
    },
    {
      id: 'masala-chai',
      name: 'Assam Kadak Masala Chai',
      hindi: 'असम कड़क मसाला चाय पत्ती',
      category: 'tea',
      tag: 'Mohalla Fav',
      image: 'masala-chai.jpg',
      art: createProductSVG('chaiKulhad', '#800020', '#F59E0B'),
      variants: [
        { label: '250 g', price: 135, mrp: 160 },
        { label: '500 g', price: 260, mrp: 310 }
      ]
    },
    {
      id: 'home-care-duo',
      name: 'Lemon Dishwash & Detergent Pack',
      hindi: 'बर्तन व कपड़ा धुलाई कॉम्बो',
      category: 'home',
      tag: 'Value Duo',
      image: 'home-care-duo.jpg',
      art: createProductSVG('homeCareDuo', '#0D9488', '#CCFBF1'),
      variants: [
        { label: '1 Combo', price: 185, mrp: 230 }
      ]
    },
    {
      id: 'sandal-soap',
      name: 'Herbal Chandan Bath Soap (Pack of 4)',
      hindi: 'चंदन हर्बल नहाने का साबुन',
      category: 'home',
      tag: 'Family Saver',
      image: 'sandal-soap.jpg',
      art: createProductSVG('soapStack', '#B45309', '#FDE68A'),
      variants: [
        { label: '4 x 100 g', price: 148, mrp: 180 }
      ]
    },
    {
      id: 'organic-jaggery',
      name: 'Desi Kolhapur Organic Jaggery (Gud)',
      hindi: 'शुद्ध देसी कोल्हापुरी गुड़',
      category: 'grains',
      tag: 'Chemical Free',
      image: 'organic-jaggery.jpg',
      art: createProductSVG('jaggeryBlocks', '#B45309', '#F59E0B'),
      variants: [
        { label: '500 g', price: 54, mrp: 68 },
        { label: '1 kg', price: 102, mrp: 130 }
      ]
    },
    {
      id: 'chitra-rajma',
      name: 'Kashmiri Chitra Rajma',
      hindi: 'कश्मीरी चित्रा राजमा',
      category: 'dals',
      tag: 'Quick Cook',
      image: 'chitra-rajma.jpg',
      art: createProductSVG('rajmaBowl', '#800020', '#FDE68A'),
      variants: [
        { label: '500 g', price: 88, mrp: 110 },
        { label: '1 kg', price: 168, mrp: 210 }
      ]
    },
    {
      id: 'forest-honey',
      name: 'Pure Raw Multiflora Forest Honey',
      hindi: 'शुद्ध जंगल का शहद',
      category: 'oils',
      tag: 'Unprocessed',
      image: 'forest-honey.jpg',
      art: createProductSVG('honeyJar', '#D97706', '#FEF08A'),
      variants: [
        { label: '250 g', price: 145, mrp: 180 },
        { label: '500 g', price: 275, mrp: 340 }
      ]
    },
    {
      id: 'green-elaichi',
      name: 'Bold Malabar Green Elaichi',
      hindi: 'हरी इलायची (साबुत)',
      category: 'spices',
      tag: '8mm Bold',
      image: 'green-elaichi.jpg',
      art: createProductSVG('elaichiBowl', '#15803D', '#BBF7D0'),
      variants: [
        { label: '50 g', price: 148, mrp: 185 },
        { label: '100 g', price: 285, mrp: 355 }
      ]
    },
    /* ---------------- FRUITS SECTION (4) ---------------- */
    {
      id: 'red-apples',
      name: 'Himachali Crispy Red Apples',
      hindi: 'ताज़ा हिमाचली लाल सेब',
      category: 'fruits',
      tag: 'Farm Fresh',
      image: 'red-apples.jpg',
      art: createProductSVG('bowl', '#B92635', '#F14046'),
      variants: [
        { label: '1 kg', price: 148, mrp: 185 },
        { label: '2 kg', price: 285, mrp: 360 }
      ]
    },
    {
      id: 'alphonso-mangoes',
      name: 'Ratnagiri Sweet Alphonso Mangoes',
      hindi: 'रत्नागिरी हापुस आम',
      category: 'fruits',
      tag: 'Seasonal Hit',
      image: 'alphonso-mangoes.jpg',
      art: createProductSVG('bowl', '#D97706', '#FEF08A'),
      variants: [
        { label: '1 kg', price: 245, mrp: 310 },
        { label: '2 kg', price: 475, mrp: 600 }
      ]
    },
    {
      id: 'robusta-bananas',
      name: 'Fresh Robusta Yellow Bananas',
      hindi: 'ताज़ा मीठे केले',
      category: 'fruits',
      tag: 'Daily Energy',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bananas.jpg?width=800',
      art: createProductSVG('bowl', '#EAB308', '#FEF9C3'),
      variants: [
        { label: '6 pcs', price: 38, mrp: 48 },
        { label: '12 pcs', price: 72, mrp: 94 }
      ]
    },
    {
      id: 'nagpur-oranges',
      name: 'Juicy Nagpur Sweet Oranges',
      hindi: 'ताज़ा नागपुरी संतरा',
      category: 'fruits',
      tag: 'Vitamin C',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oranges_-_whole-halved-segment.jpg?width=800',
      art: createProductSVG('bowl', '#EA580C', '#FED7AA'),
      variants: [
        { label: '1 kg', price: 94, mrp: 120 },
        { label: '2 kg', price: 180, mrp: 235 }
      ]
    },
    /* ---------------- TOYS SECTION (4) ---------------- */
    {
      id: 'plush-teddy',
      name: 'Soft Huggy Plush Teddy Bear',
      hindi: 'सॉफ्ट टेडी बियर खिलौना',
      category: 'toys',
      tag: 'Gift Favorite',
      image: 'plush-teddy.jpg',
      art: createProductSVG('pack', '#B92635', '#FDE68A'),
      variants: [
        { label: '35 cm', price: 349, mrp: 499 },
        { label: '55 cm', price: 599, mrp: 849 }
      ]
    },
    {
      id: 'building-blocks',
      name: 'Creative Colourful Building Blocks',
      hindi: 'बिल्डिंग ब्लॉक्स सेट',
      category: 'toys',
      tag: 'Brain Game',
      image: 'building-blocks.jpg',
      art: createProductSVG('toyBlocks', '#F14046', '#FDE047'),
      variants: [
        { label: '120 pcs', price: 425, mrp: 599 }
      ]
    },
    {
      id: 'diecast-car',
      name: 'Turbo Metal Die-Cast Toy Car',
      hindi: 'मेटल रेसिंग टॉय कार',
      category: 'toys',
      tag: 'Pull-Back',
      image: 'diecast-car.jpg',
      art: createProductSVG('toyCar', '#67242C', '#FF5D65'),
      variants: [
        { label: '1 Car', price: 199, mrp: 279 },
        { label: 'Set of 3', price: 549, mrp: 799 }
      ]
    },
    {
      id: 'wooden-chess',
      name: 'Classic Folding Wooden Chess Set',
      hindi: 'लकड़ी का शतरंज बोर्ड',
      category: 'toys',
      tag: 'Family Game',
      image: 'wooden-chess.jpg',
      art: createProductSVG('chessBoard', '#67242C', '#E5DDDD'),
      variants: [
        { label: '12 Inch', price: 399, mrp: 549 }
      ]
    },
    /* ---------------- CLOTHES SECTION (4) ---------------- */
    {
      id: 'cotton-tshirt',
      name: '100% Combed Cotton Classic Tee',
      hindi: 'प्रीमियम कॉटन टी-शर्ट',
      category: 'clothes',
      tag: 'Soft Fit',
      image: 'cotton-tshirt.jpg',
      art: createProductSVG('pack', '#67242C', '#E5DDDD'),
      variants: [
        { label: 'Size M', price: 299, mrp: 449 },
        { label: 'Size L', price: 299, mrp: 449 },
        { label: 'Size XL', price: 329, mrp: 499 }
      ]
    },
    {
      id: 'denim-jeans',
      name: 'Stretch Slim-Fit Indigo Denim Jeans',
      hindi: 'डेनिम जींस (इंडीगो ब्लू)',
      category: 'clothes',
      tag: 'Bestseller',
      image: 'denim-jeans.jpg',
      art: createProductSVG('denimJeans', '#1E3A8A', '#93C5FD'),
      variants: [
        { label: 'Waist 30', price: 799, mrp: 1199 },
        { label: 'Waist 32', price: 799, mrp: 1199 },
        { label: 'Waist 34', price: 799, mrp: 1199 }
      ]
    },
    {
      id: 'khadi-kurta',
      name: 'Handloom Breathable Cotton Kurta',
      hindi: 'हैंडलूम कॉटन कुर्ता',
      category: 'clothes',
      tag: 'Festive Wear',
      image: 'khadi-kurta.jpg',
      art: createProductSVG('khadiKurta', '#B92635', '#BC9AA3'),
      variants: [
        { label: 'Size M', price: 549, mrp: 799 },
        { label: 'Size L', price: 549, mrp: 799 }
      ]
    },
    {
      id: 'street-sneakers',
      name: 'Cushioned Everyday Street Sneakers',
      hindi: 'कम्फर्टेबल स्नीकर जूते',
      category: 'clothes',
      tag: 'Lightweight',
      image: 'street-sneakers.jpg',
      art: createProductSVG('pack', '#67242C', '#F14046'),
      variants: [
        { label: 'UK 7', price: 899, mrp: 1399 },
        { label: 'UK 8', price: 899, mrp: 1399 },
        { label: 'UK 9', price: 899, mrp: 1399 }
      ]
    },
    /* ---------------- DRINKS SECTION (4) ---------------- */
    {
      id: 'orange-juice',
      name: 'Fresh Pressed Valencia Orange Juice',
      hindi: 'ताज़ा संतरा जूस',
      category: 'drinks',
      tag: 'No Added Sugar',
      image: 'orange-juice.jpg',
      art: createProductSVG('bottle', '#EA580C', '#FDE047'),
      variants: [
        { label: '300 ml', price: 55, mrp: 65 },
        { label: '1 L', price: 125, mrp: 150 }
      ]
    },
    {
      id: 'mango-lassi',
      name: 'Thick Punjabi Mango Lassi',
      hindi: 'ठंडी मैंगो लस्सी',
      category: 'drinks',
      tag: 'Chilled',
      image: 'mango-lassi.jpg',
      art: createProductSVG('bottle', '#F59E0B', '#FEF3C7'),
      variants: [
        { label: '250 ml', price: 45, mrp: 55 },
        { label: '500 ml', price: 85, mrp: 100 }
      ]
    },
    {
      id: 'iced-coffee',
      name: 'Rich Cold Brew Iced Coffee',
      hindi: 'चिल्ड कोल्ड कॉफी',
      category: 'drinks',
      tag: 'Cafe Style',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iced_coffee.jpg?width=800',
      art: createProductSVG('bottle', '#67242C', '#E5DDDD'),
      variants: [
        { label: '250 ml', price: 65, mrp: 80 }
      ]
    },
    {
      id: 'chilled-cola',
      name: 'Sparkling Classic Cola (Party Pack)',
      hindi: 'चिल्ड कोल्ड ड्रिंक कैन',
      category: 'drinks',
      tag: 'Ice Cold',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coca-cola.jpg?width=800',
      art: createProductSVG('bottle', '#B92635', '#F14046'),
      variants: [
        { label: '330 ml Can', price: 38, mrp: 40 },
        { label: '6 x 330 ml', price: 210, mrp: 240 }
      ]
    },
    /* ---------------- FOODS SECTION (4) ---------------- */
    {
      id: 'instant-noodles',
      name: 'Masala Magic Instant Noodles',
      hindi: 'मसाला इंस्टेंट नूडल्स',
      category: 'foods',
      tag: '2-Min Meal',
      image: 'instant-noodles.jpg',
      art: createProductSVG('noodleBowl', '#F59E0B', '#B92635'),
      variants: [
        { label: 'Pack of 4', price: 54, mrp: 60 },
        { label: 'Pack of 12', price: 152, mrp: 180 }
      ]
    },
    {
      id: 'stone-pizza',
      name: 'Fresh Mozzarella Margherita Pizza',
      hindi: 'चीज़ मार्गेरीटा पिज़्ज़ा',
      category: 'foods',
      tag: 'Ready to Bake',
      image: 'stone-pizza.jpg',
      art: createProductSVG('pack', '#B92635', '#FDE047'),
      variants: [
        { label: 'Medium 9"', price: 189, mrp: 249 }
      ]
    },
    /* ---------------- WAFERS SECTION (4) ---------------- */
    {
      id: 'potato-wafers',
      name: 'Classic Salted Crispy Potato Wafers',
      hindi: 'क्रिस्पी आलू चिप्स / वेफर्स',
      category: 'wafers',
      tag: 'Extra Crunch',
      image: 'potato-wafers.jpg',
      fit: 'contain',
      art: createProductSVG('pack', '#F59E0B', '#B92635'),
      variants: [
        { label: '90 g', price: 36, mrp: 45 },
        { label: '200 g Family', price: 78, mrp: 99 }
      ]
    },
    {
      id: 'cheese-nachos',
      name: 'Tangy Jalapeño & Cheese Nachos',
      hindi: 'क्रिस्पी चीज़ नाचोस',
      category: 'wafers',
      tag: 'Party Hit',
      image: 'cheese-nachos.jpg',
      art: createProductSVG('bowl', '#EA580C', '#FDE047'),
      variants: [
        { label: '150 g', price: 75, mrp: 95 }
      ]
    },
    {
      id: 'butter-popcorn',
      name: 'Golden Butter Salted Popcorn',
      hindi: 'बटर सॉल्टेड पॉपकॉर्न',
      category: 'wafers',
      tag: 'Movie Night',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Popcorn.jpg?width=800',
      art: createProductSVG('bowl', '#B92635', '#FEF08A'),
      variants: [
        { label: '100 g', price: 48, mrp: 60 },
        { label: '200 g Tub', price: 88, mrp: 115 }
      ]
    },
    {
      id: 'cream-wafers',
      name: 'Strawberry & Vanilla Cream Wafers',
      hindi: 'स्ट्रॉबेरी क्रीम वेफर्स',
      category: 'wafers',
      tag: 'Kids Love It',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pink_Wafers.jpg?width=800',
      art: createProductSVG('pack', '#FF5D65', '#FDECEF'),
      variants: [
        { label: '150 g', price: 58, mrp: 75 }
      ]
    }
  ];

  const SPECIAL_BUNDLES = {
    'hero-starter-combo': {
      id: 'hero-starter-combo',
      name: 'V-MART Family Welcome Combo',
      variant: '4 Items Bundle',
      image: 'hero-combo.jpg',
      price: 649,
      mrp: 794
    },
    'ration-bachelor': {
      id: 'ration-bachelor',
      name: 'Smart Bachelor / Couple Pack',
      variant: '7 Staples • 15 Days',
      tag: 'Starter Pack',
      image: 'store-aisles.jpg',
      desc: 'Ideal for students & working couples looking for quick cooking staples.',
      items: ['5 kg Sharbati Atta', '1 kg Basmati Rice', '1 kg Toor Dal', '1 L Mustard Oil', '250 g Assam Chai', 'Salt & Haldi Pack'],
      price: 799,
      mrp: 960
    },
    'ration-family': {
      id: 'ration-family',
      name: 'Happy Family Monthly Ration',
      variant: '12 Staples • 1 Month',
      tag: 'Most Popular',
      popular: true,
      image: 'store-supermart.jpg',
      desc: 'Complete balanced kitchen stock for a family of 3–4 members.',
      items: ['10 kg Sharbati Atta', '5 kg Royal Basmati', '2 kg Toor + 1 kg Moong Dal', '2 L Cooking Oil + 500 ml Ghee', 'Haldi, Mirch, Jeera & Chai'],
      price: 1999,
      mrp: 2420
    },
    'ration-joint': {
      id: 'ration-joint',
      name: 'Joint Family Maha Ration',
      variant: '18 Staples • Heavy Saver',
      tag: 'Max Savings',
      image: 'atta-sharbati.jpg',
      desc: 'Bulk pantry refill with extra grains, festive ghee, and home care.',
      items: ['20 kg Sharbati Atta', '10 kg Basmati Rice', '4 kg Mixed Dals & Chana', '3 L Oil + 1 L Desi Ghee', 'Full Spice Box + Detergent Duo'],
      price: 3699,
      mrp: 4450
    }
  };

  // State
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';
  let appliedCoupon = null;
  const selectedVariantIdx = {}; // productId -> index
  let cart = loadCart();

  // DOM References
  const categoryStrip = document.getElementById('categoryStrip');
  const productGrid = document.getElementById('productGrid');
  const catalogHeading = document.getElementById('catalogHeading');
  const catalogCount = document.getElementById('catalogCount');
  const emptyState = document.getElementById('emptyState');
  const sortSelect = document.getElementById('sortSelect');
  const searchInput = document.getElementById('searchInput');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const clearMobileSearchBtn = document.getElementById('clearMobileSearchBtn');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const rationGrid = document.getElementById('rationGrid');

  const headerCartCount = document.getElementById('headerCartCount');
  const headerCartTotal = document.getElementById('headerCartTotal');
  const mobileBottomCartCount = document.getElementById('mobileBottomCartCount');
  const floatingMiniCart = document.getElementById('floatingMiniCart');
  const miniCartSummary = document.getElementById('miniCartSummary');
  const miniCartSub = document.getElementById('miniCartSub');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartItemSummary = document.getElementById('cartItemSummary');
  const cartFooter = document.getElementById('cartFooter');
  const deliveryProgressText = document.getElementById('deliveryProgressText');
  const deliveryProgressFill = document.getElementById('deliveryProgressFill');

  const couponForm = document.getElementById('couponForm');
  const couponInput = document.getElementById('couponInput');
  const couponFeedback = document.getElementById('couponFeedback');
  const billSubtotal = document.getElementById('billSubtotal');
  const billSavings = document.getElementById('billSavings');
  const billSavingsRow = document.getElementById('billSavingsRow');
  const billCouponRow = document.getElementById('billCouponRow');
  const billCouponDiscount = document.getElementById('billCouponDiscount');
  const billDelivery = document.getElementById('billDelivery');
  const billTotal = document.getElementById('billTotal');

  const checkoutBackdrop = document.getElementById('checkoutBackdrop');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutPayable = document.getElementById('checkoutPayable');
  const orderSuccessView = document.getElementById('orderSuccessView');
  const receiptDetails = document.getElementById('receiptDetails');
  const quickViewBackdrop = document.getElementById('quickViewBackdrop');
  const quickViewContent = document.getElementById('quickViewContent');
  const toastContainer = document.getElementById('toastContainer');

  // ========================================================================
  // Persistence & Utilities
  // ========================================================================

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function formatINR(amount) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function getProductVariant(product) {
    const idx = selectedVariantIdx[product.id] ?? 0;
    return product.variants[idx] || product.variants[0];
  }

  function getCartKey(id, variantLabel) {
    return `${id}__${variantLabel}`;
  }

  function findCartItem(key) {
    return cart.find((item) => item.key === key);
  }

  // ========================================================================
  // Rendering: Categories, Products, Ration Packs
  // ========================================================================

  function renderCategories() {
    categoryStrip.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === 'all'
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <button
          type="button"
          class="category-pill ${activeCategory === cat.id ? 'is-active' : ''}"
          data-category="${cat.id}"
          role="tab"
          aria-selected="${activeCategory === cat.id}"
        >
          <span aria-hidden="true">${cat.icon}</span>
          <span>${cat.label}</span>
          <span class="cat-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.hindi.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => getProductVariant(a).price - getProductVariant(b).price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => getProductVariant(b).price - getProductVariant(a).price);
    } else if (sortBy === 'discount') {
      list = [...list].sort((a, b) => {
        const va = getProductVariant(a);
        const vb = getProductVariant(b);
        const da = (va.mrp - va.price) / va.mrp;
        const db = (vb.mrp - vb.price) / vb.mrp;
        return db - da;
      });
    }

    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const catMeta = CATEGORIES.find((c) => c.id === activeCategory);
    catalogHeading.textContent = searchQuery
      ? `Results for "${searchQuery}"`
      : catMeta && catMeta.id !== 'all'
        ? catMeta.label
        : 'All Daily Essentials';

    catalogCount.textContent = `Showing ${list.length} item${list.length === 1 ? '' : 's'}`;

    if (list.length === 0) {
      productGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    productGrid.innerHTML = list
      .map((product) => {
        const variantIdx = selectedVariantIdx[product.id] ?? 0;
        const variant = product.variants[variantIdx];
        const discountPct = Math.round(((variant.mrp - variant.price) / variant.mrp) * 100);
        const cartKey = getCartKey(product.id, variant.label);
        const inCart = findCartItem(cartKey);
        const catLabel = CATEGORIES.find((c) => c.id === product.category)?.label || product.category;

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media${product.image ? ' has-photo' : ''}" data-cat="${product.category}" data-action="quick-view" data-id="${product.id}" title="Click for item details">
              ${discountPct > 0 ? `<span class="product-discount-badge">${discountPct}% OFF</span>` : ''}
              <span class="product-tag-badge">${product.tag}</span>
              ${product.art}
              ${
                product.image
                  ? `<img src="${product.image}" alt="${product.name}"${product.fit === 'contain' ? ' class="is-contain"' : ''} loading="lazy" onerror="this.parentElement.classList.remove('has-photo');this.remove()" />`
                  : ''
              }
            </div>
            <div class="product-meta-row">
              <span class="product-cat-label">${catLabel}</span>
              <span class="product-rating" aria-label="Rated 4.9 out of 5">★ 4.9</span>
            </div>
            <h3 class="product-name" data-action="quick-view" data-id="${product.id}">${product.name}</h3>

            <div class="variant-pills" role="group" aria-label="Pack size for ${product.name}">
              ${product.variants
                .map(
                  (v, idx) => `
                    <button
                      type="button"
                      class="variant-btn ${idx === variantIdx ? 'is-selected' : ''}"
                      data-action="select-variant"
                      data-id="${product.id}"
                      data-idx="${idx}"
                    >
                      ${v.label}
                    </button>
                  `
                )
                .join('')}
            </div>

            <div class="product-bottom">
              <div class="product-price-box">
                <span class="product-price">${formatINR(variant.price)}</span>
                ${variant.mrp > variant.price ? `<span class="product-mrp">${formatINR(variant.mrp)}</span>` : ''}
              </div>

              ${
                inCart
                  ? `
                    <div class="qty-stepper" aria-label="Quantity controls">
                      <button type="button" data-action="dec-cart" data-key="${cartKey}" aria-label="Decrease quantity">−</button>
                      <span>${inCart.qty}</span>
                      <button type="button" data-action="inc-cart" data-key="${cartKey}" aria-label="Increase quantity">+</button>
                    </div>
                  `
                  : `
                    <button
                      type="button"
                      class="add-btn"
                      data-action="add-product"
                      data-id="${product.id}"
                    >
                      + Add
                    </button>
                  `
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderRationPacks() {
    const packs = [
      SPECIAL_BUNDLES['ration-bachelor'],
      SPECIAL_BUNDLES['ration-family'],
      SPECIAL_BUNDLES['ration-joint']
    ];

    rationGrid.innerHTML = packs
      .map((pack) => {
        const savings = pack.mrp - pack.price;
        return `
          <article class="ration-card ${pack.popular ? 'is-popular' : ''}">
            <div class="ration-top">
              <span class="ration-tag">${pack.tag}</span>
              <span class="ration-save">Save ${formatINR(savings)}</span>
            </div>
            <h3>${pack.name}</h3>
            <p class="ration-desc">${pack.desc}</p>
            <ul class="ration-list">
              ${pack.items.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            <div class="ration-footer">
              <div class="price-stack">
                <span class="price-now">${formatINR(pack.price)}</span>
                <span class="price-mrp">${formatINR(pack.mrp)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-add-bundle="${pack.id}">
                + Add Pack
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ========================================================================
  // Cart Operations & Calculations
  // ========================================================================

  function normalizeImgPath(src) {
    return typeof src === 'string' ? src.replace(/^images\//, '') : src;
  }

  function resolveCartItemMedia(item) {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    if (prod) {
      if (prod.image) return `<img src="${normalizeImgPath(prod.image)}" alt="${item.name}" loading="lazy" />`;
      if (prod.art) return prod.art;
    }
    if (item.image) return `<img src="${normalizeImgPath(item.image)}" alt="${item.name}" loading="lazy" />`;
    const bundle = SPECIAL_BUNDLES[item.id];
    if (bundle && bundle.image) return `<img src="${normalizeImgPath(bundle.image)}" alt="${item.name}" loading="lazy" />`;
    return `<img src="hero-combo.jpg" alt="${item.name}" loading="lazy" />`;
  }

  function resolveCartItemImage(item) {
    if (item.image) return normalizeImgPath(item.image);
    const prod = PRODUCTS.find((p) => p.id === item.id);
    if (prod && prod.image) return normalizeImgPath(prod.image);
    const bundle = SPECIAL_BUNDLES[item.id];
    if (bundle && bundle.image) return normalizeImgPath(bundle.image);
    return 'hero-combo.jpg';
  }

  function addItemToCart({ id, name, variant, price, mrp, image }) {
    const key = getCartKey(id, variant);
    const existing = findCartItem(key);
    const resolvedImg = image || resolveCartItemImage({ id });
    if (existing) {
      existing.qty += 1;
      if (!existing.image) existing.image = resolvedImg;
    } else {
      cart.push({ key, id, name, variant, price, mrp, image: resolvedImg, qty: 1 });
    }
    saveCart();
    updateCartUI();
    renderProducts();
    showToast(`Added ${name} (${variant}) to basket`);
  }

  function updateItemQty(key, delta) {
    const idx = cart.findIndex((item) => item.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    updateCartUI();
    renderProducts();
  }

  function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalMrp = cart.reduce((sum, item) => sum + item.mrp * item.qty, 0);
    const mrpSavings = Math.max(0, totalMrp - subtotal);
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

    let couponDiscount = 0;
    if (appliedCoupon === 'VARUN50' && subtotal >= 499) {
      couponDiscount = 50;
    } else if (appliedCoupon === 'FRESH10' && subtotal > 0) {
      couponDiscount = Math.min(100, Math.round(subtotal * 0.1));
    }

    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = Math.max(0, subtotal - couponDiscount + delivery);

    return { subtotal, mrpSavings, couponDiscount, delivery, total, itemCount };
  }

  function updateCartUI() {
    const { subtotal, mrpSavings, couponDiscount, delivery, total, itemCount } = calculateTotals();

    headerCartCount.textContent = itemCount;
    headerCartTotal.textContent = itemCount > 0 ? formatINR(total) : 'Basket';
    mobileBottomCartCount.textContent = itemCount;
    cartItemSummary.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'} selected`;

    if (itemCount > 0) {
      floatingMiniCart.hidden = false;
      miniCartSummary.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'} • ${formatINR(total)}`;
      miniCartSub.textContent =
        subtotal >= FREE_DELIVERY_THRESHOLD
          ? 'Free 20-min delivery unlocked!'
          : `Add ${formatINR(FREE_DELIVERY_THRESHOLD - subtotal)} for free delivery`;
    } else {
      floatingMiniCart.hidden = true;
    }

    // Delivery progress bar
    if (subtotal >= FREE_DELIVERY_THRESHOLD) {
      deliveryProgressText.textContent = '🎉 Yay! You unlocked FREE 20-Min Mohalla Delivery!';
      deliveryProgressFill.style.width = '100%';
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
      const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
      deliveryProgressText.textContent = `Add ${formatINR(remaining)} more for FREE delivery`;
      deliveryProgressFill.style.width = `${pct}%`;
    }

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">🧺</div>
          <h3>Your basket is empty</h3>
          <p>Add fresh atta, unpolished dals, dairy, or a monthly ration pack to get started.</p>
        </div>
      `;
      cartFooter.hidden = true;
      return;
    }

    cartFooter.hidden = false;
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <div class="cart-item-thumb">
              ${resolveCartItemMedia(item)}
            </div>
            <div>
              <p class="cart-item-title">${item.name}</p>
              <span class="cart-item-meta">${item.variant} • ${formatINR(item.price)} each</span>
            </div>
            <div class="cart-item-right">
              <span class="cart-item-price">${formatINR(item.price * item.qty)}</span>
              <div class="qty-stepper">
                <button type="button" data-action="dec-cart" data-key="${item.key}" aria-label="Decrease ${item.name}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-action="inc-cart" data-key="${item.key}" aria-label="Increase ${item.name}">+</button>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    billSubtotal.textContent = formatINR(subtotal);
    billSavingsRow.hidden = mrpSavings <= 0;
    billSavings.textContent = `-${formatINR(mrpSavings)}`;

    if (couponDiscount > 0) {
      billCouponRow.hidden = false;
      billCouponDiscount.textContent = `-${formatINR(couponDiscount)}`;
    } else {
      billCouponRow.hidden = true;
      if (appliedCoupon === 'VARUN50' && subtotal > 0 && subtotal < 499) {
        couponFeedback.className = 'coupon-feedback is-err';
        couponFeedback.textContent = `Add ${formatINR(499 - subtotal)} more to activate VARUN50.`;
      }
    }

    billDelivery.textContent = delivery === 0 ? 'FREE' : formatINR(delivery);
    billTotal.textContent = formatINR(total);
    checkoutPayable.textContent = formatINR(total);
  }

  // ========================================================================
  // Drawer & Modal Controls
  // ========================================================================

  function openCart() {
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  function openCheckout() {
    closeCart();
    checkoutForm.hidden = false;
    orderSuccessView.hidden = true;
    checkoutBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    checkoutBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const variantIdx = selectedVariantIdx[product.id] ?? 0;
    const variant = product.variants[variantIdx];
    const discountPct = Math.round(((variant.mrp - variant.price) / variant.mrp) * 100);
    const catLabel = CATEGORIES.find((c) => c.id === product.category)?.label || product.category;

    quickViewContent.innerHTML = `
      <div class="qv-media${product.image ? ' has-photo' : ''}" data-cat="${product.category}">
        ${discountPct > 0 ? `<span class="product-discount-badge">${discountPct}% OFF</span>` : ''}
        ${product.art}
        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}"${product.fit === 'contain' ? ' class="is-contain"' : ''} onerror="this.parentElement.classList.remove('has-photo');this.remove()" />`
            : ''
        }
      </div>
      <div class="qv-details">
        <span class="product-cat-label">${catLabel} • ${product.tag}</span>
        <h2 id="qvTitle">${product.name}</h2>
        <p class="qv-desc">
          Freshly stocked at V-MART Superstore with verified quality, transparent pricing, and 20-minute doorstep delivery.
        </p>
        <div class="qv-meta-pills">
          <span class="qv-meta-pill">★ 4.9 Rated</span>
          <span class="qv-meta-pill">⚡ 20-Min Delivery</span>
          <span class="qv-meta-pill">⚖️ Exact Weight</span>
        </div>
        <div class="variant-pills">
          ${product.variants
            .map(
              (v, idx) => `
                <button
                  type="button"
                  class="variant-btn ${idx === variantIdx ? 'is-selected' : ''}"
                  data-qv-variant="${idx}"
                  data-id="${product.id}"
                >
                  ${v.label} — ${formatINR(v.price)}
                </button>
              `
            )
            .join('')}
        </div>
        <div class="showcase-footer">
          <div class="price-stack">
            <span class="price-now">${formatINR(variant.price)}</span>
            ${variant.mrp > variant.price ? `<span class="price-mrp">${formatINR(variant.mrp)}</span>` : ''}
          </div>
          <button type="button" class="btn btn-primary" data-qv-add="${product.id}">
            + Add to Basket
          </button>
        </div>
      </div>
    `;

    quickViewBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    quickViewBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // ========================================================================
  // Event Listeners
  // ========================================================================

  // Category selection
  categoryStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('.category-pill');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderCategories();
    renderProducts();
  });

  // Product card interactions (quick view, variant selection, add, +/- stepper)
  productGrid.addEventListener('click', (e) => {
    const qvTrigger = e.target.closest('[data-action="quick-view"]');
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.id);
      return;
    }

    const btn = e.target.closest('button');
    if (!btn) return;

    const action = btn.dataset.action;
    if (action === 'select-variant') {
      const id = btn.dataset.id;
      const idx = Number(btn.dataset.idx);
      selectedVariantIdx[id] = idx;
      renderProducts();
    } else if (action === 'add-product') {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (!product) return;
      const variant = getProductVariant(product);
      addItemToCart({
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        mrp: variant.mrp
      });
    } else if (action === 'inc-cart') {
      updateItemQty(btn.dataset.key, 1);
    } else if (action === 'dec-cart') {
      updateItemQty(btn.dataset.key, -1);
    }
  });

  // Quick View modal interactions
  quickViewContent.addEventListener('click', (e) => {
    const vBtn = e.target.closest('[data-qv-variant]');
    if (vBtn) {
      selectedVariantIdx[vBtn.dataset.id] = Number(vBtn.dataset.qvVariant);
      renderProducts();
      openQuickView(vBtn.dataset.id);
      return;
    }
    const addBtn = e.target.closest('[data-qv-add]');
    if (addBtn) {
      const product = PRODUCTS.find((p) => p.id === addBtn.dataset.qvAdd);
      if (!product) return;
      const variant = getProductVariant(product);
      addItemToCart({
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        mrp: variant.mrp
      });
      closeQuickView();
    }
  });

  document.getElementById('closeQuickViewBtn').addEventListener('click', closeQuickView);
  quickViewBackdrop.addEventListener('click', (e) => {
    if (e.target === quickViewBackdrop) closeQuickView();
  });

  // Cart drawer quantity buttons
  cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'inc-cart') updateItemQty(btn.dataset.key, 1);
    if (action === 'dec-cart') updateItemQty(btn.dataset.key, -1);
  });

  // Hero starter combo & Ration pack buttons
  document.getElementById('addHeroComboBtn').addEventListener('click', () => {
    addItemToCart(SPECIAL_BUNDLES['hero-starter-combo']);
  });

  rationGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-bundle]');
    if (!btn) return;
    const bundle = SPECIAL_BUNDLES[btn.dataset.addBundle];
    if (bundle) addItemToCart(bundle);
  });

  // Synchronized Desktop & Mobile Search
  function handleSearchChange(val) {
    searchQuery = val;
    searchInput.value = val;
    mobileSearchInput.value = val;
    clearSearchBtn.hidden = !val;
    clearMobileSearchBtn.hidden = !val;
    renderProducts();
  }

  searchInput.addEventListener('input', (e) => handleSearchChange(e.target.value));
  mobileSearchInput.addEventListener('input', (e) => handleSearchChange(e.target.value));
  [searchInput, mobileSearchInput].forEach((inputEl) => {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  clearSearchBtn.addEventListener('click', () => handleSearchChange(''));
  clearMobileSearchBtn.addEventListener('click', () => handleSearchChange(''));

  resetFiltersBtn.addEventListener('click', () => {
    activeCategory = 'all';
    sortBy = 'featured';
    sortSelect.value = 'featured';
    handleSearchChange('');
    renderCategories();
    renderProducts();
  });

  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Copy top ribbon coupon codes
  document.querySelectorAll('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const code = e.currentTarget.dataset.copyCode;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      couponInput.value = code;
      const note = code === 'VARUN50' ? 'Apply in basket on ₹499+' : '10% off (up to ₹100) in basket';
      showToast(`Coupon ${code} copied! ${note}`);
    });
  });

  // Header Deals Quick-Filter ("Biggest Savings")
  document.getElementById('quickFilterDealsBtn').addEventListener('click', () => {
    activeCategory = 'all';
    sortBy = 'discount';
    sortSelect.value = 'discount';
    renderCategories();
    renderProducts();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  // Coupon form
  couponForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = couponInput.value.trim().toUpperCase();
    const { subtotal } = calculateTotals();
    couponFeedback.className = 'coupon-feedback';

    if (!code) {
      appliedCoupon = null;
      couponFeedback.textContent = '';
    } else if (code === 'VARUN50') {
      if (subtotal < 499) {
        couponFeedback.classList.add('is-err');
        couponFeedback.textContent = `Add ${formatINR(499 - subtotal)} more to apply VARUN50.`;
        return;
      }
      appliedCoupon = 'VARUN50';
      couponFeedback.classList.add('is-ok');
      couponFeedback.textContent = '✓ VARUN50 applied: ₹50 saved!';
    } else if (code === 'FRESH10') {
      appliedCoupon = 'FRESH10';
      couponFeedback.classList.add('is-ok');
      couponFeedback.textContent = '✓ FRESH10 applied: 10% off (up to ₹100)!';
    } else {
      couponFeedback.classList.add('is-err');
      couponFeedback.textContent = 'Invalid code. Try VARUN50 or FRESH10.';
      return;
    }

    updateCartUI();
  });

  // Delivery pincode / locality check
  document.getElementById('deliveryCheckForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('localityInput').value.trim();
    const resultEl = document.getElementById('deliveryCheckResult');
    if (!val) {
      resultEl.classList.remove('is-success');
      resultEl.textContent = 'Please enter your sector, colony name, or 6-digit pincode.';
      return;
    }
    resultEl.classList.add('is-success');
    resultEl.textContent = `✓ Yes! Express 20-min kirana delivery is available for "${val}".`;
  });

  // Quick Kirana Parchi chips & submit
  const parchiItemsEl = document.getElementById('parchiItems');
  document.getElementById('parchiChips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip-btn');
    if (!chip) return;
    const itemText = chip.dataset.parchiItem;
    const current = parchiItemsEl.value.trim();
    const lineCount = current ? current.split('\n').length + 1 : 1;
    parchiItemsEl.value = current ? `${current}\n${lineCount}. ${itemText}` : `1. ${itemText}`;
    showToast(`Added "${itemText}" to your parchi`);
  });

  const parchiFormEl = document.getElementById('parchiForm');
  const parchiSentBox = document.getElementById('parchiSentBox');
  const parchiSlipPreview = document.getElementById('parchiSlipPreview');

  parchiFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('parchiName').value.trim();
    const phone = document.getElementById('parchiPhone').value.trim();
    const listText = parchiItemsEl.value.trim();
    if (!listText || !name || !phone) return;

    const slipText = `V-MART SUPERSTORE — ORDER SLIP\nCustomer: ${name} (${phone})\n-----------------------------\n${listText}\n-----------------------------\nStatus: Queued for counter packing`;
    parchiSlipPreview.textContent = slipText;
    parchiFormEl.hidden = true;
    parchiSentBox.hidden = false;
    showToast(`Order slip logged for ${name}! V-MART counter will confirm shortly.`);
  });

  document.getElementById('copyParchiBtn').addEventListener('click', () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(parchiSlipPreview.textContent).catch(() => {});
    }
    showToast('Kirana parchi copied to clipboard!');
  });

  document.getElementById('newParchiBtn').addEventListener('click', () => {
    parchiFormEl.reset();
    parchiSentBox.hidden = true;
    parchiFormEl.hidden = false;
  });

  // Cart & Checkout modal triggers
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('mobileBottomCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckout);
  document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckout);
  checkoutBackdrop.addEventListener('click', (e) => {
    if (e.target === checkoutBackdrop) closeCheckout();
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const slot = document.getElementById('deliverySlot').value;
    const address = document.getElementById('custAddress').value.trim();
    const payment = checkoutForm.querySelector('input[name="paymentMode"]:checked').value;
    const { total, itemCount } = calculateTotals();
    const orderId = `VMART-${Math.floor(100000 + Math.random() * 900000)}`;

    receiptDetails.innerHTML = `
      <div><strong>Order ID:</strong> ${orderId}</div>
      <div><strong>Customer:</strong> ${name} (${phone})</div>
      <div><strong>Items:</strong> ${itemCount} items • <strong>Total:</strong> ${formatINR(total)}</div>
      <div><strong>Delivery Slot:</strong> ${slot}</div>
      <div><strong>Address:</strong> ${address}</div>
      <div><strong>Payment:</strong> ${payment}</div>
    `;

    checkoutForm.hidden = true;
    orderSuccessView.hidden = false;
    cart = [];
    appliedCoupon = null;
    couponInput.value = '';
    couponFeedback.textContent = '';
    saveCart();
    updateCartUI();
    renderProducts();
  });

  document.getElementById('doneSuccessBtn').addEventListener('click', () => {
    closeCheckout();
    checkoutForm.reset();
  });

  // Mobile Menu Drawer & Bottom Bar Search Focus
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  mobileDrawer.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('mobileFocusSearchBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => mobileSearchInput.focus({ preventScroll: true }), 260);
  });

  const bottomNavItems = Array.from(document.querySelectorAll('.mobile-bottom-bar .bottom-nav-item'));
  bottomNavItems.forEach((item) => {
    item.addEventListener('click', () => {
      if (item.tagName === 'A') {
        bottomNavItems.forEach((n) => n.classList.remove('is-active'));
        item.classList.add('is-active');
      }
    });
  });

  // Escape key closes drawers/modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (galleryLightboxBackdrop && !galleryLightboxBackdrop.hidden) closeGalleryLightbox();
      if (!quickViewBackdrop.hidden) closeQuickView();
      if (!checkoutBackdrop.hidden) closeCheckout();
      if (!cartDrawer.hidden) closeCart();
      if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // ========================================================================
  // 3D Hero Tilt, Mega Banner Slider, Best Sellers & Live Ratings
  // ========================================================================

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Interactive 3D mouse tilt & floating stage parallax on Hero
  const heroSection = document.querySelector('.hero');
  const heroTiltCard = document.getElementById('heroTiltCard');
  const heroFloaters = Array.from(document.querySelectorAll('.hero-3d-floater'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroTiltCard && !prefersReducedMotion) {
    const glare = heroTiltCard.querySelector('.showcase-glare');
    heroTiltCard.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 12;
      const rotateX = (0.5 - y) * 10;
      heroTiltCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.45), transparent 58%)`;
      }
    });
    heroTiltCard.addEventListener('pointerleave', () => {
      heroTiltCard.style.transform = '';
    });
  }

  if (heroSection && heroFloaters.length > 0 && !prefersReducedMotion) {
    let rafId = 0;
    heroSection.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroFloaters.forEach((el, idx) => {
          const depth = (idx + 1) * 14;
          el.style.marginLeft = `${(nx * depth).toFixed(1)}px`;
          el.style.marginTop = `${(ny * depth).toFixed(1)}px`;
        });
      });
    });
    heroSection.addEventListener('pointerleave', () => {
      heroFloaters.forEach((el) => {
        el.style.marginLeft = '';
        el.style.marginTop = '';
      });
    });
  }

  // Big 3D Video Promotional Banner Slider
  const megaSlider = document.getElementById('megaBannerSlider');
  const megaTrack = document.getElementById('megaSlidesTrack');
  const megaSlides = Array.from(document.querySelectorAll('#megaSlidesTrack .mega-slide'));
  const megaDots = Array.from(document.querySelectorAll('#megaDots .mega-dot'));
  const megaSceneCounter = document.getElementById('megaSceneCounter');
  const megaProgressFill = document.getElementById('megaProgressFill');
  const megaPlayToggleBtn = document.getElementById('megaPlayToggleBtn');
  let activeSlide = 0;
  const totalSlides = megaDots.length;
  let megaElapsed = 0;
  let isMegaPlaying = !prefersReducedMotion;
  const MEGA_DURATION = 5500;

  function goToSlide(idx) {
    activeSlide = (idx + totalSlides) % totalSlides;
    megaTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    megaDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeSlide));
    megaSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
    if (megaSceneCounter) {
      megaSceneCounter.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
    }
    megaElapsed = 0;
    if (megaProgressFill) megaProgressFill.style.width = '0%';
  }

  // Front-Page 3D Animation Video Reel Player
  const heroCinemaStage = document.getElementById('heroCinemaStage');
  const cinemaScenes = Array.from(document.querySelectorAll('#cinemaScenes .cinema-scene'));
  const cinemaDots = Array.from(document.querySelectorAll('#cinemaDots .cinema-dot'));
  const cinemaTimecode = document.getElementById('cinemaTimecode');
  const cinemaProgressFill = document.getElementById('cinemaProgressFill');
  const cinemaToggleBtn = document.getElementById('cinemaToggleBtn');
  const cinemaNextBtn = document.getElementById('cinemaNextBtn');

  if (heroCinemaStage && cinemaScenes.length > 0) {
    const SCENE_DURATION = 3600;
    let activeSceneIdx = 0;
    let sceneElapsed = 0;
    let isReelPlaying = !prefersReducedMotion;
    let lastTick = performance.now();

    function renderCinemaScene(nextIdx) {
      activeSceneIdx = (nextIdx + cinemaScenes.length) % cinemaScenes.length;
      cinemaScenes.forEach((scene, i) => scene.classList.toggle('is-active', i === activeSceneIdx));
      cinemaDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeSceneIdx));
      if (cinemaTimecode) {
        cinemaTimecode.textContent = `${String(activeSceneIdx + 1).padStart(2, '0')} / ${String(cinemaScenes.length).padStart(2, '0')}`;
      }
      sceneElapsed = 0;
      if (cinemaProgressFill) cinemaProgressFill.style.width = '0%';
    }

    function setReelPlaying(playing) {
      isReelPlaying = playing;
      heroCinemaStage.classList.toggle('is-paused', !playing);
      if (cinemaToggleBtn) {
        cinemaToggleBtn.textContent = playing ? '⏸' : '▶';
        cinemaToggleBtn.setAttribute('aria-label', playing ? 'Pause 3D reel' : 'Play 3D reel');
      }
      lastTick = performance.now();
    }

    function tickCinemaReel(now) {
      if (isReelPlaying) {
        const dt = Math.min(120, now - lastTick);
        sceneElapsed += dt;
        if (sceneElapsed >= SCENE_DURATION) {
          renderCinemaScene(activeSceneIdx + 1);
        } else if (cinemaProgressFill) {
          cinemaProgressFill.style.width = `${((sceneElapsed / SCENE_DURATION) * 100).toFixed(1)}%`;
        }
      }
      lastTick = now;
      requestAnimationFrame(tickCinemaReel);
    }

    if (cinemaToggleBtn) {
      cinemaToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setReelPlaying(!isReelPlaying);
      });
    }

    if (cinemaNextBtn) {
      cinemaNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        renderCinemaScene(activeSceneIdx + 1);
      });
    }

    cinemaDots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        renderCinemaScene(Number(dot.dataset.cinemaScene));
      });
    });

    if (prefersReducedMotion) {
      setReelPlaying(false);
    } else {
      requestAnimationFrame(tickCinemaReel);
    }
  }

  // Front Page 3D Scroll Reveal
  const revealTargets = Array.from(
    document.querySelectorAll(
      '.collections-banner-section, .bestsellers-section, .full-banner-section, .big-promo-section, .highlights-section, .ration-section, .parchi-section, .ratings-hub-section, .gallery-section, .store-info-section'
    )
  );
  if (revealTargets.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal-3d'));
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-3d-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => revealObs.observe(el));
  }

  document.getElementById('megaPrevBtn').addEventListener('click', () => goToSlide(activeSlide - 1));
  document.getElementById('megaNextBtn').addEventListener('click', () => goToSlide(activeSlide + 1));
  megaDots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
  });

  function setMegaPlaying(playing) {
    isMegaPlaying = playing;
    if (megaSlider) megaSlider.classList.toggle('is-paused', !playing);
    if (megaPlayToggleBtn) {
      megaPlayToggleBtn.textContent = playing ? '⏸' : '▶';
      megaPlayToggleBtn.setAttribute('aria-label', playing ? 'Pause 3D video banners' : 'Play 3D video banners');
    }
  }

  if (megaPlayToggleBtn) {
    megaPlayToggleBtn.addEventListener('click', () => setMegaPlaying(!isMegaPlaying));
  }

  let megaLastTick = performance.now();
  function tickMegaSlider(now) {
    if (isMegaPlaying) {
      const dt = Math.min(120, now - megaLastTick);
      megaElapsed += dt;
      if (megaElapsed >= MEGA_DURATION) {
        goToSlide(activeSlide + 1);
      } else if (megaProgressFill) {
        megaProgressFill.style.width = `${((megaElapsed / MEGA_DURATION) * 100).toFixed(1)}%`;
      }
    }
    megaLastTick = now;
    requestAnimationFrame(tickMegaSlider);
  }

  if (prefersReducedMotion) {
    setMegaPlaying(false);
  } else {
    requestAnimationFrame(tickMegaSlider);
  }

  if (megaSlider && !prefersReducedMotion) {
    megaSlider.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const activeVisual = megaSlides[activeSlide]?.querySelector('.mega-slide-visual');
      if (!activeVisual) return;
      const rect = megaSlider.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      activeVisual.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    });
    megaSlider.addEventListener('pointerleave', () => {
      megaSlides.forEach((slide) => {
        const vis = slide.querySelector('.mega-slide-visual');
        if (vis) vis.style.transform = '';
      });
    });
  }

  // Swipe support for mobile on Mega Banner
  let touchStartX = 0;
  megaSlider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  megaSlider.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) goToSlide(diff < 0 ? activeSlide + 1 : activeSlide - 1);
  }, { passive: true });

  // Banner quick category jumps & action buttons
  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-cat]');
    if (!jumpBtn) return;
    activeCategory = jumpBtn.dataset.jumpCat;
    renderCategories();
    renderProducts();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('bannerAddMilkBtn').addEventListener('click', () => {
    const milk = PRODUCTS.find((p) => p.id === 'fresh-milk');
    if (!milk) return;
    const oneLitre = milk.variants[1] || milk.variants[0];
    addItemToCart({
      id: milk.id,
      name: milk.name,
      variant: oneLitre.label,
      price: oneLitre.price,
      mrp: oneLitre.mrp
    });
  });

  document.getElementById('midBannerAddPackBtn').addEventListener('click', () => {
    addItemToCart(SPECIAL_BUNDLES['ration-family']);
  });

  // Best Sellers Horizontal 3D Slider
  const bestSellerTrack = document.getElementById('bestSellerTrack');
  const BEST_SELLER_IDS = ['red-apples', 'alphonso-mangoes', 'plush-teddy', 'cotton-tshirt', 'orange-juice', 'potato-wafers', 'stone-pizza', 'atta-sharbati', 'cow-ghee', 'green-elaichi'];

  // Interactive 3D Tilt on Product Cards, Collection Banners & Gallery Cards
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const card = e.target.closest('.product-card, .collection-banner, .gallery-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = ((0.5 - y) * 7).toFixed(2);
      const ry = ((x - 0.5) * 8).toFixed(2);
      card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    document.addEventListener(
      'pointerleave',
      (e) => {
        const card = e.target.closest && e.target.closest('.product-card, .collection-banner, .gallery-card');
        if (card) card.style.transform = '';
      },
      true
    );
  }

  function renderBestSellers() {
    bestSellerTrack.innerHTML = BEST_SELLER_IDS.map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return '';
      const v = p.variants[0];
      const disc = Math.round(((v.mrp - v.price) / v.mrp) * 100);
      return `
        <article class="bestseller-slide">
          <div class="product-media${p.image ? ' has-photo' : ''}" data-cat="${p.category}" data-action="quick-view" data-id="${p.id}">
            <span class="product-discount-badge">${disc}% OFF</span>
            ${p.art}
            ${p.image ? `<img src="${p.image}" alt="${p.name}"${p.fit === 'contain' ? ' class="is-contain"' : ''} loading="lazy" onerror="this.parentElement.classList.remove('has-photo');this.remove()" />` : ''}
          </div>
          <div class="product-meta-row">
            <span class="product-cat-label">${v.label}</span>
            <span class="product-rating">★ 4.9</span>
          </div>
          <h3 class="product-name" data-action="quick-view" data-id="${p.id}">${p.name}</h3>
          <div class="product-bottom">
            <div class="product-price-box">
              <span class="product-price">${formatINR(v.price)}</span>
              <span class="product-mrp">${formatINR(v.mrp)}</span>
            </div>
            <button type="button" class="add-btn" data-best-add="${p.id}">+ Add</button>
          </div>
        </article>
      `;
    }).join('');
  }

  bestSellerTrack.addEventListener('click', (e) => {
    const qv = e.target.closest('[data-action="quick-view"]');
    if (qv) {
      openQuickView(qv.dataset.id);
      return;
    }
    const addBtn = e.target.closest('[data-best-add]');
    if (!addBtn) return;
    const p = PRODUCTS.find((item) => item.id === addBtn.dataset.bestAdd);
    if (!p) return;
    const v = p.variants[0];
    addItemToCart({ id: p.id, name: p.name, variant: v.label, price: v.price, mrp: v.mrp });
  });

  document.getElementById('bestPrevBtn').addEventListener('click', () => {
    bestSellerTrack.scrollBy({ left: -280, behavior: 'smooth' });
  });
  document.getElementById('bestNextBtn').addEventListener('click', () => {
    bestSellerTrack.scrollBy({ left: 280, behavior: 'smooth' });
  });

  // Customer Ratings Hub & Reviews Slider
  const reviewsTrack = document.getElementById('reviewsTrack');
  const totalRatingsCountEl = document.getElementById('totalRatingsCount');
  let totalRatingsCount = 1284;
  let pickedStars = 5;

  const REVIEWS = [
    {
      name: 'Sunita Sharma',
      area: 'Shastri Nagar',
      stars: 5,
      text: 'Their unpolished toor dal and MP Sharbati atta taste completely different from supermarket packs. Delivered in 15 minutes!'
    },
    {
      name: 'Rohit Verma',
      area: 'Patel Chowk',
      stars: 5,
      text: 'The Quick Kirana Parchi feature is a lifesaver for my parents. They just send a short slip and Varun Ji packs everything neatly.'
    },
    {
      name: 'Meena Agrawal',
      area: 'Civil Lines',
      stars: 5,
      text: 'Transparent MRP discounts, fresh stock dates, and super polite staff. Our go-to store for monthly family ration.'
    },
    {
      name: 'Amit Kulkarni',
      area: 'Main Market',
      stars: 5,
      text: 'Ordered Pure A2 Cow Ghee and Kashmiri Mirch — aroma is authentic and packaging was leak-proof.'
    },
    {
      name: 'Neha Bansal',
      area: 'Sector 4',
      stars: 4,
      text: 'Morning milk & paneer always arrive on time before 7:30 AM. Love the digital scale weight guarantee.'
    }
  ];

  function renderReviews() {
    reviewsTrack.innerHTML = REVIEWS.map(
      (rev) => `
        <blockquote class="review-card">
          <div>
            <div class="review-top">
              <div class="review-stars" aria-label="${rev.stars} out of 5 stars">${'★'.repeat(rev.stars)}${'☆'.repeat(5 - rev.stars)}</div>
              <span class="verified-buyer">✓ Verified Order</span>
            </div>
            <p>“${escapeHTML(rev.text)}”</p>
          </div>
          <footer>— <strong>${escapeHTML(rev.name)}</strong>, ${escapeHTML(rev.area)}</footer>
        </blockquote>
      `
    ).join('');
  }

  document.getElementById('revPrevBtn').addEventListener('click', () => {
    reviewsTrack.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.getElementById('revNextBtn').addEventListener('click', () => {
    reviewsTrack.scrollBy({ left: 340, behavior: 'smooth' });
  });

  const starButtons = Array.from(document.querySelectorAll('#starPicker .star-pick-btn'));
  const starPickLabel = document.getElementById('starPickLabel');
  const STAR_LABELS = { 1: '1 / 5 Poor', 2: '2 / 5 Fair', 3: '3 / 5 Good', 4: '4 / 5 Very Good', 5: '5 / 5 Excellent' };

  document.getElementById('starPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('.star-pick-btn');
    if (!btn) return;
    pickedStars = Number(btn.dataset.star);
    starButtons.forEach((b) => b.classList.toggle('is-lit', Number(b.dataset.star) <= pickedStars));
    starPickLabel.textContent = STAR_LABELS[pickedStars];
  });

  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('revName').value.trim();
    const area = document.getElementById('revArea').value.trim();
    const text = document.getElementById('revComment').value.trim();
    if (!name || !area || !text) return;

    REVIEWS.unshift({ name, area, stars: pickedStars, text });
    totalRatingsCount += 1;
    totalRatingsCountEl.textContent = `Based on ${totalRatingsCount.toLocaleString('en-IN')} verified orders`;
    renderReviews();
    reviewsTrack.scrollTo({ left: 0, behavior: 'smooth' });
    e.target.reset();
    pickedStars = 5;
    starButtons.forEach((b) => b.classList.add('is-lit'));
    starPickLabel.textContent = STAR_LABELS[5];
    showToast(`Thank you ${name}! Your ${REVIEWS[0].stars}★ review is live.`);
  });

  document.getElementById('miniCartOpenBtn').addEventListener('click', openCart);

  // Live Flash Offer Countdown Timer
  const flashTimerEl = document.getElementById('flashTimer');
  if (flashTimerEl) {
    let secondsLeft = 2 * 3600 + 45 * 60;
    setInterval(() => {
      secondsLeft = secondsLeft > 0 ? secondsLeft - 1 : 2 * 3600 + 45 * 60;
      const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
      const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
      const s = String(secondsLeft % 60).padStart(2, '0');
      flashTimerEl.textContent = `🔥 Deal Ends ${h}:${m}:${s}`;
    }, 1000);
  }

  // Set current date on Parchi header & year in footer
  const today = new Date();
  document.getElementById('parchiDate').textContent = today.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  document.getElementById('currentYear').textContent = String(today.getFullYear());

  // V-MART Store & 3D Product Images Gallery
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryTabs = Array.from(document.querySelectorAll('#galleryTabs .gallery-tab'));
  const galleryLightboxBackdrop = document.getElementById('galleryLightboxBackdrop');
  const galleryLightboxImg = document.getElementById('galleryLightboxImg');
  const galleryLightboxTag = document.getElementById('galleryLightboxTag');
  const galleryLightboxTitle = document.getElementById('galleryLightboxTitle');
  const galleryLightboxSub = document.getElementById('galleryLightboxSub');
  const galleryLightboxJumpBtn = document.getElementById('galleryLightboxJumpBtn');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  let activeGalleryFilter = 'all';
  let activeLightboxTarget = { cat: 'all', productId: null };

  const GALLERY_ITEMS = [
    { image: 'store-supermart.jpg', cat: 'store', tag: 'Store Tour', title: 'Inside V-MART Superstore', sub: 'Organized shelves, drinks chiller & express checkout counter', jumpCat: 'all', featured: true },
    { image: 'store-exterior.jpg', cat: 'store', tag: 'Storefront', title: 'V-MART Neighborhood Entrance', sub: 'Open daily 7:00 AM – 10:30 PM at Shastri Nagar Main Road', jumpCat: 'all' },
    { image: 'store-aisles.jpg', cat: 'store', tag: 'Aisles', title: 'Stocked Grocery & Ration Aisles', sub: 'Fresh grains, cold-pressed oils, snacks & daily essentials', jumpCat: 'grains' },
    { image: 'store-produce.jpg', cat: 'store', tag: 'Produce Rack', title: 'Morning Harvest Fruit Racks', sub: 'Sorted daily on wooden baskets for farm-fresh quality', jumpCat: 'fruits' },

    { image: 'atta-sharbati.jpg', cat: 'grocery', tag: 'Grocery & Atta', title: 'MP Sharbati Chakki Atta', sub: 'Fresh stone-milled whole wheat flour for soft rotis', jumpCat: 'grains', productId: 'atta-sharbati' },
    { image: 'cow-ghee.jpg', cat: 'grocery', tag: 'Ghee & Oils', title: 'Pure A2 Desi Cow Ghee', sub: 'Bilona-style golden jar with rich traditional aroma', jumpCat: 'oils', productId: 'cow-ghee' },
    { image: 'chitra-rajma.jpg', cat: 'grocery', tag: 'Dals & Pulses', title: 'Kashmiri Chitra Rajma', sub: 'Quick-cook unpolished speckled rajma beans', jumpCat: 'dals', productId: 'chitra-rajma' },
    { image: 'green-elaichi.jpg', cat: 'grocery', tag: 'Masale & Spices', title: 'Bold Malabar Green Elaichi', sub: '8mm aromatic whole green cardamom pods', jumpCat: 'spices', productId: 'green-elaichi' },

    { image: 'plush-teddy.jpg', cat: 'lifestyle', tag: 'Kids Toys', title: 'Soft Huggy Plush Teddy Bear', sub: 'Huggable 3D velvet finish plush toy for gifting', jumpCat: 'toys', productId: 'plush-teddy', featured: true },
    { image: 'diecast-car.jpg', cat: 'lifestyle', tag: 'Kids Toys', title: 'Turbo Metal Die-Cast Toy Car', sub: 'Pull-back racing car with metallic finish', jumpCat: 'toys', productId: 'diecast-car' },
    { image: 'denim-jeans.jpg', cat: 'lifestyle', tag: 'Clothes & Fashion', title: 'Stretch Indigo Denim Jeans', sub: 'Tailored slim-fit everyday denim collection', jumpCat: 'clothes', productId: 'denim-jeans' },
    { image: 'street-sneakers.jpg', cat: 'lifestyle', tag: 'Footwear', title: 'Cushioned Everyday Street Sneakers', sub: 'Lightweight everyday walking & street shoes', jumpCat: 'clothes', productId: 'street-sneakers' },

    { image: 'red-apples.jpg', cat: 'fresh', tag: 'Fruits', title: 'Himachali Crispy Red Apples', sub: 'Crisp, juicy mountain orchard apples picked fresh', jumpCat: 'fruits', productId: 'red-apples' },
    { image: 'alphonso-mangoes.jpg', cat: 'fresh', tag: 'Seasonal Hit', title: 'Ratnagiri Alphonso Mangoes', sub: 'Naturally ripened sweet GI-tagged mangoes', jumpCat: 'fruits', productId: 'alphonso-mangoes' },
    { image: 'stone-pizza.jpg', cat: 'fresh', tag: 'Ready Foods', title: 'Fresh Mozzarella Margherita Pizza', sub: 'Stone-baked pizza base with basil & melted cheese', jumpCat: 'foods', productId: 'stone-pizza' },
    { image: 'potato-wafers.jpg', cat: 'fresh', tag: 'Wafers & Crunch', title: 'Classic Salted Crispy Potato Wafers', sub: 'Thin golden kettle-crisp snack wafers', jumpCat: 'wafers', productId: 'potato-wafers', fit: 'contain' }
  ];

  function renderGallery() {
    if (!galleryGrid) return;
    const filtered = activeGalleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.cat === activeGalleryFilter);

    galleryGrid.innerHTML = filtered
      .map((item, idx) => `
        <button
          type="button"
          class="gallery-card ${activeGalleryFilter === 'all' && item.featured ? 'gallery-card--featured' : ''}"
          data-gallery-idx="${GALLERY_ITEMS.indexOf(item)}"
          aria-label="Preview ${escapeHTML(item.title)}"
        >
          <img src="${item.image}" alt="${escapeHTML(item.title)}"${item.fit === 'contain' ? ' class="is-contain-photo"' : ''} loading="lazy" />
          <div class="gallery-card-overlay">
            <span class="gallery-card-badge">${escapeHTML(item.tag)}</span>
            <div class="gallery-card-caption">
              <strong>${escapeHTML(item.title)}</strong>
              <span>${escapeHTML(item.sub)}</span>
            </div>
          </div>
        </button>
      `)
      .join('');
  }

  function openGalleryLightbox(item) {
    if (!galleryLightboxBackdrop || !item) return;
    galleryLightboxImg.src = item.image;
    galleryLightboxImg.alt = item.title;
    galleryLightboxImg.className = item.fit === 'contain' ? 'is-contain-photo' : '';
    galleryLightboxTag.textContent = item.tag;
    galleryLightboxTitle.textContent = item.title;
    galleryLightboxSub.textContent = item.sub;
    activeLightboxTarget = { cat: item.jumpCat || 'all', productId: item.productId || null };
    if (galleryLightboxJumpBtn) {
      galleryLightboxJumpBtn.textContent = item.productId ? 'View Product Details →' : 'Browse This Section →';
    }
    galleryLightboxBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGalleryLightbox() {
    if (!galleryLightboxBackdrop) return;
    galleryLightboxBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeGalleryFilter = tab.dataset.galleryCat || 'all';
      galleryTabs.forEach((t) => {
        const isSel = t === tab;
        t.classList.toggle('is-active', isSel);
        t.setAttribute('aria-selected', String(isSel));
      });
      renderGallery();
    });
  });

  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-gallery-idx]');
      if (!card) return;
      const item = GALLERY_ITEMS[Number(card.dataset.galleryIdx)];
      if (item) openGalleryLightbox(item);
    });
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeGalleryLightbox);
  if (galleryLightboxBackdrop) {
    galleryLightboxBackdrop.addEventListener('click', (e) => {
      if (e.target === galleryLightboxBackdrop) closeGalleryLightbox();
    });
  }

  if (galleryLightboxJumpBtn) {
    galleryLightboxJumpBtn.addEventListener('click', () => {
      const { cat, productId } = activeLightboxTarget;
      closeGalleryLightbox();
      if (productId) {
        openQuickView(productId);
        return;
      }
      activeCategory = cat;
      renderCategories();
      renderProducts();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Initial Render
  renderCategories();
  renderBestSellers();
  renderProducts();
  renderRationPacks();
  renderGallery();
  renderReviews();
  updateCartUI();
})();
