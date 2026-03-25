import url from 'url';
import http from 'http';

const servidor = http.createServer((req, res) => {
    console.log("Alguien me mandó una solicitud");
    const urlProcesada = url.parse(req.url, true);
    const queryParams = urlProcesada.query;

    
    async function obtenerJSON() {
        try {
            const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon/104'); 
            const datos = await respuesta.json();
            
            
            const procesado = {
                nombre: datos.name.toUpperCase(),
                peso: datos.weight
            };

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(procesado)); 
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end("Error consumiendo el API de Pokemon");
        }
    }

    
    if (queryParams.x == 1945) {
        obtenerJSON();       
    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('I put the new forgis on the jeep, I trap until the bloody bottoms is underneath...');
    }
});

const puerto = 1984;

servidor.listen(puerto, () => {
  console.log(`Servidor escuchando en http://localhost:${puerto}`);
  console.log(`Prueba con: http://localhost:${puerto}/?x=1945`);
});