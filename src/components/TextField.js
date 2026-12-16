import * as theme from '../theme.js';
import { StyleSheet } from "react-native";
import { Text, TextInput, View } from "react-native";

export default function TextField({ label, ...rest}) {
  return (
    <View style={styles.container}>
      <Text>{label}</Text>
      <TextInput style={styles.input} {...rest}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.small,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    height: 52,
    paddingHorizontal: theme.spacing.large,
    fontSize: theme.fontSize.body,
    color: theme.colors.text,
  }
});