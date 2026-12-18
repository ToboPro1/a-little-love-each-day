import { useEffect, useRef, useState } from "react";
import type { Reis } from "@/content/reizen";

/* eslint-disable @typescript-eslint/no-explicit-any */
type GoogleNs = any;
let loader: Promise<GoogleNs> | null = null;

function laadGoogleMaps(): Promise<GoogleNs> {
  const w = window as unknown as Record<string, any>;
  if (w["google"]?.maps?.Map) return Promise.resolve(w["google"]);
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    w["__initReisKaart"] = () => resolve(w["google"]);
    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] ?? "";
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] ?? "";
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__initReisKaart&channel=${channel}&language=nl&region=BE`;
    s.async = true;
    s.onerror = () => { loader = null; reject(new Error("Kaart kon niet laden")); };
    document.head.appendChild(s);
  });
  return loader;
}

// Zachte, romantische kaartstijl (Google Maps vraagt hier vaste kleurcodes).
const STIJL = [
  { elementType: "geometry", stylers: [{ color: "#fbeee8" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8a4a55" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#fff8f5" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#f6cfd3" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#d98a96" }] },
  { featureType: "landscape.natural", elementType: "geometry", stylers: [{ color: "#fdf3ee" }] },
];

const HART = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"><path fill="#d6456a" stroke="#fff" stroke-width="1.5" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`,
);

type Props = { reizen: Reis[]; centrum: { lat: number; lng: number }; zoom: number; label: string };

export function ReisKaart({ reizen, centrum, zoom, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [fout, setFout] = useState(false);

  useEffect(() => {
    let actief = true;
    const markers: any[] = [];
    laadGoogleMaps()
      .then((google) => {
        if (!actief || !ref.current) return;
        const map = new google.maps.Map(ref.current, {
          center: centrum, zoom, styles: STIJL, clickableIcons: false,
          disableDefaultUI: true, zoomControl: true, gestureHandling: "cooperative",
        });
        const info = new google.maps.InfoWindow();
        for (const r of reizen) {
          const m = new google.maps.Marker({
            position: { lat: r.lat, lng: r.lng }, map, title: r.naam,
            icon: { url: HART, scaledSize: new google.maps.Size(36, 36), anchor: new google.maps.Point(18, 32) },
          });
          m.addListener("click", () => {
            const div = document.createElement("div");
            div.style.cssText = "font-family:Nunito,sans-serif;max-width:200px;color:#5a2a33";
            const t = document.createElement("strong"); t.textContent = r.naam;
            const d = document.createElement("div"); d.textContent = r.wanneer; d.style.opacity = "0.7";
            div.append(t, d);
            if (r.notitie) { const n = document.createElement("p"); n.textContent = r.notitie; n.style.margin = "6px 0 0"; div.append(n); }
            info.setContent(div);
            info.open({ map, anchor: m });
          });
          markers.push(m);
        }
      })
      .catch(() => actief && setFout(true));
    return () => { actief = false; markers.forEach((m) => m.setMap(null)); };
  }, [reizen, centrum, zoom]);

  return (
    <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-secondary shadow-card">
      <div ref={ref} role="region" aria-label={label} className="h-full w-full" />
      {fout && (
        <p className="absolute inset-0 grid place-items-center p-6 text-center text-muted-foreground">De kaart kon even niet laden.</p>
      )}
    </div>
  );
}
