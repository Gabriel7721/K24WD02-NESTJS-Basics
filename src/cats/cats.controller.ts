import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { Cat } from './entities/cat.entity';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Post()
  create(@Body() createDTO: CreateCatDto) {
    this.catsService.create(createDTO);
  }

  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }

  @Get(':name')
  async findByName(@Param('name') name: string): Promise<Cat> {
    return this.catsService.findOne(name);
  }

  @Put(':name')
  async updateCat(@Param('name') name: string, @Body() cat: Cat): Promise<Cat> {
    return this.catsService.updateCat(name, cat);
  }

  @Patch(':name')
  async updateAgeByName(
    @Param('name') name: string,
    @Body('catAge') age: number,
  ): Promise<Cat> {
    return this.catsService.updateCatAge(name, age);
  }

  @Delete(':name')
  async deleteByName(@Param('name') name: string) {
    return this.catsService.delete(name);
  }

  // @Get('snow')
  // @Header('content-type', 'text/html')
  // GetAll() {
  //   const cat = { name: 'Snow Ball', age: 18 };
  //   return `<h1 style="color:red">Snow</h1>`;
  // }
  // @Get(':id')
  // GetOne(@Param('id') id: string) {
  //   return `Found ID number ${id}`;
  // }
  // @Post()
  // @HttpCode(201)
  // CreateOne(@Body() createDto: CreateCatDto): string {
  //   return 'This action create new Cat.';
  // }
  // @Get('wild/*')
  // FindEverything() {
  //   return 'This route using a wild card';
  // }
  // @Get('redirect/to')
  // @Redirect('https://youtube.com/', 301)
  // RedirectToAnotherPage() {
  //   return 'Ok.';
  // }
}
