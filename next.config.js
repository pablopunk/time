const path = require('path')

module.exports = {
  outputFileTracingRoot: __dirname,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://hello.notlify.app; connect-src 'self' https://hello.notlify.app; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'",
          },
        ],
      },
    ]
  },
}
