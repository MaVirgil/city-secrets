import * as theme from '../theme.js';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text, View, StyleSheet, Image, Pressable } from "react-native";
import Map from "../components/Map.js";

export default function DetailView({ route, navigation }) {
  const { curiosity } = route.params;
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Map curiosity={curiosity} style={styles.map} />
      <View style={styles.info}>
        <Image source={{ uri: curiosity.imageUrl }} style={styles.photo} />
        <Text style={styles.title}>{curiosity.title}</Text>
        <Text
          style={styles.date}
        >{`Taken ${new Date(curiosity.takenAt).toLocaleDateString()}`}</Text>
      </View>
      <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backIcon}>{'←'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 2,
  },
  info: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xlarge,
    gap: theme.spacing.small,
    borderTopLeftRadius: theme.radius.lg,
    borderTopRightRadius: theme.radius.lg,
    marginTop: -theme.radius.lg,
    elevation: 7,
  },
  photo: {
    width: '100%',
    flex: 1,
    borderRadius: theme.radius.md,
  },
  title: {
    fontSize: theme.fontSize.subheading,
    fontWeight: 'bold',
  },
  date: {
    color: theme.colors.textMuted,
  },
  backBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.round,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    position: 'absolute',
    top: 40 + theme.spacing.xlarge,
    left: theme.spacing.xlarge,
    elevation: 5,
  },
  backIcon: {
    fontSize: theme.fontSize.heading,
    lineHeight: theme.fontSize.heading,
    color: theme.colors.text,
    marginTop: -8,
  },
});
