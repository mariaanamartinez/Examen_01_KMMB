import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { VehiculosService } from './vehiculos.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { Vehiculo } from './models/vehiculo';

@Controller('vehiculos')
export class VehiculosController {
    constructor(private vehiculoService:VehiculosService){
    }

    //para crear vehiculos
    @Post()
    create(@Body() nuevoVehiculo:CreateVehiculoDto):Vehiculo{
        return this.vehiculoService.createVehiculo(nuevoVehiculo);
    }

    //metodo que nos regrese todos los vehiculos
    @Get()
    getAll():Vehiculo[]{
        return this.vehiculoService.getAllVehiculos();
    }

    @Get(':id')
    getOne(@Param(':id') id:number):Vehiculo{
        return this.vehiculoService.getVehiculoById(id);
    }

    //nos permite actualizar 
    @Put(':id')
    update(@Param('id') id:number, @Body() vehiculoActualizado:CreateVehiculoDto):Vehiculo{
        return this.vehiculoService.updateVehiculo(id, vehiculoActualizado);
    }

    //nos permite eliminar
    @Delete(':id')
    delete(@Param('id') id:number):void{
        this.vehiculoService.deleteVehiculo(id);
    }
}
