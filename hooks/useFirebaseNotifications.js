import messaging from "@react-native-firebase/messaging";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

export default function useFirebaseNotifications() {
  const [fcmToken, setFcmToken] = useState("");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Request permission
    messaging()
      .requestPermission()
      .then((authStatus) => {
        if (
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL
        ) {
          console.log("Authorization status:", authStatus);
          getToken();
        } else {
          Alert.alert("Push notification permission denied");
        }
      });

    // Foreground notifications
    const unsubscribeOnMessage = messaging().onMessage(async (remoteMessage) => {
      console.log("Foreground notification:", remoteMessage);
      setNotification(remoteMessage);
    });

    // Background/quit notifications
    const unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(
      (remoteMessage) => {
        console.log("Notification caused app to open from background:", remoteMessage);
      }
    );

    // App opened from quit state
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log("App opened from quit state:", remoteMessage);
        }
      });

    return () => {
      unsubscribeOnMessage();
      unsubscribeOnNotificationOpened();
    };
  }, []);

  async function getToken() {
    const token = await messaging().getToken();
    console.log("FCM Token:", token);
    setFcmToken(token);
  }

  return { fcmToken, notification };
}
