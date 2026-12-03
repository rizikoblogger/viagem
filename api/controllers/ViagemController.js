/**
 * ViagemController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {

  post: async function (req, res) {
    const body = req.body;
    const {origemId, destinoId, turistaId} = body;
    const origem = await Origem.findOne({id: origemId});
    const destino = await Destino.findOne({id: destinoId});
    const turista = await Turista.findOne({id: turistaId});

    if (!origem || !destino || !turista) {
      return res.status(400).json({'message':'Dados referenciais inválidos'});
    }

    await Viagem.create({
      "dtInicio": body.dtInicio,
      "dtTermino": body.dtTermino,
      "turistaId": body.turistaId,
      "origemId": body.origemId,
      "destinoId": body.destinoId
    });

    return res.json(body);
  }
};

