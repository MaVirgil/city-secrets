import Screen from "../components/Screen.js";
import Button from '../components/Button.js';
import { View, Text } from "react-native";
import authService from '../services/authService.js';
import curiosityService from "../services/curiosityService.js";
import { useEffect } from "react";

export default function DashboardView({ navigation }) {

  
  return (
    <Screen>
      <View>
        <Text>Dashboard</Text>
        <Button title='add curiosity' onPress={() => {
          navigation.navigate('TakePhoto');
        }}/>
        <Button title='logout' onPress={() => {
          authService.logOut();
        }}/>
      </View>
    </Screen>
  );
}