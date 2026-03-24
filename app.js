//-------------------PASO 1: Conectarse a  base de datos con Mongoose
const mongoose = require('mongoose'); //importa la libreria, es decir trae un codigo que ya existe para poder utilizarlo

mongoose.connect('mongodb+srv://grupo-23:grupo-23@cursadanodejs.ls9ii.mongodb.net/NodeMod3Cohorte5')//intenta conectarse a la base de datos
.then(()=> console.log ('Conexión exitosa a MOngoDB'))//si todo salió bien, hacé esto
.catch(error => console.error('Error al conectar a MongoDB:'.error));//si hubo un error, hacé esto

//-------------------PASO 2:Crear un esquema y un modelo para Superheroes

const superheroSchema = new mongoose.Schema ({ //crea la plantilla
    nombreSuperHeroe:{type : String, required : true},
    nombreReal:{type : String, required : true},
    edad :{type : Number, min : 0},
    planetaOrigen:{type : String, default : 'Desconocido'},
    debilidad : String, //sin corchetes porque es un solo dato
    poderes : [String],//con corchete porque es un array o lista de datos.Cada elemento de la lista es un string.
    aliados : [String],
    enemigos : [String],
    createdAt:{type : Date, default : Date.now},
     creador : String,
}, {collection: 'Grupo-23'});//Le pedimos a MongoDB que guarde estos datos en la coleccion Grupo-23

const SuperHero = mongoose.model('SuperHero' , superheroSchema);//pedimos que cree el modelo 'SuperHero'en base al esquema que se definió previamente

//-------------------PASO 3: Desarrollar metodos CRUD
//Metodo 1---Create=>Insertar un nuevo documento (superheroe)
async function insertSuperHero() {//guardar datos es una funcion asincronica, puede tardar, por eso usa await
    const hero = new SuperHero ({
         nombreSuperHeroe:'Spiderman',
         nombreReal:'Peter Parker',
         edad: 25,
         planetaOrigen:'Tierra',
         debilidad : 'Radioactiva', 
         poderes : ['Trepar paredes','Sentido arácnido','Super fuerza','Agilidad'],
         aliados : ['Ironman'],
         enemigos : ['Duende Verde'],
         creador : 'Martin',
    });
    await hero.save();//metodo SAVE guarda el documento y AWAIT espera que el superheroe se guarde en la base antes de seguir
    console.log('Superheroe insertado:',hero);//muestra por consola
}

insertSuperHero(); //hace que todo lo anterior se ejecute




//Metodo 2---Update=>Actualizar un documento

async function updateSuperHero(nombreSuperHeroe) {
    const result = await SuperHero.updateOne(//pedimos que actualice un solo documento (One)
        {nombreSuperHeroe: nombreSuperHeroe },//Le decimos que elemento buscar.Busca un superheroe por nombre (recibe un parametro como condicion de busqueda)
        { $set: { edad:26}}// Le decimos que cambiar en ese elemento.Le actualiza la edad ($set => cambiá este campo por este valor)
    );
    console.log('Resultado de la actualización:', result);
}

updateSuperHero('Spiderman');//hace que todo lo anterior se ejecute.Evita reemplazar el documento completo.



//Metodo 3---Delete=>Eliminar un documento

async function deleteSuperHero(nombreSuperHeroe) {
    const result = await SuperHero.deleteOne({nombreSuperHeroe: nombreSuperHeroe});// result es la variable que guarda el resultado de la operación
    console.log('Superheroe eliminado:', result);
}
//deleteOne encuentra el documento que coincide con el criterio especificado y lo elimina
deleteSuperHero('Spiderman');
//ayuda a gestionar espacio y eliminar datos obsoletos



//Metodo 4---Read=>Buscar un documento
async function findSuperHeroes() {//funcion de consultar base de datos tarda, por eso usa async
    const heroes = await SuperHero.find({planetaOrigen: 'Tierra'});//heroes es la variable que guardará todos los resultados
    console.log('Superheroes encontrados:', heroes);
}

findSuperHeroes();//hace que todo se ejecute