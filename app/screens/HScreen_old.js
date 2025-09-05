import { React } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRouter } from "expo-router";

const Home=()=>{
    const router = useRouter();
    const punch=()=>{
        console.log("::::::punch");
        router.push("/(pages)/Punch")
    }
    const camera=()=>{
      console.log("::::::punch");
      router.push("/(pages)/Camera")
  }
  const fireStr=()=>{
    console.log("::::::punch");
    router.push("/(pages)/usercrud")
}
    return <SafeAreaView style={{flex:1}} >
        <View style={styles.container}>
            <View style={styles.option} onPress={()=>punch()}>
            <Text style={{color:"red"}} onPress={()=>punch()}>  Punch in/out</Text>
           

       
            </View>
            <View style={styles.option} onPress={()=>camera()}>
            <Text style={{color:"red"}} onPress={()=>camera()}> Camera</Text>
            </View>
            <View style={styles.option} onPress={()=>fireStr()}>
            <Text style={{color:"red"}} onPress={()=>fireStr()}> fireStore</Text>
            </View>
       </View>
    </SafeAreaView>
}

export default Home;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:"white",
     
     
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

  });