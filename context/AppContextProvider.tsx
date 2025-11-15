import { temasLista, TemaTipo } from "@/constantes/cores";
import { ArtistaTipo, MusicaTipo, TemasOpcaoTipo } from "@/constantes/tipos";
import { getCustomHeaderHeight } from "@/constantes/valores";
import { JSX, useState } from "react";
import { AppContext } from "./AppContext";

export default function AppContextProvider({ children }: { children: React.ReactNode }): JSX.Element {
    const [temasDisponiveis, setTemasDisponiveis] = useState<TemasOpcaoTipo[]>(temasLista);
    const [temaAtivo, setTemaAtivo] = useState<TemaTipo>({ ...temasLista[0].tema });
    const [temaAtivoIndice, setTemaAtivoIndice] = useState<number>(0);
    const [artistaSelecionado, setArtistaSelecionado] = useState<ArtistaTipo | undefined>();
    const [musicaReproduzindo, setMusicaReproduzindo] = useState<MusicaTipo | undefined>();
    const [abreModalEditarPlaylist, setAbreModalEditarPlaylist] = useState<boolean>(false);

    const setTemaAtivoHandler = (indice: number) => {
        setTemaAtivoIndice(()=>{
            return indice
        })
        setTemaAtivo(() => {
            return {
                ...temasLista[indice].tema,
            };
        });
    };

    return (
        <AppContext.Provider
            value={{
                temasDisponiveis,
                temaAtivo,
                temaAtivoIndice,
                artistaSelecionado,
                musicaReproduzindo,
                abreModalEditarPlaylist,
                setArtistaSelecionado,
                setMusicaReproduzindo,
                setAbreModalEditarPlaylist,
                setTemaAtivo: setTemaAtivoHandler,
                alturaHeader: getCustomHeaderHeight(),
            }}>
            {children}
        </AppContext.Provider>
    );
}
