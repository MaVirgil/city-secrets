import * as theme from '../theme.js';
import { Text, View, StyleSheet, Image } from "react-native";
import Screen from "../components/Screen.js";
import { useState } from "react";
import TextField from '../components/TextField.js';
import Button from '../components/Button.js';

export default function AddCuriosityView({ route, navigation }) {

  const { photoUri, takenAt } = route.params;
  const [title, setTitle] = useState('');

  async function handlePost() {
    console.log('posting...', { photoUri, takenAt, title });
  }

  return (
    <Screen style={styles.container}>
      <View style={styles.photoDisplay}>
        <Image source={{ uri: photoUri }} style={styles.thumbnail}/>
        <Text>Taken: {new Date(takenAt).toLocaleString()}</Text>
      </View>
      <TextField
        label='Title'
        placeholder='What did you find...?'
        onChangeText={(text) => setTitle(text)}
        maxLength={50}
      />
      <View style={styles.warning}>
        <Text style={styles.warningHeader}>Warning:</Text>
        <Text>At the moment posting is permanent. Once posted, an image cannot be edited or deleted</Text>
        <Text>Do not share any personal or private identifiers</Text>
      </View>
      <Button
        title='Post Curiosity'
        onPress={handlePost}
        disabled={title.trim() === ''}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xlarge
  },
  photoDisplay: {
    flexDirection: 'row',
    gap: theme.spacing.medium,
  },
  warning: {
    backgroundColor: theme.colors.warningBackground,
    borderWidth: 1,
    borderColor: theme.colors.warningBorder,
    padding: theme.spacing.medium,
    borderRadius: theme.radius.md,
  },
  warningHeader: {
    fontSize: theme.fontSize.subheading
  },
  thumbnail: {
    width: 128,
    height: 150,
    borderRadius: theme.radius.md,
  }
});