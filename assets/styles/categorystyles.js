import { Dimensions, StyleSheet } from "react-native";
import {
    CHANNEL_COLOR,
    CHANNEL_TEXT_COLOR,
    DATE_MSG_COLOR,
    SELECTED_CHANNEL_COLOR,
} from "../../utilities/constants";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const Categorystyles = StyleSheet.create({
    header:{
        display:"flex",
        flexDirection:"row",
        
    },
    content:{
        backgroundColor:"green",
        padding:5,
        margin:10,
        borderRadius:10,
        width:60,
        alignItems:"center"
    },
  chatbody: {
    flex: 1,
    backgroundColor: "green",
  },
  chatoptions: {
    backgroundColor: "white",
    display: "flex",
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-between",
    borderWidth: 3,
    borderColor: "grey",
    borderRadius: 20,
  },
  options: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  txtinput: {
    fontSize: 18,
    width: screenWidth - 120,
  },

  opponent: {
    backgroundColor: "orange",
    marginBottom: 10,
    marginTop: 10,
    marginLeft: 12,
    paddingLeft: 5,
    width: screenWidth - 100,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderTopEndRadius: 10,
  },
 
  opponenttxt: {
    fontSize: 18,
    padding: 1,
  },
  sendertxt: {
    fontSize: 18,
    padding: 1,
  },
  opponenttime: {
    fontSize: 14,
    paddingRight: 10,
    color: "grey",
    alignSelf:"flex-end"
  },
  sendertime: {
    fontSize: 14,
    color: "grey",
    alignSelf:"flex-end"
    // marginLeft:200
  },
  sender: {
    backgroundColor: "red",
    marginBottom: 10,
    marginTop: 10,
    padding: 5,
    width: screenWidth - 100,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,

    marginLeft: screenWidth - 297,
  },

 

  tablable: {
    fontSize: 28,
    fontFamily: "PoppinsBold",
  },
  channellist: {
    margin: 5,
  },
  channel: {
    color: CHANNEL_TEXT_COLOR,
    backgroundColor: CHANNEL_COLOR,
    padding: 6,
    width: 120,
    textAlign: "center",
    borderRadius: 20,
    fontSize: 18,
    fontFamily: "PoppinsLight",
  },
  slctchannel: {
    color: CHANNEL_TEXT_COLOR,
    backgroundColor: SELECTED_CHANNEL_COLOR,
    padding: 6,
    width: 120,
    textAlign: "center",
    borderRadius: 20,
    fontSize: 18,
    fontFamily: "PoppinsLight",
  },
  icons: {
    backgroundColor: "grey",
    borderRadius: 5,
    width: 80,
    alignItems: "center",
    alignSelf: "center",
  },
  chats: {
    flex: 1,
    margin: 10,
  },
  chat: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    height: 80,
    padding: 5,
  },
  chatname: {
    color: "white",
    fontSize: 18,
    fontFamily: "PoppinsBold",
  },
  chatmsg: {
    color: DATE_MSG_COLOR,
    fontSize: 16,
    fontFamily: "PoppinsLight",
    width: screenWidth - 160,
  },
});

export default Categorystyles;
