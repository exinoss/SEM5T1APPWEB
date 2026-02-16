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

<img width="1351" height="626" alt="image" src="https://github.com/user-attachments/assets/cb1cdd10-3411-4796-acae-29e5719dfeb4" />
<img width="1345" height="628" alt="image" src="https://github.com/user-attachments/assets/67b5d89d-39d6-41cf-b700-5ebbc8d58897" />
<img width="1338" height="620" alt="image" src="https://github.com/user-attachments/assets/2cde2c59-d120-4bfd-8d6d-4cc5addcf815" />
<img width="1348" height="618" alt="image" src="https://github.com/user-attachments/assets/9fad43be-cc48-4891-b0f6-04c7ce163013" />
<img width="1347" height="632" alt="image" src="https://github.com/user-attachments/assets/a29d0aa8-66b8-4e3d-aa28-64ed61fe6aff" />
<img width="1346" height="613" alt="image" src="https://github.com/user-attachments/assets/ab0b1648-85fb-413b-9a58-e0866467cdb5" />
