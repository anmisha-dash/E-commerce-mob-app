import { useContext } from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { ProductContext, } from './context/ProductContext';

export default function Cart({
  setPage,
}) {

  const { state, dispatch } =
    useContext(ProductContext);

  const cartItems =
    state.cartItems;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );
  if (cartItems.length === 0) {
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
            fontSize: 24,
            fontWeight: 'bold',
          }}
        >
          🛒 Cart is Empty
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
            Go Shopping
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: '#F8FAFC',
      }}
    >

      {/* Header */}
      <Text
        style={{
          fontSize: 36,
          fontWeight: 'bold',
          marginBottom: 25,
          color: '#081B45',
        }}
      >
        My Cart
      </Text>

      {/* Back Button */}
      <TouchableOpacity
        onPress={() => setPage('home')}
        style={{
          backgroundColor: '#081B45',
          padding: 15,
          borderRadius: 15,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: 'white',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 16,
          }}
        >
          ← Back to Home
        </Text>
      </TouchableOpacity>


      {/* Products */}
      <FlatList
        data={cartItems}
        keyExtractor={(item, index) =>
          index.toString()
        }
        renderItem={({ item, index }) => (
          <View
            style={{
              backgroundColor: 'white',
              padding: 20,
              borderRadius: 20,
              marginBottom: 15,
              elevation: 5,
            }}
          >

            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#081B45',
                lineHeight: 30,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#16A34A',
                marginTop: 10,
              }}
            >
              ₹{item.price}
            </Text>
            <TouchableOpacity
              onPress={() =>
                dispatch({
                  type: 'REMOVE_FROM_CART',
                  payload: index,
                })
              }
              style={{
                backgroundColor: '#030000',
                padding: 10,
                borderRadius: 10,
                marginTop: 10,
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                }}
              >
                🗑️ Remove
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />
      <TouchableOpacity
        onPress={() => setPage('cartBuyNow')}
        style={{
          backgroundColor: '#16A34A',
          padding: 15,
          borderRadius: 15,
          marginTop: 10,
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            color: 'white',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 18,
          }}
        >
          🛍️ Buy All Items
        </Text>
      </TouchableOpacity>

      {/* Total */}
      <View
        style={{
          backgroundColor: '#081B45',
          padding: 20,
          borderRadius: 20,
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
          }}
        >
          Total: ₹{totalPrice.toFixed(2)}
        </Text>
      </View>

    </View>
  );
}