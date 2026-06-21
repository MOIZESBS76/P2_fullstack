migrate(
  (app) => {
    // Update existing users collection
    const users = app.findCollectionByNameOrId('_pb_users_auth_')

    if (!users.fields.getByName('role')) {
      users.fields.add(
        new SelectField({
          name: 'role',
          values: ['admin', 'operador'],
          required: true,
          maxSelect: 1,
        }),
      )
    }
    if (!users.fields.getByName('active')) {
      users.fields.add(new BoolField({ name: 'active' }))
    }
    app.save(users)

    // Create produtos collection
    const produtos = new Collection({
      name: 'produtos',
      type: 'base',
      listRule: "@request.auth.id != '' || ativo = true",
      viewRule: '', // Public can view via QR
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id != ''",
      deleteRule: "@request.auth.id != ''",
      fields: [
        { name: 'nome', type: 'text', required: true },
        { name: 'lote', type: 'text' },
        { name: 'data_preparo', type: 'date', required: true },
        { name: 'data_validade', type: 'date', required: true },
        {
          name: 'responsavel',
          type: 'relation',
          collectionId: '_pb_users_auth_',
          maxSelect: 1,
          required: true,
        },
        {
          name: 'condicao',
          type: 'select',
          values: ['Refrigerado', 'Congelado', 'Seco'],
          required: true,
          maxSelect: 1,
        },
        { name: 'ativo', type: 'bool' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_produtos_validade ON produtos (data_validade)',
        'CREATE INDEX idx_produtos_ativo ON produtos (ativo)',
      ],
    })
    app.save(produtos)

    // Create log_acoes collection
    const logs = new Collection({
      name: 'log_acoes',
      type: 'base',
      listRule: "@request.auth.role = 'admin'",
      viewRule: "@request.auth.role = 'admin'",
      createRule: null, // System only
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'usuario_id', type: 'relation', collectionId: '_pb_users_auth_', maxSelect: 1 },
        { name: 'acao', type: 'text', required: true },
        { name: 'produto_id', type: 'text' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
    })
    app.save(logs)

    // Create configuracoes collection
    const config = new Collection({
      name: 'configuracoes',
      type: 'base',
      listRule: '', // Public can read to check status
      viewRule: '',
      createRule: null, // Seeded only
      updateRule: "@request.auth.role = 'admin'",
      deleteRule: null,
      fields: [
        { name: 'chave_licenca', type: 'text' },
        { name: 'ativada', type: 'bool' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
    })
    app.save(config)
  },
  (app) => {
    app.delete(app.findCollectionByNameOrId('configuracoes'))
    app.delete(app.findCollectionByNameOrId('log_acoes'))
    app.delete(app.findCollectionByNameOrId('produtos'))
  },
)
