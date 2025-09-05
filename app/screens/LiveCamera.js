import { Camera } from "expo-camera";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LiveCamera() {
  const [hasPermission, setHasPermission] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  if (hasPermission === null) return <View />;
  if (hasPermission === false) return <Text>No access to camera</Text>;

  return (
    <View style={styles.container}>
      {/* Camera with border */}
      <View style={styles.cameraWrapper}>
        <Camera ref={cameraRef} style={styles.camera} ratio="1:1" />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Capture</Text>
      </TouchableOpacity>
    </View>
  );
}

const SIZE = 300;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  cameraWrapper: {
    width: SIZE,
    height: SIZE,
    borderWidth: 5,         // border thickness
    borderColor: "red",     // border color
    borderRadius: 20,       // rounded corners
    overflow: "hidden",     // ensures camera stays inside border
  },
  camera: {
    flex: 1,
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "white",
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
