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
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://hello.notflix.us; connect-src 'self' https://hello.notflix.us; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'",
          },
        ],
      },
    ]
  },
}
