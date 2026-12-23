import { StyleSheet, View, Text,TouchableOpacity, Alert ,Image} from 'react-native';
import { useUser } from '../context/UserContext';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../constants/theme';
import { Feather } from '@expo/vector-icons';
import {useState} from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
export default function MoriHeader({username, profileImage}) {
    const { userData, loading } = useUser();
    const navigation =useNavigation();
    const [isMenuOpen,setIsMenuOpen]= useState(false);

    const toggleMenu =()=>{
        setIsMenuOpen(!isMenuOpen);
    }
    const goToProfile=()=>{
        setIsMenuOpen(false);
        navigation.navigate('Profile');
    }
      const handleLogout = () => {
    setIsMenuOpen(false);
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut(auth);

              navigation.getParent()?.getParent()?.reset({
                index: 0,
                routes: [{ name: 'Auth' }],
              });
            } catch (error) {
              Alert.alert('Error', 'Unable to log out. Please try again.');
            }
          },
        },
      ]
    );
  };
    return (
        <View style={styles.headerContainer}>
            <View style={styles.solidLine} />

            <View style={styles.textContainer}>
                <Text style={styles.moriHeaderTitle}>MORI</Text>
                <TouchableOpacity style={styles.moriHeaderTitle} onPress={toggleMenu}>
                    <Text style={styles.username}>{userData?.username|| ':'}</Text>
                    <Image           source={
            userData?.photoURL
              ? { uri: userData.photoURL }
              : require('../../assets/melody.jpg')
          }
          style={styles.userImage}></Image>
            </TouchableOpacity>
            {isMenuOpen &&(
                <View style={styles.menuContainer}>
                    <TouchableOpacity onPress={goToProfile} style={styles.menuItem}><Feather name="user" size={16} color="#000" /><Text style={styles.menuText}>PROFILE</Text></TouchableOpacity>
                    <TouchableOpacity onPress={handleLogout} style={styles.menuItem}><Feather name="log-out" size={18}  /><Text style={styles.menuText}>LOGOUT</Text></TouchableOpacity>


                </View>
            )}
            </View>

            <View style={styles.dottedLine}></View>

        </View>
    );
}

const styles = StyleSheet.create({
    username:{
        fontFamily:theme.fonts.bold,
        paddingRight:5,
    },
    userImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#020202',
},
    menuContainer:{
        
        justifyContent:'flex-end',
        alignItems:'flex-end',
        zIndex:10,
        position: 'absolute',
        top: 42, 
        right: 15, 
        zIndex: 10,
        elevation: 10,
 backgroundColor:theme.profile.background,
    },
    menuItem:{
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#000',
        width: 110,
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        paddingVertical: 8,
        paddingHorizontal: 10,
        fontFamily:theme.fonts.bold,
    },
    menuText:{
        textAlign:'right',

    },
    headerContainer: {
        width: '100%',
        flexDirection: "column",
        zIndex: 10,
    },
    solidLine: {
        borderBottomWidth: 2,
        borderColor: '#000',
        marginBottom: 6,
        width: '100%',
    },
    dottedLine: {
        borderBottomWidth: 2,
        borderColor: '#000',
        marginBottom: 6,
        borderStyle: 'dotted',
        width: '100%',
    },
    textContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        fontFamily: theme.fonts.regular,
    },
    moriHeaderTitle: {
        fontFamily: theme.fonts.bold,
        letterSpacing: 2,
        fontSize: 20,
        paddingHorizontal: 20,
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        padding:5,
    },
}
)