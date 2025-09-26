// src/screens/FormScreen.js
import React, { useState } from 'react';
import {
  View,
  Button,
  TextInput,
  StyleSheet,
  Text,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { WebView } from 'react-native-webview';
import { Picker } from '@react-native-picker/picker';

const validationSchema = Yup.object().shape({
  merchantId: Yup.string().required('Merchant Code is required'),
  uniqueRefNo: Yup.string().required('Unique Ref No is required'),
  amount: Yup.number().required('Amount is required'),
  currency: Yup.string().required('Currency is required'),
  //returnUrl: Yup.string().url('Invalid URL').required('Return URL is required'),
});


const createOrderApi = async (formData) => {
  try {
    const response = await axios.post(
      'https://d289920b354f.ngrok-free.app/v1/orders/create',
      formData,
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': 'hari',
          'Authorization': 'Bearer eyJhbGciOiJSUzI1NiJ9.eyJtZXJjaGFudENvZGUiOiJoYXJpIiwibWVyY2hhbnRJZCI6IjIiLCJzdWIiOiIyIiwiaWF0IjoxNzU4NTQwOTMxLCJleHAiOjE3NjU3NDA5MzF9.DrcOZ7_UEGn6eJFcCBGzLJjMdhZD3Pmh4i-r7qVeNXZOggUE0eFLaohhOE7iEVsPNTfJcbsqnf4APpoIF6r2XU3_OuGiMqLE8uwtJcXdJqdmXC1zvq09bz3N_jiRn_N1QbrVWbqPEWywnjE57JvPMo-e_2vdrZf01Pau2pk173S0R2kNa0syfCZ5aE8FJuv71YFPtFbFiTOlZFVoolUKREDhAQRTnDmyCiNEZEi4PYkXQNFcMesq8nyAGdjn5ZsCI7LK1Z4ZHi9VWp7-eqtQOons8P_bBj8YxqhMFtZ6-KJK6yj5cCFQk2XDXwnaRuCBOROkBXTHdszCesXN0Osjug',
        },
      }
    );
    console.log('response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating order:', error.response?.data || error.message);
    throw error;
  }
};

const FormScreen = () => {
  const [webUrl, setWebUrl] = useState('');

  console.log('webUrl====>:', webUrl);
  const mutation = useMutation(createOrderApi, {
    onSuccess: (data) => {
      setWebUrl(`https://d289920b354f.ngrok-free.app${data?.redirectUrl}`);
    },
    onError: (error) => {
      console.log('Error:', error);
      alert('Something went wrong!');
    },
  });

  if (webUrl) {
    return <WebView source={{ uri: webUrl }} style={{ flex: 1 }} />;
  }

  return (  
    <>
    <Formik
      initialValues={{
        merchantId: '1',
        uniqueRefNo: '8',
        amount: '500',
        currency: 'INR',
        //returnUrl: 'https://localhost:8081/callback',
        returnUrl: 'https://www.google.com/',
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log('Form values:', values);
        mutation.mutate(values);
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => (
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Create New Order</Text>

          {/* Merchant Code */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Merchant Code</Text>
            <TextInput
              placeholder="Enter Merchant Code"
              placeholderTextColor="#ccc"
              style={styles.input}
              onChangeText={handleChange('merchantId')}
              onBlur={handleBlur('merchantId')}
              value={values.merchantId}
            />
            {touched.merchantId && errors.merchantId && (
              <Text style={styles.error}>{errors.merchantId}</Text>
            )}
          </View>

          {/* Unique Ref No */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Unique Ref No</Text>
            <TextInput
              placeholder="Enter Unique Ref No"
              placeholderTextColor="#ccc"
              style={styles.input}
              onChangeText={handleChange('uniqueRefNo')}
              onBlur={handleBlur('uniqueRefNo')}
              value={values.uniqueRefNo}
            />
            {touched.uniqueRefNo && errors.uniqueRefNo && (
              <Text style={styles.error}>{errors.uniqueRefNo}</Text>
            )}
          </View>

          {/* Amount */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Amount</Text>
            <TextInput
              placeholder="Enter Amount"
              placeholderTextColor="#ccc"
              style={styles.input}
              keyboardType="numeric"
              onChangeText={handleChange('amount')}
              onBlur={handleBlur('amount')}
              value={values.amount}
            />
            {touched.amount && errors.amount && (
              <Text style={styles.error}>{errors.amount}</Text>
            )}
          </View>

          {/* Currency Dropdown */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Currency</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={values.currency}
                style={styles.picker}

                onValueChange={(itemValue) => setFieldValue('currency', itemValue)}
              >
                <Picker.Item label="INR (₹)" value="INR" />
                <Picker.Item label="USD ($)" value="USD" />
                <Picker.Item label="EUR (€)" value="EUR" />
              </Picker>
            </View>
            {touched.currency && errors.currency && (
              <Text style={styles.error}>{errors.currency}</Text>
            )}
          </View>

          {/* Return URL */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Return URL</Text>
            <TextInput
              placeholder="https://example.com"
              style={styles.input}
              placeholderTextColor="#ccc"
              onChangeText={handleChange('returnUrl')}
              onBlur={handleBlur('returnUrl')}
              value={values.returnUrl}
            />
            {touched.returnUrl && errors.returnUrl && (
              <Text style={styles.error}>{errors.returnUrl}</Text>
            )}
          </View>

          {/* Submit Button */}
          {mutation.isLoading ? (
            <ActivityIndicator size="large" color="#007AFF" />
          ) : (
            <Button style={styles.button} title="Create Order" onPress={handleSubmit} />
          )}
        </ScrollView>
      )}
    </Formik>
     {/*<View style={{ flex: 1 }}>
      {!webUrl ? (
        <View style={styles.center}>
          <Button
            title="Open Dummy WebView"
            onPress={() => setWebUrl('https://example.com')}
          />
        </View>
      ) : (
        <WebView source={{ uri: webUrl }} style={{ flex: 1 }} />
      )}
    </View>*/}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  picker: {
    color: '#000', // 👈 makes the selected text black
    fontSize: 16,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  error: {
    color: 'red',
    marginTop: 5,
    fontSize: 13,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FormScreen;
