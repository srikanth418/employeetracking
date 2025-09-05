import { Dimensions, StyleSheet } from "react-native";
import { ADD_PLUS_COLOR, LABEL_COLOR } from "../../utilities/constants";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const ContacsStyles = StyleSheet.create({
    contactnm:{
        padding:5,
        backgroundColor:"green",
        fontSize:28,
        borderRadius:50,
        width:60,
        height:60,
        color:"white",
        textAlign:"center",
        textAlignVertical:"center"
    },
    contactimg:{
    
    },
    addcontacts:{
        position:"absolute",
        marginVertical:screenHeight-250,
        marginHorizontal:screenWidth-80
    },
    addcontact:{
        position:"absolute",
        backgroundColor:ADD_PLUS_COLOR,
        fontSize:40,
        borderRadius:50,
        width:60,
        height:60,
        color:"white",
        textAlign:"center",
        textAlignVertical:"center"
    },
    contactlabel:{
        fontFamily:"PoppinsBold",
        fontSize:17,
        marginBottom:2,
        color:LABEL_COLOR

    },
    contactinput:{
        marginTop:10,
        marginBottom:10,
       

    }
});

export default ContacsStyles;
