const projectRoot = new URL('../../', import.meta.url);

export function resolveAssetUrl(path) {
    if (!path) return '';

    // Os catálogos usam tanto ./assets/ quanto ../assets/ para os arquivos locais.
    const normalizedPath = path.replace(/^(?:\.\.?\/)+(?=assets\/)/, '');
    return new URL(normalizedPath, projectRoot).href;
}
