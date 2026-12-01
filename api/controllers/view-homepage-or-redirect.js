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
        {verb: 'GET', path: '/api/v1/aerodromo', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/destino', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/hotel', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/hotel/:id', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/origem', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/passeio', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/transfer', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/turista', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/viagem', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'GET', path: '/api/v1/viagem/:id', params: [{name: 'skip', type: 'number'},{name: 'limit', type: 'number'}]},
        {verb: 'POST', path: '/api/v1/viagem', body: {dtInicio: '', dtTermino: '', turistaId: 0, origemId: 0, destinoId: 0}},
      ]
    };

    const pretty = require('pretty-print-json');
    return {
      routes: pretty.prettyPrintJson.toHtml(file.routes, {}),
    };

  }


};
