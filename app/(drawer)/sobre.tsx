import ThemedPressable from "@/componentes/basicos/ThemedPressable";
import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { Tipografias } from "@/constantes/tipografias";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialIcons } from "@expo/vector-icons";
import * as Application from "expo-application";
import { Image, StyleSheet, View } from "react-native";

export default function SobreScreen() {
    const { temaAtivo } = useAppContext();
    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <View style={styles.logo}>
                <Image
                    source={require("@/assets/images/logo.png")}
                    //resizeMode="contain"
                    width={166}
                    style={{ aspectRatio: 182 / 130 }}
                />
            </View>
            <ThemedText style={[Tipografias.listaItemApp, styles.versao]}>
                Versão{` ${Application.nativeApplicationVersion}`}
            </ThemedText>
            <ThemedText style={[Tipografias.listaItemApp, styles.descricao]}>
                O LPlayer é um software simples para reprodução de músicas no computador ou no celular.
            </ThemedText>
            <ThemedText style={[Tipografias.listaHeaderApp, styles.header]}>Estatísticas gerais</ThemedText>
            <ThemedView style={styles.infoContainer}>
                <View style={styles.dadoContainer}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.label]}>Arquivos encontrados</ThemedText>
                    <ThemedText style={[Tipografias.listaItemApp, styles.valor]}>1250</ThemedText>
                </View>
                <View style={styles.dadoContainer}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.label]}>Albuns</ThemedText>
                    <ThemedText style={[Tipografias.listaItemApp, styles.valor]}>50</ThemedText>
                </View>
                <View style={styles.dadoContainer}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.label]}>Artistas</ThemedText>
                    <ThemedText style={[Tipografias.listaItemApp, styles.valor]}>120</ThemedText>
                </View>
                <View style={styles.dadoContainer}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.label]}>Minutos ouvidos</ThemedText>
                    <ThemedText style={[Tipografias.listaItemApp, styles.valor]}>190</ThemedText>
                </View>
            </ThemedView>

            <ThemedText style={[Tipografias.listaHeaderApp, styles.header]}>Documentos legais</ThemedText>
            <ThemedView style={styles.linksContainer}>
                <View style={[styles.dadoContainer, { justifyContent: "space-between" }]}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.labelLink]}>
                        Política de privacidade
                    </ThemedText>
                    <ThemedPressable style={styles.link}>
                        <MaterialIcons
                            size={24}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"link"}
                        />
                    </ThemedPressable>
                </View>
                <View style={[styles.dadoContainer, { justifyContent: "space-between" }]}>
                    <ThemedText style={[Tipografias.listaItemApp, styles.labelLink]}>Licensas de software</ThemedText>
                    <ThemedPressable style={styles.link}>
                        <MaterialIcons
                            size={24}
                            style={{ color: parseToken(temaAtivo, "texto.primario") }}
                            name={"link"}
                        />
                    </ThemedPressable>
                </View>
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    logo: {
        width: "100%",
        paddingVertical: 20,
        alignItems: "center",
    },
    versao: {
        color: "texto.primario",
        width: "100%",
        //paddingBottom: 10,
        textAlign: "center",
    },
    descricao: {
        color: "texto.primario",
        width: "100%",
        paddingVertical: 20,
        paddingHorizontal: 16,
        textAlign: "center",
    },
    header: {
        color: "texto.primario",
        width: "100%",
        height: 30,
        padding: 5,
        paddingHorizontal: 16,
    },
    infoContainer: {
        backgroundColor: "lista.item.background.primario",
        width: "100%",
        padding: 16,
    },
    dadoContainer: {
        flexDirection: "row",
    },
    label: {
        width: 150,
        color: "texto.primario",
        alignItems: "center",
    },
    valor: {
        color: "texto.secundario",
    },
    linksContainer: {
        backgroundColor: "lista.item.background.primario",
        width: "100%",
        paddingLeft: 16,
        paddingRight: 8,
    },
    labelLink: {
        width: 150,
        height: 44,
        color: "texto.primario",
        verticalAlign: "middle",
    },
    link: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center",
    },
});
