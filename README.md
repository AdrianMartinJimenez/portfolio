# Adrián Martín Jiménez

Web personal y de captación en [adrianmartinjimenez.es](https://adrianmartinjimenez.es):

- analizador gratuito de webs
- calculadora de precio
- servicios y mantenimiento
- proyectos publicados
- experiencia, habilidades, LinkedIn y contacto

## Arranque

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

## Publicación

El analizador necesita servidor Node. En Railway:

1. `SITE_URL=https://adrianmartinjimenez.es`
2. `HOST=0.0.0.0`
3. Build: `npm run build`
4. Start: `npm start`

Revisa precios y el NIF en `src/data/site.ts`.
