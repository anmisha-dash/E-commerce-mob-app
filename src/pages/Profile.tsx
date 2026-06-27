import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import {
  StoreContext,
  AVAILABLE_PAGES,
} from '../store';

export default function Profile() {

  const {
    profile,
    setCurrentPage,
  } = useContext(StoreContext);

  return (

    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EAF4FF',
      }}
    >

      <Text
        style={{
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        Profile
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginBottom: 10,
        }}
      >
        Name: {profile.name}
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginBottom: 30,
        }}
      >
        Email: {profile.email}
      </Text>

      <TouchableOpacity
        onPress={() =>
          setCurrentPage(
            AVAILABLE_PAGES.LANDING
          )
        }
        style={{
          backgroundColor: '#0F766E',
          padding: 15,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          Back
        </Text>
      </TouchableOpacity>

    </View>

  );
}