import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { Checkbox, CheckboxProps } from "expo-checkbox";
import { forwardRef } from "react";

const ThemedCheckBox = forwardRef(({ style, ...otherProps }: CheckboxProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <Checkbox style={styleProps} {...otherProps} /*ref={ref as ForwardedRef<View>}*/ />;
});

ThemedCheckBox.displayName = "ThemedCheckBox";
export default ThemedCheckBox;
