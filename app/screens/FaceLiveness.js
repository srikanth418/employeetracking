// import { Camera } from "expo-camera";
// import * as FaceDetector from "expo-face-detector";
// import React, { useEffect, useState } from "react";
// import { Button, StyleSheet, Text, View } from "react-native";

// export default function FaceLiveness() {
//   const [hasPermission, setHasPermission] = useState(null);
//   const [challenge, setChallenge] = useState(null);
//   const [verified, setVerified] = useState(false);

//   const challenges = ["BLINK", "SMILE", "TURN LEFT", "TURN RIGHT"];

//   useEffect(() => {
//     (async () => {
//       const { status } = await Camera.requestCameraPermissionsAsync();
//       setHasPermission(status === "granted");
//       pickRandomChallenge();
//     })();
//   }, []);

//   const pickRandomChallenge = () => {
//     const random = challenges[Math.floor(Math.random() * challenges.length)];
//     setChallenge(random);
//   };

//   const handleFacesDetected = ({ faces }) => {
//     if (faces.length === 0) return;
//     const face = faces[0];

//     if (!challenge) return;

//     // ✅ Blink detection
//     if (
//       challenge === "BLINK" &&
//       face.leftEyeOpenProbability < 0.3 &&
//       face.rightEyeOpenProbability < 0.3
//     ) {
//       setVerified(true);
//     }

//     // ✅ Smile detection
//     if (challenge === "SMILE" && face.smilingProbability > 0.7) {
//       setVerified(true);
//     }

//     // ✅ Turn head left
//     if (challenge === "TURN LEFT" && face.yawAngle < -15) {
//       setVerified(true);
//     }

//     // ✅ Turn head right
//     if (challenge === "TURN RIGHT" && face.yawAngle > 15) {
//       setVerified(true);
//     }
//   };

//   if (hasPermission === null) {
//     return <View />;
//   }
//   if (hasPermission === false) {
//     return <Text>No access to camera</Text>;
//   }

//   return (
//     <View style={{ flex: 1 }}>
//       <Camera
//         style={{ flex: 1 }}
//         type={Camera.Constants.Type.front}
//         onFacesDetected={handleFacesDetected}
//         faceDetectorSettings={{
//           mode: FaceDetector.FaceDetectorMode.fast,
//           detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
//           runClassifications: FaceDetector.FaceDetectorClassifications.all,
//         }}
//       />

//       <View style={styles.overlay}>
//         {verified ? (
//           <Text style={styles.success}>✅ Verified!</Text>
//         ) : (
//           <>
//             <Text style={styles.instruction}>Perform this action:</Text>
//             <Text style={styles.challenge}>{challenge}</Text>
//             <Button title="New Challenge" onPress={pickRandomChallenge} />
//           </>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     position: "absolute",
//     bottom: 100,
//     alignSelf: "center",
//     backgroundColor: "rgba(0,0,0,0.6)",
//     padding: 20,
//     borderRadius: 10,
//   },
//   instruction: { fontSize: 18, color: "white", textAlign: "center" },
//   challenge: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "yellow",
//     marginVertical: 10,
//     textAlign: "center",
//   },
//   success: { fontSize: 26, color: "lime", fontWeight: "bold" },
// });
