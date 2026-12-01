import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  mapWrapper: {
    height: 250,
    margin: 15,
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: '#EEE'
  },
  map: { ...StyleSheet.absoluteFillObject },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#212121' },
  filterText: { color: '#448AFF', fontWeight: '600' },
    
  // Skeletons
  skeletonContainer: { flexDirection: 'row', alignItems: 'center' },
  skeletonAvatar: { width: 60, height: 60, borderRadius: 30 },
  skeletonTextContainer: { flex: 1, marginLeft: 15 },
  skeletonTitle: { width: 120, height: 15, marginBottom: 8 },
  skeletonSub: { width: 80, height: 12, marginBottom: 12 },
  skeletonBadgeRow: { flexDirection: 'row' },
  skeletonBadge: { width: 50, height: 18, borderRadius: 6, marginRight: 8 },
  skeletonPrice: { width: 60, height: 20 },
});