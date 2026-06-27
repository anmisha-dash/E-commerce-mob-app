import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function Counter() {

  const [count, setCount] = useState(0);

  const renderCount = useRef(0);

  renderCount.current++;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >

      <Text
        style={{
          fontSize: 30,
          fontWeight: 'bold',
        }}
      >
        Count: {count}
      </Text>

      <Text
        style={{
          fontSize: 22,
          marginTop: 20,
        }}
      >
        Renders: {renderCount.current}
      </Text>

      <TouchableOpacity
        onPress={() => setCount(count + 1)}
        style={{
          backgroundColor: '#7b4334',
          padding: 15,
          borderRadius: 15,
          marginTop: 20,
        }}
      >
        <Text style={{ color: 'white' }}>
          Increment
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setCount(count - 1)}
        style={{
          backgroundColor: '#45572ce6',
          padding: 15,
          borderRadius: 15,
          marginTop: 10,
        }}
      >
        <Text style={{ color: 'white' }}>
          Decrement
        </Text>
      </TouchableOpacity>

    </View>
  );
}