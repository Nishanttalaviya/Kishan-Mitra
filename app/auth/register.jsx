import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";

// Input Field Component - defined outside to prevent re-creation on every render
const InputField = ({ label, value, onChangeText, error, isPicker = false, placeholder = "", keyboardType = "default" }) => (
  <View style={styles.inputContainer}>
    {label ? <Text style={styles.label}>{label}</Text> : null}
    <TouchableOpacity activeOpacity={isPicker ? 0.7 : 1} style={styles.inputWrapper}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        editable={true}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
      />
      {isPicker && (
        <Ionicons name="chevron-forward" size={20} color="#333" />
      )}
    </TouchableOpacity>
    <View style={[styles.underline, error && styles.underlineError]} />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

export default function App() {
  const { updateProfile, loading } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [taluka, setTaluka] = useState('');
  const [village, setVillage] = useState('');
  const [address, setAddress] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});

  const handleTextChange = (fieldName, setter, requiredMsg) => (text) => {
    setter(text);
    if (!text.trim()) {
      setErrors(prev => ({ ...prev, [fieldName]: requiredMsg }));
    } else {
      setErrors(prev => ({ ...prev, [fieldName]: null }));
    }
  };

  const handleRegister = async () => {
    let tempErrors = {};
    if (!firstName.trim()) {
      tempErrors.firstName = "નામ દાખલ કરવું ફરજિયાત છે.";
    } else if (firstName.trim().length < 2) {
      tempErrors.firstName = "નામ ઓછામાં ઓછું ૨ અક્ષરનું હોવું જોઈએ.";
    }

    if (!lastName.trim()) {
      tempErrors.lastName = "અટક દાખલ કરવું ફરજિયાત છે.";
    } else if (lastName.trim().length < 2) {
      tempErrors.lastName = "અટક ઓછીમાં ઓછી ૨ અક્ષરની હોવી જોઈએ.";
    }

    if (!mobile.trim()) {
      tempErrors.mobile = "મોબાઈલ નંબર દાખલ કરવો ફરજિયાત છે.";
    } else if (mobile.trim().length < 10) {
      tempErrors.mobile = "મોબાઈલ નંબર ઓછામાં ઓછો ૧૦ અંકોનો હોવો જોઈએ.";
    }

    if (!stateName.trim()) {
      tempErrors.stateName = "રાજ્ય પસંદ કરવું/દાખલ કરવું ફરજિયાત છે.";
    } else if (stateName.trim().length < 2) {
      tempErrors.stateName = "રાજ્યનું નામ ઓછામાં ઓછું ૨ અક્ષરનું હોવું જોઈએ.";
    }

    if (!district.trim()) {
      tempErrors.district = "જીલ્લો પસંદ કરવો/દાખલ કરવો ફરજિયાત છે.";
    } else if (district.trim().length < 2) {
      tempErrors.district = "જીલ્લાનું નામ ઓછામાં ઓછું ૨ અક્ષરનું હોવું જોઈએ.";
    }

    if (!taluka.trim()) {
      tempErrors.taluka = "તાલુકા પસંદ કરવો/દાખલ કરવું ફરજિયાત છે.";
    } else if (taluka.trim().length < 2) {
      tempErrors.taluka = "તાલુકાનું નામ ઓછામાં ઓછું ૨ અક્ષરનું હોવું જોઈએ.";
    }

    if (!village.trim()) {
      tempErrors.village = "ગામ પસંદ કરવું/દાખલ કરવું ફરજિયાત છે.";
    } else if (village.trim().length < 2) {
      tempErrors.village = "ગામનું નામ ઓછામાં ઓછું ૨ અક્ષરનું હોવું જોઈએ.";
    }

    if (!address.trim()) {
      tempErrors.address = "સરનામું દાખલ કરવું ફરજિયાત છે.";
    } else if (address.trim().length < 4) {
      tempErrors.address = "સરનામું ઓછામાં ઓછું ૪ અક્ષરનું હોવું જોઈએ.";
    }

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length > 0) {
      Alert.alert("ભૂલ", "કૃપા કરીને બધી વિગતો યોગ્ય રીતે ભરો.");
      return;
    }

    if (!agree) {
      Alert.alert("ભૂલ", "કૃપા કરીને નિયમો અને શરતો સ્વીકારો.");
      return;
    }

    const profileData = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      mobile_no: mobile.trim(),
      state: stateName.trim(),
      district: district.trim(),
      taluka: taluka.trim(),
      village: village.trim(),
      address: address.trim(),
    };

    const data = await updateProfile(profileData);

    if (data && data.status) {
      router.push("/auth/condition");
    } else {
      Alert.alert("ભૂલ", data?.msg || "પ્રોફાઇલ અપડેટ કરવામાં નિષ્ફળ.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E7F2E4" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>નોંધણી</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* અગાઉના ફિલ્ડ્સ */}
        <InputField label="નામ" value={firstName} onChangeText={handleTextChange('firstName', setFirstName, "નામ દાખલ કરવું ફરજિયાત છે.")} placeholder="નામ દાખલ કરો" error={errors.firstName} />
        <InputField label="અટક" value={lastName} onChangeText={handleTextChange('lastName', setLastName, "અટક દાખલ કરવું ફરજિયાત છે.")} placeholder="અટક દાખલ કરો" error={errors.lastName} />
        <InputField label="મોબાઈલ નંબર" value={mobile} onChangeText={handleTextChange('mobile', setMobile, "મોબાઈલ નંબર દાખલ કરવો ફરજિયાત છે.")} placeholder="મોબાઈલ નંબર દાખલ કરો" keyboardType="phone-pad" error={errors.mobile} />
        <InputField label="રાજ્ય" value={stateName} onChangeText={handleTextChange('stateName', setStateName, "રાજ્ય પસંદ કરવું/દાખલ કરવું ફરજિયાત છે.")} placeholder="રાજ્ય દાખલ કરો" isPicker={true} error={errors.stateName} />
        <InputField label="જીલ્લો" value={district} onChangeText={handleTextChange('district', setDistrict, "જીલ્લો પસંદ કરવો/દાખલ કરવો ફરજિયાત છે.")} placeholder="જીલ્લો દાખલ કરો" isPicker={true} error={errors.district} />

        {/* નવા ઉમેરાયેલા ફિલ્ડ્સ (બીજા ફોટા મુજબ) */}
        <InputField label="તાલુકા" value={taluka} onChangeText={handleTextChange('taluka', setTaluka, "તાલુકા પસંદ કરવો/દાખલ કરવું ફરજિયાત છે.")} placeholder="તાલુકા દાખલ કરો" isPicker={true} error={errors.taluka} />
        <InputField label="ગામ" value={village} onChangeText={handleTextChange('village', setVillage, "ગામ પસંદ કરવું/દાખલ કરવું ફરજિયાત છે.")} placeholder="ગામ દાખલ કરો" isPicker={true} error={errors.village} />
        <InputField label="સરનામું" value={address} onChangeText={handleTextChange('address', setAddress, "સરનામું દાખલ કરવું ફરજિયાત છે.")} placeholder="સરનામું દાખલ કરો" error={errors.address} />

        {/* Terms and Conditions Section */}
        <View style={styles.checkboxSection}>
          <TouchableOpacity
            style={[styles.checkbox, agree && styles.checkboxChecked]}
            onPress={() => setAgree(!agree)}
          >
            {agree && <Ionicons name="checkmark" size={16} color="white" />}
          </TouchableOpacity>
          <Text style={styles.checkboxText}>
            હું તમામ નિયમો અને શરતોને પાલનકર્તા છું.
          </Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.linkText}>
            નિયમો અને શરતો વાંચવા માટે અહીં ક્લિક કરો.
          </Text>
        </TouchableOpacity>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#005843" />
          ) : (
            <Text style={styles.submitButtonText}>નોંધણી</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#E7F2E4',
    paddingTop: 15,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#005843',
    fontSize: 22,
    fontWeight: 'bold',
  },

  scrollContent: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    color: '#888',
    fontSize: 16,
    marginBottom: 5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    fontSize: 18,
    color: '#000',
    paddingVertical: 5,
    flex: 1,
  },
  underline: {
    height: 1,
    backgroundColor: '#ccc',
    marginTop: 2,
  },
  underlineError: {
    backgroundColor: '#D32F2F',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
  },
  checkboxSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#777',
    borderRadius: 3,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#005843',
    borderColor: '#005843',
  },
  checkboxText: {
    color: '#E53935', // લાલ રંગ જેવો ફોટામાં છે
    fontSize: 14,
    fontWeight: '500',
  },
  linkText: {
    color: '#FF5722', // ઓરેન્જ રંગ જેવો ફોટામાં છે
    marginTop: 15,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'left',
  },
  submitButton: {
    backgroundColor: '#E7F2E4',
    padding: 15,
    borderRadius: 5,
    marginTop: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  submitButtonText: {
    color: '#005843',
    fontSize: 18,
    fontWeight: 'bold',
  },
});