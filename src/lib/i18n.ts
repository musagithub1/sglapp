export type Language = 'en' | 'es';

export const translations = {
  en: {
    // Common
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      confirm: 'Confirm',
      back: 'Back',
      next: 'Next',
      submit: 'Submit',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      all: 'All',
      none: 'None',
      yes: 'Yes',
      no: 'No',
      or: 'or',
      and: 'and',
      viewAll: 'View All',
      seeMore: 'See More',
      showLess: 'Show Less',
    },

    // Navigation
    nav: {
      home: 'Home',
      albums: 'Albums',
      cards: 'My Cards',
      store: 'Store',
      marketplace: 'Marketplace',
      social: 'Social',
      top50: 'Top 50',
      notifications: 'Notifications',
      profile: 'Profile',
      settings: 'Settings',
      scan: 'Scan Code',
      logout: 'Log Out',
    },

    // Auth
    auth: {
      signIn: 'Sign In',
      signUp: 'Sign Up',
      signOut: 'Sign Out',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      forgotPassword: 'Forgot Password?',
      resetPassword: 'Reset Password',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      continueWithGoogle: 'Continue with Google',
      username: 'Username',
      gender: 'Gender',
      dateOfBirth: 'Date of Birth',
      phone: 'Phone',
      city: 'City',
      state: 'State',
      country: 'Country',
      postalCode: 'Postal Code',
      referralCode: 'Referral Code (optional)',
      profilePhoto: 'Profile Photo',
      createAccount: 'Create Account',
      welcomeBack: 'Welcome Back',
      createYourAccount: 'Create Your Account',
    },

    // Home
    home: {
      welcome: 'Welcome',
      totalPoints: 'Total Points',
      totalCards: 'Total Cards',
      balance: 'Balance',
      quickAccess: 'Quick Access',
      recentActivity: 'Recent Activity',
    },

    // Cards
    cards: {
      myCards: 'My Cards',
      allCards: 'All Cards',
      duplicates: 'Duplicates',
      evolution: 'Evolution',
      evolve: 'Evolve',
      points: 'Points',
      basePoints: 'Base Points',
      currentEvolution: 'Current Evolution',
      evolutionHistory: 'Evolution History',
      obtainedOn: 'Obtained on',
      obtainedVia: 'Obtained via',
      locked: 'Locked',
      inAuction: 'In Auction',
      bronze: 'Bronze',
      silver: 'Silver',
      gold: 'Gold',
      titanium: 'Titanium',
      diamond: 'Diamond',
      epic: 'Epic',
      needDuplicates: 'Need {{count}} duplicates to evolve',
      evolveSuccess: 'Card evolved successfully!',
    },

    // Albums
    albums: {
      allAlbums: 'All Albums',
      activeAlbums: 'Active Albums',
      closedAlbums: 'Closed Albums',
      archivedAlbums: 'Archived Albums',
      progress: 'Progress',
      cardsCollected: '{{collected}}/{{total}} cards',
      active: 'Active',
      closed: 'Closed',
      archived: 'Archived',
      viewAlbum: 'View Album',
      albumComplete: 'Album Complete!',
    },

    // Store
    store: {
      digitalPacks: 'Digital Packs',
      selectAlbum: 'Select Album',
      selectQuantity: 'Select Quantity',
      packContains: 'This pack contains {{count}} random cards',
      buyNow: 'Buy Now',
      checkout: 'Checkout',
      paymentMethod: 'Payment Method',
      purchaseSuccess: 'Purchase successful!',
      cardsAdded: '{{count}} cards added to your collection',
    },

    // Marketplace
    marketplace: {
      auctions: 'Auctions',
      myAuctions: 'My Auctions',
      createAuction: 'Create Auction',
      selectCard: 'Select Card',
      basePrice: 'Base Price',
      closingDate: 'Closing Date',
      currentBid: 'Current Bid',
      placeBid: 'Place Bid',
      bidAmount: 'Bid Amount',
      bidHistory: 'Bid History',
      noBids: 'No bids yet',
      timeRemaining: 'Time Remaining',
      auctionEnded: 'Auction Ended',
      youWon: 'You Won!',
      youLost: 'Outbid',
      sold: 'Sold',
      noSale: 'No Sale',
      minBid: 'Minimum bid: {{amount}}',
      bidSuccess: 'Bid placed successfully!',
      auctionCreated: 'Auction created successfully!',
    },

    // Social
    social: {
      feed: 'Feed',
      friends: 'Friends',
      requests: 'Requests',
      blocked: 'Blocked',
      createPost: 'Create Post',
      writePost: "What's on your mind?",
      addImage: 'Add Image',
      addLink: 'Add Link',
      privacy: 'Privacy',
      onlyMe: 'Only Me',
      friendsOnly: 'Friends',
      everyone: 'Everyone',
      post: 'Post',
      like: 'Like',
      dislike: 'Dislike',
      save: 'Save',
      comment: 'Comment',
      comments: 'Comments',
      writeComment: 'Write a comment...',
      saved: 'Saved',
      addFriend: 'Add Friend',
      removeFriend: 'Remove Friend',
      acceptRequest: 'Accept',
      rejectRequest: 'Reject',
      block: 'Block',
      unblock: 'Unblock',
      pendingRequest: 'Pending',
      noFriends: 'No friends yet',
      noPosts: 'No posts yet',
    },

    // Top 50
    top50: {
      globalRanking: 'Global Ranking',
      yourPosition: 'Your Position',
      rank: 'Rank',
      player: 'Player',
      country: 'Country',
      points: 'Points',
    },

    // Profile
    profile: {
      editProfile: 'Edit Profile',
      myReferralCode: 'My Referral Code',
      shareCode: 'Share Code',
      referrals: 'Referrals',
      totalReferrals: 'Total Referrals',
      pointsEarned: 'Points Earned',
      commissionEarned: 'Commission Earned',
      withdrawBalance: 'Withdraw Balance',
      withdrawalHistory: 'Withdrawal History',
      requestWithdrawal: 'Request Withdrawal',
      pending: 'Pending',
      paid: 'Paid',
      support: 'Support',
    },

    // Settings
    settings: {
      settings: 'Settings',
      language: 'Language',
      notifications: 'Notifications',
      pushNotifications: 'Push Notifications',
      emailNotifications: 'Email Notifications',
      privacy: 'Privacy',
      faq: 'FAQ',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      appVersion: 'App Version',
      deleteAccount: 'Delete Account',
      deleteAccountWarning: 'This action cannot be undone. All your data will be permanently deleted.',
    },

    // Notifications
    notifications: {
      notifications: 'Notifications',
      markAllRead: 'Mark All as Read',
      noNotifications: 'No notifications',
      friendRequest: '{{name}} sent you a friend request',
      friendAccepted: '{{name}} accepted your friend request',
      newBid: 'New bid on your auction: {{amount}}',
      auctionWon: 'You won the auction for {{card}}!',
      auctionSold: 'Your {{card}} was sold for {{amount}}!',
      cardObtained: 'You obtained {{card}}!',
      cardEvolved: '{{card}} evolved to {{evolution}}!',
      referralBonus: 'You earned {{points}} points from a referral!',
      withdrawalPaid: 'Your withdrawal of {{amount}} has been paid!',
    },

    // Scan
    scan: {
      scanCode: 'Scan Code',
      scanQR: 'Scan QR Code',
      enterCode: 'Enter Code Manually',
      codeInput: 'Enter alphanumeric code',
      scanning: 'Scanning...',
      codeRedeemed: 'Code redeemed successfully!',
      invalidCode: 'Invalid or expired code',
      alreadyUsed: 'This code has already been used',
      cameraPermission: 'Camera permission required',
    },

    // Errors
    errors: {
      generic: 'Something went wrong. Please try again.',
      network: 'Network error. Please check your connection.',
      unauthorized: 'You are not authorized to perform this action.',
      notFound: 'The requested resource was not found.',
      validation: 'Please check your input and try again.',
    },
  },

  es: {
    // Common
    common: {
      loading: 'Cargando...',
      error: 'Ocurrió un error',
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      confirm: 'Confirmar',
      back: 'Atrás',
      next: 'Siguiente',
      submit: 'Enviar',
      search: 'Buscar',
      filter: 'Filtrar',
      sort: 'Ordenar',
      all: 'Todo',
      none: 'Ninguno',
      yes: 'Sí',
      no: 'No',
      or: 'o',
      and: 'y',
      viewAll: 'Ver Todo',
      seeMore: 'Ver Más',
      showLess: 'Ver Menos',
    },

    // Navigation
    nav: {
      home: 'Inicio',
      albums: 'Álbumes',
      cards: 'Mis Cartas',
      store: 'Tienda',
      marketplace: 'Mercado',
      social: 'Social',
      top50: 'Top 50',
      notifications: 'Notificaciones',
      profile: 'Perfil',
      settings: 'Configuración',
      scan: 'Escanear Código',
      logout: 'Cerrar Sesión',
    },

    // Auth
    auth: {
      signIn: 'Iniciar Sesión',
      signUp: 'Registrarse',
      signOut: 'Cerrar Sesión',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      confirmPassword: 'Confirmar Contraseña',
      forgotPassword: '¿Olvidaste tu contraseña?',
      resetPassword: 'Restablecer Contraseña',
      noAccount: '¿No tienes cuenta?',
      hasAccount: '¿Ya tienes cuenta?',
      continueWithGoogle: 'Continuar con Google',
      username: 'Nombre de Usuario',
      gender: 'Género',
      dateOfBirth: 'Fecha de Nacimiento',
      phone: 'Teléfono',
      city: 'Ciudad',
      state: 'Estado',
      country: 'País',
      postalCode: 'Código Postal',
      referralCode: 'Código de Referido (opcional)',
      profilePhoto: 'Foto de Perfil',
      createAccount: 'Crear Cuenta',
      welcomeBack: 'Bienvenido de Nuevo',
      createYourAccount: 'Crea Tu Cuenta',
    },

    // Home
    home: {
      welcome: 'Bienvenido',
      totalPoints: 'Puntos Totales',
      totalCards: 'Cartas Totales',
      balance: 'Saldo',
      quickAccess: 'Acceso Rápido',
      recentActivity: 'Actividad Reciente',
    },

    // Cards
    cards: {
      myCards: 'Mis Cartas',
      allCards: 'Todas las Cartas',
      duplicates: 'Duplicados',
      evolution: 'Evolución',
      evolve: 'Evolucionar',
      points: 'Puntos',
      basePoints: 'Puntos Base',
      currentEvolution: 'Evolución Actual',
      evolutionHistory: 'Historial de Evolución',
      obtainedOn: 'Obtenida el',
      obtainedVia: 'Obtenida por',
      locked: 'Bloqueada',
      inAuction: 'En Subasta',
      bronze: 'Bronce',
      silver: 'Plata',
      gold: 'Oro',
      titanium: 'Titanio',
      diamond: 'Diamante',
      epic: 'Épica',
      needDuplicates: 'Necesitas {{count}} duplicados para evolucionar',
      evolveSuccess: '¡Carta evolucionada exitosamente!',
    },

    // Albums
    albums: {
      allAlbums: 'Todos los Álbumes',
      activeAlbums: 'Álbumes Activos',
      closedAlbums: 'Álbumes Cerrados',
      archivedAlbums: 'Álbumes Archivados',
      progress: 'Progreso',
      cardsCollected: '{{collected}}/{{total}} cartas',
      active: 'Activo',
      closed: 'Cerrado',
      archived: 'Archivado',
      viewAlbum: 'Ver Álbum',
      albumComplete: '¡Álbum Completo!',
    },

    // Store
    store: {
      digitalPacks: 'Paquetes Digitales',
      selectAlbum: 'Seleccionar Álbum',
      selectQuantity: 'Seleccionar Cantidad',
      packContains: 'Este paquete contiene {{count}} cartas aleatorias',
      buyNow: 'Comprar Ahora',
      checkout: 'Pagar',
      paymentMethod: 'Método de Pago',
      purchaseSuccess: '¡Compra exitosa!',
      cardsAdded: '{{count}} cartas añadidas a tu colección',
    },

    // Marketplace
    marketplace: {
      auctions: 'Subastas',
      myAuctions: 'Mis Subastas',
      createAuction: 'Crear Subasta',
      selectCard: 'Seleccionar Carta',
      basePrice: 'Precio Base',
      closingDate: 'Fecha de Cierre',
      currentBid: 'Oferta Actual',
      placeBid: 'Hacer Oferta',
      bidAmount: 'Monto de Oferta',
      bidHistory: 'Historial de Ofertas',
      noBids: 'Sin ofertas aún',
      timeRemaining: 'Tiempo Restante',
      auctionEnded: 'Subasta Terminada',
      youWon: '¡Ganaste!',
      youLost: 'Superado',
      sold: 'Vendido',
      noSale: 'Sin Venta',
      minBid: 'Oferta mínima: {{amount}}',
      bidSuccess: '¡Oferta realizada exitosamente!',
      auctionCreated: '¡Subasta creada exitosamente!',
    },

    // Social
    social: {
      feed: 'Feed',
      friends: 'Amigos',
      requests: 'Solicitudes',
      blocked: 'Bloqueados',
      createPost: 'Crear Publicación',
      writePost: '¿Qué estás pensando?',
      addImage: 'Añadir Imagen',
      addLink: 'Añadir Enlace',
      privacy: 'Privacidad',
      onlyMe: 'Solo Yo',
      friendsOnly: 'Amigos',
      everyone: 'Todos',
      post: 'Publicar',
      like: 'Me Gusta',
      dislike: 'No Me Gusta',
      save: 'Guardar',
      comment: 'Comentar',
      comments: 'Comentarios',
      writeComment: 'Escribe un comentario...',
      saved: 'Guardados',
      addFriend: 'Añadir Amigo',
      removeFriend: 'Eliminar Amigo',
      acceptRequest: 'Aceptar',
      rejectRequest: 'Rechazar',
      block: 'Bloquear',
      unblock: 'Desbloquear',
      pendingRequest: 'Pendiente',
      noFriends: 'Sin amigos aún',
      noPosts: 'Sin publicaciones aún',
    },

    // Top 50
    top50: {
      globalRanking: 'Ranking Global',
      yourPosition: 'Tu Posición',
      rank: 'Posición',
      player: 'Jugador',
      country: 'País',
      points: 'Puntos',
    },

    // Profile
    profile: {
      editProfile: 'Editar Perfil',
      myReferralCode: 'Mi Código de Referido',
      shareCode: 'Compartir Código',
      referrals: 'Referidos',
      totalReferrals: 'Total de Referidos',
      pointsEarned: 'Puntos Ganados',
      commissionEarned: 'Comisión Ganada',
      withdrawBalance: 'Retirar Saldo',
      withdrawalHistory: 'Historial de Retiros',
      requestWithdrawal: 'Solicitar Retiro',
      pending: 'Pendiente',
      paid: 'Pagado',
      support: 'Soporte',
    },

    // Settings
    settings: {
      settings: 'Configuración',
      language: 'Idioma',
      notifications: 'Notificaciones',
      pushNotifications: 'Notificaciones Push',
      emailNotifications: 'Notificaciones por Email',
      privacy: 'Privacidad',
      faq: 'Preguntas Frecuentes',
      privacyPolicy: 'Política de Privacidad',
      termsConditions: 'Términos y Condiciones',
      appVersion: 'Versión de la App',
      deleteAccount: 'Eliminar Cuenta',
      deleteAccountWarning: 'Esta acción no se puede deshacer. Todos tus datos serán eliminados permanentemente.',
    },

    // Notifications
    notifications: {
      notifications: 'Notificaciones',
      markAllRead: 'Marcar Todo como Leído',
      noNotifications: 'Sin notificaciones',
      friendRequest: '{{name}} te envió una solicitud de amistad',
      friendAccepted: '{{name}} aceptó tu solicitud de amistad',
      newBid: 'Nueva oferta en tu subasta: {{amount}}',
      auctionWon: '¡Ganaste la subasta por {{card}}!',
      auctionSold: '¡Tu {{card}} fue vendida por {{amount}}!',
      cardObtained: '¡Obtuviste {{card}}!',
      cardEvolved: '¡{{card}} evolucionó a {{evolution}}!',
      referralBonus: '¡Ganaste {{points}} puntos por un referido!',
      withdrawalPaid: '¡Tu retiro de {{amount}} ha sido pagado!',
    },

    // Scan
    scan: {
      scanCode: 'Escanear Código',
      scanQR: 'Escanear Código QR',
      enterCode: 'Ingresar Código Manualmente',
      codeInput: 'Ingresa el código alfanumérico',
      scanning: 'Escaneando...',
      codeRedeemed: '¡Código canjeado exitosamente!',
      invalidCode: 'Código inválido o expirado',
      alreadyUsed: 'Este código ya ha sido usado',
      cameraPermission: 'Se requiere permiso de cámara',
    },

    // Errors
    errors: {
      generic: 'Algo salió mal. Por favor intenta de nuevo.',
      network: 'Error de red. Por favor verifica tu conexión.',
      unauthorized: 'No estás autorizado para realizar esta acción.',
      notFound: 'El recurso solicitado no fue encontrado.',
      validation: 'Por favor verifica tu entrada e intenta de nuevo.',
    },
  },
};

export type TranslationKey = keyof typeof translations.en;

export function useTranslation(language: Language = 'en') {
  const t = translations[language];

  const translate = (
    section: keyof typeof t,
    key: string,
    params?: Record<string, string | number>
  ): string => {
    const sectionData = t[section] as Record<string, string>;
    let text = sectionData[key] || key;

    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        text = text.replace(`{{${paramKey}}}`, String(value));
      });
    }

    return text;
  };

  return { t, translate };
}
