import StyleDictionary from 'style-dictionary';
import { register } from '@tokens-studio/sd-transforms';

// Регистрируем официальные трансформы Tokens Studio (W3C DTCG, fontFamilies -> fontFamily и др.)
register(StyleDictionary);

// Разворачиваем сеты Tokens Studio (global, Color/Light, Dimensions/Mode 1) в единое дерево
StyleDictionary.registerPreprocessor({
  name: 'mindmetric-unwrap',
  preprocessor: (dictionary) => {
    const out = {};

    // 1. Разворачиваем global (шрифты, Inter, shadow, motion, z-index, breakpoint)
    if (dictionary.global) {
      Object.assign(out, dictionary.global);
    }

    // 2. Берём светлую палитру Color/Light как основную ветку color
    if (dictionary['Color/Light']) {
      out.color = dictionary['Color/Light'];
    }

    // 3. Разворачиваем Dimensions/Mode 1 и добавляем единицы px для space, radius и font.size
    const dims = dictionary['Dimensions/Mode 1'];
    if (dims) {
      const toPxGroup = (group) =>
        Object.fromEntries(
          Object.entries(group).map(([k, v]) => [
            k,
            { ...v, $type: 'dimension', $value: `${v.$value}px` },
          ])
        );

      if (dims.space) out.space = toPxGroup(dims.space);
      if (dims.radius) out.radius = toPxGroup(dims.radius);
      if (dims.font) {
        out.font = {
          ...dims.font,
          ...(dims.font.size ? { size: toPxGroup(dims.font.size) } : {}),
        };
      }
    }

    return out;
  },
});

export default {
  source: ['tokens.json'],
  preprocessors: ['mindmetric-unwrap', 'tokens-studio'],
  platforms: {
    css: {
      transformGroup: 'tokens-studio',
      transforms: ['name/kebab'],
      buildPath: 'build/css/',
      files: [
        {
          destination: 'variables.css',
          format: 'css/variables',
          options: { outputReferences: true },
        },
      ],
    },
    tailwind: {
      transformGroup: 'tokens-studio',
      buildPath: 'build/tailwind/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/esm',
        },
      ],
    },
    ios: {
      transformGroup: 'ios-swift',
      buildPath: 'build/ios/',
      files: [
        {
          destination: 'Tokens.swift',
          format: 'ios-swift/class.swift',
          options: { className: 'MindMetricTokens' },
          filter: (token) => ['color', 'dimension', 'number'].includes(token.$type),
        },
      ],
    },
    android: {
      transformGroup: 'android',
      buildPath: 'build/android/',
      files: [
        {
          destination: 'colors.xml',
          format: 'android/colors',
          filter: (token) => token.$type === 'color',
        },
        {
          destination: 'dimens.xml',
          format: 'android/dimens',
          filter: (token) => token.$type === 'dimension',
        },
      ],
    },
  },
};