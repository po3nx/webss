module.exports = {
  apps: [
    {
      name: "ss",
      cwd: __dirname,
      script: "index.js",
      interpreter: "/opt/node26/bin/node",
      exec_mode: "fork",
      instances: 1,
      watch: false,
      time: true,
      merge_logs: true,
      env: {
        PUPPETEER_CACHE_DIR: "/home/maspung/.cache/puppeteer",
      },
    },
  ],
};
