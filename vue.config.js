const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // Standalone landing at public/marketing/index.html → /marketing
  // Keep SPA fallback for the rest of the Vue routes.
  devServer: {
    historyApiFallback: {
      rewrites: [
        { from: /^\/marketing\/?$/, to: '/marketing/index.html' },
        { from: /./, to: '/index.html' },
      ],
    },
  },
})
