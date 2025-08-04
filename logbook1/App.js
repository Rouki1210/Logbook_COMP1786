import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';

export default function App() {
  const [meters, setMeters] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('feet');
  const [convertedValue, setConvertedValue] = useState('');

  const handleConversion = (value, unit = selectedUnit) => {
    setMeters(value);

    let result = '';
    const numericValue = parseFloat(value);

    if (!isNaN(numericValue)) {
      switch (unit) {
        case 'feet':
          result = (numericValue * 3.28084).toFixed(2);
          break;
        case 'inches':
          result = (numericValue * 39.3701).toFixed(2);
          break;
        case 'kilometers':
          result = (numericValue * 0.001).toFixed(2);
          break;
        default:
          result = '';
      }
    } else {
      result = '';
    }
    setConvertedValue(result);
  };

  return (
    <View style={styles.container}>
      <Text>Length Unit Converter</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter value in meters"
        keyboardType="numeric"
        value={meters}
        onChangeText={(text) => handleConversion(text)}
      />

      <Text>Convert to:</Text>

      <Picker
        selectedValue={selectedUnit}
        style={styles.picker}
        onValueChange={(itemValue) => {
          setSelectedUnit(itemValue);
          handleConversion(meters, itemValue); // Recalculate using new unit
        }}
      >
        <Picker.Item label="Feet" value="feet" />
        <Picker.Item label="Inches" value="inches" />
        <Picker.Item label="Kilometers" value="kilometers" />
      </Picker>

      <TextInput
        style={styles.input}
        placeholder={`Value in ${selectedUnit}`}
        keyboardType="numeric"
        editable={false}
        value={convertedValue}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 0.5,
    marginBottom: 10,
    width: '60%',
    paddingHorizontal: 10,
  },
  picker: {
    height: 50,
    width: '60%',
    marginBottom: 10,
  },
});
