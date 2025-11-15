import { useEffect, useState } from "react";
import { GestureResponderEvent, LayoutChangeEvent, Pressable, StyleSheet } from "react-native";
import ThemedView from "./basicos/ThemedView";

interface BarraAndamentoProps {
    value: number;
    max: number;
    onChangeValue?: (value: number) => void;
}

export default function BarraAndamento(props: BarraAndamentoProps) {
    const [larguraComponente, setLarguraComponente] = useState<number>(0);
    const [isTouching, setIsTouching] = useState<boolean>(false);
    const [leftPos, setLeftPos] = useState<number>(0);

    const criaChangeEvent = (pos: number) => {
        if (pos >= 0 && pos <= larguraComponente) {
            if (props.onChangeValue) {
                props.onChangeValue(props.max * (pos / larguraComponente));
            }
            return pos;
        }
    };

    // Atualiza posição do indicador se não estiver com toque ativo
    useEffect(() => {
        //if (!isTouching) {
        setLeftPos(() => {
            return larguraComponente * (props.value / props.max);
        });
        // }
    }, [props.max, props.value, isTouching, larguraComponente]);

    const onLayoutHandler = (event: LayoutChangeEvent) => {
        setLarguraComponente(event.nativeEvent.layout.width);
    };

    const onTouchMoveHandler = (event: GestureResponderEvent) => {
        if (isTouching) {
            criaChangeEvent(event.nativeEvent.locationX);
        }
    };

    const onTouchStartHandler = (event: GestureResponderEvent) => {
        criaChangeEvent(event.nativeEvent.locationX);
        setIsTouching(true);
    };

    const onTouchEndHandler = (event: GestureResponderEvent) => {
        setIsTouching(false);
    };

    return (
        <Pressable
            style={styles.barraCont}
            onTouchMove={onTouchMoveHandler}
            onTouchStart={onTouchStartHandler}
            onTouchEnd={onTouchEndHandler}
            onLayout={onLayoutHandler}>
            <ThemedView style={styles.progressoCont}>
                <ThemedView style={[styles.progressoIndBarra, { width: leftPos }]} />
                <ThemedView
                    style={[
                        styles.progressoIndBtn,
                        { left: Math.min(Math.max(leftPos - 8, 0), larguraComponente - 16) },
                    ]}
                />
            </ThemedView>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    barraCont: {
        flex: 1,
        height: 40,
        maxHeight: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    progressoCont: {
        width: "100%",
        height: 4,
        backgroundColor: "barrareproducao.progresso.fundo",
        pointerEvents: "none",
    },
    progressoIndBarra: {
        width: "50%",
        height: 4,
        backgroundColor: "barrareproducao.progresso.indicador",
        pointerEvents: "none",
    },
    progressoIndBtn: {
        position: "absolute",
        width: 16,
        height: 16,
        top: -6,
        left: "50%",
        borderRadius: 10,
        backgroundColor: "barrareproducao.progresso.indicador",
        pointerEvents: "none",
    },
});
