export const menuData = [
  {
    id: "home",
    label: "Dashboard",
    icon: "home",
    route: "/dashboard",
    items: [
      {
        id: "statistics",
        label: "Estadisticas",
        icon: "statistics",
        route: "/dashboard/statistics",
      },
      {
        id: "reports",
        label: "Reportes",
        icon: "reports",
        route: "/dashboard/reports",
      },
    ],
  },
  {
    id: "taxDocuments",
    label: "Comprobantes",
    icon: "tax-documents",
    items: [
      {
        id: "searchDocument",
        label: "Buscar",
        icon: "search-document",
        route: "/electronic-documents/search",
      },
      {
        id: "createInvoice",
        label: "Crear factura",
        icon: "create-invoice",
        route: "/electronic-documents/create?code=TAX-DOC-BILL",
      },
      {
        id: "createSalesNote",
        label: "Crear nota de venta",
        icon: "create-sales-note",
        route: "/electronic-documents/create?code=TAX-DOC-SALES-NOTE",
      },
    ],
  },
  {
    id: "catalogs",
    label: "Catálogos",
    icon: "catalogs",
    items: [
      {
        id: "searchCatalogType",
        label: "Buscar catálogo tipo",
        icon: "search-catalog",
        route: "/catalogs-type/search",
      },
      {
        id: "createCatalogType",
        label: "Crear catálogo tipo",
        icon: "create-catalog-type",
        route: "/catalogs-type/create",
      },
      {
        id: "searchCatalogValue",
        label: "Buscar catálogo valor",
        icon: "search-catalog",
        route: "/catalogs/search",
      },
      {
        id: "createCatalogValue",
        label: "Crear catálogo valor",
        icon: "create-catalog-value",
        route: "/catalogs/create",
      },
    ],
  },
  {
    id: "clients",
    label: "Clientes",
    icon: "clients",
    items: [
      {
        id: "searchClient",
        label: "Buscar",
        icon: "search-client",
        route: "/clients/search",
      },
      {
        id: "createClient",
        label: "Crear cliente",
        icon: "create-client",
        route: "/clients/create",
      },
    ],
  },
  {
    id: "emitters",
    label: "Emisores",
    icon: "emitters",
    items: [
      {
        id: "searchEmitter",
        label: "Buscar",
        icon: "search-emitter",
        route: "/transmitter/search",
      },
      {
        id: "createEmitter",
        label: "Crear emisor",
        icon: "create-emitter",
        route: "/transmitter/create",
      },
    ],
  },
  {
    id: "establishments",
    label: "Establecimientos",
    icon: "establishments",
    items: [
      {
        id: "createEstablishment",
        label: "Buscar",
        icon: "create-establishment",
        route: "/establishments/search",
      },
      {
        id: "searchEstablishment",
        label: "Crear establecimiento",
        icon: "search-establishment",
        route: "/establishments/create",
      },
    ],
  },
  {
    id: "emissionPoints",
    label: "Puntos de emisión",
    icon: "emission-points",
    items: [
      {
        id: "searchEmissionEoint",
        label: "Buscar",
        icon: "search-emission-point",
        route: "/emission-point/search",
      },
      {
        id: "createEmissionPoint",
        label: "Crear punto emisión",
        icon: "create-emission-point",
        route: "/emission-point/create",
      },
    ],
  },
  {
    id: "tax",
    label: "Impuestos",
    icon: "tax",
    items: [
      {
        id: "searchTax",
        label: "Buscar",
        icon: "search-tax",
        route: "/taxes/search",
      },
      {
        id: "createTax",
        label: "Crear impuesto",
        icon: "create-tax",
        route: "/taxes/create",
      },
    ],
  },
  {
    id: "products",
    label: "Productos",
    icon: "products",
    items: [
      {
        id: "searchProduct",
        label: "Buscar",
        icon: "search-product",
        route: "/products/search",
      },
      {
        id: "createProduct",
        label: "Crear producto",
        icon: "create-product",
        route: "/products/create",
      },
    ],
  },
  {
    id: "security",
    label: "Seguridad",
    icon: "security",
    items: [
      {
        id: "users",
        label: "Usuarios",
        icon: "users",
        // route: '/users/search',
        items: [
          {
            id: "searchUser",
            label: "Buscar",
            icon: "search-user",
            route: "/users/search",
          },
          {
            id: "createUser",
            label: "Crear usuario",
            icon: "create-user",
            route: "/users/create",
          },
        ],
      },
      {
        id: "rols",
        label: "Roles",
        icon: "rols",
        // route: '/rols/search',
        items: [
          {
            id: "searchRol",
            label: "Buscar",
            icon: "search-rol",
            route: "/rols/search",
          },
          {
            id: "createRol",
            label: "Crear rol",
            icon: "create-rol",
            route: "/rols/create",
          },
        ],
      },
      {
        id: "permissions",
        label: "Permisos",
        icon: "permissions",
        // route: '/permisions/search',
        items: [
          {
            id: "searchPermission",
            label: "Buscar",
            icon: "search-permission",
            route: "/permisions/search",
          },
          {
            id: "createPermission",
            label: "Crear permiso",
            icon: "create-permission",
            route: "/permisions/create",
          },
        ],
      },
    ],
  },
];
