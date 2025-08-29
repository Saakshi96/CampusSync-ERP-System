module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
   [
        'module-resolver',
        {
          alias: {
            "@":'./app',
            '@actions': './app/Actions',
            '@constants':'./app/Constants',
            '@components': './app/Components',
            '@screens': './app/src/screens',
            "@hooks" :'./app/hooks',
            "@redux" :'./app/redux'
          },
        },
      ],
      [
        'dotenv-import',
        {
          moduleName: '@env',
          path: '.env',
          safe: false,
          allowUndefined: true,
        },
      ],
    ],
  };
};
