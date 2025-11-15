import { temasLista } from "@/constantes/cores";
import { AppContextType } from "@/constantes/tipos";
import { getCustomHeaderHeight } from "@/constantes/valores";
import { createContext, useContext } from "react";

export const AppContext = createContext<AppContextType>({
    temasDisponiveis: temasLista,
    temaAtivo: { ...temasLista[0].tema },
    temaAtivoIndice: 0,
    artistaSelecionado: undefined,
    musicaReproduzindo: undefined,
    abreModalEditarPlaylist: false,
    setTemaAtivo: () => undefined,
    setArtistaSelecionado: () => undefined,
    setMusicaReproduzindo: () => undefined,
    setAbreModalEditarPlaylist: () => undefined,
    alturaHeader: getCustomHeaderHeight(),
});

export function useAppContext(): AppContextType {
    return useContext(AppContext);
}
