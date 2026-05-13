import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProduto, Produto } from '@/services/api'
import { Loader2, Printer, ArrowLeft } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Button } from '@/components/ui/button'

export default function PrintLabel() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [produto, setProduto] = useState<Produto | null>(null)

  useEffect(() => {
    if (id) {
      getProduto(id).then(setProduto)
    }
  }, [id])

  if (!produto) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(window.location.origin + '/produto/' + id)}&margin=0`

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 print:py-0 print:bg-white">
      {/* Controls - Hidden in print */}
      <div className="mb-8 flex gap-4 no-print bg-white p-4 rounded-lg shadow-sm border w-full max-w-sm">
        <Button variant="outline" onClick={() => navigate(-1)} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
        </Button>
        <Button onClick={() => window.print()} className="flex-1">
          <Printer className="w-4 h-4 mr-2" /> Imprimir
        </Button>
      </div>

      {/* Label Canvas - 80mm width standard thermal */}
      <div
        className="bg-white border-2 border-dashed border-gray-300 print:border-none relative"
        style={{ width: '80mm', minHeight: '50mm', padding: '4mm' }}
      >
        <div className="text-center border-b-2 border-black pb-1 mb-2">
          <h1 className="font-bold text-[18px] leading-tight uppercase font-sans break-words">
            {produto.nome}
          </h1>
        </div>

        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 space-y-1 text-[11px] font-sans font-medium leading-tight">
            <p>Lote: {produto.lote || '-'}</p>
            <p>Fab: {format(parseISO(produto.data_preparo), 'dd/MM/yy HH:mm')}</p>
            <p>Val: {format(parseISO(produto.data_validade), 'dd/MM/yy HH:mm')}</p>
            <p>Armaz: {produto.condicao}</p>
            <p className="pt-1 text-[10px] opacity-80 border-t border-black/20 mt-1">
              Resp: {(produto.expand?.responsavel as any)?.name || 'Sistema'}
            </p>
          </div>
          <div className="w-[35mm] h-[35mm] shrink-0 flex items-center justify-center bg-white border border-black/10">
            <img
              src={qrUrl}
              alt="QR Code"
              className="w-[33mm] h-[33mm] render-crisp"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
