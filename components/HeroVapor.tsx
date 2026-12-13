import VaporType from "./VaporType";

export default function HeroVapor({ edition = false }: { edition?: boolean }) {
  return edition ? (
    <VaporType
      words={["5.0"]}
      color="#fbbf24"
      vaporColor="#ff6200"
      density={1.0}
      spread={1.2}
      rise={1.0}
      turbulence={0.8}
      diffusion={0.35}
      condense={1.5}
      hold={3.0}
      dissolve={1.8}
      loop={false}
      interactive={true}
      breath={1.0}
    />
  ) : (
    <VaporType
      words={["HACKJNU"]}
      color="#fff4e8"
      vaporColor="#f59e0b"
      density={1.2}
      spread={1.5}
      rise={1.2}
      turbulence={0.9}
      diffusion={0.4}
      grain={1.2}
      stagger={0.7}
      condense={1.2}
      hold={2.8}
      dissolve={2.0}
      loop={false}
      interactive={true}
      breath={1.2}
      breathRadius={0.9}
      className="font-dune"
      dpr={1.5}
    />
  );
}
