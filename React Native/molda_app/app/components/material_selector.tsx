import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePrintJob } from '../contexts/app_context';

const MaterialSelector = () => {
  const { materials, selectedMaterial, updateMaterial } = usePrintJob();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Material</Text>

      {materials.map((mat: any) => {
        const isSelected = selectedMaterial.name === mat.name;

        return (
          <Pressable
            key={mat.name}
            onPress={() => updateMaterial(mat)}
            style={[
              styles.card,
              isSelected ? styles.cardSelected : styles.cardUnselected
            ]}
          >
            <MaterialCommunityIcons
              name={mat.icon}
              size={24}
              color={isSelected ? '#448AFF' : '#9E9E9E'}
            />

            <View style={styles.infoContainer}>
              <Text style={[
                styles.materialName,
                isSelected && { color: '#448AFF' }
              ]}>
                {mat.name}
              </Text>
              <Text style={styles.description}>
                {mat.description}
              </Text>
            </View>

            {isSelected && (
              <MaterialCommunityIcons name="check-circle" size={20} color="#448AFF" />
            )}
          </Pressable>
        );
      })}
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
  },
  cardSelected: {
    backgroundColor: 'rgba(68, 138, 255, 0.05)',
    borderColor: '#448AFF',
    borderWidth: 2,
  },
  cardUnselected: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  materialName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#212121',
  },
  description: {
    fontSize: 12,
    color: '#757575',
    marginTop: 2,
  },
});

export default MaterialSelector;