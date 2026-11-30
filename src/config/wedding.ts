/**
 * ============================================================================
 * VIKRANT WANKHEDE & GAYATRI PAWAR: WEDDING INVITATION CONFIGURATION
 * ============================================================================
 */

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface WeddingEvent {
  id: "haldi" | "sangeet" | "wedding";
  title: string;
  marathiSubtitle: string;
  dateLabel: string;
  timeOfDayLabel: string;
  venue: string;
  iconSrc: string;
  outfitIconSrc: string;
  dressCodeTitle: string;
  dressCodeSubtitle: string;
  swatches: ColorSwatch[];
  calendar: {
    title: string;
    dates: string;
    location: string;
    description: string;
  };
}

export interface PreWeddingPhoto {
  id: string;
  src: string;
  label: string;
  caption: string;
  aspect: "portrait" | "landscape";
}

export const WEDDING_CONFIG = {
  // 1. Couple & Invitation Header Details
  couple: {
    groomShort: "Vikrant",
    groomFull: "Vikrant Wankhede",
    brideShort: "Gayatri",
    brideFull: "Gayatri Pawar",
    monogram: "GV",
    preloaderDate: "29 . 12 . 2026",
    marathiBlessing: "॥ शुभमंगल सावधान ॥",
    marathiInviteTag: "सप्रेम निमंत्रण",
    scrollHeading: "THE WEDDING CELEBRATIONS",
    tagline: "Three days of celebration. A lifetime of togetherness.",
    dateBadgeLabel: "Save the Date: 29 & 30 Dec 2026",
    datesSummary: "29th & 30th December 2026",
    introParagraph:
      "With hearts full of joy, we invite you to be a part of our wedding celebrations, an enchanting blend of traditions, music, colours, laughter and cherished moments.",
    dressCodeIntro:
      "As we celebrate the beginning of a beautiful new chapter, here is the dress code for each occasion. Dress your finest and let the festivities unfold in style.",
  },

  // 2. Main Save the Date Google Calendar Event
  mainCalendarEvent: {
    title: "Vikrant Wankhede & Gayatri Pawar Wedding",
    startDate: "20261229",
    endDate: "20261231",
    location: "Shivtirth Lawn & Resort, Karanja Lad, Mangrulpir Road",
    details:
      "Join us for the wedding celebrations of Vikrant Wankhede and Gayatri Pawar at Shivtirth Lawn & Resort, Karanja Lad.",
  },

  // 3. Shri Ganesh Blessing
  ganeshBlessing: {
    invocation: "ॐ श्री गणेशाय नमः",
    shlokaLine1: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    shlokaLine2: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  },

  // 4. The Celebrations
  events: [
    {
      id: "haldi",
      title: "Haldi Soirée",
      marathiSubtitle: "हळद समारंभ",
      dateLabel: "29th December 2026",
      timeOfDayLabel: "Afternoon",
      venue: "Shivtirth Lawn & Resort, Karanja Lad",
      iconSrc: "/art/icon-haldi.png",
      outfitIconSrc: "/art/outfit-haldi.png",
      dressCodeTitle: "Afternoon, Blush & Pink Palette",
      dressCodeSubtitle: "Blush Pink, Rose & Gold",
      swatches: [
        { name: "Blush Pink", hex: "#F4B8C1" },
        { name: "Velvet Rose", hex: "#C85A72" },
        { name: "Brushed Gold", hex: "#D4AF37" },
      ],
      calendar: {
        title: "Haldi Soirée, Vikrant & Gayatri",
        dates: "20261229/20261230",
        location: "Shivtirth Lawn & Resort, Karanja Lad, Mangrulpir Road",
        description:
          "Haldi Soirée for Vikrant Wankhede and Gayatri Pawar. Dress Code: Afternoon, Blush & Pink Palette.",
      },
    },
    {
      id: "sangeet",
      title: "Sangeet Evening",
      marathiSubtitle: "संगीत संध्या",
      dateLabel: "29th December 2026",
      timeOfDayLabel: "Evening",
      venue: "Shivtirth Lawn & Resort, Karanja Lad",
      iconSrc: "/art/icon-sangeet.png",
      outfitIconSrc: "/art/outfit-sangeet.png",
      dressCodeTitle: "Evening, Western Glamour",
      dressCodeSubtitle: "Gold, Midnight Black & Emerald",
      swatches: [
        { name: "Liquid Gold", hex: "#D4AF37" },
        { name: "Midnight Black", hex: "#1B161B" },
        { name: "Royal Emerald", hex: "#145A46" },
      ],
      calendar: {
        title: "Sangeet Evening, Vikrant & Gayatri",
        dates: "20261229/20261230",
        location: "Shivtirth Lawn & Resort, Karanja Lad, Mangrulpir Road",
        description:
          "Sangeet Evening for Vikrant Wankhede and Gayatri Pawar. Dress Code: Evening, Western Glamour.",
      },
    },
    {
      id: "wedding",
      title: "The Wedding Ceremony",
      marathiSubtitle: "शुभमंगल, अक्षता व सप्तपदी",
      dateLabel: "30th December 2026",
      timeOfDayLabel: "Ceremony",
      venue: "Shivtirth Lawn & Resort, Karanja Lad",
      iconSrc: "/art/icon-wedding.png",
      outfitIconSrc: "/art/outfit-wedding.png",
      dressCodeTitle: "Traditional, Regal Elegance",
      dressCodeSubtitle: "Deep Maroon, Antique Gold & Ivory",
      swatches: [
        { name: "Deep Maroon", hex: "#6B1220" },
        { name: "Antique Gold", hex: "#D4AF37" },
        { name: "Warm Ivory", hex: "#FBF5E6" },
      ],
      calendar: {
        title: "The Wedding Ceremony, Vikrant & Gayatri",
        dates: "20261230/20261231",
        location: "Shivtirth Lawn & Resort, Karanja Lad, Mangrulpir Road",
        description:
          "The Wedding Ceremony of Vikrant Wankhede and Gayatri Pawar. Dress Code: Traditional, Regal Elegance.",
      },
    },
  ] satisfies WeddingEvent[],

  // 5. Couple Photo Gallery (drop real photos into public/images/prewedding-1.jpg .. 6.jpg)
  preWeddingPhotos: [
    {
      id: "moment-1",
      src: "/images/prewedding-1.jpg",
      label: "Photo 01",
      caption: "Vikrant & Gayatri",
      aspect: "portrait",
    },
    {
      id: "moment-2",
      src: "/images/prewedding-2.jpg",
      label: "Photo 02",
      caption: "Together",
      aspect: "landscape",
    },
    {
      id: "moment-3",
      src: "/images/prewedding-3.jpg",
      label: "Photo 03",
      caption: "Smiles & laughter",
      aspect: "landscape",
    },
    {
      id: "moment-4",
      src: "/images/prewedding-4.jpg",
      label: "Photo 04",
      caption: "Our story",
      aspect: "portrait",
    },
    {
      id: "moment-5",
      src: "/images/prewedding-5.jpg",
      label: "Photo 05",
      caption: "Warm memories",
      aspect: "portrait",
    },
    {
      id: "moment-6",
      src: "/images/prewedding-6.jpg",
      label: "Photo 06",
      caption: "December 2026",
      aspect: "landscape",
    },
  ] satisfies PreWeddingPhoto[],

  // 6. Closing Verse & Venue
  closing: {
    marathiClosing: "॥ आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे ॥",
    verse:
      "Let the colours be vibrant, the music unforgettable, the laughter endless and the memories timeless",
    warmSignOff:
      "We look forward to celebrating these cherished moments with you as Vikrant & Gayatri begin their forever.",
    footerLine: "WITH LOVE, LAUGHTER AND A CELEBRATION TO REMEMBER.",
  },
  venue: {
    heading: "THE VENUE",
    title: "Shivtirth Lawn & Resort",
    address: "Karanja Lad, Mangrulpir Road",
    googleMapsUrl: "https://share.google/JOuZXPTOlXTgH2a3v",
  },

  // 7. Ambient Audio Track ("Vadodora Chill Mix" by Kevin MacLeod, CC BY 4.0)
  audioPath: "/audio/ambient.mp3",
} as const;
