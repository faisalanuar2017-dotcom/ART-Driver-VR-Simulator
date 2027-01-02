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
      roadEdgeX: 10, buildingOffsetX: 48, groundY: -1,
      buildingMinHeight: 5, buildingMaxHeight: 14,
      seed: 17
    }, settings || {});
    const root = new THREE.Group();
    root.name = "KUCHING_ILLUSTRATIVE_URBAN_CONTEXT";
    root.userData.visualOnly = true;
    const materials = {
      ground: new THREE.MeshStandardMaterial({color:0x71836a, roughness:1}),
      concrete: new THREE.MeshStandardMaterial({color:0xd8cfc0, roughness:1}),
      pastelA: new THREE.MeshStandardMaterial({color:0xd8b58d, roughness:1}),
      pastelB: new THREE.MeshStandardMaterial({color:0xc6d2c8, roughness:1}),
      pastelC: new THREE.MeshStandardMaterial({color:0xd9c9a7, roughness:1}),
      glass: new THREE.MeshStandardMaterial({color:0x426b79, roughness:.35, metalness:.12}),
      windowLit: new THREE.MeshStandardMaterial({color:0xa9c5c5, emissive:0x263b3b, roughness:.4}),
      roof: new THREE.MeshStandardMaterial({color:0x48545a, roughness:1}),
      awning: new THREE.MeshStandardMaterial({color:0x315d63, roughness:.8}),
      sign: new THREE.MeshStandardMaterial({color:0xeee6d4, roughness:1}),
      trunk: new THREE.MeshStandardMaterial({color:0x765238, roughness:1}),
      canopy: new THREE.MeshStandardMaterial({color:0x397b50, roughness:1}),
      leaf: new THREE.MeshStandardMaterial({color:0x4e8a57, roughness:1}),
      lamp: new THREE.MeshStandardMaterial({color:0x303b40, roughness:.8})
    };
    let seed = cfg.seed >>> 0;
    function rand(){ seed=(1664525*seed+1013904223)>>>0; return seed/4294967296; }
    function addBox(w,h,d,mat,x,y,z){
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      mesh.position.set(x,y+h/2,z); mesh.castShadow=true; mesh.receiveShadow=true; root.add(mesh); return mesh;
    }
    function addWindow(side,x,y,z,w,h){
      // A shallow glazed panel on the shopfront face looking towards the ART corridor.
      const pane=addBox(.12,h,w,materials.glass,x-side*.02,y,z);
      pane.position.x=x-side*.06;
      const frameMat=materials.sign;
      addBox(.15,.09,w+.18,frameMat,x-side*.07,y+h-.045,z);
      addBox(.15,.09,w+.18,frameMat,x-side*.07,y-.045,z);
      addBox(.15,h+.08,.07,frameMat,x-side*.07,y-.04,z-w/2);
      addBox(.15,h+.08,.07,frameMat,x-side*.07,y-.04,z+w/2);
    }

    // Broad verge: low, neutral base with no obstruction of the ART road.
    const length=Math.abs(cfg.endZ-cfg.startZ);
    addBox(cfg.roadEdgeX*2+cfg.buildingOffsetX*2+120,.35,length,materials.ground,0,cfg.groundY-.35,(cfg.startZ+cfg.endZ)/2);

    for(let z=cfg.startZ;z>cfg.endZ;z-=cfg.interval){
      for(const side of [-1,1]){
        const count=1+Math.floor(rand()*2);
        for(let j=0;j<count;j++){
          const width=8+rand()*5,depth=10+rand()*8;
          const height=cfg.buildingMinHeight+rand()*(cfg.buildingMaxHeight-cfg.buildingMinHeight);
          const bx=side*(cfg.buildingOffsetX+rand()*10+j*18);
          const bz=z-rand()*cfg.interval*.68;
          const facade=[materials.pastelA,materials.pastelB,materials.pastelC][Math.floor(rand()*3)];
          addBox(width,height,depth,facade,bx,0,bz);

          // Roof parapet and a slightly projecting pitched canopy for varied rooflines.
          addBox(width+.25,.45,depth+.25,materials.roof,bx,height,bz);
          const canopy=addBox(width+.45,.22,depth*.22,materials.awning,bx,.55,bz+side*depth*.40);
          canopy.rotation.z=side*.015;

          // Road-facing windows arranged in two or three storeys.
          const frontX=bx-side*(width/2+.08);
          const storeys=Math.max(1,Math.floor(height/3.3));
          for(let floor=0;floor<storeys;floor++){
            const wy=.9+floor*2.8;
            if(wy+1.35>height-.45) continue;
            const panes=2+Math.floor(width/4.5);
            for(let p=0;p<panes;p++){
              const wz=bz-depth*.32+p*(depth*.64/Math.max(1,panes-1));
              addWindow(side,frontX,wy,wz,Math.min(1.25,depth*.16),1.15);
            }
            // Horizontal floor band gives the façade a more convincing commercial rhythm.
            addBox(.16,.10,depth*.92,materials.sign,frontX-side*.08,wy-.22,bz);
          }

          // Ground-floor shopfront glazing and a fascia/signboard.
          addWindow(side,frontX,.18,bz,depth*.60,1.65);
          addBox(.20,.48,depth*.78,materials.awning,frontX-side*.12,height>7?2.05:1.9,bz);
          addBox(.22,.38,depth*.62,materials.sign,frontX-side*.14,height>7?2.15:1.95,bz);
        }

        // Tropical roadside trees: branching fronds instead of oversized polygon spheres.
        for(let t=0;t<3;t++){
          const tx=side*(cfg.roadEdgeX+5+rand()*7),tz=z-rand()*cfg.interval;
          const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.24,3.2,7),materials.trunk);
          trunk.position.set(tx,1.6,tz);root.add(trunk);
          const crownY=3.35;
          for(let f=0;f<7;f++){
            const angle=(Math.PI*2*f)/7;
            const frond=new THREE.Mesh(new THREE.ConeGeometry(.48,2.5,5),materials.leaf);
            frond.position.set(tx+Math.cos(angle)*.8,crownY+.25,tz+Math.sin(angle)*.8);
            frond.rotation.z=Math.cos(angle)*-.75;
            frond.rotation.x=Math.sin(angle)*.75;
            root.add(frond);
          }
        }

        const lx=side*(cfg.roadEdgeX+11),lz=z-cfg.interval*.45;
        const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.10,4.1,6),materials.lamp);
        pole.position.set(lx,2.05,lz);root.add(pole);
        addBox(2.1,.13,.14,materials.lamp,lx-side*.95,4.0,lz);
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
