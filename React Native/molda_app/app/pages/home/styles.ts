import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  appBar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#000',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  headerTextContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#212121',
  },
  subGreeting: {
    fontSize: 16,
    color: '#9E9E9E',
    marginTop: 4,
  },
  uploadCard: {
    backgroundColor: '#FFF',
    height: 180,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(68, 138, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#448AFF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  iconCircle: {
    padding: 15,
    backgroundColor: 'rgba(68, 138, 255, 0.1)',
    borderRadius: 50,
    marginBottom: 15,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#448AFF',
  },
  uploadSubtitle: {
    color: '#9E9E9E',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 15,
    color: '#212121',
  },
  popularList: {
    flexDirection: 'row',
  },
  popularItem: {
    width: 100,
    height: 110,
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popularLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    color: '#424242',
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: 70,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingBottom: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: '#9E9E9E',
  },
});