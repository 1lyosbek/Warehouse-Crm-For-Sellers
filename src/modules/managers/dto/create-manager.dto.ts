import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateManagerDto {
  @ApiProperty({
    type: String,
    description: 'first name of the manager',
    required: true,
    example: 'Ilyosxon',
  })
  @IsNotEmpty({ message: 'firstName should not be empty' })
  @IsString({ message: 'firstName must be string' })
  firstName: string;

  @ApiProperty({
    type: String,
    description: 'last name of manager',
    required: true,
    example: 'Isaqov',
  })
  @IsNotEmpty({ message: 'lastName should not be empty' })
  @IsString({ message: 'lastName must be string' })
  lastName: string;

  @ApiProperty({
    type: String,
    description: 'username of manager, it should be unique',
    required: true,
    example: 'boshliq',
  })
  @IsNotEmpty({ message: 'username should not be empty' })
  @IsString({ message: 'username must be string' })
  username: string;

  @ApiProperty({
    type: String,
    description: 'manager password, please use strong password',
    required: true,
    example: '77@@AAii',
  })
  @IsNotEmpty({ message: 'password should not be empty' })
  @IsString({ message: 'password must be string' })
  password: string;

  @ApiProperty({
    type: String,
    description: 'phone number of manager',
    required: true,
    example: '998335701001',
  })
  @IsNotEmpty({ message: 'phoneNumber should not be empty' })
  @IsString({ message: 'phoneNumber must be string' })
  phoneNumber: string;

  @ApiProperty({
    type: Boolean,
    description: 'state of manager, active: true or false',
    default: false,
    example: true,
  })
  @IsNotEmpty({ message: 'isActive should not be empty' })
  @IsBoolean({ message: 'isActive must be boolean' })
  isActive: boolean;
}
