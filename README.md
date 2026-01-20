# Tacos El Patrón

Sitio web generado por SiteGen.

## Información del Negocio

- **Tipo**: Restaurante
- **Tier**: 1

## Desarrollo Local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy

Este sitio está configurado para desplegarse en Cloudflare Pages.

### Variables de Entorno Requeridas

Configura estas variables en Cloudflare Pages > Settings > Environment variables:

- `RESEND_API_KEY`: Tu API key de Resend
- `CLIENT_EMAIL`: Email donde se recibirán los mensajes del formulario
- `FROM_EMAIL`: Email de origen (debe estar verificado en Resend)

## Estructura
```
├── src/
│   ├── components/    # Componentes Astro
│   ├── layouts/       # Layouts base
│   ├── pages/         # Páginas del sitio
│   └── styles/        # Estilos globales
├── public/            # Archivos estáticos
├── functions/         # Cloudflare Functions
│   └── api/
│       └── contact.js # Formulario de contacto
└── content.json       # Contenido del sitio
```

---

Generado el 2026-01-19 21:21
