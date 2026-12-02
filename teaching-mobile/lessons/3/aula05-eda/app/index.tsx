import { useState } from "react";
import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartaoIndicador } from "../components/CartaoIndicador";
import { INDICADORES } from "../src/dominio";

export default function Index() {
  const router = useRouter();
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);
  const indicadoresVisiveis = somenteAtencao
    ? INDICADORES.filter((indicador) => indicador.situacao === "atencao")
    : INDICADORES;

  function alternarFiltro(): void { setSomenteAtencao((valorAtual) => !valorAtual); }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
        <Text style={styles.titulo}>Painel EDA</Text>
        <Text style={styles.introducao}>Indicadores simulados de permanência estudantil.</Text>
        <Text style={styles.aviso}>DADOS FICTÍCIOS E AGREGADOS · Não representam uma turma real.</Text>

        <Image source={require("../assets/images/painel-didatico.png")} style={{width:"100%",height:140,marginTop:12}} accessible={false} resizeMode="contain" />
        <View style={styles.controles}>
          <Pressable accessibilityRole="button" onPress={() => router.push("/acoes")} style={({pressed}) => [styles.botao, pressed && styles.botaoPressionado]}><Text style={styles.textoBotao}>Ações de apoio</Text></Pressable>
          <Pressable accessibilityRole="button" onPress={() => router.push("/indicadores")} style={({pressed}) => [styles.botao, pressed && styles.botaoPressionado]}><Text style={styles.textoBotao}>Explorar dados</Text></Pressable>
        </View>
        <View style={styles.controles}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={somenteAtencao ? "Mostrar todos os indicadores" : "Filtrar indicadores em atenção"}
            accessibilityState={{ selected: somenteAtencao }}
            onPress={alternarFiltro}
            style={({ pressed }) => [
              styles.botao,
              somenteAtencao && styles.botaoAtivo,
              pressed && styles.botaoPressionado,
            ]}
          >
            <Text style={[styles.textoBotao, somenteAtencao && styles.textoBotaoAtivo]}>
              {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
            </Text>
          </Pressable>
          <Text style={styles.contagem}>{indicadoresVisiveis.length} exibidos</Text>
        </View>

        <View style={styles.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F8FAFC" },
  conteudo: { padding: 20, paddingBottom: 36, width: "100%", maxWidth: 720, alignSelf: "center" },
  marca: { color: "#B91C1C", fontSize: 12, fontWeight: "700" },
  titulo: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 16, lineHeight: 23, marginTop: 8 },
  aviso: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 8 },
  controles: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 12,
  },
  botao: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#166534",
    borderRadius: 999,
    borderWidth: 2,
    justifyContent: "center",
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  botaoAtivo: { backgroundColor: "#166534" },
  botaoPressionado: { opacity: 0.75 },
  textoBotao: { color: "#166534", fontSize: 14, fontWeight: "700" },
  textoBotaoAtivo: { color: "#FFFFFF" },
  contagem: { color: "#64748B", fontSize: 14 },
  lista: { marginTop: 16 },
});
