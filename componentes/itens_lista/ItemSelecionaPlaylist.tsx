import ThemedView from "@/componentes/basicos/ThemedView";
import { PlaylistTipo } from "@/constantes/tipos";
import { useAppContext } from "@/context/AppContext";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import ThemedSwitch from "../basicos/ThemedSwitch";
import ThemedText from "../basicos/ThemedText";

interface ItemPlaylistProps {
    playlist: PlaylistTipo;
    selecionada: boolean;
    largura: number;
    onChangeSelecao: (playlist: PlaylistTipo, selecionada: boolean) => void;
}

export default function ItemSelecionaPlaylist({
    playlist,
    selecionada,
    largura,
    onChangeSelecao,
}: ItemPlaylistProps): React.JSX.Element {
    const { temaAtivo } = useAppContext();
    const [isSelecionada, setIsSelecionada] = useState<boolean>(selecionada);

    useEffect(() => {
        setIsSelecionada(selecionada);
    }, [selecionada]);

    const onValueChangeHandler = () => {
        setIsSelecionada((prev) => {
            onChangeSelecao(playlist, !prev);
            return !prev;
        });
    };

    return (
        <ThemedView style={[styles.itemSelecionaPlaylist, { width: largura }]}>
            <ThemedSwitch
                style={styles.checkbox}
                value={isSelecionada}
                onValueChange={onValueChangeHandler}
                trackColor={{
                    false: parseToken(temaAtivo, "switch.fundo.off"),
                    true: parseToken(temaAtivo, "switch.fundo.on"),
                }}
                thumbColor={
                    isSelecionada ? parseToken(temaAtivo, "switch.botao.on") : parseToken(temaAtivo, "switch.botao.off")
                }
            />
            <ThemedText style={styles.label}>{playlist.nome}</ThemedText>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    itemSelecionaPlaylist: {
        //flex: 1,
        flexDirection: "row",
        height: 40,
        backgroundColor: "transparent",
        textAlign: "left",
        alignItems: "center",
        //backgroundColor: "#f0f",
    },
    checkbox: {
        borderColor: "texto.primario",
        marginLeft: 4,
    },
    label: {
        color: "texto.primario",
        paddingLeft: 12,
    },
});
