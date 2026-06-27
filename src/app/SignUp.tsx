import { View, Text } from 'react-native';
import { useState } from 'react';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function Signup({ setPage,setUser }) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSignup() {

    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Password:', password);
    setUser({
      name,
      email,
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
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: '#4A90E2',
          position: 'absolute',
          top: -120,
          right: -80,
        }}
      />

      <View
        style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: '#734fde21',
          position: 'absolute',
          top: 150,
          left: -20,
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
            marginBottom: 8,
          }}
        >
          Create Account
        </Text>

        <Text
          style={{
            textAlign: 'center',
            color: 'gray',
            marginBottom: 25,
          }}
        >
          Create your account to continue
        </Text>

        <CustomInput
          placeholder="Enter Name"
          value={name}
          onChange={setName}
          variant="secondary"
        />

        <CustomInput
          placeholder="Enter Email"
          value={email}
          onChange={setEmail}
          variant="primary"
        />

        <CustomInput
          placeholder="Enter Password"
          value={password}
          onChange={setPassword}
          secureTextEntry={true}
          variant="secondary"
        />

        <CustomButton
          label="Signup"
          onClick={handleSignup}
          variant="primary"
        />

      </View>
      <Text
        onPress={() => setPage('Login')}
        style={{
          textAlign: 'center',
          marginTop: 20,
          color: '#2F6FB6',
          fontWeight: 'bold',
        }}
      >
        Already have an account? Login
      </Text>

    </View>
  );
}
