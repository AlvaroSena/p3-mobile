import { TouchableOpacity, Text } from 'react-native';
import { styles } from './Botao.estilos';

export function Botao({ onPress, titulo, variante = 'primario', desabilitado = false }) {
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        variante === 'primario' ? styles.primario : styles.contorno,
        desabilitado && styles.desabilitado,
      ]}
      onPress={onPress}
      disabled={desabilitado}
      activeOpacity={0.7}>
      <Text style={[styles.texto, variante === 'primario' ? styles.textoPrimario : styles.textoContorno]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}
