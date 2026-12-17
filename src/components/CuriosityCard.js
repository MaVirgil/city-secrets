import { Image, Pressable, StyleSheet, View, Text } from "react-native";
import { formatDateTime, formatDistance } from "../utils/format.js";
import * as theme from '../theme.js';

export default function CuriosityCard({ curiosity, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Image source={{ uri: curiosity.imageUrl }} style={styles.photo} />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {curiosity.title}
        </Text>
        <Text style={styles.metaData}>
          ~{formatDistance(curiosity.distance)} away
        </Text>
        <Text style={styles.metaData}>
          {formatDateTime(curiosity.takenAt)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.small,
    gap: theme.spacing.medium,
  },
  pressed: {
    opacity: 0.8,
  },
  photo: {
    width: theme.thumbnailSize.width,
    height: theme.thumbnailSize.height,
    borderRadius: theme.radius.sm,
  },
  textContainer: {
    flex: 1,
    gap: theme.spacing.small,
  },
  title: {
    fontSize: theme.fontSize.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  metaData: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textMuted
  }
});