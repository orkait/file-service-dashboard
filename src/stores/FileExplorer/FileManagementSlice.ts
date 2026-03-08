import type { ApiResponse } from "@/interfaces/FEApiResponse";
import type { IFEFileManagementSlice } from "@/interfaces/FEFileManagementSlice";
import type FileNode from "@/interfaces/FileNode";
import { toast } from "sonner";
import { type StateCreator } from "zustand";
import type { FileExplorerState } from "./FileExplorerStore";

const createFEFileManagementSlice: StateCreator<IFEFileManagementSlice> = (
    set,
    get
) => ({
    loading: false,
    preventFetching: true,
    time: 0,
    fileList: [],
    error: false,
    activePath: "/",
    setFileList: (fileList: FileNode[]) => {
        set({ fileList });
    },
    setActivePath: (directory: string) => {
        set({ activePath: directory });
    },
    moveToUpperDirectory: () => {
        const { activePath } = get();
        if (activePath === "/") return; // Already at root
        const pathParts = activePath.split("/").filter((part) => part.length > 0);
        pathParts.pop(); // Remove the last part
        const newPath =
            "/" + pathParts.join("/") + (pathParts.length > 0 ? "/" : "");
        set({ activePath: newPath });
    },
    getDirectoryContents: async (path?: string) => {
        const mockFiles: FileNode[] = [
            {
                name: "src",
                path: "/src",
                size: "4.0 KB",
                type: "directory",
                is_dir: true,
                mod_time: "2024-07-29 10:00:00",
                user: "user",
                group: "group",
                mode: "drwxr-xr-x",
            },
            {
                name: "public",
                path: "/public",
                size: "4.0 KB",
                type: "directory",
                is_dir: true,
                mod_time: "2024-07-29 10:00:00",
                user: "user",
                group: "group",
                mode: "drwxr-xr-x",
            },
            {
                name: "package.json",
                path: "/package.json",
                size: "1.2 KB",
                type: "application/json",
                is_dir: false,
                mod_time: "2024-07-29 10:00:00",
                user: "user",
                group: "group",
                mode: "-rw-r--r--",
            },
            {
                name: "README.md",
                path: "/README.md",
                size: "0.5 KB",
                type: "text/markdown",
                is_dir: false,
                mod_time: "2024-07-29 10:00:00",
                user: "user",
                group: "group",
                mode: "-rw-r--r--",
            },
        ];

        if (get().preventFetching) {
            set({ preventFetching: false });
            return;
        }

        const { activePath } = get();
        const targetPath = path ? path : activePath;

        set({ loading: true });

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        set({
            error: false,
            fileList: mockFiles,
            loading: false,
        });

        if (path) {
            set({ preventFetching: true });
            get().setActivePath(targetPath);
        } else {
            (get() as FileExplorerState).addToHistory(targetPath);
        }
    },
});

export default createFEFileManagementSlice;
