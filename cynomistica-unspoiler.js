// ==UserScript==
// @name         Cynomistica Unspoiler
// @namespace    http://tampermonkey.net
// @homepage     https://github.com/oyasumellisai/melli-helper
// @version      1.0
// @description  Unspoils your spoilers
// @author       Google Sloppa
// @match        *witcheffect.com/a-stream*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const unspoilCSS = `
        .spoilertext {
            color: white !important;
        }

        .spoilertext img {
            opacity: 1 !important;
        }
    `;

    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(unspoilCSS);
    } else {
        const style = document.createElement('style');
        style.textContent = unspoilCSS;
        (document.head || document.documentElement).appendChild(style);
    }
})();
