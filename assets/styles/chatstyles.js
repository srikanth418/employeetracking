import { Dimensions, StyleSheet } from "react-native";
import { CHANNEL_COLOR, CHANNEL_TEXT_COLOR, DATE_MSG_COLOR, SELECTED_CHANNEL_COLOR } from "../../utilities/constants";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const Styles = StyleSheet.create({
  tablable: {
    fontSize: 28,
    fontFamily: "PoppinsBold",
    
  },
  channellist:{
    margin:5,
   
  },
  channel:{
    color:CHANNEL_TEXT_COLOR,
    backgroundColor:CHANNEL_COLOR,
    padding:6,
    width:120,
    textAlign:"center",
    borderRadius:20,
    fontSize:18,
    fontFamily:"PoppinsLight"
  },
  slctchannel:{
    color:CHANNEL_TEXT_COLOR,
    backgroundColor:SELECTED_CHANNEL_COLOR,
    padding:6,
    width:120,
    textAlign:"center",
    borderRadius:20,
    fontSize:18,
    fontFamily:"PoppinsLight"
  },
  icons: {
    backgroundColor: "grey",
    borderRadius: 5,
    width: 80,
    alignItems: "center",
    alignSelf: "center",
  },
  chats:{
    flex:1,
    margin:10,
   
  },
  chat:{
    display:"flex",
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:10,
    height:80,
    padding:5
    
  },
  chatname:{
    color:"black",
    fontSize:18,
    fontFamily:"PoppinsBold"
  },
  chatmsg:{
    color:DATE_MSG_COLOR,
    fontSize:16,
    fontFamily:"PoppinsLight",
    width:screenWidth-160
    
  }
});

export default Styles;
