module.exports = [
  {
    source: '/es',
    has: [
      {
        type: 'host',
        value: 'www.marioaguiar.dev',
      },
    ],
    destination: 'https://marioaguiar.dev/',
    permanent: true,
    locale: false,
  },
  {
    source: '/es/:path*',
    has: [
      {
        type: 'host',
        value: 'www.marioaguiar.dev',
      },
    ],
    destination: 'https://marioaguiar.dev/:path*',
    permanent: true,
    locale: false,
  },
  {
    source: '/:path*',
    has: [
      {
        type: 'host',
        value: 'www.marioaguiar.dev',
      },
    ],
    destination: 'https://marioaguiar.dev/:path*',
    permanent: true,
    locale: false,
  },
  {
    source: '/conferencias',
    destination: '/conferences',
    permanent: true,
  },
  {
    source: '/how-to-take-full-advantage-of-your-wordpress-sidebar',
    destination: '/blog/how-to-take-full-advantage-of-your-wordpress-sidebar',
    permanent: true,
  },
  {
    source: '/display-rss-feed-in-wordpress',
    destination: '/blog/display-rss-feed-in-wordpress',
    permanent: true,
  },
  {
    source: '/wordpress-transients-what-are-they-and-how-do-i-eat-them',
    destination:
      '/blog/wordpress-transients-what-are-they-and-how-do-i-eat-them',
    permanent: true,
  },
  {
    source: '/understanding-the-wordpress-loop',
    destination: '/blog/understanding-the-wordpress-loop',
    permanent: true,
  },
  {
    source: '/creating-a-contact-form-with-php-and-angularjs',
    destination: '/blog/creating-a-contact-form-with-php-and-angularjs',
    permanent: true,
  },
  {
    source: '/writing-a-download-manager-plugin-with-wordpress',
    destination: '/blog/writing-a-download-manager-plugin-with-wordpress',
    permanent: true,
  },
  {
    source: '/thoughts-about-impostor-syndrome',
    destination: '/blog/thoughts-about-impostor-syndrome',
    permanent: true,
  },
  {
    source: '/primeros-pasos-con-vue-js',
    destination: '/blog/first-steps-with-vue-js',
    permanent: true,
  },
  {
    source: '/eliminar-elementos-de-un-array-en-javascript',
    destination: '/blog/delete-item-from-array-javascript',
    permanent: true,
  },
  {
    source: '/la-importancia-de-no-usar-ftp',
    destination: '/blog/the-importance-of-not-using-ftp',
    permanent: true,
  },
  {
    source: '/como-manejar-wordpress-utilizando-git',
    destination: '/blog/how-to-manage-wordpress-using-git',
    permanent: true,
  },
  {
    source: '/imagenes-de-produccion-en-ambiente-local-con-nginx',
    destination: '/blog/production-images-in-local-env-with-nginx',
    permanent: true,
  },
  {
    source: '/actualizar-un-fork-de-github',
    destination: '/blog/update-a-fork-in-github',
    permanent: true,
  },
  {
    source: '/consejos-para-trabajar-desde-casa',
    destination: '/blog/work-from-home-advice',
    permanent: true,
  },
  {
    source: '/compilando-css-y-javascript-con-wp-scripts',
    destination: '/blog/compiling-css-and-javascript-with-wp-scripts',
    permanent: true,
  },
  {
    source: '/orden-personalizado-de-arrays-en-php',
    destination: '/blog/custom-array-order-in-php',
    permanent: true,
  },
  {
    source: '/usar-arrays-en-sass',
    destination: '/blog/use-arrays-in-sass',
    permanent: true,
  },
  {
    source: '/cambiar-el-origin-de-un-repositorio-en-git',
    destination: '/blog/change-repo-origin-git',
    permanent: true,
  },
  {
    source: '/crear-enlaces-simbolicos-en-osx',
    destination: '/blog/create-symbolic-links-in-osx',
    permanent: true,
  },
  {
    source: '/implementando-throttle-en-vanilla-javascript',
    destination: '/blog/implementing-throttle-in-vanilla-javascript',
    permanent: true,
  },
  {
    source: '/reiniciando-el-blog',
    destination: '/blog/restarting-the-blog',
    permanent: true,
  },
  {
    source: '/capitalizar-primera-letra-con-javascript',
    destination: '/blog/capitalize-first-letter-with-javascript',
    permanent: true,
  },
  {
    source: '/copiar-peticiones-de-chrome-a-postman',
    destination: '/blog/copy-chrome-requests-to-postman',
    permanent: true,
  },
  {
    source: '/crear-una-pagina-de-opciones-en-wordpress-con-react',
    destination: '/blog/create-a-settings-page-in-wordpress-with-react',
    permanent: true,
  },
  {
    source: '/crear-una-pagina-de-opciones-en-wordpress-con-react-parte-2',
    destination: '/blog/create-a-settings-page-in-wordpress-with-react-part-2',
    permanent: true,
  },
  {
    source: '/crear-una-pagina-de-opciones-en-wordpress-con-react-parte-3',
    destination: '/blog/create-a-settings-page-in-wordpress-with-react-part-3',
    permanent: true,
  },
];
