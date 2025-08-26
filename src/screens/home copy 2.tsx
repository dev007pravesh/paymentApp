import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

type TransferType = 'domestic' | 'international';
type FieldName = 'recipientName' | 'accountNumber' | 'amount' | 'iban' | 'swiftCode';

// Configuration object that defines screen variations
const transferConfig: Record<TransferType, { title: string; fields: FieldName[] }> = {
  domestic: {
    title: 'Domestic Transfer',
    fields: ['recipientName', 'accountNumber', 'amount']
  },
  international: {
    title: 'International Transfer',
    fields: ['recipientName', 'accountNumber', 'amount', 'iban', 'swiftCode']
  }
};

// Field configurations
const fieldConfig: Record<FieldName, { label: string; placeholder: string; keyboardType: 'default' | 'numeric' | 'decimal-pad'; maxLength?: number }> = {
  recipientName: {
    label: 'Recipient Name',
    placeholder: "Enter recipient's full name",
    keyboardType: 'default'
  },
  accountNumber: {
    label: 'Account Number',
    placeholder: 'Enter account number',
    keyboardType: 'numeric'
  },
  amount: {
    label: 'Amount',
    placeholder: 'Enter amount',
    keyboardType: 'decimal-pad'
  },
  iban: {
    label: 'IBAN (34 characters)',
    placeholder: 'Enter IBAN',
    keyboardType: 'default',
    maxLength: 34
  },
  swiftCode: {
    label: 'SWIFT Code',
    placeholder: 'Enter SWIFT code (e.g., AAAA-BB-CC-12)',
    keyboardType: 'default'
  }
};

const HomeScreen = ({ transferType = 'international' }: { transferType?: TransferType }) => {
  const config = transferConfig[transferType];
  const [formData, setFormData] = useState({
    recipientName: '',
    accountNumber: '',
    amount: '',
    iban: '',
    swiftCode: ''
  });

  const handleInputChange = (field: FieldName, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    // Validate all required fields based on configuration
    for (const field of config.fields) {
      if (!formData[field].trim()) {
        Alert.alert('Error', `Please enter ${fieldConfig[field].label}`);
        return false;
      }
      
      // Special validation for IBAN
      if (field === 'iban' && formData.iban.length !== 34) {
        Alert.alert('Error', 'IBAN must be exactly 34 characters');
        return false;
      }
      
      // Special validation for amount
      if (field === 'amount' && parseFloat(formData.amount) <= 0) {
        Alert.alert('Error', 'Please enter a valid amount');
        return false;
      }
    }
    
    return true;
  };

  const handleSendPayment = () => {
    if (validateForm()) {
      Alert.alert(
        'Success', 
        `Payment of $${formData.amount} to ${formData.recipientName} processed successfully!`
      );
      
      // Reset form
      setFormData({
        recipientName: '',
        accountNumber: '',
        amount: '',
        iban: '',
        swiftCode: ''
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>{config.title}</Text>
      
      <View style={styles.form}>
        {config.fields.map(field => (
          <View key={field}>
            <Text style={styles.label}>{fieldConfig[field].label}</Text>
            <TextInput
              style={styles.input}
              value={formData[field]}
              onChangeText={(text) => handleInputChange(field, text)}
              placeholder={fieldConfig[field].placeholder}
              keyboardType={fieldConfig[field].keyboardType}
              maxLength={fieldConfig[field].maxLength}
            />
          </View>
        ))}
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={handleSendPayment}
        >
          <Text style={styles.buttonText}>Send Payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Styles remain the same as previous implementation
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2c3e50',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;