import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import Login from './Login';
import Profile from './Profile';
import Signup from './SignUp';
//import { useReducer } from 'react';
import { useContext } from 'react';
import BuyNow from './BuyNow';
import Cart from './Cart';
import CartBuyNow from './CartBuyNow';
import ProductProvider from './context/ProductProvider';

import {
  ProductContext,
} from './context/ProductContext';


function HomeContent() {

  const [page, setPage] = useState('Login');
  //const [page, setPage] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const {
    state,
    dispatch,
  } = useContext(ProductContext);
  const [user, setUser] = useState({
    name: '',
    email: '',
  });



  useEffect(() => {

    fetch('https://dummyjson.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  if (page === 'Login') {
    return (
      <Login
        setPage={setPage}
        setUser={setUser}
      />
    );
  }

  if (page === 'SignUp') {
    return <Signup setPage={setPage}
      setUser={setUser}
    />;
  }

  if (page === 'profile') {
    return <Profile setPage={setPage}
      user={user} />;

  }
  if (page === 'cart') {
    return (
      <Cart
        setPage={setPage}
      />
    );
  }
  if (page === 'buyNow') {
    return (
      <BuyNow
        product={selectedProduct}
        setPage={setPage}
      />
    );
  }
  if (page === 'cartBuyNow') {
  return (
    <CartBuyNow
      totalPrice={
        state.cartItems.reduce(
          (total, item) =>
            total + item.price,
          0
        )
      }
      setPage={setPage}
    />
  );
}


  return (

    <FlatList
      data={products}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}

      ListHeaderComponent={
        <View
          style={{
            padding: 20,
            backgroundColor: '#F8FAFC',
          }}
        >

          {/* Welcome */}
          <Text
            style={{
              color: 'Purple',
              fontSize: 22,
              marginTop: 30,
            }}
          >

          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
            }}
          >

            <View>
              <Text
                style={{
                  color: '#0b317d',
                  fontSize: 20,
                }}
              >
                Welcome, {user.name}
              </Text>

              <Text
                style={{
                  fontSize: 32,
                  fontWeight: 'bold',
                }}
              >
                Discover Products
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <TouchableOpacity
                onPress={() => setPage('cart')}
                style={{
                  backgroundColor: '#081B45',
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 15,
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                  }}
                >
                  🛒 {state.cartItems.length}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setPage('cart')}
              ></TouchableOpacity>

              <TouchableOpacity
                onPress={() => setPage('profile')}
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 22,
                  backgroundColor: '#081B45',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontSize: 20,
                  }}
                >
                  👤
                </Text>
              </TouchableOpacity>

            </View>

          </View>

          {/* Login Signup Buttons
          <View
            style={{
              flexDirection: 'row',
              gap: 10,
              marginTop: 20,
            }}
          >

            <TouchableOpacity
              onPress={() => setPage('login')}
              style={{
                flex: 1,
                backgroundColor: '#081B45',
                padding: 15,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  color: 'white',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}
              >
                Login
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setPage('signup')}
              style={{
                flex: 1,
                backgroundColor: '#3A86FF',
                padding: 15,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  color: 'white',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}
              >
                Signup
              </Text>
            </TouchableOpacity>

          </View> */}

          {/* Search */}
          <TextInput
            placeholder="Search Products"
            style={{
              backgroundColor: 'white',
              marginTop: 20,
              padding: 15,
              borderRadius: 20,
              fontSize: 16,
            }}
          />

          {/* Flash Sale */}
          <View
            style={{
              backgroundColor: '#081B45',
              borderRadius: 30,
              padding: 25,
              marginTop: 20,
            }}
          >

            <Text
              style={{
                color: 'white',
                fontSize: 30,
                fontWeight: 'bold',
              }}
            >
              Flash Sale
            </Text>

            <Text
              style={{
                color: '#D9D9D9',
                marginTop: 10,
                fontSize: 16,
              }}
            >
              Grab top tier products up to 70% OFF
            </Text>

            <TouchableOpacity
              style={{
                backgroundColor: 'white',
                marginTop: 20,
                alignSelf: 'flex-start',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  fontWeight: 'bold',
                }}
              >
                Shop Now
              </Text>
            </TouchableOpacity>

          </View>

          {/* Categories */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginTop: 20,
            }}
          >

            <TouchableOpacity
              style={{
                backgroundColor: '#081B45',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 20,
                marginRight: 10,
              }}
            >
              <Text style={{ color: 'white' }}>All</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: 'white',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 20,
                marginRight: 10,
              }}
            >
              <Text>Beauty</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: 'white',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 20,
                marginRight: 10,
              }}
            >
              <Text>Fragrances</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: 'white',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 20,
              }}
            >
              <Text>Groceries</Text>
            </TouchableOpacity>

          </ScrollView>

          {/* Popular Products */}
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              marginTop: 25,
            }}
          >
            Popular Products
          </Text>

        </View>
      }

      columnWrapperStyle={{
        justifyContent: 'space-between',
        paddingHorizontal: 15,
      }}

      renderItem={({ item }) => (

        <View
          style={{
            width: '48%',
            backgroundColor: 'white',
            borderRadius: 20,
            marginBottom: 15,
            padding: 10,
            elevation: 4,
          }}
        >

          <Image
            source={{ uri: item.thumbnail }}
            style={{
              width: '100%',
              height: 130,
              borderRadius: 15,
              resizeMode: 'contain',
            }}
          />

          <Text
            numberOfLines={1}
            style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}
          >
            {item.title}
          </Text>

          <Text
            style={{
              color: '#777',
              marginTop: 5,
            }}
          >
            ⭐ {item.rating}
          </Text>

          <View
            style={{
              marginTop: 10,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                marginBottom: 8,
              }}
            >
              ₹{item.price}
            </Text>
            

            <View
  style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  }}
>

  <TouchableOpacity
    onPress={() =>
      dispatch({
        type: 'ADD_TO_CART',
        payload: item,
      })
    }
    style={{
      backgroundColor: '#081B45',
      paddingVertical: 10,
      borderRadius: 10,
      flex: 1,
      marginRight: 5,
      alignItems: 'center',
    }}
  >
    <Text
      style={{
        color: 'white',
        fontWeight: 'bold',
      }}
    >
      🛒 Cart
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    onPress={() => {
      setSelectedProduct(item);
      setPage('buyNow');
    }}
    style={{
      backgroundColor: '#16A34A',
      paddingVertical: 10,
      borderRadius: 10,
      flex: 1,
      marginLeft: 5,
      alignItems: 'center',
    }}
  >
    <Text
      style={{
        color: 'white',
        fontWeight: 'bold',
      }}
    >
      Buy Now
    </Text>
  </TouchableOpacity>

</View>
</View>
</View>

)}
/>
);
}

   

export default function Home() {
  return (
    <ProductProvider>
      <HomeContent />
    </ProductProvider>
  );
}
