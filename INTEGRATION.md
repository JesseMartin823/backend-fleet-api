Add the following proxy configuration to the frontend project's `vite.config.js` file:

```javascript
import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:5000',
                changeOrigin: true
            }
        }
    }
});
```

This proxy allows the Vite frontend to send requests beginning with `/api` to the local Express server running at `http://127.0.0.1:5000`.



The frontend can retrieve all vehicles using the following fetch request:

```javascript
const getVehicles = async () => {
    try {
        const response = await fetch('/api/vehicles');

        if (!response.ok) {
            throw new Error('Failed to retrieve vehicles');
        }

        const vehicles = await response.json();
        console.log(vehicles);
    } catch (error) {
        console.error(error.message);
    }
};

getVehicles();
```



The frontend can create a new vehicle using the following fetch request:

```javascript
const addVehicle = async () => {
    try {
        const response = await fetch('/api/vehicles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                make: 'Toyota',
                model: 'Tacoma',
                year: 2024,
                licensePlate: 'FLEET101',
                status: 'Available'
            })
        });

        if (!response.ok) {
            throw new Error('Failed to create vehicle');
        }

        const vehicle = await response.json();
        console.log(vehicle);
    } catch (error) {
        console.error(error.message);
    }
};

addVehicle();
```