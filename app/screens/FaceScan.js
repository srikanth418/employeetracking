import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import pushNotification from '../../hooks/usePushNotifications';
import TabHeader from "../Components/TabHeade";


const FaceScan=()=>{
    const [location, setLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [image,setImage] = useState("")
  const {expoPushToken, notification} = pushNotification()
    
  const [insideRadius, setInsideRadius] = useState(false);
  useEffect(()=>{
    const locationintrvl= setInterval(()=>{
      
      alert("latitude"+location.latitude+" longitude: "+location.longitude)
      

    },5000)
    return()=>clearInterval(locationintrvl)
  })

    const target = {
        latitude:17.424116, 
        longitude:78.4246435,
      };
    
      const radiusInMeters = 2000; // 500m radius
    
  // Haversine Formula to calculate distance (in meters)
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // earth radius in meters
    const toRad = (value) => (value * Math.PI) / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distance in meters
  }
      const getLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setErrorMsg("Permission to access location was denied");
          return;
        }
    
        let currentLocation = await Location.getCurrentPositionAsync({});
        const coords = currentLocation.coords;
        console.log("coords,",coords.latitude);
        console.log("coordslongitude",coords.longitude);
        console.log("target latitude",target.latitude);
        console.log("target longitude",target.longitude);


        setLocation(coords);
    
        // check if inside radius
        const distance = getDistance(
          coords.latitude,
          coords.longitude,
          target.latitude,
          target.longitude
        );
            console.log(coords.latitude);
            console.log(coords.longitude);

        setInsideRadius(distance <= radiusInMeters);
      };
    
      useEffect(() => {
        getLocation(); // get location on mount
        openCamera();
      }, []);

    const startScan=()=>{
        console.log("expoPushToken....",expoPushToken);
        console.log("latitude....",location);
        


    }

      // Open Camera
  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Camera access is needed.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  const handlePunch=()=>{
    console.log("latitude....",insideRadius);
    console.log("expoPushToken....",expoPushToken);
    console.log("latitude....",location.latitude);
    console.log("longitude....",location.longitude);


  }
    return(
        <>
        <TabHeader name="Face Scan"/>
        <Text style={{fontSize:16}}>Face Detection</Text>
        
        {/* <TouchableOpacity onPress={()=>startScan()}>
            <Text> Start Scan</Text>
        </TouchableOpacity> */}
        <View style={styles.imgpreview}>
        <Image
              source={{uri:image}}
              height={300}
              width={300}
              borderRadius={10}
              style={{ alignSelf: "center" }}
            />
        </View>

        <TouchableOpacity style={styles.subbtn} onPress={()=>handlePunch()}>
            <Text style={{fontSize:20}}> Submit</Text>
        </TouchableOpacity>

        </>
    )
}

export default FaceScan;


const styles = StyleSheet.create({
  imgpreview: {
   
  
    
    justifyContent:"center"
  },
  subbtn:{
    borderRadius:10,
    padding:10,
    backgroundColor:"grey",
  width:100,
  alignSelf:"flex-end",
  margin:20
  
   
  }
  })