# 🚗 Automotive Workshop Management System

Sistema de gestión de servicios de mantenimiento preventivo para talleres automotrices, desarrollado con Angular 19 y TypeScript.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Stack Tecnológico](#-stack-tecnológico)
- [Reglas de Negocio](#-reglas-de-negocio)
- [Validaciones](#-validaciones)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Funcionalidades Implementadas](#-funcionalidades-implementadas)

---

## ✨ Características

- ✅ **Gestión completa de servicios** (CRUD)
- ✅ **Cálculo automático** de descuentos, cargos e impuestos
- ✅ **Validaciones en tiempo real** de formularios
- ✅ **Diseño responsive** adaptable a móviles y tablets
- ✅ **Interfaz limpia** con colores sólidos profesionales
- ✅ **Preview de cálculos** en tiempo real
- ✅ **Arquitectura moderna** con Standalone Components y Signals

---

## 🛠️ Stack Tecnológico

### Versiones Principales

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Angular** | 19.2.0 | Framework frontend moderno |
| **TypeScript** | 5.7.2 | Lenguaje con tipado estático |
| **RxJS** | 7.8.0 | Programación reactiva |
| **Zone.js** | 0.15.0 | Detección de cambios |

### Características de Angular 19

- **Standalone Components**: Arquitectura sin NgModules
- **Signals**: Gestión de estado reactivo simplificada
- **Template-driven Forms**: Validaciones directas en templates
- **Application Builder**: Herramienta de construcción optimizada

---

## 💼 Reglas de Negocio

El sistema aplica automáticamente las siguientes reglas para fomentar la fidelización de clientes:

### 1. Descuento por Kilometraje
```
SI kilometraje > 50,000 km
  → Descuento del 15% sobre precio base
SINO
  → Sin descuento
```

### 2. Cargo Ambiental
```
Cargo fijo: S/ 8.00
Se aplica a TODOS los servicios
```

### 3. Cálculo de IGV
```
IGV = 18% sobre el subtotal
Subtotal = Precio Base - Descuento + Cargo Ambiental
```

### 4. Total Final
```
Total = Subtotal + IGV
```

### Ejemplo de Cálculo

**Servicio con descuento** (km > 50,000):
```
Precio Base:        S/ 150.00
Kilometraje:        75,000 km
Descuento (15%):   -S/  22.50
Cargo Ambiental:   +S/   8.00
                   ----------
Subtotal:           S/ 135.50
IGV (18%):         +S/  24.39
                   ----------
TOTAL:              S/ 159.89
```

**Servicio sin descuento** (km ≤ 50,000):
```
Precio Base:        S/ 200.00
Kilometraje:        30,000 km
Descuento:          S/   0.00
Cargo Ambiental:   +S/   8.00
                   ----------
Subtotal:           S/ 208.00
IGV (18%):         +S/  37.44
                   ----------
TOTAL:              S/ 245.44
```

---

## ✅ Validaciones

### Formulario de Servicios

Todas las validaciones son obligatorias y se verifican en tiempo real:

| Campo | Validaciones | Formato/Reglas |
|-------|-------------|----------------|
| **Código de Servicio** | • Campo requerido<br>• Único (no duplicados) | Texto alfanumérico |
| **Descripción** | • Campo requerido<br>• No vacío | Texto libre |
| **Precio Base** | • Campo requerido<br>• Mayor a 0 | Número decimal (S/) |
| **Kilometraje** | • Campo requerido<br>• Mayor o igual a 0 | Número entero (km) |
| **Fecha Programada** | • Campo requerido<br>• No anterior a hoy | Formato: dd/mm/yyyy |
| **Placa del Vehículo** | • Campo requerido<br>• Patrón específico | ABC-123 (3 letras - 3 números) |

### Mensajes de Error

- ❌ "El código es requerido"
- ❌ "Este código ya existe"
- ❌ "La descripción es requerida"
- ❌ "El precio debe ser mayor a 0"
- ❌ "El kilometraje debe ser mayor o igual a 0"
- ❌ "La fecha es requerida"
- ❌ "Formato: ABC-123 (3 letras mayúsculas, guión, 3 números)"

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── models/
│   │   └── servicio.model.ts           # Interfaces de datos
│   │
│   ├── services/
│   │   └── servicio.service.ts         # Lógica de negocio y CRUD
│   │
│   ├── components/
│   │   ├── servicio-list/              # Listado de servicios
│   │   │   ├── servicio-list.ts
│   │   │   ├── servicio-list.html
│   │   │   └── servicio-list.css
│   │   │
│   │   └── servicio-form/              # Formulario CREATE/UPDATE
│   │       ├── servicio-form.ts
│   │       ├── servicio-form.html
│   │       └── servicio-form.css
│   │
│   ├── app.routes.ts                   # Configuración de rutas
│   ├── app.config.ts                   # Configuración de la app
│   ├── app.ts                          # Componente raíz
│   ├── app.html                        # Template principal
│   └── app.css                         # Estilos globales
│
├── index.html                          # HTML principal
├── main.ts                             # Punto de entrada
└── styles.css                          # Estilos globales base
```

### Organización por Capas

```
┌─────────────────────────────────────┐
│         PRESENTATION LAYER          │
│  (Components: List, Form, Detail)   │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│         BUSINESS LOGIC LAYER        │
│    (Services: CRUD + Cálculos)      │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│           DATA LAYER                │
│  (Models: Servicio, ServicioCalc.)  │
└─────────────────────────────────────┘
```

---

## 🚀 Instalación

### Prerrequisitos

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Angular CLI** (opcional pero recomendado)

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/devpicon/oss-pc02-automotive-workshop.git

# 2. Navegar al directorio
cd oss-pc02-automotive-workshop

# 3. Instalar dependencias
npm install

# 4. Ejecutar en modo desarrollo
npm start
# O alternativamente:
ng serve

# 5. Abrir en el navegador
# La aplicación estará disponible en:
http://localhost:4200
```

### Build de Producción

```bash
# Generar build optimizado
npm run build

# Los archivos se generarán en:
dist/taller-automotriz/
```

---

## 💻 Uso

### Navegación

La aplicación cuenta con las siguientes rutas:

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | ServicioList | Redirección automática a `/servicios` |
| `/servicios` | ServicioList | Listado de todos los servicios |
| `/servicios/nuevo` | ServicioForm | Crear nuevo servicio |
| `/servicios/editar/:codigo` | ServicioForm | Editar servicio existente |

### Flujo de Trabajo

```
1. LISTAR SERVICIOS
   └─> Ver todos los servicios registrados
   └─> Visualizar cálculos (descuento, IGV, total)

2. CREAR SERVICIO
   └─> Clic en "Nuevo Servicio"
   └─> Llenar formulario con validaciones
   └─> Ver preview de cálculos en tiempo real
   └─> Guardar

3. EDITAR SERVICIO
   └─> Clic en "Editar" en la fila del servicio
   └─> Modificar datos (mantiene código original)
   └─> Ver preview actualizado
   └─> Actualizar

4. ELIMINAR SERVICIO
   └─> Clic en "Eliminar" en la fila del servicio
   └─> Confirmar eliminación
   └─> Servicio removido
```

---

## 🎯 Funcionalidades Implementadas

### CRUD Completo

#### ✅ CREATE - Crear Servicio
- Formulario con 6 campos validados
- Validación de código único
- Preview de cálculos en tiempo real
- Navegación automática al listado tras guardar

#### ✅ READ - Listar Servicios
- Tabla responsive con 10 columnas
- Cálculos automáticos mostrados:
  - Precio base
  - Descuento (si aplica)
  - IGV (18%)
  - Total final
- Formato de moneda (S/)
- Formato de fecha (dd/MM/yyyy)
- Diferenciación por colores:
  - 🟢 Verde: Descuentos
  - 🟠 Naranja: IGV
  - 🔵 Azul: Total

#### ✅ UPDATE - Actualizar Servicio
- Formulario pre-cargado con datos existentes
- Código de servicio deshabilitado (no editable)
- Validación de campos no vacíos
- Preview actualizado en tiempo real
- Fecha se muestra correctamente (fix implementado)

#### ✅ DELETE - Eliminar Servicio
- Confirmación antes de eliminar
- Actualización automática de la lista
- Feedback visual

### Características Adicionales

#### 🧮 Cálculos Automáticos
```typescript
// Implementados en ServicioService
- calcularDescuento()      // 15% si km > 50,000
- calcularCargoAmbiental()  // Fijo S/ 8.00
- calcularSubtotal()        // Precio - Desc. + Cargo
- calcularIGV()             // 18% del subtotal
- calcularTotal()           // Subtotal + IGV
```

#### 🎨 Diseño
- Colores sólidos profesionales (sin gradientes)
- Paleta consistente:
  - Azul (#4A90E2): Acciones primarias
  - Verde (#27AE60): Confirmaciones
  - Rojo (#E74C3C): Eliminaciones
  - Gris (#2C3E50): Header y textos
- Responsive design (mobile, tablet, desktop)
- Estados visuales claros (hover, focus, disabled)

#### 🔄 Reactividad
- Uso de Signals de Angular 19
- Actualización automática de vistas
- Preview de cálculos en tiempo real
- Sin recargas manuales necesarias

---

## 📊 Tecnologías y Patrones Utilizados

### Arquitectura
- ✅ **Standalone Components** (sin NgModules)
- ✅ **Signals** para estado reactivo
- ✅ **Service Pattern** para lógica de negocio
- ✅ **Template-driven Forms** para validaciones

### Buenas Prácticas
- ✅ Separación de responsabilidades (Models, Services, Components)
- ✅ Código tipado con TypeScript
- ✅ Nombres descriptivos y consistentes
- ✅ Validaciones robustas
- ✅ Código limpio y mantenible
- ✅ Estilos organizados por componente

---

## 🔮 Futuras Mejoras

- [ ] Persistencia de datos (Backend API + Base de datos)
- [ ] Autenticación y autorización de usuarios
- [ ] Exportación a PDF de servicios
- [ ] Historial de servicios por vehículo
- [ ] Dashboard con estadísticas
- [ ] Notificaciones de servicios próximos
- [ ] Tests unitarios y E2E completos

---

## 👨‍💻 Autor

**Armando Picón**
- GitHub: [@devpicon](https://github.com/devpicon)
- Proyecto desarrollado como parte del curso de Open Source Software

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos como parte de la **PC02** del curso de **Open Source Software**.

---

## 🙏 Agradecimientos

- **Angular Team** por el excelente framework
- **TypeScript Team** por el lenguaje robusto
- Comunidad de desarrolladores que comparten conocimiento

---

**⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!**
