import pb from '@/lib/pocketbase/client'
import { RecordModel } from 'pocketbase'

export interface Produto extends RecordModel {
  nome: string
  lote?: string
  data_preparo: string
  data_validade: string
  responsavel: string
  condicao: 'Refrigerado' | 'Congelado' | 'Seco'
  ativo: boolean
  expand?: { responsavel?: RecordModel }
}

export const getProdutos = (filter = 'ativo = true') =>
  pb
    .collection('produtos')
    .getFullList<Produto>({ filter, expand: 'responsavel', sort: 'data_validade' })

export const getProduto = (id: string) =>
  pb.collection('produtos').getOne<Produto>(id, { expand: 'responsavel' })

export const createProduto = (data: Partial<Produto>) =>
  pb.collection('produtos').create<Produto>(data)

export const archiveProduto = (id: string) => pb.collection('produtos').update(id, { ativo: false })

export const getLogs = () =>
  pb.collection('log_acoes').getList(1, 100, { sort: '-created', expand: 'usuario_id' })

export const getUsers = () => pb.collection('users').getFullList()

export const updateUserRole = (id: string, role: string) =>
  pb.collection('users').update(id, { role })

export const toggleUserStatus = (id: string, active: boolean) =>
  pb.collection('users').update(id, { active })

export const validateLicense = (chave: string) =>
  pb.send('/backend/v1/validar-licenca', {
    method: 'POST',
    body: JSON.stringify({ chave }),
    headers: { 'Content-Type': 'application/json' },
  })
