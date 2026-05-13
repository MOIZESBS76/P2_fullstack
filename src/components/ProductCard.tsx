import { Produto } from '@/services/api'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eye, Printer, Archive } from 'lucide-react'
import { differenceInDays, parseISO, format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface ProductCardProps {
  produto: Produto
  onArchive: (id: string) => void
}

export function ProductCard({ produto, onArchive }: ProductCardProps) {
  const daysLeft = differenceInDays(parseISO(produto.data_validade), new Date())
  const isUrgent = daysLeft <= 3

  const condicaoColor = {
    Refrigerado: 'bg-blue-100 text-blue-800 border-blue-200',
    Congelado: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    Seco: 'bg-amber-100 text-amber-800 border-amber-200',
  }[produto.condicao]

  return (
    <Card className="hover:shadow-md transition-shadow relative overflow-hidden group animate-fade-in-up">
      {isUrgent && (
        <div className="absolute top-0 right-0 bg-destructive text-destructive-foreground px-3 py-1 text-xs font-bold rounded-bl-lg z-10 shadow-sm">
          ATENÇÃO!
        </div>
      )}
      <CardContent className="p-5 flex flex-col h-full gap-4 pt-6">
        <div>
          <h3 className="font-bold text-lg leading-tight line-clamp-2" title={produto.nome}>
            {produto.nome}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Lote: {produto.lote || 'N/A'}</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" className={condicaoColor}>
            {produto.condicao}
          </Badge>
          <Badge variant={isUrgent ? 'destructive' : 'secondary'}>
            {daysLeft < 0 ? 'Vencido' : `${daysLeft} dias restantes`}
          </Badge>
        </div>

        <div className="text-sm bg-muted/50 p-3 rounded-md mt-auto">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Preparo:</span>
            <span>{format(parseISO(produto.data_preparo), 'dd/MM/yy', { locale: ptBR })}</span>
          </div>
          <div className="flex justify-between font-medium mt-1">
            <span>Validade:</span>
            <span className={isUrgent ? 'text-destructive' : ''}>
              {format(parseISO(produto.data_validade), 'dd/MM/yyyy', { locale: ptBR })}
            </span>
          </div>
        </div>

        <div className="flex justify-between gap-2 pt-2 border-t mt-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            onClick={() => window.open(`/produto/${produto.id}`, '_blank')}
          >
            <Eye className="w-4 h-4 mr-2" /> Ver
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-primary/20 text-primary hover:bg-primary/5"
            onClick={() => window.open(`/etiqueta/${produto.id}`, '_blank')}
          >
            <Printer className="w-4 h-4 mr-2" /> Imprimir
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0"
            onClick={() => onArchive(produto.id)}
            title="Arquivar"
          >
            <Archive className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
