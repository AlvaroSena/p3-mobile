import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { Botao } from "../components/Botao";
import { CampoDeEntrada } from "../components/CampoDeEntrada";
import { styles } from "./TelaJogo.estilos";

const TOTAL_TENTATIVAS = 3;

function gerarNumero() {
  return Math.floor(Math.random() * 10);
}

export default function TelaJogo() {
  const [numeroSecreto, setNumeroSecreto] = useState(gerarNumero());
  const [palpite, setPalpite] = useState("");
  const [tentativasRestantes, setTentativasRestantes] =
    useState(TOTAL_TENTATIVAS);
  const [statusJogo, setStatusJogo] = useState("jogando");
  const [dica, setDica] = useState("");

  const jogando = statusJogo === "jogando";
  const ganhou = statusJogo === "ganhou";
  const perdeu = statusJogo === "perdeu";

  function enviarPalpite() {
    const numero = parseInt(palpite, 10);

    if (isNaN(numero) || numero < 0 || numero > 9) {
      setDica("Digite um número válido entre 0 e 9.");
      setPalpite("");
      return;
    }

    if (numero === numeroSecreto) {
      setStatusJogo("ganhou");
      setDica("");
    } else {
      const restantes = tentativasRestantes - 1;
      setTentativasRestantes(restantes);

      if (restantes === 0) {
        setStatusJogo("perdeu");
        setDica("");
      } else {
        setDica(
          `Errou! Restam ${restantes} tentativa${restantes === 1 ? "" : "s"}.`,
        );
      }
    }

    setPalpite("");
  }

  function reiniciarJogo() {
    setNumeroSecreto(gerarNumero());
    setPalpite("");
    setTentativasRestantes(TOTAL_TENTATIVAS);
    setStatusJogo("jogando");
    setDica("");
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Adivinhe!</Text>
        <Text style={styles.subtitulo}>Um número entre 0 e 9</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.tentativasContainer}>
          <Text style={styles.tentativasLabel}>Tentativas restantes</Text>
          <View style={styles.bolinhas}>
            {[0, 1, 2].map((i) => (
              <View
                key={i}
                style={[
                  styles.bolinha,
                  i < tentativasRestantes
                    ? styles.bolinhaAtiva
                    : styles.bolinhaUsada,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <CampoDeEntrada
            value={palpite}
            onChangeText={setPalpite}
            placeholder="?"
            editable={jogando}
          />

          <View style={styles.espacoBotao}>
            <Botao
              titulo="Tentar"
              onPress={enviarPalpite}
              variante="primario"
              desabilitado={!jogando}
            />
          </View>

          {dica !== "" && (
            <View style={styles.dicaContainer}>
              <Text style={styles.dicaTexto}>{dica}</Text>
            </View>
          )}
        </View>

        {!jogando && (
          <View
            style={[
              styles.resultado,
              ganhou ? styles.resultadoVitoria : styles.resultadoDerrota,
            ]}
          >
            <Text style={styles.resultadoTitulo}>
              {ganhou ? "Você acertou! 🎉" : "Que pena! 😔"}
            </Text>
            {perdeu && (
              <Text style={styles.resultadoTexto}>
                O número era{" "}
                <Text style={styles.resultadoNumero}>{numeroSecreto}</Text>
              </Text>
            )}
            <View style={styles.espacoBotao}>
              <Botao
                titulo="Jogar novamente"
                onPress={reiniciarJogo}
                variante="contorno"
              />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
