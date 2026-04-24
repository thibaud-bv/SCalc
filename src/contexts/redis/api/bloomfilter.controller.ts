// bloom.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { BloomService } from '../app/services/bloomfilter.service';

@Controller('bloom')
export class BloomController {
    constructor(private readonly bloomService: BloomService) { }

    @Get('add')
    async add(@Query('value') value: string) {
        return this.bloomService.add(value);
    }

    @Get('check')
    async check(@Query('value') value: string) {
        return this.bloomService.exists(value);
    }
}
