import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { ExternalLink, MapPin } from 'lucide-react';
import { AttractionCategory, AttractionItem, Language } from '../types/content';
import { ATTRACTIONS } from '../data/attractions';
import { UI_COPY, t } from '../data/translations';
import { buildDirectionsUrl, filterAttractions } from '../utils/filters';
import { SmartImage } from './SmartImage';

interface InteractiveMapSectionProps {
  lang: Language;
  onInspectAttraction: (item: AttractionItem) => void;
}

const MAP_FILTERS: { key: 'all' | AttractionCategory; label: { en: string; si: string } }[] = [
  { key: 'all', label: { en: 'All', si: 'සියල්ල' } },
  { key: 'waterfall', label: { en: 'Waterfalls', si: 'දිය ඇලි' } },
  { key: 'religious', label: { en: 'Religious', si: 'ආගමික' } },
  { key: 'nature', label: { en: 'Nature', si: 'ස්වභාවික' } },
  { key: 'heritage', label: { en: 'Heritage', si: 'උරුමය' } },
  { key: 'town', label: { en: 'Towns', si: 'නගර' } },
];

export function InteractiveMapSection({
  lang,
  onInspectAttraction,
}: InteractiveMapSectionProps) {
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);

  const [category, setCategory] = useState<'all' | AttractionCategory>('all');
  const [mapStyle, setMapStyle] = useState<'topo' | 'satellite'>('topo');
  const [selectedId, setSelectedId] = useState<string>(ATTRACTIONS[0].id);

  const filtered = useMemo(() => {
    if (category === 'nature') {
      return ATTRACTIONS.filter((p) => p.category === 'nature' || p.category === 'river');
    }
    return filterAttractions(ATTRACTIONS, 'all', '', category);
  }, [category]);

  const activePlace = useMemo(
    () => filtered.find((p) => p.id === selectedId) || filtered[0] || ATTRACTIONS[0],
    [filtered, selectedId]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: [6.65, 80.52],
      zoom: 10,
      scrollWheelZoom: false,
    });

    const base = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution:
          'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, USGS, OpenStreetMap contributors',
        maxZoom: 18,
      }
    ).addTo(map);

    tileRef.current = base;
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      tileRef.current = null;
    };
  }, []);

  // Swap basemap style between Topo and Satellite
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !tileRef.current) return;
    map.removeLayer(tileRef.current);

    const url =
      mapStyle === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';

    const attribution =
      mapStyle === 'satellite'
        ? 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
        : 'Tiles &copy; Esri &mdash; OpenStreetMap contributors &amp; GIS User Community';

    tileRef.current = L.tileLayer(url, { attribution, maxZoom: 18 }).addTo(map);
    tileRef.current.bringToBack();
  }, [mapStyle]);

  // Update markers whenever filter or active selection changes
  useEffect(() => {
    const map = mapRef.current;
    const group = layerRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const bounds: L.LatLngExpression[] = [];

    filtered.forEach((place) => {
      const isSelected = place.id === activePlace?.id;
      const markerIcon = L.divIcon({
        className: 'custom-gem-marker',
        html: `<div style="width:${isSelected ? 18 : 13}px;height:${isSelected ? 18 : 13}px;background:${isSelected ? '#C9A24B' : '#064E3B'};border:2px solid #F8F6F1;transform:rotate(45deg);box-shadow:0 2px ${isSelected ? 14 : 8}px rgba(0,0,0,0.55);"></div>`,
        iconSize: [isSelected ? 18 : 13, isSelected ? 18 : 13],
        iconAnchor: [isSelected ? 9 : 6.5, isSelected ? 9 : 6.5],
      });

      const marker = L.marker(place.coordinates, {
        icon: markerIcon,
        title: place.name[lang],
      });

      marker.on('click', () => {
        setSelectedId(place.id);
      });

      marker.bindTooltip(place.name[lang], {
        direction: 'top',
        offset: [0, -10],
      });

      marker.addTo(group);
      bounds.push(place.coordinates);
    });

    if (bounds.length > 1) {
      map.fitBounds(bounds as L.LatLngBoundsExpression, { padding: [36, 36], maxZoom: 12 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 12);
    }
  }, [filtered, activePlace?.id, lang]);

  return (
    <section
      id="map"
      className="bg-[#08120F] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
              {t(UI_COPY.sections.mapEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
              {t(UI_COPY.sections.mapTitle, lang)}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Filter map markers' : 'සිතියම් ස්ථාන පෙරහන'}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#0E1E19] border border-[#C9A24B]/25"
          >
            {MAP_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={category === f.key}
                onClick={() => setCategory(f.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  category === f.key
                    ? 'bg-[#C9A24B] text-[#051410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                {t(f.label, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Leaflet Map Canvas */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#C9A24B]/35 bg-[#E7E3DA] min-h-[460px] lg:h-[600px] relative">
            <div
              ref={mapElRef}
              data-testid="ratnapura-leaflet-map"
              className="w-full h-full min-h-[460px] lg:h-[600px] z-0"
            />
            <div
              role="group"
              aria-label={lang === 'en' ? 'Map style' : 'සිතියම් ආකාරය'}
              className="absolute top-3 right-3 z-[400] flex items-center p-0.5 rounded-md bg-[#08120F]/90 border border-[#C9A24B]/45 backdrop-blur-sm shadow-lg"
            >
              <button
                type="button"
                aria-pressed={mapStyle === 'topo'}
                onClick={() => setMapStyle('topo')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer transition-colors ${
                  mapStyle === 'topo' ? 'bg-[#C9A24B] text-[#051410]' : 'text-[#F8F6F1]/85 hover:text-[#E4C77B]'
                }`}
              >
                {lang === 'en' ? 'Terrain' : 'භූ විෂමතාව'}
              </button>
              <button
                type="button"
                aria-pressed={mapStyle === 'satellite'}
                onClick={() => setMapStyle('satellite')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer transition-colors ${
                  mapStyle === 'satellite' ? 'bg-[#C9A24B] text-[#051410]' : 'text-[#F8F6F1]/85 hover:text-[#E4C77B]'
                }`}
              >
                {lang === 'en' ? 'Satellite' : 'චන්ද්‍රිකා'}
              </button>
            </div>
          </div>

          {/* Clickable Details & List Panel */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:h-[600px]">
            {activePlace && (
              <article className="rounded-xl overflow-hidden bg-[#0E1E19] border border-[#C9A24B]/35 flex flex-col">
                <div className="h-44 overflow-hidden bg-[#050C0A]">
                  <SmartImage
                    src={activePlace.image}
                    alt={t(activePlace.name, lang)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] text-[#E4C77B] font-medium capitalize">
                    {activePlace.category} · {t(activePlace.distanceFromCity, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F8F6F1]">
                    {t(activePlace.name, lang)}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#F8F6F1]/65">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A24B]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {activePlace.coordinates[0].toFixed(4)}° N, {activePlace.coordinates[1].toFixed(4)}° E
                    </span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F8F6F1]/78 line-clamp-3">
                    {t(activePlace.summary, lang)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectAttraction(activePlace)}
                      className="flex-1 px-3.5 py-2 rounded-md bg-[#C9A24B] hover:bg-[#E4C77B] text-[#051410] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t(UI_COPY.actions.exploreMore, lang)}
                    </button>
                    <a
                      href={buildDirectionsUrl(activePlace.coordinates[0], activePlace.coordinates[1])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-md border border-[#C9A24B]/35 text-[#E4C77B] hover:bg-[#C9A24B]/12 text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{lang === 'en' ? 'Navigate' : 'මාර්ගය'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}

            <div className="rounded-xl bg-[#0E1E19] border border-[#C9A24B]/22 p-3 flex-1 min-h-0 overflow-y-auto space-y-1">
              {filtered.map((place) => {
                const isSelected = place.id === activePlace?.id;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(place.id);
                      mapRef.current?.flyTo(place.coordinates, 12, { duration: 0.6 });
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#C9A24B]/20 text-[#E4C77B] font-semibold'
                        : 'text-[#F8F6F1]/80 hover:bg-[#142620]'
                    }`}
                  >
                    <span className="truncate">{t(place.name, lang)}</span>
                    <span className="text-[10px] text-[#C9A24B]/75 capitalize shrink-0">
                      {place.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
