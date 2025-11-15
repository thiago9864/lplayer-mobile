import React, { ForwardedRef, JSX } from "react";
import {
    Animated,
    Easing,
    Keyboard,
    LayoutChangeEvent,
    LayoutRectangle,
    Pressable,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle
} from "react-native";
//import { SafeAreaInsetsContext } from "react-native-safe-area-context";

interface CustomFormSheetProps {
    componente: JSX.Element;
    alturaComponente: number;
    innerRef?: ForwardedRef<View>;
    style?: StyleProp<ViewStyle>;
}

interface CustomFormSheetState {
    fadeAnim: Animated.Value;
    bottomAnim: Animated.Value;
    mostrarLayout: boolean;
    componentLayout: LayoutRectangle;
    selfLayout: LayoutRectangle;
}

export default class CustomFormSheet extends React.Component<CustomFormSheetProps, CustomFormSheetState> {

    static selfRef: CustomFormSheet;

    constructor(props: CustomFormSheetProps) {
        super(props);

        this.state = {
            fadeAnim: new Animated.Value(0),
            bottomAnim: new Animated.Value(0),
            mostrarLayout: false,
            componentLayout: { x: 0, y: 0, width: 0, height: 0 },
            selfLayout: { x: 0, y: 0, width: 0, height: 0 },
        };

        CustomFormSheet.selfRef = this;
    }

    private onLayoutComponenteHandler = (event: LayoutChangeEvent) => {
        this.setState({ componentLayout: event.nativeEvent.layout });
    };
    private onLayoutSelfHandler = (event: LayoutChangeEvent) => {
        this.setState({ selfLayout: event.nativeEvent.layout });
    };

    private onPressFundoHandler = () => {
        this.esconder();
    };

    mostrar() {
        this.setState({ mostrarLayout: true });
        this.state.bottomAnim.setValue(0);
        console.log("this.state.componentLayout", this.state.componentLayout);
        Animated.parallel([
            Animated.timing(this.state.fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(this.state.bottomAnim, {
                toValue: -this.props.alturaComponente,
                delay: 100,
                easing: Easing.out(Easing.quad),
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }

    esconder() {
        Keyboard.dismiss();
        this.state.bottomAnim.setValue(-this.props.alturaComponente);
        Animated.parallel([
            Animated.timing(this.state.bottomAnim, {
                toValue: 0,
                easing: Easing.in(Easing.quad),
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(this.state.fadeAnim, {
                toValue: 0,
                delay: 100,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start((result) => {
            this.setState({ mostrarLayout: false });
        });
    }

    render() {
        const alturaComponente = this.props.alturaComponente;
        if (!this.state.mostrarLayout) {
            return null;
        }

        return (
            // <SafeAreaInsetsContext.Consumer>
            //     {(insets) => (
                    <View
                        key="custom-form-sheet"
                        style={[styles.container, { bottom: 0/*this.state.keyboardHeight*/ }]}
                        ref={this.props.innerRef}
                        onLayout={this.onLayoutSelfHandler}>
                        <Pressable style={styles.fundoPressable} onPress={this.onPressFundoHandler}>
                            <Animated.View style={[styles.fundo, { opacity: this.state.fadeAnim }]}></Animated.View>
                        </Pressable>
                        <View
                            key="componenteContainer"
                            style={[
                                styles.componenteContainer,
                                { width: this.state.selfLayout.width, height: alturaComponente },
                            ]}>
                            <Animated.View
                                style={[
                                    styles.conteudo,
                                    {
                                        height: alturaComponente,
                                        width: this.state.selfLayout.width,
                                        bottom: -alturaComponente,
                                        transform: [{ translateY: this.state.bottomAnim }, { translateX: 0 }],
                                    },
                                ]}>
                                <View onLayout={this.onLayoutComponenteHandler} style={{ height: alturaComponente }}>
                                    {[this.props.componente]}
                                </View>
                            </Animated.View>
                        </View>
                    </View>
            //     )}
            // </SafeAreaInsetsContext.Consumer>
        );
    }
}

// const CustomFormSheet = React.forwardRef<View, { componente: JSX.Element }>((props, ref) => (
//     <SafeAreaProvider>
//         <CustomFormSheetLocal {...props} innerRef={ref} />
//     </SafeAreaProvider>
// ));
// CustomFormSheet.displayName = "CustomFormSheet";
// export default CustomFormSheet;

/*
const CustomFormSheet = forwardRef(({ aberto, componente, style, onClose }: CustomFormSheetProps, ref) => {
    const { temaAtivo } = useAppContext();
    const keyboardHeight = useKeyboard();
    const insets = useSafeAreaInsets();
    const styleProps = transformaEstilo(style, temaAtivo);
    const [mostrarLayout, setMostrarLayout] = useState<boolean>(false);
    const [componentLayout, setComponentLayout] = useState<LayoutRectangle>({ x: 0, y: 0, width: 0, height: 0 });
    const [selfLayout, setSelfLayout] = useState<LayoutRectangle>({ x: 0, y: 0, width: 0, height: 0 });

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const bottomAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (aberto && mostrarLayout) {
            bottomAnim.setValue(0);
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(bottomAnim, {
                    toValue: -componentLayout.height,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ]).start();
        } else if (mostrarLayout) {
            bottomAnim.setValue(-componentLayout.height);
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(bottomAnim, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ]).start((result) => {
                setMostrarLayout(false);
            });
        }
        if (aberto) {
            setMostrarLayout(true);
        }
    }, [aberto, mostrarLayout]);

    const onLayoutComponenteHandler = (event: LayoutChangeEvent) => {
        setComponentLayout(event.nativeEvent.layout);
    };
    const onLayoutSelfHandler = (event: LayoutChangeEvent) => {
        setSelfLayout(event.nativeEvent.layout);
    };

    const onPressFundoHandler = () => {
        onClose();
    };

    if (!mostrarLayout) {
        return null;
    }

    return (
        <View
            key="custom-form-sheet"
            style={[styles.container, { bottom: keyboardHeight + insets.bottom }]}
            ref={ref as ForwardedRef<View>}
            onLayout={onLayoutSelfHandler}>
            <Pressable style={styles.fundoPressable} onPress={onPressFundoHandler}>
                <Animated.View style={[styles.fundo, { opacity: fadeAnim }]}></Animated.View>
            </Pressable>
            <View
                key="componenteContainer"
                style={[styles.componenteContainer, { width: selfLayout.width, height: 184 }]}>
                <Animated.View
                    style={[
                        styles.conteudo,
                        {
                            height: 184,
                            width: selfLayout.width,
                            transform: [{ translateY: bottomAnim }, { translateX: 0 }],
                        },
                    ]}>
                    <View style={[styles.componente,{bottom: -componentLayout.height}]} onLayout={onLayoutComponenteHandler}>
                        {[componente]}
                    </View>
                </Animated.View>
            </View>
        </View>
    );
});
*/
// CustomFormSheet.displayName = "CustomFormSheet";
// export default CustomFormSheet;

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        backgroundColor: "transparent",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
    },
    fundoPressable: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        //backgroundColor: "#ff00ff77",
    },
    fundo: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.47)",
    },
    componenteContainer: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
    },
    conteudo: { flex: 1 },
    componente: {
        //position: "absolute",
        //backgroundColor: "#00ff0077",
        // top: 0,
        // left: 0,
        // right: 0,
        // bottom: 0,
    },
});
