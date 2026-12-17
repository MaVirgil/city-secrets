import * as theme from '../theme.js';
import { formatDateTime } from '../utils/format.js';
import { Text, View, StyleSheet, Image } from "react-native";
import useCurrentLocation from '../hooks/useCurrentLocation.js';
import Screen from "../components/Screen.js";
import TextField from '../components/TextField.js';
import Button from '../components/Button.js';
import curiosityService from '../services/curiosityService.js';
import { useState } from "react";
import { useAuth } from '../context/AuthContext.js';
import { SEARCH_CIRCLE_RADIUS_METERS } from '../constants.js';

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
    locationText = 'Location added.';
  }

  async function handlePost() {
    setIsSubmitting(true);
    setErrorMessage('');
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
        <Image source={{ uri: photoUri }} style={styles.thumbnail} />
        <View style={styles.photoInfo}>
          <View style={styles.takenGroup}>
            <Text style={styles.label}>Photo taken</Text>
            <Text style={styles.label}>
              {formatDateTime(takenAt)}
            </Text>
          </View>
          <Text style={styles.locationText}>{locationText}</Text>
        </View>
      </View>
      {errorMessage ? (
        <Text style={{ color: theme.colors.danger }}>{errorMessage}</Text>
      ) : null}
      <TextField
        label="Title"
        placeholder="What did you find...?"
        onChangeText={(text) => setTitle(text)}
        value={title}
        maxLength={50}
      />
      <View style={styles.warning}>
        <Text style={styles.warningHeader}>Warning:</Text>
        <Text>
          At the moment posting is permanent. Once posted, an image cannot be
          edited or deleted
        </Text>
        <Text>Do not share any personal or private identifiers</Text>
      </View>
      <Button
        title="Post Curiosity"
        onPress={handlePost}
        disabled={title.trim() === '' || !location || isSubmitting}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xlarge,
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
    fontSize: theme.fontSize.subheading,
  },
  thumbnail: {
    width: 128,
    height: 150,
    borderRadius: theme.radius.md,
  },
  photoDisplay: {
    flexDirection: 'row',
    gap: theme.spacing.large,
    alignItems: 'flex-start',
  },
  photoInfo: { 
    flex: 1, 
    gap: theme.spacing.medium 
  },
  takenGroup: { 
    gap: theme.spacing.xsmall 
  },
  label: {
    fontSize: theme.fontSize.small,
    fontWeight: '600',
    color: theme.colors.textMuted,
  },
  takenDate: {
    fontSize: theme.fontSize.body,
    fontWeight: '500',
    color: theme.colors.text,
  },
  locationText: {
    fontSize: theme.fontSize.small,
    color: theme.colors.textMuted,
  },
});