import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { email, password } = await request.json()

  // Credenciales de ejemplo (reemplazar con autenticación real)
  // En producción usar bcrypt para hash de contraseñas y base de datos
  const DEMO_USER = {
    email: 'admin@ejemplo.com',
    password: 'admin123'
  }

  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    // En producción: generar JWT o usar cookies seguras
    return NextResponse.json({ 
      success: true, 
      message: 'Login exitoso' 
    })
  }

  return NextResponse.json(
    { success: false, message: 'Credenciales inválidas' },
    { status: 401 }
  )
}
