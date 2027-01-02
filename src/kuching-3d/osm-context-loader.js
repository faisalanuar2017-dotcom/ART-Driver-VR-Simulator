/* Browser-side OpenStreetMap context loader.
 * Fetches a small corridor bounding box from the public Overpass API and converts
 * supported OSM ways/nodes into GeoJSON for the Kuching renderer.
 * This is contextual scenery only; it never creates ART guideway/station geometry.
 */
(function (global) {
  "use strict";

  const ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];

  function queryFor(bbox) {
    const b = [bbox.south, bbox.west, bbox.north, bbox.east].join(",");
    return '[out:json][timeout:45];(way(' + b + ')["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|service)$"];way(' + b + ')["building"];node(' + b + ')["natural"="tree"];);out geom;';
  }

  function toGeoJSON(osm) {
    const features = [];
    (osm.elements || []).forEach(function (el) {
      const tags = el.tags || {};
      if (el.type === "way" && Array.isArray(el.geometry) && el.geometry.length >= 2) {
        const coords = el.geometry.map(p => [p.lon, p.lat]);
        if (tags.highway) {
          features.push({type:"Feature",id:"way/" + el.id,properties:Object.assign({},tags,{layer_type:"road",osm_id:el.id}),geometry:{type:"LineString",coordinates:coords}});
        } else if (tags.building) {
          if (coords.length >= 4) {
            const first=coords[0], last=coords[coords.length-1];
            if (first[0] !== last[0] || first[1] !== last[1]) coords.push(first);
            features.push({type:"Feature",id:"way/" + el.id,properties:Object.assign({},tags,{layer_type:"building",osm_id:el.id}),geometry:{type:"Polygon",coordinates:[coords]}});
          }
        }
      } else if (el.type === "node" && tags.natural === "tree") {
        features.push({type:"Feature",id:"node/" + el.id,properties:Object.assign({},tags,{layer_type:"tree",osm_id:el.id}),geometry:{type:"Point",coordinates:[el.lon,el.lat]}});
      }
    });
    return {type:"FeatureCollection",features:features};
  }

  async function load(bbox, options) {
    if (!bbox || !["south","west","north","east"].every(k => Number.isFinite(bbox[k]))) {
      throw new Error("A numeric bounding box {south,west,north,east} is required.");
    }
    const opts=options || {};
    const query=queryFor(bbox);
    let lastError;
    for (const endpoint of (opts.endpoints || ENDPOINTS)) {
      try {
        const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:"data="+encodeURIComponent(query)});
        if (!response.ok) throw new Error("Overpass HTTP " + response.status);
        const osm=await response.json();
        return {geojson:toGeoJSON(osm),source:endpoint,elementCount:(osm.elements || []).length,attribution:"© OpenStreetMap contributors",licence:"ODbL"};
      } catch (error) { lastError=error; }
    }
    throw new Error("Unable to retrieve OSM context from the available Overpass endpoints. " + (lastError ? lastError.message : ""));
  }

  
  async function loadChunks(bounds, rows, columns, options) {
    const rowCount=Math.max(1,Math.floor(rows||4));
    const columnCount=Math.max(1,Math.floor(columns||4));
    const latStep=(bounds.north-bounds.south)/rowCount;
    const lonStep=(bounds.east-bounds.west)/columnCount;
    const chunks=[];
    for(let row=0;row<rowCount;row++){
      for(let column=0;column<columnCount;column++){
        chunks.push({
          id:"r"+row+"c"+column,
          south:bounds.south+row*latStep,
          north:row===rowCount-1?bounds.north:bounds.south+(row+1)*latStep,
          west:bounds.west+column*lonStep,
          east:column===columnCount-1?bounds.east:bounds.west+(column+1)*lonStep
        });
      }
    }
    const results=[];
    const batchSize=Math.max(1,Math.min(2,Number(options&&options.batchSize)||2));
    for(let i=0;i<chunks.length;i+=batchSize){
      const batch=chunks.slice(i,i+batchSize);
      const loaded=await Promise.all(batch.map(async chunk=>{
        const result=await load(chunk,options);
        return {id:chunk.id,bounds:chunk,geojson:result.geojson,elementCount:result.elementCount,source:result.source};
      }));
      results.push.apply(results,loaded);
    }
    return {chunks:results,totalFeatures:results.reduce((sum,item)=>sum+item.geojson.features.length,0),attribution:"© OpenStreetMap contributors",licence:"ODbL"};
  }

  global.KuchingOSMContextLoader={load:load,loadChunks:loadChunks,queryFor:queryFor,toGeoJSON:toGeoJSON};
})(window);
