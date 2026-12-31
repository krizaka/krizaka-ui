import { Card, Txt } from "@krizaka/ui/native";
import { VideoPlayer } from "@krizaka/ui/native/video-player";
import { ScrollView } from "react-native";

const FILM = "https://krizaka-assets.b-cdn.net/site/brand-films/film/le-monde-de-krizaka-16x9";
const CLIPS = [
  { id: "1", title: "The world of Krizaka", caption: "One minute, with sound." },
  { id: "2", title: "The same film, again", caption: "It waits for a press." },
];

// A feed of films: one card per clip, its picture first, the platform's controls to play it (your clips have their own source).
export default function NativeScreenFeed() {
  return (
    <ScrollView style={{ width: 360, height: 640 }} contentContainerStyle={{ gap: 16, padding: 16 }}>
      {CLIPS.map((clip) => (
        <Card.Root key={clip.id}>
          <VideoPlayer title={clip.title} source={{ uri: `${FILM}.b1c7c4ee51.mp4` }} poster={{ uri: `${FILM}.f3ec7dbb08.jpg` }} />
          <Card.Body>
            <Card.Title>{clip.title}</Card.Title>
            <Txt>{clip.caption}</Txt>
          </Card.Body>
        </Card.Root>
      ))}
    </ScrollView>
  );
}
