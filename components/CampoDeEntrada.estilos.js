import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 2,
    borderColor: '#4361ee',
    borderRadius: 12,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wrapperDesabilitado: {
    borderColor: '#dde1e7',
    elevation: 0,
  },
  input: {
    width: 110,
    height: 110,
    fontSize: 52,
    fontWeight: 'bold',
    color: '#2b2d42',
    textAlign: 'center',
  },
});
