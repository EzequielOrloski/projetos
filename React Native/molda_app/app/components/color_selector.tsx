import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePrintJob } from '../contexts/app_context';

const ColorSelector = () => {
  const { selectedMaterial, selectedColor, updateColor } = usePrintJob();

  // Equivalente ao computeLuminance do Flutter
  const getContrastColor = (hexColor: string) => {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    // Fórmula padrão de luminância
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cor do Material</Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={selectedMaterial.colors}
        keyExtractor={(item) => item.color}
        contentContainerStyle={styles.listPadding}
        renderItem={({ item }) => {
          const isSelected = selectedColor === item.color;

          return (
            <Pressable
              onPress={() => updateColor(item.color)}
              style={[
                styles.outline,
                { borderColor: isSelected ? '#448AFF' : 'transparent' }
              ]}
            >
              <View style={[styles.circle, { backgroundColor: item.color }]}>
                {isSelected && (
                  <MaterialCommunityIcons
                    name="check"
                    size={20}
                    color={getContrastColor(item.color)}
                  />
                )}
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 12,
  },
  listPadding: {
    paddingRight: 20,
    height: 60,
    alignItems: 'center',
  },
  outline: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    // Sombras
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default ColorSelector;