import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { ForwardedRef, forwardRef } from "react";
import { View, ViewProps } from "react-native";

const ThemedView = forwardRef(({ style, ...otherProps }: ViewProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <View style={styleProps} {...otherProps} ref={ref as ForwardedRef<View>} />;
});

ThemedView.displayName = "ThemedView";
export default ThemedView;
