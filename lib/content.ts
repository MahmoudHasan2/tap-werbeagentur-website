// Text and images taken from tap-werbeagentur.com (original URLs).

/** A picture from public/media at a given width (and optional height, cropped). */
export const z = (file: string, w = 1440, h?: number) => `/media/${w}x${h ?? 0}/${file}`;

export const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}`;

export const LOGO = z("logo-tap-AoP4w8xOpvHa7Gwv.png", 768);

export const IMG = {
  studio: "gemini_generated_image_r7uf9tr7uf9tr7uf-mp84407DyxfPe3Lq.png",
  lichtHandwerk: "chatgpt-image-5.-okt.-2025-13_22_56-mP433GJ341uKDWvR.png",
  leuchtbuchstabenAso: "chatgpt-image-5.-okt.-2025-13_34_02-mp844P8qnafrow5z.png",
  corporateDesign: "chatgpt-image-5.-okt.-2025-13_29_06-Y4LPPKbNGOCQxv7D.png",
  digitaldruckPrinter: "chatgpt-image-5.-okt.-2025-14_31_33-dOqZZ9wL88TlwZ96.png",
  digitalDisplay: "chatgpt-image-5.-okt.-2025-14_35_32-YrD44P05D3u512rl.png",
  teamLightbox: "gemini_generated_image_p5cbdip5cbdip5cb-mjE4bLaW8zhMqg58.png",
  letters3d: "chatgpt-image-7.-okt.-2025-21_26_06-Y4LP9EJlBeTjX8lq.png",
  officeTeam: "gemini_generated_image_z2bayaz2bayaz2ba-Aq2Gb05e8WURe79k.png",
  crazyChicken: "gemini_generated_image_y71sscy71sscy71s-mxB2bxLvWpcDnbB9.png",
  heatPress: "unnamed-A0xv94Nx9xCX4EG7.jpg",
  officePrinter: "gemini_generated_image_afy5h8afy5h8afy5-YNqMbX7noRh2DNPk.png",
  officePlotter: "gemini_generated_image_n8kn9cn8kn9cn8kn-YNqMbXQGVbf5rvv0.png",
  officeDesign: "gemini_generated_image_b5ayu7b5ayu7b5ay-AE07WqNG7jTPPBgV.png",
  lichtdesign: "gemini_generated_image_9h1qso9h1qso9h1q-mp844040J3t8wlGl.png",
  branding: "gemini_generated_image_yj5dzqyj5dzqyj5d-Yg244xjWJGTExPbg.png",
  neonMagia: "chatgpt-image-7.-okt.-2025-22_01_57-A3Ql9E0lJNTjV200.png",
  logo3d: "gemini_generated_image_9wji5w9wji5w9wji-YrD4bLnOOvUQo9rR.png",
  polymer: "gemini_generated_image_pse4mppse4mppse4-AoP44Qx7vEiM0xWw.png",
  lightboxes: "chatgpt-image-5.-okt.-2025-18_33_19-YNqMML671buRn0Zq.png",
  plotter: "gemini_generated_image_rf4q0rf4q0rf4q0r-Yg244X6xEES613RE.png",
  uberUns: "chatgpt-image-5.-okt.-2025-14_02_34-mp844Pw93Zh4P0G0.png",
  druck3d: "chatgpt-image-5.-okt.-2025-18_16_56-A1azzN3zbEIKPEG9.png",
  leuchtbuchstaben: "chatgpt-image-5.-okt.-2025-16_23_00-d95ZZv015qhp5o54.png",
  impressum: "gemini_generated_image_isayj0isayj0isay-m2WqqgvzwRTLGVoM.png",
  dtf: "gemini_generated_image_yf7ildyf7ildyf7i-m7VDDgykL7UolqK0.png",
  flockPlotter: "gemini_generated_image_cpf6k2cpf6k2cpf6-AE077Xyow3SRLwzk.png",
  tshirt: "chatgpt-image-5.-okt.-2025-20_01_07-dOqZZ6lW30cyB9vB.png",
  polo: "chatgpt-image-5.-okt.-2025-19_58_49-m6L22x4480UoaJMo.png",
  pullover: "chatgpt-image-5.-okt.-2025-20_03_00-YrD44oX32WfEk2xg.png",
  zipper: "chatgpt-image-5.-okt.-2025-20_16_55-mv0PPywxXjsRMEpL.png",
  cap: "chatgpt-image-5.-okt.-2025-20_15_04-AQEeevq0EgUW4zEQ.png",
  apron: "chatgpt-image-5.-okt.-2025-20_19_32-mePggkqRVgfj13we.png",
  kontakt:
    "microphone-business-woman-customer-service-agent-with-headset-smile-career-as-consultant-female-person-pride-confidence-support-commercial-advice-coworking-space-office-AGBzzoXLKMhw8qXb.jpg",
} as const;

export const UNSPLASH = {
  logoX: "1690766637215-76d8ae09e158",
  facade: "1603662784203-483b0a285be7",
} as const;

export const NAV = [
  { href: "/", label: "Startseite" },
  { href: "/corporate-design", label: "Corporate Design" },
  { href: "/werbetechnik", label: "Werbetechnik" },
  { href: "/digitaldruck", label: "Digitaldruck" },
  { href: "/textildruck", label: "Textildruck" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/uber-uns", label: "Über uns" },
  { href: "/tap-link/", label: "Tap-Link" },
] as const;

export const CONTACT = {
  email: "info@tap-werbeagentur.com",
  phone: "+49 176 621 547 40",
  phoneHref: "tel:+4917662154740",
  whatsapp: "https://wa.me/4917662154740",
  instagram: "https://www.instagram.com/tap_werbeagentur?igsh=MWF5a3VlanVtMWFieQ==",
  tiktok: "https://www.tiktok.com/@tap.werbeagentur?_t=ZN-90IR946XV8I&_r=1",
  street: "Glockenstraße 5,",
  city: "30890 Barsinghausen",
  shop: "https://palegoldenrod-spoonbill-986482.hostingersite.com/",
} as const;

export const FAQ = [
  {
    q: "Was sind Leuchtbuchstaben?",
    a: "Leuchtbuchstaben sind beleuchtete Zeichen, die Marken visuell hervorheben und Emotionen erzeugen.",
  },
  {
    q: "Wie lange dauert die Produktion?",
    a: "Die Produktionszeit variiert je nach Projekt, beträgt jedoch in der Regel zwischen zwei und vier Wochen.",
  },
  {
    q: "Welche Materialien verwenden Sie?",
    a: "Wir verwenden hochwertige Materialien wie Acryl, Metall und LED-Technologie für langlebige und ästhetische Ergebnisse.",
  },
  {
    q: "Bieten Sie individuelle Designs an?",
    a: "Ja, wir erstellen maßgeschneiderte Designs, die auf die Bedürfnisse unserer Kunden abgestimmt sind.",
  },
  {
    q: "Wie kann ich Kontakt aufnehmen?",
    a: "Sie können uns über unser Kontaktformular oder telefonisch erreichen, um Ihr Projekt zu besprechen.",
  },
] as const;
