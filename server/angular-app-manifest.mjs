
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Portfolio/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Portfolio"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 28162, hash: 'cf354c096289e9d3a3a2389f5d3ece9eadfff3bc81a37722c5abd4b71f6391c8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 973, hash: '4c70df83c3461d4637567dc2d7e39dfe6f71b90205d517219bf179169a25a560', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 41899, hash: 'fa11ebd9a605168b4a042e2e731227b8e31afa74b5a37b42e71a7255e773c0c7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-YOJ5ZAQL.css': {size: 86527, hash: 'HRALsv2BNcA', text: () => import('./assets-chunks/styles-YOJ5ZAQL_css.mjs').then(m => m.default)}
  },
};
