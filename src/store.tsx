import React, { createContext, useState } from 'react';

export const AVAILABLE_PAGES = {
  LANDING: 'landing',
  LOGIN: 'login',
  SIGNUP: 'signup',
  PROFILE: 'profile',
};

export const StoreContext = createContext<any>(null);

export default function StoreProvider({ children }: any) {

  const [currentPage, setCurrentPage] = useState(
    AVAILABLE_PAGES.LANDING
  );

  const [profile, setProfile] = useState({
    name: '',
    email: '',
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (

    <StoreContext.Provider
      value={{
        currentPage,
        setCurrentPage,

        profile,
        setProfile,

        isLoggedIn,
        setIsLoggedIn,
      }}
    >
      {children}
    </StoreContext.Provider>

  );
}