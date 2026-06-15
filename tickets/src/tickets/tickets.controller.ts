import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  create(@Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.create(createTicketDto);
  }
  
  //reserva espacio
  @Post('reservar/:idEspacio')
  reservar(@Param('idEspacio') idEspacio: string) {
  return this.ticketsService.reservarEspacio(idEspacio);
}

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Get('activos')
  findActivos() {
    return this.ticketsService.findActivos();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id);
  }

  // CORRECCIÓN: Llamamos a cerrarTicket en lugar de update
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketsService.cerrarTicket(id, updateTicketDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ticketsService.remove(id);
  }
}