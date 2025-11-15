import * as FileSystem from "expo-file-system";

export const NUM_TENTATIVAS_API = 3;

export const REGEX_LIMPA_CAMPOS: RegExp = /[\(\)\.\-\_\s]/gi;

export const DATE_FORMAT_DATA_PARAM = "yyyy-MM-dd";
export const DATE_FORMAT_DATA = "dd/MM/yyyy";
export const DATE_FORMAT_DATA_HORA = "dd/MM/yyyy 'as' HH:mm";
export const DATE_FORMAT_DATA_HORA_SEG = "dd/MM/yyyy 'as' HH:mm:ss";

export const PLAYLISTS_DIRECTORY = `${FileSystem.documentDirectory}playlists/`;

export function getCustomHeaderHeight() {
    return 54;
}
