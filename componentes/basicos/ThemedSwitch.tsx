import { useAppContext } from "@/context/AppContext";
import { transformaEstilo } from "@/utils/StyleSheetHelpers";
import { ForwardedRef, forwardRef } from "react";
import { Switch, SwitchProps } from "react-native";

const ThemedSwitch = forwardRef(({ style, ...otherProps }: SwitchProps, ref) => {
    const { temaAtivo } = useAppContext();
    const styleProps = transformaEstilo(style, temaAtivo);
    return <Switch style={styleProps} {...otherProps} ref={ref as ForwardedRef<Switch>} />;
});

ThemedSwitch.displayName = "ThemedSwitch";
export default ThemedSwitch;
