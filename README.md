# 🐹 Cuyes Impostores

Juego 3D multijugador (11 a 15 jugadores) tipo Among Us, pero con cuyes. Los impostores parecen cuyes normales hasta que sacan el arma: ahí aparecen los lentes negros, el traje negro y la pistola.

## Jugar
1. Activa GitHub Pages: **Settings → Pages → Branch: main / root → Save**.
2. Abre `https://valdorprime.github.io/GameC/` en el celular.
3. Un jugador toca **Crear sala** y comparte el código de 4 letras. Los demás tocan **Unirse**.

## Reglas
- 2 impostores (3 con 13 o más jugadores).
- Los cuyes hacen 3 tareas cada uno (acércate al pilar amarillo y toca **Hacer tarea**).
- El impostor saca el arma y dispara al cuy más cercano (recarga de 8 s).
- Reporta cuerpos o usa el botón rojo del centro para pedir reunión, y voten.

## Cómo funciona
Un solo archivo (`index.html`) con three.js (gráficos) y PeerJS (conexión directa entre celulares, sin servidor propio). El anfitrión debe mantener la app abierta.
