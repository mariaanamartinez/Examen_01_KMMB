import { Injectable } from '@nestjs/common';
import { Vehiculo } from './models/vehiculo';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';

@Injectable()
export class VehiculosService {
    private vehiculos: Vehiculo[]=[];
    private idContador:number=1;
    
    //metodo para crear 
    createVehiculo(nuevoVehiculo:CreateVehiculoDto):Vehiculo{
        //creamos la categoria
        const vehiculo:Vehiculo={
            id:this.idContador,
            marca:nuevoVehiculo.marca,
            modelo:nuevoVehiculo.modelo,
            anio:nuevoVehiculo.anio,
            color:nuevoVehiculo.color
        }

        this.vehiculos.push(vehiculo);
        this.idContador+=1;
        return vehiculo;

    }

    //metodo para obtener 
    getAllVehiculos():Vehiculo[]{
        return this.vehiculos;
    }

    //metodo que nos regrese 
    getVehiculoById(id:number):Vehiculo{

        return this.vehiculos.find((vehiculo)=>vehiculo.id==id)!;
    }

    //metodo para actualizar
    updateVehiculo(id: number, vehiculo:CreateVehiculoDto):Vehiculo{
        const vehiculoUpdate = this.getVehiculoById(id);
        if(vehiculoUpdate){
            vehiculoUpdate.marca=vehiculo.marca;
            vehiculoUpdate.modelo = vehiculo.modelo;
            vehiculoUpdate.anio = vehiculo.anio;
            vehiculoUpdate.color = vehiculo.color;
        }

        return vehiculoUpdate;

    }

    //metodo para eliminar 
    deleteVehiculo(id:number):void{
        this.vehiculos = this.vehiculos.filter((vehiculo)=>vehiculo.id!=id);
        
    }
}
