import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useRef } from "react";
import { Alert, Animated, Text, TouchableOpacity, View } from "react-native";
import CameraStyles from "../assets/styles/camersstyles";

const Camera = ({ picture,camclose}) => {
  const slideAnim = useRef(new Animated.Value(500)).current; // start offscreen (bottom)

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }, []);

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
      picture(result.assets[0].uri);
    }
  };

  // Open Gallery
  const openGallery = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Media library access is needed.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      picture(result.assets[0].uri);
    }
  };
  return (
    <View style={CameraStyles.container}>
      <Animated.View
        style={[CameraStyles.box, { transform: [{ translateY: slideAnim }] }]}
      >
        <TouchableOpacity style={CameraStyles.options} onPress={openCamera}>
          <Ionicons name="camera-outline" size={48} color="white" />
          <Text style={CameraStyles.labels}>Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity style={CameraStyles.options} onPress={openGallery}>
          <Ionicons name="images-outline" size={48} color="white" />
          <Text style={CameraStyles.labels}>Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={CameraStyles.options} onPress={()=>camclose(false)}>
         
          <Text style={CameraStyles.labels}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default Camera;
