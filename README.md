# Tienda internacional ES — Nébula Casa Editorial

Vitrina pública en **español (LatAm-friendly, ES neutro)** de la colección **Vida en Orden**.  
Repositorio separado de Hotmart BR, Kiwify BR y de la tienda EN (`nebula-casa-editorial-en`).

> **EN note:** This is the Spanish international storefront for Nébula Casa Editorial (GitHub Pages). English sibling: `nebula-casa-editorial-en`. Brazilian checkouts live in separate Hotmart/Kiwify repos.

## URLs

| | |
|--|--|
| **Repo** | https://github.com/zoinatela/nebula-casa-editorial-es |
| **Pages** | https://zoinatela.github.io/nebula-casa-editorial-es/ |

## Páginas

| Página | Archivo |
|--------|---------|
| Home / catálogo | `index.html` |
| Dinero bajo control | `dinero-bajo-control.html` |
| Ingreso extra digital | `ingreso-extra-digital.html` |
| Cuerpo y mente en casa | `cuerpo-y-mente-en-casa.html` |
| Conversación que conecta | `conversacion-que-conecta.html` |
| Kit Vida en Orden (4 ebooks, **sin** planilla) | `kit-vida-en-orden.html` |
| Pack Planilla + Guía (SKU aparte) | `pack-planilla-guia.html` |

## Precios (USD · provisionales)

Alineados con la tienda EN para consistencia internacional. Sujetos a cambio.

| Producto | Precio |
|----------|--------|
| Ebooks 01–04 | **$ 4,99** |
| Kit (4 volúmenes, sin planilla) | **$ 9,99** |
| Pack Planilla + Guía | **$ 7,99** |

## Diseño

Navy profundo + arena (sand), acento brass. Tipografía **Cormorant Garamond** + **Manrope**.  
Distinto de Hotmart BR (teal/cream + Fraunces), Kiwify BR (noche + mint + Newsreader) y de la variante EN.

## Checkouts (placeholders)

Todos los CTAs usan `#pega-tu-link-checkout` hasta pegar el link real:

```html
<script>
  window.NEBULA_CHECKOUT_ES = {
    "01": "#pega-tu-link-checkout"
  };
</script>
```

Reemplaza el hash en **todos** los botones `.btn` de la página (hero, CTA final y sticky).

## Fase 2 — traducción de ebooks

Esta v1 es **solo la vitrina**. Textos largos de ebook = fase 2.  
Fuente PT en el monorepo: `ebooks/`. Stubs ES en `productos/`.

## Estructura

```
loja-internacional-es/   (espejo de este repo en el monorepo)
  index.html
  dinero-bajo-control.html
  ingreso-extra-digital.html
  cuerpo-y-mente-en-casa.html
  conversacion-que-conecta.html
  kit-vida-en-orden.html
  pack-planilla-guia.html
  css/tienda.css
  js/tienda.js
  img/
  productos/             stubs ES
  README.md
```

## Publicar / actualizar Pages

1. Contenido de este repo en la **raíz** de `main`.
2. Settings → Pages → Source: branch `main` / root (`/`).
3. URL: `https://zoinatela.github.io/nebula-casa-editorial-es/`

Desde el monorepo (carpeta anidada con git propio):

```bash
cd loja-internacional-es
git add -A
git commit -m "feat: actualizar vitrina ES"
git push origin main
```

## Marca

- Colección: **Vida en Orden**
- Sello: NÉBULA · Faceless
- Disclaimer educativo en todas las páginas de producto
