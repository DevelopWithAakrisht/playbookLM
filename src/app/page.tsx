import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const Page = () => {
  return (
    <div className={cn('text-red-500 font-extrabold')}>
      <Button className='min-h-screen min-w-screen flex items-center justify-center'>Click Me</Button>
    </div>
  )
}

export default Page