import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validateLicense } from '@/services/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { ShieldCheck, Loader2 } from 'lucide-react'

export default function Activation() {
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await validateLicense(key)
      toast({ title: 'Sistema ativado com sucesso!' })
      // Hard refresh to reload config context
      window.location.href = '/'
    } catch (err: any) {
      toast({
        title: 'Falha na ativação',
        description: 'A chave informada é inválida.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md animate-fade-in-up border-none shadow-xl">
        <CardHeader className="text-center space-y-2 pt-8">
          <div className="mx-auto bg-destructive/10 w-16 h-16 rounded-full flex items-center justify-center mb-2">
            <ShieldCheck className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl font-bold">Ativação Necessária</CardTitle>
          <CardDescription>Insira a chave de licença para desbloquear o sistema</CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <form onSubmit={handleActivate} className="space-y-4">
            <Input
              placeholder="XXXXX-XXXXX-XXXXX"
              className="text-center text-lg tracking-widest font-mono h-12"
              value={key}
              onChange={(e) => setKey(e.target.value.toUpperCase())}
              required
            />
            <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Ativar Sistema
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
