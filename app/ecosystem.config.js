
module.exports = {
  apps: [{
    script: 'node_modules/.bin/next',
    args: 'start',
    env_production: {
        name: "helloworld-nextjs-prod",
        NODE_ENV: "production",
        PORT: 3000,
    },
    env_development: {
        name: "helloworld-nextjs-stg",
        NODE_ENV: "development",
        PORT: 3001,
    }
  }]
}
