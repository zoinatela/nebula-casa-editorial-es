# Tienda internacional ES — Nébula Casa Editorial

Vitrina pública en **español LatAm (tú, cercano profesional)** de la colección **Vida en Orden**.  
Repositorio separado de Hotmart BR, Kiwify BR y de las tiendas EN.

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
| Kit Vida en Orden (4 ebooks, **sin** plantilla) | `kit-vida-en-orden.html` |
| Pack Plantilla + Guía (SKU aparte) | `pack-planilla-guia.html` |

## Precios (USD · provisionales)

| Producto | Precio |
|----------|--------|
| Ebooks 01–04 | **$4.99** |
| Kit (4 volúmenes, sin plantilla) | **$9.99** |
| Pack Plantilla + Guía | **$7.99** |

## Diseño

Grafito + oliva (stone/olive), tipografía **Petrona** + **Outfit**.  
Distinto de Hotmart BR (teal/cream), Kiwify BR (noche + mint) y EN.

## Checkouts (placeholders)

Todos los CTAs usan `#pega-tu-link-de-checkout` hasta pegar el link real:

```html
<script>
  window.NEBULA_CHECKOUT_ES = {
    "01": "#pega-tu-link-de-checkout"
  };
</script>
```

Cuando el URL sea `https://…`, `js/tienda.js` lo aplica a los botones `[data-product]`.

## Marca

- Colección: **Vida en Orden**
- Sello: NÉBULA · Faceless
- Tono: tú · beneficio primero · sin humo
- Disclaimer educativo en todas las páginas de producto

## Publicar

```bash
cd loja-internacional-es
git add -A
git commit -m "feat: copy conversión ES + redesign grafito/oliva"
git push origin main
```
