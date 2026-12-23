import { resolveAssetUrl } from '../paths.js';

export const themes = {
    light: {
        logo: resolveAssetUrl('assets/imgs/logo-light.svg'),
        icon: "<i class='fa-solid fa-moon'></i>",
        logoFooter: resolveAssetUrl('assets/imgs/somente_nome_claro.svg'),
        logoIfba: resolveAssetUrl('assets/imgs/logo-ifba.png')
    },
    dark: {
        logo: resolveAssetUrl('assets/imgs/logo-dark.svg'),
        icon: "<i class='fa-solid fa-sun color-primary'></i>",
        logoFooter: resolveAssetUrl('assets/imgs/somente_nome_escuro.svg'),
        logoIfba: resolveAssetUrl('assets/imgs/logo-ifba-branca.png')
    }
};
