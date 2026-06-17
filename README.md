# 🥗 Calorie Tracker - Contador de Calorías

Aplicación web desarrollada con React y TypeScript que permite registrar comidas y actividades físicas para llevar un control de calorías consumidas, calorías quemadas y balance total.

## 📚 Objetivo

El objetivo de este proyecto es practicar la gestión avanzada del estado en React mediante el uso de `useReducer`, además de aplicar TypeScript, persistencia de datos y optimización de cálculos.

---

## 🚀 Tecnologías utilizadas

* React
* TypeScript
* Vite
* Tailwind CSS
* Local Storage
* UUID
* Hero Icons

---

## 🧠 Conceptos aplicados

### Gestión de estado con useReducer

Implementación de un reducer centralizado para manejar:

* Creación de actividades.
* Edición de actividades.
* Eliminación de actividades.
* Reinicio completo de la aplicación.

Acciones implementadas:

```typescript
save-activity
set-activeId
delete-activity
restart-app
```

---

### Persistencia de datos

Uso de Local Storage para almacenar las actividades registradas.

Los datos permanecen disponibles incluso después de cerrar o actualizar el navegador.

---

### Optimización con useMemo

Cálculo optimizado de:

* Calorías consumidas.
* Calorías quemadas.
* Balance total de calorías.

---

### TypeScript

Definición de tipos personalizados para:

```typescript
Activity
Category
ActivityState
ActivityActions
```

Mejorando la seguridad y mantenibilidad del código.

---

## ✨ Funcionalidades

### Registro de actividades

Permite registrar:

* Comidas consumidas.
* Actividades físicas realizadas.

Cada registro incluye:

* Categoría
* Nombre
* Cantidad de calorías

---

### Edición de actividades

Las actividades registradas pueden modificarse posteriormente.

---

### Eliminación de actividades

Permite eliminar registros individuales.

---

### Resumen nutricional

La aplicación calcula automáticamente:

* Calorías consumidas.
* Calorías quemadas.
* Diferencia total de calorías.

---

## 💡 Aprendizajes obtenidos

Durante este proyecto practiqué:

* Gestión compleja de estado con useReducer.
* Patrón Reducer utilizado en aplicaciones React modernas.
* Persistencia mediante Local Storage.
* Optimización con useMemo.
* Manejo de formularios controlados.
* TypeScript aplicado a componentes, estados y acciones.

---

## 📈 Posibles mejoras futuras

* Integración con backend Spring Boot.
* Base de datos para almacenamiento permanente.
* Autenticación de usuarios.
* Estadísticas semanales y mensuales.
* Registro de peso corporal y objetivos nutricionales.

---

## 👨‍💻 Autor

Proyecto desarrollado como parte de mi proceso de aprendizaje en React, TypeScript y gestión avanzada de estado.


