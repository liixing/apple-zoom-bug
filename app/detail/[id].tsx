import { Image } from "expo-image";
import {
  Link,
  useLocalSearchParams,
  usePreventZoomTransitionDismissal,
} from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

// Same images as in the index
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

export default function DetailPage() {
  const params = useLocalSearchParams();
  const index = params.id ? parseInt(params.id as string, 10) : 0;
  const imageSource = IMAGES[index % IMAGES.length];
  const windowDimensions = useWindowDimensions();
  const [shouldPrevent, setShouldPrevent] = useState(false);

  usePreventZoomTransitionDismissal(
    shouldPrevent
      ? undefined
      : {
          unstable_dismissalBoundsRect: { minX: 0, minY: 0 },
        }
  );

  // Compute the size to fit within the window while maintaining aspect ratio
  const computedSize = useMemo(() => {
    const imageWidth = parseInt(params.width as string, 10) || 800;
    const imageHeight = parseInt(params.height as string, 10) || 600;
    if (!imageWidth || !imageHeight) {
      return { width: windowDimensions.width, height: 300 };
    }
    const widthRatio = windowDimensions.width / imageWidth;
    const heightRatio = 400 / imageHeight;
    const minRatio = Math.min(widthRatio, heightRatio);
    return {
      width: imageWidth * minRatio,
      height: imageHeight * minRatio,
    };
  }, [params.width, params.height, windowDimensions]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      onScroll={(event) => {
        setShouldPrevent(event.nativeEvent.contentOffset.y > 1);
      }}
    >
      {/* The zoom target - the image */}
      <View style={{ ...computedSize }}>
        <Image source={imageSource} style={styles.image} />
      </View>

      {/* Content below the image - scroll down to trigger the bug */}
      <View style={styles.content}>
        <Text style={styles.title}>Photo {index + 1}</Text>
        <Text style={styles.description}>
          This is a detail page for reproducing the Zoom Transition Bug.
        </Text>
        <Text style={styles.instruction}>
          👆 Try scrolling down the ScrollView, you will notice the page exits
          unexpectedly.
        </Text>
        <Text style={styles.instruction}>
          This is caused by a gesture conflict between iOS 18 zoom transition
          API and ScrollView.
        </Text>

        {/* Button to navigate to another page with ScrollView */}
        <Link href={`/detail/content?photoId=${index}` as any} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>
              Go to Content Page (Normal Navigation)
            </Text>
          </Pressable>
        </Link>

        {/* Add more content to make it scrollable */}
        {Array.from({ length: 20 }, (_, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>Section {i + 1}</Text>
            <Text style={styles.cardText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    alignItems: "center",
    paddingBottom: 100,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
  },
  content: {
    width: "100%",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    marginBottom: 16,
  },
  instruction: {
    fontSize: 14,
    color: "#e74c3c",
    lineHeight: 22,
    marginBottom: 12,
    backgroundColor: "#ffeaea",
    padding: 12,
    borderRadius: 8,
  },
  card: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#3498db",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginVertical: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
