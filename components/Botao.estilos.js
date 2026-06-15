import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  botao: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primario: {
    backgroundColor: '#4361ee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  contorno: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4361ee',
  },
  desabilitado: {
    opacity: 0.4,
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
  },
  textoPrimario: {
    color: '#ffffff',
  },
  textoContorno: {
    color: '#4361ee',
  },
});
