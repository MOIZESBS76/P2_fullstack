import { useEffect, useState } from 'react'
import { getProdutos, archiveProduto, Produto } from '@/services/api'
import { ProductCard } from '@/components/ProductCard'
import { useRealtime } from '@/hooks/use-realtime'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/hooks/use-toast'
import { Search, Info } from 'lucide-react'
import { differenceInDays, parseISO } from 'date-fns'

export default function Dashboard() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [condicaoFilter, setCondicaoFilter] = useState('all')
  const { toast } = useToast()

  const loadData = async () => {
    try {
      const data = await getProdutos()
      setProdutos(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  useRealtime('produtos', () => {
    loadData()
  })

  const handleArchive = async (id: string) => {
    if (confirm('Deseja arquivar esta etiqueta?')) {
      try {
        await archiveProduto(id)
        toast({ title: 'Arquivado com sucesso' })
      } catch (err) {
        toast({ title: 'Erro ao arquivar', variant: 'destructive' })
      }
    }
  }

  const filtered = produtos.filter((p) => {
    const matchName = p.nome.toLowerCase().includes(search.toLowerCase())
    const matchCond = condicaoFilter === 'all' || p.condicao === condicaoFilter
    return matchName && matchCond
  })

  const urgentCount = produtos.filter(
    (p) => differenceInDays(parseISO(p.data_validade), new Date()) <= 3,
  ).length

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel de Controle</h1>
          <p className="text-muted-foreground mt-1">Gerencie suas etiquetas ativas</p>
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <div className="bg-primary/10 text-primary px-4 py-3 rounded-lg flex-1 md:flex-none flex items-center justify-between gap-4">
            <div className="text-sm font-medium">Ativas</div>
            <div className="text-2xl font-bold">{produtos.length}</div>
          </div>
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg flex-1 md:flex-none flex items-center justify-between gap-4">
            <div className="text-sm font-medium">Urgentes</div>
            <div className="text-2xl font-bold">{urgentCount}</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome..."
            className="pl-9 bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={condicaoFilter} onValueChange={setCondicaoFilter}>
          <SelectTrigger className="w-full sm:w-[180px] bg-white">
            <SelectValue placeholder="Condição" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="Refrigerado">Refrigerado</SelectItem>
            <SelectItem value="Congelado">Congelado</SelectItem>
            <SelectItem value="Seco">Seco</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-64 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} produto={p} onArchive={handleArchive} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-muted-foreground/30">
          <Info className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium">Nenhuma etiqueta encontrada</h3>
          <p className="text-muted-foreground">Tente ajustar seus filtros ou cadastre uma nova.</p>
        </div>
      )}
    </div>
  )
}
