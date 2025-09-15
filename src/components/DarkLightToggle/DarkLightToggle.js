'use client';
import React from 'react';
import { Sun, Moon } from 'react-feather';
import VisuallyHidden from '@/components/VisuallyHidden';
import Cookie from 'js-cookie';
import { LIGHT_TOKENS, DARK_TOKENS } from '@/constants';

function DarkLightToggle({ initialTheme, ...delegated }) {
  const [theme, setTheme] = React.useState(initialTheme);


  function handleThemeClick() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';

    // Toggle state for the icon rendering
    setTheme(nextTheme);

    // Set current cookie
    Cookie.set('color-theme', nextTheme, {
      expires: 1000
    });

    // Update the DOM with new Colors
    const root = document.documentElement;
    const colors = nextTheme === 'light' ? LIGHT_TOKENS : DARK_TOKENS;

    // Set data-attribute, to enable applying CSS
    // conditionally based on the theme.
    root.setAttribute('data-color-theme', nextTheme);

    // Loop over coolors and set the new style properties inline on the HTML tag2
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    })
  }


  return (
    <button onClick={handleThemeClick} {...delegated}>
      {theme === 'light' ?
        <Sun size="1.5rem" />
        :
        <Moon size="1.5rem" />
      }
      <VisuallyHidden>
        Toggle dark / light mode
      </VisuallyHidden>
    </button>
  );
}

export default DarkLightToggle;
