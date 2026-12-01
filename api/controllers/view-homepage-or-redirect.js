module.exports = {


  friendlyName: 'View homepage or redirect',


  description: 'Display or redirect to the appropriate homepage, depending on login status.',


  exits: {

    success: {
      statusCode: 200,
      description: 'Requesting user is a guest, so show the public landing page.',
      viewTemplatePath: 'pages/homepage'
    },

    redirect: {
      responseType: 'redirect',
      description: 'Requesting user is logged in, so redirect to the internal welcome page.'
    },

  },


  fn: async function () {

    if (this.req.me) {
      throw {redirect: '/welcome'};
    }

    const file = {
      routes: [
        {verb: 'GET', path: '/aerodromo', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/destino', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/hotel', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/origem', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/passeio', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/transfer', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/turista', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/viagem', params: [{name: '', type: ''}]},
        {verb: 'GET', path: '/viagem/:id', params: [{name: '', type: ''}]},
        {verb: 'POST', path: '/viagem', body: {dtInicio: '', dtTermino: '', turistaId: 0, origemId: 0, destinoId: 0}},
      ]
    };

    const pretty = require('pretty-print-json');
    return {
      routes: pretty.prettyPrintJson.toHtml(file.routes, {}),
    };

  }


};
