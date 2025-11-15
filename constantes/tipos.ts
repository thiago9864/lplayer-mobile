import { TemaTipo } from "./cores";

export type PageState = "INIT" | "LOADING" | "READY" | "ERROR";

//export type TemaTipo = { [key: string]: string };

export interface TemasOpcaoTipo {
    nome: string;
    tema: TemaTipo;
}

export interface AppContextType {
    temasDisponiveis: TemasOpcaoTipo[];
    temaAtivo: TemaTipo;
    temaAtivoIndice: number;
    artistaSelecionado: ArtistaTipo | undefined;
    musicaReproduzindo: MusicaTipo | undefined;
    abreModalEditarPlaylist: boolean;
    setTemaAtivo: (indice: number) => void;
    setArtistaSelecionado: (artista: ArtistaTipo | undefined) => void;
    setMusicaReproduzindo: (musica: MusicaTipo | undefined) => void;
    setAbreModalEditarPlaylist: (aberto: boolean) => void;
    alturaHeader: number;
}

export interface MusicaTipo {
    id: number;
    ordem: number;
    arquivo: string;
    caminho: string;
    fonteId: number;
    duracao: number;
    titulo: string;
    artista: string;
    album: string;
    capaAlbum?: string;
    ano: number;
    compositor: string;
    disco: string;
    faixa: string;
    totalReproducoes: number;
}

export enum EstadosItemMusica {
    DEFAULT,
    SELECTED_PLAY,
    SELECTED_PAUSE,
    OFFLINE,
}

export interface PlaylistTipo {
    id: number;
    nome: string;
    capa?: string;
    numMusicas: number;
    totalDuracao: number;
    nomeDispositivo: string;
}

export interface AlbumTipo {
    id: number;
    nome: string;
    nomeArtista: string;
    capa?: string;
    numMusicas: number;
}

export interface SectionDataAlbum {
    album: AlbumTipo;
    musica: MusicaTipo;
}
export interface SectionAlbum {
    album: AlbumTipo;
    data: SectionDataAlbum[];
}

export interface ArtistaTipo {
    id: number;
    nome: string;
    capa?: string;
}

export interface ItemContextMenu {
    nome: string;
    tag: string;
}

export enum EstadosItemFonte {
    DEFAULT,
    SELECTED,
    OFFLINE,
}

export enum EstadosBotao {
    DEFAULT,
    SELECTED,
    DISABLED,
}

export enum TiposFontes {
    DIRETORIO,
}
export interface InfoDiretorio {
    caminho: string;
    diretorios: number;
    dirSelecionados: number;
}
export interface FonteTipo {
    id: number;
    nome: string;
    tipo: TiposFontes;
    infoDiretorio?: InfoDiretorio;
}

export enum EstadosItemDispositivo {
    DEFAULT,
    SELECTED,
}
export interface DispositivoTipo {
    id: number;
    nome: string;
}

export enum EstadosReproducao {
    VAZIO,
    REPRODUZINDO,
    PAUSADO,
}

export enum EstadosItemCheckbox {
    DESMARCADO,
    INDETERMINADO,
    MARCADO,
}

export interface DispositivoSincronizado {
    id: number;
    nome: string;
    codigo: string;
    diretorio: string;
}
