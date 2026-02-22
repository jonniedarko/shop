import { createServerFn } from '@tanstack/start'
import { z } from 'zod'
import { supplier } from '~/lib/supplier'

export const getProducts = createServerFn({ method: 'GET' })
  .validator((data: unknown) =>
    z.object({ category: z.enum(['tshirts', 'electronics']).optional() }).parse(data ?? {}),
  )
  .handler(async ({ data }) => {
    return supplier.getProducts(data.category)
  })

export const getProduct = createServerFn({ method: 'GET' })
  .validator((data: unknown) => z.object({ id: z.string() }).parse(data))
  .handler(async ({ data }) => {
    return supplier.getProduct(data.id)
  })
