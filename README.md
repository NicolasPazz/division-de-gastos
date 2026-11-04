# División de gastos

App web para dividir los gastos de una salida o viaje entre amigos: cargás quién participó y cuánto pagó cada uno, y te dice quién le tiene que transferir cuánto a quién.

**Demo:** https://divisiondegastos.netlify.app/

## Cómo funciona

1. Se agregan los participantes y el monto que gastó cada uno.
2. Se calcula el promedio por persona.
3. Quienes pagaron menos que el promedio quedan como deudores y quienes pagaron más, como acreedores.
4. Se van emparejando el mayor deudor con el mayor acreedor, transfiriendo el mínimo entre ambos montos, hasta saldar todo. Así se llega a pocas transferencias en lugar de que todos le paguen a todos.

## Tecnologías

- React 19 (Create React App)
- Deploy en Netlify

## Correr localmente

```bash
npm install
npm start
```
