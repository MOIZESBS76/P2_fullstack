import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProduto } from '@/services/api'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, ArrowLeft } from 'lucide-react'

export default function NewProduct() {
  const { user } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const [formData, setFormData] = useState({
    nome: '',
    lote: '',
    data_preparo: new Date().toISOString().slice(0, 16),
    data_validade: '',
    condicao: 'Refrigerado' as const,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)
    try {
      const res = await createProduto({
        ...formData,
        data_preparo: new Date(formData.data_preparo).toISOString(),
        data_validade: new Date(formData.data_validade).toISOString(),
        responsavel: user.id,
        ativo: true,
      })

      toast({ title: 'Etiqueta gerada com sucesso!' })

      if (repeat) {
        setFormData((prev) => ({ ...prev, lote: '', nome: '' })) // keep dates and condition
      } else {
        navigate(`/etiqueta/${res.id}`)
      }
    } catch (err: any) {
      toast({ title: 'Erro ao salvar', description: err.message, variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="shrink-0">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Novo Cadastro</h1>
          <p className="text-muted-foreground text-sm">Gere uma nova etiqueta inteligente</p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nome">
                Nome do Produto <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nome"
                required
                autoFocus
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Ex: Filé Mignon Porcionado"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lote">Lote (Opcional)</Label>
              <Input
                id="lote"
                value={formData.lote}
                onChange={(e) => setFormData({ ...formData, lote: e.target.value })}
                placeholder="Ex: L-045"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="preparo">
                  Data de Preparo <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="preparo"
                  type="datetime-local"
                  required
                  value={formData.data_preparo}
                  onChange={(e) => setFormData({ ...formData, data_preparo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="validade">
                  Data de Validade <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="validade"
                  type="datetime-local"
                  required
                  value={formData.data_validade}
                  onChange={(e) => setFormData({ ...formData, data_validade: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>
                Condição de Armazenamento <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.condicao}
                onValueChange={(val: any) => setFormData({ ...formData, condicao: val })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Refrigerado">Refrigerado</SelectItem>
                  <SelectItem value="Congelado">Congelado</SelectItem>
                  <SelectItem value="Seco">Seco</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2 pt-2 pb-4">
              <Switch id="repeat" checked={repeat} onCheckedChange={setRepeat} />
              <Label htmlFor="repeat" className="cursor-pointer">
                Repetir cadastro (manter dados após salvar)
              </Label>
            </div>

            <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Gerar Etiqueta
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
