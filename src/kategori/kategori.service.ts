import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kategori } from './kategori.entity';
import { CreateKategoriDto } from './dto/create-kategori.dto';
import { UpdateKategoriDto } from './dto/update-kategori.dto';

@Injectable()
export class KategoriService {
  constructor(
    @InjectRepository(Kategori)
    private kategoriRepository: Repository<Kategori>,
  ) {}

  async create(createKategoriDto: CreateKategoriDto) {
    try {
      const kategori = this.kategoriRepository.create(createKategoriDto);
      const result = await this.kategoriRepository.save(kategori);
      return {
        status: 'success',
        message: 'success',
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

  async findAll() {
    try {
      const result = await this.kategoriRepository.find();
      return {
        status: 'success',
        message: 'Berhasil mengambil semua kategori',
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
      const result = await this.kategoriRepository.findOneBy({ id });
      if (!result) {
        return {
          status: 'error',
          message: `Kategori dengan id ${id} tidak ditemukan`,
          data: null,
          error: 'Not Found',
        };
      }
      return {
        status: 'success',
        message: 'success',
        data: result,
        error: null,
      };
    } catch (err) {
      return {
        status: 'error',
        message: 'Gagal mengambil kategori',
        data: null,
        error: err.message,
      };
    }
  }

  async update(id: number, updateKategoriDto: UpdateKategoriDto) {
    try {
      const kategori = await this.kategoriRepository.findOneBy({ id });
      if (!kategori) {
        return {
          status: 'error',
          message: `${id} not found`,
          data: null,
          error: 'Not Found',
        };
      }

      await this.kategoriRepository.update(id, updateKategoriDto);
      const result = await this.kategoriRepository.findOneBy({ id });

      return {
        status: 'success',
        message: 'update success',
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


}
