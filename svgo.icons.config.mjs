export default {
  multipass: true,
  plugins: [
    'preset-default',
    {
      name: 'convertColors',
      params: { currentColor: true },
    },
  ],
};