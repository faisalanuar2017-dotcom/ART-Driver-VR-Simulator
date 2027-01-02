/* Kuching semi-realistic 3D environment foundation
 * Uses the THREE instance supplied by the repository's existing A-Frame 1.7.0 runtime.
 * Does not replace or modify the ART operational simulation.
 */
(function (global) {
  "use strict";

  const DEFAULTS = {
    worldUnitsPerMetre: 0.9,
    roadWidthMetres: 7.0,
    defaultBuildingHeightMetres: 9.0,
    defaultBuildingLevels: 3,
    floorHeightMetres: 3.2,
    groundY: 0.02,
    roadY: 0.045,
    buildingColour: 0xc8c5bb,
    roofColour: 0x777d80,
    roadColour: 0x343b40,
    treeTrunkColour: 0x765238,
    treeLeafColour: 0x4e8052
  };

  function requireThree() {
    const THREE = global.AFRAME && global.AFRAME.THREE;
    if (!THREE) throw new Error("A-Frame 1.7.0 / THREE is not available. Load this module after A-Frame.");
    return THREE;
  }

  function validateAlignment(alignment) {
    if (!alignment || !Array.isArray(alignment.originLonLat) || alignment.originLonLat.length !== 2) {
      throw new Error("A verified alignment.originLonLat [longitude, latitude] is required.");
    }
    if (!Number.isFinite(alignment.originLonLat[0]) || !Number.isFinite(alignment.originLonLat[1])) {
      throw new Error("Alignment origin must contain numeric longitude and latitude.");
    }
    if (!Number.isFinite(alignment.headingDegrees)) {
      throw new Error("A calibrated headingDegrees value is required.");
    }
  }

  function createProjector(alignment, worldUnitsPerMetre) {
    validateAlignment(alignment);
    const lon0 = alignment.originLonLat[0];
    const lat0 = alignment.originLonLat[1];
    const latRadians = lat0 * Math.PI / 180;
    const eastScale = 111320 * Math.cos(latRadians);
    const northScale = 110574;
    const heading = alignment.headingDegrees * Math.PI / 180;
    const offset = alignment.worldOffset || { x: 0, z: 0 };

    return function project(lonLat) {
      const east = (lonLat[0] - lon0) * eastScale;
      const north = (lonLat[1] - lat0) * northScale;
      const along = east * Math.sin(heading) + north * Math.cos(heading);
      const across = east * Math.cos(heading) - north * Math.sin(heading);
      return {
        x: (offset.x || 0) + across * worldUnitsPerMetre,
        z: (offset.z || 0) - along * worldUnitsPerMetre
      };
    };
  }

  function ringToShape(ring, project, THREE) {
    if (!ring || ring.length < 4) return null;
    const first = project(ring[0]);
    const shape = new THREE.Shape();
    shape.moveTo(first.x, -first.z);
    for (let i = 1; i < ring.length; i++) {
      const p = project(ring[i]);
      shape.lineTo(p.x, -p.z);
    }
    shape.closePath();
    return shape;
  }

  function makeRoadMesh(line, project, width, THREE, material) {
    if (!line || line.length < 2) return null;
    const half = width / 2;
    const vertices = [];
    const indices = [];

    for (let i = 0; i < line.length; i++) {
      const p = project(line[i]);
      const prev = project(line[Math.max(0, i - 1)]);
      const next = project(line[Math.min(line.length - 1, i + 1)]);
      let dx = next.x - prev.x;
      let dz = next.z - prev.z;
      const length = Math.hypot(dx, dz) || 1;
      dx /= length;
      dz /= length;
      const nx = -dz * half;
      const nz = dx * half;
      vertices.push(p.x + nx, 0, p.z + nz, p.x - nx, 0, p.z - nz);
      if (i < line.length - 1) {
        const n = i * 2;
        indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 0.045;
    mesh.receiveShadow = true;
    mesh.userData.kuchingEnvironment = "road";
    return mesh;
  }

  function addBuilding(feature, polygon, project, THREE, group, options) {
    const shape = ringToShape(polygon[0], project, THREE);
    if (!shape) return;
    for (let i = 1; i < polygon.length; i++) {
      const hole = ringToShape(polygon[i], project, THREE);
      if (hole) shape.holes.push(hole);
    }

    const properties = feature.properties || {};
    const levels = Number(properties["building:levels"] || properties.levels || options.defaultBuildingLevels);
    const parsedHeight = parseFloat(String(properties.height || "").replace(/[^0-9.]/g, ""));
    const heightMetres = Number.isFinite(parsedHeight) && parsedHeight > 0
      ? parsedHeight
      : Math.max(3.2, levels * options.floorHeightMetres);
    const height = heightMetres * options.worldUnitsPerMetre;
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: false,
      curveSegments: 2
    });
    geometry.rotateX(-Math.PI / 2);

    const material = new THREE.MeshStandardMaterial({
      color: properties.colour ? new THREE.Color(properties.colour) : new THREE.Color(options.buildingColour),
      roughness: 0.88,
      metalness: 0.02
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.kuchingEnvironment = "building";
    mesh.userData.name = properties.name || properties["name:en"] || "Unlabelled building";
    group.add(mesh);
  }

  function addTree(coordinate, project, THREE, group, options, seed) {
    const p = project(coordinate);
    const scale = options.worldUnitsPerMetre;
    const height = (5.0 + (seed % 4) * 0.7) * scale;
    const radius = (1.5 + (seed % 3) * 0.25) * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16 * scale, 0.23 * scale, height * 0.48, 7),
      new THREE.MeshStandardMaterial({ color: options.treeTrunkColour, roughness: 1 })
    );
    trunk.position.set(p.x, height * 0.24, p.z);
    trunk.castShadow = true;
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 9, 7),
      new THREE.MeshStandardMaterial({ color: options.treeLeafColour, roughness: 1 })
    );
    crown.scale.set(1, 1.25, 1);
    crown.position.set(p.x, height * 0.70, p.z);
    crown.castShadow = true;
    group.add(crown);
  }

  function eachPolygon(geometry, callback) {
    if (geometry.type === "Polygon") callback(geometry.coordinates);
    if (geometry.type === "MultiPolygon") geometry.coordinates.forEach(callback);
  }

  function build(sceneElement, geojson, settings) {
    const THREE = requireThree();
    if (!sceneElement || !sceneElement.object3D) throw new Error("Pass the existing A-Frame <a-scene> element.");
    if (!geojson || geojson.type !== "FeatureCollection" || !Array.isArray(geojson.features)) {
      throw new Error("Expected a GeoJSON FeatureCollection for the Kuching map layers.");
    }

    const options = Object.assign({}, DEFAULTS, settings || {});
    const alignment = options.alignment;
    const project = createProjector(alignment, options.worldUnitsPerMetre);
    const root = new THREE.Group();
    root.name = "KUCHING_SEMI_3D_ENVIRONMENT";
    root.userData.source = "OpenStreetMap-derived GeoJSON / project GIS";
    const roadMaterial = new THREE.MeshStandardMaterial({ color: options.roadColour, roughness: 0.96 });
    let roads = 0, buildings = 0, trees = 0;

    geojson.features.forEach(function (feature, index) {
      if (!feature || !feature.geometry) return;
      const geometry = feature.geometry;
      const properties = feature.properties || {};
      const isRoad = Boolean(properties.highway || properties.road_class || properties.layer_type === "road");
      const isBuilding = Boolean(properties.building || properties.layer_type === "building");
      const isTree = properties.natural === "tree" || properties.layer_type === "tree";

      if (isRoad && geometry.type === "LineString") {
        const widthMetres = Number(properties.width) || options.roadWidthMetres;
        const mesh = makeRoadMesh(geometry.coordinates, project, widthMetres * options.worldUnitsPerMetre, THREE, roadMaterial);
        if (mesh) { root.add(mesh); roads++; }
      } else if (isRoad && geometry.type === "MultiLineString") {
        geometry.coordinates.forEach(function (line) {
          const mesh = makeRoadMesh(line, project, (Number(properties.width) || options.roadWidthMetres) * options.worldUnitsPerMetre, THREE, roadMaterial);
          if (mesh) { root.add(mesh); roads++; }
        });
      }

      if (isBuilding) {
        eachPolygon(geometry, function (polygon) {
          addBuilding(feature, polygon, project, THREE, root, options);
          buildings++;
        });
      }

      if (isTree && geometry.type === "Point") {
        addTree(geometry.coordinates, project, THREE, root, options, index);
        trees++;
      }
    });

    sceneElement.object3D.add(root);
    return {
      group: root,
      counts: { roads: roads, buildings: buildings, trees: trees },
      dispose: function () {
        root.traverse(function (object) {
          if (object.geometry && object.geometry.dispose) object.geometry.dispose();
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach(function (material) { if (material.dispose) material.dispose(); });
          }
        });
        sceneElement.object3D.remove(root);
      }
    };
  }

  global.Kuching3DEnvironment = {
    version: "0.1.0",
    engine: "A-Frame 1.7.0 / Three.js",
    build: build,
    createProjector: createProjector
  };
})(window);
