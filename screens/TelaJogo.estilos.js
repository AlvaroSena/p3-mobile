import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },

  header: {
    backgroundColor: '#4361ee',
    paddingTop: 20,
    paddingBottom: 28,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitulo: {
    fontSize: 14,
    color: '#c5d0ff',
    marginTop: 4,
  },

  conteudo: {
    padding: 20,
    alignItems: 'center',
  },

  tentativasContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  tentativasLabel: {
    fontSize: 13,
    color: '#8d99ae',
    marginBottom: 10,
  },
  bolinhas: {
    flexDirection: 'row',
    gap: 12,
  },
  bolinha: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  bolinhaAtiva: {
    backgroundColor: '#4361ee',
  },
  bolinhaUsada: {
    backgroundColor: '#dde1e7',
  },

  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  espacoBotao: {
    marginTop: 16,
    width: '100%',
    alignItems: 'center',
  },

  dicaContainer: {
    marginTop: 14,
    backgroundColor: '#fde8eb',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dicaTexto: {
    color: '#ef233c',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },

  resultado: {
    width: '100%',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  resultadoVitoria: {
    backgroundColor: '#e8f8ed',
    borderColor: '#2dc653',
  },
  resultadoDerrota: {
    backgroundColor: '#fde8eb',
    borderColor: '#ef233c',
  },
  resultadoTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2b2d42',
    marginBottom: 6,
  },
  resultadoTexto: {
    fontSize: 15,
    color: '#8d99ae',
    marginBottom: 4,
  },
  resultadoNumero: {
    fontWeight: 'bold',
    color: '#ef233c',
    fontSize: 18,
  },
});
