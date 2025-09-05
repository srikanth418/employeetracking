import { Ionicons } from "@expo/vector-icons";
import { React } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRouter } from "expo-router";

const {width,height} = Dimensions.get("window")
const Punch=()=>{
    const router = useRouter();
  
    return <SafeAreaView style={{flex:1}} >
        <View style={styles.container}>
            <View style={{display:"flex",flexDirection:"row",borderBottomColor:"grey",borderBottomWidth:1}}>
            <Ionicons
              name="chevron-back-sharp"
              style={{ marginRight: 10 }}
              size={30}
              color="black"
              onPress={() => {
                router.back();
              }}
            />
            <Text  style={{ marginRight: 50,marginTop:5 ,fontSize:19}}>Punch In/Out</Text>
            </View>
            <View style={styles.Punch}>
                <Text>Time</Text>
                <Text style={{color:"red"}}> {new Date().toLocaleDateString()+" "+new Date().toLocaleTimeString()}</Text>
       
            </View>
            <TouchableOpacity style={styles.btn}>
                <Text style={{color:"white",fontSize:16}}>Punch In</Text>
            </TouchableOpacity>
           
       </View>
    </SafeAreaView>
}

export default Punch;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:"white",
      padding:10
     
     
    },
    btn:{
        margin:10,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"blue",
        padding:20,
        borderRadius:10,
        width:width-220,
        alignSelf:"center"
    },
    option: {
        margin:5,
        height:150,
        width:150,
        borderColor:"grey",
        borderWidth:1,
        justifyContent:"center",
        alignContent:"center",
        borderRadius:10
    },
    title: {
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 20,
      textAlign: "center",
    },
    Punch:{
        display:"flex",
        flexDirection:"row",
        justifyContent:"space-around",
        marginTop:20,
        padding:10
    }

  });