migrate(
  (app) => {
    // 1. Seed Config
    const configCol = app.findCollectionByNameOrId('configuracoes')
    if (app.countRecords('configuracoes') === 0) {
      const config = new Record(configCol)
      config.set('chave_licenca', 'INITIAL-KEY-1234')
      config.set('ativada', true) // Activated by default to avoid blocking user immediately
      app.save(config)
    }

    // 2. Seed Users
    const users = app.findCollectionByNameOrId('_pb_users_auth_')

    let adminId = null

    // Seed first admin
    try {
      const r = app.findAuthRecordByEmail('_pb_users_auth_', 'admin@etiqueta.com')
      adminId = r.id
    } catch (_) {
      const admin = new Record(users)
      admin.setEmail('admin@etiqueta.com')
      admin.setPassword('Skip@Pass')
      admin.setVerified(true)
      admin.set('name', 'Administrador Geral')
      admin.set('role', 'admin')
      admin.set('active', true)
      app.save(admin)
      adminId = admin.id
    }

    // Seed Moizes
    let moizesId = null
    try {
      const r = app.findAuthRecordByEmail('_pb_users_auth_', 'moizesbs76@gmail.com')
      r.set('role', 'admin') // Ensure role is admin
      r.set('active', true)
      app.save(r)
      moizesId = r.id
    } catch (_) {
      const moizes = new Record(users)
      moizes.setEmail('moizesbs76@gmail.com')
      moizes.setPassword('Skip@Pass')
      moizes.setVerified(true)
      moizes.set('name', 'Moizes')
      moizes.set('role', 'admin')
      moizes.set('active', true)
      app.save(moizes)
      moizesId = moizes.id
    }

    // 3. Seed Product
    const prodCol = app.findCollectionByNameOrId('produtos')
    try {
      app.findFirstRecordByData('produtos', 'nome', 'Molho de Tomate Artesanal')
    } catch (_) {
      const prod = new Record(prodCol)
      prod.set('nome', 'Molho de Tomate Artesanal')
      prod.set('lote', 'L-001')

      const now = new Date()
      const plus5 = new Date()
      plus5.setDate(now.getDate() + 5)

      prod.set('data_preparo', now.toISOString().split('T')[0] + ' 12:00:00.000Z')
      prod.set('data_validade', plus5.toISOString().split('T')[0] + ' 12:00:00.000Z')
      prod.set('responsavel', adminId)
      prod.set('condicao', 'Refrigerado')
      prod.set('ativo', true)

      app.save(prod)
    }
  },
  (app) => {
    // Optional down migration logic if needed
  },
)
