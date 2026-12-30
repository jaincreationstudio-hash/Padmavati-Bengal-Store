import { STORE_MEDIA, STORE_PHOTOS } from '../config/storeConfig';

export type Language = 'en' | 'kn';

export type CollectionKey = 'bangles' | 'jewellery' | 'fancy' | 'beauty';

export type GalleryCategory =
  | 'all'
  | 'interior'
  | 'bangles'
  | 'counter'
  | 'exterior'
  | 'collections'
  | 'owner';

export interface CollectionItem {
  id: CollectionKey;
  index: string;
  image: string;
  imageAlt: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  subItems: string[];
  enquiryNote: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  caption: string;
  alt: string;
  positionClass?: string;
  isStorePhoto?: boolean;
}

export interface HeroSlide {
  id: 'padmavati' | 'bangles' | 'jewellery' | 'beauty' | 'fancy';
  label: string;
  eyebrow: string;
  caption: string;
  image: string;
  alt: string;
  positionClass?: string;
}

export interface TranslationContent {
  langToggleLabel: string;
  langToggleAria: string;
  brandName: string;
  brandMain: string;
  brandSub: string;
  nav: {
    home: string;
    about: string;
    collections: string;
    occasions: string;
    video: string;
    gallery: string;
    visit: string;
    contact: string;
    whatsappCta: string;
    contactBtn: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    titleMain: string;
    titleSub: string;
    tagline: string;
    intro: string;
    kannadaAccent: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
    posterTitle: string;
    posterSubtitle: string;
    posterAlt: string;
    slides: HeroSlide[];
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    imageAlt: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  collectionsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreBtn: string;
    enquireBtn: string;
    modalSubheading: string;
    modalEnquireBtn: string;
    modalClose: string;
    noteNoPrice: string;
    items: CollectionItem[];
  };
  videoSection: {
    kicker: string;
    title: string;
    subtitle: string;
    playLabel: string;
    watchOnYoutube: string;
    caption: string;
  };
  occasions: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    listTitle: string;
    eventTypes: string[];
    directCall: string;
    directWhatsapp: string;
    formTitle: string;
    formSubtitle: string;
    optionalToggleShow: string;
    optionalToggleHide: string;
    submitBtn: string;
    whatsappNotice: string;
    openWhatsappAgain: string;
    copyMessage: string;
    copied: string;
    requiredNote: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      eventType: string;
      eventTypePlaceholder: string;
      eventDate: string;
      city: string;
      cityPlaceholder: string;
      productsRequired: string;
      productsPlaceholder: string;
      details: string;
      detailsPlaceholder: string;
      consent: string;
      venue: string;
      venuePlaceholder: string;
      guestCount: string;
      guestCountPlaceholder: string;
      quantity: string;
      quantityPlaceholder: string;
      colours: string;
      coloursPlaceholder: string;
      budget: string;
      budgetPlaceholder: string;
      additional: string;
      additionalPlaceholder: string;
    };
    errors: {
      fullName: string;
      phone: string;
      eventType: string;
      eventDate: string;
      city: string;
      productsRequired: string;
      details: string;
      consent: string;
    };
    budgetOptions: string[];
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    storePhotoLabel: string;
    storeShowcaseNote: string;
    filters: { id: GalleryCategory; label: string }[];
    videoCardTitle: string;
    videoCardSubtitle: string;
    videoCardBtn: string;
    lightboxEnquire: string;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
    items: GalleryItem[];
  };
  visit: {
    kicker: string;
    title: string;
    subtitle: string;
    coordinatesLabel: string;
    directionsBtn: string;
    openMapsBtn: string;
    contactBtn: string;
    mapTitle: string;
    noteNoStreet: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    storeLabel: string;
    ownerLabel: string;
    locationLabel: string;
    locationValue: string;
    phoneLabel: string;
    callBtn: string;
    whatsappBtn: string;
    directionsBtn: string;
    formTitle: string;
    formSubtitle: string;
    submitBtn: string;
    whatsappNotice: string;
    openWhatsappAgain: string;
    copyMessage: string;
    copied: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    errors: {
      name: string;
      phone: string;
      subject: string;
      message: string;
    };
  };
  floatingWhatsapp: {
    label: string;
    greeting: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    contactTitle: string;
    backToTop: string;
    copyright: string;
    ownerLine: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    langToggleLabel: 'ಕನ್ನಡ',
    langToggleAria: 'Switch language to Kannada',
    brandName: 'Padmavati Bengal Store',
    brandMain: 'PADMAVATI',
    brandSub: 'BENGAL & COSMETICS',
    nav: {
      home: 'Home',
      about: 'About Us',
      collections: 'Collections',
      occasions: 'Bridal & Events',
      video: 'Store Video',
      gallery: 'Gallery',
      visit: 'Visit Store',
      contact: 'Contact',
      whatsappCta: 'WhatsApp Enquiry',
      contactBtn: 'CONTACT',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'KALABURAGI (GULBARGA) · KARNATAKA',
      titleMain: 'PADMAVATI',
      titleSub: 'BENGAL STORE',
      tagline: 'Fine Bangles, Artificial Jewellery, Cosmetics & Fancy Elegance',
      intro:
        'Discover traditional glass and metal bangles, imitation jewellery, modern cosmetics, and festive fashion accessories — bringing everyday beauty and celebration elegance under one roof.',
      kannadaAccent: 'ಬಳೆಗಳು, ಕೃತಕ ಆಭರಣಗಳು, ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ',
      primaryCta: 'EXPLORE OUR COLLECTIONS',
      secondaryCta: 'WEDDING & FUNCTION ENQUIRY',
      scrollLabel: 'Scroll to explore',
      posterTitle: 'Shree Padmavati Devi',
      posterSubtitle: 'Blessings · Tradition · Kalaburagi',
      posterAlt: 'Sacred portrait of Goddess Padmavati Devi adorned with fresh jasmine, rose, and marigold garlands against brass plates and silk saree',
      slides: [
        {
          id: 'padmavati',
          label: 'Shree Padmavati',
          eyebrow: 'WITH THE BLESSINGS OF',
          caption: 'Shri 1008 Chintamani Parshwanath and Dharanendra Padmavati Devi',
          image: STORE_MEDIA.padmavatiPoster,
          alt: 'Sacred portrait of Shri 1008 Chintamani Parshwanath and Dharanendra Padmavati Devi adorned with fresh jasmine, rose, and marigold garlands',
          positionClass: 'object-[50%_24%]',
        },
        {
          id: 'bangles',
          label: 'Glass Bangles',
          eyebrow: 'GLASS & METAL BANGLES',
          caption: 'Auspicious Reds, Greens & Gold Accents',
          image: STORE_MEDIA.bangles,
          alt: 'Traditional glass bangles and ornate metal bangles on warm stone and muted rose silk',
          positionClass: 'object-center',
        },
        {
          id: 'jewellery',
          label: 'Artificial Jewellery',
          eyebrow: 'IMITATION JEWELLERY',
          caption: 'Traditional Necklaces & Festive Jhumkas',
          image: STORE_MEDIA.jewellery,
          alt: 'Gold-toned fashion choker necklace, pearl drops, and jhumka earrings on cream travertine',
          positionClass: 'object-center',
        },
        {
          id: 'beauty',
          label: 'Cosmetics & Beauty',
          eyebrow: 'BEAUTY & COSMETICS',
          caption: 'Modern Makeup, Lip Shades & Nail Enamels',
          image: STORE_MEDIA.beauty,
          alt: 'Rich assortment of modern cosmetics including lipsticks, eyeshadow palette, foundation, serum, nail enamels, and brushes on dark espresso marble',
          positionClass: 'object-center',
        },
        {
          id: 'fancy',
          label: 'Fancy Accessories',
          eyebrow: 'FASHION & FANCY',
          caption: 'Decorative Hair Accents & Celebration Items',
          image: STORE_MEDIA.fancy,
          alt: 'Festive fancy accessories including pearl hair pins, ornamental comb, clutch, and silk ribbons on brass tray',
          positionClass: 'object-center',
        },
      ],
    },
    about: {
      kicker: 'About the Store',
      title: 'A Welcoming Destination for Bangles, Adornment & Festive Tradition',
      paragraphs: [
        'Padmavati Bengal Store in Kalaburagi brings together a vibrant assortment of traditional glass bangles, metal bangles, contemporary fashion jewellery, decorative fancy accessories, and everyday beauty products under one roof.',
        'Whether you are matching shades for a festival saree, selecting graceful everyday accessories, or preparing bulk bangle sets for a wedding or family ceremony, our store offers a warm, customer-friendly experience tailored to your colours and occasion.',
      ],
      imageAlt: 'Colourful traditional glass bangles and gold-toned metal bangles displayed on warm stone and rose silk',
      pillars: [
        {
          title: 'Signature Bangles',
          desc: 'Traditional glass bangles, metal bangles, silk-finish designs, and colourful matching sets.',
        },
        {
          title: 'Jewellery & Fancy',
          desc: 'Festive occasion jewellery, everyday earrings, ornamental hair accents, and fancy accessories.',
        },
        {
          title: 'Celebration Enquiries',
          desc: 'Dedicated assistance for marriages, engagements, birthdays, festivals, and bulk bangle orders.',
        },
        {
          title: 'Direct Owner Support',
          desc: 'Connect directly with Ajit Jain via phone or WhatsApp for quick availability guidance.',
        },
      ],
    },
    collectionsSection: {
      kicker: 'Shop by Collections',
      title: 'Four Departments, Thoughtfully Presented',
      subtitle:
        'Explore our core categories below. Select any department to view included items or send a direct enquiry on WhatsApp.',
      exploreBtn: 'Explore Collection',
      enquireBtn: 'WhatsApp Enquiry',
      modalSubheading: 'What You Can Find',
      modalEnquireBtn: 'Enquire About This Collection',
      modalClose: 'Close preview',
      noteNoPrice: 'Prices and availability are shared directly in store or on WhatsApp.',
      items: [
        {
          id: 'bangles',
          index: '01.',
          image: STORE_MEDIA.bangles,
          imageAlt: 'Traditional glass bangles and ornate metal bangles on warm stone and muted rose silk',
          title: 'Bangles Collection',
          shortDesc: 'Vibrant glass bangles, metal bangles, and ornate fancy designs for everyday wear and celebrations.',
          longDesc:
            'Our signature collection spans classic translucent glass bangles in rich seasonal shades alongside intricately finished metal bangles and celebration sets suited to matching sarees and festive attire.',
          subItems: [
            'Traditional glass bangles',
            'Metal bangles',
            'Fancy bangles',
            'Colourful everyday bangles',
            'Fashion bangles',
            'Traditional and contemporary designs',
          ],
          enquiryNote: 'Hello Padmavati Bengal Store, I would like to enquire about your Bangles Collection.',
        },
        {
          id: 'jewellery',
          index: '02.',
          image: STORE_MEDIA.jewellery,
          imageAlt: 'Gold-toned fashion choker necklace, pearl drops, and jhumka earrings on cream travertine',
          title: 'Jewellery Collection',
          shortDesc: 'Traditional and contemporary fashion jewellery crafted for festive gatherings and occasions.',
          longDesc:
            'From delicate everyday earrings to statement necklaces and occasion-wear sets, explore graceful pieces selected to complement weddings, engagements, and family celebrations.',
          subItems: [
            'Fashion jewellery',
            'Traditional jewellery',
            'Fancy jewellery accessories',
            'Occasion-wear jewellery',
          ],
          enquiryNote: 'Hello Padmavati Bengal Store, I would like to enquire about your Jewellery Collection.',
        },
        {
          id: 'fancy',
          index: '03.',
          image: STORE_MEDIA.fancy,
          imageAlt: 'Festive fancy accessories including pearl hair pins, ornamental comb, clutch, and silk ribbons on brass tray',
          title: 'Fancy Accessories',
          shortDesc: 'Decorative hair accents, everyday fancy items, and celebration accessories.',
          longDesc:
            'Finishing touches that elevate daily dressing and festive occasions—from ornamental clips, hairpins, and decorative accessories to thoughtful celebration pieces.',
          subItems: [
            'Fashion accessories',
            'Decorative accessories',
            'Everyday fancy items',
            'Celebration accessories',
          ],
          enquiryNote: 'Hello Padmavati Bengal Store, I would like to enquire about your Fancy Accessories.',
        },
        {
          id: 'beauty',
          index: '04.',
          image: STORE_MEDIA.beauty,
          imageAlt:
            'Rich assortment of modern cosmetics including matte lipsticks, shimmering eyeshadow palette, foundation, serum, rose-gold compact, nail enamels, blush, mascara, and makeup brushes on dark espresso marble',
          title: 'Beauty Products & Cosmetics',
          shortDesc:
            'Cosmetics, lip colours, nail enamels, eye makeup, skincare essentials, and vanity accessories.',
          longDesc:
            'Discover our modern beauty and cosmetics selection—thoughtfully stocked with nail colours, eye makeup, lip essentials, compacts, everyday personal care items, and handy makeup accessories for daily wear and festive occasions.',
          subItems: [
            'Lip colours, glosses & beauty essentials',
            'Nail enamels & vibrant colour shades',
            'Eyeshadows, eyeliners & eye makeup',
            'Compacts, skincare & personal care items',
            'Makeup brushes & cosmetic accessories',
            'Daily grooming & hair care essentials',
          ],
          enquiryNote:
            'Hello Padmavati Bengal Store, I would like to enquire about your Beauty Products & Cosmetics.',
        },
      ],
    },
    videoSection: {
      kicker: 'Store Tour',
      title: 'Step Inside Padmavati Bengal Store',
      subtitle: 'Discover our beautiful collections, vibrant colours and store experience.',
      playLabel: 'Play store video',
      watchOnYoutube: 'Watch on YouTube',
      caption: '16:9 video tour streamed directly from YouTube.',
    },
    occasions: {
      kicker: 'Special Occasions & Bulk Orders',
      title: 'Make Every Celebration Special',
      subtitle:
        'Planning a wedding, engagement, festival, or family gathering? Share your requirements and send them directly to Ajit Jain on WhatsApp.',
      lead:
        'We welcome enquiries for coordinated bangle colours, matching jewellery, fancy gifts, and bulk quantities for special celebrations.',
      listTitle: 'Occasions We Support',
      eventTypes: [
        'Marriage Function',
        'Engagement Ceremony',
        'Birthday Celebration',
        'Festival',
        'Family Function',
        'Bulk Bangle Requirement',
        'Jewellery & Fancy Items',
        'Other Special Occasion',
      ],
      directCall: 'Call +91 9423601391',
      directWhatsapp: 'Chat on WhatsApp',
      formTitle: 'Event Enquiry Form',
      formSubtitle: 'Submitting prepares a formatted WhatsApp message to +91 9423601391.',
      optionalToggleShow: 'Add optional details (venue, guests, quantity, colours)',
      optionalToggleHide: 'Hide optional details',
      submitBtn: 'Send Enquiry via WhatsApp',
      whatsappNotice:
        'Your enquiry message is ready in WhatsApp. Please press Send inside WhatsApp to complete your enquiry—this page does not automatically confirm bookings.',
      openWhatsappAgain: 'Open WhatsApp Again',
      copyMessage: 'Copy Message',
      copied: 'Copied',
      requiredNote: 'Fields marked with * are required.',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        phone: 'Contact Number',
        phonePlaceholder: 'e.g. 9876543210',
        eventType: 'Event Type',
        eventTypePlaceholder: 'Select event type',
        eventDate: 'Event Date',
        city: 'City / Location',
        cityPlaceholder: 'e.g. Kalaburagi',
        productsRequired: 'Products Required',
        productsPlaceholder: 'e.g. Glass bangles, fashion jewellery, fancy items',
        details: 'Enquiry Details',
        detailsPlaceholder: 'Tell us about your requirements, preferred styles, or timing',
        consent: 'I agree to send these enquiry details via WhatsApp to Padmavati Bengal Store.',
        venue: 'Event Venue',
        venuePlaceholder: 'Optional venue name',
        guestCount: 'Approximate Guest Count',
        guestCountPlaceholder: 'e.g. 150',
        quantity: 'Required Quantity',
        quantityPlaceholder: 'e.g. 50 dozen bangles',
        colours: 'Preferred Colours',
        coloursPlaceholder: 'e.g. Maroon, emerald green, gold',
        budget: 'Budget Range',
        budgetPlaceholder: 'Select optional range',
        additional: 'Additional Requirements',
        additionalPlaceholder: 'Any special instructions or packaging notes',
      },
      errors: {
        fullName: 'Please enter your full name.',
        phone: 'Please enter a valid 10-digit mobile number.',
        eventType: 'Please select an event type.',
        eventDate: 'Please choose your event date.',
        city: 'Please enter your city or location.',
        productsRequired: 'Please mention the products required.',
        details: 'Please add a short note about your enquiry.',
        consent: 'Please confirm before opening WhatsApp.',
      },
      budgetOptions: [
        'Prefer to discuss directly',
        'Modest / Essential',
        'Mid-Range',
        'Grand / Bulk Celebration',
      ],
    },
    gallery: {
      kicker: 'Inside Our Store · Gallery',
      title: 'See Our Actual Store & Collections',
      subtitle:
        'Explore real photographs from inside Padmavati Bengal Store—our colour-sorted bangle walls, main jewellery and cosmetics counter, fancy accessories, storefront view, and curated collection highlights.',
      storePhotoLabel: 'Actual Store Photo',
      storeShowcaseNote:
        'Showing actual inside and outside photographs of Padmavati Bengal Store, Kalaburagi. Click any photograph to inspect it up close.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'interior', label: 'Inside Store' },
        { id: 'bangles', label: 'Bangle Walls' },
        { id: 'counter', label: 'Counter & Displays' },
        { id: 'exterior', label: 'Store Exterior' },
        { id: 'collections', label: 'Collections' },
        { id: 'owner', label: 'Owner' },
      ],
      videoCardTitle: 'Store Video Walkthrough',
      videoCardSubtitle: 'Watch the full 16:9 presentation on YouTube or right here on the page.',
      videoCardBtn: 'Watch Store Video',
      lightboxEnquire: 'Enquire on WhatsApp',
      lightboxClose: 'Close lightbox',
      lightboxPrev: 'Previous image',
      lightboxNext: 'Next image',
      items: [
        {
          id: 'store-owner',
          image: STORE_PHOTOS.ownerPhoto,
          category: 'owner',
          isStorePhoto: true,
          title: 'Ajit Jain — Store Owner',
          caption:
            'Welcoming customers personally at the main jewellery, cosmetics, nail enamel, and fancy accessories counter of Padmavati Bengal Store.',
          alt: 'Store owner Ajit Jain at the main glass jewellery, cosmetics, and fancy items counter inside Padmavati Bengal Store',
          positionClass: 'object-[50%_38%]',
        },
        {
          id: 'store-counter-main',
          image: STORE_PHOTOS.counterMain,
          category: 'counter',
          isStorePhoto: true,
          title: 'Bhagyashree Ajit Jain',
          caption:
            'Bhagyashree Ajit Jain, wife of owner Ajit Jain, at the front glass counter showcasing necklace sets, earrings, colourful hair clips, nail enamel stands, hanging chains, bangle racks, and cosmetics shelves.',
          alt: 'Bhagyashree Ajit Jain at the main service counter inside Padmavati Bengal Store displaying necklace sets, nail colour stands, hanging chains, bangle shelves, and cosmetics',
          positionClass: 'object-[50%_38%]',
        },
        {
          id: 'store-bangles-room',
          image: STORE_PHOTOS.banglesRoom,
          category: 'bangles',
          isStorePhoto: true,
          title: 'Three-Wall Bangle Room',
          caption:
            'Floor-to-ceiling wooden shelves completely lined with glass bangles, gold-finish rolls, maroon, green, and festive multi-colour stacks, with stools for comfortable matching.',
          alt: 'Wide interior view of the three-wall bangle room at Padmavati Bengal Store filled floor-to-ceiling with glass and gold-toned bangles',
          positionClass: 'object-center',
        },
        {
          id: 'store-bangles-wall',
          image: STORE_PHOTOS.banglesWall,
          category: 'bangles',
          isStorePhoto: true,
          title: 'Colour-Sorted Bangle Wall',
          caption:
            'Dedicated wooden racks arranged neatly by shade—maroons, deep reds, greens, yellows, pinks, oranges, and shimmering gold stacks—with boxed reserve stock along the top.',
          alt: 'Full wall of traditional glass and fancy bangles sorted by bright colours and gold finishes at Padmavati Bengal Store',
          positionClass: 'object-center',
        },
        {
          id: 'store-entrance-counter',
          image: STORE_PHOTOS.entranceCounter,
          category: 'interior',
          isStorePhoto: true,
          title: 'Entrance View & Beauty Displays',
          caption:
            'Looking inside from the front doorway toward the jewellery counter, hanging hair care and beauty essentials, side accessory racks, and the adjoining bangle room on the left.',
          alt: 'View from the front entrance of Padmavati Bengal Store showing the glass counter, hanging personal care and beauty items, and bangle room doorway',
          positionClass: 'object-[50%_55%]',
        },
        {
          id: 'store-bangles-wide',
          image: STORE_PHOTOS.banglesWide,
          category: 'interior',
          isStorePhoto: true,
          title: 'Full Bangle Showroom Angle',
          caption:
            'Wide corner view capturing the full wrap-around rows of traditional glass bangles, vibrant green, yellow, and maroon festive stacks, and ornate bangle sets.',
          alt: 'Wide corner angle inside the bangle showroom showing bright lighting, ceiling-to-floor bangle racks, and colourful matching stacks',
          positionClass: 'object-center',
        },
        {
          id: 'store-bangles-corner',
          image: STORE_PHOTOS.banglesCorner,
          category: 'counter',
          isStorePhoto: true,
          title: 'Bangles & Fancy Storage Corner',
          caption:
            'Bangle racks beside organized clear storage bins holding fancy clips, bangles, and festive accessories, with seating stools for relaxed selection.',
          alt: 'Corner view inside Padmavati Bengal Store showing bangle shelves, clear storage bins of fancy accessories, hanging garland, and customer stools',
          positionClass: 'object-center',
        },
        {
          id: 'store-exterior-night',
          image: STORE_PHOTOS.exteriorNight,
          category: 'exterior',
          isStorePhoto: true,
          title: 'Padmavati Bengal Store Exterior',
          caption:
            'Evening storefront featuring the illuminated bangle display window on the left and the welcoming open entrance to our jewellery, fancy, and beauty counter on the right.',
          alt: 'Evening exterior view of Padmavati Bengal Store showing the lit bangle display window beside the open main entrance',
          positionClass: 'object-[50%_45%]',
        },
        {
          id: 'gal-col-bangles',
          image: STORE_MEDIA.bangles,
          category: 'collections',
          title: 'Glass & Metal Bangles',
          caption: 'Layered colours combining everyday glass bangles with ornate festive accents.',
          alt: 'Stacked colourful Indian glass bangles alongside silk and gold-finish bangles',
        },
        {
          id: 'gal-col-jewellery',
          image: STORE_MEDIA.jewellery,
          category: 'collections',
          title: 'Traditional Necklace & Jhumkas',
          caption: 'Pearl-drop choker set paired with matching earrings for occasions and gatherings.',
          alt: 'Gold-toned Indian choker necklace and jhumka earrings displayed on cream stone',
        },
        {
          id: 'gal-col-fancy',
          image: STORE_MEDIA.fancy,
          category: 'collections',
          title: 'Celebration & Fancy Accents',
          caption: 'Pearl pins, ornamental combs, festive clutches, and decorative ribbons.',
          alt: 'Fancy accessories tray with pearl hair pins, ornamental comb, clutch, and ribbons',
        },
        {
          id: 'gal-col-beauty',
          image: STORE_MEDIA.beauty,
          category: 'collections',
          title: 'Beauty & Cosmetics Showcase',
          caption: 'Rich modern cosmetics, lip colours, eyeshadow palettes, nail enamels, and brushes.',
          alt: 'Luxury modern cosmetics including lipsticks, eyeshadow palette, foundation, serum, compact powder, nail enamels, and makeup brushes on espresso marble',
        },
      ],
    },
    visit: {
      kicker: 'Visit Our Store',
      title: 'Find Us in Kalaburagi, Karnataka',
      subtitle: 'Use the interactive map below to navigate straight to our exact store coordinates.',
      coordinatesLabel: 'Coordinates',
      directionsBtn: 'Get Directions',
      openMapsBtn: 'Open in Google Maps',
      contactBtn: 'Contact Us',
      mapTitle: 'Padmavati Bengal Store location map in Kalaburagi, Karnataka',
      noteNoStreet: 'Please follow the verified Google Maps pin or call us on +91 9423601391 if you need landmark guidance.',
    },
    contact: {
      kicker: 'Contact Us',
      title: 'Speak Directly with Ajit Jain',
      subtitle: 'Reach out by phone or WhatsApp for collection queries, colour matching, or bulk celebration requirements.',
      storeLabel: 'Store Name',
      ownerLabel: 'Owner',
      locationLabel: 'Location',
      locationValue: 'Kalaburagi (Gulbarga), Karnataka, India',
      phoneLabel: 'Phone & WhatsApp',
      callBtn: 'Call Now',
      whatsappBtn: 'WhatsApp Now',
      directionsBtn: 'Get Directions',
      formTitle: 'General Enquiry',
      formSubtitle: 'Send a quick note directly through WhatsApp.',
      submitBtn: 'Send via WhatsApp',
      whatsappNotice:
        'WhatsApp is ready with your message. Please press Send inside WhatsApp to deliver your enquiry to the store.',
      openWhatsappAgain: 'Open WhatsApp Again',
      copyMessage: 'Copy Message',
      copied: 'Copied',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your name',
        phone: 'Mobile Number',
        phonePlaceholder: '10-digit mobile number',
        subject: 'Subject',
        subjectPlaceholder: 'e.g. Bangles availability or store visit',
        message: 'Message',
        messagePlaceholder: 'How can we help you?',
      },
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid 10-digit mobile number.',
        subject: 'Please enter a subject.',
        message: 'Please write your message.',
      },
    },
    floatingWhatsapp: {
      label: 'Chat on WhatsApp',
      greeting:
        'Hello, I visited the Padmavati Bengal Store website. I would like to know more about your bangles, jewellery, fancy items, and beauty products.',
    },
    footer: {
      tagline: 'A World of Bangles, Jewellery, Fancy Elegance & Beauty.',
      linksTitle: 'Quick Links',
      contactTitle: 'Store Contact',
      backToTop: 'Back to top',
      copyright: 'Padmavati Bengal Store. All rights reserved.',
      ownerLine: 'Owner: Ajit Jain · Kalaburagi, Karnataka',
    },
  },
  kn: {
    langToggleLabel: 'English',
    langToggleAria: 'ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ',
    brandName: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್',
    brandMain: 'ಪದ್ಮಾವತಿ',
    brandSub: 'ಬೆಂಗಾಲ್ & ಕಾಸ್ಮೆಟಿಕ್ಸ್',
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      collections: 'ಸಂಗ್ರಹಗಳು',
      occasions: 'ಮದುವೆ & ಸಮಾರಂಭ',
      video: 'ಅಂಗಡಿ ವೀಡಿಯೊ',
      gallery: 'ಗ್ಯಾಲರಿ',
      visit: 'ಭೇಟಿ ನೀಡಿ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      whatsappCta: 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ',
      contactBtn: 'ಸಂಪರ್ಕಿಸಿ',
      menuOpen: 'ಮೆನು ತೆರೆಯಿರಿ',
      menuClose: 'ಮೆನು ಮುಚ್ಚಿ',
    },
    hero: {
      kicker: 'ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ) · ಕರ್ನಾಟಕ',
      titleMain: 'ಪದ್ಮಾವತಿ',
      titleSub: 'ಬೆಂಗಾಲ್ ಸ್ಟೋರ್',
      tagline: 'ಬಳೆಗಳು, ಕೃತಕ ಆಭರಣಗಳು, ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಸೊಬಗು',
      intro:
        'ದೈನಂದಿನ ಸೊಬಗು ಮತ್ತು ಶುಭ ಸಮಾರಂಭಗಳಿಗಾಗಿ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ಲೋಹದ ಬಳೆಗಳು, ಕೃತಕ ಆಭರಣಗಳು, ಆಧುನಿಕ ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳು ಒಂದೇ ಸೂರಿನಡಿ.',
      kannadaAccent: 'ಬಳೆಗಳು, ಕೃತಕ ಆಭರಣಗಳು, ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ',
      primaryCta: 'ಸಂಗ್ರಹಗಳನ್ನು ನೋಡಿ',
      secondaryCta: 'ಮದುವೆ ಮತ್ತು ಸಮಾರಂಭ ವಿಚಾರಣೆ',
      scrollLabel: 'ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
      posterTitle: 'ಶ್ರೀ ಪದ್ಮಾವತಿ ದೇವಿ',
      posterSubtitle: 'ಆಶೀರ್ವಾದ · ಸಂಪ್ರದಾಯ · ಕಲಬುರಗಿ',
      posterAlt: 'ಮಲ್ಲಿಗೆ, ಗುಲಾಬಿ ಮತ್ತು ಚೆಂಡು ಹೂವುಗಳ ಮಾಲೆಗಳಿಂದ ಅಲಂಕೃತಗೊಂಡ ಶ್ರೀ ಪದ್ಮಾವತಿ ದೇವಿಯ ಭಾವಚಿತ್ರ',
      slides: [
        {
          id: 'padmavati',
          label: 'ಶ್ರೀ ಪದ್ಮಾವತಿ',
          eyebrow: 'ಪರಮ ಪವಿತ್ರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ',
          caption: 'ಶ್ರೀ 1008 ಚಿಂತಾಮಣಿ ಪಾರ್ಶ್ವನಾಥ ಮತ್ತು ಧರಣೇಂದ್ರ ಪದ್ಮಾವತಿ ದೇವಿ',
          image: STORE_MEDIA.padmavatiPoster,
          alt: 'ಮಲ್ಲಿಗೆ, ಗುಲಾಬಿ ಮತ್ತು ಚೆಂಡು ಹೂವುಗಳ ಮಾಲೆಗಳಿಂದ ಅಲಂಕೃತಗೊಂಡ ಶ್ರೀ 1008 ಚಿಂತಾಮಣಿ ಪಾರ್ಶ್ವನಾಥ ಮತ್ತು ಧರಣೇಂದ್ರ ಪದ್ಮಾವತಿ ದೇವಿಯ ಭಾವಚಿತ್ರ',
          positionClass: 'object-[50%_24%]',
        },
        {
          id: 'bangles',
          label: 'ಗಾಜಿನ ಬಳೆಗಳು',
          eyebrow: 'ಗಾಜಿನ & ಲೋಹದ ಬಳೆಗಳು',
          caption: 'ಶುಭ ಕೆಂಪು, ಹಸಿರು ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣಗಳು',
          image: STORE_MEDIA.bangles,
          alt: 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಮತ್ತು ಲೋಹದ ಬಳೆಗಳ ಸಂಗ್ರಹ',
          positionClass: 'object-center',
        },
        {
          id: 'jewellery',
          label: 'ಕೃತಕ ಆಭರಣಗಳು',
          eyebrow: 'ಇಮಿಟೇಶನ್ ಆಭರಣಗಳು',
          caption: 'ಸಾಂಪ್ರದಾಯಿಕ ನೆಕ್ಲೆಸ್ ಮತ್ತು ಜುಮಕಾಗಳು',
          image: STORE_MEDIA.jewellery,
          alt: 'ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಫ್ಯಾಷನ್ ಆಭರಣಗಳ ಸೆಟ್',
          positionClass: 'object-center',
        },
        {
          id: 'beauty',
          label: 'ಕಾಸ್ಮೆಟಿಕ್ಸ್ & ಬ್ಯೂಟಿ',
          eyebrow: 'ಸೌಂದರ್ಯ & ಕಾಸ್ಮೆಟಿಕ್ಸ್',
          caption: 'ಆಧುನಿಕ ಮೇಕಪ್, ಲಿಪ್ ಶೇಡ್ಸ್ & ನೇಲ್ ಪಾಲಿಶ್',
          image: STORE_MEDIA.beauty,
          alt: 'ಲಿಪ್‌ಸ್ಟಿಕ್‌ಗಳು, ಐಶ್ಯಾಡೋ ಪ್ಯಾಲೆಟ್, ನೇಲ್ ಪಾಲಿಶ್ ಮತ್ತು ಮೇಕಪ್ ಬ್ರಷ್‌ಗಳ ಆಧುನಿಕ ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಸಂಗ್ರಹ',
          positionClass: 'object-center',
        },
        {
          id: 'fancy',
          label: 'ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳು',
          eyebrow: 'ಫ್ಯಾಷನ್ & ಫ್ಯಾನ್ಸಿ',
          caption: 'ಅಲಂಕಾರಿಕ ಹೇರ್ ಪರಿಕರಗಳು & ಸಮಾರಂಭದ ವಸ್ತುಗಳು',
          image: STORE_MEDIA.fancy,
          alt: 'ಫ್ಯಾನ್ಸಿ ಮತ್ತು ಅಲಂಕಾರಿಕ ಪರಿಕರಗಳು',
          positionClass: 'object-center',
        },
      ],
    },
    about: {
      kicker: 'ನಮ್ಮ ಅಂಗಡಿಯ ಬಗ್ಗೆ',
      title: 'ಬಳೆಗಳು, ಅಲಂಕಾರ ಮತ್ತು ಹಬ್ಬದ ಸಂಪ್ರದಾಯಗಳ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ',
      paragraphs: [
        'ಕಲಬುರಗಿಯ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಒಂದೇ ಸೂರಿನಡಿ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ಲೋಹದ ಬಳೆಗಳು, ಆಧುನಿಕ ಫ್ಯಾಷನ್ ಆಭರಣಗಳು, ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು ಹಾಗೂ ದೈನಂದಿನ ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳ ವೈವಿಧ್ಯಮಯ ಸಂಗ್ರಹವನ್ನು ಒದಗಿಸುತ್ತದೆ.',
        'ಹಬ್ಬದ ಸೀರೆಗೆ ಹೊಂದುವ ಗಾಜಿನ ಬಳೆಗಳಿರಲಿ, ದೈನಂದಿನ ಅಲಂಕಾರಿಕ ಪರಿಕರಗಳಿರಲಿ ಅಥವಾ ಮದುವೆ ಹಾಗೂ ಕುಟುಂಬ ಸಮಾರಂಭಗಳ ಬೃಹತ್ ಆರ್ಡರ್‌ಗಳಿರಲಿ, ನಿಮ್ಮ ಇಷ್ಟದ ಬಣ್ಣಗಳು ಮತ್ತು ಆಯ್ಕೆಗಳಿಗೆ ತಕ್ಕಂತೆ ಸುಗಮವಾದ ಶಾಪಿಂಗ್ ಅನುಭವವನ್ನು ನೀಡುತ್ತೇವೆ.',
      ],
      imageAlt: 'ಬಣ್ಣಬಣ್ಣದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಮತ್ತು ಲೋಹದ ಬಳೆಗಳ ಸಂಗ್ರಹ',
      pillars: [
        {
          title: 'ವಿಶೇಷ ಬಳೆಗಳ ಸಂಗ್ರಹ',
          desc: 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ಲೋಹದ ಬಳೆಗಳು ಮತ್ತು ಹಬ್ಬದ ಬಣ್ಣಬಣ್ಣದ ಸೆಟ್‌ಗಳು.',
        },
        {
          title: 'ಆಭರಣ ಮತ್ತು ಫ್ಯಾನ್ಸಿ',
          desc: 'ಸಮಾರಂಭದ ಆಭರಣಗಳು, ದೈನಂದಿನ ಕಿವಿಯೋಲೆಗಳು ಹಾಗೂ ಅಲಂಕಾರಿಕ ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳು.',
        },
        {
          title: 'ಸಮಾರಂಭಗಳ ವಿಚಾರಣೆ',
          desc: 'ಮದುವೆ, ನಿಶ್ಚಿತಾರ್ಥ, ಜನ್ಮದಿನ, ಹಬ್ಬಗಳು ಮತ್ತು ಬೃಹತ್ ಬಳೆ ಅಗತ್ಯಗಳಿಗಾಗಿ ವಿಶೇಷ ಸಹಾಯ.',
        },
        {
          title: 'ನೇರ ಮಾಲೀಕರ ಸಂಪರ್ಕ',
          desc: 'ಲಭ್ಯತೆ ಮತ್ತು ವಿವರಗಳಿಗಾಗಿ ಅಜಿತ್ ಜೈನ್ ಅವರನ್ನು ನೇರವಾಗಿ ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
        },
      ],
    },
    collectionsSection: {
      kicker: 'ವಿಭಾಗಗಳ ಪ್ರಕಾರ',
      title: 'ನಾಲ್ಕು ಪ್ರಮುಖ ವಿಭಾಗಗಳು',
      subtitle:
        'ಕೆಳಗಿನ ಯಾವುದೇ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಒಳಗೊಂಡಿರುವ ವಸ್ತುಗಳನ್ನು ನೋಡಿ ಅಥವಾ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ.',
      exploreBtn: 'ಸಂಗ್ರಹ ನೋಡಿ',
      enquireBtn: 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ',
      modalSubheading: 'ಲಭ್ಯವಿರುವ ವಸ್ತುಗಳು',
      modalEnquireBtn: 'ಈ ಸಂಗ್ರಹದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
      modalClose: 'ಮುಚ್ಚಿ',
      noteNoPrice: 'ಬೆಲೆ ಮತ್ತು ಲಭ್ಯತೆಯ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ ಅಂಗಡಿಯಲ್ಲಿ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ತಿಳಿಸಲಾಗುತ್ತದೆ.',
      items: [
        {
          id: 'bangles',
          index: '01.',
          image: STORE_MEDIA.bangles,
          imageAlt: 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಮತ್ತು ಲೋಹದ ಬಳೆಗಳ ಸಂಗ್ರಹ',
          title: 'ಬಳೆಗಳ ಸಂಗ್ರಹ',
          shortDesc: 'ದೈನಂದಿನ ಬಳಕೆ ಮತ್ತು ಸಮಾರಂಭಗಳಿಗಾಗಿ ಬಣ್ಣಬಣ್ಣದ ಗಾಜಿನ, ಲೋಹದ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಬಳೆಗಳು.',
          longDesc:
            'ನಿಮ್ಮ ಸೀರೆಗಳು ಮತ್ತು ಹಬ್ಬದ ಉಡುಪುಗಳಿಗೆ ಹೊಂದುವಂತೆ ವಿವಿಧ ಬಣ್ಣಗಳ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ಲೋಹದ ಬಳೆಗಳು ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಸೆಟ್‌ಗಳ ಆಕರ್ಷಕ ಸಂಗ್ರಹ.',
          subItems: [
            'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು',
            'ಲೋಹದ ಬಳೆಗಳು',
            'ಫ್ಯಾನ್ಸಿ ಬಳೆಗಳು',
            'ಬಣ್ಣಬಣ್ಣದ ದೈನಂದಿನ ಬಳೆಗಳು',
            'ಫ್ಯಾಷನ್ ಬಳೆಗಳು',
            'ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಆಧುನಿಕ ವಿನ್ಯಾಸಗಳು',
          ],
          enquiryNote: 'ನಮಸ್ಕಾರ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್, ನನಗೆ ನಿಮ್ಮ ಬಳೆಗಳ ಸಂಗ್ರಹದ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಿದೆ.',
        },
        {
          id: 'jewellery',
          index: '02.',
          image: STORE_MEDIA.jewellery,
          imageAlt: 'ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಫ್ಯಾಷನ್ ಆಭರಣಗಳ ಸೆಟ್',
          title: 'ಆಭರಣಗಳ ಸಂಗ್ರಹ',
          shortDesc: 'ಹಬ್ಬಗಳು ಮತ್ತು ವಿಶೇಷ ಸಮಾರಂಭಗಳಿಗಾಗಿ ಸಾಂಪ್ರದಾಯಿಕ ಹಾಗೂ ಫ್ಯಾಷನ್ ಆಭರಣಗಳು.',
          longDesc:
            'ದೈನಂದಿನ ಕಿವಿಯೋಲೆಗಳಿಂದ ಹಿಡಿದು ಮದುವೆ ಮತ್ತು ನಿಶ್ಚಿತಾರ್ಥಕ್ಕೆ ಒಪ್ಪುವ ಆಕರ್ಷಕ ನೆಕ್ಲೆಸ್ ಸೆಟ್‌ಗಳು ಹಾಗೂ ಜುಮಕಾಗಳ ವರೆಗೆ ಸುಂದರ ಸಂಗ್ರಹ.',
          subItems: [
            'ಫ್ಯಾಷನ್ ಆಭರಣಗಳು',
            'ಸಾಂಪ್ರದಾಯಿಕ ಆಭರಣಗಳು',
            'ಫ್ಯಾನ್ಸಿ ಆಭರಣ ಪರಿಕರಗಳು',
            'ಸಮಾರಂಭದ ಆಭರಣಗಳು',
          ],
          enquiryNote: 'ನಮಸ್ಕಾರ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್, ನನಗೆ ನಿಮ್ಮ ಆಭರಣಗಳ ಸಂಗ್ರಹದ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಿದೆ.',
        },
        {
          id: 'fancy',
          index: '03.',
          image: STORE_MEDIA.fancy,
          imageAlt: 'ಫ್ಯಾನ್ಸಿ ಮತ್ತು ಅಲಂಕಾರಿಕ ಪರಿಕರಗಳು',
          title: 'ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳು',
          shortDesc: 'ಅಲಂಕಾರಿಕ ಹೇರ್ ಕ್ಲಿಪ್‌ಗಳು, ದೈನಂದಿನ ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು ಮತ್ತು ಸಮಾರಂಭದ ಪರಿಕರಗಳು.',
          longDesc:
            'ದೈನಂದಿನ ಅಲಂಕಾರ ಮತ್ತು ಹಬ್ಬಗಳ ಸಂಭ್ರಮವನ್ನು ಹೆಚ್ಚಿಸುವ ಹೇರ್‌ಪಿನ್‌ಗಳು, ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು ಹಾಗೂ ಉಡುಗೊರೆ ಪರಿಕರಗಳು.',
          subItems: [
            'ಫ್ಯಾಷನ್ ಪರಿಕರಗಳು',
            'ಅಲಂಕಾರಿಕ ಪರಿಕರಗಳು',
            'ದೈನಂದಿನ ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
            'ಸಮಾರಂಭದ ಪರಿಕರಗಳು',
          ],
          enquiryNote: 'ನಮಸ್ಕಾರ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್, ನನಗೆ ನಿಮ್ಮ ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಿದೆ.',
        },
        {
          id: 'beauty',
          index: '04.',
          image: STORE_MEDIA.beauty,
          imageAlt:
            'ಲಿಪ್‌ಸ್ಟಿಕ್‌ಗಳು, ಐಶ್ಯಾಡೋ ಪ್ಯಾಲೆಟ್, ನೇಲ್ ಪಾಲಿಶ್, ಫೌಂಡೇಶನ್, ಕಾಂಪ್ಯಾಕ್ಟ್, ಸೀರಮ್ ಮತ್ತು ಮೇಕಪ್ ಬ್ರಷ್‌ಗಳ ಆಧುನಿಕ ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಸಂಗ್ರಹ',
          title: 'ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ಸ್',
          shortDesc:
            'ಕಾಸ್ಮೆಟಿಕ್ಸ್, ಲಿಪ್ ಕಲರ್, ನೇಲ್ ಪಾಲಿಶ್, ಮೇಕಪ್ ಅಗತ್ಯಗಳು, ತ್ವಚೆ ಆರೈಕೆ ಮತ್ತು ಸೌಂದರ್ಯ ಪರಿಕರಗಳು.',
          longDesc:
            'ನಿತ್ಯದ ಅಲಂಕಾರ ಮತ್ತು ಹಬ್ಬದ ಸಿದ್ಧತೆಗಾಗಿ ನೇಲ್ ಪಾಲಿಶ್, ಕಣ್ಣಿನ ಮೇಕಪ್, ಲಿಪ್ ಉತ್ಪನ್ನಗಳು, ಕಾಂಪ್ಯಾಕ್ಟ್, ವೈಯಕ್ತಿಕ ಆರೈಕೆ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಉಪಯುಕ್ತ ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಪರಿಕರಗಳ ಆಕರ್ಷಕ ಸಂಗ್ರಹ.',
          subItems: [
            'ಲಿಪ್ ಕಲರ್, ಗ್ಲಾಸ್ ಮತ್ತು ಸೌಂದರ್ಯ ಅಗತ್ಯಗಳು',
            'ವಿವಿಧ ಬಣ್ಣಗಳ ನೇಲ್ ಪಾಲಿಶ್‌ಗಳು',
            'ಐಶ್ಯಾಡೋ, ಐಲೈನರ್ ಮತ್ತು ಕಣ್ಣಿನ ಮೇಕಪ್',
            'ಕಾಂಪ್ಯಾಕ್ಟ್, ತ್ವಚೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಆರೈಕೆ',
            'ಮೇಕಪ್ ಬ್ರಷ್‌ಗಳು ಮತ್ತು ಪರಿಕರಗಳು',
            'ದೈನಂದಿನ ಅಲಂಕಾರ ಮತ್ತು ಕೇಶ ಆರೈಕೆ',
          ],
          enquiryNote:
            'ನಮಸ್ಕಾರ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್, ನನಗೆ ನಿಮ್ಮ ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಿದೆ.',
        },
      ],
    },
    videoSection: {
      kicker: 'ಅಂಗಡಿ ದರ್ಶನ',
      title: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಒಳಗೆ ನೋಡಿ',
      subtitle: 'ನಮ್ಮ ಸುಂದರ ಸಂಗ್ರಹಗಳು, ವರ್ಣಮಯ ಬಳೆಗಳು ಮತ್ತು ಅಂಗಡಿಯ ಅನುಭವವನ್ನು ವೀಕ್ಷಿಸಿ.',
      playLabel: 'ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ',
      watchOnYoutube: 'YouTube ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ',
      caption: 'YouTube ನಿಂದ ನೇರವಾಗಿ 16:9 ವೀಡಿಯೊ ಪ್ರದರ್ಶನ.',
    },
    occasions: {
      kicker: 'ವಿಶೇಷ ಸಂದರ್ಭಗಳು ಮತ್ತು ಬೃಹತ್ ಆರ್ಡರ್',
      title: 'ಪ್ರತಿ ಸಂಭ್ರಮವನ್ನು ವಿಶೇಷಗೊಳಿಸಿ',
      subtitle:
        'ಮದುವೆ, ನಿಶ್ಚಿತಾರ್ಥ, ಹಬ್ಬ ಅಥವಾ ಕುಟುಂಬ ಸಮಾರಂಭಕ್ಕೆ ಸಿದ್ಧತೆ ನಡೆಸುತ್ತಿದ್ದೀರಾ? ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ ಅಜಿತ್ ಜೈನ್ ಅವರಿಗೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
      lead:
        'ಸಮಾರಂಭಗಳಿಗೆ ಹೊಂದುವ ಬಳೆಗಳ ಬಣ್ಣಗಳು, ಆಭರಣಗಳು, ಫ್ಯಾನ್ಸಿ ಉಡುಗೊರೆಗಳು ಮತ್ತು ಬೃಹತ್ ಪ್ರಮಾಣದ ವಿಚಾರಣೆಗಳಿಗೆ ನಾವು ಸದಾ ಸ್ವಾಗತಿಸುತ್ತೇವೆ.',
      listTitle: 'ನಾವು ಬೆಂಬಲಿಸುವ ಸಂದರ್ಭಗಳು',
      eventTypes: [
        'ಮದುವೆ ಸಮಾರಂಭ',
        'ನಿಶ್ಚಿತಾರ್ಥ',
        'ಜನ್ಮದಿನ ಆಚರಣೆ',
        'ಹಬ್ಬ',
        'ಕುಟುಂಬ ಸಮಾರಂಭ',
        'ಬೃಹತ್ ಬಳೆಗಳ ಅಗತ್ಯ',
        'ಆಭರಣ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
        'ಇತರೆ ವಿಶೇಷ ಸಂದರ್ಭ',
      ],
      directCall: 'ಕರೆ ಮಾಡಿ +91 9423601391',
      directWhatsapp: 'ವಾಟ್ಸಾಪ್ ಚಾಟ್',
      formTitle: 'ಸಮಾರಂಭ ವಿಚಾರಣಾ ಫಾರ್ಮ್',
      formSubtitle: 'ಸಲ್ಲಿಸಿದ ನಂತರ +91 9423601391 ಸಂಖ್ಯೆಗೆ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಸಿದ್ಧವಾಗುತ್ತದೆ.',
      optionalToggleShow: 'ಹೆಚ್ಚುವರಿ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ (ಸ್ಥಳ, ಪ್ರಮಾಣ, ಬಣ್ಣಗಳು)',
      optionalToggleHide: 'ಹೆಚ್ಚುವರಿ ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿ',
      submitBtn: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      whatsappNotice:
        'ನಿಮ್ಮ ವಿಚಾರಣಾ ಸಂದೇಶ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದೆ. ವಿಚಾರಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ವಾಟ್ಸಾಪ್ ಒಳಗೆ Send ಬಟನ್ ಒತ್ತಿ—ಈ ಪುಟವು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸುವುದಿಲ್ಲ.',
      openWhatsappAgain: 'ಮತ್ತೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯಿರಿ',
      copyMessage: 'ಸಂದೇಶ ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಗಿದೆ',
      requiredNote: '* ಗುರುತಿನ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯವಾಗಿವೆ.',
      fields: {
        fullName: 'ಪೂರ್ಣ ಹೆಸರು',
        fullNamePlaceholder: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ',
        phone: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
        phonePlaceholder: 'ಉದಾ: 9876543210',
        eventType: 'ಸಮಾರಂಭದ ವಿಧ',
        eventTypePlaceholder: 'ಸಮಾರಂಭವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        eventDate: 'ಸಮಾರಂಭದ ದಿನಾಂಕ',
        city: 'ನಗರ / ಸ್ಥಳ',
        cityPlaceholder: 'ಉದಾ: ಕಲಬುರಗಿ',
        productsRequired: 'ಅಗತ್ಯವಿರುವ ವಸ್ತುಗಳು',
        productsPlaceholder: 'ಉದಾ: ಗಾಜಿನ ಬಳೆಗಳು, ಆಭರಣಗಳು, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
        details: 'ವಿಚಾರಣೆಯ ವಿವರಗಳು',
        detailsPlaceholder: 'ನಿಮ್ಮ ಅಗತ್ಯಗಳು ಅಥವಾ ಆದ್ಯತೆಗಳ ಬಗ್ಗೆ ಬರೆಯಿರಿ',
        consent: 'ಈ ವಿಚಾರಣೆಯ ವಿವರಗಳನ್ನು ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ಗೆ ಕಳುಹಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
        venue: 'ಸಮಾರಂಭದ ಸ್ಥಳ (ಐಚ್ಛಿಕ)',
        venuePlaceholder: 'ಸ್ಥಳದ ಹೆಸರು',
        guestCount: 'ಅಂದಾಜು ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ',
        guestCountPlaceholder: 'ಉದಾ: 150',
        quantity: 'ಅಗತ್ಯವಿರುವ ಪ್ರಮಾಣ',
        quantityPlaceholder: 'ಉದಾ: 50 ಡಜನ್ ಬಳೆಗಳು',
        colours: 'ಆದ್ಯತೆಯ ಬಣ್ಣಗಳು',
        coloursPlaceholder: 'ಉದಾ: ಮೆರೂನ್, ಹಸಿರು, ಚಿನ್ನದ ಬಣ್ಣ',
        budget: 'ಬಜೆಟ್ ಶ್ರೇಣಿ',
        budgetPlaceholder: 'ಐಚ್ಛಿಕ ಆಯ್ಕೆ',
        additional: 'ಹೆಚ್ಚುವರಿ ಅಗತ್ಯಗಳು',
        additionalPlaceholder: 'ಯಾವುದೇ ವಿಶೇಷ ಸೂಚನೆಗಳು',
      },
      errors: {
        fullName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.',
        phone: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
        eventType: 'ದಯವಿಟ್ಟು ಸಮಾರಂಭದ ವಿಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        eventDate: 'ದಯವಿಟ್ಟು ಸಮಾರಂಭದ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        city: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ನಗರ ಅಥವಾ ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ.',
        productsRequired: 'ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ವಸ್ತುಗಳನ್ನು ನಮೂದಿಸಿ.',
        details: 'ದಯವಿಟ್ಟು ವಿಚಾರಣೆಯ ಬಗ್ಗೆ ಸಂಕ್ಷಿಪ್ತ ವಿವರ ನೀಡಿ.',
        consent: 'ವಾಟ್ಸಾಪ್ ತೆರೆಯುವ ಮೊದಲು ದಯವಿಟ್ಟು ಸಮ್ಮತಿ ಸೂಚಿಸಿ.',
      },
      budgetOptions: [
        'ನೇರವಾಗಿ ಚರ್ಚಿಸಲು ಬಯಸುತ್ತೇನೆ',
        'ಸಾಮಾನ್ಯ / ಅಗತ್ಯ',
        'ಮಧ್ಯಮ ಶ್ರೇಣಿ',
        'ಭವ್ಯ / ಬೃಹತ್ ಸಮಾರಂಭ',
      ],
    },
    gallery: {
      kicker: 'ನಮ್ಮ ಅಂಗಡಿಯ ಒಳನೋಟ · ಗ್ಯಾಲರಿ',
      title: 'ನಮ್ಮ ನಿಜವಾದ ಅಂಗಡಿ ಮತ್ತು ಸಂಗ್ರಹಗಳನ್ನು ನೋಡಿ',
      subtitle:
        'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಒಳಗಿನ ನೈಜ ಛಾಯಾಚಿತ್ರಗಳು—ಬಣ್ಣಬಣ್ಣದ ಬಳೆಗಳ ಗೋಡೆಗಳು, ಮುಖ್ಯ ಆಭರಣ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಕೌಂಟರ್, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು ಮತ್ತು ಹೊರನೋಟ.',
      storePhotoLabel: 'ನೈಜ ಅಂಗಡಿ ಚಿತ್ರ',
      storeShowcaseNote:
        'ಕಲಬುರಗಿಯ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ನಿಜವಾದ ಒಳ ಮತ್ತು ಹೊರಗಿನ ಛಾಯಾಚಿತ್ರಗಳು. ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಯಾವುದೇ ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
      filters: [
        { id: 'all', label: 'ಎಲ್ಲಾ' },
        { id: 'interior', label: 'ಅಂಗಡಿ ಒಳನೋಟ' },
        { id: 'bangles', label: 'ಬಳೆಗಳ ಗೋಡೆ' },
        { id: 'counter', label: 'ಕೌಂಟರ್ ಮತ್ತು ಪ್ರದರ್ಶನ' },
        { id: 'exterior', label: 'ಅಂಗಡಿ ಹೊರನೋಟ' },
        { id: 'collections', label: 'ಸಂಗ್ರಹಗಳು' },
        { id: 'owner', label: 'ಮಾಲೀಕರು' },
      ],
      videoCardTitle: 'ಅಂಗಡಿ ವೀಡಿಯೊ ನೋಟ',
      videoCardSubtitle: 'ಪೂರ್ಣ 16:9 ವೀಡಿಯೊವನ್ನು ಇಲ್ಲಿಯೇ ಅಥವಾ YouTube ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ.',
      videoCardBtn: 'ವೀಡಿಯೊ ವೀಕ್ಷಿಸಿ',
      lightboxEnquire: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ',
      lightboxClose: 'ಮುಚ್ಚಿ',
      lightboxPrev: 'ಹಿಂದಿನ ಚಿತ್ರ',
      lightboxNext: 'ಮುಂದಿನ ಚಿತ್ರ',
      items: [
        {
          id: 'store-owner',
          image: STORE_PHOTOS.ownerPhoto,
          category: 'owner',
          isStorePhoto: true,
          title: 'ಅಜಿತ್ ಜೈನ್ — ಅಂಗಡಿ ಮಾಲೀಕರು',
          caption:
            'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ಮುಖ್ಯ ಆಭರಣ, ಕಾಸ್ಮೆಟಿಕ್ಸ್, ನೇಲ್ ಪಾಲಿಶ್ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳ ಕೌಂಟರ್‌ನಲ್ಲಿ ಅಜಿತ್ ಜೈನ್.',
          alt: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ಮುಖ್ಯ ಕೌಂಟರ್‌ನಲ್ಲಿ ಮಾಲೀಕರಾದ ಅಜಿತ್ ಜೈನ್',
          positionClass: 'object-[50%_38%]',
        },
        {
          id: 'store-counter-main',
          image: STORE_PHOTOS.counterMain,
          category: 'counter',
          isStorePhoto: true,
          title: 'ಭಾಗ್ಯಶ್ರೀ ಅಜಿತ್ ಜೈನ್',
          caption:
            'ಅಂಗಡಿ ಮಾಲೀಕರಾದ ಅಜಿತ್ ಜೈನ್ ಅವರ ಪತ್ನಿ ಭಾಗ್ಯಶ್ರೀ ಅಜಿತ್ ಜೈನ್ ಅವರು ನೆಕ್ಲೆಸ್ ಸೆಟ್‌ಗಳು, ಕಿವಿಯೋಲೆಗಳು, ಹೇರ್ ಕ್ಲಿಪ್‌ಗಳು, ನೇಲ್ ಪಾಲಿಶ್ ಸ್ಟ್ಯಾಂಡ್‌ಗಳು, ಬಳೆಗಳು ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ಸ್ ರ್ಯಾಕ್‌ಗಳ ಮುಖ್ಯ ಕೌಂಟರ್‌ನಲ್ಲಿ.',
          alt: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ಮುಖ್ಯ ಗಾಜಿನ ಕೌಂಟರ್‌ನಲ್ಲಿ ಭಾಗ್ಯಶ್ರೀ ಅಜಿತ್ ಜೈನ್',
          positionClass: 'object-[50%_38%]',
        },
        {
          id: 'store-bangles-room',
          image: STORE_PHOTOS.banglesRoom,
          category: 'bangles',
          isStorePhoto: true,
          title: 'ಮೂರು ಗೋಡೆಗಳ ಬಳೆಗಳ ಕೋಣೆ',
          caption:
            'ನೆಲದಿಂದ ಛಾವಣಿಯವರೆಗೆ ಗಾಜಿನ ಬಳೆಗಳು, ಚಿನ್ನದ ಬಣ್ಣದ ಸೆಟ್‌ಗಳು ಹಾಗೂ ಬಣ್ಣಬಣ್ಣದ ಬಳೆಗಳಿಂದ ತುಂಬಿದ ಮರದ ರ್ಯಾಕ್‌ಗಳು ಮತ್ತು ಕುಳಿತುಕೊಳ್ಳುವ ವ್ಯವಸ್ಥೆ.',
          alt: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ಮೂರು ಗೋಡೆಗಳ ಬಳೆಗಳ ಕೋಣೆಯ ವಿಶಾಲ ನೋಟ',
          positionClass: 'object-center',
        },
        {
          id: 'store-bangles-wall',
          image: STORE_PHOTOS.banglesWall,
          category: 'bangles',
          isStorePhoto: true,
          title: 'ಬಣ್ಣದ ಪ್ರಕಾರ ಜೋಡಿಸಿದ ಬಳೆಗಳ ಗೋಡೆ',
          caption:
            'ಮೆರೂನ್, ಕೆಂಪು, ಹಸಿರು, ಹಳದಿ, ಗುಲಾಬಿ, ಕಿತ್ತಳೆ ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣದ ಬಳೆಗಳನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ಜೋಡಿಸಲಾದ ರ್ಯಾಕ್‌ಗಳು ಮತ್ತು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸಂಗ್ರಹ.',
          alt: 'ಬಣ್ಣದ ಪ್ರಕಾರ ಜೋಡಿಸಿದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಬಳೆಗಳ ಗೋಡೆ',
          positionClass: 'object-center',
        },
        {
          id: 'store-entrance-counter',
          image: STORE_PHOTOS.entranceCounter,
          category: 'interior',
          isStorePhoto: true,
          title: 'ಪ್ರವೇಶ ದ್ವಾರ ಮತ್ತು ಸೌಂದರ್ಯ ಪ್ರದರ್ಶನ',
          caption:
            'ಮುಖ್ಯ ದ್ವಾರದಿಂದ ಒಳನೋಟ: ಆಭರಣ ಕೌಂಟರ್, ನೇತಾಡುವ ಕೇಶ ಆರೈಕೆ ಮತ್ತು ಸೌಂದರ್ಯ ವಸ್ತುಗಳು, ಪಕ್ಕದ ರ್ಯಾಕ್‌ಗಳು ಹಾಗೂ ಎಡಭಾಗದಲ್ಲಿ ಬಳೆಗಳ ಕೋಣೆ.',
          alt: 'ಮುಖ್ಯ ದ್ವಾರದಿಂದ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಒಳಗಿನ ಕೌಂಟರ್ ಮತ್ತು ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳ ನೋಟ',
          positionClass: 'object-[50%_55%]',
        },
        {
          id: 'store-bangles-wide',
          image: STORE_PHOTOS.banglesWide,
          category: 'interior',
          isStorePhoto: true,
          title: 'ಬಳೆಗಳ ಶೋರೂಂ ವಿಶಾಲ ನೋಟ',
          caption:
            'ಪ್ರಕಾಶಮಾನವಾದ ದೀಪಗಳಡಿ ಹಬ್ಬದ ಮೆರೂನ್, ಹಳದಿ, ಹಸಿರು ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣದ ಬಳೆಗಳ ಸಂಪೂರ್ಣ ಸಾಲಿನ ನೋಟ.',
          alt: 'ಬಳೆಗಳ ಶೋರೂಂನ ವಿಶಾಲ ಮೂಲೆಯ ನೋಟ',
          positionClass: 'object-center',
        },
        {
          id: 'store-bangles-corner',
          image: STORE_PHOTOS.banglesCorner,
          category: 'counter',
          isStorePhoto: true,
          title: 'ಬಳೆಗಳು ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಸಂಗ್ರಹ ಮೂಲೆ',
          caption:
            'ಬಳೆಗಳ ರ್ಯಾಕ್‌ಗಳ ಪಕ್ಕದಲ್ಲಿ ಫ್ಯಾನ್ಸಿ ಕ್ಲಿಪ್‌ಗಳು, ಪರಿಕರಗಳು ಮತ್ತು ಬಾಕ್ಸ್‌ಗಳಲ್ಲಿ ಜೋಡಿಸಿದ ವಸ್ತುಗಳು ಹಾಗೂ ಗ್ರಾಹಕರ ಸ್ಟೂಲ್‌ಗಳು.',
          alt: 'ಬಳೆಗಳ ರ್ಯಾಕ್‌ಗಳು ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳ ಪಾರದರ್ಶಕ ಡಬ್ಬಗಳ ಮೂಲೆ ನೋಟ',
          positionClass: 'object-center',
        },
        {
          id: 'store-exterior-night',
          image: STORE_PHOTOS.exteriorNight,
          category: 'exterior',
          isStorePhoto: true,
          title: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಹೊರನೋಟ',
          caption:
            'ಸಂಜೆಯ ನೋಟ: ಎಡಭಾಗದಲ್ಲಿ ಬಣ್ಣಬಣ್ಣದ ಬಳೆಗಳ ಪ್ರದರ್ಶನ ಕಿಟಕಿ ಮತ್ತು ಬಲಭಾಗದಲ್ಲಿ ಆಭರಣ, ಫ್ಯಾನ್ಸಿ ಹಾಗೂ ಸೌಂದರ್ಯ ವಿಭಾಗದ ಮುಖ್ಯ ಪ್ರವೇಶ ದ್ವಾರ.',
          alt: 'ಸಂಜೆ ವೇಳೆಯಲ್ಲಿ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್‌ನ ಹೊರಗಿನ ನೋಟ',
          positionClass: 'object-[50%_45%]',
        },
        {
          id: 'gal-col-bangles',
          image: STORE_MEDIA.bangles,
          category: 'collections',
          title: 'ಗಾಜಿನ ಮತ್ತು ಲೋಹದ ಬಳೆಗಳು',
          caption: 'ದೈನಂದಿನ ಮತ್ತು ಹಬ್ಬದ ಅಲಂಕಾರಕ್ಕೆ ಒಪ್ಪುವ ಬಣ್ಣಗಳ ಜೋಡಣೆ.',
          alt: 'ರೇಷ್ಮೆ ಮತ್ತು ಬಣ್ಣಬಣ್ಣದ ಗಾಜಿನ ಬಳೆಗಳ ರಾಶಿ',
        },
        {
          id: 'gal-col-jewellery',
          image: STORE_MEDIA.jewellery,
          category: 'collections',
          title: 'ಸಾಂಪ್ರದಾಯಿಕ ನೆಕ್ಲೆಸ್ ಮತ್ತು ಜುಮಕಾ',
          caption: 'ವಿಶೇಷ ಸಂದರ್ಭಗಳಿಗಾಗಿ ಮುತ್ತಿನ ಚೋಕರ್ ಸೆಟ್ ಮತ್ತು ಕಿವಿಯೋಲೆಗಳು.',
          alt: 'ಚಿನ್ನದ ಬಣ್ಣದ ಚೋಕರ್ ನೆಕ್ಲೆಸ್ ಮತ್ತು ಜುಮಕಾ ಕಿವಿಯೋಲೆಗಳು',
        },
        {
          id: 'gal-col-fancy',
          image: STORE_MEDIA.fancy,
          category: 'collections',
          title: 'ಸಮಾರಂಭದ ಫ್ಯಾನ್ಸಿ ಪರಿಕರಗಳು',
          caption: 'ಮುತ್ತಿನ ಪಿನ್‌ಗಳು, ಅಲಂಕಾರಿಕ ಬಾಚಣಿಗೆ, ಕ್ಲಚ್ ಮತ್ತು ರಿಬ್ಬನ್‌ಗಳು.',
          alt: 'ಫ್ಯಾನ್ಸಿ ಹೇರ್ ಪಿನ್‌ಗಳು ಮತ್ತು ಅಲಂಕಾರಿಕ ಪರಿಕರಗಳು',
        },
        {
          id: 'gal-col-beauty',
          image: STORE_MEDIA.beauty,
          category: 'collections',
          title: 'ಸೌಂದರ್ಯ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ಸ್',
          caption: 'ಆಧುನಿಕ ಕಾಸ್ಮೆಟಿಕ್ಸ್, ಲಿಪ್ ಕಲರ್, ಐಶ್ಯಾಡೋ ಪ್ಯಾಲೆಟ್, ನೇಲ್ ಪಾಲಿಶ್ ಮತ್ತು ಬ್ರಷ್‌ಗಳು.',
          alt: 'ಲಿಪ್‌ಸ್ಟಿಕ್‌ಗಳು, ಐಶ್ಯಾಡೋ ಪ್ಯಾಲೆಟ್, ನೇಲ್ ಪಾಲಿಶ್ ಮತ್ತು ಮೇಕಪ್ ಬ್ರಷ್‌ಗಳ ಆಧುನಿಕ ಕಾಸ್ಮೆಟಿಕ್ಸ್ ಸಂಗ್ರಹ',
        },
      ],
    },
    visit: {
      kicker: 'ನಮ್ಮ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ',
      title: 'ಕಲಬುರಗಿ, ಕರ್ನಾಟಕದಲ್ಲಿ ನಮ್ಮನ್ನು ಹುಡುಕಿ',
      subtitle: 'ನಮ್ಮ ನಿಖರ ಸ್ಥಳಕ್ಕೆ ತಲುಪಲು ಕೆಳಗಿನ Google Maps ನಕ್ಷೆಯನ್ನು ಬಳಸಿ.',
      coordinatesLabel: 'ಸ್ಥಳ ನಿರ್ದೇಶಾಂಕಗಳು',
      directionsBtn: 'ದಾರಿ ತೋರಿಸಿ',
      openMapsBtn: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      contactBtn: 'ಸಂಪರ್ಕಿಸಿ',
      mapTitle: 'ಕಲಬುರಗಿಯಲ್ಲಿ ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ಸ್ಥಳ ನಕ್ಷೆ',
      noteNoStreet: 'ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿದ Google Maps ಪಿನ್ ಅನುಸರಿಸಿ ಅಥವಾ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ +91 9423601391 ಗೆ ಕರೆ ಮಾಡಿ.',
    },
    contact: {
      kicker: 'ಸಂಪರ್ಕಿಸಿ',
      title: 'ಅಜಿತ್ ಜೈನ್ ಅವರೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ',
      subtitle: 'ಸಂಗ್ರಹಗಳ ವಿವರ, ಬಣ್ಣ ಹೊಂದಾಣಿಕೆ ಅಥವಾ ಬೃಹತ್ ಆರ್ಡರ್‌ಗಳಿಗಾಗಿ ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
      storeLabel: 'ಅಂಗಡಿಯ ಹೆಸರು',
      ownerLabel: 'ಮಾಲೀಕರು',
      locationLabel: 'ಸ್ಥಳ',
      locationValue: 'ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗ), ಕರ್ನಾಟಕ, ಭಾರತ',
      phoneLabel: 'ಫೋನ್ ಮತ್ತು ವಾಟ್ಸಾಪ್',
      callBtn: 'ಈಗ ಕರೆ ಮಾಡಿ',
      whatsappBtn: 'ಈಗ ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
      directionsBtn: 'ದಾರಿ ತೋರಿಸಿ',
      formTitle: 'ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ',
      formSubtitle: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ನೇರವಾಗಿ ತ್ವರಿತ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
      submitBtn: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
      whatsappNotice:
        'ನಿಮ್ಮ ಸಂದೇಶ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದೆ. ಅಂಗಡಿಗೆ ತಲುಪಿಸಲು ವಾಟ್ಸಾಪ್ ಒಳಗೆ Send ಒತ್ತಿ.',
      openWhatsappAgain: 'ಮತ್ತೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯಿರಿ',
      copyMessage: 'ಸಂದೇಶ ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಗಿದೆ',
      fields: {
        name: 'ಹೆಸರು',
        namePlaceholder: 'ನಿಮ್ಮ ಹೆಸರು',
        phone: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        phonePlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        subject: 'ವಿಷಯ',
        subjectPlaceholder: 'ಉದಾ: ಬಳೆಗಳ ಲಭ್ಯತೆ ಅಥವಾ ಅಂಗಡಿ ಭೇಟಿ',
        message: 'ಸಂದೇಶ',
        messagePlaceholder: 'ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
      },
      errors: {
        name: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ.',
        phone: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
        subject: 'ದಯವಿಟ್ಟು ವಿಷಯವನ್ನು ನಮೂದಿಸಿ.',
        message: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ.',
      },
    },
    floatingWhatsapp: {
      label: 'ವಾಟ್ಸಾಪ್ ಚಾಟ್',
      greeting:
        'ನಮಸ್ಕಾರ, ನಾನು ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್ ವೆಬ್‌ಸೈಟ್ ನೋಡಿದೆ. ನಿಮ್ಮ ಬಳೆಗಳು, ಆಭರಣಗಳು, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು ಮತ್ತು ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.',
    },
    footer: {
      tagline: 'ಬಳೆಗಳು, ಆಭರಣಗಳು, ಫ್ಯಾನ್ಸಿ ಸೊಬಗು ಮತ್ತು ಸೌಂದರ್ಯ ಉತ್ಪನ್ನಗಳ ಲೋಕ.',
      linksTitle: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      contactTitle: 'ಸಂಪರ್ಕ ಮಾಹಿತಿ',
      backToTop: 'ಮೇಲಕ್ಕೆ ಹೋಗಿ',
      copyright: 'ಪದ್ಮಾವತಿ ಬೆಂಗಾಲ್ ಸ್ಟೋರ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      ownerLine: 'ಮಾಲೀಕರು: ಅಜಿತ್ ಜೈನ್ · ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ',
    },
  },
};
