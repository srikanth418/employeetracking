import React from "react";
import { Text, View } from "react-native";
import useFirebaseNotifications from "../../hooks/useFirebaseNotifications";

export default function App() {
  const { fcmToken, notification } = useFirebaseNotifications();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>FCM Token:</Text>
      <Text selectable>{fcmToken}</Text>

      {notification && (
        <View style={{ marginTop: 20 }}>
          <Text>Last Notification:</Text>
          <Text>{notification.notification?.title}</Text>
          <Text>{notification.notification?.body}</Text>
        </View>
      )}
    </View>
  );
}
