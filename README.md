# 💰 Finance Dashboard

Dashboard de finanzas personales construido con **React**, **TypeScript** y **Tailwind CSS**. Permite visualizar ingresos, gastos, presupuestos por categoría y la tendencia mensual de manera clara e interactiva.

## 🚀 Demo

> Próximamente desplegado en Vercel

## 🛠️ Tecnologías

- **React 18** — UI basada en componentes
- **TypeScript** — tipado estático para mayor robustez
- **Tailwind CSS** — estilos utility-first
- **Recharts** — gráficas de línea y dona
- **Vite** — bundler ultrarrápido
- **Lucide React** — íconos

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── MetricCard.tsx       # Tarjeta de resumen (ingresos, gastos, balance)
│   ├── TransactionList.tsx  # Lista de transacciones recientes
│   ├── CategoryBreakdown.tsx # Gráfica de dona + barras de presupuesto
│   └── TrendChart.tsx       # Gráfica de línea mensual
├── hooks/
│   └── useFinanceStats.ts   # Custom hook para cálculos financieros
├── types/
│   └── index.ts             # Interfaces TypeScript
├── data/
│   └── mockData.ts          # Datos de ejemplo
└── App.tsx                  # Componente raíz
```

## ⚙️ Instalación y uso

```bash
# Clonar el repositorio
git clone https://github.com/KevinRojas89/finance-dashboard.git
cd finance-dashboard

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

## ✨ Funcionalidades

- 📊 Resumen mensual: ingresos, gastos y balance
- 🍩 Gráfica de dona por categoría de gasto
- 📈 Tendencia mensual con gráfica de líneas
- 💡 Barras de progreso por presupuesto (con alerta si se supera)
- 🧾 Listado de últimas transacciones
- 🌙 Soporte para modo oscuro

## 👨‍💻 Autor

**Kevin Rojas** — [@KevinRojas89](https://github.com/KevinRojas89)
