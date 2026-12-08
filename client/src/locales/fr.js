export default {
  // Navigation
  nav: {
    overview: 'Vue d\'ensemble',
    inventory: 'Inventaire',
    orders: 'Commandes',
    finance: 'Finance',
    demandForecast: 'Prévisions de la demande',
    reports: 'Rapports',
    collapseSidebar: 'Réduire la barre latérale',
    expandSidebar: 'Développer la barre latérale',
    mainNavigation: 'Navigation principale',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
    companyName: 'Catalyst Components',
    subtitle: 'Système de gestion des stocks'
  },

  // Dashboard
  dashboard: {
    title: 'Vue d\'ensemble',
    kpi: {
      title: 'Indicateurs clés de performance',
      inventoryTurnover: 'Taux de rotation des stocks',
      ordersFulfilled: 'Commandes traitées',
      orderFillRate: 'Taux de service des commandes',
      revenue: 'Chiffre d\'affaires (commandes)',
      revenueYTD: 'Chiffre d\'affaires (commandes) cumul annuel',
      revenueMTD: 'Chiffre d\'affaires (commandes) cumul mensuel',
      avgProcessingTime: 'Délai moyen de traitement (jours)',
      goal: 'Objectif'
    },
    summary: {
      title: 'Résumé'
    },
    orderHealth: {
      title: 'Santé des commandes',
      totalOrders: 'Total des commandes',
      revenue: 'Chiffre d\'affaires',
      avgOrderValue: 'Valeur moyenne des commandes',
      onTimeRate: 'Taux de ponctualité',
      avgFulfillmentDays: 'Délai moyen d\'exécution (jours)',
      total: 'Total'
    },
    ordersByMonth: {
      title: 'Commandes par mois'
    },
    inventoryValue: {
      title: 'Valeur du stock par catégorie'
    },
    inventoryShortages: {
      title: 'Ruptures de stock',
      noShortages: 'Aucune rupture de stock : toutes les commandes peuvent être honorées !',
      noData: 'Aucune donnée de stock pour les filtres sélectionnés',
      orderId: 'N° de commande',
      sku: 'SKU',
      itemName: 'Nom de l\'article',
      quantityNeeded: 'Quantité requise',
      quantityAvailable: 'Quantité disponible',
      shortage: 'Manque',
      daysDelayed: 'Jours de retard',
      priority: 'Priorité',
      unitsShort: 'unités manquantes',
      days: 'jours'
    },
    topProducts: {
      title: 'Meilleurs produits par chiffre d\'affaires',
      sku: 'SKU',
      product: 'Produit',
      category: 'Catégorie',
      warehouse: 'Entrepôt',
      stockStatus: 'État du stock',
      revenue: 'Chiffre d\'affaires',
      unitsOrdered: 'Unités commandées',
      firstOrder: 'Première commande',
      inStock: 'En stock',
      lowStock: 'Stock faible'
    }
  },

  // Inventory
  inventory: {
    title: 'Inventaire',
    description: 'Suivez et gérez tous les articles en stock',
    stockLevels: 'Niveaux de stock',
    skus: 'SKU',
    searchPlaceholder: 'Rechercher par nom d\'article...',
    clearSearch: 'Effacer la recherche',
    totalItems: 'Total des articles',
    totalValue: 'Valeur totale',
    lowStockItems: 'Articles à stock faible',
    warehouses: 'Entrepôts',
    table: {
      sku: 'SKU',
      itemName: 'Nom de l\'article',
      name: 'Nom',
      category: 'Catégorie',
      warehouse: 'Entrepôt',
      quantity: 'Quantité',
      quantityOnHand: 'Quantité en stock',
      reorderPoint: 'Seuil de réapprovisionnement',
      unitCost: 'Coût unitaire',
      unitPrice: 'Prix unitaire',
      totalValue: 'Valeur totale',
      location: 'Emplacement',
      status: 'Statut'
    }
  },

  // Orders
  orders: {
    title: 'Commandes',
    description: 'Consultez et gérez les commandes clients',
    allOrders: 'Toutes les commandes',
    totalOrders: 'Total des commandes',
    totalRevenue: 'Chiffre d\'affaires total',
    avgOrderValue: 'Valeur moyenne des commandes',
    onTimeDelivery: 'Livraison à temps',
    itemsCount: '{count} articles',
    quantity: 'Qté',
    table: {
      orderNumber: 'Numéro de commande',
      orderId: 'N° de commande',
      orderDate: 'Date de commande',
      date: 'Date',
      customer: 'Client',
      category: 'Catégorie',
      warehouse: 'Entrepôt',
      items: 'Articles',
      value: 'Valeur',
      totalValue: 'Valeur totale',
      status: 'Statut',
      expectedDelivery: 'Livraison prévue',
      actualDelivery: 'Livraison effective'
    }
  },

  // Finance/Spending
  finance: {
    title: 'Tableau de bord financier',
    description: 'Suivez le chiffre d\'affaires, les coûts et la performance financière',
    totalRevenue: 'Chiffre d\'affaires total',
    totalCosts: 'Coûts totaux',
    netProfit: 'Bénéfice net',
    avgOrderValue: 'Valeur moyenne des commandes',
    fromOrders: 'Sur {count} commandes',
    costBreakdown: 'Approvisionnement + Exploitation + Main-d\'œuvre + Frais généraux',
    margin: 'marge',
    perOrderRevenue: 'Chiffre d\'affaires par commande',
    revenueVsCosts: {
      title: 'Chiffre d\'affaires et coûts mensuels',
      revenue: 'Chiffre d\'affaires',
      costs: 'Coûts totaux'
    },
    monthlyCostFlow: {
      title: 'Flux de coûts mensuels',
      procurement: 'Approvisionnement',
      operational: 'Exploitation',
      labor: 'Main-d\'œuvre',
      overhead: 'Frais généraux'
    },
    categorySpending: {
      title: 'Dépenses par catégorie',
      ofTotal: 'du total'
    },
    transactions: {
      title: 'Transactions récentes',
      id: 'ID',
      description: 'Description',
      vendor: 'Fournisseur',
      date: 'Date',
      amount: 'Montant'
    }
  },

  // Demand Forecast
  demand: {
    title: 'Prévisions de la demande',
    description: 'Analysez les tendances et les prévisions de la demande',
    increasingDemand: 'Demande en hausse',
    stableDemand: 'Demande stable',
    decreasingDemand: 'Demande en baisse',
    itemsCount: '{count} articles',
    more: 'de plus...',
    demandForecasts: 'Prévisions de la demande',
    table: {
      sku: 'SKU',
      itemName: 'Nom de l\'article',
      currentDemand: 'Demande actuelle',
      forecastedDemand: 'Demande prévue',
      change: 'Variation',
      trend: 'Tendance',
      period: 'Période'
    }
  },

  // Filters
  filters: {
    timePeriod: 'Période',
    location: 'Emplacement',
    category: 'Catégorie',
    orderStatus: 'Statut de la commande',
    all: 'Tous',
    allMonths: 'Tous les mois'
  },

  // Statuses
  status: {
    delivered: 'Livrée',
    shipped: 'Expédiée',
    processing: 'En cours de traitement',
    backordered: 'En rupture (reliquat)',
    inStock: 'En stock',
    lowStock: 'Stock faible',
    adequate: 'Suffisant'
  },

  // Trends
  trends: {
    increasing: 'en hausse',
    stable: 'stable',
    decreasing: 'en baisse'
  },

  // Priority
  priority: {
    high: 'Haute',
    medium: 'Moyenne',
    low: 'Basse'
  },

  // Categories
  categories: {
    circuitBoards: 'Cartes électroniques',
    sensors: 'Capteurs',
    actuators: 'Actionneurs',
    controllers: 'Contrôleurs',
    powerSupplies: 'Alimentations'
  },

  // Spending Categories
  spendingCategories: {
    rawMaterials: 'Matières premières',
    components: 'Composants',
    equipment: 'Équipement',
    consumables: 'Consommables'
  },

  // Warehouses
  warehouses: {
    sanFrancisco: 'San Francisco',
    london: 'Londres',
    tokyo: 'Tokyo'
  },

  // Months
  months: {
    jan: 'janv.',
    feb: 'févr.',
    mar: 'mars',
    apr: 'avr.',
    may: 'Mai',
    jun: 'juin',
    jul: 'juil.',
    aug: 'août',
    sep: 'sept.',
    oct: 'oct.',
    nov: 'nov.',
    dec: 'déc.',
    january: 'Janvier',
    february: 'Février',
    march: 'Mars',
    april: 'Avril',
    june: 'Juin',
    july: 'Juillet',
    august: 'Août',
    september: 'Septembre',
    october: 'Octobre',
    november: 'Novembre',
    december: 'Décembre'
  },

  // Profile Menu
  profile: {
    profileDetails: 'Détails du profil',
    myTasks: 'Mes tâches',
    logout: 'Déconnexion'
  },

  // Profile Details Modal
  profileDetails: {
    title: 'Détails du profil',
    email: 'E-mail',
    department: 'Service',
    location: 'Emplacement',
    phone: 'Téléphone',
    joinDate: 'Date d\'arrivée',
    employeeId: 'N° d\'employé',
    close: 'Fermer'
  },

  // Tasks Modal
  tasks: {
    title: 'Mes tâches',
    taskTitle: 'Titre de la tâche',
    taskTitlePlaceholder: 'Saisissez le titre de la tâche...',
    priority: 'Priorité',
    dueDate: 'Échéance',
    addTask: 'Ajouter une tâche',
    noTasks: 'Aucune tâche pour le moment. Ajoutez votre première tâche ci-dessus !'
  },

  // Language
  language: {
    english: 'Anglais',
    japanese: 'Japonais',
    french: 'Français',
    selectLanguage: 'Choisir la langue'
  },

  // Common
  common: {
    loading: 'Chargement...',
    error: 'Erreur',
    noData: 'Aucune donnée disponible',
    viewDetails: 'Voir les détails',
    close: 'Fermer',
    save: 'Enregistrer',
    cancel: 'Annuler',
    search: 'Rechercher',
    filter: 'Filtrer',
    export: 'Exporter',
    items: 'articles'
  }
}
