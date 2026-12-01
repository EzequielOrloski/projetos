import React from 'react';
import { ScrollView, Text, TouchableOpacity, View, } from 'react-native';
import ResistenceMaterial from '../../components/resistence_material';
import ColorSelector from '../../components/color_selector';
import MaterialSelector from '../../components/material_selector';
import { styles } from './styles';
import ModelViewer from '../../components/model_viewer';

const ConfigPage = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.viewerContainer}>
        <ModelViewer />
      </View>

      <View style={styles.settingsPanel}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Ajustes do Modelo</Text>

          <ResistenceMaterial />
          <View style={styles.spacer} />

          <ColorSelector />
          <View style={styles.spacer} />

          <MaterialSelector />
          <View style={styles.spacer} />
        </ScrollView>

        <View style={styles.footer}>
          <View>
            <Text style={styles.label}>Estimativa</Text>
            <Text style={styles.estimateValue}>45g | 2h 40min</Text>
          </View>

          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Marketplace')}>
            <Text style={styles.actionButtonText}>BUSCAR MAKERS</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ConfigPage;