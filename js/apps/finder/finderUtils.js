
/* =========================================
   HISAE OS — FINDER UTILITIES
========================================= */

import { finderData } from "./finderData.js";

/* Find an item anywhere in the file system */

export function findItem(id, node = finderData.home) {

    if (node.id === id) return node;

    if (!node.children) return null;

    for (const child of node.children) {

        const result = findItem(id, child);

        if (result) return result;

    }

    return null;
}


/* Get the breadcrumb path */

export function getItemPath(id, node = finderData.home, path = []) {

    const currentPath = [...path, node];

    if (node.id === id) {
        return currentPath;
    }

    if (!node.children) return null;

    for (const child of node.children) {

        const result = getItemPath(
            id,
            child,
            currentPath
        );

        if (result) return result;

    }

    return null;
}


/* Search through all folders */

export function searchItems(query, node = finderData.home, results = []) {

    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return results;

    if (
        node.id !== "home" &&
        node.name.toLowerCase().includes(normalizedQuery)
    ) {
        results.push(node);
    }

    if (node.children) {

        node.children.forEach(child => {
            searchItems(normalizedQuery, child, results);
        });

    }

    return results;
}


/* Get file icon */

export function getFileIcon(item) {

    if (item.type === "folder") return "📁";

    const icons = {
        txt: "📝",
        pdf: "📕",
        png: "🌸",
        jpg: "🌸",
        jpeg: "🌸",
        mp3: "🎵",
        mp4: "🎬",
        default: "📄"
    };

    return icons[item.extension] || icons.default;
}


/* Format item type */

export function getItemType(item) {

    if (item.type === "folder") return "Folder";

    return item.extension
        ? `${item.extension.toUpperCase()} File`
        : "File";
}
