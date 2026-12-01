import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

const HomePage = ({ navigation }: any) => {
  // const { updateFile } = usePrintJob();

  const pickFile = async () => {
    navigation.navigate('Config');
// let result = await DocumentPicker.getDocumentAsync({
//       type: '*/*', // No Android, às vezes .stl precisa de type genérico
//     });

//     if (!result.canceled) {
//       // Passamos a URI do arquivo para a próxima tela
//       navigation.navigate('Config', { fileUri: result.assets[0].uri });
//     }
  };

  const _buildPopularItem = (label: string, iconName: any) => (
    <TouchableOpacity key={label} style={styles.popularItem}>
      <MaterialCommunityIcons name={iconName} size={30} color="#616161" />
      <Text style={styles.popularLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appBar}>
        <TouchableOpacity>
          <MaterialCommunityIcons name="cog-outline" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.logoText}>MOLDA</Text>
        <TouchableOpacity>
          <MaterialCommunityIcons name="account-circle-outline" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.greeting}>Olá, Dev!</Text>
          <Text style={styles.subGreeting}>O que vamos fabricar hoje?</Text>
        </View>

        <TouchableOpacity style={styles.uploadCard} onPress={pickFile}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="plus" size={40} color="#448AFF" />
          </View>
          <Text style={styles.uploadTitle}>Upload STL</Text>
          <Text style={styles.uploadSubtitle}>Toque para selecionar seu modelo</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Explorar Populares</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.popularList}
        >
          {_buildPopularItem('Vaso Spiral', 'flower-outline')}
          {_buildPopularItem('Supt. Note', 'laptop')}
          {_buildPopularItem('Engrenagem', 'cog-sync')}
          {_buildPopularItem('Action Fig', 'laptop')}
        </ScrollView>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="home-variant" size={26} color="#448AFF" />
          <Text style={[styles.navText, { color: '#448AFF' }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="package-variant-closed" size={26} color="#9E9E9E" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="chat-outline" size={26} color="#9E9E9E" />
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomePage;