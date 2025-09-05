import React, { useState } from "react";
import { Button, View } from "react-native";
import pushNotification from '../../hooks/usePushNotifications';


export default function Notification() {
  const [users, setUsers] = useState({name:""});
  const {expoPushToken, notification} = pushNotification()



  const pushnotification=()=>{
    console.log("Token send",expoPushToken);
    

    if (expoPushToken) {
      const message = {
        to: expoPushToken,
        sound: 'default',
        title:"Push Notification",
        body :"hey how are you",
       // data :"this is data",
       "android": {
        "imageUrl": "https://images.pexels.com/photos/846741/pexels-photo-846741.jpeg?cs=srgb&dl=pexels-olly-846741.jpg&fm=jpg"
      }
      
      };
      fetch('https://exp.host/--/api/v2/push/send',{
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Accept-encoding': 'gzip, deflate',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      });
    }
   // router.push("/(pages)/pushnotification")
   }





  return (
    <View style={{flex:1}}>
       
      <Button title="Notification" onPress={pushnotification} />
      {/* <Button title="Load User" onPress={loadUsers} />
      <TextInput  value={users.name} onChangeText={(e)=>setUsers({...users,name:e})} style={{height:"10px",borderBottomWidth:2,color:"black"}}/> */} 



  
    </View>
  );
}
