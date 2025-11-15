import { TemaTipo } from "@/constantes/cores";
import { parseToken } from "@/utils/StyleSheetHelpers";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

export function materialCommunityDrawerIcon(
    props: { focused: boolean; color: string; size: number },
    iconName: any,
    tema: TemaTipo
) {
    const cor = props.focused ? parseToken(tema, "nav.item.ativo") : parseToken(tema, "nav.drawer.padrao");
    return <MaterialCommunityIcons size={props.size} style={{ color: cor }} name={iconName} />;
}

export function materialDrawerIcon(
    props: { focused: boolean; color: string; size: number },
    iconName: any,
    tema: TemaTipo
) {
    const cor = props.focused ? parseToken(tema, "nav.item.ativo") : parseToken(tema, "nav.drawer.padrao");
    return <MaterialIcons size={props.size} style={{ color: cor }} name={iconName} />;
}
