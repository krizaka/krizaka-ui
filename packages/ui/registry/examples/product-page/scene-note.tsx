import { SceneList } from "@krizaka/ui/product-page";

// A scene's note: where it runs and at what stage, one glyph at most.
const poster = "https://krizaka-assets.b-cdn.net/site/brand-films/film/le-monde-de-krizaka-16x9.f3ec7dbb08.jpg";
const sources = { mp4: "https://krizaka-assets.b-cdn.net/org/v1/films/film/le-monde-de-krizaka-16x9.b1c7c4ee51.mp4" };

export default function SceneNoteExample() {
  return (
    <SceneList
      scenes={[
        { id: "mac", title: "Also on the Mac.", line: "The same files, offline.", note: { text: "On the Mac, in beta", icon: "tip" }, device: "desktop", poster, sources, width: 16, height: 9 },
      ]}
    />
  );
}
