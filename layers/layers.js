var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_departamentos_geo_1 = new ol.format.GeoJSON();
var features_departamentos_geo_1 = format_departamentos_geo_1.readFeatures(json_departamentos_geo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_departamentos_geo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_departamentos_geo_1.addFeatures(features_departamentos_geo_1);
var lyr_departamentos_geo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_departamentos_geo_1, 
                style: style_departamentos_geo_1,
                popuplayertitle: 'departamentos_geo',
                interactive: true,
                title: '<img src="styles/legend/departamentos_geo_1.png" /> departamentos_geo'
            });
var format_estacion_meteorologica_2 = new ol.format.GeoJSON();
var features_estacion_meteorologica_2 = format_estacion_meteorologica_2.readFeatures(json_estacion_meteorologica_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_estacion_meteorologica_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_estacion_meteorologica_2.addFeatures(features_estacion_meteorologica_2);
cluster_estacion_meteorologica_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_estacion_meteorologica_2
});
var lyr_estacion_meteorologica_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_estacion_meteorologica_2, 
                style: style_estacion_meteorologica_2,
                popuplayertitle: 'estacion_meteorologica',
                interactive: true,
                title: '<img src="styles/legend/estacion_meteorologica_2.png" /> estacion_meteorologica'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_departamentos_geo_1.setVisible(true);lyr_estacion_meteorologica_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_departamentos_geo_1,lyr_estacion_meteorologica_2];
lyr_departamentos_geo_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'c_ut': 'c_ut', 'DEPARTAMEN': 'DEPARTAMEN', });
lyr_estacion_meteorologica_2.set('fieldAliases', {'fid': 'fid', 'estacion': 'estacion', 'latitud': 'latitud', 'longitud': 'longitud', 'altura': 'altura', 'activo': 'activo', 'orden': 'orden', 'fecha_inic': 'fecha_inic', 'cod_omm': 'cod_omm', 'cod_oaci': 'cod_oaci', 'cod_otro': 'cod_otro', 'propietari': 'propietari', 'telefono': 'telefono', 'direccion': 'direccion', 'correo': 'correo', 'web': 'web', 'observacio': 'observacio', 'clasificac': 'clasificac', 'operador': 'operador', 'financiado': 'financiado', 'nom_dep': 'nom_dep', 'nom_mun': 'nom_mun', 'nom_prov': 'nom_prov', 'categoria': 'categoria', 'tipo_estac': 'tipo_estac', 'nombre_obs': 'nombre_obs', 'ci_obs': 'ci_obs', 'estado': 'estado', 'pronostico': 'pronostico', });
lyr_departamentos_geo_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'c_ut': 'TextEdit', 'DEPARTAMEN': 'TextEdit', });
lyr_estacion_meteorologica_2.set('fieldImages', {'fid': '', 'estacion': '', 'latitud': '', 'longitud': '', 'altura': '', 'activo': '', 'orden': '', 'fecha_inic': '', 'cod_omm': '', 'cod_oaci': '', 'cod_otro': '', 'propietari': '', 'telefono': '', 'direccion': '', 'correo': '', 'web': '', 'observacio': '', 'clasificac': '', 'operador': '', 'financiado': '', 'nom_dep': '', 'nom_mun': '', 'nom_prov': '', 'categoria': '', 'tipo_estac': '', 'nombre_obs': '', 'ci_obs': '', 'estado': '', 'pronostico': '', });
lyr_departamentos_geo_1.set('fieldLabels', {'fid': 'header label - visible with data', 'id': 'hidden field', 'c_ut': 'hidden field', 'DEPARTAMEN': 'inline label - always visible', });
lyr_estacion_meteorologica_2.set('fieldLabels', {'fid': 'hidden field', 'estacion': 'inline label - always visible', 'latitud': 'inline label - always visible', 'longitud': 'inline label - always visible', 'altura': 'inline label - always visible', 'activo': 'hidden field', 'orden': 'hidden field', 'fecha_inic': 'hidden field', 'cod_omm': 'hidden field', 'cod_oaci': 'hidden field', 'cod_otro': 'hidden field', 'propietari': 'hidden field', 'telefono': 'hidden field', 'direccion': 'hidden field', 'correo': 'hidden field', 'web': 'inline label - always visible', 'observacio': 'hidden field', 'clasificac': 'hidden field', 'operador': 'hidden field', 'financiado': 'hidden field', 'nom_dep': 'inline label - always visible', 'nom_mun': 'inline label - always visible', 'nom_prov': 'inline label - always visible', 'categoria': 'hidden field', 'tipo_estac': 'inline label - always visible', 'nombre_obs': 'hidden field', 'ci_obs': 'hidden field', 'estado': 'inline label - always visible', 'pronostico': 'inline label - always visible', });
lyr_estacion_meteorologica_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});