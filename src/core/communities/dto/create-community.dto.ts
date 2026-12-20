
import {
    IsIn,
    IsNotEmpty,
    IsString,
} from 'class-validator';

export class CreateCommunityDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsIn([
        'technology',
        'education',
        'entrepreneurship',
        'creative_media',
        'vocational_skills',
        'other',
    ])
    type: string;
}
