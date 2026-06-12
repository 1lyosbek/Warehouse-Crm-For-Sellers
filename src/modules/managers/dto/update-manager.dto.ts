import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateManagerDto {
  @ApiPropertyOptional({
    type: String,
    description: 'first name of the manager',
    example: 'Ilyosxon',
  })
  @IsOptional()
  @IsString({ message: 'firstName must be string' })
  firstName: string;

  @ApiPropertyOptional({
    type: String,
    description: 'last name of manager',
    example: 'Isaqov',
  })
  @IsOptional({ message: 'lastName should not be empty' })
  @IsString({ message: 'lastName must be string' })
  lastName: string;

  @ApiPropertyOptional({
    type: String,
    description: 'username of manager, it should be unique',
    example: 'boshliq',
  })
  @IsOptional({ message: 'username should not be empty' })
  @IsString({ message: 'username must be string' })
  username: string;

  @ApiPropertyOptional({
    type: String,
    description: 'manager password, please use strong password',
    example: '77@@AAii',
  })
  @IsOptional({ message: 'password should not be empty' })
  @IsString({ message: 'password must be string' })
  password: string;

  @ApiPropertyOptional({
    type: String,
    description: 'phone number of manager',
    example: '998335701001',
  })
  @IsOptional({ message: 'phoneNumber should not be empty' })
  @IsString({ message: 'phoneNumber must be string' })
  phoneNumber: string;

  @ApiPropertyOptional({
    type: Boolean,
    description: 'state of manager, active: true or false',
    default: false,
    example: true,
  })
  @IsOptional({ message: 'isActive should not be empty' })
  @IsBoolean({ message: 'isActive must be boolean' })
  isActive: boolean;
}
