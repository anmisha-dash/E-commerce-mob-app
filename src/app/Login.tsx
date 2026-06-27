import { View, Text } from 'react-native';
import { useState } from 'react';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function Login({ setPage,setUser, }) { 

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {

  setUser({
    name: email.split('@')[0],
    email: email,
  });

  setPage('home');
}

  return (

    <View
      style={{
        flex: 1,
        backgroundColor: '#EAF4FF',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >

      <View
        style={{
          width: 280,
          height: 280,
          borderRadius: 140,
          backgroundColor: '#4A90E2',
          position: 'absolute',
          top: -100,
          right: -70,
        }}
      />

      <View
        style={{
          width: 220,
          height: 220,
          borderRadius: 110,
          backgroundColor: '#2F6FB6',
          position: 'absolute',
          bottom: -80,
          left: -60,
        }}
      />

      <View
        style={{
          width: 340,
          backgroundColor: 'white',
          borderRadius: 35,
          padding: 30,
          elevation: 10,
        }}
      >

        <Text
          style={{
            fontSize: 34,
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#0A5AA1',
            marginBottom: 25,
          }}
        >
          Login
        </Text>

        <CustomInput
          placeholder="Enter Email"
          value={email}
          onChange={setEmail}
          variant="secondary"
        />

        <CustomInput
          placeholder="Enter Password"
          value={password}
          onChange={setPassword}
          secureTextEntry={true}
          variant="primary"
        />

        <CustomButton
          label="Login"
          onClick={handleLogin}
          variant="primary"
        />

      </View>
      <Text
  onPress={() => setPage('SignUp')}
  style={{
    textAlign: 'center',
    marginTop: 20,
    color: '#2F6FB6',
    fontWeight: 'bold',
  }}
>
  Don't have an account? Signup
</Text>

    </View>
  );
}
