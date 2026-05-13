onRecordAfterUpdateSuccess((e) => {
  const logs = $app.findCollectionByNameOrId('log_acoes')
  const record = new Record(logs)

  const userId = e.auth ? e.auth.id : null
  const acao = 'Atualizou produto: ' + e.record.getString('nome')

  record.set('usuario_id', userId)
  record.set('acao', acao)
  record.set('produto_id', e.record.id)

  $app.save(record)

  return e.next()
}, 'produtos')
