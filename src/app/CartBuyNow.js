import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function CartBuyNow({
  totalPrice,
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
          fontSize: 22,
        }}
      >
        Total Amount
      </Text>

      <Text
        style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: 'green',
        }}
      >
        ₹{totalPrice.toFixed(2)}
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