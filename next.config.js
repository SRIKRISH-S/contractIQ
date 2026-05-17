/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse'],
  },
  transpilePackages: ['react-markdown', 'remark-gfm', 'remark-parse', 'unified', 'bail', 'is-plain-obj', 'trough', 'vfile', 'vfile-message', 'unist-util-stringify-position', 'mdast-util-from-markdown', 'mdast-util-to-string', 'micromark', 'decode-named-character-reference', 'character-entities', 'mdast-util-to-hast', 'trim-lines', 'unist-util-is', 'unist-util-visit', 'unist-util-visit-parents', 'unist-util-position', 'unist-util-generated', 'hast-util-whitespace', 'property-information', 'hast-util-to-jsx-runtime', 'comma-separated-tokens', 'space-separated-tokens', 'estree-util-is-identifier-name'],
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
}

module.exports = nextConfig