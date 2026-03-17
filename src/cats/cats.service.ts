import { Injectable, NotFoundException } from '@nestjs/common';
import { Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [{ name: 'Tom', age: 5, breed: 'Cartoon' }];

  create(cat: Cat) {
    this.cats.push(cat);
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(n: string): Cat {
    const cat = this.cats.find((c) => c.name === n);
    if (!cat) {
      throw new NotFoundException(`Cat with name ${n} not found.`);
    }
    return cat;
  }

  updateCat(n: string, cat: Cat) {
    const i = this.cats.findIndex((c) => c.name === n);
    if (i === -1) throw new NotFoundException(`Cat with name ${n} not found.`);
    this.cats[i] = cat;
    return this.cats[i];
  }

  updateCatAge(n: string, age: number) {
    const i = this.cats.findIndex((c) => c.name === n);
    if (i === -1) throw new NotFoundException(`Cat with name ${n} not found.`);
    this.cats[i].age = age;
    return this.cats[i];
  }

  delete(n: string) {
    const i = this.cats.findIndex((c) => c.name === n);
    if (i === -1) throw new NotFoundException(`Cat with name ${n} not found.`);
    this.cats.splice(i, 1);
  }
}
