import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Barang } from './barang.entity';
import { CreateBarangDto } from './dto/create-barang.dto';
import { UpdateBarangDto } from './dto/update-barang.dto';

@Injectable()
export class BarangService {
  private readonly logger = new Logger(BarangService.name);

  constructor(
    @InjectRepository(Barang)
    private barangRepository: Repository<Barang>,
  ) { }

  async create(createBarangDto: CreateBarangDto) {
    try {
      const barang = this.barangRepository.create(createBarangDto);
      const result = await this.barangRepository.save(barang);


      return {
        status: 'success',
        message: 'sucess',
        data: result,
        error: null,
      };
    } catch (err) {
      this.logger.error(`Create barang failed: ${err.message}`, err.stack);
      return {
        status: 'error',
        message: 'internal server error',
        data: null,
        error: err.message,
      };
    }
  }

  async findAll() {
    try {
      const result = await this.barangRepository.find({ relations: ['kategori'] });
      return {
        status: 'success',
        message: 'Berhasil mengambil semua barang',
        data: result,
        error: null,
      };
    } catch (err) {
      return {
        status: 'error',
        message: 'internal server error',
        data: null,
        error: err.message,
      };
    }
  }

  async findOne(id: number) {
    try {
      const result = await this.barangRepository.findOne({
        where: { id },
        relations: ['kategori'],
      });
      if (!result) {
        return {
          status: 'error',
          message: `${id} tidak ditemukan`,
          data: null,
          error: 'Not Found',
        };
      }
      return {
        status: 'success',
        message: 'Berhasil mengambil barang',
        data: result,
        error: null,
      };
    } catch (err) {
      return {
        status: 'error',
        message: 'internal server error',
        data: null,
        error: err.message,
      };
    }
  }

  async update(id: number, updateBarangDto: UpdateBarangDto) {
    try {
      const barang = await this.barangRepository.findOne({ where: { id } });
      if (!barang) {
        return {
          status: 'error',
          message: `${id} tidak ditemukan`,
          data: null,
          error: 'Not Found',
        };
      }

      await this.barangRepository.update(id, updateBarangDto);
      const result = await this.barangRepository.findOne({
        where: { id },
        relations: ['kategori'],
      });


      return {
        status: 'success',
        message: 'Barang berhasil diperbarui',
        data: result,
        error: null,
      };
    } catch (err) {
      return {
        status: 'error',
        message: 'internal server error',
        data: null,
        error: err.message,
      };
    }
  }


  async removeBulk(ids: number[]) {
    try {
      this.logger.debug(`id =${ids.join(',')}`);
      const result = await this.barangRepository
        .createQueryBuilder()
        .delete()
        .from('barang')
        .where('id IN (:...ids)', { ids })
        .execute();

      if (result.affected === 0) {
        return {
          status: 'error',
          message: 'Tidak ada barang yang berhasil dihapus',
          data: null,
          error: 'Not Found',
        };
      }


      return {
        status: 'success',
        message: `${result.affected} barang berhasil dihapus`,
        data: null,
        error: null,
      };
    } catch (err) {
      this.logger.error(`Bulk delete failed: ${err.message}`, err.stack);
      return {
        status: 'error',
        message: 'internal server error',
        data: null,
        error: err.message,
      };
    }
  }
}
