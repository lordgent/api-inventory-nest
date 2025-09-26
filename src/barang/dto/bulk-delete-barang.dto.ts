import { IsArray, ArrayNotEmpty, IsInt } from 'class-validator';

export class BulkDeleteBarangDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  ids: number[];
}
