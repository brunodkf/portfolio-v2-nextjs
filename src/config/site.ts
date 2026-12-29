import type { Locale } from 'next-intl';

export const siteConfig = {
  url: 'https://brunodkf.dev',
  name: 'Bruno Furtado',
  email: 'bsouzacc@gmail.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/brunodkf/',
    github: 'https://github.com/brunodkf',
    instagram: 'https://www.instagram.com/brunodkf/',
    whatsapp: 'https://wa.me/5521971564659?text=Olá%2C%20Bruno!%20Encontrei%20seu%20portfólio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.%0A%0ATenho%20interesse%20em%20conhecer%20melhor%20seu%20trabalho%20e%20entender%20como%20podemos%20trabalhar%20juntos.',
  },
} as const;

export const resumePath: Record<Locale, string> = {
  pt: '/docs/bruno-furtado-curriculo-pt.pdf',
  en: '/docs/bruno-furtado-resume-en.pdf',
};

export const ogLocale: Record<Locale, string> = {
  pt: 'pt_BR',
  en: 'en_US',
};
