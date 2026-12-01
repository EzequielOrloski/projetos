import React from 'react';
import { FlatList, TouchableOpacity, Image, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';

interface Props {
  makers: any[];
  isLoading: boolean;
  navigation: any;
}

const ListMakers: React.FC<Props> = ({ makers, isLoading, navigation }) => {
  const _buildMakerSkeleton = () => (
    <View style={styles.makerCard}>
      {/* <SkeletonPlaceholder borderRadius={20}>
        <View style={styles.skeletonContainer}>
          <View style={styles.skeletonAvatar} />
          <View style={styles.skeletonTextContainer}>
            <View style={styles.skeletonTitle} />
            <View style={styles.skeletonSub} />
            <View style={styles.skeletonBadgeRow}>
              <View style={styles.skeletonBadge} />
              <View style={styles.skeletonBadge} />
            </View>
          </View>
          <View style={styles.skeletonPrice} />
        </View>
      </SkeletonPlaceholder> */}
    </View>
  );

  const _buildBadge = (icon: string, text: string, available: boolean) => {
    if (!available) return null;
    return (
      <View style={styles.badge}>
        {/* <Icon name={icon} size={12} color="#448AFF" /> */}
        <Text style={styles.badgeText}>{text}</Text>
      </View>
    );
  };

  const _buildMakerCard = (item: any) => (
    <TouchableOpacity style={styles.makerCard} onPress={() => navigation.navigate('MakerDetail')}>
      <Image source={{ uri: item.imageUrl }} style={styles.avatar} />

      <View style={styles.infoContainer}>
        <Text style={styles.makerName}>{item.name}</Text>
        <View style={styles.ratingRow}>
          <MaterialCommunityIcons name="star" size={14} color="#FFC107" />
          <Text style={styles.ratingText}> {item.rating}</Text>
          <Text style={styles.distanceText}> • {item.distance}</Text>
        </View>
        <View style={styles.badgeRow}>
          {_buildBadge("moped", "Entrega", item.delivery)}
          {_buildBadge("store", "Retirada", true)}
        </View>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.priceText}>R$ {item.price.toFixed(2)}</Text>
        <MaterialCommunityIcons name="chevron-right" size={18} color="#BDBDBD" />
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={makers}
      renderItem={({ item }) => isLoading ? _buildMakerSkeleton() : _buildMakerCard(item)}
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={styles.listContent}
    />
  );
}

export default ListMakers;