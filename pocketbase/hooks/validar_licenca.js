routerAdd(
  'POST',
  '/backend/v1/validar-licenca',
  (e) => {
    const body = e.requestInfo().body || {}
    const chave = body.chave || ''

    if (!chave) {
      return e.badRequestError('Chave de licença obrigatória')
    }

    // Simulated validation logic - hashing host + key or simple match
    const expectedHash = $security.md5('SKIP-CLOUD-' + chave)

    // In a real scenario we compare hashes, here we simulate success if key > 5 chars
    if (chave.length < 5) {
      return e.badRequestError('Chave de licença inválida')
    }

    try {
      const configCol = $app.findCollectionByNameOrId('configuracoes')
      const records = $app.findRecordsByFilter('configuracoes', '', '', 1, 0)

      if (records && records.length > 0) {
        const config = records[0]
        config.set('chave_licenca', chave)
        config.set('ativada', true)
        $app.save(config)
        return e.json(200, { success: true, message: 'Licença ativada com sucesso' })
      }

      return e.notFoundError('Configuração não encontrada')
    } catch (err) {
      return e.internalServerError('Erro ao salvar licença')
    }
  },
  $apis.requireSuperuserOrOwnerAuth(),
)
