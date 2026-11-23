/**
 * Shape every locale dictionary must satisfy. English is authored first; the Arabic
 * dictionary must provide every key, so a missing Arabic string is a compile error (ADR-0005).
 * Templates use `{token}` placeholders resolved with `fmt()`.
 */
export interface Dictionary {
  meta: {
    siteName: string;
    title: string;
    description: string;
  };
  nav: {
    ariaLabel: string;
    home: string;
    about: string;
    programs: string;
    membership: string;
    gallery: string;
    contact: string;
    joinNow: string;
    menuOpen: string;
    menuClose: string;
  };
  language: {
    label: string;
    switchAria: string;
  };
  a11y: {
    skipToContent: string;
    opensInNewTab: string;
  };
  common: {
    draftNote: string;
    whatsapp: string;
    call: string;
    email: string;
    directions: string;
    logoLabel: string;
  };
  hero: {
    eyebrow: string;
    lineOne: string;
    lineTwo: string;
    accent: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    index: string;
    titleOne: string;
    titleTwo: string;
    intro: string;
    closing: string;
    themesLabel: string;
    themes: string[];
  };
  programs: {
    index: string;
    title: string;
    cta: string;
    listLabel: string;
  };
  membership: {
    index: string;
    title: string;
    intro: string;
    inquiryIntro: string;
    columns: { plan: string; duration: string; includes: string; price: string };
    askPrice: string;
    askCta: string;
    joinCta: string;
    inquiryRowName: string;
    inquiryRowDuration: string;
    featured: string;
    wasPrice: string;
    benefitsToggle: string;
    previousPlan: string;
    nextPlan: string;
    planPosition: string;
    plans: string;
  };
  gallery: {
    index: string;
    title: string;
    filterLabel: string;
    filterAll: string;
    renderBadge: string;
    showMore: string;
    progress: string;
    openPhoto: string;
    placeholderPhoto: string;
    lightbox: {
      label: string;
      close: string;
      previous: string;
      next: string;
      position: string;
    };
    closing: string;
  };
  visit: {
    index: string;
    contactTitle: string;
    formTitle: string;
    addressLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    branchesTitle: string;
    locationNumber: string;
    mappingPending: string;
    openMaps: string;
    openMapsFor: string;
    plusCode: string;
    showMap: string;
    hideMap: string;
    mapFrameTitle: string;
    mapLoadNote: string;
    form: {
      typeLegend: string;
      typeJoin: string;
      typeTrial: string;
      typeQuestion: string;
      name: string;
      interest: string;
      interestNone: string;
      interestPrograms: string;
      interestPlans: string;
      date: string;
      phone: string;
      phoneHint: string;
      notes: string;
      notesCounter: string;
      optional: string;
      submit: string;
      hint: string;
      successTitle: string;
      successBody: string;
      openWhatsapp: string;
      sendAnother: string;
      numberMissing: string;
      errors: {
        name_required: string;
        name_too_long: string;
        phone_invalid: string;
        date_invalid: string;
        notes_too_long: string;
      };
    };
  };
  footer: {
    navLabel: string;
    contactLabel: string;
    rights: string;
    backToTop: string;
  };
}
