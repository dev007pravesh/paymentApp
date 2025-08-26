// src/components/FormField.tsx

import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { FieldName } from "../types";
import { fieldConfig } from "../config/fieldConfig";
import { styles } from "../styles/globalStyles";

interface FormFieldProps {
  field: FieldName;
  value: string;
  onChange: (val: string) => void;
}

const FormField: React.FC<FormFieldProps> = ({ field, value, onChange }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={styles.label}>{fieldConfig[field].label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={fieldConfig[field].placeholder}
      keyboardType={fieldConfig[field].keyboardType}
      maxLength={fieldConfig[field].maxLength}
    />
  </View>
);


export default FormField;
