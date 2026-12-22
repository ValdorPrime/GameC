// GAMEC REMAKE — habitación estilizada para Three.js
// Escenario de respaldo jugable mientras se integra el paquete FBX descargable.
export function buildRoom(T, scene) {
  const root = new T.Group();
  root.name = "GameC_Bedroom";
  scene.add(root);
  const mat = (color, roughness=0.88, metalness=0) => new T.MeshStandardMaterial({color, roughness, metalness});
  const wood = mat(0x9b633e), woodLight = mat(0xc58a55), woodDark = mat(0x62402f);
  const wall = mat(0xe6a18e), wall2 = mat(0xd78383), cream = mat(0xf2d6b5);
  const blue = mat(0x315b8c), blue2 = mat(0x527eb1), green = mat(0x558d62);
  const pink = mat(0xd9828f), yellow = mat(0xf4c85c), dark = mat(0x343746);
  const white = mat(0xf4eee5), metal = mat(0x8d9aa6,0.38,0.35);
  const add = (geo, material, x,y,z, parent=root) => {
    const o = new T.Mesh(geo, material); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o;
  };
  const box = (x,y,z,w,h,d,m,parent=root) => add(new T.BoxGeometry(w,h,d),m,x,y,z,parent);
  const cyl = (x,y,z,r1,r2,h,m,parent=root,seg=16) => add(new T.CylinderGeometry(r1,r2,h,seg),m,x,y,z,parent);
  const sphere = (x,y,z,sx,sy,sz,m,parent=root) => { const o=add(new T.SphereGeometry(1,16,12),m,x,y,z,parent); o.scale.set(sx,sy,sz); return o; };
  // Suelo y paredes: dormitorio abierto al frente para conservar lectura de videojuego.
  box(0,-0.45,0,62,0.8,48,wood);
  for(let i=-29;i<=29;i+=2) box(i,-0.025,0,0.035,0.025,47,woodDark);
  box(0,5.8,-24,62,12,0.7,wall);
  box(-31,5.8,0,0.7,12,48,wall2);
  box(31,5.8,0,0.7,12,48,wall2);
  // Rodapié y paneles decorativos.
  box(0,0.25,-23.55,61,0.5,0.18,woodDark);
  for(let x=-27;x<=27;x+=5) box(x,3.2,-23.58,0.09,5.5,0.08,mat(0xc77f77));
  // Ventana grande con marco y cristales.
  box(-19,7.0,-23.48,10,6.2,0.24,woodDark);
  box(-19,7.0,-23.3,9.4,5.6,0.08,mat(0x80c6d1,0.25));
  box(-19,7.0,-23.15,0.18,5.6,0.12,white);
  box(-19,7.0,-23.15,9.4,0.18,0.12,white);
  box(-19,7.0,-23.05,0.16,5.6,0.12,white);
  // Cama elevada con colchón, colcha, almohadas y patas.
  box(-12,2.0,-10,18,1.0,10,woodDark);
  for(const x of [-19,-5]) for(const z of [-14,-6]) box(x,0.8,z,0.7,2.0,0.7,wood);
  box(-12,2.65,-10,18,0.45,10,cream);
  box(-12,2.95,-10,18,0.22,10,blue);
  // Patrón de estrellas de la colcha.
  for(let x=-19;x<=-5;x+=2.2) for(let z=-13.5;z<=-6.5;z+=2.2) {
    const star=add(new T.ConeGeometry(0.32,0.18,5),yellow,x,3.08,z); star.rotation.x=Math.PI;
  }
  for(const x of [-17,-13,-9,-7]) {
    const p=sphere(x,3.15,-13.2,1.35,0.38,0.72,white); p.rotation.y=-0.15;
  }
  box(-12,4.1,-15.0,18,2.1,0.5,woodDark);
  // Escalera/rampa de libros para subir a la cama.
  for(let i=0;i<6;i++) {
    box(-2.0+i*1.15,0.35+i*0.48,-9.8,1.25,0.65+i*0.22,2.1,[blue,green,pink,yellow,woodLight][i%5]);
  }
  // Escritorio, patas, pantalla, teclado y silla.
  box(13,2.2,-13,13,0.55,5,wood);
  for(const x of [8,18]) for(const z of [-14.5,-11.5]) box(x,1.05,z,0.35,2.3,0.35,woodDark);
  box(13,4.0,-14.4,4.6,3.0,0.28,dark);
  box(13,4.0,-14.2,4.25,2.65,0.08,mat(0x3979a4,0.25));
  box(13,2.6,-11.8,3.4,0.12,1.1,dark);
  for(let i=0;i<12;i++) box(11.6+(i%6)*0.52,2.72,-12.05+Math.floor(i/6)*0.38,0.42,0.08,0.28,white);
  // Silla de escritorio.
  cyl(22,1.35,-11.8,0.22,0.22,2.5,metal);
  box(22,2.1,-11.8,2.1,0.45,2.0,blue);
  box(22,3.5,-12.7,2.0,2.7,0.45,blue);
  // Estantería y libros.
  box(25,4.2,-20,5.5,8.4,1.1,woodDark);
  for(let y=1.0;y<8;y+=2.0) box(25,y,-19.35,5.25,0.18,1.0,woodLight);
  const bookCols=[pink,blue,yellow,green,white];
  for(let shelf=0;shelf<3;shelf++) for(let i=0;i<5;i++) {
    const h=0.85+(i%3)*0.25;
    box(23.0+i*0.85,1.55+shelf*2.0+h/2,-19.2,0.62,h,0.72,bookCols[(i+shelf)%5]);
  }
  // Armario al fondo con puertas y tiradores.
  box(-26,3.7,-16.5,7.2,7.4,3.0,woodDark);
  box(-27.7,3.7,-14.9,3.35,7.0,0.12,woodLight);
  box(-24.3,3.7,-14.9,3.35,7.0,0.12,woodLight);
  for(const x of [-26.2,-25.8]) sphere(x,3.7,-14.72,0.11,0.11,0.11,metal);
  // Alfombra de juego y bloques.
  box(-2,0.04,7,25,0.12,13,blue2);
  for(let x=-13;x<10;x+=3) for(let z=2;z<12;z+=3) {
    const s=add(new T.BoxGeometry(0.55,0.035,0.55),mat(0x9db8d2),x,0.12,z); s.rotation.y=0.2;
  }
  // Túnel de cartón abierto y cajas para explorar.
  box(7,1.3,7,6.5,2.6,4.5,woodLight);
  box(7,2.65,7,6.8,0.18,4.8,woodDark);
  box(7,0.9,4.72,2.7,1.8,0.2,woodDark);
  box(7,0.9,9.28,2.7,1.8,0.2,woodDark);
  box(7,1.9,7,2.7,0.2,4.5,woodDark);
  // Tubo de colores con hueco real.
  const tube=add(new T.CylinderGeometry(2.0,2.0,7.5,24,1,true),green,21,1.95,7);
  tube.rotation.z=Math.PI/2;
  const rim=add(new T.TorusGeometry(2.0,0.18,10,28),mat(0x2e7048),17.3,1.95,7); rim.rotation.y=Math.PI/2;
  // Bloques, pelota y juguetes gigantes.
  box(15,0.55,14,1.3,1.1,1.3,pink);
  box(17,0.45,14,1.2,0.9,1.2,blue);
  box(19,0.65,14,1.4,1.3,1.4,yellow);
  sphere(-23,1.7,8,1.6,1.6,1.6,mat(0xd94739));
  sphere(-23,1.7,8.95,1.42,1.42,0.15,white);
  // Jaula: zona inicial y refugio, situada a la derecha del mapa.
  box(24,1.3,18,9,0.25,7,woodDark);
  for(let x=20;x<=28;x+=1.0) for(let z=15;z<=21;z+=1.0) {
    box(x,2.65,z,0.08,2.7,0.08,metal);
  }
  for(let x=20;x<=28;x+=1.0) box(x,4.0,18,0.08,0.08,6.0,metal);
  box(24,0.9,18,8.5,0.12,6.5,mat(0xd9bd91));
  // Plantas decorativas.
  for(const [x,z] of [[-28,7],[28,-5],[3,-21]]) {
    cyl(x,0.55,z,0.75,0.9,1.1,pink);
    for(let i=0;i<5;i++){const leaf=sphere(x+Math.cos(i*1.25)*0.6,1.65+Math.sin(i)*0.22,z+Math.sin(i*1.25)*0.6,0.32,0.95,0.28,green);leaf.rotation.z=(i-2)*0.28;}
  }
  // Luces cálidas y ambiente.
  const warm=new T.PointLight(0xffbd7a,95,45,2); warm.position.set(-5,10,-2); root.add(warm);
  const deskLight=new T.PointLight(0x83cfff,35,24,2); deskLight.position.set(13,6,-11); root.add(deskLight);
  const fill=new T.PointLight(0xffd6a0,55,35,2); fill.position.set(0,8,15); root.add(fill);
  // Puntos de misión con piezas de queso.
  const taskPoints=[[-2,0,4],[14,0,4],[-17,0,4],[3,0,-19],[25,0,5],[0,0,17]];
  const taskMarkers=taskPoints.map(([x,,z],i)=>{
    const g=new T.Group(); g.position.set(x,0.95,z); root.add(g);
    const q=add(new T.ConeGeometry(0.55,0.9,5),yellow,0,0.45,0,g); q.rotation.z=Math.PI/2;
    for(let j=0;j<3;j++) add(new T.SphereGeometry(0.12,8,6),cream,0.25+(j%2)*0.18,0.55+(j%2)*0.2,0.12,g);
    const glow=new T.PointLight(0xffd35c,3,4); glow.position.y=1; g.add(glow);
    return {x,z,group:g,index:i};
  });
  // Sombras suaves del escenario.
  return {root, taskMarkers, spawn:{x:24,z:18}};
}
