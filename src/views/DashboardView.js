import { View, Text, FlatList, StyleSheet } from 'react-native';
import * as theme from '../theme.js';
import Screen from '../components/Screen.js';
import Button from '../components/Button.js';
import authService from '../services/authService.js';
import CuriosityCard from '../components/CuriosityCard.js';
import useCurrentLocation from '../hooks/useCurrentLocation.js';
import useNearbyCuriosities from '../hooks/useNearbyCuriosities.js';

export default function DashboardView({ navigation }) {
  const {
    location,
    error: locationError,
    isLoading: locationIsLoading,
  } = useCurrentLocation();

  const {
    nearbyCuriosities,
    error: curiositiesError,
    isLoading: curiositiesIsLoading
  } = useNearbyCuriosities(location);

  function handlePress(curiosity) {
    navigation.navigate('Detail', { curiosity });
  }

  let content;
  if (locationIsLoading) {
    content = <Text>Finding your location...</Text>
  } else if (locationError) {
    content = <Text>Allow location access to see nearby items.</Text>
  } else if (curiositiesError) {
    content = <Text>Couldn't load curiosities. try again later.</Text>
  } else {
    content = (
      <FlatList
        style={{ flex: 1 }}
        data={nearbyCuriosities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CuriosityCard 
            curiosity={item}
            onPress={() => handlePress(item)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text>{curiositiesIsLoading ? 'Loading...' : 'Nothing here yet...'}</Text>
        }
      />
    );
  }

  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Curiosities</Text>
        <Button
          title="Log out"
          variant='secondary'
          onPress={() => authService.logOut()}
        />
      </View>
      {content}
      <Button 
        title='Add Curiosity'
        onPress={() => navigation.navigate('TakePhoto')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { 
    gap: theme.spacing.large 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSize.heading,
    fontWeight: '700',
    color: theme.colors.text,
  },
  list: {
    gap: theme.spacing.small 
  },
});
