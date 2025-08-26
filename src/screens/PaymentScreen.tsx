// src/screens/PaymentScreen.tsx

import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Alert,
} from "react-native";

import { transferConfig } from "../config/transferConfig";
import { fieldConfig } from "../config/fieldConfig";
import { validateAmount, validateIBAN } from "../utils/validation";
import { TransferType, FieldName } from "../types";

import FormField from "../components/FormField";
import Button from "../components/Button";
import { styles } from "../styles/globalStyles";
import { RootStackParamList } from "../navigation/types";
import { RouteProp } from "@react-navigation/native";


type PaymentScreenRouteProp = RouteProp<RootStackParamList, "PaymentScreen">;
interface Props {
  route: PaymentScreenRouteProp;
}

const PaymentScreen: React.FC<Props> = ({ route }) => {
  const { transferType } = route.params; // 👈 get the param here
  const config = transferConfig[transferType];

  const [formData, setFormData] = useState<Record<FieldName, string>>({
    recipientName: "",
    accountNumber: "",
    amount: "",
    iban: "",
    swiftCode: "",
  });

  const handleInputChange = (field: FieldName, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    for (const field of config.fields) {
      if (!formData[field].trim()) {
        Alert.alert("Error", `Please enter ${fieldConfig[field].label}`);
        return false;
      }

      if (field === "iban" && !validateIBAN(formData.iban)) {
        Alert.alert("Error", "IBAN must be exactly 34 characters");
        return false;
      }

      if (field === "amount" && !validateAmount(formData.amount)) {
        Alert.alert("Error", "Please enter a valid amount");
        return false;
      }
    }
    return true;
  };

  const handleSendPayment = async () => {
    if (!validateForm()) return;

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    Alert.alert(
      "Success",
      `Payment of $${formData.amount} to ${formData.recipientName} processed successfully!`
    );

    setFormData({
      recipientName: "",
      accountNumber: "",
      amount: "",
      iban: "",
      swiftCode: "",
    });
  };

  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.headerCenter}>{config.title}</Text>

      <View style={styles.card}>
        {config.fields.map((field) => (
          <FormField
            key={field}
            field={field}
            value={formData[field]}
            onChange={(val) => handleInputChange(field, val)}
          />
        ))}

        <Button title="Send Payment" onPress={handleSendPayment} />
      </View>
    </ScrollView>
  );
};

export default PaymentScreen;
