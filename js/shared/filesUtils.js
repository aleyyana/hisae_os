
import { finderData } from "../apps/finder/finderData.js";

// Find an item anywhere in the file system
export function findFileById(id, node = finderData.home) {
    if (!node) return null;

    if (node.id === id) return node;

    if (node.children) {
        for (const child of node.children) {
            const result = findFileById(id, child);
            if (result) return result;
        }
    }

    return null;
}

// Get folder contents
export function getFolderContents(folderId) {
    const folder = findFileById(folderId);

    if (!folder || folder.type !== "folder") {
        return [];
    }

    return folder.children || [];
}

// Get breadcrumbs
export function getBreadcrumbs(itemId) {
    const path = [];

    function search(node, targetId, currentPath = []) {
        const newPath = [...currentPath, node];

        if (node.id === targetId) {
            path.push(...newPath);
            return true;
        }

        if (node.children) {
            for (const child of node.children) {
                if (search(child, targetId, newPath)) {
                    return true;
                }
            }
        }

        return false;
    }

    search(finderData.home, itemId);

    return path;
}

// Get all files of a specific type
export function getFilesByType(type) {
    const results = [];

    function scan(node) {
        if (node.type === "file" && node.extension === type) {
            results.push(node);
        }

        node.children?.forEach(scan);
    }

    scan(finderData.home);

    return results;
}
