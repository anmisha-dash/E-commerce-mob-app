import { Text, TouchableOpacity, View } from 'react-native';

export default function BuyNow({
  product,
  setPage,
}) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: 'bold',
        }}
      >
        🎉 Order Placed
      </Text>

      <Text
        style={{
          marginTop: 20,
          fontSize: 20,
        }}
      >
        {product.title}
      </Text>

      <Text
        style={{
          fontSize: 22,
          color: 'green',
          fontWeight: 'bold',
        }}
      >
        ₹{product.price}
      </Text>

      <TouchableOpacity
        onPress={() => setPage('home')}
        style={{
          backgroundColor: '#081B45',
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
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