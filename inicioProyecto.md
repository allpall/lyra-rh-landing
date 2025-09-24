# Landing Page Demo - Lyntra Recursos Humanos

## 🎯 Objetivo
Crear una landing page de demostración para presentar los servicios de Recursos Humanos de Lyntra.

## 🎨 Información de Marca
- **Logo**: Lyntra (Y estilizada en gradiente púrpura a azul)
- **Colores Principales**: 
  - Primario: Gradiente de púrpura (#A855F7) a azul (#3B82F6)
  - Secundario: Azul profundo (#1E40AF)
  - Acento: Púrpura claro (#C084FC)
  - Neutros: Blanco, Gris claro (#F3F4F6)

## 🚀 Stack Tecnológico Simplificado

### Opción A: Next.js + Tailwind (Desarrollo Rápido)
```bash
# Crear proyecto
npx create-next-app@latest lyntra-rh-demo --typescript --tailwind --app

# Instalar dependencias esenciales
npm install framer-motion lucide-react
```

### Opción B: HTML + Tailwind CDN (Ultra Rápido)
```html
<!-- En el <head> -->
<script src="https://cdn.tailwindcss.com"></script>
```

## 📄 Estructura de la Landing (Una Sola Página)

### 1. Header Simple
```jsx
<header className="bg-white shadow-sm fixed w-full z-50">
  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
    <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
      Lyntra
    </div>
    <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg">
      Contactar
    </button>
  </div>
</header>
```

### 2. Hero Section
```jsx
<section className="pt-20 pb-16 px-4">
  <div className="max-w-7xl mx-auto text-center">
    <h1 className="text-5xl font-bold mb-6">
      Transformamos la Gestión del Talento en Tu 
      <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
        {" "}Ventaja Competitiva
      </span>
    </h1>
    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
      Soluciones integrales de recursos humanos que impulsan el crecimiento de tu empresa en México
    </p>
    <div className="flex gap-4 justify-center">
      <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg text-lg">
        Agenda una Demo
      </button>
      <button className="border-2 border-purple-500 text-purple-500 px-8 py-3 rounded-lg text-lg">
        Ver Servicios
      </button>
    </div>
  </div>
</section>
```

### 3. Servicios (Cards Simples)
```jsx
<section className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-12">Nuestros Servicios</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {/* Card ejemplo */}
      <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
        <div className="text-purple-500 mb-4">
          {/* Icono */}
        </div>
        <h3 className="text-xl font-semibold mb-3">Reclutamiento y Selección</h3>
        <p className="text-gray-600">
          Encontramos el talento ideal para tu organización con procesos innovadores
        </p>
      </div>
      {/* Repetir para otros servicios */}
    </div>
  </div>
</section>
```

### 4. Por Qué Elegirnos (Beneficios)
```jsx
<section className="py-16">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-12">¿Por Qué Lyntra RH?</h2>
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <h3 className="text-2xl font-semibold mb-4">Para tu Empresa</h3>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Reducción de costos operativos hasta 40%
          </li>
          {/* Más beneficios */}
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-semibold mb-4">Para tus Empleados</h3>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Portal de autoservicio 24/7
          </li>
          {/* Más beneficios */}
        </ul>
      </div>
    </div>
  </div>
</section>
```

### 5. Números (Contadores Simples)
```jsx
<section className="py-16 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid md:grid-cols-4 gap-8 text-center">
      <div>
        <div className="text-4xl font-bold">500+</div>
        <div className="text-lg opacity-90">Empresas Activas</div>
      </div>
      <div>
        <div className="text-4xl font-bold">50,000+</div>
        <div className="text-lg opacity-90">Empleados Gestionados</div>
      </div>
      <div>
        <div className="text-4xl font-bold">98%</div>
        <div className="text-lg opacity-90">Satisfacción</div>
      </div>
      <div>
        <div className="text-4xl font-bold">15</div>
        <div className="text-lg opacity-90">Estados</div>
      </div>
    </div>
  </div>
</section>
```

### 6. CTA Final con Formulario Simple
```jsx
<section className="py-16">
  <div className="max-w-3xl mx-auto px-4 text-center">
    <h2 className="text-4xl font-bold mb-4">
      Lleva tu Gestión de RH al Siguiente Nivel
    </h2>
    <p className="text-xl text-gray-600 mb-8">
      Agenda una consultoría gratuita y descubre cómo podemos transformar tu área de recursos humanos
    </p>
    
    <form className="bg-gray-50 p-8 rounded-xl">
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <input type="text" placeholder="Nombre" className="px-4 py-3 rounded-lg border" />
        <input type="email" placeholder="Email" className="px-4 py-3 rounded-lg border" />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <input type="tel" placeholder="Teléfono" className="px-4 py-3 rounded-lg border" />
        <input type="text" placeholder="Empresa" className="px-4 py-3 rounded-lg border" />
      </div>
      <textarea placeholder="Mensaje (opcional)" className="w-full px-4 py-3 rounded-lg border mb-4" rows="3"></textarea>
      <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg text-lg font-semibold">
        Solicitar Consultoría Gratuita
      </button>
    </form>
  </div>
</section>
```

### 7. Footer Simple
```jsx
<footer className="bg-gray-900 text-white py-8">
  <div className="max-w-7xl mx-auto px-4 text-center">
    <div className="text-2xl font-bold mb-4">Lyntra</div>
    <p className="mb-4">León, Guanajuato, México | Tel: 81 3127 4338</p>
    <p className="text-sm text-gray-400">
      © 2025 Lyntra. Todos los derechos reservados.
    </p>
  </div>
</footer>
```

## 📦 Archivo package.json Mínimo
```json
{
  "name": "lyntra-rh-demo",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.300.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.0.1",
    "postcss": "^8",
    "tailwindcss": "^3.3.0",
    "typescript": "^5"
  }
}
```

## 🎨 Tailwind Config Básico
```javascript
// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'lyntra-purple': '#A855F7',
        'lyntra-blue': '#3B82F6',
      },
    },
  },
  plugins: [],
}
```

## 🚀 Comandos para Iniciar

### Opción 1: Con Next.js
```bash
# Crear proyecto
npx create-next-app@latest lyntra-rh-demo --typescript --tailwind --app

# Entrar a la carpeta
cd lyntra-rh-demo

# Instalar dependencias adicionales
npm install framer-motion lucide-react

# Iniciar servidor de desarrollo
npm run dev
```

### Opción 2: HTML Simple
Crear un archivo `index.html` con Tailwind CDN y copiar los componentes.

## 📱 Notas para la Demo

### Lo que SÍ incluir:
- ✅ Diseño atractivo con los colores de marca
- ✅ Contenido relevante de servicios
- ✅ Formulario de contacto (sin funcionalidad backend)
- ✅ Responsive design básico
- ✅ Animaciones suaves con CSS o Framer Motion
- ✅ Sección de beneficios clara

### Lo que NO es necesario para la demo:
- ❌ Backend funcional
- ❌ Base de datos
- ❌ Envío real de formularios
- ❌ Integración con APIs externas
- ❌ Sistema de autenticación
- ❌ Analytics
- ❌ SEO complejo

## 💡 Tips para la Presentación

1. **Enfócate en el diseño visual** - Usa los gradientes púrpura-azul consistentemente
2. **Contenido claro y conciso** - Bullets points sobre servicios principales
3. **Call-to-actions visibles** - Botones grandes y coloridos
4. **Mobile-first** - Asegura que se vea bien en móvil
5. **Velocidad** - La demo debe cargar instantáneamente

## 🎯 Entregables

1. **Una página web estática** que muestre los servicios de RH
2. **Diseño profesional** con los colores de Lyntra
3. **Formulario de contacto** (visual, no necesita funcionar)
4. **Responsive** para desktop, tablet y móvil
5. **Desplegado en Vercel** (URL para compartir)

## 🔗 Deployment Rápido en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir las instrucciones y obtener URL de demo
```

---

**Tiempo estimado de desarrollo**: 4-8 horas para una demo completa y pulida.