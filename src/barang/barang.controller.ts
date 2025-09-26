import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { BarangService } from './barang.service';
import { CreateBarangDto } from './dto/create-barang.dto';
import { UpdateBarangDto } from './dto/update-barang.dto';
import { BulkDeleteBarangDto } from './dto/bulk-delete-barang.dto';

@Controller('barang')
export class BarangController {
  constructor(private readonly barangService: BarangService) {}

  @Post()
  create(@Body() createBarangDto: CreateBarangDto) {
    return this.barangService.create(createBarangDto);
  }

  @Get()
  findAll() {
    return this.barangService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.barangService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateBarangDto: UpdateBarangDto) {
    return this.barangService.update(+id, updateBarangDto);
  }


  @Delete('bulk-delete')
  bulkDelete(@Body() bulkDeleteDto: BulkDeleteBarangDto) {
    const ids = bulkDeleteDto.ids.map(id => Number(id)).filter(id => !isNaN(id));
    return this.barangService.removeBulk(ids);
  }


}
