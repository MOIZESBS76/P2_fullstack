import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProduto, Produto } from '@/services/api'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { format, parseISO, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useAuth } from '@/hooks/use-auth'

export default function PublicProduct() {
  const { id } = useParams()
  const { user } = useAuth()
  const [produto, setProduto] = useState<Produto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (id) {
      getProduto(id)
        .then(setProduto)
        .catch(() => setError(true))
        .finally(() => setLoading(false))
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !produto) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-muted/30">
        <AlertCircle className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold text-center">Produto não encontrado</h1>
        <p className="text-muted-foreground mt-2 text-center">
          A etiqueta pode ter sido arquivada ou o link é inválido.
        </p>
      </div>
    )
  }

  const daysLeft = differenceInDays(parseISO(produto.data_validade), new Date())
  const isExpired = daysLeft < 0
  const isUrgent = daysLeft >= 0 && daysLeft <= 3

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(window.location.href)}&margin=10`

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-primary text-primary-foreground p-6 text-center shadow-md">
        <h1 className="text-xl font-bold tracking-wider uppercase opacity-90 text-xs mb-1">
          Rastreabilidade
        </h1>
        <h2 className="text-3xl font-black">{produto.nome}</h2>
      </div>

      <div className="flex-1 p-4 md:p-8 max-w-2xl mx-auto w-full space-y-6">
        {isExpired ? (
          <div className="bg-destructive/10 text-destructive p-4 rounded-xl flex items-center gap-3 border border-destructive/20">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold text-lg">PRODUTO VENCIDO</p>
              <p className="text-sm">Não utilizar. Descarte imediatamente.</p>
            </div>
          </div>
        ) : isUrgent ? (
          <div className="bg-amber-100 text-amber-800 p-4 rounded-xl flex items-center gap-3 border border-amber-200">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold text-lg">VENCE EM BREVE</p>
              <p className="text-sm">Utilize com prioridade ({daysLeft} dias).</p>
            </div>
          </div>
        ) : (
          <div className="bg-green-100 text-green-800 p-4 rounded-xl flex items-center gap-3 border border-green-200">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-bold text-lg">DENTRO DA VALIDADE</p>
              <p className="text-sm">Adequado para consumo.</p>
            </div>
          </div>
        )}

        <Card className="shadow-lg border-primary/10">
          <CardContent className="p-6 space-y-6">
            <div className="flex justify-center mb-6">
              <img
                src={qrUrl}
                alt="QR Code"
                className="w-48 h-48 rounded-xl border-4 border-white shadow-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="col-span-2 sm:col-span-1 bg-muted/50 p-4 rounded-lg">
                <span className="text-muted-foreground block mb-1">Fabricação</span>
                <span className="font-bold text-lg">
                  {format(parseISO(produto.data_preparo), 'dd/MM/yyyy', { locale: ptBR })}
                </span>
                <span className="block text-xs opacity-70">
                  {format(parseISO(produto.data_preparo), 'HH:mm')}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-muted/50 p-4 rounded-lg">
                <span className="text-muted-foreground block mb-1">Validade</span>
                <span className={cn('font-bold text-lg', isExpired ? 'text-destructive' : '')}>
                  {format(parseISO(produto.data_validade), 'dd/MM/yyyy', { locale: ptBR })}
                </span>
                <span className="block text-xs opacity-70">
                  {format(parseISO(produto.data_validade), 'HH:mm')}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Lote</span>
                <span className="font-medium">{produto.lote || '-'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Condição</span>
                <Badge variant="outline" className="text-sm">
                  {produto.condicao}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Responsável</span>
                <span className="font-medium">
                  {(produto.expand?.responsavel as any)?.name || 'Sistema'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">ID Rastreio</span>
                <span className="font-mono text-xs opacity-50">{produto.id}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {user && (
          <div className="text-center pt-8">
            <Link
              to="/painel"
              className="inline-flex items-center text-primary hover:underline font-medium"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Painel
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
