import {
    IsArray,
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUrl,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserProfileDto {
    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsString()
    location?: string;

    @IsOptional()
    @IsUrl()
    website?: string;
}

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @ValidateNested()
    @Type(() => CreateUserProfileDto)
    profile?: CreateUserProfileDto;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    skills?: string[];
}
