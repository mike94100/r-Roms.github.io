import type { PageLoad } from "./$types.js";
import { type DownloadRow, type FileType, extendSite } from "#lib/types.js";
import { } from "#lib/data/sites.js";

const header: string = "Xbox One"
const EmulatorPath: string = "Xbox_One_emulators#Emulators_and_compatibility_layers"

const downloads: DownloadRow[] = [
    {
        title: "TBD",
        downloads: [
        ],
        torrents: [
        ]
    }
];

const fileTypes: FileType[] = [
    {
        extension: ".iso",
        recommended: true,
        notes: "Standard disc image format. Can be a raw dump or trimmed. " +
        "Trimmed is recommended."
    },
    {
        extension: "STFS",
        recommended: true,
        notes: "Secure Transacted File System (STFS) container file format. " +
        "Digital games are stored as directories of files. " +
        "Xbox Live Arcade (XBLA), Xbox Live Indie Games (XBLIG), " +
        "updates, DLC, saves are stored as singular files."
    },
];

export const load: PageLoad = () => {    
    return { header, EmulatorPath, downloads, fileTypes };
};