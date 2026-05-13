import { useState, useEffect } from 'react'
import pb from '@/lib/pocketbase/client'
import { RecordModel } from 'pocketbase'

export interface Config extends RecordModel {
  ativada: boolean
}

export function useConfig() {
  const [config, setConfig] = useState<Config | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchConfig = async () => {
    try {
      const records = await pb.collection('configuracoes').getList<Config>(1, 1)
      if (records.items.length > 0) {
        setConfig(records.items[0])
      } else {
        setConfig(null)
      }
    } catch (error) {
      console.error('Failed to fetch config', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchConfig()
  }, [])

  return { config, loading, fetchConfig }
}
