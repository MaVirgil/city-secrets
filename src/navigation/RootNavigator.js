import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext.js";
import DashboardView from "../views/DashboardView.js";
import AuthView from "../views/AuthView.js";
import TakePhotoView from "../views/TakePhotoView.js";
import AddCuriosityView from "../views/AddCuriosityView.js";
import DetailView from "../views/DetailView.js";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // TODO: replace with spinner during graphics pass
    return <Text>loading...</Text>
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {
          user ? (
            <>
              <Stack.Screen name='Dashboard' component={DashboardView}/>
              <Stack.Screen name='TakePhoto'component={TakePhotoView}/>
              <Stack.Screen name='AddCuriosity' component={AddCuriosityView}/>
              <Stack.Screen name='Detail' component={DetailView}/>
            </>
          ) : (
            <Stack.Screen name='Auth' component={AuthView}/>
          )
        }
      </Stack.Navigator>
    </NavigationContainer>
  );
}