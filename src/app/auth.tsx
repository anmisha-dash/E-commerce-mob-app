import { View, Text } from 'react-native';
import { useState } from 'react';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function Auth() {

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    console.log('Login');
    console.log(email);
    console.log(password);
  }

  function handleSignup() {
    console.log('Signup');
    console.log(name);
    console.log(email);
    console.log(password);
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

      {/* Top Circle */}
      <View
        style={{
          width: 250,
          height: 250,
          borderRadius: 125,
          backgroundColor: '#4A90E2',
          position: 'absolute',
          top: -80,
          right: -50,
        }}
      />

      {/* Bottom Circle */}
      <View
        style={{
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: '#2F6FB6',
          position: 'absolute',
          bottom: -60,
          left: -40,
        }}
      />

      <View
        style={{
          width: 340,
          backgroundColor: 'white',
          borderRadius: 30,
          padding: 25,
          elevation: 10,
        }}
      >

        {
          isLogin ? (

            <>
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
                label="Login"
                onClick={handleLogin}
                variant="primary"
              />

              <Text
                onPress={() => setIsLogin(false)}
                style={{
                  textAlign: 'center',
                  marginTop: 20,
                  color: '#2F6FB6',
                  fontWeight: 'bold',
                }}
              >
                Don't have an account? Signup
              </Text>
            </>

          ) : (

            <>
              <Text
                style={{
                  fontSize: 34,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  color: '#0A5AA1',
                  marginBottom: 25,
                }}
              >
                Signup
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
                variant="secondary"
              />

              <Text
                onPress={() => setIsLogin(true)}
                style={{
                  textAlign: 'center',
                  marginTop: 20,
                  color: '#2F6FB6',
                  fontWeight: 'bold',
                }}
              >
                Already have an account? Login
              </Text>
            </>

          )
        }

      </View>

    </View>
  );
}