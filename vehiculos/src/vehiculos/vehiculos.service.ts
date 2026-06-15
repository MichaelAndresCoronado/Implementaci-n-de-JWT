import { Injectable } from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehiculo } from './entities/vehiculo.entity';
import { FactoryVehiculos } from './factory/factory-vehiculos';


@Injectable()
export class VehiculosService {
    constructor(
      @InjectRepository(Vehiculo)
      private repositoryVehiculo: Repository<Vehiculo>,
    ) {}

  async create(createVehiculoDto: CreateVehiculoDto): Promise<Vehiculo> {
    const existe = await this.repositoryVehiculo.findOne({ where: { placa: createVehiculoDto.datos.placa } });
      if (existe) {
        throw new Error('La placa ya existe');
      }

    const vehiculo = FactoryVehiculos.crear(createVehiculoDto);

    // Asignamos manualmente el tipo antes de guardar
    vehiculo.tipo = vehiculo.obtenerTipo();
      
    return this.repositoryVehiculo.save(vehiculo);
  }


  async findAll(): Promise<Vehiculo[]> {
    return this.repositoryVehiculo.find();
  }

  async findOne(id: string): Promise<Vehiculo> {
    const vehiculo = await this.repositoryVehiculo.findOne({ where: { id } });
    if (!vehiculo) {
      throw new Error('Vehículo no encontrado');
    }
    return vehiculo;
  }

  async findByPlaca(placa: string): Promise<Vehiculo> {
    const vehiculo = await this.repositoryVehiculo.findOne({ where: { placa } });
    if (!vehiculo) {
      // Devolvemos null en lugar de lanzar error para que Tickets pueda manejar el BadRequest
      return null as any; 
    }
    return vehiculo;
  }

  update(id: string, updateVehiculoDto: UpdateVehiculoDto) {
    return `This action updates a #${id} vehiculo`;
  }

  remove(id: string) {
    return `This action removes a #${id} vehiculo`;
  }
}
