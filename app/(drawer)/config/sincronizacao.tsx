import CustomFormSheet from "@/componentes/basicos/CustomFormSheet";
import ThemedButton from "@/componentes/basicos/ThemedButton";
import ThemedView from "@/componentes/basicos/ThemedView";
import FormSheetConectarDispositivo from "@/componentes/formSheets/conectarDispositivo";
import ItemSincronizacao from "@/componentes/itens_lista/ItemSincronizacao";
import FocusAwareStatusBar from "@/componentes/navegacao/FocusAwareStatusBar";
import { DispositivoSincronizado } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useCallback, useRef } from "react";
import { FlatList, StyleSheet, View } from "react-native";

const mkSincronizacao: DispositivoSincronizado[] = [
    {
        id: 0,
        nome: "Desktop de Usuario 1",
        codigo: "123456",
        diretorio: "/android/podcasts",
    },
    {
        id: 1,
        nome: "Desktop de Usuario 2",
        codigo: "6789",
        diretorio: "/android/documentos",
    },
    {
        id: 2,
        nome: "Desktop de Usuario 3",
        codigo: "19746",
        diretorio: "/android/musicas",
    },
];

export default function SincronizacaoScreen() {
    const { temaAtivo } = useAppContext();
    const formSheetRef = useRef<CustomFormSheet>(null);
    

    const onPressSincronizarHandler = (id: number) => {
        console.log("id", id);
    };

    const onPressApagarHandler = (id: number) => {
        console.log("id", id);
    };

    const onPressConectarHandler = () => {
        formSheetRef.current?.mostrar();
    };

    const renderItem = useCallback(({ item, index }: { item: DispositivoSincronizado; index: number }) => {
        return (
            <ItemSincronizacao
                id={item.id}
                key={`item-sincronizacao-${index}`}
                nome={item.nome}
                online={index % 2 === 0}
                onPressSincronizar={onPressSincronizarHandler}
                onPressApagar={onPressApagarHandler}
            />
        );
    }, []);

    return (
        <ThemedView style={styles.pageContainer}>
            <FocusAwareStatusBar barStyle="light-content" backgroundColor={parseToken(temaAtivo, "nav.background")} />
            <FlatList
                data={mkSincronizacao}
                renderItem={renderItem}
                keyExtractor={(item) => `artistas-${item.id}`}
                removeClippedSubviews
            />
            <View style={styles.btnContainer}>
                <ThemedButton
                    title="Conectar Dispositivo"
                    color="botao.default.fundo"
                    pressedColor="primaria"
                    titleColor="botao.titulo"
                    variant="filled"
                    fullWidth
                    onPress={onPressConectarHandler}
                />
            </View>
            <CustomFormSheet
                ref={formSheetRef}
                alturaComponente={184}
                componente={
                    <FormSheetConectarDispositivo
                        key={"form-sheet-conectar-dispositivo"}
                        fecharFn={() => formSheetRef.current?.esconder()}
                    />
                }
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: "telas.background",
    },
    btnContainer: {
        padding: 16,
    },
});
