export const svg = (raw) => {
    const viewBox = raw.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 20 20'
    const body = raw.replace(/^<svg[^>]*>|<\/svg>$/g, '')
    return { body, viewBox }
}
