import { useRef } from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../components/Button.js";
import * as theme from '../theme.js';
import Screen from "../components/Screen.js";


export default function TakePhotoView({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  async function takePhoto() {
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
    console.log(photo.uri);
    navigation.navigate('AddCuriosity', { photoUri: photo.uri, takenAt: Date.now() });
  }

  if (!permission) {
    // TODO: replace with full screen loading component
    return (<Text>Loading</Text>)
  }


  if (permission.granted === false) {
    return (
      <Screen>
        <Text>Not granted</Text>
        <Button
          title="grant permission"
          onPress={() => {
            requestPermission();
          }}
        />
      </Screen>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <View
        style={[
          styles.controls,
        ]}
      >
        <Pressable onPress={takePhoto} style={styles.shutter} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  controls: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingBottom: 50,
    paddingTop: 40,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.round,
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: theme.colors.accent,
  },
});