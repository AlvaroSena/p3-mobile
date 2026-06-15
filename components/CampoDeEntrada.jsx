import { TextInput, View } from 'react-native';
import { styles } from './CampoDeEntrada.estilos';

export function CampoDeEntrada({ value, onChangeText, placeholder, editable = true }) {
  return (
    <View style={[styles.wrapper, !editable && styles.wrapperDesabilitado]}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8d99ae"
        keyboardType="number-pad"
        maxLength={1}
        editable={editable}
        textAlign="center"
      />
    </View>
  );
}
