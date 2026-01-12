import { Image } from "expo-image";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// Sample images for demo
const IMAGES = [
  "https://picsum.photos/seed/1/800/600",
  "https://picsum.photos/seed/2/800/600",
  "https://picsum.photos/seed/3/800/600",
  "https://picsum.photos/seed/4/800/600",
  "https://picsum.photos/seed/5/800/600",
  "https://picsum.photos/seed/6/800/600",
  "https://picsum.photos/seed/7/800/600",
  "https://picsum.photos/seed/8/800/600",
];

export default function Index() {
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollViewContent}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.header}>Zoom Transition Demo</Text>
      <Text style={styles.subtitle}>
        Tap an image to enter detail page, then try scrolling in the ScrollView
      </Text>
      <View style={styles.grid}>
        {IMAGES.map((_, index) => (
          <Thumbnail key={index} index={index} />
        ))}
      </View>
    </ScrollView>
  );
}

function Thumbnail({ index }: { index: number }) {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null
  );
  return (
    <Link
      href={
        `/detail/${index}?width=${size?.width ?? ""}&height=${
          size?.height ?? ""
        }` as any
      }
      asChild
    >
      <Pressable style={styles.thumbnail}>
        <Link.AppleZoom>
          <Image
            source={IMAGES[index % IMAGES.length]}
            style={styles.thumbnailImage}
            onLoad={(e) =>
              setSize({ width: e.source.width, height: e.source.height })
            }
          />
        </Link.AppleZoom>
        <Text style={styles.photoLabel}>Photo {index + 1}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollViewContent: {
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 8,
    marginTop: 60,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  thumbnail: {
    width: 170,
    aspectRatio: 1,
  },
  thumbnailImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  photoLabel: {
    textAlign: "center",
    marginTop: 8,
    fontSize: 14,
    color: "#333",
  },
});
