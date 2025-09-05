import { Dimensions, StyleSheet } from "react-native";
import { BORDER_COLOR, LOGIN_BODY_COLOR, LOGIN_BTN_COLOR } from "../../utilities/constants";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const Styles = StyleSheet.create({
 container:{
    flex:1,
    paddingLeft:25,
    paddingRight:25,
    backgroundColor:LOGIN_BODY_COLOR
 },
 logo:{
    flex:1,
   alignItems:"center",
   marginTop:200
 },
 
 logins:{
   marginTop:60,
    flex:3,
   alignItems:"center",
   backgroundColor:"red"
 },
 txtlabel:{
    width:screenWidth-40,
    fontFamily:"PoppinsLight",
    fontSize:14,
    marginTop:10
 
 },
 txtinputs:{
    margin:10,
    padding:10,
    width:screenWidth-40,
    height:50,
    fontFamily:"PoppinsLight",
    fontSize:18,
    borderRadius:10,
    borderWidth:1,
    borderColor:BORDER_COLOR
   
    
 },
 loginbtn:{
    height:60,
    backgroundColor:LOGIN_BTN_COLOR,
    width:screenWidth-300,
    marginTop:20,
    padding:10,
    borderRadius:50,
    marginStart:"auto"
 },
 loginbtntxt:{
    textAlign:"center",
    alignContent:"center",
    fontFamily:"PoppinsBold",
    fontSize:30,
   
 },
 splash: {
   ...StyleSheet.absoluteFillObject,
  
   alignItems: 'center',
   justifyContent: 'center',
   zIndex: 1,
 },
 splashText: {
   fontSize: 36,
   color: '#fff',
   fontWeight: 'bold',
 },
});

export default Styles;
