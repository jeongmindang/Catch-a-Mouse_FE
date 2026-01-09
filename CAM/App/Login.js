import React, { useEffect } from 'react';
import { View, Text, StyleSheet,TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Login = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Main');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.body}>
      <View style={styles.top_container2}>
        <Text style={styles.pagename}>L O G I N</Text>
      </View>
      <View style={styles.login_container}>
        <TouchableOpacity style={styles.buttonKakao}>
          <Text style={styles.buttonText}>KAKAO TALK으로 로그인 하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#fff',
  },
  top_container2: {
    marginTop: '45%',
    textAlign: 'center',
    alignItems: 'center',
  },
  pagename: {
    fontWeight: 'bold',
    fontSize: 40,
  },
  login_container: {
    marginTop: '20%',
    textAlign: 'center',
    marginLeft: '5%',
    marginRight: '5%',
    alignItems: 'center',
  },
  buttonKakao: {
    fontWeight: 'bold',
    fontSize: 15,
    width: '100%',
    height: 60,
    backgroundColor: '#FAE100',
    color: 'white',
    borderRadius: 0,
    borderWidth: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#371D1E',
    fontWeight: 'bold',
    fontSize: 20,
  }
});

export default Login;