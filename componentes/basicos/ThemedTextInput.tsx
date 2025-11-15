import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { forwardRef } from "react";
import { TextInput, TextInputProps } from "react-native";

const ThemedTextInput = forwardRef(({ style, ...otherProps }: TextInputProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <TextInput style={styleProps} {...otherProps} />;
});

ThemedTextInput.displayName = "ThemedTextInput";
export default ThemedTextInput;
