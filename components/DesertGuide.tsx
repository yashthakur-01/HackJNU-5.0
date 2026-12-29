import "./DesertGuide.css";

// The timeline guide moves in DOM coordinates along the SVG trail.
// Elsewhere the traveler is rendered directly against the terrain.
export default function DesertGuide({ checkpoint }: { checkpoint: number }) {
  return (
    <div className="desert-guide" data-scene="map" data-stop={checkpoint} aria-hidden="true">
      <div className="guide-pose">
        <div className="guide-rest" />
        <div className="guide-steps" />
      </div>
    </div>
  );
}
