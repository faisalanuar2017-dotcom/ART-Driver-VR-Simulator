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
      ground:new THREE.MeshStandardMaterial({color:0x71836a,roughness:1}),
      plasterA:new THREE.MeshStandardMaterial({color:0xd7b995,roughness:.92}),
      plasterB:new THREE.MeshStandardMaterial({color:0xc8d5cc,roughness:.92}),
      plasterC:new THREE.MeshStandardMaterial({color:0xd8c9ad,roughness:.92}),
      plasterD:new THREE.MeshStandardMaterial({color:0xb9c8cf,roughness:.92}),
      glass:new THREE.MeshStandardMaterial({color:0x315d70,roughness:.28,metalness:.18}),
      windowGlow:new THREE.MeshStandardMaterial({color:0xa9c7c8,emissive:0x182c30,roughness:.35}),
      trim:new THREE.MeshStandardMaterial({color:0xf0e8d8,roughness:.8}),
      roof:new THREE.MeshStandardMaterial({color:0x48535a,roughness:1}),
      roofWarm:new THREE.MeshStandardMaterial({color:0x765344,roughness:1}),
      awningA:new THREE.MeshStandardMaterial({color:0x2e6670,roughness:.85}),
      awningB:new THREE.MeshStandardMaterial({color:0x9c5541,roughness:.85}),
      signA:new THREE.MeshStandardMaterial({color:0x173e50,roughness:.8}),
      signText:new THREE.MeshStandardMaterial({color:0xf1e6ce,roughness:.8}),
      trunk:new THREE.MeshStandardMaterial({color:0x765238,roughness:1}),
      leaf:new THREE.MeshStandardMaterial({color:0x397b50,roughness:1}),
      leafLight:new THREE.MeshStandardMaterial({color:0x57945a,roughness:1}),
      lamp:new THREE.MeshStandardMaterial({color:0x303b40,roughness:.8}),
      pavement:new THREE.MeshStandardMaterial({color:0xb9b8aa,roughness:1})
    };
    let seed=cfg.seed>>>0;
    function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
    function addBox(w,h,d,mat,x,y,z){
      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
    }
    function addWindow(side,faceX,y,z,w,h){
      addBox(.10,h,w,materials.glass,faceX,y,z);
      const fx=faceX-side*.07;
      addBox(.14,.07,w+.12,materials.trim,fx,y+h-.035,z);
      addBox(.14,.07,w+.12,materials.trim,fx,y-.035,z);
      addBox(.14,h+.08,.065,materials.trim,fx,y-.04,z-w/2);
      addBox(.14,h+.08,.065,materials.trim,fx,y-.04,z+w/2);
      addBox(.08,.06,w,materials.trim,fx,y+h*.5-.03,z);
    }
    function addHouse(side,bx,bz,width,depth,height,facade,seedIndex){
      // Low-rise Sarawak roadside house: raised body, pitched roof and shaded veranda.
      const body=addBox(width,height,depth,facade,bx,0,bz);
      body.position.y=height/2+.35;
      addBox(width+.7,.22,depth+.7,materials.roof,bx,height+.55,bz);
      const roofA=addBox(width*.56,.18,depth+.85,seedIndex%2?materials.roofWarm:materials.roof,bx-width*.22,height+.75,bz);
      roofA.rotation.z=-.42;
      const roofB=addBox(width*.56,.18,depth+.85,seedIndex%2?materials.roofWarm:materials.roof,bx+width*.22,height+.75,bz);
      roofB.rotation.z=.42;
      // Veranda and front openings provide a residential rather than shoplot silhouette.
      addBox(width*.72,.16,1.2,materials.trim,bx-side*(width*.22),.55,bz-depth*.52);
      addBox(.12,1.2,depth*.35,materials.glass,bx-side*(width*.22),.75,bz-depth*.51);
      addBox(.12,1.2,depth*.35,materials.glass,bx+side*(width*.12),.75,bz-depth*.51);
      for(const dx of [-width*.32,width*.32]){
        const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,1.5,6),materials.trim);
        post.position.set(bx+dx,.75,bz-depth*.55);root.add(post);
      }
    }
    function addShoplot(side,bx,bz,width,depth,height,facade,seedIndex){
      const frontX=bx-side*(width/2+.08);
      // Main mass uses bevelled geometry to soften the simple block silhouette.
      const shape=new THREE.Shape();
      shape.moveTo(-width/2,0);shape.lineTo(width/2,0);shape.lineTo(width/2,height-.25);
      shape.lineTo(width/2-.25,height);shape.lineTo(-width/2+.25,height);shape.lineTo(-width/2,height-.25);shape.closePath();
      const geo=new THREE.ExtrudeGeometry(shape,{depth:depth,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.08,bevelThickness:.08});
      const body=new THREE.Mesh(geo,facade);body.rotation.y=side===1?Math.PI/2:-Math.PI/2;
      body.position.set(bx-width/2,0,bz-depth/2);body.castShadow=true;body.receiveShadow=true;root.add(body);
      // Ground-floor retail glazing, upper windows and continuous floor bands.
      const floors=Math.max(1,Math.floor(height/3.2));
      for(let floor=0;floor<floors;floor++){
        const y=.65+floor*3.05;
        if(y+1.65>height-.35)continue;
        const panes=Math.max(2,Math.floor(depth/4));
        for(let p=0;p<panes;p++){
          const zz=bz-depth*.34+p*(depth*.68/Math.max(1,panes-1));
          addWindow(side,frontX,y,zz,Math.min(1.65,depth*.19),floor===0?1.75:1.45);
          if(floor>0 && rand()>.48){
            // Shallow projecting balcony with paired balustrade posts.
            addBox(.55,.12,2.0,materials.trim,frontX-side*.32,y-.12,zz);
            addBox(.10,.62,2.0,materials.trim,frontX-side*.58,y+.02,zz);
            for(let rail=0;rail<4;rail++)addBox(.10,.52,.07,materials.trim,frontX-side*.60,y+.02,zz-.82+rail*.55);
          }
        }
        addBox(.16,.12,depth*.94,materials.trim,frontX-side*.08,y-.32,bz);
      }
      // Distinct shop sign, canopy and columns.
      addBox(.22,.48,depth*.78,materials.signA,frontX-side*.13,2.15,bz);
      addBox(.24,.07,depth*.78,materials.signText,frontX-side*.14,2.15,bz-depth*.39);
      const awningMat=seedIndex%2?materials.awningA:materials.awningB;
      const awn=addBox(1.15,.16,depth*.9,awningMat,frontX-side*.48,1.88,bz);
      awn.rotation.z=side*.04;
      for(const zz of [bz-depth*.39,bz+depth*.39]){
        addBox(.20,2.0,.20,materials.trim,frontX-side*.52,.05,zz);
      }
      // Roof parapet, pitched roof planes and a central ridge.
      addBox(width+.35,.48,depth+.35,materials.roof,bx,height,bz);
      const roofMat=seedIndex%3===0?materials.roofWarm:materials.roof;
      const slope1=addBox(width*.58,.18,depth+.2,roofMat,bx-width*.23,height+.35,bz);
      slope1.rotation.z=-.22;
      const slope2=addBox(width*.58,.18,depth+.2,roofMat,bx+width*.23,height+.35,bz);
      slope2.rotation.z=.22;
      addBox(.22,.22,depth+.25,materials.roof,bx,height+width*.12+.35,bz);
      // Side pilasters and corner trim.
      for(const zz of [bz-depth*.46,bz+depth*.46]){
        addBox(.22,height,.22,materials.trim,frontX-side*.02,0,zz);
      }
    }

    const length=Math.abs(cfg.endZ-cfg.startZ);
    addBox(cfg.roadEdgeX*2+cfg.buildingOffsetX*2+120,.35,length,materials.ground,0,cfg.groundY-.35,(cfg.startZ+cfg.endZ)/2);
    for(let z=cfg.startZ;z>cfg.endZ;z-=cfg.interval){
      // Route sequence: depot-edge greenery and houses -> Universiti shops/campus
      // -> mixed green campus edge. The 900 m segment repeats after recycling.
      const progress=cfg.startZ-z;
      const zone=Math.floor(progress/300)%3;
      for(const side of [-1,1]){
        if(zone===0){
          // Rembus/depot departure: open verge, mature trees and scattered houses.
          const houseCount=rand()>.42?1:0;
          for(let h=0;h<houseCount;h++){
            const width=8+rand()*4,depth=9+rand()*7;
            const bx=side*(cfg.buildingOffsetX+18+rand()*28);
            const bz=z-rand()*cfg.interval*.75;
            const facades=[materials.plasterA,materials.plasterB,materials.plasterC];
            addHouse(side,bx,bz,width,depth,3.2+rand()*1.4,facades[Math.floor(rand()*facades.length)],h);
          }
        }else if(zone===1){
          // Universiti approach: shoplots and campus-edge buildings with trees.
          const count=1+Math.floor(rand()*2);
          for(let j=0;j<count;j++){
            const width=9+rand()*5,depth=11+rand()*8;
            const height=cfg.buildingMinHeight+rand()*(cfg.buildingMaxHeight-cfg.buildingMinHeight);
            const bx=side*(cfg.buildingOffsetX+rand()*12+j*19);
            const bz=z-rand()*cfg.interval*.68;
            const facades=[materials.plasterA,materials.plasterB,materials.plasterC,materials.plasterD];
            addShoplot(side,bx,bz,width,depth,height,facades[Math.floor(rand()*facades.length)],j+Math.floor(rand()*10));
          }
          addBox(5,.18,82,materials.pavement,side*(cfg.roadEdgeX+7),-.08,z-40);
        }else{
          // Campus/suburban transition: fewer structures and wider green verges.
          if(rand()>.55){
            const bx=side*(cfg.buildingOffsetX+24+rand()*22);
            addHouse(side,bx,z-rand()*cfg.interval*.6,9+rand()*3,10+rand()*5,3.5+rand(),materials.plasterB,Math.floor(rand()*10));
          }
        }
        const treeCount=zone===0?4:(zone===1?2:5);
        for(let t=0;t<treeCount;t++){
          const tx=side*(cfg.roadEdgeX+5+rand()*13),tz=z-rand()*cfg.interval;
          const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.24,3.2,7),materials.trunk);
          trunk.position.set(tx,1.6,tz);root.add(trunk);
          for(let f=0;f<8;f++){
            const a=f*Math.PI/4;
            const cluster=new THREE.Mesh(new THREE.SphereGeometry(.95+rand()*.35,7,6),f%2?materials.leaf:materials.leafLight);
            cluster.scale.set(1.1,.8,1.2);
            cluster.position.set(tx+Math.cos(a)*.75,3.55+rand()*.55,tz+Math.sin(a)*.75);
            root.add(cluster);
          }
        }
        const lx=side*(cfg.roadEdgeX+11),lz=z-cfg.interval*.45;
        const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.10,4.1,6),materials.lamp);
        pole.position.set(lx,2.05,lz);root.add(pole);
        addBox(2.1,.13,.14,materials.lamp,lx-side*.95,4.0,lz);
      }
    }    sceneElement.object3D.add(root);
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
