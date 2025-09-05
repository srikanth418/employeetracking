import { Dimensions, StyleSheet } from "react-native";
import { LABEL_COLOR } from "../../utilities/constants";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const CameraStyles = StyleSheet.create({
  container: {},
  box: {
    position: "absolute",
    bottom: screenHeight-400,
    width: "100%",
    height: 70,
    backgroundColor: "#333",
    alignItems: "center",
    display:"flex",
    flexDirection:"row",
    
    justifyContent:"space-around",
  },
  options:{

  },
  labels: {
    color:LABEL_COLOR
  },
});

export default CameraStyles;
