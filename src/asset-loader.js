// Cargador opcional para los modelos del paquete de habitaciones.
// Coloca el archivo exportado en assets/bedroom/room.glb o room.fbx.
export async function loadBedroomModel(THREE, scene, url="./assets/bedroom/room.glb") {
  const ext=url.toLowerCase().split(".").pop();
  try {
    if(ext==="glb"||ext==="gltf") {
      const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js");
      const loader=new GLTFLoader();
      const gltf=await new Promise((resolve,reject)=>loader.load(url,resolve,undefined,reject));
      const model=gltf.scene; model.name="ImportedBedroomAsset"; model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      scene.add(model); return {ok:true,model};
    }
    if(ext==="fbx") {
      const {FBXLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/FBXLoader.js");
      const loader=new FBXLoader();
      const model=await new Promise((resolve,reject)=>loader.load(url,resolve,undefined,reject));
      model.name="ImportedBedroomAsset"; model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      scene.add(model); return {ok:true,model};
    }
    return {ok:false,error:"Formato no compatible. Usa GLB, GLTF o FBX."};
  } catch(error) {
    console.warn("No se pudo cargar el modelo de habitación:",error);
    return {ok:false,error:error.message||"No se pudo cargar el modelo."};
  }
}
