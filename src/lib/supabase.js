import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jbqykfovwpfdgjauzour.supabase.co'
const supabaseKey = 'sb_publishable__H4acLNgWoSdiUlaq38BYw_b_8IcysB'

export const supabase = createClient(supabaseUrl, supabaseKey)

// ─── PRODUCTOS ───────────────────────────────────────────────────────────────

// Obtener todos los productos activos
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*, sellers(name)')
    .eq('active', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Publicar un producto nuevo
export async function addProduct(productData, sellerId) {
  const { data, error } = await supabase
    .from('products')
    .insert([{ ...productData, seller_id: sellerId }])
    .select()
    .single()

  if (error) throw error
  return data
}

// Activar o pausar un producto
export async function toggleProduct(productId, active) {
  const { error } = await supabase
    .from('products')
    .update({ active })
    .eq('id', productId)

  if (error) throw error
}

// ─── ÓRDENES ─────────────────────────────────────────────────────────────────

// Crear una orden nueva con sus items
export async function createOrder(orderData, items) {
  // 1. Crear la orden principal
  const { data: order, error } = await supabase
    .from('orders')
    .insert([{
      buyer_name:     orderData.name,
      buyer_email:    orderData.email,
      buyer_phone:    orderData.phone,
      address:        orderData.address,
      city:           orderData.city,
      total:          orderData.total,
      commission:     orderData.total * 0.08,  // 8% comisión
      status:         'pendiente',
      payment_method: orderData.payment,
    }])
    .select()
    .single()

  if (error) throw error

  // 2. Crear los items de la orden
  const orderItems = items.map(item => ({
    order_id:   order.id,
    product_id: item.id,
    seller_id:  item.sellerId,
    name:       item.name,
    qty:        item.qty,
    price:      item.price,
  }))

  await supabase.from('order_items').insert(orderItems)

  return order
}

// Obtener todas las órdenes (para el admin)
export async function getOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Actualizar el estado de una orden
export async function updateOrderStatus(orderId, status) {
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)

  if (error) throw error
}

// ─── VENDEDORES ──────────────────────────────────────────────────────────────

// Obtener todos los vendedores
export async function getSellers() {
  const { data, error } = await supabase
    .from('sellers')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}
