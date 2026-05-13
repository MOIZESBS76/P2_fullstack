import { useEffect, useState } from 'react'
import { getLogs } from '@/services/api'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useToast } from '@/hooks/use-toast'
import { format, parseISO } from 'date-fns'
import { Loader2 } from 'lucide-react'

export default function AdminLogs() {
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getLogs()
        setLogs(res.items)
      } catch (err) {
        toast({ title: 'Erro ao carregar logs', variant: 'destructive' })
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Logs de Auditoria</h1>
        <p className="text-muted-foreground">Últimas 100 ações registradas</p>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[180px]">Data/Hora</TableHead>
              <TableHead>Usuário</TableHead>
              <TableHead>Ação</TableHead>
              <TableHead className="text-right">ID Relacionado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : (
              logs.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(parseISO(l.created), 'dd/MM/yyyy HH:mm:ss')}
                  </TableCell>
                  <TableCell className="font-medium text-sm">
                    {l.expand?.usuario_id?.name || l.expand?.usuario_id?.email || 'Sistema'}
                  </TableCell>
                  <TableCell className="text-sm">{l.acao}</TableCell>
                  <TableCell className="text-right text-xs font-mono text-muted-foreground">
                    {l.produto_id || '-'}
                  </TableCell>
                </TableRow>
              ))
            )}
            {logs.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  Nenhum log encontrado
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
