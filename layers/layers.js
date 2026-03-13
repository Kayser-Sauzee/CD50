var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DEPARTEMENTS_MANCHEdepartements_1 = new ol.format.GeoJSON();
var features_DEPARTEMENTS_MANCHEdepartements_1 = format_DEPARTEMENTS_MANCHEdepartements_1.readFeatures(json_DEPARTEMENTS_MANCHEdepartements_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DEPARTEMENTS_MANCHEdepartements_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DEPARTEMENTS_MANCHEdepartements_1.addFeatures(features_DEPARTEMENTS_MANCHEdepartements_1);
var lyr_DEPARTEMENTS_MANCHEdepartements_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DEPARTEMENTS_MANCHEdepartements_1, 
                style: style_DEPARTEMENTS_MANCHEdepartements_1,
                popuplayertitle: 'DEPARTEMENTS_MANCHE — departements',
                interactive: true,
                title: '<img src="styles/legend/DEPARTEMENTS_MANCHEdepartements_1.png" /> DEPARTEMENTS_MANCHE — departements'
            });
var format_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2 = new ol.format.GeoJSON();
var features_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2 = format_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.readFeatures(json_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.addFeatures(features_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2);
var lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2, 
                style: style_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2,
                popuplayertitle: 'LINEAIRE_MANCHE — lineaire_manche__gis_osm_roads_free_1',
                interactive: true,
    title: 'LINEAIRE_MANCHE — lineaire_manche__gis_osm_roads_free_1<br />\
    <img src="styles/legend/LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2_0.png" /> ROSE (en +)<br />\
    <img src="styles/legend/LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2_1.png" /> VERT<br />\
    <img src="styles/legend/LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2_2.png" /> ORANGE<br />\
    <img src="styles/legend/LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2_3.png" /> <br />' });
var format_PR_MANCHEpr_manche__pr_3 = new ol.format.GeoJSON();
var features_PR_MANCHEpr_manche__pr_3 = format_PR_MANCHEpr_manche__pr_3.readFeatures(json_PR_MANCHEpr_manche__pr_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PR_MANCHEpr_manche__pr_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_MANCHEpr_manche__pr_3.addFeatures(features_PR_MANCHEpr_manche__pr_3);
var lyr_PR_MANCHEpr_manche__pr_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_MANCHEpr_manche__pr_3, 
                style: style_PR_MANCHEpr_manche__pr_3,
                popuplayertitle: 'PR_MANCHE — pr_manche__pr',
                interactive: true,
                title: '<img src="styles/legend/PR_MANCHEpr_manche__pr_3.png" /> PR_MANCHE — pr_manche__pr'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_DEPARTEMENTS_MANCHEdepartements_1.setVisible(true);lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.setVisible(true);lyr_PR_MANCHEpr_manche__pr_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_DEPARTEMENTS_MANCHEdepartements_1,lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2,lyr_PR_MANCHEpr_manche__pr_3];
lyr_DEPARTEMENTS_MANCHEdepartements_1.set('fieldAliases', {'fid': 'fid', 'DDEP_C_COD': 'DDEP_C_COD', 'DDEP_L_LIB': 'DDEP_L_LIB', 'DREG_L_LIB': 'DREG_L_LIB', });
lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', 'Couleur': 'Couleur', });
lyr_PR_MANCHEpr_manche__pr_3.set('fieldAliases', {'fid': 'fid', 'ID_IGN': 'ID_IGN', 'INSEE_DEP': 'INSEE_DEP', 'ROUTE': 'ROUTE', 'PR': 'PR', 'COTE': 'COTE', 'POSIT': 'POSIT', 'GESTION': 'GESTION', 'DATE': 'DATE', });
lyr_DEPARTEMENTS_MANCHEdepartements_1.set('fieldImages', {'fid': 'TextEdit', 'DDEP_C_COD': 'TextEdit', 'DDEP_L_LIB': 'TextEdit', 'DREG_L_LIB': 'TextEdit', });
lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'Couleur': 'TextEdit', });
lyr_PR_MANCHEpr_manche__pr_3.set('fieldImages', {'fid': 'TextEdit', 'ID_IGN': 'TextEdit', 'INSEE_DEP': 'TextEdit', 'ROUTE': 'TextEdit', 'PR': 'TextEdit', 'COTE': 'TextEdit', 'POSIT': 'TextEdit', 'GESTION': 'TextEdit', 'DATE': 'TextEdit', });
lyr_DEPARTEMENTS_MANCHEdepartements_1.set('fieldLabels', {'fid': 'no label', 'DDEP_C_COD': 'no label', 'DDEP_L_LIB': 'no label', 'DREG_L_LIB': 'no label', });
lyr_LINEAIRE_MANCHElineaire_manche__gis_osm_roads_free_1_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'Couleur': 'no label', });
lyr_PR_MANCHEpr_manche__pr_3.set('fieldLabels', {'fid': 'no label', 'ID_IGN': 'no label', 'INSEE_DEP': 'no label', 'ROUTE': 'inline label - visible with data', 'PR': 'no label', 'COTE': 'no label', 'POSIT': 'no label', 'GESTION': 'no label', 'DATE': 'no label', });
lyr_PR_MANCHEpr_manche__pr_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});