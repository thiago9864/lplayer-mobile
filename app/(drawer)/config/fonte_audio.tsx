import ThemedText from "@/componentes/basicos/ThemedText";
import ThemedView from "@/componentes/basicos/ThemedView";
import ItemCheckbox from "@/componentes/itens_lista/ItemCheckbox";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { Tipografias } from "@/constantes/tipografias";
import { EstadosItemCheckbox, FonteTipo, TiposFontes } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useCallback } from "react";
import { StyleSheet } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const mkFontesAudio: FonteTipo[] = [
    {
        id: 0,
        nome: "Podcasts",
        tipo: TiposFontes.DIRETORIO,
        infoDiretorio: {
            caminho: "/android/podcasts",
            diretorios: 5,
            dirSelecionados: 3,
        },
    },
    {
        id: 1,
        nome: "Documentos",
        tipo: TiposFontes.DIRETORIO,
        infoDiretorio: {
            caminho: "/android/documentos",
            diretorios: 0,
            dirSelecionados: 0,
        },
    },
    {
        id: 2,
        nome: "Músicas",
        tipo: TiposFontes.DIRETORIO,
        infoDiretorio: {
            caminho: "/android/musicas",
            diretorios: 25,
            dirSelecionados: 25,
        },
    },
];

export default function FonteAudioScreen() {
    const { temaAtivo } = useAppContext();

    const onPressMarcarHandler = (id: number) => {
        console.log("id", id);
    };

    const onPressProximoHandler = (id: number) => {
        console.log("id", id);
    };

    const renderItem = useCallback(({ item, index }: { item: FonteTipo; index: number }) => {
        let estado = EstadosItemCheckbox.DESMARCADO;
        if (
            item.infoDiretorio &&
            item.infoDiretorio?.dirSelecionados > 0 &&
            item.infoDiretorio?.diretorios === item.infoDiretorio?.dirSelecionados
        ) {
            estado = EstadosItemCheckbox.MARCADO;
        } else if (item.infoDiretorio && item.infoDiretorio?.diretorios > 0) {
            estado = EstadosItemCheckbox.INDETERMINADO;
        }
        return (
            <ItemCheckbox
                id={item.id}
                key={`item-fonte-audio-${index}`}
                titulo={item.nome}
                estado={estado}
                temProximo={Boolean(item.infoDiretorio && item.infoDiretorio?.diretorios > 0)}
                onPressMarcar={onPressMarcarHandler}
                onPressProximo={onPressProximoHandler}
            />
        );
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <ThemedView style={styles.caminhoCont}>
                <ThemedText style={[Tipografias.listaItemBoldApp ,styles.caminho]}>{'Memória interna > ... > Android'}</ThemedText>
            </ThemedView>
            <FlatList
                data={mkFontesAudio}
                renderItem={renderItem}
                keyExtractor={(item) => `artistas-${item.id}`}
                removeClippedSubviews
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    caminhoCont: {
        height: 32,
        backgroundColor: 'lista.item.background.primario',
        justifyContent: 'center',
        paddingHorizontal: 16
    },
    caminho: {
        color: 'texto.secundario'
    }
});
