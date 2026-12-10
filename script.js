/* ==========================================================================
   Varun Kirana Store — Interactive Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 299;
  const DELIVERY_FEE = 20;
  const STORAGE_KEY = 'varun_kirana_cart_v1';

  const CATEGORIES = [
    { id: 'all', label: 'All Essentials', icon: '🧺' },
    { id: 'grains', label: 'Atta & Grains', icon: '🌾' },
    { id: 'dals', label: 'Dals & Pulses', icon: '🥣' },
    { id: 'oils', label: 'Oils & Ghee', icon: '🫙' },
    { id: 'spices', label: 'Masale & Spices', icon: '🌶️' },
    { id: 'dairy', label: 'Dairy & Fresh', icon: '🥛' },
    { id: 'tea', label: 'Tea & Snacks', icon: '☕' },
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
          <ellipse cx="80" cy="108" rx="48" ry="6" fill="rgba(43,9,18,0.12)"/>
          <path d="M52 14h18v8H52z" fill="#0F766E"/>
          <path d="M61 14v-4h12" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
          <rect x="40" y="28" width="42" height="74" rx="12" fill="#14B8A6"/>
          <rect x="47" y="46" width="28" height="36" rx="6" fill="#FFFDF9"/>
          <circle cx="61" cy="64" r="9" fill="#FACC15"/>
          <rect x="86" y="34" width="38" height="68" rx="9" fill="#0284C7"/>
          <rect x="92" y="48" width="26" height="34" rx="5" fill="#FFFDF9"/>
          <circle cx="105" cy="65" r="7" fill="#38BDF8"/>
          <circle cx="126" cy="96" r="10" fill="#FDE047" stroke="#EAB308" stroke-width="2"/>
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
      image: 'images/atta-sharbati.jpg',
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
      image: 'images/basmati-rice.jpg',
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
      image: 'images/thick-poha.jpg',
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
      image: 'images/toor-dal.jpg',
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
      image: 'images/moong-dal.jpg',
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
      image: 'images/kabuli-chana.jpg',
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
      image: 'images/cow-ghee.jpg',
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
      image: 'images/mustard-oil.jpg',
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
      image: 'images/groundnut-oil.jpg',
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
      image: 'images/kashmiri-mirch.jpg',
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
      image: 'images/haldi-powder.jpg',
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
      image: 'images/jeera-masala.jpg',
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Glass_of_milk.jpg?width=800',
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Homemade_Paneer_cottage_cheese_cut_into_cubes.JPG?width=800',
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kulhad_Chai.jpg?width=800',
      art: createProductSVG('chaiKulhad', '#800020', '#F59E0B'),
      variants: [
        { label: '250 g', price: 135, mrp: 160 },
        { label: '500 g', price: 260, mrp: 310 }
      ]
    },
    {
      id: 'makhana-mix',
      name: 'Roasted Makhana & Namkeen',
      hindi: 'भुना मखाना व नमकीन',
      category: 'tea',
      tag: 'Evening Tea',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phool_Makhana_%28Roasted_Fox_Nuts%29.jpg?width=800',
      art: createProductSVG('makhanaBowl', '#800020', '#FDE68A'),
      variants: [
        { label: '200 g', price: 125, mrp: 155 }
      ]
    },
    {
      id: 'california-almonds',
      name: 'Crunchy Mamra & Almonds',
      hindi: 'ताज़ा बादाम गिरी',
      category: 'tea',
      tag: 'Premium Grade',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Almonds.jpg?width=800',
      art: createProductSVG('bowl', '#B45309', '#FDE68A'),
      variants: [
        { label: '250 g', price: 225, mrp: 270 },
        { label: '500 g', price: 435, mrp: 520 }
      ]
    },
    {
      id: 'home-care-duo',
      name: 'Lemon Dishwash & Detergent Pack',
      hindi: 'बर्तन व कपड़ा धुलाई कॉम्बो',
      category: 'home',
      tag: 'Value Duo',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Afwasmiddel.jpg?width=800',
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Handmade_soap.jpg?width=800',
      art: createProductSVG('pack', '#B45309', '#FDE68A'),
      variants: [
        { label: '4 x 100 g', price: 148, mrp: 180 }
      ]
    }
  ];

  const SPECIAL_BUNDLES = {
    'hero-starter-combo': {
      id: 'hero-starter-combo',
      name: 'Essential Kitchen Starter Combo',
      variant: '4 Items Bundle',
      price: 649,
      mrp: 794
    },
    'ration-bachelor': {
      id: 'ration-bachelor',
      name: 'Smart Bachelor / Couple Pack',
      variant: '7 Staples • 15 Days',
      tag: 'Starter Pack',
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
  const mobileBottomCartCount = document.getElementById('mobileBottomCartCount');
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
            <div class="product-media" data-cat="${product.category}" data-action="quick-view" data-id="${product.id}" title="Click for item details">
              ${discountPct > 0 ? `<span class="product-discount-badge">${discountPct}% OFF</span>` : ''}
              <span class="product-tag-badge">${product.tag}</span>
              ${product.art}
              ${
                product.image
                  ? `<img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.remove()" />`
                  : ''
              }
            </div>
            <div class="product-meta-row">
              <span class="product-cat-label">${catLabel}</span>
              <span class="product-rating" aria-label="Rated 4.9 out of 5">★ 4.9</span>
            </div>
            <h3 class="product-name" data-action="quick-view" data-id="${product.id}">${product.name}</h3>
            <p class="product-hindi" lang="hi">${product.hindi}</p>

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

  function addItemToCart({ id, name, variant, price, mrp }) {
    const key = getCartKey(id, variant);
    const existing = findCartItem(key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ key, id, name, variant, price, mrp, qty: 1 });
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
    mobileBottomCartCount.textContent = itemCount;
    cartItemSummary.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'} selected`;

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
      <div class="qv-media" data-cat="${product.category}">
        ${discountPct > 0 ? `<span class="product-discount-badge">${discountPct}% OFF</span>` : ''}
        ${product.art}
        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}" onerror="this.remove()" />`
            : ''
        }
      </div>
      <div class="qv-details">
        <span class="product-cat-label">${catLabel} • ${product.tag}</span>
        <h2 id="qvTitle">${product.name}</h2>
        <p class="product-hindi" lang="hi">${product.hindi}</p>
        <p class="qv-desc">
          Freshly stocked at Varun Kirana Store with digital weight guarantee and clean hygienic packing. Ideal for everyday Indian home cooking.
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

  // Copy top ribbon coupon code
  document.querySelector('[data-copy-code]').addEventListener('click', (e) => {
    const code = e.currentTarget.dataset.copyCode;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    couponInput.value = code;
    showToast(`Coupon ${code} copied! Apply in basket on ₹499+`);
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

    const slipText = `VARUN KIRANA STORE — PARCHI\nCustomer: ${name} (${phone})\n-----------------------------\n${listText}\n-----------------------------\nStatus: Queued for counter packing`;
    parchiSlipPreview.textContent = slipText;
    parchiFormEl.hidden = true;
    parchiSentBox.hidden = false;
    showToast(`Parchi logged for ${name}! Varun Ji will confirm shortly.`);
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
    const orderId = `VKS-${Math.floor(100000 + Math.random() * 900000)}`;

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
    setTimeout(() => mobileSearchInput.focus(), 220);
  });

  // Escape key closes drawers/modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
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

  // Interactive 3D mouse tilt on hero showcase card
  const heroTiltCard = document.getElementById('heroTiltCard');
  if (heroTiltCard && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const glare = heroTiltCard.querySelector('.showcase-glare');
    heroTiltCard.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 11;
      const rotateX = (0.5 - y) * 9;
      heroTiltCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.42), transparent 58%)`;
      }
    });
    heroTiltCard.addEventListener('pointerleave', () => {
      heroTiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // Big 3D Promotional Banner Slider
  const megaSlider = document.getElementById('megaBannerSlider');
  const megaTrack = document.getElementById('megaSlidesTrack');
  const megaDots = Array.from(document.querySelectorAll('#megaDots .mega-dot'));
  let activeSlide = 0;
  const totalSlides = megaDots.length;

  function goToSlide(idx) {
    activeSlide = (idx + totalSlides) % totalSlides;
    megaTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    megaDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeSlide));
  }

  document.getElementById('megaPrevBtn').addEventListener('click', () => goToSlide(activeSlide - 1));
  document.getElementById('megaNextBtn').addEventListener('click', () => goToSlide(activeSlide + 1));
  megaDots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
  });

  // Swipe support for mobile on Mega Banner
  let touchStartX = 0;
  megaSlider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  megaSlider.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) goToSlide(diff < 0 ? activeSlide + 1 : activeSlide - 1);
  }, { passive: true });

  let sliderTimer = setInterval(() => goToSlide(activeSlide + 1), 5500);
  megaSlider.addEventListener('mouseenter', () => clearInterval(sliderTimer));
  megaSlider.addEventListener('mouseleave', () => {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => goToSlide(activeSlide + 1), 5500);
  });

  // Banner quick category jumps & action buttons
  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-cat]');
    if (!jumpBtn) return;
    activeCategory = jumpBtn.dataset.jumpCat;
    renderCategories();
    renderProducts();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('bannerCopyVarun50').addEventListener('click', () => {
    if (navigator.clipboard) navigator.clipboard.writeText('VARUN50').catch(() => {});
    couponInput.value = 'VARUN50';
    showToast('VARUN50 copied! Apply in basket on orders ₹499+');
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
  const BEST_SELLER_IDS = ['atta-sharbati', 'toor-dal', 'cow-ghee', 'basmati-rice', 'kashmiri-mirch', 'mustard-oil', 'haldi-powder', 'jeera-masala'];

  function renderBestSellers() {
    bestSellerTrack.innerHTML = BEST_SELLER_IDS.map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return '';
      const v = p.variants[0];
      const disc = Math.round(((v.mrp - v.price) / v.mrp) * 100);
      return `
        <article class="bestseller-slide">
          <div class="product-media" data-cat="${p.category}" data-action="quick-view" data-id="${p.id}">
            <span class="product-discount-badge">${disc}% OFF</span>
            ${p.art}
            ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.remove()" />` : ''}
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

  // Set current date on Parchi header & year in footer
  const today = new Date();
  document.getElementById('parchiDate').textContent = today.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  document.getElementById('currentYear').textContent = String(today.getFullYear());

  // Initial Render
  renderCategories();
  renderBestSellers();
  renderProducts();
  renderRationPacks();
  renderReviews();
  updateCartUI();
})();
