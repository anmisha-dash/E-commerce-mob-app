import { View, Text, TouchableOpacity } from 'react-native';

export default function Profile({ setPage , user }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        My Profile
      </Text>

      <Text style={{ fontSize: 20 }}>
        Name:  {user?.name}
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginTop: 10,
        }}
      >
        Email: {user?.email}
      </Text>

      <TouchableOpacity
        onPress={() => setPage('home')}
        style={{
          backgroundColor: '#081B45',
          padding: 15,
          borderRadius: 20,
          marginTop: 30,
        }}
      >
        <Text
          style={{
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          Back to Home
        </Text>
      </TouchableOpacity>

    </View>
  );
}