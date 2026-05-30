import React, {
  createContext,
  useContext,
  useState,
} from "react";

import api from "../config/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [loading, setLoading] = useState(false);

  // LOGIN / SEND OTP
  const loginUser = async (phone) => {

    try {

      setLoading(true);

      const response = await api.post(
        "/auth/registerUser",
        {
          mobile_no: phone,
        }
      );

      return response.data;

    } catch (error) {

      console.log(
        error.response?.data || error.message
      );

    } finally {

      setLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async (phone, otp) => {

    try {

      setLoading(true);

      const response = await api.post(
        "/auth/registerUser",
        {
          mobile_no: phone,
          otp: otp,
        }
      );

      return response.data;

    } catch (error) {

      console.log(
        error.response?.data || error.message
      );

    } finally {

      setLoading(false);
    }
  };

  // UPDATE PROFILE (Register Page)
  const updateProfile = async (profileData) => {

    try {

      setLoading(true);

      const response = await api.post(
        "/users/updateprofile",
        profileData
      );

      return response.data;

    } catch (error) {

      console.log(
        error.response?.data || error.message
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        loginUser,
        verifyOtp,
        updateProfile,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};