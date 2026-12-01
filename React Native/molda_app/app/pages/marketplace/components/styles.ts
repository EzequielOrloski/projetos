import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 20
  },
  makerCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EEE'
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15
  },
  makerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121'
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  ratingText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#212121'
  },
  distanceText: {
    fontSize: 13,
    color: '#757575'
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 10,
    color: '#448AFF',
    fontWeight: 'bold',
    marginLeft: 4
  },
  badgeRow: {
    flexDirection: 'row',
    marginTop: 8
  },
  priceContainer: {
    alignItems: 'flex-end'
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#448AFF',
    marginBottom: 5
  },

});