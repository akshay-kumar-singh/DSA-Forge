import type { BeforeMount } from '@monaco-editor/react';

/**
 * Monaco in the app's colours: DeskCharm's night (dark) and the portfolio's paper (light),
 * with gold for the cursor, the active line number and the selection. Syntax colours are
 * Monaco's own (inherit), so code reads the way it always has.
 */
export const defineForgeThemes: BeforeMount = (monaco) => {
  monaco.editor.defineTheme('forge-night', {
    base: 'vs-dark',
    inherit: true,
    rules: [{ token: 'comment', foreground: '8c8475', fontStyle: 'italic' }],
    colors: {
      'editor.background': '#1c1811',
      'editor.foreground': '#f6f1e6',
      'editorGutter.background': '#1c1811',
      'editorLineNumber.foreground': '#5f5748',
      'editorLineNumber.activeForeground': '#e2c264',
      'editorCursor.foreground': '#e2c264',
      'editor.lineHighlightBackground': '#241f16',
      'editor.lineHighlightBorder': '#241f16',
      'editor.selectionBackground': '#e2c26440',
      'editor.inactiveSelectionBackground': '#e2c26422',
      'editorIndentGuide.background1': '#2f291e',
      'editorIndentGuide.activeBackground1': '#463d2d',
      'editorWidget.background': '#241f16',
      'editorWidget.border': '#463d2d',
      'editorSuggestWidget.background': '#241f16',
      'editorSuggestWidget.selectedBackground': '#2c261b',
      'scrollbarSlider.background': '#463d2d80',
    },
  });
  monaco.editor.defineTheme('forge-paper', {
    base: 'vs',
    inherit: true,
    rules: [{ token: 'comment', foreground: '8c8475', fontStyle: 'italic' }],
    colors: {
      'editor.background': '#fffdf8',
      'editor.foreground': '#15120c',
      'editorGutter.background': '#fffdf8',
      'editorLineNumber.foreground': '#b5ab98',
      'editorLineNumber.activeForeground': '#8a6a12',
      'editorCursor.foreground': '#8a6a12',
      'editor.lineHighlightBackground': '#faf6ec',
      'editor.lineHighlightBorder': '#faf6ec',
      'editor.selectionBackground': '#e2c26466',
      'editor.inactiveSelectionBackground': '#e2c26433',
      'editorIndentGuide.background1': '#ebe4d4',
      'editorIndentGuide.activeBackground1': '#ddd2bb',
      'editorWidget.background': '#ffffff',
      'editorWidget.border': '#ddd2bb',
      'editorSuggestWidget.background': '#ffffff',
      'editorSuggestWidget.selectedBackground': '#f7f0dd',
      'scrollbarSlider.background': '#ddd2bb99',
    },
  });
};

/** The Monaco theme name for the app's theme. */
export const forgeTheme = (theme: 'dark' | 'light') => (theme === 'dark' ? 'forge-night' : 'forge-paper');
