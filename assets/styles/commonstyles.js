import { Dimensions, StyleSheet } from "react-native";
import { BODY_COLOR, BTN_COLOR, BTN_TXT_COLOR, HEADER_COLOR, NOTIFICATION_COLOR } from "../../utilities/constants";
const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BODY_COLOR,
  },
  header: {
    backgroundColor: NOTIFICATION_COLOR,
  },
  headerTitle: {
    marginTop: 50,
    backgroundColor: HEADER_COLOR,
    padding: 9,
    marginBottom:12,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
   // borderBottomWidth:1,
   // borderBottomColor:"#313633"
  },
  headerText: {
    fontFamily: "PoppinsBold",
    fontSize: 18,
    color: "white",
    width:screenWidth-160,
    padding: 2,
  },
  search: {
    height: 50,
    marginTop: 5,
    marginLeft: 5,
    borderRadius: 50,
    width: screenWidth - 20,
    borderWidth:0
    
  },
  body:{
    flex:1,
    margin:10,
  },
  inputxt: {
    color: "white",
    padding: 15,
    fontFamily: "Roboto",
    fontSize: 18,
    fontStyle: "Bold",
    borderWidth:0,
    outlineStyle: 'none',
  },
  optionslist:{
    color: "white",
    borderColor:"black",
    borderWidth:1,
    position:"absolute",
    marginLeft:screenWidth-120,
    marginTop:40,
    zIndex:1,
    backgroundColor:"black",
    padding:15,
     
  },
  options: {
    color: "white",
    padding: 10,
    fontFamily: "Roboto",
    fontSize: 18,
    fontStyle: "Bold",

  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  btn:{
    height:46,
    backgroundColor:BTN_COLOR,
    width:screenWidth-250,
    marginTop:20,
    marginBottom:20,
    
    borderRadius:50,
    marginStart:"auto",
    
 },
 btntxt:{
    textAlign:"center",
    padding:5,
    textAlignVertical:"center",
    fontFamily:"PoppinsBold",
    fontSize:20,
    color:BTN_TXT_COLOR
   
 },
 img:{
  borderRadius:50,
  marginRight:10,
  marginLeft:-30,
  resizeMode:"cover"
 
 }
});

export default CommonStyles;
