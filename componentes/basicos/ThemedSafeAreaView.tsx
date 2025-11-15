import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { ForwardedRef, forwardRef } from "react";
import { View } from "react-native";
import { SafeAreaView, SafeAreaViewProps } from "react-native-safe-area-context";

const ThemedSafeAreaView = forwardRef(({ style, ...otherProps }: SafeAreaViewProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <SafeAreaView style={styleProps} {...otherProps} ref={ref as ForwardedRef<View>} />;
});

ThemedSafeAreaView.displayName = "ThemedSafeAreaView";
export default ThemedSafeAreaView;
