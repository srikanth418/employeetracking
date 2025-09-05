import * as Application from 'expo-application';
import React, { useEffect, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { TextInput } from "react-native-paper";
import CommonStyles from "../../assets/styles/commonstyles";
import ContactStyles from "../../assets/styles/contacts";
import pushNotification from '../../hooks/usePushNotifications';
import TabHeader from '../Components/TabHeade';
import { addUser, deleteUser, getUsers } from "./firestore";


export default function Signup() {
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

  // Load users from Firestore
  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  // Add sample user
  const handleAddUser = async () => {
    console.log(users);
    await addUser(users);
    loadUsers();
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
    console.log("Installation ID:", Application.androidId || Application.getIosIdForVendorAsync());
  }, []);

  return (
    <View style={{flex:1}}>
           <TabHeader name="Signup"/>
      {/* <Button title="Add User" onPress={handleAddUser} />
      <Button title="Load User" onPress={loadUsers} />
      <TextInput  value={users.name} onChangeText={(e)=>setUsers({...users,name:e})} style={{height:"10px",borderBottomWidth:2,color:"black"}}/> */} 

{/* 
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 10,
              borderBottomWidth: 1,
            }}
          >
            <Text>{item.name} </Text>
            <Button title="Delete" onPress={() => handleDeleteUser(item.id)} />
          </View>
        )}
      /> */}
        {/* <TouchableOpacity onPress={()=>pushnotification()} style={{backgroundColor:"green",height:80,width:100,margin:15,textAlignVertical:"bottom",paddingTop:15}}>
      <Text style={{ color: 'white' ,textAlign:"center",textAlignVertical:"bottom",fontSize:18}} >Push Notification</Text>
    </TouchableOpacity> */}
    <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        style={[CommonStyles.body, { flex: 2 }]}
       
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView>
            <TextInput
              label="First Name"
             // value={contact?.fname}
              mode="outlined"
              placeholder="Enter First Name"
              name="fname"
              //error={validation?.fnameerr}
              // onChangeText={(val) => {
              //   isavalid("fname", val);
              //   setContact({ ...contact, fname: val });
              // }}
              theme={{ roundness: 12 }}
              style={ContactStyles.contactinput}
            />
              <TextInput
              label="Last Name"
             // value={contact?.fname}
              mode="outlined"
              placeholder="Enter Last Name"
              name="lname"
              //error={validation?.fnameerr}
              // onChangeText={(val) => {
              //   isavalid("fname", val);
              //   setContact({ ...contact, fname: val });
              // }}
              theme={{ roundness: 12 }}
              style={ContactStyles.contactinput}
            />
              <TextInput
              label="Mobile"
             // value={contact?.fname}
              mode="outlined"
              placeholder="Enter Mobile"
              name="mobile"
              //error={validation?.fnameerr}
              // onChangeText={(val) => {
              //   isavalid("fname", val);
              //   setContact({ ...contact, fname: val });
              // }}
              theme={{ roundness: 12 }}
              style={ContactStyles.contactinput}
            />
              <TextInput
              label="User Name"
             // value={contact?.fname}
              mode="outlined"
              placeholder="Enter User Name"
              name="uname"
              //error={validation?.fnameerr}
              // onChangeText={(val) => {
              //   isavalid("fname", val);
              //   setContact({ ...contact, fname: val });
              // }}
              theme={{ roundness: 12 }}
              style={ContactStyles.contactinput}
            />
              <TextInput
              label="Password"
             // value={contact?.fname}
              mode="outlined"
              placeholder="Enter Password"
              name="password"
              //error={validation?.fnameerr}
              // onChangeText={(val) => {
              //   isavalid("fname", val);
              //   setContact({ ...contact, fname: val });
              // }}
              theme={{ roundness: 12 }}
              style={ContactStyles.contactinput}
            />
            
           
          </ScrollView>
        </TouchableWithoutFeedback>

        <View style={CommonStyles.btn}>
          <TouchableOpacity>
            <Text style={CommonStyles.btntxt}>Save</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
