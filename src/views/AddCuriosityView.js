import * as theme from '../theme.js';
import { Text, View, StyleSheet, Image } from "react-native";
import useCurrentLocation from '../hooks/useCurrentLocation.js';
import Screen from "../components/Screen.js";
import TextField from '../components/TextField.js';
import Button from '../components/Button.js';
import curiosityService from '../services/curiosityService.js';
import { useState } from "react";
import { useAuth } from '../context/AuthContext.js';

export default function AddCuriosityView({ route, navigation }) {

  const { photoUri, takenAt } = route.params;
  const { user } = useAuth();
  const {
    location, 
    error: locationError, 
    isLoading: locationIsLoading 
  } = useCurrentLocation();
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  let locationText = 'Finding location';
  if (locationError) {
    locationText = 'Could not find location';
  } else if (location) {
    locationText = `Your location: ${location.lat}, ${location.lng}`;
  }

  async function handlePost() {
    setIsSubmitting(true);
    setErrorMessage('');
    console.log('posting...', { photoUri, takenAt, title, location });
    try {
      await curiosityService.createCuriosity({
        photoUri,
        title,
        takenAt,
        location,
        authorId: user.uid,
      });
      navigation.popToTop();
    } catch (error) {
      console.log(error);
      setErrorMessage('Could not post, please try again later');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Screen style={styles.container}>
      <View style={styles.photoDisplay}>
        <Image source={{ uri: photoUri }} style={styles.thumbnail}/>
        <Text>Taken: {new Date(takenAt).toLocaleString()}</Text>
      </View>
      <Text>{locationText}</Text>
      {errorMessage ?
        <Text 
          style={{ color: theme.colors.danger }}
        >
          {errorMessage}
        </Text> 
        : null
      }
      <TextField
        label='Title'
        placeholder='What did you find...?'
        onChangeText={(text) => setTitle(text)}
        value={title}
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
        disabled={title.trim() === '' || !location || isSubmitting}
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