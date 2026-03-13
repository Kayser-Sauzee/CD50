var size = 0;
var placement = 'point';
function categories_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'ROSE':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(227,96,179,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 4.56}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'VERT':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(51,188,70,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 6.84}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ORANGE':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(232,178,30,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 6.84}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
default:
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(196,60,57,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 2.508}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Couleur");
    var labelFont = "26.0px \'Marianne\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#fafafa";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if (feature.get("ref") !== null) {
        labelText = String(feature.get("ref"));
    }
    
    var style = categories_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
