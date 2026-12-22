# Recursos de habitación para GameC Remake

El repositorio incluye una escena estilizada de respaldo en `src/room.js` y un cargador opcional GLB/GLTF/FBX en `src/asset-loader.js`.

## Paquete gratuito recomendado
Bedroom Asset Pack — Low Poly v2.0 (MonsterStudio):
https://monsterstudio.itch.io/bedroomassetpack-lowpoly

La página indica 41 modelos FBX, Unity prefabs, demo scene y un kit modular. El paquete se ofrece con opción de descarga gratuita ("name your own price"). Los modelos FBX se pueden cargar con FBXLoader, pero los prefabs/escenas de Unity no se importan directamente en Three.js.

## Integración del paquete
1. Descarga el ZIP desde la página oficial.
2. Extrae los FBX del paquete.
3. Coloca los modelos que quieras usar en `assets/bedroom/`.
4. Para una habitación completa, exporta la escena desde Blender a `assets/bedroom/room.glb`.
5. En `src/main.js`, llama a `loadBedroomModel(THREE, scene, "./assets/bedroom/room.glb")`.

No se incluye el ZIP original en este repositorio. Los modelos descargados deben conservarse según la licencia del autor; no redistribuyas el paquete fuente.
