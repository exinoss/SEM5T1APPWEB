# Backend - API de Productos

## Variables de Entorno

```
DB_CONNECTION_STRING=Server=TU_SERVIDOR;Database=bddata;Trusted_Connection=True;TrustServerCertificate=True;
```

---

## Migración de Base de Datos


```bash
dotnet ef migrations add InitialCreate
```

```bash
dotnet ef database update
```

---

## Endpoints de la API

Base URL: `https://localhost:7264/api/productos`

### Obtener todos los productos

```
GET /api/productos
```

### Obtener un producto por ID

```
GET /api/productos/{id}
```

### Crear un producto

```
POST /api/productos
Content-Type: application/json
```

Body:

```json
{
  "nombre": "Laptop HP",
  "descripcion": "Laptop HP 15 pulgadas 8GB RAM",
  "precio": 899.99,
  "stock": 25
}
```

### Actualizar un producto

```
PUT /api/productos/{id}
Content-Type: application/json
```

Body:

```json
{
  "id": 1,
  "nombre": "Laptop HP Actualizada",
  "descripcion": "Laptop HP 15 pulgadas 16GB RAM",
  "precio": 1099.99,
  "stock": 20
}
```

### Eliminar un producto

```
DELETE /api/productos/{id}
```

---

## Ejecución del Proyecto

```bash
dotnet run
```
