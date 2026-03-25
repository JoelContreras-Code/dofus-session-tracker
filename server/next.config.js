require('dotenv').config()

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Sincronizar modelos al iniciar en desarrollo
  serverRuntimeConfig: {
    dbSync: process.env.NODE_ENV !== 'production'
  }
}

module.exports = nextConfig
