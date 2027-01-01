# rmezaferrari.cl

Web de perfil profesional de Roberto Meza Ferrari. Sitio estático: HTML, CSS y JavaScript, sin compilación. Se publica gratis con GitHub Pages.

## Archivos

| Archivo | Qué tiene |
|---|---|
| `index.html` | Estructura y textos fijos: portada, formación, contacto. |
| `content.js` | Trayectoria, "Qué hago" y herramientas. Lo más fácil de editar. |
| `styles.css` | Colores, tipografías y diseño. Los colores están arriba, en `:root`. |
| `main.js` | Arma las secciones con los datos de `content.js`. |
| `CNAME` | El dominio (`rmezaferrari.cl`) para GitHub Pages. |

## Ver los cambios en tu computador

Abre `index.html` en el navegador, o desde esta carpeta:

```
python3 -m http.server 8000
```

y entra a http://localhost:8000.

## Publicar

Cada `git push` a la rama `main` actualiza la web en unos minutos.

## Primera publicación (una sola vez)

1. **Repositorio:** en GitHub, con la cuenta `Rmezaferrari`, crea un repositorio **público** llamado `rmezaferrari.github.io` y sube estos archivos (Add file > Upload files, o `git push`). GitHub Pages gratis necesita que el repositorio sea público.
2. **Pages:** en el repositorio, Settings > Pages. En "Build and deployment" elige "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. **Dominio:** registra `rmezaferrari.cl` en NIC Chile.
4. **DNS:** NIC Chile solo acepta servidores de nombre, así que los registros van en un proveedor de DNS, por ejemplo Cloudflare (plan gratis). Ahí crea:
   - Cuatro registros `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (en Cloudflare, con la nube gris, "DNS only").
   - Un `CNAME` para `www` que apunte a `rmezaferrari.github.io`.
5. **NIC Chile:** en tu dominio, Configuración Técnica > Servidores DNS, pon los dos servidores que te dé Cloudflare y guarda con "Actualizar datos de dominio".
6. **Dominio en GitHub:** en Settings > Pages, "Custom domain" debe decir `rmezaferrari.cl` (lo toma del archivo `CNAME`). Cuando aparezca, marca "Enforce HTTPS" (puede tardar hasta 24 horas).

Recomendado: verifica el dominio en GitHub (Settings de tu cuenta > Pages > Add a domain) para que nadie más lo pueda usar en GitHub Pages.

Valores tomados de la documentación de GitHub Pages (31 dic 2026).
