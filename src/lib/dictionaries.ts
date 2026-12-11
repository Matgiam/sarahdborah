import type { Locale } from "./i18n";

const fr = {
  nav: {
    home: "Accueil",
    bio: "Bio",
    music: "Musique",
    gallery: "Photos",
    video: "Vidéos",
    shows: "Concerts",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    skip: "Aller au contenu",
  },
  common: {
    listen: "Écouter",
    listenOn: "Écouter sur Spotify",
    watch: "Regarder",
    readBio: "Découvrir son histoire",
    seeAll: "Tout voir",
    seeDates: "Voir les dates",
    seePhotos: "Voir les photos",
    seeVideos: "Voir les vidéos",
    booking: "Contact",
    back: "Retour",
    playVideo: "Lire la vidéo",
    photoCredit: "Photo",
    scroll: "Faites défiler",
  },
  home: {
    eyebrow: "Louange • Adoration • Foi",
    tagline: {
      before: "Une voix pour la louange, un cœur",
      accent: "abandonné",
      after: ".",
    },
    lede: "Artiste chrétienne, Sarah Dborah chante une adoration sincère qui invite chacun à laisser Dieu prendre toute la place.",
    quote:
      "Prends toute la place, Seigneur. Que ma vie soit un chant qui T'élève.",
    facts: [
      { label: "Artiste", value: "Sarah Dborah" },
      { label: "Univers", value: "Louange & adoration" },
      { label: "Singles", value: "Prends toute la place / Take all the place" },
    ],
    aboutEyebrow: "L'artiste",
    aboutTitle: "Une voix au service de la louange.",
    aboutBody: [
      "Sarah Dborah est une artiste chrétienne qui porte un message de foi, d'espérance et d'adoration à travers sa musique.",
      "À travers ses chants, elle invite chacun à faire de la place à Dieu et à vivre une rencontre sincère avec Lui.",
    ],
    releasesEyebrow: "Musique",
    releasesTitle: "Des chants pour élever le nom de Dieu.",
    musicQuote: "Chantez à l’Eternel un cantique nouveau !",
    musicQuoteReference: "Psaume 98:1",
    showsEyebrow: "Sur scène",
    showsTitle: "Des moments de louange, en live.",
    showsBody:
      "Pour inviter Sarah Dborah lors d'un événement, d'une soirée de louange ou d'une conférence, écrivez-nous.",
    videoEyebrow: "En images",
    videoTitle: "Regardez et adorez.",
    ctaTitle: "Envie d'inviter Sarah Dborah ?",
    ctaBody:
      "Pour une invitation, une collaboration ou une demande presse, écrivez-nous.",
    ctaAction: "Nous écrire",
  },
  bio: {
    eyebrow: "Biographie",
    title: "Sarah Dborah",
    subtitle:
      "Artiste chrétienne, une voix de louange au service de la foi et de l'espérance.",
    intro: [
      "Sarah Dborah est une artiste chrétienne qui partage sa foi à travers la musique. Sa voix porte un message d'adoration sincère, lumineux et profond.",
      "Avec « Prends toute la place (Alléluia) » et « Take all the place (Halleluyah) », elle invite chacun à laisser Dieu prendre la première place.",
    ],
    timelineEyebrow: "Parcours",
    timelineTitle: "Les moments clés.",
    influencesEyebrow: "Au cœur",
    influencesTitle: "Ce qui l'inspire.",
    influencesBody:
      "Sa musique est nourrie par la foi, la prière et le désir de voir des vies touchées par la présence de Dieu.",
    pressEyebrow: "Presse & médias",
    pressTitle: "Pour les médias et organisateurs.",
    pressBody:
      "Photos, informations et demandes de contact sur demande.",
    pressAction: "Demander les infos",
  },
  music: {
    eyebrow: "Musique",
    title: "La musique",
    subtitle:
      "Retrouvez les singles de Sarah Dborah, disponibles sur les plateformes de streaming.",
    tracksLabel: "Extraits",
    listenEyebrow: "Écoute",
    listenTitle: "Mettez le son.",
    listenBody:
      "Les titres de Sarah Dborah, directement depuis Spotify.",
    openSpotify: "Ouvrir dans Spotify",
    noLink: "Bientôt disponible",
    quote: "Chantez à l’Eternel un cantique nouveau !",
    quoteReference: "Psaume 98:1",
  },
  gallery: {
    eyebrow: "Photos",
    title: "En images",
    subtitle:
      "Les visuels officiels de Sarah Dborah.",
    open: "Agrandir la photo",
    prev: "Photo précédente",
    next: "Photo suivante",
    closeLightbox: "Fermer la visionneuse",
  },
  video: {
    eyebrow: "Vidéos",
    title: "Clips & audios",
    subtitle: "Les clips officiels et les titres disponibles sur YouTube.",
    channel: "Voir la chaîne YouTube",
  },
  shows: {
    eyebrow: "Concerts",
    title: "Agenda",
    upcoming: "À venir",
    past: "Déjà joué",
    none: "Aucune date annoncée pour le moment.",
    noneBody:
      "Pour inviter Sarah Dborah lors d'un événement, d'une soirée de louange ou d'une conférence, écrivez-nous.",
    noneAction: "Nous contacter",
    archiveNote:
      "Les prochaines dates seront annoncées ici.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Écrivez-nous",
    subtitle:
      "Une invitation, une collaboration, une demande presse — contactez Sarah Dborah.",
    booking: "Booking & invitations",
    bookingBody: "Événements, soirées de louange, conférences, églises.",
    management: "Management",
    managementBody: "Projets, partenariats, collaborations.",
    press: "Presse",
    pressBody: "Interviews, médias, demandes d'information.",
    followEyebrow: "Réseaux",
    followTitle: "La suivre.",
    donation: {
      title: "Soutenir le ministère",
      body: "Aidez-moi à faire grandir ce ministère de louange et à partager l'amour de Dieu à travers la musique.",
      action: "Faire un don",
    },
    form: {
      title: "Envoyez un message",
      body: "Utilisez ce formulaire pour transmettre directement votre demande.",
      name: "Votre nom",
      email: "Votre e-mail",
      subject: "Objet",
      subjectOptions: {
        booking: "Invitation / événement",
        press: "Presse / interview",
        other: "Autre",
      },
      message: "Votre message",
      send: "Envoyer le message",
      required: "Merci de compléter les champs obligatoires.",
    },
  },
  footer: {
    tagline: "Louange • Adoration • Foi",
    nav: "Navigation",
    contact: "Contact",
    follow: "Suivre",
    rights: "Tous droits réservés.",
    credits: "Site officiel de Sarah Dborah.",
    top: "Haut de page",
  },
  meta: {
    home: {
      title: "Sarah Dborah — Louange & adoration",
      description:
        "Site officiel de Sarah Dborah, artiste chrétienne. Musique, vidéos, photos et contact.",
    },
    bio: {
      title: "Biographie",
      description:
        "Découvrez le parcours et le cœur de Sarah Dborah, artiste chrétienne de louange et d'adoration.",
    },
    music: {
      title: "Musique",
      description:
        "Écoutez les singles de Sarah Dborah : Prends toute la place (Alléluia) et Take all the place (Halleluyah).",
    },
    gallery: {
      title: "Photos",
      description: "Les visuels officiels de Sarah Dborah.",
    },
    video: {
      title: "Vidéos",
      description: "Clips officiels et titres de Sarah Dborah sur YouTube.",
    },
    shows: {
      title: "Concerts",
      description: "Les dates et invitations de Sarah Dborah.",
    },
    contact: {
      title: "Contact",
      description:
        "Contactez Sarah Dborah pour une invitation, une collaboration ou une demande presse.",
    },
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  nav: {
    home: "Home",
    bio: "Bio",
    music: "Music",
    gallery: "Photos",
    video: "Video",
    shows: "Live",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
  },
  common: {
    listen: "Listen",
    listenOn: "Listen on Spotify",
    watch: "Watch",
    readBio: "Read her story",
    seeAll: "See all",
    seeDates: "See dates",
    seePhotos: "See photos",
    seeVideos: "See videos",
    booking: "Contact",
    back: "Back",
    playVideo: "Play video",
    photoCredit: "Photo",
    scroll: "Scroll",
  },
  home: {
    eyebrow: "Worship • Praise • Faith",
    tagline: {
      before: "A voice for worship, a heart",
      accent: "surrendered",
      after: ".",
    },
    lede: "Christian artist Sarah Dborah sings sincere worship that invites everyone to let God take all the place.",
    quote:
      "Take all the place, Lord. Let my life be a song that lifts You up.",
    facts: [
      { label: "Artist", value: "Sarah Dborah" },
      { label: "Sound", value: "Worship & praise" },
      { label: "Singles", value: "Prends toute la place / Take all the place" },
    ],
    aboutEyebrow: "The artist",
    aboutTitle: "A voice devoted to worship.",
    aboutBody: [
      "Sarah Dborah is a Christian artist who carries a message of faith, hope and worship through her music.",
      "Through her songs, she invites everyone to make room for God and experience a sincere encounter with Him.",
    ],
    releasesEyebrow: "Music",
    releasesTitle: "Songs that lift up the name of God.",
    musicQuote: "Sing to the Lord a new song!",
    musicQuoteReference: "Psalm 98:1",
    showsEyebrow: "On stage",
    showsTitle: "Moments of worship, live.",
    showsBody:
      "To invite Sarah Dborah to an event, worship night or conference, get in touch.",
    videoEyebrow: "In motion",
    videoTitle: "Watch and worship.",
    ctaTitle: "Want to invite Sarah Dborah?",
    ctaBody:
      "For invitations, collaborations or press requests, write to us.",
    ctaAction: "Get in touch",
  },
  bio: {
    eyebrow: "Biography",
    title: "Sarah Dborah",
    subtitle:
      "Christian artist, a worship voice serving faith and hope.",
    intro: [
      "Sarah Dborah is a Christian artist who shares her faith through music. Her voice carries a sincere, bright and heartfelt message of worship.",
      "With “Prends toute la place (Alléluia)” and “Take all the place (Halleluyah)”, she invites everyone to let God take first place.",
    ],
    timelineEyebrow: "The journey",
    timelineTitle: "Key moments.",
    influencesEyebrow: "At the heart",
    influencesTitle: "What inspires her.",
    influencesBody:
      "Her music is nourished by faith, prayer and the desire to see lives touched by God's presence.",
    pressEyebrow: "Press & media",
    pressTitle: "For media and organizers.",
    pressBody:
      "Photos, information and contact details available on request.",
    pressAction: "Request info",
  },
  music: {
    eyebrow: "Music",
    title: "The music",
    subtitle:
      "Discover Sarah Dborah's singles, available on streaming platforms.",
    tracksLabel: "Featured",
    listenEyebrow: "Listen",
    listenTitle: "Turn it up.",
    listenBody: "Sarah Dborah's music, straight from Spotify.",
    openSpotify: "Open in Spotify",
    noLink: "Coming soon",
    quote: "Sing to the Lord a new song!",
    quoteReference: "Psalm 98:1",
  },
  gallery: {
    eyebrow: "Photos",
    title: "In pictures",
    subtitle: "Official visuals of Sarah Dborah.",
    open: "Enlarge photo",
    prev: "Previous photo",
    next: "Next photo",
    closeLightbox: "Close viewer",
  },
  video: {
    eyebrow: "Video",
    title: "Videos & audio",
    subtitle: "Official videos and tracks available on YouTube.",
    channel: "Visit the YouTube channel",
  },
  shows: {
    eyebrow: "Live",
    title: "Dates",
    upcoming: "Upcoming",
    past: "Previously",
    none: "No dates announced right now.",
    noneBody:
      "To invite Sarah Dborah to an event, worship night or conference, get in touch.",
    noneAction: "Get in touch",
    archiveNote: "Upcoming dates will be announced here.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Get in touch",
    subtitle: "An invitation, a collaboration, a press request — contact Sarah Dborah.",
    booking: "Booking & invitations",
    bookingBody: "Events, worship nights, conferences, churches.",
    management: "Management",
    managementBody: "Projects, partnerships, collaborations.",
    press: "Press",
    pressBody: "Interviews, media, information requests.",
    followEyebrow: "Social",
    followTitle: "Follow her.",
    donation: {
      title: "Support the ministry",
      body: "Help me grow this worship ministry and share God's love through music.",
      action: "Make a donation",
    },
    form: {
      title: "Send a message",
      body: "Use this form to send your request directly.",
      name: "Your name",
      email: "Your email",
      subject: "Subject",
      subjectOptions: {
        booking: "Invitation / event",
        press: "Press / interview",
        other: "Something else",
      },
      message: "Your message",
      send: "Send message",
      required: "Please fill in the required fields.",
    },
  },
  footer: {
    tagline: "Worship • Praise • Faith",
    nav: "Navigation",
    contact: "Contact",
    follow: "Follow",
    rights: "All rights reserved.",
    credits: "Official website of Sarah Dborah.",
    top: "Back to top",
  },
  meta: {
    home: {
      title: "Sarah Dborah — Worship & praise",
      description:
        "Official website of Sarah Dborah, Christian artist. Music, videos, photos and contact.",
    },
    bio: {
      title: "Biography",
      description:
        "Discover the story and heart of Sarah Dborah, Christian worship and praise artist.",
    },
    music: {
      title: "Music",
      description:
        "Listen to Sarah Dborah's singles: Prends toute la place (Alléluia) and Take all the place (Halleluyah).",
    },
    gallery: {
      title: "Photos",
      description: "Official visuals of Sarah Dborah.",
    },
    video: {
      title: "Video",
      description: "Official videos and tracks by Sarah Dborah on YouTube.",
    },
    shows: {
      title: "Live",
      description: "Dates and invitations for Sarah Dborah.",
    },
    contact: {
      title: "Contact",
      description:
        "Contact Sarah Dborah for an invitation, collaboration or press request.",
    },
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
