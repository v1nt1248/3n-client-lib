module.exports = {
  plugins: ['stylelint-scss'],
  extends: ['stylelint-config-standard', 'stylelint-config-recommended-scss', 'stylelint-config-recommended-vue'],
  ignoreFiles: ['/app/assets/**/*.css'],

  rules: {
    // kebab-case, with a leading underscore allowed for a component's private variables
    'custom-property-pattern': '^_?[a-z][a-z0-9]*(-[a-z0-9]+)*$',
    'length-zero-no-unit': null,
    'at-rule-empty-line-before': [
      'always',
      {
        ignore: ['after-comment'],
        ignoreAtRules: ['mixin'],
        except: ['first-nested'],
      },
    ],
    'no-empty-source': null,
    'no-descending-specificity': null,
    'color-function-notation': null,
    'selector-class-pattern': null,
    'alpha-value-notation': 'number',
    'import-notation': 'string',
    'media-feature-name-no-unknown': [
      true,
      {
        ignoreMediaFeatureNames: ['/^prefers-/'],
      },
    ],
    'value-keyword-case': null,
    // CSS Modules / Vue pseudo-classes; needed for plain .scss files (e.g. mixins.scss)
    // that are included into Vue components' styles. Same list as stylelint-config-recommended-vue.
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['deep', 'global', 'slotted'],
      },
    ],
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'include',
          'function',
          'return',
          'mixin',
          'if',
          'else',
          'for',
          'extend',
          'each',
          'content',
          'use',
          'font-feature-values',
          'character-variant',
          'styleset',
        ],
      },
    ],
    'at-rule-descriptor-no-unknown': [
      true,
      {
        ignoreDescriptors: {
          'font-feature-values': ['character-variant', 'styleset', 'swash', 'ornaments', 'annotation'],
        },
      },
    ],
    'property-no-unknown': [
      true,
      {
        ignoreSelectors: ['/.*Inter.*/'],
        ignoreAtRules: ['font-feature-values', 'character-variant', 'styleset'],
      },
    ],
    'shorthand-property-no-redundant-values': null,
    'declaration-property-value-no-unknown': null,
  },

  overrides: [
    {
      files: ['src/components/**/*.vue'],
      rules: {
        'declaration-property-value-disallowed-list': [
          {
            '/.*/': ['/var\\(--spacing-/', '/var\\(--font-\\d/'],
          },
          {
            message: 'Layout tokens belong to the page. Give the component its own variable with a fixed default.',
          },
        ],
      },
    },
  ],
};
