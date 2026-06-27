import {
  useReducer,
} from 'react';

import {
  ProductContext,
} from './ProductContext';

const initialState = {
  cartItems: [],
};

function cartReducer(
  state,
  action
) {

  switch (action.type) {

    case 'ADD_TO_CART':

      return {
        ...state,
        cartItems: [
          ...state.cartItems,
          action.payload,
        ],
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (_, index) => index !== action.payload
        ),
      };

    default:
      return state;
  }
}

export default function ProductProvider({
  children,
}) {

  const [state, dispatch] =
    useReducer(
      cartReducer,
      initialState
    );

  return (
    <ProductContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}