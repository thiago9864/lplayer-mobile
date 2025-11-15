import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { forwardRef } from "react";
import { Text, TextProps } from "react-native";

const ThemedText = forwardRef(({ style, ...otherProps }: TextProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <Text style={styleProps} {...otherProps} />;
});

ThemedText.displayName = "ThemedText";
export default ThemedText;
