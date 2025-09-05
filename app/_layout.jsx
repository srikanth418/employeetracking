import { DrawerContentScrollView, DrawerItem, DrawerItemList, createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from 'expo-font';
import React, { useState } from "react";
import AttendanceScreen from "./screens/AttendanceScreen";
import FaceScan from "./screens/FaceScan";
import FirebaseNotification from "./screens/FirebaseNotification";
import HomeScreen from "./screens/HomeScreen";
import LiveCamera from "./screens/LiveCamera";
import LoginScreen from "./screens/LoginScreen";
import Notification from "./screens/Notification";
import Signup from "./screens/Signup";
//import FaceLiveness from "./screens/FaceLiveness";


const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();




// ✅ Custom Drawer with Logout option
function CustomDrawerContent(props) {
  const { onLogout } = props;

  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem label="Logout" onPress={onLogout} />
    </DrawerContentScrollView>
  );
}



// Drawer menu after login
function DrawerNavigator({onLogout}) {
  return (
    <Drawer.Navigator drawerContent={(props) =><CustomDrawerContent {...props} onLogout={onLogout} />} >
      
      <Drawer.Screen name="Home" component={HomeScreen} />

      <Drawer.Screen name="Attendance" component={AttendanceScreen} />
      <Drawer.Screen name="LiveCamera" component={LiveCamera} />
      <Drawer.Screen name="Notification" component={Notification} />
      <Drawer.Screen name="FirebaseNotification" component={FirebaseNotification} />




    </Drawer.Navigator>
  );
}

// --- App Root ---
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  return (
  
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <>
          <Stack.Screen name="Main">
            {() => <DrawerNavigator onLogout={() => setIsLoggedIn(false)} />}
          </Stack.Screen>
          <Stack.Screen name="Face" component={FaceScan}></Stack.Screen>
          

          </>
        ) : (
          <>
               <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />}
          </Stack.Screen>
          <Stack.Screen name="Signup" component={Signup}></Stack.Screen></>
     
        )}
      </Stack.Navigator>
  );
}
