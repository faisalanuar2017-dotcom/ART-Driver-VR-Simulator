/* Illustrative Kuching urban scenery for the ART simulator.
 * No GIS, GPS coordinates or route calibration required.
 * Builds contextual scenery beside the existing schematic straight route.
 * This is visual-only and does not create ART guideway or alter simulation logic.
 */
(function (global) {
  "use strict";

  function build(sceneElement, settings) {
    const THREE = global.AFRAME && global.AFRAME.THREE;
    if (!THREE) throw new Error("Load after A-Frame 1.7.0.");
    if (!sceneElement || !sceneElement.object3D) throw new Error("Existing A-Frame scene element required.");

    const cfg = Object.assign({
      startZ: 120, endZ: -1200, interval: 90,
      roadEdgeX: 10, buildingOffsetX: 32, groundY: -1,
      buildingMinHeight: 8, buildingMaxHeight: 26,
      seed: 17
    }, settings || {});
    const root = new THREE.Group();
    root.name = "KUCHING_ILLUSTRATIVE_URBAN_CONTEXT";
    root.userData.visualOnly = true;
    const materials = {
      ground: new THREE.MeshStandardMaterial({color:0x71836a, roughness:1}),
      grass: new THREE.MeshStandardMaterial({color:0x58734e, roughness:1}),
      road: new THREE.MeshStandardMaterial({color:0x30383d, roughness:1}),
      concrete: new THREE.MeshStandardMaterial({color:0xb8b6aa, roughness:1}),
      glass: new THREE.MeshStandardMaterial({color:0x668b98, roughness:.55, metalness:.12}),
      roof: new THREE.MeshStandardMaterial({color:0x555b5d, roughness:1}),
      trunk: new THREE.MeshStandardMaterial({color:0x765238, roughness:1}),
      canopy: new THREE.MeshStandardMaterial({color:0x3f7549, roughness:1}),
      lamp: new THREE.MeshStandardMaterial({color:0x303b40, roughness:.8})
    };
    let seed = cfg.seed >>> 0;
    function rand(){ seed=(1664525*seed+1013904223)>>>0; return seed/4294967296; }
    function box(w,h,d,mat,x,y,z){
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      mesh.position.set(x,y+h/2,z); mesh.castShadow=true; mesh.receiveShadow=true; root.add(mesh); return mesh;
    }

    // Broad green verges frame the existing schematic ART corridor.
    const length=Math.abs(cfg.endZ-cfg.startZ);
    box(cfg.roadEdgeX*2+cfg.buildingOffsetX*2+260, 1, length, materials.ground, 0, cfg.groundY-1, (cfg.startZ+cfg.endZ)/2);
    for(let z=cfg.startZ; z>cfg.endZ; z-=cfg.interval){
      for(const side of [-1,1]){
        const x=side;
        // Varied low-rise shop lots, offices and occasional taller blocks.
        const count=2+Math.floor(rand()*2);
        for(let j=0;j<count;j++){
          const width=10+rand()*12, depth=12+rand()*18;
          const height=cfg.buildingMinHeight+rand()*(cfg.buildingMaxHeight-cfg.buildingMinHeight);
          const bx=side*(cfg.buildingOffsetX+rand()*14+j*24);
          const bz=z-rand()*cfg.interval*.72;
          const bodyMat=rand()>.35?materials.concrete:materials.glass;
          box(width,height,depth,bodyMat,bx,0,bz);
          box(width+3,8,depth+3,materials.roof,bx,height,bz);
          // Simple shopfront band and roof awning add a recognisable tropical commercial strip.
          if(height<150){
            box(width*.92,18,3,materials.glass,bx,12,bz+depth/2+2);
            box(width*.98,5,16,materials.roof,bx,31,bz+depth/2+8);
          }
        }
        // Tropical roadside trees and simple streetlights.
        for(let t=0;t<4;t++){
          const tx=side*(cfg.roadEdgeX+8+rand()*12), tz=z-rand()*cfg.interval;
          const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,4.5,7),materials.trunk);
          trunk.position.set(tx,2.25,tz); root.add(trunk);
          const crown=new THREE.Mesh(new THREE.SphereGeometry(3.2+rand()*1.4,8,6),materials.canopy);
          crown.scale.y=1.25; crown.position.set(tx,6.2,tz); root.add(crown);
        }
        const lx=side*(cfg.roadEdgeX+12);
        const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,5.5,6),materials.lamp);
        pole.position.set(lx,2.75,z-cfg.interval*.45); root.add(pole);
        const arm=box(2.5,.18,.18,materials.lamp,lx-side*1.2,5.5,z-cfg.interval*.45);
      }
    }
    sceneElement.object3D.add(root);
    return {
      group:root,
      description:"Illustrative Kuching-inspired urban context; not a surveyed or geographically aligned model.",
      dispose:function(){
        root.traverse(function(o){if(o.geometry)o.geometry.dispose();});
        Object.keys(materials).forEach(function(k){materials[k].dispose();});
        sceneElement.object3D.remove(root);
      }
    };
  }

  global.KuchingIllustrativeScene={version:"0.1.0",build:build};
})(window);
