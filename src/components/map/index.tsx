"use client";

import { useEffect, useRef } from "react";
import type { MapLayerMouseEvent, LngLatBoundsLike } from "maplibre-gl";
import { Map, MapControls, useMap } from "../ui/map";

export { Map, MapControls };

// ─── Types ────────────────────────────────────────────────────────────────────

export type ProvinceProperties = {
  /** Kode BPS numerik (misal: "11" untuk Aceh) */
  code: string;
  /** Nama resmi provinsi dalam bahasa Indonesia */
  name: string;
};

export type ProvinceFeature = {
  id: number | string;
  properties: ProvinceProperties;
};

export type IndonesiaProvincesProps = {
  /** Fill color for provinces (default: #3b82f6) */
  fillColor?: string;
  /** Fill opacity when not hovered (default: 0.15) */
  fillOpacity?: number;
  /** Fill opacity when hovered (default: 0.45) */
  fillHoverOpacity?: number;
  /** Fill opacity when selected/clicked (default: 0.55) */
  fillSelectedOpacity?: number;
  /** Outline color (default: #1d4ed8) */
  outlineColor?: string;
  /** Outline width in pixels (default: 1) */
  outlineWidth?: number;
  /** Callback fired when a province is hovered. Receives the feature or null when mouse leaves. */
  onProvinceHover?: (feature: ProvinceFeature | null) => void;
  /** Callback fired when a province is clicked. */
  onProvinceClick?: (feature: ProvinceFeature) => void;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Compute the bounding box of a GeoJSON geometry (MultiPolygon or Polygon).
 * Returns [minLng, minLat, maxLng, maxLat].
 */
function getBounds(
  geometry: GeoJSON.Geometry
): [number, number, number, number] {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  function processRing(ring: GeoJSON.Position[]) {
    for (const [lng, lat] of ring) {
      if (lng < minLng) minLng = lng;
      if (lat < minLat) minLat = lat;
      if (lng > maxLng) maxLng = lng;
      if (lat > maxLat) maxLat = lat;
    }
  }

  if (geometry.type === "Polygon") {
    for (const ring of geometry.coordinates) processRing(ring);
  } else if (geometry.type === "MultiPolygon") {
    for (const polygon of geometry.coordinates)
      for (const ring of polygon) processRing(ring);
  }

  return [minLng, minLat, maxLng, maxLat];
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SOURCE_ID = "indonesia-provinces";
const FILL_LAYER_ID = "indonesia-provinces-fill";
const OUTLINE_LAYER_ID = "indonesia-provinces-outline";

// ─── Component ────────────────────────────────────────────────────────────────

export function IndonesiaProvinces({
  fillColor = "#3b82f6",
  fillOpacity = 0.15,
  fillHoverOpacity = 0.45,
  fillSelectedOpacity = 0.6,
  outlineColor = "#1d4ed8",
  outlineWidth = 1,
  onProvinceHover,
  onProvinceClick,
}: IndonesiaProvincesProps) {
  const { map, isLoaded } = useMap();
  const hoveredIdRef = useRef<number | string | null>(null);
  const selectedIdRef = useRef<number | string | null>(null);
  const onProvinceHoverRef = useRef(onProvinceHover);
  const onProvinceClickRef = useRef(onProvinceClick);

  // Keep callback refs up-to-date without re-running the heavy effect
  useEffect(() => {
    onProvinceHoverRef.current = onProvinceHover;
  }, [onProvinceHover]);

  useEffect(() => {
    onProvinceClickRef.current = onProvinceClick;
  }, [onProvinceClick]);

  useEffect(() => {
    if (!map || !isLoaded) return;

    // ── Add source ────────────────────────────────────────────────────────────
    map.addSource(SOURCE_ID, {
      type: "geojson",
      data: "/indonesia-provinces.geojson",
      // promoteId uses this property as the feature id for setFeatureState
      promoteId: "code",
    });

    // ── Fill layer ────────────────────────────────────────────────────────────
    map.addLayer({
      id: FILL_LAYER_ID,
      type: "fill",
      source: SOURCE_ID,
      paint: {
        "fill-color": fillColor,
        "fill-opacity": [
          "case",
          ["boolean", ["feature-state", "selected"], false],
          fillSelectedOpacity,
          ["boolean", ["feature-state", "hover"], false],
          fillHoverOpacity,
          fillOpacity,
        ],
      },
    });

    // ── Outline layer ─────────────────────────────────────────────────────────
    map.addLayer({
      id: OUTLINE_LAYER_ID,
      type: "line",
      source: SOURCE_ID,
      paint: {
        "line-color": outlineColor,
        "line-width": [
          "case",
          ["boolean", ["feature-state", "selected"], false],
          2,
          outlineWidth,
        ],
      },
    });

    // ── Hover interaction ─────────────────────────────────────────────────────
    const handleMouseMove = (e: MapLayerMouseEvent) => {
      if (!e.features || e.features.length === 0) return;

      const feature = e.features[0];
      const featureId = feature.id as number | string;

      if (hoveredIdRef.current !== null && hoveredIdRef.current !== featureId) {
        map.setFeatureState(
          { source: SOURCE_ID, id: hoveredIdRef.current },
          { hover: false }
        );
      }

      if (hoveredIdRef.current !== featureId) {
        hoveredIdRef.current = featureId;
        map.setFeatureState(
          { source: SOURCE_ID, id: featureId },
          { hover: true }
        );
        map.getCanvas().style.cursor = "pointer";

        onProvinceHoverRef.current?.({
          id: featureId,
          properties: feature.properties as ProvinceProperties,
        });
      }
    };

    const handleMouseLeave = () => {
      if (hoveredIdRef.current !== null) {
        map.setFeatureState(
          { source: SOURCE_ID, id: hoveredIdRef.current },
          { hover: false }
        );
        hoveredIdRef.current = null;
      }
      map.getCanvas().style.cursor = "";
      onProvinceHoverRef.current?.(null);
    };

    // ── Click interaction ─────────────────────────────────────────────────────
    const handleClick = (e: MapLayerMouseEvent) => {
      if (!e.features || e.features.length === 0) return;

      const feature = e.features[0];
      const featureId = feature.id as number | string;

      // Clear previous selected state
      if (selectedIdRef.current !== null) {
        map.setFeatureState(
          { source: SOURCE_ID, id: selectedIdRef.current },
          { selected: false }
        );
      }

      selectedIdRef.current = featureId;
      map.setFeatureState(
        { source: SOURCE_ID, id: featureId },
        { selected: true }
      );

      // Zoom to province bounds
      if (feature.geometry) {
        const [minLng, minLat, maxLng, maxLat] = getBounds(
          feature.geometry as GeoJSON.Geometry
        );
        map.fitBounds(
          [[minLng, minLat], [maxLng, maxLat]] as LngLatBoundsLike,
          { padding: 60, duration: 800 }
        );
      }

      onProvinceClickRef.current?.({
        id: featureId,
        properties: feature.properties as ProvinceProperties,
      });
    };

    map.on("mousemove", FILL_LAYER_ID, handleMouseMove);
    map.on("mouseleave", FILL_LAYER_ID, handleMouseLeave);
    map.on("click", FILL_LAYER_ID, handleClick);

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      map.off("mousemove", FILL_LAYER_ID, handleMouseMove);
      map.off("mouseleave", FILL_LAYER_ID, handleMouseLeave);
      map.off("click", FILL_LAYER_ID, handleClick);

      try { map.removeLayer(FILL_LAYER_ID); } catch (_) { /* already removed */ }
      try { map.removeLayer(OUTLINE_LAYER_ID); } catch (_) { /* already removed */ }
      try { map.removeSource(SOURCE_ID); } catch (_) { /* already removed */ }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, isLoaded]);

  // ── Sync paint props on change ────────────────────────────────────────────
  useEffect(() => {
    if (!map || !isLoaded || !map.getLayer(FILL_LAYER_ID)) return;
    map.setPaintProperty(FILL_LAYER_ID, "fill-color", fillColor);
    map.setPaintProperty(FILL_LAYER_ID, "fill-opacity", [
      "case",
      ["boolean", ["feature-state", "selected"], false],
      fillSelectedOpacity,
      ["boolean", ["feature-state", "hover"], false],
      fillHoverOpacity,
      fillOpacity,
    ]);
  }, [map, isLoaded, fillColor, fillOpacity, fillHoverOpacity, fillSelectedOpacity]);

  useEffect(() => {
    if (!map || !isLoaded || !map.getLayer(OUTLINE_LAYER_ID)) return;
    map.setPaintProperty(OUTLINE_LAYER_ID, "line-color", outlineColor);
    map.setPaintProperty(OUTLINE_LAYER_ID, "line-width", [
      "case",
      ["boolean", ["feature-state", "selected"], false],
      2,
      outlineWidth,
    ]);
  }, [map, isLoaded, outlineColor, outlineWidth]);

  return null;
}
