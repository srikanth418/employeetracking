import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const HomeScreen = ({ navigation }) => {
  const [punch, setPunch] = useState("In");

  const [location, setLocation] = useState(null);
  const [insideRadius, setInsideRadius] = useState(false);
  const target = {
    latitude: 17.424116,
    longitude: 78.4246435,
  };

  const radiusInMeters = 2000; // 500m radius


  useEffect(() => {
    const locationintrvl = setInterval(() => {
      //console.log(location);
      alert(
        "latitude" + location.latitude + " longitude: " + location.longitude
      );
    }, 5000);
    return () => clearInterval(locationintrvl);
  });

  useEffect(() => {
    getLocation(); // get location on mount
  }, []);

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
    console.log("f");
    let currentLocation = await Location.getCurrentPositionAsync({});
    const coords = currentLocation.coords;

    console.log("::");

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
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={{ color: "white", fontSize: 32 }}>Good Morning !</Text>
          <Text style={{ color: "white", fontSize: 18 }}>Koti</Text>
        </View>
        <TouchableOpacity
          style={styles.punch}
          onPress={() => {
            setPunch("Out");
            navigation.navigate("Face");
          }}
        >
          <Text style={{ color: "white" }}>Out</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.report}>
        <View style={styles.reportscontent}>
          <Text>Attendance</Text>
          <Text>Total Days :10</Text>
          <Text>Present Days :12</Text>
          <Text>Absent Days : 12</Text>
        </View>
        <View style={styles.reportscontent}>
          <Text>Works</Text>
          <Text>Work Assigned :10</Text>
          <Text>Completed works :20</Text>
          <Text>Pending works :30</Text>
        </View>
      </View>
      <Text>Home Screen</Text>
    </View>
  );
};

export default HomeScreen;

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "purple",
    flex: 1,
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: 10,
    marginRight: 10,
    padding: 20,
  },
  report: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: 10,
    marginRight: 10,
    padding: 20,
  },
  reportscontent: {
    padding: 10,
    backgroundColor: "#a97bb8",
    borderRadius: 10,
  },
  punch: {
    borderWidth: 2,
    borderColor: "white",
    padding: 20,
    borderRadius: 10,
    backgroundColor: "orange",
  },
});
