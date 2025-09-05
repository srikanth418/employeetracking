import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from '@react-navigation/native';
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, Text, View } from "react-native";
import CommonStyles from "../../assets/styles/commonstyles";

const TabHeader = (props) => {
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  const router = useRouter();
  const isFocused = useIsFocused();


  useEffect(() => {
    if (!isFocused) {
      setIsMenuVisible(false);
    }
  }, [isFocused]);

  const openmenu = () => {
    if (!isMenuVisible) {
      setIsMenuVisible(true); // show menu first
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // hide menu with animation first, then hide view
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsMenuVisible(false); // hide after animation
      });
    }
  };

  //Logout
  const logout = () => {
    router.replace("/");
  };

  //Profile
  const profile = () => {
    router.push("/(pages)/addprofile");
  };

   //Settings
   const settings = () => {
    router.push("/(pages)/settings");
  };

  return (
    <View style={CommonStyles.header}>
      {/*  ellipsis-vertical */}
      <View style={CommonStyles.headerTitle}>
        
          <>
            <Ionicons
              name="chevron-back-sharp"
              style={{ marginRight: 10 }}
              size={30}
              color="white"
              onPress={() => {
                router.back();
              }}
            />
            <Image
              source={{ uri: props?.image }}
              height={37}
              width={40}
              resizeMode="cover"
              borderRadius={90}
              style={{ marginRight: 10 }}
            />
          </>
    
        <Text style={CommonStyles.headerText}>{props.name}</Text>
        {/* {!props?.isScreen&&<> <Icon
        source="bell"
        color={MD3Colors.error50}
        size={30}
      >
        
      </Icon>
      <Badge style={{position:"relative",marginLeft:-50}}>3</Badge>
      </> } */}
     
    
      </View>
    </View>
  );
};
export default TabHeader;
