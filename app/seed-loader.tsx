
'use client'
import { useEffect } from 'react'
import { db } from '@/lib/db/dexie'
export default function SeedLoader(){
  useEffect(()=>{ (async()=>{
    if(localStorage.getItem('seed-imported')) return
    try{
      const res = await fetch('/data/wo-seed.json', { cache:'no-store' })
      if(!res.ok) return
      const items = await res.json()
      const toPut = items.map((r:any)=>({ ...r, id: crypto.randomUUID(), createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() }))
      await db.records.bulkPut(toPut)
      localStorage.setItem('seed-imported','1')
      console.log('Seeded WO:', toPut.length)
    }catch(e){ console.warn('Seed failed', e) }
  })() },[])
  return null
}
