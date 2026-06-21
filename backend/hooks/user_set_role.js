onRecordCreateRequest((e) => {
  const count = $app.countRecords('_pb_users_auth_')

  if (count === 0) {
    e.record.set('role', 'admin')
    e.record.set('active', true)
  } else if (!e.record.getString('role')) {
    e.record.set('role', 'operador')
    e.record.set('active', true)
  } else {
    e.record.set('active', true)
  }

  return e.next()
}, '_pb_users_auth_')
